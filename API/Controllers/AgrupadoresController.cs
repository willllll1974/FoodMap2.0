using ApiMysqlDemo.Data;
using APIwakeonme.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ApiMysqlDemo.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AgrupadoresController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AgrupadoresController(AppDbContext context)
        {
            _context = context;
        }

        /************************************************************** Listar Todos **************************/
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> Listar()
        {
            try
            {
                var agrupadores = await _context.Agrupadores
                    .Select(a => new AgrupadorResponse
                    {
                        ID_Agrupador = a.ID_Agrupador,
                        Nome = a.Nome,
                        Tipo = a.Tipo,
                        Data_Inicio = a.Data_Inicio,
                        Data_Fim = a.Data_Fim,
                        Status = a.Status,
                        Descricao = a.Descricao
                    })
                    .ToListAsync();

                return Ok(agrupadores);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Erro ao listar agrupadores: {ex.Message}");
            }
        }

        /************************************************************** Obter por ID **************************/
        [HttpGet("{id}")]
        [Authorize]
        public async Task<IActionResult> ObterPorId(int id)
        {
            try
            {
                var agrupador = await _context.Agrupadores
                    .FirstOrDefaultAsync(a => a.ID_Agrupador == id);

                if (agrupador == null)
                    return NotFound("Agrupador não encontrado.");

                return Ok(new AgrupadorResponse
                {
                    ID_Agrupador = agrupador.ID_Agrupador,
                    Nome = agrupador.Nome,
                    Tipo = agrupador.Tipo,
                    Data_Inicio = agrupador.Data_Inicio,
                    Data_Fim = agrupador.Data_Fim,
                    Status = agrupador.Status,
                    Descricao = agrupador.Descricao
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Erro ao buscar agrupador: {ex.Message}");
            }
        }

        /************************************************************** Criar **************************/
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Criar([FromBody] AgrupadorRequest request)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(request.Nome))
                    return BadRequest("O nome do agrupador é obrigatório.");

                var agrupador = new Agrupador
                {
                    Nome = request.Nome.Trim(),
                    Tipo = string.IsNullOrWhiteSpace(request.Tipo) ? "Outro" : request.Tipo.Trim(),
                    Data_Inicio = request.Data_Inicio,
                    Data_Fim = request.Data_Fim,
                    Status = string.IsNullOrWhiteSpace(request.Status) ? "Ativo" : request.Status.Trim(),
                    Descricao = request.Descricao?.Trim()
                };

                _context.Agrupadores.Add(agrupador);
                await _context.SaveChangesAsync();

                return Ok(new
                {
                    mensagem = "Agrupador criado com sucesso.",
                    agrupador.ID_Agrupador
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
        public async Task<IActionResult> Atualizar(int id, [FromBody] AgrupadorRequest request)
        {
            try
            {
                var agrupador = await _context.Agrupadores
                    .FirstOrDefaultAsync(a => a.ID_Agrupador == id);

                if (agrupador == null)
                    return NotFound("Agrupador não encontrado.");

                if (request.Nome != null)
                    agrupador.Nome = request.Nome.Trim();

                if (request.Tipo != null)
                    agrupador.Tipo = request.Tipo.Trim();

                if (request.Data_Inicio.HasValue)
                    agrupador.Data_Inicio = request.Data_Inicio;

                if (request.Data_Fim.HasValue)
                    agrupador.Data_Fim = request.Data_Fim;

                if (request.Status != null)
                    agrupador.Status = request.Status.Trim();

                if (request.Descricao != null)
                    agrupador.Descricao = request.Descricao.Trim();

                await _context.SaveChangesAsync();

                return Ok(new { mensagem = "Agrupador atualizado com sucesso." });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Erro ao atualizar agrupador: {ex.Message}");
            }
        }
    }
}