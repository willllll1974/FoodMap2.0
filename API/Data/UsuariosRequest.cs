using System.ComponentModel.DataAnnotations.Schema;

namespace APIwakeonme.Data
{
    // DTO usado para retornar dados da API
    public class UsuariosRequest
    {
        public string Nome { get; set; }
        public string Email { get; set; }
        public string Status { get; set; }
        public string Nivel { get; set; }
        public int ID_Usuario { get; set; }
    }

    public class LoginRequest
    {
        public string Email { get; set; }
        public string HashSenha { get; set; }
    }

    public class UsuarioIdRequest
    {
        public int ID_Usuario { get; set; }
    }

    public class CriarUsuarioRequest
    {
        public string Nome { get; set; }
        public string Email { get; set; }
        public string Senha { get; set; }
        public string Status { get; set; }
        public string Nivel { get; set; }
    }

    public class AtualizarUsuarioRequest
    {
        public int ID_Usuario { get; set; }
        public string? Nome { get; set; }
        public string? Email { get; set; }
        public string? Status { get; set; }
        public string? Nivel { get; set; }
        public string? Senha { get; set; }
    }

    public class AlterarSenhaRequest
    {
        public string? SenhaAtual { get; set; }
        public string? NovaSenha { get; set; }
    }
}
