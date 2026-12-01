using APIwakeonme.Data;

namespace APIwakeonme.Data
{
    public class UnidadeRequest
    {
        public int EmpresaID { get; set; } // 🔥 vínculo obrigatório

        public string? NomeFantasia { get; set; }
        public string? RazaoSocial { get; set; }
        public string? CNPJ { get; set; }
        public string? Tipo { get; set; }   // Matriz / Filial
        public string? Status { get; set; } // Ativo / Inativo

        public List<Responsavel> Responsaveis { get; set; } = new List<Responsavel>();
    }

}


public class UnidadeUpdateRequest
{
    public int ID_Unidade { get; set; }

    public string? NomeFantasia { get; set; }
    public string? RazaoSocial { get; set; }
    public string? CNPJ { get; set; }
    public string? Tipo { get; set; }
    public string? Status { get; set; }
}




