
const palavras = [
    [
        "Afeganistão", "África do Sul", "Albânia", "Alemanha",
        "Andorra", "Angola", "Antígua e Barbuda", "Arábia Saudita",
        "Argélia", "Argentina", "Arménia", "Austrália",
        "Áustria", "Azerbaijão", "Bahamas", "Bangladesh",
        "Barbados", "Bahrein", "Bélgica", "Belize",
        "Benim", "Bielorrússia", "Bolívia", "Bósnia Herzegovina",
        "Botsuana", "Brasil", "Brunei", "Bulgária",
        "Burquina Faso", "Burundi", "Butão", "Cabo Verde",
        "Camarões", "Camboja", "Canadá", "Catar",
        "Cazaquistão", "Chade", "Chile", "China",
        "Chipre", "Colômbia", "Comores", "Congo",
        "Coreia do Norte", "Coreia do Sul", "Kosovo",
        "Costa do Marfim", "Costa Rica", "Croácia",
        "Kuwait", "Cuba", "Dinamarca", "Dominica",
        "Egito", "Emirados Árabes Unidos", "Equador",
        "Eritreia", "Eslováquia", "Eslovênia", "Espanha",
        "Suazilândia", "Estado da Palestina", "Estados Unidos",
        "Estónia", "Etiópia", "Fiji", "Filipinas",
        "Finlândia", "França", "Gabão", "Gâmbia",
        "Gana", "Geórgia", "Granada", "Grécia",
        "Guiné", "Guiné Equatorial", "Guiné-Bissau",
        "Haiti", "Honduras", "Hungria", "Iêmen",
        "Ilhas Marshall", "Índia", "Indonésia", "Irã",
        "Iraque", "Irlanda", "Islândia", "Israel",
        "Itália", "Jamaica", "Japão", "Djibouti",
        "Jordânia", "Laos", "Lesoto", "Letónia",
        "Líbano", "Libéria", "Líbia", "Liechtenstein",
        "Lituânia", "Luxemburgo", "Macedônia", "Madagáscar",
        "Malásia", "Malawi", "Maldivas", "Mali",
        "Malta", "Marrocos", "Ilhas Maurício", "Mauritânia",
        "México", "Myanmar", "Micronésia", "Moçambique",
        "Moldávia", "Mônaco", "Mongólia", "Montenegro",
        "Namíbia", "Nauru", "Nepal", "Nicarágua",
        "Níger", "Nigéria", "Noruega", "Nova Zelândia",
        "Omã", "Países Baixos", "Palau", "Panamá",
        "Papua Nova Guiné", "Paquistão", "Paraguai", "Peru",
        "Polônia", "Portugal", "Quênia", "Quirguistão",
        "Quiribáti", "Reino Unido", "República Centro-Africana",
        "República Tcheca", "República Democrática do Congo",
        "República Dominicana", "Roménia", "Ruanda",
        "Rússia", "Salomão", "El Salvador", "Samoa",
        "Santa Lúcia", "São Cristóvão e Neves",
        "São Marinho", "São Tomé e Príncipe",
        "São Vicente e Granadinas", "Seicheles",
        "Senegal", "Serra Leoa", "Sérvia", "Singapura",
        "Síria", "Somália", "Sri Lanka", "Sudão",
        "Sudão do Sul", "Suécia", "Suíça", "Suriname",
        "Tailândia", "Taiwan", "Tajiquistão", "Tanzânia",
        "Timor Leste", "Togo", "Tonga", "Trindade e Tobago",
        "Tunísia", "Turcomenistão", "Turquia", "Tuvalu",
        "Ucrânia", "Uganda", "Uruguai", "Uzbequistão",
        "Vanuatu", "Vaticano", "Venezuela", "Vietnã",
        "Zâmbia", "Zimbábue"
    ],
    [
        "Acre", "Rio Branco", "Alagoas", "Maceió",
        "Amapá", "Macapá", "Amazonas", "Manaus",
        "Bahia", "Salvador", "Ceará", "Fortaleza",
        "Distrito Federal", "Brasília", "Espírito Santo",
        "Vitória", "Goiás", "Goiânia", "Maranhão",
        "São Luiz", "Mato Grosso", "Cuiabá",
        "Mato Grosso do Sul", "Campo Grande", "Minas Gerais",
        "Belo Horizonte", "Pará", "Belém", "Paraíba",
        "João Pessoa", "Paraná", "Curitiba", "Pernambuco",
        "Recife", "Piauí", "Teresina", "Rio de Janeiro",
        "Rio de Janeiro", "Rio Grande do Norte", "Natal",
        "Rio Grande do Sul", "Porto Alegre", "Rondônia",
        "Porto Velho", "Roraima", "Boa Vista",
        "Santa Catarina", "Florianópolis", "São Paulo",
        "São Paulo", "Sergipe", "Aracajú", "Tocantins",
        "Palmas"
    ],
    [
        "Esfinge de Giza", "Fonte de Trevi",
        "Ópera de Sydney", "Castelo de Neuschwanstein",
        "Grand Canyon", "Ponte Golden Gate",
        "Monte Kilimanjaro", "Templo de Choijin Lama",
        "Templo Dourado", "Ponte Széchenyi Chain",
        "Memorial Lincoln", "Acrópolis", "Empire State",
        "Monumento Africano do Renascimento", "Torre Eiffel",
        "Palácio Potala", "Borobudur", "Catedral de São Balísio",
        "Angkor Wat", "Cavernas de Batu",
        "Rochedo de Gibraltar", "Igrejas azuis",
        "Cataratas de Vitória", "Machu Picchu",
        "Torres Petronas", "Cataratas Ángel",
        "Doze Apóstolos", "Cataratas do Niágara",
        "Museu Guggenheim", "Mesquita do Xeque Sheikh Zayed",
        "Palácio de Versailles"
    ]
];

