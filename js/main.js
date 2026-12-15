// Alternar o tema, classico e nocturne.
const btnTema = document.querySelector("#btn-tema");
const corpoPagina = document.body;
const CHAVE_TEMA = "castlevania-tema";

function aplicarTema(modo) {
    const ehNoturno = modo === "noturno";
    corpoPagina.classList.toggle("tema-noturno", ehNoturno);

    if (btnTema) {
        btnTema.textContent = ehNoturno ? "Tema: Clássico" : "Tema: Nocturne";
        btnTema.setAttribute("aria-pressed", String(ehNoturno));
    }
}

// para não perder o tema ao trocar de pagina.
const temaSalvo = localStorage.getItem(CHAVE_TEMA) || "classico";
aplicarTema(temaSalvo);

if (btnTema) {
    btnTema.addEventListener("click", () => {
        const vaiAtivarNoturno = !corpoPagina.classList.contains("tema-noturno");
        const novoModo = vaiAtivarNoturno ? "noturno" : "classico";

        aplicarTema(novoModo);
        localStorage.setItem(CHAVE_TEMA, novoModo);
    });
}

// Filtro de pesquisas de personagens e bestiário.
function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function configurarFiltroBusca(idInput, seletorCards, idMensagemVazio) {
    const campoBusca = document.querySelector(idInput);
    const cardsItens = document.querySelectorAll(seletorCards);
    const mensagemVazio = document.querySelector(idMensagemVazio);

    if (!campoBusca || cardsItens.length === 0) {
        return;
    }

    campoBusca.addEventListener("input", () => {
        const termo = normalizarTexto(campoBusca.value);
        let visiveis = 0;

        cardsItens.forEach((card) => {
            const textoCard = normalizarTexto(card.textContent);
            const palavrasChave = normalizarTexto(card.dataset.nome || "");
            const corresponde = termo === "" || textoCard.includes(termo) || palavrasChave.includes(termo);

            card.hidden = !corresponde;
            card.style.order = termo !== "" && corresponde ? "-1" : "0";

            if (corresponde) {
                visiveis += 1;
            }
        });

        if (mensagemVazio) {
            mensagemVazio.hidden = visiveis > 0;
        }
    });
}

configurarFiltroBusca("#pesquisa-personagem", "#lista-personagens .card", "#mensagem-vazio");
configurarFiltroBusca("#pesquisa-bestiario", "#bestiario-lista .card", "#mensagem-vazio");

// Mostrar detalhes extras ao clicar em "Detalhes" e ocultar ao clicar em "Ocultar".
const botoesDetalhes = document.querySelectorAll(".btn-detalhes");
const todosDetalhesExtras = document.querySelectorAll(".card .detalhes-extras");

botoesDetalhes.forEach((botao) => {
    botao.addEventListener("click", () => {
        const cardAtual = botao.closest(".card");
        const detalhesDoCard = cardAtual ? cardAtual.querySelector(".detalhes-extras") : null;

        if (!detalhesDoCard) {
            return;
        }

        const vaiAbrir = detalhesDoCard.hidden;
        todosDetalhesExtras.forEach((bloco) => {
            bloco.hidden = true;
        });

        botoesDetalhes.forEach((outroBotao) => {
            outroBotao.textContent = "Detalhes";
            outroBotao.setAttribute("aria-expanded", "false");
        });

        if (vaiAbrir) {
            detalhesDoCard.hidden = false;
            botao.textContent = "Ocultar";
            botao.setAttribute("aria-expanded", "true");
        }
    });
});

// Validação do formulário de contato.
const formContato = document.querySelector("#form-contato");

if (formContato) {
    const campoNome = document.querySelector("#nome");
    const campoEmail = document.querySelector("#email");
    const campoMensagem = document.querySelector("#mensagem");

    const erroNome = document.querySelector("#erro-nome");
    const erroEmail = document.querySelector("#erro-email");
    const erroMensagem = document.querySelector("#erro-mensagem");
    const feedbackEnvio = document.querySelector("#feedback-envio");

    function emailValido(valorEmail) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valorEmail);
    }

    function limparErros() {
        [campoNome, campoEmail, campoMensagem].forEach((campo) => {
            if (campo) {
                campo.classList.remove("campo-invalido");
            }
        });

        [erroNome, erroEmail, erroMensagem].forEach((spanErro) => {
            if (spanErro) {
                spanErro.textContent = "";
            }
        });
    }

    formContato.addEventListener("submit", (evento) => {
        evento.preventDefault();
        limparErros();

        if (feedbackEnvio) {
            feedbackEnvio.hidden = true;
            feedbackEnvio.textContent = "";
        }

        const nomeDigitado = campoNome ? campoNome.value.trim() : "";
        const emailDigitado = campoEmail ? campoEmail.value.trim() : "";
        const mensagemDigitada = campoMensagem ? campoMensagem.value.trim() : "";

        let temErro = false;

        if (!nomeDigitado) {
            if (campoNome) campoNome.classList.add("campo-invalido");
            if (erroNome) erroNome.textContent = "Por favor, informe seu nome.";
            temErro = true;
        }

        if (!emailDigitado) {
            if (campoEmail) campoEmail.classList.add("campo-invalido");
            if (erroEmail) erroEmail.textContent = "Por favor, informe seu e-mail.";
            temErro = true;
        } else if (!emailValido(emailDigitado)) {
            if (campoEmail) campoEmail.classList.add("campo-invalido");
            if (erroEmail) {
                erroEmail.textContent = "Digite um endereço de e-mail válido (ex.: nome@dominio.com).";
            }
            temErro = true;
        }

        if (!mensagemDigitada) {
            if (campoMensagem) campoMensagem.classList.add("campo-invalido");
            if (erroMensagem) erroMensagem.textContent = "Escreva sua sugestão ou dica antes de enviar.";
            temErro = true;
        }

        if (temErro) {
            return;
        }

        if (feedbackEnvio) {
            feedbackEnvio.textContent = `Obrigado, ${nomeDigitado}! Sua sugestão foi registrada.`;
            feedbackEnvio.hidden = false;
        }

        formContato.reset();
    });
}
