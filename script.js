// Escapa caracteres especiais HTML para evitar injeção de código no mural e nos resultados da busca.
function escaparHTML(texto) {
    // Converte o valor para string e substitui caracteres críticos por entidades HTML seguras.
    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// Exibe um banner flutuante de notificação por 90 segundos (90.000 ms) ou até o usuário clicar em fechar.
function mostrarBanner(texto) {
    // Busca o elemento do banner existente na página pelo ID.
    let banner = document.getElementById("banner-alerta");
    // Cria o elemento div do banner e anexa ao body caso ainda não exista.
    if (!banner) {
        banner = document.createElement("div");
        banner.id = "banner-alerta";
        document.body.appendChild(banner);
    }

    // Insere o texto escapado e o botão de fechamento manual dentro do banner.
    banner.innerHTML = `<span>${escaparHTML(texto)}</span> <button type="button" id="fechar-banner" aria-label="Fechar aviso">✕</button>`;

    // Associa o evento de clique para ocultar o banner removendo a classe "mostrar".
    const botaoFechar = document.getElementById("fechar-banner");
    if (botaoFechar) {
        botaoFechar.addEventListener("click", function () {
            banner.classList.remove("mostrar");
        });
    }

    // Aguarda 200 ms para acionar a transição visual de entrada do banner.
    setTimeout(() => banner.classList.add("mostrar"), 200);
    // Agenda a remoção automática do banner após 90 segundos (90.000 milissegundos).
    setTimeout(() => banner.classList.remove("mostrar"), 90000);
}

// Dispara o banner inicial de boas-vindas assim que o DOM terminar de carregar.
window.addEventListener("DOMContentLoaded", function () {
    mostrarBanner("📢 Novidade: O mural VIP e as novas seções já estão ativas!");
});

// Seleciona o botão de alternância de tema claro/escuro.
const botaoTema = document.getElementById("tema");
if (botaoTema) {
    // Recupera do localStorage a preferência de tema salva anteriormente.
    const temaSalvo = localStorage.getItem("tema");
    // Aplica a classe "escuro" e ajusta o rótulo do botão conforme o estado salvo.
    if (temaSalvo === "escuro") {
        document.body.classList.add("escuro");
        botaoTema.textContent = "☀️ Modo claro";
    } else {
        botaoTema.textContent = "🌙 Modo escuro";
    }

    // Alterna a classe "escuro" no body ao clicar, salva no localStorage e atualiza o texto do botão.
    botaoTema.addEventListener("click", function () {
        document.body.classList.toggle("escuro");
        const escuro = document.body.classList.contains("escuro");
        localStorage.setItem("tema", escuro ? "escuro" : "claro");
        botaoTema.textContent = escuro ? "☀️ Modo claro" : "🌙 Modo escuro";
    });
}

// Preenche a data abreviada atual no elemento #data do cabeçalho.
const spanData = document.getElementById("data");
if (spanData) {
    spanData.textContent = new Date().toLocaleDateString("pt-BR", { weekday: "short", day: "numeric", month: "short" });
}

// Preenche o ano corrente automaticamente no elemento #ano do rodapé.
const spanAno = document.getElementById("ano");
if (spanAno) {
    spanAno.textContent = new Date().getFullYear();
}

// Monitora erro de carregamento no player de vídeo da página inicial e informa ao usuário.
const videoGol = document.getElementById("videoGol");
const mensagemVideo = document.getElementById("mensagemVideo");
if (videoGol && mensagemVideo) {
    videoGol.addEventListener("error", function () {
        mensagemVideo.textContent = "Erro ao carregar o vídeo Gol Sidney.mp4.";
    });
}

// Renderiza os cartões de jogos do dia na página inicial após um breve atraso simulado.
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

// Lista de conteúdos disponíveis para pesquisa textual e filtragem por categoria.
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

// Referências dos elementos da seção de pesquisa e filtro.
const inputPesquisa = document.getElementById("pesquisa");
const selectCategoria = document.getElementById("filtro-categoria");
const botaoPesquisar = document.getElementById("botao-pesquisar");
const botaoLimparPesquisa = document.getElementById("limpar-pesquisa");
const divResultadoPesquisa = document.getElementById("resultado-pesquisa");

// Filtra os itens por palavra-chave e categoria selecionada e renderiza os links correspondentes.
function executarBusca() {
    if (!divResultadoPesquisa) return;

    // Normaliza o termo digitado para minúsculas e lê a categoria escolhida.
    const termo = (inputPesquisa?.value || "").trim().toLowerCase();
    const categoria = selectCategoria?.value || "todos";

    // Limpa a área de resultados quando não há filtro nem texto informado.
    if (!termo && categoria === "todos") {
        divResultadoPesquisa.innerHTML = "";
        return;
    }

    // Aplica os critérios combinados de categoria e correspondência textual.
    const filtrados = itensPortal.filter((item) => {
        const bateCategoria = categoria === "todos" || item.categoria === categoria;
        const bateTexto =
            !termo ||
            item.titulo.toLowerCase().includes(termo) ||
            item.descricao.toLowerCase().includes(termo) ||
            item.categoria.toLowerCase().includes(termo);
        return bateCategoria && bateTexto;
    });

    // Exibe mensagem caso nenhum item corresponda à busca.
    if (filtrados.length === 0) {
        divResultadoPesquisa.innerHTML = `<p class="aviso">Nenhum resultado encontrado para "<strong>${escaparHTML(termo || categoria)}</strong>".</p>`;
        return;
    }

    // Monta os cartões de resultado com título, descrição e botão de acesso.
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

// Registra eventos de clique, digitação e troca de categoria para a busca interativa.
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

// Referências e controle de abertura/fechamento do modal de destaque.
const modalDestaque = document.getElementById("modal-destaque");
const abrirModalBtn = document.getElementById("abrir-modal-destaque");
const fecharModalBtn = document.getElementById("fechar-modal");
const fecharModalSecBtn = document.getElementById("fechar-modal-secundario");

// Alterna a visibilidade do modal e atualiza o atributo aria-hidden para acessibilidade.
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
// Fecha o modal ao clicar fora da caixa de conteúdo (no fundo escurecido).
if (modalDestaque) {
    modalDestaque.addEventListener("click", function (e) {
        if (e.target === modalDestaque) {
            alternarModal(false);
        }
    });
}
// Fecha o modal ao pressionar a tecla Escape.
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        alternarModal(false);
    }
});

