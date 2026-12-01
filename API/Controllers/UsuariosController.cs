using ApiMysqlDemo.Data;
using APIwakeonme.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;

namespace ApiMysqlDemo.Controllers
{
    [ApiController] // ✅ necessário   
    [Route("api/[controller]")] // ✅ define a rota como api/usuarios
    public class UsuariosController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _configuration;

        public UsuariosController(AppDbContext context, IConfiguration configuration)
        {
            _context = context;

            _configuration = configuration;
        }

        // *************************************************** LOGIN *********************************************************
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            if (request == null || string.IsNullOrEmpty(request.Email) || string.IsNullOrEmpty(request.HashSenha))
                return BadRequest("Email e senha são obrigatórios.");

            var usuario = await _context.Usuarios.FirstOrDefaultAsync(u => u.Email == request.Email);
            if (usuario == null)
                return Unauthorized("Usuário não encontrado.");

            if (usuario.Status == "Desativado")
                return Unauthorized("Usuário está desativado");

            bool senhaCorreta = VerificarHashSenha(request.HashSenha, usuario.HashSenha);
            if (!senhaCorreta)
                return Unauthorized("Senha incorreta.");

            // 🔹 Gerar JWT
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.ASCII.GetBytes(_configuration["Jwt:SecretKey"]);
            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(new[]
                {
            new Claim("ID_Usuario", usuario.ID_Usuario.ToString())
        }),
                Expires = DateTime.UtcNow.AddHours(double.Parse(_configuration["Jwt:ExpiracaoHoras"])),
                Issuer = _configuration["Jwt:Issuer"],
                Audience = _configuration["Jwt:Audience"],
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };

            var token = tokenHandler.CreateToken(tokenDescriptor);
            var tokenString = tokenHandler.WriteToken(token);

            // 🔹 Configurar cookie HttpOnly
            var cookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = true,            // true em produção HTTPS
                SameSite = SameSiteMode.None, // necessário para cross-site (React <-> API)
                Expires = DateTime.UtcNow.AddHours(double.Parse(_configuration["Jwt:ExpiracaoHoras"]))
            };

            Response.Cookies.Append("authToken", tokenString, cookieOptions);

            // 🔹 Retornar apenas o ID do usuário
            return Ok(new
            {
                usuario.ID_Usuario
            });
        }


        private bool VerificarHashSenha(string senhaDigitada, string hashArmazenado)
        {
            using (var sha256 = System.Security.Cryptography.SHA256.Create())
            {
                var bytes = System.Text.Encoding.UTF8.GetBytes(senhaDigitada);
                var hash = sha256.ComputeHash(bytes);
                var hashString = BitConverter.ToString(hash).Replace("-", "").ToLower();

                return hashString == hashArmazenado.ToLower();
            }
        }

        //*********************************************************************** FINAL LOGIN ********************************

        //++++++++++++++++++++++++++++++++++++++++++++++++++ Capturar Info User Logado ++++++++++++++++++++++++++++++++++++++


        [HttpGet("me")]
        [Authorize]
        public async Task<IActionResult> ObterMeuUsuario()
        {
            var claimId = User.FindFirst("ID_Usuario")?.Value;

            if (string.IsNullOrEmpty(claimId))
                return Unauthorized("Token inválido.");

            int idUsuario = int.Parse(claimId);

            var usuario = await _context.Usuarios
                .Where(u => u.ID_Usuario == idUsuario)
                .Select(u => new
                {
                    u.Nome,
                    u.Email,
                    u.Status,
                    u.Nivel
                })
                .FirstOrDefaultAsync();

            if (usuario == null)
                return NotFound("Usuário não encontrado.");

            return Ok(usuario);
        }
        //++++++++++++++++++++++++++++++++++++++++++++++++++++++++  FINAL Capturar Info User Logado ++++++++++++++++++++++++++++++++++++++


        //++++++++++++++++++++++++++++++++++++++++++++++++++ Listar Usuarios +++++++++++++++++++++++++++++++++++
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> ListarUsuarios()
        {
            // 🔐 Pega ID do token
            var claimId = User.FindFirst("ID_Usuario")?.Value;

            if (string.IsNullOrEmpty(claimId))
                return Unauthorized("Token inválido.");

            int idUsuario = int.Parse(claimId);

            // 🔍 Busca nível no banco
            var usuarioLogado = await _context.Usuarios
                .Where(u => u.ID_Usuario == idUsuario)
                .Select(u => new
                {
                    u.Nivel
                })
                .FirstOrDefaultAsync();

            if (usuarioLogado == null)
                return NotFound("Usuário não encontrado.");

            // 🔒 Verifica permissão
            if (usuarioLogado.Nivel != "Master")
                return Forbid("Acesso negado.");

            // 📦 Lista usuários
            var usuarios = await _context.Usuarios
                .Select(u => new
                {
                    u.ID_Usuario,
                    u.Nome,
                    u.Email,
                    u.Status,
                    u.Nivel
                })
                .ToListAsync();

            return Ok(usuarios);
        }

        //++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ Final Listar Usuário ++++++++++++++++++++++++++++

        //+++++++++++++++++++++++++++++++++++++++++++++++ Alterar Senha ++++++++++++++++++++++++++++

        [HttpPut("password")]
        [Authorize]
        
        public async Task<IActionResult> AlterarSenha([FromBody] AlterarSenhaRequest request)
        {
            if (request == null || string.IsNullOrWhiteSpace(request.NovaSenha))
                return BadRequest("A nova senha é obrigatória.");

            if (request.NovaSenha.Length < 6)
                return BadRequest("A senha deve ter pelo menos 6 caracteres.");

            // 🔐 Pega ID do token
            var claimId = User.FindFirst("ID_Usuario")?.Value;

            if (!int.TryParse(claimId, out int idUsuario))
                return Unauthorized("Token inválido.");

            // 🔍 Busca usuário
            var usuario = await _context.Usuarios
                .FirstOrDefaultAsync(u => u.ID_Usuario == idUsuario);

            if (usuario == null)
                return NotFound("Usuário não encontrado.");

            if (usuario.Status == "Desativado")
                return Unauthorized("Usuário desativado.");

            //  Valida senha atual (AGORA SIM)
            if (string.IsNullOrWhiteSpace(request.SenhaAtual) ||
                !VerificarHashSenha(request.SenhaAtual, usuario.HashSenha))
            {
                return Unauthorized("Senha atual incorreta.");
            }

            //  Atualiza senha
            usuario.HashSenha = GerarHashSHA256(request.NovaSenha);

            await _context.SaveChangesAsync();

            return Ok(new { mensagem = "Senha alterada com sucesso!" });
        }

        private string GerarHashSHA256(string input)
        {
            using var sha256 = SHA256.Create();
            var bytes = Encoding.UTF8.GetBytes(input);
            var hash = sha256.ComputeHash(bytes);
            return BitConverter.ToString(hash).Replace("-", "").ToLower();
        }
        //++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ Final Alterar Senha ++++++++++++++++++++++++++++

        //+++++++++++++++++++++++++++++++++++++++++++++++ Create e Update User +++++++++++++++++++++++++++++++++++++++

        [Authorize]
        [HttpPost("updateuser")]
        public async Task<IActionResult> AtualizarUser([FromBody] AtualizarUsuarioRequest request)
        {
            if (request == null)
                return BadRequest("Dados inválidos.");

            if (request.ID_Usuario <= 0)
                return BadRequest("ID do usuário inválido.");

            try
            {
                // 🔍 Buscar usuário
                var usuario = await _context.Usuarios
                    .FirstOrDefaultAsync(u => u.ID_Usuario == request.ID_Usuario);

                if (usuario == null)
                    return NotFound("Usuário não encontrado.");

                // =============================
                // ATUALIZAÇÃO PARCIAL
                // =============================

                if (!string.IsNullOrWhiteSpace(request.Nome))
                    usuario.Nome = request.Nome;

                if (!string.IsNullOrWhiteSpace(request.Email))
                {
                    // 🔍 Verifica se já existe outro com mesmo email
                    var existe = await _context.Usuarios
                        .AnyAsync(u => u.Email == request.Email && u.ID_Usuario != request.ID_Usuario);

                    if (existe)
                        return BadRequest("Já existe outro usuário com esse email.");

                    usuario.Email = request.Email;
                }

                if (!string.IsNullOrWhiteSpace(request.Status))
                    usuario.Status = request.Status;

                if (!string.IsNullOrWhiteSpace(request.Nivel))
                    usuario.Nivel = request.Nivel;

                // 🔐 Senha (se vier)
                if (!string.IsNullOrWhiteSpace(request.Senha))
                {
                    usuario.HashSenha = GerarHashSHA256(request.Senha);
                }

                await _context.SaveChangesAsync();

                return Ok(new { mensagem = "Usuário atualizado com sucesso!" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Erro interno: {ex.Message}");
            }
        }


        // =============================
        // CRIAR USUÁRIO
        // =============================
        [Authorize]
        [HttpPost("createuser")]
        public async Task<IActionResult> CriarUser([FromBody] CriarUsuarioRequest request)
        {
            if (request == null)
                return BadRequest("Dados inválidos.");

            if (string.IsNullOrWhiteSpace(request.Nome))
                return BadRequest("Nome é obrigatório.");

            if (string.IsNullOrWhiteSpace(request.Email))
                return BadRequest("Email é obrigatório.");

            if (string.IsNullOrWhiteSpace(request.Senha))
                return BadRequest("Senha é obrigatória.");

            try
            {
                // 🔍 Verifica se já existe email
                var existe = await _context.Usuarios
                    .AnyAsync(u => u.Email == request.Email);

                if (existe)
                    return BadRequest("Já existe um usuário com esse email.");

                // 🔐 Gerar hash da senha
                var hashSenha = GerarHashSHA256(request.Senha);

                var novoUsuario = new Usuario
                {
                    Nome = request.Nome,
                    Email = request.Email,
                    HashSenha = hashSenha,
                    Status = request.Status ?? "Ativo",
                    Nivel = request.Nivel ?? "Usuario"
                };

                _context.Usuarios.Add(novoUsuario);

                await _context.SaveChangesAsync();

                return Ok(new
                {
                    mensagem = "Usuário criado com sucesso!",
                    id = novoUsuario.ID_Usuario
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Erro interno: {ex.Message}");
            }
        }

    }
}
