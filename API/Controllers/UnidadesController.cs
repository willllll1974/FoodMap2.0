using ApiMysqlDemo.Data;
using APIwakeonme.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;



namespace APIwakeonme.Controllers
{
    [ApiController] // ✅ obrigatório
    [Route("api/[controller]")] // 👉 api/Unidades
    public class UnidadesController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _configuration;


        public UnidadesController(AppDbContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;

        }

        /************************************************************** Cria Unidade **************************/
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CriarUnidade([FromBody] UnidadeRequest request)
        {
            try
            {
                // 🔐 Validação do usuário
                var claimId = User.FindFirst("ID_Usuario")?.Value;

                if (string.IsNullOrEmpty(claimId))
                    return Unauthorized("Token inválido.");

                if (!int.TryParse(claimId, out int idUsuario))
                    return Unauthorized("ID inválido no token.");

                var usuario = await _context.Usuarios
                    .FirstOrDefaultAsync(u => u.ID_Usuario == idUsuario);

                if (usuario == null)
                    return NotFound("Usuário não encontrado.");

                if (usuario.Status == "Desativado")
                    return Unauthorized("Usuário desativado.");

                // 🔍 Validação básica
                if (request.EmpresaID <= 0)
                    return BadRequest("EmpresaID é obrigatório.");

                if (string.IsNullOrWhiteSpace(request.NomeFantasia) ||
                    string.IsNullOrWhiteSpace(request.RazaoSocial))
                {
                    return BadRequest("Nome Fantasia e Razão Social são obrigatórios.");
                }

                // 🔍 Verifica se empresa existe
                var empresaExiste = await _context.Empresas
                    .AnyAsync(e => e.ID_Empresa == request.EmpresaID);

                if (!empresaExiste)
                    return NotFound("Empresa não encontrada.");

                // 🔥 Criar unidade
                var unidade = new Unidade
                {
                    EmpresaID = request.EmpresaID,
                    NomeFantasia = request.NomeFantasia.Trim(),
                    RazaoSocial = request.RazaoSocial.Trim(),
                    CNPJ = string.IsNullOrWhiteSpace(request.CNPJ) ? null : request.CNPJ.Trim(),
                    Tipo = string.IsNullOrWhiteSpace(request.Tipo) ? "Filial" : request.Tipo.Trim(),
                    Status = string.IsNullOrWhiteSpace(request.Status) ? "Ativo" : request.Status.Trim()
                };

                _context.Unidades.Add(unidade);
                await _context.SaveChangesAsync();

                return Ok(new
                {
                    id = unidade.ID_Unidade
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.InnerException?.Message ?? ex.Message);
            }
        }

        /************************************************************** Atualizar Unidade **************************/
        [HttpPut]
        [Authorize]
        public async Task<IActionResult> AtualizarUnidade([FromBody] UnidadeUpdateRequest request)
        {
            try
            {
                // 🔐 Validação do usuário
                var claimId = User.FindFirst("ID_Usuario")?.Value;

                if (string.IsNullOrEmpty(claimId))
                    return Unauthorized("Token inválido.");

                if (!int.TryParse(claimId, out int idUsuario))
                    return Unauthorized("ID inválido no token.");

                var usuario = await _context.Usuarios
                    .FirstOrDefaultAsync(u => u.ID_Usuario == idUsuario);

                if (usuario == null)
                    return NotFound("Usuário não encontrado.");

                if (usuario.Status == "Desativado")
                    return Unauthorized("Usuário desativado.");

                // 🔍 Buscar unidade
                var unidade = await _context.Unidades
                    .FirstOrDefaultAsync(u => u.ID_Unidade == request.ID_Unidade);

                if (unidade == null)
                    return NotFound("Unidade não encontrada.");

                // 🔥 Validação ENUM
                var tiposValidos = new[] { "Matriz", "Filial" };
                var statusValidos = new[] { "Ativo", "Inativo" };

                if (!string.IsNullOrWhiteSpace(request.Tipo) && !tiposValidos.Contains(request.Tipo))
                    return BadRequest("Tipo inválido.");

                if (!string.IsNullOrWhiteSpace(request.Status) && !statusValidos.Contains(request.Status))
                    return BadRequest("Status inválido.");

                // 🔥 Atualização parcial (SÓ altera o que veio)
                if (!string.IsNullOrWhiteSpace(request.NomeFantasia))
                    unidade.NomeFantasia = request.NomeFantasia.Trim();

                if (!string.IsNullOrWhiteSpace(request.RazaoSocial))
                    unidade.RazaoSocial = request.RazaoSocial.Trim();

                if (request.CNPJ != null)
                    unidade.CNPJ = string.IsNullOrWhiteSpace(request.CNPJ) ? null : request.CNPJ.Trim();

                if (!string.IsNullOrWhiteSpace(request.Tipo))
                    unidade.Tipo = request.Tipo.Trim();

                if (!string.IsNullOrWhiteSpace(request.Status))
                    unidade.Status = request.Status.Trim();

                await _context.SaveChangesAsync();

                return Ok(new
                {
                    mensagem = "Unidade atualizada com sucesso."
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.InnerException?.Message ?? ex.Message);
            }
        }

        [HttpGet("empresa/{empresaId}")]
        [Authorize]
        public async Task<IActionResult> ListarPorEmpresa(int empresaId)
        {
            try
            {
                // 🔐 Validação do usuário (mantém seu padrão)
                var claimId = User.FindFirst("ID_Usuario")?.Value;

                if (string.IsNullOrEmpty(claimId))
                    return Unauthorized("Token inválido.");

                if (!int.TryParse(claimId, out int idUsuario))
                    return Unauthorized("ID inválido no token.");

                var usuario = await _context.Usuarios
                    .FirstOrDefaultAsync(u => u.ID_Usuario == idUsuario);

                if (usuario == null)
                    return NotFound("Usuário não encontrado.");

                if (usuario.Status == "Desativado")
                    return Unauthorized("Usuário desativado.");

                // 🔥 Busca unidades da empresa
                var unidades = await _context.Unidades
                    .Where(u => u.EmpresaID == empresaId)
                    .Select(u => new UnidadeResponse
                    {
                        ID_Unidade = u.ID_Unidade,
                        EmpresaID = u.EmpresaID,
                        NomeFantasia = u.NomeFantasia,
                        RazaoSocial = u.RazaoSocial,
                        CNPJ = u.CNPJ,
                        Tipo = u.Tipo,
                        Status = u.Status
                    })
                    .ToListAsync();

                return Ok(unidades);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.InnerException?.Message ?? ex.Message);
            }
        }

        [HttpGet("complementos/unidade/{unidadeId}")]
        [Authorize]
        public async Task<IActionResult> ListarComplementosUnidade(int unidadeId)
        {
            try
            {
                // 🔐 Validação do usuário (seu padrão)
                var claimId = User.FindFirst("ID_Usuario")?.Value;

                if (string.IsNullOrEmpty(claimId))
                    return Unauthorized("Token inválido.");

                if (!int.TryParse(claimId, out int idUsuario))
                    return Unauthorized("ID inválido no token.");

                var usuario = await _context.Usuarios
                    .FirstOrDefaultAsync(u => u.ID_Usuario == idUsuario);

                if (usuario == null)
                    return NotFound("Usuário não encontrado.");

                if (usuario.Status == "Desativado")
                    return Unauthorized("Usuário desativado.");

                // =========================
                // 📍 ENDEREÇO
                // =========================
                var endereco = await _context.Enderecos
                    .Where(e => e.UnidadeID == unidadeId)
                    .Select(e => new
                    {
                        id = e.ID_Endereco,
                        logradouro = e.Logradouro,
                        numero = e.Numero,
                        bairro = e.Bairro,
                        cidade = e.Cidade,
                        estado = e.Estado,
                        cep = e.CEP,
                        complemento = e.Complemento
                    })
                    .FirstOrDefaultAsync();

                // =========================
                // 👨‍💼 RESPONSÁVEIS + CONTATOS
                // =========================
                var responsaveis = await _context.Responsaveis
                    .Where(r => r.UnidadeID == unidadeId)
                    .Select(r => new
                    {
                        id = r.ID_Responsavel,
                        nome = r.Nome,
                        cargo = r.Cargo,

                        contatos = _context.Contato_Responsaveis
                            .Where(c => c.ResponsavelID == r.ID_Responsavel)
                            .Select(c => new
                            {
                                id = c.ID_ContatoResponsavel,
                                tipo = c.Tipo,
                                valor = c.Valor
                            })
                            .ToList()
                    })
                    .ToListAsync();

                // =========================
                // 🔥 RESPONSE FINAL
                // =========================
                return Ok(new
                {
                    endereco,
                    responsaveis
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.InnerException?.Message ?? ex.Message);
            }
        }

    }
}
