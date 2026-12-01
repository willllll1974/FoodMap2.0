using ApiMysqlDemo.Data;
using APIwakeonme.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace APIwakeonme.Controllers
{
    [ApiController]
    [Route("api/[controller]")] // 👉 api/endereco
    [Authorize] // 🔥 já protege tudo
    public class EnderecoController : ControllerBase
    {
        private readonly AppDbContext _context;

        public EnderecoController(AppDbContext context)
        {
            _context = context;
        }

        // 🔍 GET: api/endereco/unidade/1
        [HttpGet("unidade/{unidadeId}")]
        public async Task<IActionResult> BuscarPorUnidade(int unidadeId)
        {
            try
            {
                var claimId = User.FindFirst("ID_Usuario")?.Value;

                if (string.IsNullOrEmpty(claimId))
                    return Unauthorized();

                var endereco = await _context.Enderecos
                    .FirstOrDefaultAsync(e => e.UnidadeID == unidadeId);

                if (endereco == null)
                    return NotFound("Endereço não encontrado.");

                return Ok(endereco);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Erro interno: {ex.Message}");
            }
        }

        // ➕ POST: api/endereco
        [HttpPost]
        public async Task<IActionResult> CriarEndereco([FromBody] EnderecoDTO request)
        {
            if (request == null)
                return BadRequest("Dados inválidos.");

            try
            {
                var claimId = User.FindFirst("ID_Usuario")?.Value;

                if (string.IsNullOrEmpty(claimId))
                    return Unauthorized();

                if (request.UnidadeID == null)
                    return BadRequest("UnidadeID é obrigatório.");

                var unidade = await _context.Unidades.FindAsync(request.UnidadeID);
                if (unidade == null)
                    return NotFound("Unidade não encontrada.");

                var endereco = new Endereco
                {
                    UnidadeID = request.UnidadeID,
                    Logradouro = request.Logradouro,
                    Numero = request.Numero,
                    Bairro = request.Bairro,
                    Cidade = request.Cidade,
                    Estado = request.Estado,
                    CEP = request.CEP,
                    Complemento = request.Complemento
                };

                _context.Enderecos.Add(endereco);
                await _context.SaveChangesAsync();

                return Ok(endereco);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Erro interno: {ex.Message}");
            }
        }

        // ✏️ PUT: api/endereco/5
        [HttpPut("{id}")]
        public async Task<IActionResult> AtualizarEndereco(int id, [FromBody] EnderecoDTO request)
        {
            if (request == null)
                return BadRequest("Dados inválidos.");

            try
            {
                var claimId = User.FindFirst("ID_Usuario")?.Value;

                if (string.IsNullOrEmpty(claimId))
                    return Unauthorized();

                var endereco = await _context.Enderecos.FindAsync(id);

                if (endereco == null)
                    return NotFound("Endereço não encontrado.");

                // 🔥 atualização parcial
                if (request.Logradouro != null)
                    endereco.Logradouro = request.Logradouro;

                if (request.Numero != null)
                    endereco.Numero = request.Numero;

                if (request.Bairro != null)
                    endereco.Bairro = request.Bairro;

                if (request.Cidade != null)
                    endereco.Cidade = request.Cidade;

                if (request.Estado != null)
                    endereco.Estado = request.Estado;

                if (request.CEP != null)
                    endereco.CEP = request.CEP;

                if (request.Complemento != null)
                    endereco.Complemento = request.Complemento;

                await _context.SaveChangesAsync();

                return Ok(endereco);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Erro interno: {ex.Message}");
            }
        }
    }
}