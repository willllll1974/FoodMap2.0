using APIwakeonme.Data;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;


namespace ApiMysqlDemo.Data
{
    
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Usuario> Usuarios { get; set; }

        public DbSet<Agrupador> Agrupadores { get; set; }
        public DbSet<Empresa> Empresas { get; set; }
        public DbSet<Unidade> Unidades { get; set; }
        public DbSet<Endereco> Enderecos{ get; set; }

        public DbSet<Responsavel> Responsaveis { get; set; }

        public DbSet<Contato_Responsavel> Contato_Responsaveis { get; set; }

    }

    [Table("users")] // nome exato da tabela no MySQL
    public class Usuario
    {
        [Key]
        public int ID_Usuario { get; set; }

        public string Nome { get; set; }
        public string Email { get; set; }
        public string HashSenha { get; set; }

        public string Status { get; set; }

        public string Nivel { get; set; }
    }


}