const categorias = [
    "Países do Mundo",
    "Estados e Capitais Brasileiras",
    "Pontos Turísticos do Mundo"
];

// ELEMENTOS

const $ = selector => document.querySelector(selector);

const game = $(".game");
const teclado = $("#teclado");
const displayPalavra = $("#palavra-secreta");
const displayCategoria = $("#displayCategoria");
const displayTentativas = $("#tentativas");
const displaySequencia = $("#sequencia");
const mensagem = $("#mensagem");
const barras = $("#attempt-bars");

const partes = document.querySelectorAll(".part");

// ESTADO DO JOGO

const MAX_TENTATIVAS = 6;

let palavraSecreta = "";
let letrasUsadas = new Set();

let erros = 0;
let sequencia = 0;
let finalizado = false;

// FUNÇÕES AUXILIARES

const normalizar = texto => texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();

const sortear = lista =>
    lista[Math.floor(Math.random() * lista.length)];

const ehLetra = caractere =>
    /^[A-Z]$/.test(normalizar(caractere));

// CRIAR TECLADO

function criarTeclado() {

    const linhas = [
        "QWERTYUIOP",
        "ASDFGHJKL",
        "ZXCVBNM"
    ];

    linhas.forEach(linha => {

        const div = document.createElement("div");
        div.className = "teclas";

        [...linha].forEach(letra => {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.textContent = letra;
            botao.dataset.letra = letra;

            div.append(botao);
        });

        teclado.append(div);
    });
}

// CRIAR INDICADORES DE TENTATIVAS

function criarBarras() {

    for (let i = 0; i < MAX_TENTATIVAS; i++) {

        const barra = document.createElement("span");

        barra.className = "attempt-bar";

        barras.append(barra);
    }
}

// EXIBIR MENSAGENS

function mostrarMensagem(texto, classe = "") {

    mensagem.textContent = texto;
    mensagem.className = `message ${classe}`;
}

// NOVA PARTIDA

function novoJogo() {

    // Abandonar uma partida iniciada encerra a sequência.

    if (!finalizado && letrasUsadas.size > 0) {
        sequencia = 0;
    }

    const anterior = palavraSecreta;

    const indiceCategoria =
        Math.floor(Math.random() * palavras.length);

    const opcoes = palavras[indiceCategoria].filter(
        palavra => palavra.toUpperCase() !== anterior
    );

    palavraSecreta = sortear(opcoes).toUpperCase();

    letrasUsadas = new Set();

    erros = 0;
    finalizado = false;

    game.dataset.result = "playing";

    displayCategoria.textContent =
        categorias[indiceCategoria];

    mostrarMensagem(
        "Escolha uma letra para começar."
    );

    atualizarInterface();
}

// PALAVRA SECRETA

