
// Escapa caracteres especiais HTML para evitar injeção de código no mural e nos resultados da busca.
function escaparHTML(texto) {
    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// Exibe um banner flutuante de notificação.
function mostrarBanner(texto) {
    let banner = document.getElementById("banner-alerta");

    if (!banner) {
        banner = document.createElement("div");
        banner.id = "banner-alerta";
        document.body.appendChild(banner);
    }

    banner.innerHTML = `<span>${escaparHTML(texto)}</span> <button type="button" id="fechar-banner" aria-label="Fechar aviso">✕</button>`;

    const botaoFechar = document.getElementById("fechar-banner");

    if (botaoFechar) {
        botaoFechar.addEventListener("click", function () {
            banner.classList.remove("mostrar");
        });
    }

    setTimeout(() => banner.classList.add("mostrar"), 200);
    setTimeout(() => banner.classList.remove("mostrar"), 90000);
}

window.addEventListener("DOMContentLoaded", function () {
    mostrarBanner("📢 Novidade: O mural VIP e as novas seções já estão ativas!");
});

// Tema claro e escuro.
const botaoTema = document.getElementById("tema");

if (botaoTema) {
    const temaSalvo = localStorage.getItem("tema");

    if (temaSalvo === "escuro") {
        document.body.classList.add("escuro");
        botaoTema.textContent = "☀️ Modo claro";
    } else {
        botaoTema.textContent = "🌙 Modo escuro";
    }

    botaoTema.addEventListener("click", function () {
        document.body.classList.toggle("escuro");
        const escuro = document.body.classList.contains("escuro");

        localStorage.setItem("tema", escuro ? "escuro" : "claro");
        botaoTema.textContent = escuro ? "☀️ Modo claro" : "🌙 Modo escuro";
    });
}

// Data do cabeçalho.
const spanData = document.getElementById("data");

if (spanData) {
    spanData.textContent = new Date().toLocaleDateString("pt-BR", {
        weekday: "short",
        day: "numeric",
        month: "short"
    });
}

// Ano do rodapé.
const spanAno = document.getElementById("ano");

if (spanAno) {
    spanAno.textContent = new Date().getFullYear();
}

// Vídeo em destaque.
const videoGol = document.getElementById("videoGol");
const mensagemVideo = document.getElementById("mensagemVideo");

if (videoGol && mensagemVideo) {
    videoGol.addEventListener("error", function () {
        mensagemVideo.textContent = "Erro ao carregar o vídeo Gol Sidney.mp4.";
    });
}

// Jogos do dia.
const listaJogos = document.getElementById("lista-jogos");

if (listaJogos) {
    setTimeout(() => {
        listaJogos.innerHTML = `
            <div class="jogos">
                <div class="card">
                    <span class="campeonato">Champions League</span>
                    <h3>Real Madrid x Manchester City</h3>
                    <p class="data">Hoje às 16:00</p>
                </div>
                <div class="card">
                    <span class="campeonato">Premier League</span>
                    <h3>Arsenal x Liverpool</h3>
                    <p class="data">Hoje às 13:30</p>
                </div>
            </div>
        `;
    }, 600);
}

// Conteúdos disponíveis para pesquisa.
const itensPortal = [
    { titulo: "Mbappé", categoria: "jogadores", descricao: "Atacante francês com perfil e estatísticas.", link: "jogadores.html" },
    { titulo: "Lamine Yamal", categoria: "jogadores", descricao: "Atacante espanhol destaque em drible e criatividade.", link: "jogadores.html" },
    { titulo: "Kvaratskhelia", categoria: "jogadores", descricao: "Atacante georgiano com ficha no Transfermarkt.", link: "jogadores.html" },
    { titulo: "Raphinha", categoria: "jogadores", descricao: "Atacante brasileiro em destaque na temporada.", link: "jogadores.html" },
    { titulo: "Gol do Sidney", categoria: "videos", descricao: "Vídeo em destaque na página inicial.", link: "#gol-sidney" },
    { titulo: "Mbappé contra a Argentina", categoria: "videos", descricao: "Gol histórico na final da Copa do Mundo de 2022.", link: "historico.html" },
    { titulo: "Bicicleta de Cristiano Ronaldo", categoria: "videos", descricao: "Gol histórico na UEFA Champions League.", link: "historico.html" },
    { titulo: "Bola de Ouro 2026 - Harry Kane", categoria: "premiacao", descricao: "Estatísticas da temporada e premiação.", link: "bola%20de%20ouro.html" },
    { titulo: "Rankings FIFA, IFFHS e Tabelas", categoria: "rankings", descricao: "Classificações de seleções, clubes e campeonatos.", link: "rank.html" },
    { titulo: "Jogos de Hoje", categoria: "jogos", descricao: "Confrontos do dia na Champions e Premier League.", link: "#jogos" }
];

// Pesquisa e filtros.
const inputPesquisa = document.getElementById("pesquisa");
const selectCategoria = document.getElementById("filtro-categoria");
const botaoPesquisar = document.getElementById("botao-pesquisar");
const botaoLimparPesquisa = document.getElementById("limpar-pesquisa");
const divResultadoPesquisa = document.getElementById("resultado-pesquisa");

function executarBusca() {
    if (!divResultadoPesquisa) return;

    const termo = (inputPesquisa?.value || "").trim().toLowerCase();
    const categoria = selectCategoria?.value || "todos";

    if (!termo && categoria === "todos") {
        divResultadoPesquisa.innerHTML = "";
        return;
    }

    const filtrados = itensPortal.filter((item) => {
        const bateCategoria = categoria === "todos" || item.categoria === categoria;

        const bateTexto =
            !termo ||
            item.titulo.toLowerCase().includes(termo) ||
            item.descricao.toLowerCase().includes(termo) ||
            item.categoria.toLowerCase().includes(termo);

        return bateCategoria && bateTexto;
    });

    if (filtrados.length === 0) {
        divResultadoPesquisa.innerHTML = `<p class="aviso">Nenhum resultado encontrado para "<strong>${escaparHTML(termo || categoria)}</strong>".</p>`;
        return;
    }

    divResultadoPesquisa.innerHTML = filtrados
        .map((item) => `
            <div class="item-resultado">
                <div>
                    <strong>${escaparHTML(item.titulo)}</strong>
                    <p style="margin: 4px 0 0; font-size: 13px;">${escaparHTML(item.descricao)}</p>
                </div>
                <a class="botao" href="${escaparHTML(item.link)}">Abrir</a>
            </div>
        `)
        .join("");
}

if (botaoPesquisar) {
    botaoPesquisar.addEventListener("click", executarBusca);
}

if (inputPesquisa) {
    inputPesquisa.addEventListener("input", executarBusca);
}

if (selectCategoria) {
    selectCategoria.addEventListener("change", executarBusca);
}

if (botaoLimparPesquisa) {
    botaoLimparPesquisa.addEventListener("click", function () {
        if (inputPesquisa) inputPesquisa.value = "";
        if (selectCategoria) selectCategoria.value = "todos";
        if (divResultadoPesquisa) divResultadoPesquisa.innerHTML = "";
    });
}

// Modal de destaque.
const modalDestaque = document.getElementById("modal-destaque");
const abrirModalBtn = document.getElementById("abrir-modal-destaque");
const fecharModalBtn = document.getElementById("fechar-modal");
const fecharModalSecBtn = document.getElementById("fechar-modal-secundario");

function alternarModal(aberto) {
    if (!modalDestaque) return;

    modalDestaque.classList.toggle("aberto", aberto);
    modalDestaque.setAttribute("aria-hidden", String(!aberto));
}

if (abrirModalBtn) {
    abrirModalBtn.addEventListener("click", () => alternarModal(true));
}

if (fecharModalBtn) {
    fecharModalBtn.addEventListener("click", () => alternarModal(false));
}

if (fecharModalSecBtn) {
    fecharModalSecBtn.addEventListener("click", () => alternarModal(false));
}

if (modalDestaque) {
    modalDestaque.addEventListener("click", function (e) {
        if (e.target === modalDestaque) {
            alternarModal(false);
        }
    });
}

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        alternarModal(false);
    }
});

