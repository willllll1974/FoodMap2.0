import React, { useState, useEffect } from 'react';

export default function Empresas() {
    // ESTADOS DE NAVEGAÇÃO E DADOS
    const [tela, setTela] = useState("agrupadores");
    const [modo, setModo] = useState("editar");
    const [filtro, setFiltro] = useState("");

    // DADOS DAS LISTAS
    const [agrupadores, setAgrupadores] = useState([]);
    const [empresas, setEmpresas] = useState([]);

    // ESTADOS ATUAIS (O que está sendo editado)
    const [agrupadorSelecionado, setAgrupadorSelecionado] = useState(null);
    const [empresaSelecionada, setEmpresaSelecionada] = useState(null);

    // ESTADOS ORIGINAIS (Para comparação/resumo de alterações)
    const [agrupadorOriginal, setAgrupadorOriginal] = useState(null);
    const [empresaOriginal, setEmpresaOriginal] = useState(null);
    const [unidadeOriginal, setUnidadeOriginal] = useState(null);

    // ABAS E ENDEREÇO DA UNIDADE
    const [abaAtiva, setAbaAtiva] = useState("info");
    const [endereco, setEndereco] = useState({
        logradouro: "", numero: "", bairro: "", cidade: "", estado: "", cep: "", complemento: ""
    });

    // =========================================================================
    // 1. CARREGAMENTO INICIAL
    // =========================================================================
    useEffect(() => {
        carregarAgrupadores();
        carregarEmpresas();
    }, []);

    async function carregarAgrupadores() {
        try {
            const response = await fetch("https://localhost:7008/api/Agrupadores", { method: "GET", credentials: "include" });
            if (response.ok) {
                const data = await response.json();
                setAgrupadores(data.map(normalizarAgrupador));
            }
        } catch (error) { console.error("Erro agrupadores:", error); }
    }

    async function carregarEmpresas() {
        try {
            const response = await fetch("https://localhost:7008/api/Empresas", { method: "GET", credentials: "include" });
            if (response.ok) {
                const data = await response.json();
                setEmpresas(data.map(normalizarEmpresa));
            }
        } catch (error) { console.error("Erro empresas:", error); }
    }

    async function carregarUnidades(empresaId) {
        try {
            const response = await fetch(`https://localhost:7008/api/Unidades/empresa/${empresaId}`, { method: "GET", credentials: "include" });
            if (response.ok) {
                const data = await response.json();
                const unidadesFormatadas = data.map(u => ({
                    id: u.id || u.ID_Unidade || u.iD_Unidade,
                    empresaId: u.empresaID || u.EmpresaID,
                    nomeFantasia: u.nomeFantasia || u.NomeFantasia,
                    razaoSocial: u.razaoSocial || u.RazaoSocial,
                    cnpj: u.cnpj || u.CNPJ,
                    tipo: u.tipo || u.Tipo,
                    status: u.status || u.Status,
                }));
                setEmpresaSelecionada(prev => ({ ...prev, unidades: unidadesFormatadas }));
            }
        } catch (error) { console.error("Erro unidades:", error); }
    }

    // =========================================================================
    // 2. NORMALIZADORES
    // =========================================================================
    function normalizarAgrupador(a) {
        return {
            id: a.id_Agrupador || a.ID_Agrupador || a.iD_Agrupador,
            nome: a.nome || a.Nome || "",
            tipo: a.tipo || a.Tipo || "Outro",
            data_Inicio: (a.data_Inicio || a.Data_Inicio || "").split('T')[0],
            data_Fim: (a.data_Fim || a.Data_Fim || "").split('T')[0],
            status: a.status || a.Status || "Ativo",
            descricao: a.descricao || a.Descricao || ""
        };
    }

    function normalizarEmpresa(e) {
        return {
            id: e.id || e.ID_Empresa || e.iD_Empresa,
            agrupadorID: e.agrupadorID || e.AgrupadorID || "",
            nomeAgrupador: e.nomeAgrupador || e.NomeAgrupador || "",
            nomeFantasia: e.nomeFantasia || e.NomeFantasia || "",
            razaoSocial: e.razaoSocial || e.RazaoSocial || "",
            cnpj: e.cnpj || e.CNPJ || "",
            status: e.status || e.Status || "Ativo",
            unidades: []
        };
    }

    function formatarCNPJ(valor) {
        return valor.replace(/\D/g, "").replace(/^(\d{2})(\d)/, "$1.$2").replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3").replace(/\.(\d{3})(\d)/, ".$1/$2").replace(/(\d{4})(\d)/, "$1-$2").slice(0, 18);
    }

    function formatarTelefone(valor) {
        return valor.replace(/\D/g, "").slice(0, 11).replace(/^(\d{2})(\d)/g, "($1) $2").replace(/(\d{5})(\d)/, "$1-$2");
    }

    // =========================================================================
    // 3. LÓGICA DE COMPARAÇÃO E AVISOS
    // =========================================================================
    const dicionarioCampos = {
        nome: "Nome", tipo: "Tipo", data_Inicio: "Data Início", data_Fim: "Data Fim", status: "Status", descricao: "Descrição",
        agrupadorID: "ID Agrupador", nomeFantasia: "Nome Fantasia", razaoSocial: "Razão Social", cnpj: "CNPJ",
        endereco: "Endereço", responsaveis: "Responsáveis"
    };

    function gerarResumo(original, atual, alteracoes) {
        return alteracoes.map(campo => {
            if (campo === "endereco" || campo === "responsaveis") return `${dicionarioCampos[campo]}: (Dados modificados internamente)`;
            return `${dicionarioCampos[campo] || campo}: ${original[campo] || "(vazio)"} → ${atual[campo] || "(vazio)"}`;
        }).join("\n");
    }

    function verificarAlteracoesAgrupador() {
        if (modo === "criar") return { alterado: true, valido: !!agrupadorSelecionado?.nome };
        if (!agrupadorOriginal || !agrupadorSelecionado) return { alterado: false, valido: false, alteracoes: [] };

        const keys = ["nome", "tipo", "data_Inicio", "data_Fim", "status", "descricao"];
        const alteracoes = keys.filter(k => (agrupadorSelecionado[k] || "") !== (agrupadorOriginal[k] || ""));

        return { alterado: alteracoes.length > 0, valido: !!agrupadorSelecionado.nome, alteracoes };
    }

    function verificarAlteracoesEmpresa() {
        if (modo === "criar") return { alterado: true, valido: !!(empresaSelecionada?.nomeFantasia && empresaSelecionada?.razaoSocial && empresaSelecionada?.agrupadorID) };
        if (!empresaOriginal || !empresaSelecionada) return { alterado: false, valido: false, alteracoes: [] };

        const keys = ["agrupadorID", "nomeFantasia", "razaoSocial", "cnpj", "status"];
        const alteracoes = keys.filter(k => String(empresaSelecionada[k] || "") !== String(empresaOriginal[k] || ""));

        return { alterado: alteracoes.length > 0, valido: !!(empresaSelecionada.nomeFantasia && empresaSelecionada.razaoSocial && empresaSelecionada.agrupadorID), alteracoes };
    }

    function verificarAlteracoesUnidade() {
        const atual = empresaSelecionada?.unidadeSelecionada;
        if (modo === "criarUnidade") return { alterado: true, valido: !!(atual?.nomeFantasia && atual?.razaoSocial) };
        if (!unidadeOriginal || !atual) return { alterado: false, valido: false, alteracoes: [] };

        const keys = ["nomeFantasia", "razaoSocial", "cnpj", "tipo", "status"];
        const alteracoes = keys.filter(k => (atual[k] || "") !== (unidadeOriginal[k] || ""));

        if (JSON.stringify(atual.endereco) !== JSON.stringify(unidadeOriginal.endereco)) alteracoes.push("endereco");
        if (JSON.stringify(atual.responsaveis) !== JSON.stringify(unidadeOriginal.responsaveis)) alteracoes.push("responsaveis");

        return { alterado: alteracoes.length > 0, valido: !!(atual.nomeFantasia && atual.razaoSocial), alteracoes };
    }

    // =========================================================================
    // 4. HANDLERS DE NAVEGAÇÃO E CLIQUES
    // =========================================================================
    function handleAgrupadorClick(agrupador) {
        setAgrupadorSelecionado(agrupador);
        setFiltro("");
        setTela("empresas");
    }
    function handleEditarAgrupador(e, agrupador) {
        e.stopPropagation();
        setAgrupadorSelecionado(JSON.parse(JSON.stringify(agrupador)));
        setAgrupadorOriginal(JSON.parse(JSON.stringify(agrupador)));
        setModo("editar");
        setTela("formAgrupador");
    }
    function handleAdicionarAgrupador() {
        const novo = { nome: "", tipo: "Outro", data_Inicio: "", data_Fim: "", status: "Ativo", descricao: "" };
        setAgrupadorSelecionado(novo);
        setAgrupadorOriginal(null);
        setModo("criar");
        setTela("formAgrupador");
    }

    function handleEmpresaClick(empresa) {
        setEmpresaSelecionada({ ...empresa, unidades: [] });
        setFiltro("");
        setTela("unidades");
        carregarUnidades(empresa.id);
    }
    function handleEditarEmpresa(e, empresa) {
        e.stopPropagation();
        setEmpresaSelecionada(JSON.parse(JSON.stringify(empresa)));
        setEmpresaOriginal(JSON.parse(JSON.stringify(empresa)));
        setModo("editar");
        setTela("formEmpresa");
    }
    function handleAdicionarEmpresa() {
        const nova = { agrupadorID: agrupadorSelecionado.id, nomeFantasia: "", razaoSocial: "", cnpj: "", status: "Ativo" };
        setEmpresaSelecionada(nova);
        setEmpresaOriginal(null);
        setModo("criar");
        setTela("formEmpresa");
    }

    async function handleEditarUnidade(e, unidade) {
        e.stopPropagation();
        setAbaAtiva("info");
        setModo("editarUnidade");
        setTela("formUnidade");

        try {
            const response = await fetch(`https://localhost:7008/api/Unidades/complementos/unidade/${unidade.id}`, { method: "GET", credentials: "include" });
            if (!response.ok) throw new Error("Erro ao carregar complementos");
            const data = await response.json();

            const endFormatado = data.endereco ? {
                id: data.endereco.id ?? null, logradouro: data.endereco.logradouro ?? "", numero: data.endereco.numero ?? "",
                bairro: data.endereco.bairro ?? "", cidade: data.endereco.cidade ?? "", estado: data.endereco.estado ?? "",
                cep: data.endereco.cep ?? "", complemento: data.endereco.complemento ?? ""
            } : { id: null, logradouro: "", numero: "", bairro: "", cidade: "", estado: "", cep: "", complemento: "" };

            const respFormatados = (data.responsaveis || []).map(r => ({
                ID_Responsavel: r.id ?? null, Nome: r.nome ?? "", Cargo: r.cargo ?? "",
                contatos: (r.contatos || []).map(c => ({ ID_Contato_Responsavel: c.id ?? null, Tipo: c.tipo ?? "", Valor: c.valor ?? "" }))
            }));

            const unidadeCompleta = { ...unidade, endereco: endFormatado, responsaveis: respFormatados };

            setEndereco(endFormatado);
            setEmpresaSelecionada(prev => ({ ...prev, unidadeSelecionada: unidadeCompleta }));
            setUnidadeOriginal(JSON.parse(JSON.stringify(unidadeCompleta)));

        } catch (error) { console.error("Erro", error); }
    }

    // =========================================================================
    // 5. HANDLERS DOS FORMULÁRIOS
    // =========================================================================
    function handleChangeAgrupador(e) {
        const { name, value } = e.target;
        setAgrupadorSelecionado(prev => ({ ...prev, [name]: value }));
    }

    function handleChangeEmpresa(e) {
        let { name, value } = e.target;
        if (name === "cnpj") value = formatarCNPJ(value);
        setEmpresaSelecionada(prev => ({ ...prev, [name]: value }));
    }

    function handleChangeUnidade(e) {
        let { name, value } = e.target;
        if (name === "cnpj") value = formatarCNPJ(value);
        setEmpresaSelecionada(prev => ({ ...prev, unidadeSelecionada: { ...(prev.unidadeSelecionada || {}), [name]: value } }));
    }

    const handleChangeEndereco = (e) => {
        let { name, value } = e.target;
        if (name === "cep") value = value.replace(/\D/g, "").slice(0, 8).replace(/^(\d{5})(\d)/, "$1-$2");
        setEndereco(prev => {
            const novo = { ...prev, [name]: value };
            setEmpresaSelecionada(prevEmp => ({ ...prevEmp, unidadeSelecionada: { ...prevEmp.unidadeSelecionada, endereco: { ...prevEmp.unidadeSelecionada?.endereco, ...novo } } }));
            return novo;
        });
    };

    const buscarCEP = async () => {
        const cepLimpo = endereco.cep.replace(/\D/g, "");
        if (cepLimpo.length !== 8) return alert("Digite um CEP válido com 8 dígitos.");
        try {
            const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
            const data = await response.json();
            if (data.erro) return alert("CEP não encontrado.");
            setEndereco(prev => ({ ...prev, logradouro: data.logradouro, bairro: data.bairro, cidade: data.localidade, estado: data.uf, complemento: data.complemento || "" }));
            setEmpresaSelecionada(prevEmp => ({
                ...prevEmp,
                unidadeSelecionada: {
                    ...prevEmp.unidadeSelecionada,
                    endereco: { ...prevEmp.unidadeSelecionada?.endereco, logradouro: data.logradouro, bairro: data.bairro, cidade: data.localidade, estado: data.uf, complemento: data.complemento || "" }
                }
            }));
        } catch (error) { console.error("Erro CEP", error); }
    };

    // =========================================================================
    // 6. FUNÇÕES DE SALVAR
    // =========================================================================
    async function salvarAgrupador() {
        const status = verificarAlteracoesAgrupador();
        if (!status.valido) return;

        if (modo === "criar") {
            const confirmar = window.confirm("Deseja criar este agrupador?");
            if (!confirmar) return;
        } else {
            if (!status.alterado) return;
            const resumo = gerarResumo(agrupadorOriginal, agrupadorSelecionado, status.alteracoes);
            const confirmar = window.confirm(`Alterações no Agrupador:\n\n${resumo}\n\nDeseja salvar?`);
            if (!confirmar) return;
        }

        try {
            const { id, nome, tipo, data_Inicio, data_Fim, status: st, descricao } = agrupadorSelecionado;
            const url = modo === "criar" ? "https://localhost:7008/api/Agrupadores" : `https://localhost:7008/api/Agrupadores/${id}`;
            const method = modo === "criar" ? "POST" : "PUT";

            const response = await fetch(url, {
                method, credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nome, tipo, data_Inicio: data_Inicio || null, data_Fim: data_Fim || null, status: st, descricao })
            });

            if (!response.ok) throw new Error(await response.text());
            alert(`Agrupador ${modo === "criar" ? "criado" : "atualizado"} com sucesso!`);
            await carregarAgrupadores();
            setTela("agrupadores");
        } catch (error) { alert(error.message); }
    }

    async function salvarEmpresaData() {
        const status = verificarAlteracoesEmpresa();
        if (!status.valido) return;

        if (modo === "criar") {
            const confirmar = window.confirm("Deseja criar esta empresa?");
            if (!confirmar) return;
        } else {
            if (!status.alterado) return;
            const resumo = gerarResumo(empresaOriginal, empresaSelecionada, status.alteracoes);
            const confirmar = window.confirm(`Alterações na Empresa:\n\n${resumo}\n\nDeseja salvar?`);
            if (!confirmar) return;
        }

        try {
            const { id, agrupadorID, nomeFantasia, razaoSocial, cnpj, status: st } = empresaSelecionada;
            const url = modo === "criar" ? "https://localhost:7008/api/Empresas" : `https://localhost:7008/api/Empresas/${id}`;
            const method = modo === "criar" ? "POST" : "PUT";

            const response = await fetch(url, {
                method, credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ agrupadorID: Number(agrupadorID), nomeFantasia, razaoSocial, cnpj, status: st })
            });

            if (!response.ok) throw new Error(await response.text());
            alert(`Empresa ${modo === "criar" ? "criada" : "atualizada"} com sucesso!`);
            await carregarEmpresas();
            setTela("empresas");
        } catch (error) { alert(error.message); }
    }

    async function salvarUnidadeData() {
        const status = verificarAlteracoesUnidade();
        if (!status.valido) return;

        const unidade = empresaSelecionada?.unidadeSelecionada;

        if (modo === "criarUnidade") {
            const confirmar = window.confirm("Deseja criar esta unidade?");
            if (!confirmar) return;
        } else {
            if (!status.alterado) return;
            const resumo = gerarResumo(unidadeOriginal, unidade, status.alteracoes);
            const confirmar = window.confirm(`Alterações na Unidade:\n\n${resumo}\n\nDeseja salvar?`);
            if (!confirmar) return;
        }

        try {
            const url = modo === "criarUnidade" ? "https://localhost:7008/api/Unidades" : "https://localhost:7008/api/Unidades";
            const method = modo === "criarUnidade" ? "POST" : "PUT";

            const payload = modo === "criarUnidade"
                ? { empresaID: empresaSelecionada.id, nomeFantasia: unidade.nomeFantasia, razaoSocial: unidade.razaoSocial, cnpj: unidade.cnpj, tipo: unidade.tipo, status: unidade.status }
                : { id_Unidade: unidade.id, ...unidade };

            const response = await fetch(url, { method, credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
            if (!response.ok) throw new Error(await response.text());

            if (modo === "criarUnidade" && unidade.endereco) {
                const novaUnidade = await response.json();
                const unidadeId = novaUnidade.id || novaUnidade.id_Unidade || novaUnidade.ID_Unidade;
                await fetch("https://localhost:7008/api/endereco", {
                    method: "POST", credentials: "include", headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ unidadeID: unidadeId, ...unidade.endereco })
                });
            }

            alert(`Unidade ${modo === "criarUnidade" ? "criada" : "atualizada"} com sucesso!`);
            await carregarUnidades(empresaSelecionada.id);
            setTela("unidades");
        } catch (error) { alert(error.message); }
    }

    // =========================================================================
    // 7. RENDERIZADORES DE TELAS (LISTAGENS ORDENADAS)
    // =========================================================================

    // --- TELA 1: LISTA AGRUPADORES ---
    function renderListaAgrupadores() {
        const filtrados = agrupadores
            .filter(a => (a.nome || "").toLowerCase().includes(filtro.toLowerCase()))
            .sort((a, b) => {
                const statusA = (a.status || "").toLowerCase();
                const statusB = (b.status || "").toLowerCase();
                if (statusA !== statusB) {
                    if (statusA === "ativo") return -1;
                    if (statusB === "ativo") return 1;
                }
                return (a.nome || "").localeCompare(b.nome || "", "pt-BR", { sensitivity: "base" });
            });

        return (
            <div className="empresas-container">
                <div className="empresas-header">
                    <h2>Agrupadores (Redes/Franquias)</h2>
                    <div className="empresas-acoes">
                        <input type="text" className="empresas-pesquisa" placeholder="Pesquisar agrupador..." value={filtro} onChange={e => setFiltro(e.target.value)} />
                        <button className="btn-adicionar" onClick={handleAdicionarAgrupador}>Adicionar</button>
                    </div>
                </div>
                <div className="empresas-lista">
                    {filtrados.map(a => (
                        <div key={a.id} className="empresas-card" onClick={() => handleAgrupadorClick(a)}>
                            <div className="empresas-card-info">
                                <strong>{a.nome}</strong>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '4px' }}>
                                    <span style={{ fontSize: '12px', color: '#555' }}>Tipo: {a.tipo}</span>
                                    <span className={`status ${(a.status || '').toLowerCase() === "ativo" ? "ativo" : "inativo"}`}>{a.status || "Ativo"}</span>
                                </div>
                            </div>
                            <button className="empresas-card-editar" onClick={ev => handleEditarAgrupador(ev, a)}>Editar</button>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // --- FORMULÁRIO AGRUPADOR ---
    function renderFormAgrupador() {
        const status = verificarAlteracoesAgrupador();
        const bloquearBotao = !status.valido || (!status.alterado && modo !== "criar");

        return (
            <div className="empresas-container">
                <div className="empresas-header">
                    <h2>{modo === "criar" ? "Cadastrar Agrupador" : "Editar Agrupador"}</h2>
                    <button className="btn-voltar" onClick={() => setTela("agrupadores")}>Voltar</button>
                </div>
                <div className="empresas-form">
                    <div className="form-group">
                        <label>Nome do Agrupador</label>
                        <input type="text" name="nome" value={agrupadorSelecionado?.nome || ""} onChange={handleChangeAgrupador} />
                    </div>
                    <div className="form-group">
                        <label>Tipo</label>
                        <select name="tipo" value={agrupadorSelecionado?.tipo || "Outro"} onChange={handleChangeAgrupador}>
                            <option value="Evento">Evento</option>
                            <option value="Cidade">Cidade</option>
                            <option value="Outro">Outro</option>
                        </select>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Data Início (Opcional)</label>
                            <input type="date" name="data_Inicio" value={agrupadorSelecionado?.data_Inicio || ""} onChange={handleChangeAgrupador} />
                        </div>
                        <div className="form-group">
                            <label>Data Fim (Opcional)</label>
                            <input type="date" name="data_Fim" value={agrupadorSelecionado?.data_Fim || ""} onChange={handleChangeAgrupador} />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Status</label>
                        <select name="status" value={agrupadorSelecionado?.status || "Ativo"} onChange={handleChangeAgrupador}>
                            <option value="Ativo">Ativo</option>
                            <option value="Encerrado">Encerrado</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Descrição</label>
                        <textarea name="descricao" rows="3" value={agrupadorSelecionado?.descricao || ""} onChange={handleChangeAgrupador} style={{ padding: '8px 12px', border: '1px solid #ccc', borderRadius: '8px', fontSize: '14px', fontFamily: 'inherit' }}></textarea>
                    </div>
                    <button className="btn-salvar" onClick={salvarAgrupador} disabled={bloquearBotao}>
                        {modo === "criar" ? "Criar Agrupador" : "Salvar Alterações"}
                    </button>
                </div>
            </div>
        );
    }

    // --- TELA 2: LISTA EMPRESAS ---
    function renderListaEmpresas() {
        const empresasDoAgrupador = empresas.filter(e => e.agrupadorID === agrupadorSelecionado?.id);
        const filtradas = empresasDoAgrupador
            .filter(e => (e.nomeFantasia || "").toLowerCase().includes(filtro.toLowerCase()))
            .sort((a, b) => {
                const statusA = (a.status || "").toLowerCase();
                const statusB = (b.status || "").toLowerCase();
                if (statusA !== statusB) {
                    if (statusA === "ativo") return -1;
                    if (statusB === "ativo") return 1;
                }
                return (a.nomeFantasia || "").localeCompare(b.nomeFantasia || "", "pt-BR", { sensitivity: "base" });
            });

        return (
            <div className="empresas-container">
                <div className="empresas-header">
                    <h2>Empresas: {agrupadorSelecionado?.nome}</h2>
                    <div className="empresas-acoes">
                        <input type="text" className="empresas-pesquisa" placeholder="Pesquisar empresa..." value={filtro} onChange={e => setFiltro(e.target.value)} />
                        <button className="btn-adicionar" onClick={handleAdicionarEmpresa}>Adicionar</button>
                        <button className="btn-voltar" onClick={() => { setTela("agrupadores"); setAgrupadorSelecionado(null); setFiltro(""); }}>Voltar</button>
                    </div>
                </div>
                <div className="empresas-lista">
                    {filtradas.length === 0 ? (
                        <p style={{ padding: '20px', color: '#666', textAlign: 'center' }}>Nenhuma empresa encontrada neste agrupador.</p>
                    ) : (
                        filtradas.map(e => (
                            <div key={e.id} className="empresas-card" onClick={() => handleEmpresaClick(e)}>
                                <div className="empresas-card-info">
                                    <strong>{e.nomeFantasia}</strong>
                                    <span style={{ fontSize: '12px', color: '#555' }}>{e.razaoSocial} | CNPJ: {e.cnpj || "N/A"}</span>
                                    <div style={{ marginTop: '4px' }}>
                                        <span className={`status ${(e.status || '').toLowerCase() === 'ativo' ? "ativo" : "inativo"}`}>{e.status || "Ativo"}</span>
                                    </div>
                                </div>
                                <button className="empresas-card-editar" onClick={ev => handleEditarEmpresa(ev, e)}>Editar</button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        );
    }

    // --- FORMULÁRIO EMPRESA ---
    function renderFormEmpresa() {
        const status = verificarAlteracoesEmpresa();
        const bloquearBotao = !status.valido || (!status.alterado && modo !== "criar");

        return (
            <div className="empresas-container">
                <div className="empresas-header">
                    <h2>{modo === "criar" ? "Cadastrar Empresa" : "Editar Empresa"}</h2>
                    <button className="btn-voltar" onClick={() => setTela("empresas")}>Voltar</button>
                </div>
                <div className="empresas-form">
                    <div className="form-group">
                        <label>Agrupador</label>
                        <input type="text" value={agrupadorSelecionado?.nome || ""} disabled style={{ backgroundColor: '#eee', cursor: 'not-allowed' }} />
                    </div>
                    <div className="form-group">
                        <label>Nome Fantasia</label>
                        <input type="text" name="nomeFantasia" value={empresaSelecionada?.nomeFantasia || ""} onChange={handleChangeEmpresa} />
                    </div>
                    <div className="form-group">
                        <label>Razão Social</label>
                        <input type="text" name="razaoSocial" value={empresaSelecionada?.razaoSocial || ""} onChange={handleChangeEmpresa} />
                    </div>
                    <div className="form-group">
                        <label>CNPJ</label>
                        <input type="text" name="cnpj" value={empresaSelecionada?.cnpj || ""} onChange={handleChangeEmpresa} />
                    </div>
                    <div className="form-group">
                        <label>Status</label>
                        <select name="status" value={empresaSelecionada?.status || "Ativo"} onChange={handleChangeEmpresa}>
                            <option value="Ativo">Ativo</option>
                            <option value="Inativo">Inativo</option>
                        </select>
                    </div>
                    <button className="btn-salvar" onClick={salvarEmpresaData} disabled={bloquearBotao}>
                        {modo === "criar" ? "Criar Empresa" : "Salvar Alterações"}
                    </button>
                </div>
            </div>
        );
    }

    // --- TELA 3: LISTA UNIDADES ---
    function renderUnidades() {
        const filtradas = (empresaSelecionada?.unidades || [])
            .filter(u => (u.nomeFantasia || "").toLowerCase().includes(filtro.toLowerCase()))
            .sort((a, b) => {
                const statusA = (a.status || "").toLowerCase();
                const statusB = (b.status || "").toLowerCase();
                if (statusA !== statusB) {
                    if (statusA === "ativo") return -1;
                    if (statusB === "ativo") return 1;
                }
                return (a.nomeFantasia || "").localeCompare(b.nomeFantasia || "", "pt-BR", { sensitivity: "base" });
            });

        return (
            <div className="empresas-container">
                <div className="empresas-header">
                    <h2>Unidades: {empresaSelecionada?.nomeFantasia}</h2>
                    <div className="empresas-acoes">
                        <input type="text" className="empresas-pesquisa" placeholder="Pesquisar unidade..." value={filtro} onChange={e => setFiltro(e.target.value)} />
                        <button className="btn-adicionar" onClick={() => {
                            const novaUni = { nomeFantasia: "", razaoSocial: "", cnpj: "", tipo: "Filial", status: "Ativo", responsaveis: [], endereco: {} };
                            setEmpresaSelecionada(prev => ({ ...prev, unidadeSelecionada: novaUni }));
                            setUnidadeOriginal(null);
                            setAbaAtiva("info"); setModo("criarUnidade"); setTela("formUnidade");
                        }}>Adicionar</button>
                        <button className="btn-voltar" onClick={() => { setTela("empresas"); setEmpresaSelecionada(null); setFiltro(""); }}>Voltar</button>
                    </div>
                </div>
                <div className="empresas-lista">
                    {filtradas.length === 0 ? (
                        <p style={{ padding: '20px', color: '#666', textAlign: 'center' }}>Nenhuma unidade encontrada nesta empresa.</p>
                    ) : (
                        filtradas.map(u => (
                            <div key={u.id} className="empresas-card" onClick={ev => handleEditarUnidade(ev, u)}>
                                <div className="empresas-card-info">
                                    <strong>{u.nomeFantasia}</strong>
                                    <span style={{ fontSize: '12px', color: '#555' }}>{u.razaoSocial} | Tipo: {u.tipo}</span>
                                    <div style={{ marginTop: '4px' }}>
                                        <span className={`status ${(u.status || '').toLowerCase() === 'ativo' ? "ativo" : "inativo"}`}>{u.status || "Ativo"}</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        );
    }

    // --- FORMULÁRIO UNIDADE ---
    function renderFormUnidade() {
        const unidade = empresaSelecionada?.unidadeSelecionada;
        const statusVerificacao = verificarAlteracoesUnidade();
        const bloquearBotao = !statusVerificacao.valido || (!statusVerificacao.alterado && modo !== "criarUnidade");

        return (
            <div className="empresas-container">
                <div className="empresas-header">
                    <h2>{modo === "criarUnidade" ? "Cadastrar Unidade" : "Editar Unidade"}</h2>
                    <button className="btn-voltar" onClick={() => setTela("unidades")}>Voltar</button>
                </div>
                <div className="form-tabs">
                    <button className={`tab-link ${abaAtiva === 'info' ? 'active' : ''}`} onClick={() => setAbaAtiva('info')}>Informações</button>
                    <button className={`tab-link ${abaAtiva === 'endereco' ? 'active' : ''}`} onClick={() => setAbaAtiva('endereco')}>Endereço</button>
                    <button className={`tab-link ${abaAtiva === 'responsavel' ? 'active' : ''}`} onClick={() => setAbaAtiva('responsavel')}>Responsáveis</button>
                </div>

                <div className="empresas-form">
                    {abaAtiva === "info" && (
                        <div className="tab-content">
                            <div className="form-group"><label>Nome Fantasia</label><input type="text" name="nomeFantasia" value={unidade?.nomeFantasia || ""} onChange={handleChangeUnidade} /></div>
                            <div className="form-group"><label>Razão Social</label><input type="text" name="razaoSocial" value={unidade?.razaoSocial || ""} onChange={handleChangeUnidade} /></div>
                            <div className="form-group"><label>CNPJ</label><input type="text" name="cnpj" value={unidade?.cnpj || ""} onChange={handleChangeUnidade} /></div>
                            <div className="form-group"><label>Tipo</label><select name="tipo" value={unidade?.tipo || "Filial"} onChange={handleChangeUnidade}><option value="Matriz">Matriz</option><option value="Filial">Filial</option></select></div>
                            <div className="form-group"><label>Status</label><select name="status" value={unidade?.status || "Ativo"} onChange={handleChangeUnidade}><option value="Ativo">Ativo</option><option value="Inativo">Inativo</option></select></div>
                        </div>
                    )}
                    {abaAtiva === "endereco" && (
                        <div className="tab-content">
                            <div className="form-row">
                                <div className="form-group col-1"><label>CEP</label><input type="text" name="cep" maxLength={9} value={endereco.cep || ""} onChange={handleChangeEndereco} /></div>
                                <button type="button" className="btn-busca-cep" onClick={buscarCEP}>🔍</button>
                                <div className="form-group col-3"><label>Logradouro</label><input type="text" name="logradouro" value={endereco.logradouro || ""} onChange={handleChangeEndereco} /></div>
                            </div>
                            <div className="form-row">
                                <div className="form-group col-1"><label>Número</label><input type="text" name="numero" value={endereco.numero || ""} onChange={handleChangeEndereco} /></div>
                                <div className="form-group col-2"><label>Bairro</label><input type="text" name="bairro" value={endereco.bairro || ""} onChange={handleChangeEndereco} /></div>
                            </div>
                            <div className="form-row">
                                <div className="form-group col-3"><label>Cidade</label><input type="text" name="cidade" value={endereco.cidade || ""} onChange={handleChangeEndereco} /></div>
                                <div className="form-group col-1"><label>UF</label><input type="text" name="estado" maxLength={2} value={endereco.estado || ""} onChange={handleChangeEndereco} /></div>
                            </div>
                        </div>
                    )}
                    {abaAtiva === "responsavel" && (
                        <div className="tab-content">
                            <div className="responsavel-header"><h4>Lista de Responsáveis</h4><button type="button" className="btn-adicionar-item" onClick={() => setEmpresaSelecionada(prev => ({ ...prev, unidadeSelecionada: { ...prev.unidadeSelecionada, responsaveis: [...(prev.unidadeSelecionada?.responsaveis || []), { Nome: "", Cargo: "", contatos: [] }] } }))}>+ Novo</button></div>
                            {unidade?.responsaveis?.map((resp, index) => (
                                <div key={index} className="card-item-pessoal">
                                    <button type="button" className="btn-remover-responsavel" onClick={() => { const n = [...unidade.responsaveis]; n.splice(index, 1); setEmpresaSelecionada(p => ({ ...p, unidadeSelecionada: { ...p.unidadeSelecionada, responsaveis: n } })) }}>&times;</button>
                                    <div className="form-row">
                                        <div className="form-group"><label>Nome</label><input type="text" value={resp.Nome} onChange={e => { const n = [...unidade.responsaveis]; n[index].Nome = e.target.value; setEmpresaSelecionada(p => ({ ...p, unidadeSelecionada: { ...p.unidadeSelecionada, responsaveis: n } })) }} /></div>
                                        <div className="form-group"><label>Cargo</label><input type="text" value={resp.Cargo} onChange={e => { const n = [...unidade.responsaveis]; n[index].Cargo = e.target.value; setEmpresaSelecionada(p => ({ ...p, unidadeSelecionada: { ...p.unidadeSelecionada, responsaveis: n } })) }} /></div>
                                    </div>
                                    <button type="button" className="btn-add-contato" onClick={() => { const n = [...unidade.responsaveis]; n[index].contatos = [...(n[index].contatos || []), { Tipo: "Email", Valor: "" }]; setEmpresaSelecionada(p => ({ ...p, unidadeSelecionada: { ...p.unidadeSelecionada, responsaveis: n } })) }}>+ Contato</button>
                                    {resp.contatos?.map((contato, cIndex) => (
                                        <div key={cIndex} className="input-group-contato">
                                            <select value={contato.Tipo || "Email"} onChange={e => { const n = [...unidade.responsaveis]; n[index].contatos[cIndex].Tipo = e.target.value; n[index].contatos[cIndex].Valor = ""; setEmpresaSelecionada(p => ({ ...p, unidadeSelecionada: { ...p.unidadeSelecionada, responsaveis: n } })) }}><option value="Email">Email</option><option value="Telefone">Telefone</option></select>
                                            <input type="text" value={contato.Valor} onChange={e => { const n = [...unidade.responsaveis]; const v = e.target.value; n[index].contatos[cIndex].Valor = contato.Tipo === "Telefone" ? formatarTelefone(v) : v; setEmpresaSelecionada(p => ({ ...p, unidadeSelecionada: { ...p.unidadeSelecionada, responsaveis: n } })) }} />
                                            <button type="button" onClick={() => { const n = JSON.parse(JSON.stringify(unidade.responsaveis)); n[index].contatos.splice(cIndex, 1); setEmpresaSelecionada(p => ({ ...p, unidadeSelecionada: { ...p.unidadeSelecionada, responsaveis: n } })) }}>&times;</button>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    )}
                    <button type="button" className="btn-salvar" style={{ marginTop: '20px' }} onClick={salvarUnidadeData} disabled={bloquearBotao}>
                        {modo === "criarUnidade" ? "Criar Unidade" : "Salvar Alterações"}
                    </button>
                </div>
            </div>
        );
    }

    // =========================================================================
    // SWITCH DE TELAS PRINCIPAL
    // =========================================================================
    if (tela === "agrupadores") return renderListaAgrupadores();
    if (tela === "formAgrupador") return renderFormAgrupador();
    if (tela === "empresas") return renderListaEmpresas();
    if (tela === "formEmpresa") return renderFormEmpresa();
    if (tela === "unidades") return renderUnidades();
    if (tela === "formUnidade") return renderFormUnidade();

    return renderListaAgrupadores();
}