function mostrarPalavra() {

    displayPalavra.replaceChildren();

    const grupos = palavraSecreta.split(/\s+/);
    const perdeu = game.dataset.result === "lost";

    const descricao = [];

    grupos.forEach(grupo => {

        const palavra = document.createElement("div");
        palavra.className = "word";

        [...grupo].forEach(caractere => {

            const letra = document.createElement("span");
            letra.className = "letras";

            const acertou = letrasUsadas.has(
                normalizar(caractere)
            );

            if (!ehLetra(caractere)) {

                letra.classList.add("separator");
                letra.textContent = caractere;

                descricao.push(caractere);

            } else if (acertou) {

                letra.textContent = caractere;
                letra.classList.add("revealed");

                descricao.push(caractere);

            } else if (perdeu) {

                letra.textContent = caractere;
                letra.classList.add("missed");

                descricao.push(caractere);

            } else {

                descricao.push("letra oculta");
            }

            palavra.append(letra);
        });

        descricao.push("espaço");

        displayPalavra.append(palavra);
    });

    descricao.pop();

    displayPalavra.setAttribute(
        "aria-label",
        descricao.join(", ")
    );
}

// ATUALIZAR TECLADO

function atualizarTeclado() {

    const palavraNormalizada =
        normalizar(palavraSecreta);

    teclado.querySelectorAll("button").forEach(botao => {

        const letra = botao.dataset.letra;

        const utilizada = letrasUsadas.has(letra);

        const correta =
            palavraNormalizada.includes(letra);

        botao.disabled = utilizada || finalizado;

        botao.classList.toggle(
            "correct",
            utilizada && correta
        );

        botao.classList.toggle(
            "wrong",
            utilizada && !correta
        );
    });
}

// ATUALIZAR FORCA

function atualizarForca() {

    partes.forEach(parte => {

        parte.classList.toggle(
            "visible",
            Number(parte.dataset.step) <= erros
        );
    });

    [...barras.children].forEach((barra, i) => {

        barra.classList.toggle(
            "used",
            i >= MAX_TENTATIVAS - erros
        );
    });

    const restantes = MAX_TENTATIVAS - erros;

    displayTentativas.textContent =
        `${String(restantes).padStart(2, "0")} / 06`;
}

// ATUALIZAR INTERFACE

function atualizarInterface() {

    mostrarPalavra();
    atualizarTeclado();
    atualizarForca();

    displaySequencia.textContent = sequencia;
}

// VERIFICAR VITÓRIA

function venceu() {

    return [...palavraSecreta].every(caractere => {

        return !ehLetra(caractere) ||
            letrasUsadas.has(normalizar(caractere));
    });
}

// FINALIZAR JOGO

function finalizarJogo(vitoria) {

    finalizado = true;

    if (vitoria) {

        sequencia++;

        game.dataset.result = "won";

        mostrarMensagem(
            `Destino encontrado! Você acertou: ${palavraSecreta}.`,
            "correct finished"
        );

    } else {

        sequencia = 0;

        game.dataset.result = "lost";

        mostrarMensagem(
            `Fim da expedição! A resposta era ${palavraSecreta}.`,
            "wrong finished"
        );
    }
}

// VERIFICAR LETRA

function verificaLetra(letra) {

    letra = normalizar(letra);

    if (
        finalizado ||
        !ehLetra(letra) ||
        letrasUsadas.has(letra)
    ) return;

    letrasUsadas.add(letra);

    const acertou =
        normalizar(palavraSecreta).includes(letra);

    if (acertou) {

        mostrarMensagem(
            `Boa! A letra ${letra} faz parte da palavra.`,
            "correct"
        );

    } else {

        erros++;

        mostrarMensagem(
            `A letra ${letra} não está na palavra.`,
            "wrong"
        );
    }

    if (venceu()) {

        finalizarJogo(true);

    } else if (erros >= MAX_TENTATIVAS) {

        finalizarJogo(false);
    }

    atualizarInterface();
}

// EVENTOS DO TECLADO VIRTUAL

teclado.addEventListener("click", evento => {

    const botao = evento.target.closest("button[data-letra]");

    if (botao) {
        verificaLetra(botao.dataset.letra);
    }
});

// TECLADO FÍSICO

document.addEventListener("keydown", evento => {

    if (
        evento.repeat ||
        evento.ctrlKey ||
        evento.altKey ||
        evento.metaKey ||
        evento.isComposing
    ) return;

    if (ehLetra(evento.key)) {
        verificaLetra(evento.key);
    }
});

// REINICIAR SEM RECARREGAR A PÁGINA

$("#reiniciar").addEventListener("click", novoJogo);

// INICIALIZAÇÃO

criarTeclado();
criarBarras();
novoJogo();