// Lista de tarefas.
const formTarefa = document.getElementById("form-tarefa");
const inputTarefa = document.getElementById("nova-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");
const CHAVE_TAREFAS = "tarefasFaveroSS";

function obterTarefasSalvas() {
    try {
        const raw = localStorage.getItem(CHAVE_TAREFAS);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
        return [];
    }
}

function salvarTarefas(tarefas) {
    localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
}

function renderizarTarefas() {
    if (!listaTarefas) return;

    const tarefas = obterTarefasSalvas();
    listaTarefas.innerHTML = "";

    tarefas.forEach((tarefa, indice) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = tarefa;

        const btnRemover = document.createElement("button");
        btnRemover.type = "button";
        btnRemover.textContent = "Remover";
        btnRemover.style.cssText = "padding: 4px 8px; font-size: 12px; background: #e11d48;";

        btnRemover.addEventListener("click", function () {
            const atualizadas = obterTarefasSalvas().filter((_, idx) => idx !== indice);
            salvarTarefas(atualizadas);
            renderizarTarefas();
        });

        li.appendChild(span);
        li.appendChild(btnRemover);
        listaTarefas.appendChild(li);
    });
}

renderizarTarefas();

if (formTarefa && inputTarefa && listaTarefas) {
    formTarefa.addEventListener("submit", function (e) {
        e.preventDefault();

        const texto = inputTarefa.value.trim();

        if (texto !== "") {
            const atualizadas = obterTarefasSalvas();
            atualizadas.push(texto);
            salvarTarefas(atualizadas);
            renderizarTarefas();
            inputTarefa.value = "";
        }
    });
}

