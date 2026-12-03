
const animes = [
    {
        id: "one-piece",
        nome: "One Piece",
        ano: 1999,
        generos: ["Aventura", "Ação", "Fantasia"],
        sinopse: "Monkey D. Luffy parte em uma jornada pelos mares em busca do lendário tesouro One Piece e do título de Rei dos Piratas.",
        imagem: "assets/images/monkey-d-luffy-3840x2160-26035.jpg",
        logo: "assets/logos/One-Piece-Logo.svg"
    },

    {
        id: "hunter-x-hunter",
        nome: "Hunter x Hunter",
        ano: 2011,
        generos: ["Aventura", "Ação", "Fantasia"],
        sinopse: "Gon Freecss embarca em uma jornada para se tornar um Hunter e encontrar seu pai, enfrentando desafios e descobrindo um mundo repleto de perigos.",
        imagem: "assets/images/hunter-x-hunter-3840x2160-27163.jpg",
        logo: "assets/logos/Hunter-x-Hunter-Logo-PNG1.png"
    },

    {
        id: "fullmetal",
        nome: "Fullmetal Alchemist: Brotherhood",
        ano: 2009,
        generos: ["Ação", "Aventura", "Drama"],
        sinopse: "Após uma tentativa proibida de alquimia, os irmãos Edward e Alphonse Elric partem em busca da Pedra Filosofal para recuperar o que perderam.",
        imagem: "assets/images/elric-brothers-8k-3840x2160-20487.jpg",
        logo: "assets/logos/fullmetal-alchemist.png"
    },

    {
        id: "attack-on-titan",
        nome: "Attack on Titan",
        ano: 2013,
        generos: ["Ação", "Drama", "Fantasia"],
        sinopse: "Em um mundo cercado por muralhas, a humanidade luta pela sobrevivência contra criaturas gigantescas conhecidas como Titãs.",
        imagem: "assets/images/attack-on-titan-3840x2160-21064.jpg",
        logo: "assets/logos/Attack-on-Titan-Logo.png"
    },

    {
        id: "demon-slayer",
        nome: "Demon Slayer",
        ano: 2019,
        generos: ["Ação", "Fantasia", "Aventura"],
        sinopse: "Após uma tragédia familiar, Tanjiro Kamado inicia uma jornada para combater demônios e encontrar uma maneira de devolver a humanidade à sua irmã.",
        imagem: "assets/images/demon-slayer-3840x2160-23652.jpg",
        logo: "assets/logos/Demon-Slayer-Logo.svg"
    }
];



const personagens = {
    "one-piece": [
        "Luffy",
        "Zoro",
        "Sanji",
        "Gol D. Roger",
        "Shanks"
    ],

    "hunter-x-hunter": [
        "Gon",
        "Killua",
        "Kurapika",
        "Leorio",
        "Hisoka"
    ],

    "fullmetal": [
        "Edward",
        "Alphonse",
        "Mustang",
        "Scar",
        "A Verdade"
    ],

    "attack-on-titan": [
        "Eren",
        "Mikasa",
        "Armin",
        "Levi",
        "Ymir"
    ],

    "demon-slayer": [
        "Tanjiro",
        "Inosuke",
        "Zenitsu",
        "Nezuko",
        "Urokodaki"
    ]
};




const dadosPersonagens = {
    "one-piece": {
        "Luffy": {
            imagem: "assets/images/characters/luffy.png",
            fundo: "assets/images/characters/luffy-bg.jpg",
            descricao: "Monkey D. Luffy, capitão dos Chapéus de Palha, parte em busca do One Piece para se tornar o Rei dos Piratas."
        },

        "Zoro": {
            imagem: "assets/images/characters/zoro.png",
            fundo: "assets/images/characters/zoro-bg.jpg",
            descricao: "Roronoa Zoro é o espadachim dos Chapéus de Palha e busca se tornar o maior espadachim do mundo."
        },

        "Sanji": {
            imagem: "assets/images/characters/sanji.png",
            fundo: "assets/images/characters/sanji-bg.jpg",
            descricao: "Sanji é o cozinheiro dos Chapéus de Palha. Seu sonho é encontrar o All Blue, o lendário mar que reúne todos os oceanos."
        },

        "Gol D. Roger": {
            imagem: "assets/images/characters/roger.png",
            fundo: "assets/images/characters/roger-bg.jpg",
            descricao: "Gol D. Roger foi o lendário Rei dos Piratas, cuja execução deu início à Grande Era dos Piratas."
        },

        "Shanks": {
            imagem: "assets/images/characters/shanks.png",
            fundo: "assets/images/characters/shanks-bg.jpg",
            descricao: "Shanks é um dos Yonkou e uma figura importante na jornada de Luffy, tendo inspirado o jovem pirata a seguir seu sonho."
        }
    }
};






