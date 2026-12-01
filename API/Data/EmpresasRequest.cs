using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace APIwakeonme.Data
{
    public class EmpresaRequest
    {
        public int AgrupadorID { get; set; }
        public string? NomeFantasia { get; set; }
        public string? RazaoSocial { get; set; }
        public string? CNPJ { get; set; }
        public string? Status { get; set; }
    }

    [Table("empresa")]
    public class Empresa
    {
        [Key]
        public int ID_Empresa { get; set; }
        public int AgrupadorID { get; set; }
        public string? NomeFantasia { get; set; }
        public string? RazaoSocial { get; set; }
        public string? CNPJ { get; set; }
        public string? Status { get; set; }
        public DateTime DataCriacao { get; set; }
    }

    [Table("unidade")]
    public class Unidade
    {
        [Key]
        public int ID_Unidade { get; set; }
        public int EmpresaID { get; set; }
        public string? NomeFantasia { get; set; }
        public string? RazaoSocial { get; set; }
        public string? CNPJ { get; set; }
        public string? Tipo { get; set; }
        public string? Status { get; set; }
    }


    public class EmpresaResponse
    {
        public int ID_Empresa { get; set; }
        public int AgrupadorID { get; set; }
        public string? NomeAgrupador { get; set; } // 👈 Nome vindo da tabela 'agrupador'
        public string? NomeFantasia { get; set; }
        public string? RazaoSocial { get; set; }
        public string? CNPJ { get; set; }
        public string? Status { get; set; }
        public List<UnidadeResponse>? Unidades { get; set; }
    }

    public class UnidadeResponse
    {
        public int ID_Unidade { get; set; }
        public int EmpresaID { get; set; }
        public string? NomeFantasia { get; set; }
        public string? RazaoSocial { get; set; }
        public string? CNPJ { get; set; }
        public string? Tipo { get; set; }
        public string? Status { get; set; }
    }
}