// Conexão com o banco de dados FaveroSS.
const formCadastro = document.getElementById("form-cadastro");
const mensagemCadastro = document.getElementById("mensagem-cadastro");
const avisoBloqueio = document.getElementById("aviso-bloqueio");
const caixaEnvioCorneta = document.getElementById("caixa-envio-corneta");
const botaoSair = document.getElementById("botao-sair");

const inputCorneta = document.getElementById("pergunta");
const botaoCornetar = document.getElementById("enviar-pergunta");
const muralConversa = document.getElementById("conversa");
const botaoIA = document.getElementById("enviar-ia");

let sessaoTorcedorAtual = null;

async function requisicaoAPI(arquivo, opcoes = {}) {
    const resposta = await fetch(`api/${arquivo}`, {
        credentials: "same-origin",
        ...opcoes,
        headers: {
            "Content-Type": "application/json",
            ...(opcoes.headers || {})
        }
    });

    let dados;

    try {
        dados = await resposta.json();
    } catch (_) {
        throw new Error("O servidor retornou uma resposta inválida. Confira se os arquivos PHP estão na pasta api.");
    }

    // CORRIGIDO: o PHP retorna a propriedade "sucesso", não "form".
    if (!resposta.ok || !dados.sucesso) {
        throw new Error(dados.mensagem || "Não foi possível concluir a operação.");
    }

    return dados;
}

function obterSessaoTorcedor() {
    return sessaoTorcedorAtual;
}