const animeItems = document.querySelectorAll("[data-anime]");

const animeLogo = document.querySelector("#anime-logo");
const animeSynopsis = document.querySelector("#anime-synopsis");
const animeInformation = document.querySelector("#anime-information");

const animeShowcase = document.querySelector(".anime-showcase");

const animeContent = document.querySelector(".anime-content");

const backgroundCurrent = document.querySelector("#background-current");
const backgroundNext = document.querySelector("#background-next");

const characterNavigation = document.querySelector(".character-navigation");

const characterImage = document.querySelector("#character-image");
const characterBackground = document.querySelector("#character-background");
const characterName = document.querySelector("#character-name");
const characterDescription = document.querySelector("#character-description");



function selecionarAnime(id) {

    const animeSelecionado = animes.find(anime => anime.id === id);

    if (!animeSelecionado) {
        return;
    }
    

    const animeJaSelecionado = document.querySelector(".anime-navigation li.active");

    if (animeJaSelecionado?.dataset.anime === id) {
            return;
    }

    animeItems.forEach(item => {
        item.classList.toggle("active", item.dataset.anime === id);
    });

    atualizarAnime(animeSelecionado);
    atualizarPersonagens(id);
}





let imagemAtual = backgroundCurrent;
let proximaImagem = backgroundNext;

let solicitacaoAtual = 0;

function atualizarAnime(animeSelecionado) {

    const solicitacao = ++solicitacaoAtual;

    const novaImagem = new Image();
    novaImagem.src = animeSelecionado.imagem;

    novaImagem.onload = () => {

        // Verifica se esta ainda é a solicitação mais recente
        if (solicitacao !== solicitacaoAtual) {
            return;
        }

        // Faz o conteúdo atual desaparecer
        animeContent.classList.add("fade-out");

        setTimeout(() => {

            // Impede que uma solicitação antiga atualize a página
            if (solicitacao !== solicitacaoAtual) {
                return;
            }

            // Atualiza as informações
            animeLogo.src = animeSelecionado.logo;
            animeLogo.alt = `Logo ${animeSelecionado.nome}`;

            animeSynopsis.textContent = animeSelecionado.sinopse;

            animeInformation.innerHTML = `
                <span>${animeSelecionado.ano}</span>
                ${animeSelecionado.generos.map(genero => `<span>${genero}</span>`).join("")}
            `;

            // Prepara a próxima imagem
            proximaImagem.src = animeSelecionado.imagem;

            // Inicia o crossfade
            proximaImagem.classList.add("is-visible");
            imagemAtual.classList.remove("is-visible");

            // Inverte as referências das imagens
            [imagemAtual, proximaImagem] = [proximaImagem, imagemAtual];

            // Faz o novo conteúdo aparecer
            animeContent.classList.remove("fade-out");

        }, 350);
    };
}




function atualizarPersonagens(idAnime) {
    const listaPersonagens = personagens[idAnime];

    characterNavigation.innerHTML = "";

    listaPersonagens.forEach((personagem, indice) => {
        const botao = document.createElement("button");

        botao.textContent = personagem;
        botao.classList.add("character-item");

        characterNavigation.appendChild(botao);

        botao.addEventListener("click", () => {
            selecionarPersonagem(personagem, botao);
        });

        if (indice === 0) {
            selecionarPersonagem(personagem, botao);
        }
    });
}





function selecionarPersonagem(personagem, botaoSelecionado) {
    const botoes = characterNavigation.querySelectorAll(".character-item");

    botoes.forEach(botao => {
        botao.classList.remove("active");
    });

    botaoSelecionado.classList.add("active");

    const animeAtivo = document.querySelector(
        ".anime-navigation li.active"
    ).dataset.anime;


    const dados = dadosPersonagens[animeAtivo]?.[personagem];

    if (!dados) return;

    characterImage.classList.add("fade-out");
    characterBackground.classList.add("fade-out");

    setTimeout(() => {
        characterImage.src = dados.imagem;
        characterBackground.src = dados.fundo;

        characterName.textContent = personagem;
        characterDescription.textContent = dados.descricao;

        characterImage.classList.remove("fade-out");
        characterBackground.classList.remove("fade-out");
    }, 350);

}





animeItems.forEach(item => {

    // Seleção ao passar o mouse
    item.addEventListener("mouseenter", () => {
        selecionarAnime(item.dataset.anime);
    });

    // Seleção ao clicar ou tocar
    item.addEventListener("click", () => {
        selecionarAnime(item.dataset.anime);
    });

});



selecionarAnime("one-piece");