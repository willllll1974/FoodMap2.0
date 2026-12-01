using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace APIwakeonme.Data
{
    [Table("agrupador")]
    public class Agrupador
    {
        [Key]
        public int ID_Agrupador { get; set; }

        public string? Nome { get; set; }
        public string? Tipo { get; set; } // 'Evento', 'Cidade', 'Outro'
        public DateTime? Data_Inicio { get; set; }
        public DateTime? Data_Fim { get; set; }
        public string? Status { get; set; } // 'Ativo', 'Encerrado'
        public string? Descricao { get; set; }
    }

    public class AgrupadorRequest
    {
        public string? Nome { get; set; }
        public string? Tipo { get; set; }
        public DateTime? Data_Inicio { get; set; }
        public DateTime? Data_Fim { get; set; }
        public string? Status { get; set; }
        public string? Descricao { get; set; }
    }

    public class AgrupadorResponse
    {
        public int ID_Agrupador { get; set; }
        public string? Nome { get; set; }
        public string? Tipo { get; set; }
        public DateTime? Data_Inicio { get; set; }
        public DateTime? Data_Fim { get; set; }
        public string? Status { get; set; }
        public string? Descricao { get; set; }
    }
}