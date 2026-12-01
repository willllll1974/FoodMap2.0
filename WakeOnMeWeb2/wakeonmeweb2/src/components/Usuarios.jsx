import React, { useState, useEffect } from "react";

export default function Usuarios() {
    const [usuarios, setUsuarios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [usuarioSelecionado, setUsuarioSelecionado] = useState(null);
    const [erros, setErros] = useState({});
    const [usuarioOriginal, setUsuarioOriginal] = useState(null);
    const [habilitarSalvar, setHabilitarSalvar] = useState(false);
    const [modo, setModo] = useState("editar");
    const [filtro, setFiltro] = useState("");
    const [abaAtiva, setAbaAtiva] = useState("info");

    useEffect(() => {
        async function fetchUsuarios() {
            try {
                const response = await fetch("https://localhost:7008/api/Usuarios", {
                    method: "GET",
                    credentials: "include"
                });

                if (!response.ok) throw new Error("Erro ao buscar usuários.");

                const data = await response.json();

                if (Array.isArray(data)) {
                    setUsuarios(data);
                } else {
                    console.error("Formato inesperado:", data);
                    setUsuarios([]);
                }
            } catch (err) {
                console.error("Erro ao carregar usuários:", err);
                setError("Não foi possível carregar os usuários.");
            } finally {
                setLoading(false);
            }
        }

        fetchUsuarios();
    }, []);

    useEffect(() => {
        if (usuarioSelecionado) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }, [usuarioSelecionado]);

    function fecharModal() {
        setUsuarioSelecionado(null);
    }

    function handleUsuarioClick(usuario) {
        setUsuarioSelecionado({ ...usuario });
        setUsuarioOriginal({ ...usuario });
        setHabilitarSalvar(false);
        setModo("editar");
    }

    function handleAdicionar() {
        setModo("criar");
        const usuarioVazio = {
            nome: "",
            email: "",
            senha: "",
            confirmarSenha: "",
            status: "Ativo",
            nivel: "Usuario"
        };
        setUsuarioSelecionado(usuarioVazio);
        setUsuarioOriginal(null);
        setHabilitarSalvar(false);
    }

    function usuarioFoiAlterado(atual, original) {
        const mexeuNaSenha =
            (atual.senha && atual.senha.length > 0) ||
            (atual.confirmarSenha && atual.confirmarSenha.length > 0);

        const senhaValida =
            atual.senha &&
            atual.confirmarSenha &&
            atual.senha === atual.confirmarSenha;

        const dadosAlterados =
            atual.nome !== original.nome ||
            atual.email !== original.email ||
            atual.status !== original.status ||
            atual.nivel !== original.nivel;

        return dadosAlterados || (mexeuNaSenha && senhaValida);
    }

    function gerarResumoDetalhado(atual, original, alteracoes) {
        const nomesCampos = {
            nome: "Nome",
            email: "Email",
            status: "Status",
            nivel: "Nível",
            senha: "Senha"
        };

        return Object.keys(alteracoes)
            .map((campo) => {
                if (campo === "senha") {
                    return `${nomesCampos[campo]}: ****** → (nova senha)`;
                }
                const valorAntigo = original[campo] ?? "(vazio)";
                const valorNovo = atual[campo] ?? "(vazio)";

                return `${nomesCampos[campo]}: ${valorAntigo} → ${valorNovo}`;
            })
            .join("\n");
    }

    function obterAlteracoes(atual, original) {
        const alteracoes = {};

        if (atual.nome !== original.nome) alteracoes.nome = atual.nome;
        if (atual.email !== original.email) alteracoes.email = atual.email;
        if (atual.status !== original.status) alteracoes.status = atual.status;
        if (atual.nivel !== original.nivel) alteracoes.nivel = atual.nivel;

        const mexeuNaSenha =
            (atual.senha && atual.senha.length > 0) ||
            (atual.confirmarSenha && atual.confirmarSenha.length > 0);

        const senhaValida =
            atual.senha &&
            atual.confirmarSenha &&
            atual.senha === atual.confirmarSenha;

        if (mexeuNaSenha && senhaValida) {
            alteracoes.senha = atual.senha;
        }

        return alteracoes;
    }

    function handleChange(e) {
        const { name, value } = e.target;
        let novosErros = { ...erros };

        if (name === "nome") {
            if (value.length < 3) {
                novosErros.nome = "O nome deve ter pelo menos 3 caracteres.";
            } else if (value.length > 80) {
                novosErros.nome = "O nome pode ter no máximo 80 caracteres.";
            } else {
                delete novosErros.nome;
            }
        }

        if (name === "email") {
            const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            if (!emailValido) {
                novosErros.email = "Email inválido.";
            } else {
                delete novosErros.email;
            }
        }

        if (name === "senha") {
            if (value.length > 0 && value.length < 6) {
                novosErros.senha = "A senha deve ter pelo menos 6 caracteres.";
            } else {
                delete novosErros.senha;
            }

            if (usuarioSelecionado.confirmarSenha && value !== usuarioSelecionado.confirmarSenha) {
                novosErros.confirmarSenha = "As senhas não coincidem.";
            } else {
                delete novosErros.confirmarSenha;
            }
        }

        if (name === "confirmarSenha") {
            if (value !== usuarioSelecionado.senha) {
                novosErros.confirmarSenha = "As senhas não coincidem.";
            } else {
                delete novosErros.confirmarSenha;
            }
        }

        setErros(novosErros);

        setUsuarioSelecionado((prev) => {
            const atualizado = { ...prev, [name]: value };

            if (modo === "editar" && usuarioOriginal) {
                setHabilitarSalvar(usuarioFoiAlterado(atualizado, usuarioOriginal));
            }

            if (modo === "criar") {
                const podeSalvar =
                    atualizado.nome &&
                    atualizado.email &&
                    atualizado.senha &&
                    atualizado.confirmarSenha &&
                    atualizado.senha === atualizado.confirmarSenha &&
                    Object.keys(novosErros).length === 0;

                setHabilitarSalvar(podeSalvar);
            }

            return atualizado;
        });
    }

    async function criarUsuario() {
        try {
            const confirmar = window.confirm("Deseja criar este usuário?");
            if (!confirmar) return;

            const payload = {
                Nome: usuarioSelecionado.nome,
                Email: usuarioSelecionado.email,
                Senha: usuarioSelecionado.senha,
                Status: usuarioSelecionado.status,
                Nivel: usuarioSelecionado.nivel
            };

            const response = await fetch("https://localhost:7008/api/usuarios/createuser", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const erroText = await response.text();
                throw new Error(erroText || "Erro ao criar usuário");
            }

            alert("Usuário criado com sucesso!");
            fecharModal();
        } catch (error) {
            console.error("Erro:", error);
            alert(error.message);
        }
    }

    async function salvarAlteracoes() {
        if (modo === "criar") {
            await criarUsuario();
            return;
        }

        const id = usuarioSelecionado.iD_Usuario;

        if (!usuarioFoiAlterado(usuarioSelecionado, usuarioOriginal)) return;

        const alteracoes = obterAlteracoes(usuarioSelecionado, usuarioOriginal);

        try {
            const resumo = gerarResumoDetalhado(usuarioSelecionado, usuarioOriginal, alteracoes);

            const confirmar = window.confirm(`Alterações:\n\n${resumo}\n\nDeseja salvar?`);
            if (!confirmar) return;

            const payload = {
                ID_Usuario: parseInt(id),
                Nome: alteracoes.nome,
                Email: alteracoes.email,
                Status: alteracoes.status,
                Nivel: alteracoes.nivel,
                Senha: alteracoes.senha
            };

            Object.keys(payload).forEach((key) => {
                if (payload[key] === undefined || payload[key] === null || payload[key] === "") {
                    delete payload[key];
                }
            });

            const response = await fetch("https://localhost:7008/api/usuarios/updateuser", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const erroText = await response.text();
                throw new Error(erroText || "Erro ao atualizar usuário");
            }

            alert("Usuário atualizado com sucesso!");

            setUsuarioOriginal(usuarioSelecionado);
            setHabilitarSalvar(false);

            setUsuarioSelecionado((prev) => ({
                ...prev,
                senha: "",
                confirmarSenha: ""
            }));
        } catch (error) {
            console.error("Erro:", error);
            alert(error.message);
        }
    }

    if (loading) return <p className="loading">Carregando usuários...</p>;
    if (error) return <p className="erro">{error}</p>;

    const usuariosFiltrados = usuarios
        .filter((u) => {
            const termo = filtro.toLowerCase();
            const nome = (u.nome || "").toLowerCase();
            const email = (u.email || "").toLowerCase();
            const nivel = (u.nivel || "").toLowerCase();
            return nome.includes(termo) || email.includes(termo) || nivel.includes(termo);
        })
        .sort((a, b) => {
            const statusA = (a.status || "").toLowerCase();
            const statusB = (b.status || "").toLowerCase();

            if (statusA !== statusB) {
                if (statusA === "ativo") return -1;
                if (statusB === "ativo") return 1;
            }

            return (a.nome || "").localeCompare(b.nome || "", "pt-BR", {
                sensitivity: "base"
            });
        });

    function renderLista() {
        return (
            <>
                <div className="usuarios-header">
                    <input
                        type="text"
                        className="usuarios-pesquisa"
                        placeholder="Pesquisar usuário..."
                        value={filtro}
                        onChange={(e) => setFiltro(e.target.value)}
                    />
                    <button className="btn-adicionar" onClick={handleAdicionar}>
                        Adicionar
                    </button>
                </div>

                {usuariosFiltrados.length === 0 ? (
                    <p className="sem-usuarios">Nenhum usuário encontrado.</p>
                ) : (
                    <div className="usuarios-lista">
                        {usuariosFiltrados.map((u, i) => (
                            <div
                                key={u.iD_Usuario || i}
                                className="usuario-card"
                                onClick={() => {
                                    handleUsuarioClick(u);
                                    setAbaAtiva("info");
                                }}
                            >
                                <div className="usuario-info">
                                    <div><strong>Nome:</strong> {u.nome}</div>
                                    <div><strong>Email:</strong> {u.email}</div>
                                    <div>
                                        <strong>Status:</strong>{" "}
                                        <span className={`status ${u.status === "Ativo" ? "ativo" : "inativo"}`}>
                                            {u.status}
                                        </span>
                                    </div>
                                    <div><strong>Nível:</strong> {u.nivel}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </>
        );
    }

    function renderForm() {
        return (
            <div className="form-usuario-container">
                <div className="form-header">
                    <h2>{modo === "criar" ? "Cadastrar Usuário" : "Editar Usuário"}</h2>
                    <button className="btn-fechar" onClick={fecharModal}>
                        ✕
                    </button>
                </div>

                <div className="form-tabs">
                    <button
                        className={`tab-link ${abaAtiva === "info" ? "active" : ""}`}
                        onClick={() => setAbaAtiva("info")}
                    >
                        Informações
                    </button>
                    <button
                        className={`tab-link ${abaAtiva === "relacionamento" ? "active" : ""}`}
                        onClick={() => setAbaAtiva("relacionamento")}
                    >
                        Relacionamentos
                    </button>
                </div>

                <div className="tab-content">
                    {abaAtiva === "info" && (
                        <>
                            <div className="form-row">
                                <div className="form-group col-full">
                                    <label>Nome</label>
                                    <input
                                        type="text"
                                        name="nome"
                                        value={usuarioSelecionado.nome || ""}
                                        onChange={handleChange}
                                    />
                                    {erros.nome && <span className="erro-campo">{erros.nome}</span>}
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group col-full">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={usuarioSelecionado.email || ""}
                                        onChange={handleChange}
                                    />
                                    {erros.email && <span className="erro-campo">{erros.email}</span>}
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group col-full">
                                    <label>Status</label>
                                    <select
                                        name="status"
                                        value={usuarioSelecionado.status || "Ativo"}
                                        onChange={handleChange}
                                    >
                                        <option value="Ativo">Ativo</option>
                                        <option value="Desativado">Desativado</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group col-full">
                                    <label>Nível</label>
                                    <select
                                        name="nivel"
                                        value={usuarioSelecionado.nivel || "Usuario"}
                                        onChange={handleChange}
                                    >
                                        <option value="Master">Master</option>
                                        <option value="Admin">Admin</option>
                                        <option value="Lider">Líder</option>
                                        <option value="Usuario">Usuário</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group col-full">
                                    <label>Senha</label>
                                    <input
                                        type="password"
                                        name="senha"
                                        value={usuarioSelecionado.senha || ""}
                                        onChange={handleChange}
                                    />
                                    {erros.senha && <span className="erro-campo">{erros.senha}</span>}
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group col-full">
                                    <label>Confirmar Senha</label>
                                    <input
                                        type="password"
                                        name="confirmarSenha"
                                        value={usuarioSelecionado.confirmarSenha || ""}
                                        onChange={handleChange}
                                    />
                                    {erros.confirmarSenha && (
                                        <span className="erro-campo">{erros.confirmarSenha}</span>
                                    )}
                                </div>
                            </div>
                        </>
                    )}

                    {abaAtiva === "relacionamento" && (
                        <div style={{ color: "#666" }}>
                            Em breve você poderá configurar relacionamentos aqui...
                        </div>
                    )}
                </div>

                <div className="form-footer">
                    <button
                        className="btn-salvar"
                        onClick={salvarAlteracoes}
                        disabled={!habilitarSalvar || Object.keys(erros).length > 0}
                    >
                        {modo === "criar" ? "Criar Usuário" : "Salvar Alterações"}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="usuarios-container">
            {!usuarioSelecionado ? renderLista() : renderForm()}
        </div>
    );
}