function verificarStatusLogin() {
    const sessao = obterSessaoTorcedor();
    const logado = Boolean(sessao && sessao.nome);

    if (logado) {
        if (avisoBloqueio) avisoBloqueio.style.display = "none";
        if (caixaEnvioCorneta) caixaEnvioCorneta.style.display = "flex";
        if (botaoSair) botaoSair.style.display = "block";

        const btnSub = formCadastro?.querySelector("button[type='submit']");
        if (btnSub) btnSub.style.display = "none";

        if (mensagemCadastro) {
            mensagemCadastro.style.color = "var(--destaque)";
            mensagemCadastro.textContent = `E aí, ${sessao.nome}! Conectado.`;
        }
    } else {
        if (avisoBloqueio) avisoBloqueio.style.display = "block";
        if (caixaEnvioCorneta) caixaEnvioCorneta.style.display = "none";
        if (botaoSair) botaoSair.style.display = "none";

        const btnSub = formCadastro?.querySelector("button[type='submit']");
        if (btnSub) btnSub.style.display = "block";
    }
}

function adicionarMensagemMural(nome, mensagem, tipo = "corneta") {
    if (!muralConversa) return;

    const div = document.createElement("div");
    div.className = "resposta";

    const p = document.createElement("p");
    const forte = document.createElement("b");
    const texto = document.createTextNode(` ${mensagem}`);

    if (tipo === "ia") {
        forte.textContent = `🤖 ${nome}:`;
        div.style.borderColor = "#2563eb";
    } else {
        forte.textContent = `🗣️ ${nome}:`;
    }

    p.appendChild(forte);
    p.appendChild(texto);
    div.appendChild(p);
    muralConversa.appendChild(div);
    muralConversa.scrollTop = muralConversa.scrollHeight;
}

async function carregarMural() {
    if (!muralConversa || !sessaoTorcedorAtual) return;

    try {
        const dados = await requisicaoAPI("cornetas.php", { method: "GET" });

        muralConversa.innerHTML = `
            <div class="resposta">
                <p><b>FaveroSS Bot:</b> Salve torcedor! Mande sua corneta ou pergunte algo pra IA sobre futebol!</p>
            </div>
        `;

        (dados.mensagens || []).reverse().forEach((item) => {
            adicionarMensagemMural(
                item.tipo === "ia" ? `${item.nome_torcedor} (pergunta para IA)` : item.nome_torcedor,
                item.mensagem,
                item.tipo
            );
        });
    } catch (erro) {
        mostrarBanner(erro.message);
    }
}

async function iniciarSessao() {
    try {
        const dados = await requisicaoAPI("session.php", { method: "GET" });

        sessaoTorcedorAtual = dados.logado ? dados.torcedor : null;
        verificarStatusLogin();

        if (sessaoTorcedorAtual) {
            await carregarMural();
        }
    } catch (_) {
        sessaoTorcedorAtual = null;
        verificarStatusLogin();
    }
}

// Cadastro e login.
if (formCadastro && mensagemCadastro) {
    formCadastro.addEventListener("submit", async function (e) {
        e.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;

        if (!nome || !email || senha.length < 6) {
            mensagemCadastro.style.color = "#dc2626";
            mensagemCadastro.textContent = "Preencha nome, e-mail e uma senha com pelo menos 6 caracteres.";
            return;
        }

        const botao = formCadastro.querySelector("button[type='submit']");
        if (botao) botao.disabled = true;

        try {
            const dados = await requisicaoAPI("auth.php", {
                method: "POST",
                body: JSON.stringify({ nome, email, senha })
            });

            sessaoTorcedorAtual = dados.torcedor;
            mensagemCadastro.style.color = "var(--destaque)";
            mensagemCadastro.textContent = dados.mensagem;

            formCadastro.reset();
            verificarStatusLogin();
            await carregarMural();

            mostrarBanner("✨ Bem-vindo ao VIP do FaveroSS!");
        } catch (erro) {
            mensagemCadastro.style.color = "#dc2626";
            mensagemCadastro.textContent = erro.message;
        } finally {
            if (botao) botao.disabled = false;
        }
    });
}