// Referências e chave de armazenamento da lista de tarefas do torcedor.
const formTarefa = document.getElementById("form-tarefa");
const inputTarefa = document.getElementById("nova-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");
const CHAVE_TAREFAS = "tarefasFaveroSS";

// Lê e converte com segurança as tarefas salvas no localStorage.
function obterTarefasSalvas() {
    try {
        const raw = localStorage.getItem(CHAVE_TAREFAS);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
        return [];
    }
}

// Persiste o array atualizado de tarefas no localStorage.
function salvarTarefas(tarefas) {
    localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
}

// Renderiza na tela todas as tarefas salvas e cria o botão de remover para cada item.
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
            // Remove apenas a tarefa correspondente ao índice clicado e salva a nova lista.
            const atualizadas = obterTarefasSalvas().filter((_, idx) => idx !== indice);
            salvarTarefas(atualizadas);
            renderizarTarefas();
        });

        li.appendChild(span);
        li.appendChild(btnRemover);
        listaTarefas.appendChild(li);
    });
}

// Carrega as tarefas armazenadas assim que o script é executado.
renderizarTarefas();

// Adiciona nova tarefa ao submeter o formulário e atualiza o localStorage.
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

// Referências do formulário de cadastro/login e do controle de acesso ao mural.
const formCadastro = document.getElementById("form-cadastro");
const mensagemCadastro = document.getElementById("mensagem-cadastro");
const avisoBloqueio = document.getElementById("aviso-bloqueio");
const caixaEnvioCorneta = document.getElementById("caixa-envio-corneta");
const botaoSair = document.getElementById("botao-sair");

// Recupera os dados da sessão do torcedor armazenados no navegador.
function obterSessaoTorcedor() {
    try {
        const raw = localStorage.getItem("sessaoTorcedorFaveroSS");
        if (raw) {
            return JSON.parse(raw);
        }
        const nomeLegado = localStorage.getItem("torcedorFaveroSS");
        return nomeLegado ? { nome: nomeLegado } : null;
    } catch (_) {
        return null;
    }
}

// Exibe ou oculta os campos do mural e botões de sessão de acordo com o login.
function verificarStatusLogin() {
    const sessao = obterSessaoTorcedor();
    const logado = Boolean(sessao && sessao.nome);

    if (logado) {
        if (avisoBloqueio) avisoBloqueio.style.display = "none";
        if (caixaEnvioCorneta) caixaEnvioCorneta.style.display = "flex";
        if (botaoSair) botaoSair.style.display = "block";
        const btnSub = formCadastro?.querySelector("button[type='submit']");
        if (btnSub) btnSub.style.display = "none";
    } else {
        if (avisoBloqueio) avisoBloqueio.style.display = "block";
        if (caixaEnvioCorneta) caixaEnvioCorneta.style.display = "none";
        if (botaoSair) botaoSair.style.display = "none";
        const btnSub = formCadastro?.querySelector("button[type='submit']");
        if (btnSub) btnSub.style.display = "block";
    }
}

// Atualiza o estado visual do login ao carregar a página.
verificarStatusLogin();

