using ApiMysqlDemo.Data;
using APIwakeonme.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace APIwakeonme.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ResponsavelController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ResponsavelController(AppDbContext context)
        {
            _context = context;
        }

        // =========================
        // 🔥 DTOs
        // =========================
        public class UnidadeResponsaveisDTO
        {
            public int UnidadeID { get; set; }
            public List<ResponsavelComContatosDTO> Responsaveis { get; set; } = new();
        }

        public class ResponsavelComContatosDTO
        {
            public int? ID_Responsavel { get; set; }
            public string Nome { get; set; }
            public string? Cargo { get; set; }
            public List<ContatoResponsavelDTO> Contatos { get; set; } = new();
        }

        public class ContatoResponsavelDTO
        {
            public int? ID_ContatoResponsavel { get; set; }
            public string Tipo { get; set; }
            public string Valor { get; set; }
        }

        // =========================
        // 🔥 SALVAR COMPLETO
        // =========================
        [HttpPost("salvar")]
        public async Task<IActionResult> SalvarResponsaveis([FromBody] UnidadeResponsaveisDTO request)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                var claimId = User.FindFirst("ID_Usuario")?.Value;
                if (string.IsNullOrEmpty(claimId))
                    return Unauthorized();

                // 🔥 GARANTE LISTA (resolve NULL)
                var listaRequest = request.Responsaveis ?? new List<ResponsavelComContatosDTO>();

                // =========================
                // 🔥 BUSCA NO BANCO (COM CONTATOS)
                // =========================
                var responsaveisDb = await _context.Responsaveis
                    .Include(r => r.Contatos)
                    .Where(r => r.UnidadeID == request.UnidadeID)
                    .ToListAsync();

                // =========================
                // 🔥 CASO: EXCLUIR TODOS
                // =========================
                if (!listaRequest.Any())
                {
                    _context.Contato_Responsaveis.RemoveRange(
                        responsaveisDb.SelectMany(r => r.Contatos)
                    );

                    _context.Responsaveis.RemoveRange(responsaveisDb);

                    await _context.SaveChangesAsync();
                    await transaction.CommitAsync();

                    return Ok(new { sucesso = true, msg = "Todos responsáveis removidos" });
                }

                var idsRequest = listaRequest
                    .Where(r => r.ID_Responsavel != null)
                    .Select(r => r.ID_Responsavel.Value)
                    .ToList();

                // =========================
                // 🔥 REMOVE RESPONSÁVEIS
                // =========================
                var removerResponsaveis = responsaveisDb
                    .Where(r => !idsRequest.Contains(r.ID_Responsavel))
                    .ToList();

                _context.Contato_Responsaveis.RemoveRange(
                    removerResponsaveis.SelectMany(r => r.Contatos)
                );

                _context.Responsaveis.RemoveRange(removerResponsaveis);

                // =========================
                // 🔥 INSERT / UPDATE
                // =========================
                foreach (var req in listaRequest)
                {
                    Responsavel responsavel;

                    // 🔹 INSERT
                    if (req.ID_Responsavel == null)
                    {
                        responsavel = new Responsavel
                        {
                            UnidadeID = request.UnidadeID,
                            Nome = req.Nome,
                            Cargo = req.Cargo
                        };

                        _context.Responsaveis.Add(responsavel);
                        await _context.SaveChangesAsync(); // precisa para gerar ID
                    }
                    // 🔹 UPDATE
                    else
                    {
                        responsavel = responsaveisDb
                            .FirstOrDefault(r => r.ID_Responsavel == req.ID_Responsavel);

                        if (responsavel == null)
                            continue;

                        responsavel.Nome = req.Nome;
                        responsavel.Cargo = req.Cargo;
                    }

                    // =========================
                    // 🔥 CONTATOS
                    // =========================
                    var contatosRequest = req.Contatos ?? new List<ContatoResponsavelDTO>();

                    var contatosDb = responsavel.Contatos ?? new List<Contato_Responsavel>();

                    var idsContatosRequest = contatosRequest
                        .Where(c => c.ID_ContatoResponsavel != null)
                        .Select(c => c.ID_ContatoResponsavel.Value)
                        .ToList();

                    // 🔥 REMOVE CONTATOS
                    var removerContatos = contatosDb
                        .Where(c => !idsContatosRequest.Contains(c.ID_ContatoResponsavel))
                        .ToList();

                    _context.Contato_Responsaveis.RemoveRange(removerContatos);

                    // 🔹 INSERT / UPDATE CONTATOS
                    foreach (var c in contatosRequest)
                    {
                        if (c.ID_ContatoResponsavel == null)
                        {
                            _context.Contato_Responsaveis.Add(new Contato_Responsavel
                            {
                                ResponsavelID = responsavel.ID_Responsavel,
                                Tipo = c.Tipo,
                                Valor = c.Valor
                            });
                        }
                        else
                        {
                            var existente = contatosDb
                                .FirstOrDefault(x => x.ID_ContatoResponsavel == c.ID_ContatoResponsavel);

                            if (existente != null)
                            {
                                existente.Tipo = c.Tipo;
                                existente.Valor = c.Valor;
                            }
                        }
                    }
                }

                // 🔥 SALVA TUDO DE UMA VEZ
                await _context.SaveChangesAsync();
                await transaction.CommitAsync();

                return Ok(new { sucesso = true });
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();

                var mensagemReal = ex.InnerException != null
                    ? ex.InnerException.Message
                    : ex.Message;

                return StatusCode(500, mensagemReal);
            }
        }
    }
}