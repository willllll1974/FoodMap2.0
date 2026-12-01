import React, { useState } from 'react';

export default function AlterarSenha() {
    const [senhaAtual, setSenhaAtual] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    const podeSalvar =
        senhaAtual &&
        senha &&
        confirmarSenha &&
        senha.length >= 6 &&
        senha === confirmarSenha;

    async function salvarSenha(e) {
        e.preventDefault();

        setErro("");
        setSucesso("");

        if (senha.length < 6) {
            setErro("A senha deve ter pelo menos 6 caracteres.");
            return;
        }

        if (senha !== confirmarSenha) {
            setErro("As senhas não coincidem.");
            return;
        }

        try {
            const response = await fetch(
                "https://localhost:7008/api/Usuarios/password",
                {
                    method: "PUT",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        senhaAtual: senhaAtual,
                        novaSenha: senha
                    })
                }
            );

            if (!response.ok) {
                const texto = await response.text();
                setErro(texto || "Erro ao alterar a senha.");
                return;
            }

            setSucesso("Senha alterada com sucesso!");
            setSenha("");
            setConfirmarSenha("");
            setSenhaAtual("");

        } catch (error) {
            console.error(error);
            setErro("Erro de conexão com o servidor.");
        }
    }

    return (
        <form className="alterar-senha-container" onSubmit={salvarSenha}>
            <h2>Alterar Minha Senha</h2>

            <input
                type="password"
                className="alterar-senha-input"
                placeholder="Senha atual"
                value={senhaAtual}
                onChange={(e) => setSenhaAtual(e.target.value)}
            />

            <input
                type="password"
                className="alterar-senha-input"
                placeholder="Nova senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
            />

            <input
                type="password"
                className="alterar-senha-input"
                placeholder="Confirmar senha"
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
            />

            {erro && <p className="msg-erro">{erro}</p>}
            {sucesso && <p className="msg-sucesso">{sucesso}</p>}

            <button type="submit" className="btn-salvar" disabled={!podeSalvar}>
                Salvar Senha
            </button>
        </form>
    );
}