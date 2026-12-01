using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace APIwakeonme.Data
{
    public class UnidadeResponsaveisDTO
    {
        public int UnidadeID { get; set; }

        public List<ResponsavelComContatosDTO> Responsaveis { get; set; } = new();
    }

    public class ResponsavelDTO
    {
        public int? Id { get; set; } // ID_Responsavel

        public int UnidadeID { get; set; }

        public string Nome { get; set; } = string.Empty;

        public string? Cargo { get; set; }
    }

    public class ResponsavelComContatosDTO
{
    public int? ID_Responsavel { get; set; }

    public string Nome { get; set; } = string.Empty;

    public string? Cargo { get; set; }

    public List<ContatoResponsavelDTO> Contatos { get; set; } = new();
}

    public class ContatoResponsavelDTO
    {
        // Mude de 'Id' para 'ID_ContatoResponsavel'
        public int? ID_ContatoResponsavel { get; set; }

        public string Tipo { get; set; } = string.Empty;

        public string Valor { get; set; } = string.Empty;
    }

    [Table("Responsavel")] // Certifique-se que o nome da tabela está correto
    public class Responsavel
    {
        [Key]
        public int ID_Responsavel { get; set; }

        public int UnidadeID { get; set; }

        public string Nome { get; set; }

        public string? Cargo { get; set; }

        public List<Contato_Responsavel> Contatos { get; set; } = new();
    }

    [Table("Contato_Responsavel")] // Certifique-se que o nome da tabela está correto
    public class Contato_Responsavel
    {
        [Key]
        [Column("ID_ContatoResponsavel")]
        public int ID_ContatoResponsavel { get; set; }

        public int ResponsavelID { get; set; }

        public string Tipo { get; set; }

        public string Valor { get; set; }

        public Responsavel Responsavel { get; set; } // 🔥 navegação
    }
}
