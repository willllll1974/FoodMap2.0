import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 🔹 import do hook
import "../PagesCSS/Login.css";

export default function Login() {
    const [email, setEmail] = useState('');
    const [hashSenha, setHashSenha] = useState('');
    const navigate = useNavigate(); // 🔹 inicializa o hook

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const resposta = await fetch('https://localhost:7008/api/Usuarios/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({ email, hashSenha })
            });

            if (!resposta.ok) {
                alert('Usuário ou senha incorretos!');
                return;
            }

            const dados = await resposta.json();
            localStorage.setItem('Usuario_ID', dados.iD_Usuario);

            // 🔹 Redireciona para a página Inicial usando React Router
            navigate("/Inicial");

        } catch (erro) {
            console.error('Erro ao tentar login:', erro);
            alert('Erro na conexão com o servidor.');
        }
    }


    return (
        <div className="login-grid">
            {/* Lado esquerdo - Login */}
            <div className="login-left">
                <form onSubmit={handleSubmit}>
                    <h1>FOOD MAP</h1>
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <label>Senha</label>
                    <input
                        type="password"
                        value={hashSenha}
                        onChange={(e) => setHashSenha(e.target.value)}
                        required
                    />
                    <button type="submit">Entrar</button>                  
                </form>
            </div>

            {/* Lado direito - visual impactante */}
            <div className="login-right">
                          
            </div>
        </div>
    );
}
