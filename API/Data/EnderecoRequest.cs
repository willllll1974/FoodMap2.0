using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace APIwakeonme.Data
{

    [Table("Endereco")]
    public class EnderecoDTO
        {

            public int? UnidadeID { get; set; }

            public string? Logradouro { get; set; }

            public string? Numero { get; set; }

            public string? Bairro { get; set; } 

            public string? Cidade { get; set; }

            public string? Estado { get; set; }

            public string? CEP { get; set; }

            public string? Complemento { get; set; }
        }

    [Table("Endereco")] // Certifique-se que o nome da tabela está correto
    public class Endereco
        {
            [Key]
            public int ID_Endereco { get; set; }

            public int? UnidadeID { get; set; }

            public string? Logradouro { get; set; }

            public string? Numero { get; set; }

            public string? Bairro { get; set; }

            public string? Cidade { get; set; }

            public string? Estado { get; set; }

            public string? CEP { get; set; }

            public string? Complemento { get; set; }

            // 🔗 Relacionamento (opcional)
            public Unidade? Unidade { get; set; }
        
    }
}
