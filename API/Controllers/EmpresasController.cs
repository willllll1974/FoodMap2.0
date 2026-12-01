using ApiMysqlDemo.Data;
using APIwakeonme.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ApiMysqlDemo.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EmpresasController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _configuration;

        public EmpresasController(AppDbContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        /************************************************************** Listar **************************/
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> Listar()
        {
            try
            {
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

                var empresas = await _context.Empresas
                    .Select(e => new EmpresaResponse
                    {
                        ID_Empresa = e.ID_Empresa,
                        AgrupadorID = e.AgrupadorID,

                        // 🔍 Busca o Nome vindo da tabela 'agrupador' (coluna Nome)
                        NomeAgrupador = _context.Agrupadores
                            .Where(a => a.ID_Agrupador == e.AgrupadorID)
                            .Select(a => a.Nome)
                            .FirstOrDefault(),

                        NomeFantasia = e.NomeFantasia,
                        RazaoSocial = e.RazaoSocial,
                        CNPJ = e.CNPJ,
                        Status = e.Status,

                        Unidades = _context.Unidades
                            .Where(u => u.EmpresaID == e.ID_Empresa)
                            .Select(u => new UnidadeResponse
                            {
                                ID_Unidade = u.ID_Unidade,
                                EmpresaID = u.EmpresaID,
                                NomeFantasia = u.NomeFantasia,
                                RazaoSocial = u.RazaoSocial,
                                CNPJ = u.CNPJ,
                                Tipo = u.Tipo,
                                Status = u.Status
                            }).ToList()
                    })
                    .ToListAsync();

                return Ok(empresas);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Erro ao listar empresas: {ex.Message}");
            }
        }

        /************************************************************** Criar **************************/
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Criar([FromBody] EmpresaRequest request)
        {
            try
            {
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

                if (string.IsNullOrWhiteSpace(request.NomeFantasia) ||
                    string.IsNullOrWhiteSpace(request.RazaoSocial))
                {
                    return BadRequest("Nome Fantasia e Razão Social são obrigatórios.");
                }

                var empresa = new Empresa
                {
                    AgrupadorID = request.AgrupadorID,
                    NomeFantasia = request.NomeFantasia.Trim(),
                    RazaoSocial = request.RazaoSocial.Trim(),
                    CNPJ = string.IsNullOrWhiteSpace(request.CNPJ) ? null : request.CNPJ.Trim(),
                    Status = string.IsNullOrWhiteSpace(request.Status) ? "Ativo" : request.Status.Trim(),
                    DataCriacao = DateTime.Now
                };

                _context.Empresas.Add(empresa);
                await _context.SaveChangesAsync();

                // Busca o nome do agrupador cadastrado para retornar no payload
                var nomeAgrupador = await _context.Agrupadores
                    .Where(a => a.ID_Agrupador == empresa.AgrupadorID)
                    .Select(a => a.Nome)
                    .FirstOrDefaultAsync();

                return Ok(new
                {
                    mensagem = "Empresa criada com sucesso.",
                    empresa.ID_Empresa,
                    empresa.AgrupadorID,
                    NomeAgrupador = nomeAgrupador
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.InnerException?.Message ?? ex.Message);
            }
        }

        /************************************************************** Atualizar **********************/
        [HttpPut("{id}")]
        [Authorize]
        public async Task<IActionResult> Atualizar(int id, [FromBody] EmpresaRequest request)
        {
            try
            {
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

                var empresa = await _context.Empresas
                    .FirstOrDefaultAsync(e => e.ID_Empresa == id);

                if (empresa == null)
                    return NotFound("Empresa não encontrada.");

                if (request.AgrupadorID > 0)
                    empresa.AgrupadorID = request.AgrupadorID;

                if (request.NomeFantasia != null)
                    empresa.NomeFantasia = request.NomeFantasia;

                if (request.RazaoSocial != null)
                    empresa.RazaoSocial = request.RazaoSocial;

                if (request.CNPJ != null)
                    empresa.CNPJ = request.CNPJ;

                if (request.Status != null)
                    empresa.Status = request.Status;

                await _context.SaveChangesAsync();

                return Ok(new { mensagem = "Empresa atualizada com sucesso." });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Erro ao atualizar empresa: {ex.Message}");
            }
        }
    }
}