// Valida os campos do formulário, salva a sessão no localStorage e exibe notificação VIP.
if (formCadastro && mensagemCadastro) {
    const sessaoAtual = obterSessaoTorcedor();
    if (sessaoAtual?.nome) {
        mensagemCadastro.style.color = "var(--destaque)";
        mensagemCadastro.textContent = `E aí, ${sessaoAtual.nome}! Conectado.`;
    }

    formCadastro.addEventListener("submit", function (e) {
        e.preventDefault();
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;

        if (nome && email && senha.length >= 6) {
            const sessao = { nome, email, atualizadoEm: new Date().toISOString() };
            localStorage.setItem("sessaoTorcedorFaveroSS", JSON.stringify(sessao));
            localStorage.setItem("torcedorFaveroSS", nome);

            mensagemCadastro.style.color = "var(--destaque)";
            mensagemCadastro.textContent = `Boa, ${nome}! Cadastro feito.`;
            verificarStatusLogin();
            formCadastro.reset();
            mostrarBanner("✨ Sucesso! Bem-vindo ao VIP do FaveroSS!");
        }
    });
}

// Encerra a sessão do usuário no localStorage e bloqueia novamente o envio no mural.
if (botaoSair) {
    botaoSair.addEventListener("click", function () {
        localStorage.removeItem("sessaoTorcedorFaveroSS");
        localStorage.removeItem("torcedorFaveroSS");
        if (mensagemCadastro) {
            mensagemCadastro.textContent = "Você saiu.";
        }
        verificarStatusLogin();
        mostrarBanner("👋 Você saiu da conta VIP com sucesso.");
    });
}

// Referências do mural da corneta e do botão de simulação de resposta da IA.
const inputCorneta = document.getElementById("pergunta");
const botaoCornetar = document.getElementById("enviar-pergunta");
const muralConversa = document.getElementById("conversa");
const botaoIA = document.getElementById("enviar-ia");

// Acrescenta uma nova mensagem ao histórico do mural e rola automaticamente para o final.
function adicionarMensagemMural(htmlInterno, bordaCor) {
    if (!muralConversa) return;
    const div = document.createElement("div");
    div.className = "resposta";
    if (bordaCor) {
        div.style.borderColor = bordaCor;
    }
    div.innerHTML = htmlInterno;
    muralConversa.appendChild(div);
    muralConversa.scrollTop = muralConversa.scrollHeight;
}

// Publica a mensagem ("corneta") do usuário logado no mural.
if (botaoCornetar && inputCorneta && muralConversa) {
    botaoCornetar.addEventListener("click", function (e) {
        e.preventDefault();
        const sessao = obterSessaoTorcedor();
        const texto = inputCorneta.value.trim();

        if (sessao?.nome && texto !== "") {
            adicionarMensagemMural(`<p>🗣️ <b>${escaparHTML(sessao.nome)}:</b> ${escaparHTML(texto)}</p>`);
            inputCorneta.value = "";
        }
    });
}

// Retorna uma orientação temática de acordo com o assunto mencionado na pergunta do usuário.
function gerarRespostaSimuladaIA(perguntaTexto) {
    const q = perguntaTexto.toLowerCase();
    if (q.includes("bola de ouro") || q.includes("kane")) {
        return "Na aba <b>Bola de Ouro</b> você encontra o destaque de 2026 com Harry Kane (58 gols, 19 assistências e 52 jogos).";
    }
    if (q.includes("mbappé") || q.includes("yamal") || q.includes("raphinha") || q.includes("kvaratskhelia") || q.includes("jogador")) {
        return "Na seção <b>Jogadores</b> há cards com Mbappé, Lamine Yamal, Kvaratskhelia e Raphinha, com acesso direto ao Transfermarkt.";
    }
    if (q.includes("gol") || q.includes("sidney") || q.includes("cr7") || q.includes("histórico") || q.includes("historico")) {
        return "Confira o <b>Gol do Sidney</b> na página inicial e os lances de Mbappé (2022) e Cristiano Ronaldo na aba <b>Gols Históricos</b>.";
    }
    if (q.includes("ranking") || q.includes("fifa") || q.includes("tabela")) {
        return "Na aba <b>Rankings</b> você encontra acessos para o ranking da FIFA, IFFHS e tabelas de campeonatos.";
    }
    return "Confira nossas 5 áreas: Início, Jogadores, Bola de Ouro, Gols Históricos e Rankings.";
}

// Registra a pergunta do usuário no mural e simula a resposta do FaveroSS IA após 400 ms.
if (botaoIA && inputCorneta && muralConversa) {
    botaoIA.addEventListener("click", function (e) {
        e.preventDefault();
        const sessao = obterSessaoTorcedor();
        const texto = inputCorneta.value.trim();

        if (sessao?.nome && texto !== "") {
            const textoSeguro = escaparHTML(texto);
            const nomeSeguro = escaparHTML(sessao.nome);
            const dicaContextual = gerarRespostaSimuladaIA(texto);

            adicionarMensagemMural(`<p>🗣️ <b>${nomeSeguro}:</b> ${textoSeguro}</p>`);

            setTimeout(function () {
                adicionarMensagemMural(`
                    <p>🤖 <b>FaveroSS IA:</b> O Modo IA está passando por várias atualizações e novidades em breve! 🚀</p>
                    <p style="margin-top: 6px; font-size: 13px; opacity: 0.9;">
                        Sobre "<em>${textoSeguro}</em>": ${dicaContextual}
                    </p>
                `, "#2563eb");
            }, 400);

            inputCorneta.value = "";
        }
    });
}