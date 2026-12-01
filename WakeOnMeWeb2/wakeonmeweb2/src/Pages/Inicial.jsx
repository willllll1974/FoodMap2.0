import React, { useEffect, useState } from "react";
import "../PagesCSS/Inicial.css";

// Importação dos componentes filhos modularizados
import AlterarSenha from "../components/AlterarSenha";
import Usuarios from "../components/Usuarios";
import Empresas from "../components/Empresas";

// Componente Dispositivos (pode ser movido para src/components/Dispositivos.js no futuro)
function Dispositivos() {
    return <h2>Dispositivos registrados...</h2>;
}

export default function Inicial() {
    const [userName, setUserName] = useState("Carregando...");
    const [userLevel, setUserLevel] = useState("");
    const [openTabs, setOpenTabs] = useState([]); // abas abertas
    const [activeTab, setActiveTab] = useState(""); // aba ativa    

    useEffect(() => {
        async function fetchUserInfo() {
            try {
                const response = await fetch(
                    "https://localhost:7008/api/Usuarios/me",
                    {
                        method: "GET",
                        credentials: "include", // envia o cookie de autenticação
                    }
                );

                if (!response.ok)
                    throw new Error("Erro ao buscar usuário.");

                const data = await response.json();

                setUserName(data.nome);
                setUserLevel(data.nivel);

            } catch (error) {
                console.error("Erro ao obter usuário:", error);
                setUserName("Erro ao carregar");
            }
        }

        fetchUserInfo();
    }, []);

    // --- Função para abrir aba ---
    const openTab = (key, title) => {
        setOpenTabs((prev) => {
            // evita duplicar se já estiver aberta
            const exists = prev.some((t) => t.key === key);
            if (exists) return prev;
            return [...prev, { key, title }];
        });
        setActiveTab(key);
    };

    // --- Fechar aba ---
    const closeTab = (key) => {
        setOpenTabs((prev) => {
            const newTabs = prev.filter((t) => t.key !== key);

            // Se fechou a aba ativa, alterna para a última restante
            if (activeTab === key) {
                if (newTabs.length > 0) {
                    setActiveTab(newTabs[newTabs.length - 1].key);
                } else {
                    setActiveTab("");
                }
            }

            return newTabs;
        });
    };

    // --- Renderiza componente da aba ---
    const renderTabContent = (key) => {
        switch (key) {
            case "alterarSenha":
                return <AlterarSenha fecharAba={() => closeTab("alterarSenha")} />;
            case "usuarios":
                return <Usuarios />;
            case "dispositivos":
                return <Dispositivos />;
            case "empresas":
                return <Empresas />;
            default:
                return null;
        }
    };

    return (
        <div className="inicial-container">
            {/* ===== Cabeçalho ===== */}
            <header className="inicial-header">
                <div className="inicial-logo">FOOD MAP</div>
                <div className="inicial-user-info">
                    <span className="user-name">{userName}</span>
                    <span className="user-level">{userLevel}</span>
                </div>
            </header>

            {/* ===== Menu ===== */}
            <nav className="inicial-menu">
                <div className="menu-item">
                    <button className="menu-btn">Contas</button>
                    <div className="submenu">
                        <button onClick={() => openTab("alterarSenha", "Alterar Senha")}>
                            Alterar Minha Senha
                        </button>
                        <button onClick={() => openTab("usuarios", "Usuários")}>
                            Usuários
                        </button>
                    </div>
                </div>

                <div className="menu-item">
                    <button className="menu-btn">Gerenciamento</button>
                    <div className="submenu">
                        <button onClick={() => openTab("dispositivos", "Dispositivos")}>
                            Dispositivos
                        </button>
                    </div>
                </div>

                <div className="menu-item">
                    <button className="menu-btn">Configurações</button>
                    <div className="submenu">
                        <button onClick={() => openTab("empresas", "Empresas")}>
                            Empresas
                        </button>
                    </div>
                </div>
            </nav>

            {/* ===== Área de Abas ===== */}
            <div className="tabs-bar">
                {openTabs.map((tab) => (
                    <div
                        key={tab.key}
                        className={`tab-btn ${tab.key === activeTab ? "active" : ""}`}
                        onClick={() => setActiveTab(tab.key)}
                    >
                        {tab.title}
                        <span
                            className="close-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                closeTab(tab.key);
                            }}
                        >
                            ✕
                        </span>
                    </div>
                ))}
            </div>

            {/* ===== Conteúdo ===== */}
            <main className="inicial-content">
                {openTabs.map((tab) => (
                    <div
                        key={tab.key}
                        style={{ display: tab.key === activeTab ? "block" : "none" }}
                    >
                        {renderTabContent(tab.key)}
                    </div>
                ))}

                {openTabs.length === 0 && (
                    <div className="welcome-container">
                        <h2>Bem-vindo, {userName} 👋</h2>
                    </div>
                )}
            </main>
        </div>
    );
}