// Sair da conta.
if (botaoSair) {
    botaoSair.addEventListener("click", async function () {
        try {
            await requisicaoAPI("logout.php", {
                method: "POST",
                body: JSON.stringify({})
            });

            sessaoTorcedorAtual = null;
            verificarStatusLogin();

            if (mensagemCadastro) {
                mensagemCadastro.textContent = "Você saiu.";
            }

            if (muralConversa) {
                muralConversa.innerHTML = `
                    <div class="resposta">
                        <p><b>FaveroSS Bot:</b> Salve torcedor! Faça seu cadastro para participar do mural.</p>
                    </div>
                `;
            }

            mostrarBanner("👋 Você saiu da conta VIP.");
        } catch (erro) {
            mostrarBanner(erro.message);
        }
    });
}

// Envio de mensagens ao banco.
async function enviarMensagemBanco(mensagem, tipo) {
    const dados = await requisicaoAPI("cornetas.php", {
        method: "POST",
        body: JSON.stringify({ mensagem, tipo })
    });

    return dados.mensagemSalva;
}

if (botaoCornetar && inputCorneta && muralConversa) {
    botaoCornetar.addEventListener("click", async function (e) {
        e.preventDefault();

        const texto = inputCorneta.value.trim();

        if (!sessaoTorcedorAtual) {
            mostrarBanner("Faça login para enviar uma corneta.");
            return;
        }

        if (!texto) return;

        botaoCornetar.disabled = true;

        try {
            const salva = await enviarMensagemBanco(texto, "corneta");
            adicionarMensagemMural(salva.nome_torcedor, salva.mensagem, "corneta");
            inputCorneta.value = "";
        } catch (erro) {
            mostrarBanner(erro.message);
        } finally {
            botaoCornetar.disabled = false;
        }
    });
}

// Respostas simuladas da IA.
function gerarRespostaSimuladaIA(perguntaTexto) {
    const q = perguntaTexto.toLowerCase();

    if (q.includes("bola de ouro") || q.includes("kane")) {
        return "Na aba Bola de Ouro você encontra o destaque de 2026 com Harry Kane (58 gols, 19 assistências e 52 jogos).";
    }

    if (q.includes("mbappé") || q.includes("yamal") || q.includes("raphinha") || q.includes("kvaratskhelia") || q.includes("jogador")) {
        return "Na seção Jogadores há cards com Mbappé, Lamine Yamal, Kvaratskhelia e Raphinha.";
    }

    if (q.includes("gol") || q.includes("sidney") || q.includes("cr7") || q.includes("histórico") || q.includes("historico")) {
        return "Confira o Gol do Sidney na página inicial e os lances históricos na aba Gols Históricos.";
    }

    if (q.includes("ranking") || q.includes("fifa") || q.includes("tabela") || q.includes("iffhs")) {
        return "Na aba Rankings você encontra acessos para os rankings da FIFA, IFFHS e tabelas de campeonatos.";
    }

    return "Confira nossas áreas: Início, Jogadores, Bola de Ouro, Gols Históricos e Rankings.";
}

if (botaoIA && inputCorneta && muralConversa) {
    botaoIA.addEventListener("click", async function (e) {
        e.preventDefault();

        const texto = inputCorneta.value.trim();

        if (!sessaoTorcedorAtual) {
            mostrarBanner("Faça login para usar a IA.");
            return;
        }

        if (!texto) return;

        botaoIA.disabled = true;

        try {
            const salva = await enviarMensagemBanco(texto, "ia");

            adicionarMensagemMural(
                `${salva.nome_torcedor} (pergunta para IA)`,
                salva.mensagem,
                "corneta"
            );

            const respostaIA = gerarRespostaSimuladaIA(texto);
            adicionarMensagemMural("FaveroSS IA", respostaIA, "ia");

            inputCorneta.value = "";
        } catch (erro) {
            mostrarBanner(erro.message);
        } finally {
            botaoIA.disabled = false;
        }
    });
}

// Confere a sessão real no servidor ao abrir a página.
iniciarSessao();