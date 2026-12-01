function alternarTema() {

    document.body.classList.toggle("dark");

    let botao = document.getElementById("tema");

    if (document.body.classList.contains("dark")) {
        botao.innerHTML = "Modo claro";
    } else {
        botao.innerHTML = "Modo escuro";
    }
}

let tamanhoFonte = 16;
let porcentagem = 100;

function aumentarFonte() {

    if (porcentagem >= 200) return;

    tamanhoFonte += 2;
    porcentagem += 10;

    document.documentElement.style.fontSize = tamanhoFonte + "px";

    document.getElementById("zoom").innerHTML =
        porcentagem + "%";
}

function diminuirFonte() {

    if (porcentagem <= 60) return;

    tamanhoFonte -= 2;
    porcentagem -= 10;

    document.documentElement.style.fontSize = tamanhoFonte + "px";

    document.getElementById("zoom").innerHTML =
        porcentagem + "%";
}

const itens = [
    { imagem: "img/guitarra.jpg", link: "produtos/guitarra-tagima.html", alt: "Guitarra Tagima preta" },
    { imagem: "img/violao.jpg",   link: "produtos/violao-takamine.html", alt: "Violão Takamine natural" },
    { imagem: "img/baixo.jpg",    link: "produtos/baixo-fender.html",    alt: "Baixo Fender preto" }
];

let indice = 0;
let pausado = false;

function mostrarItem() {
    document.getElementById("imagem-carrossel").src = itens[indice].imagem;
    document.getElementById("imagem-carrossel").alt = itens[indice].alt;
    document.getElementById("link-carrossel").href = itens[indice].link;
}

function proximo() {

    indice++;

    if (indice >= itens.length) {
        indice = 0;
    }

    mostrarItem();
}

function anterior() {

    indice--;

    if (indice < 0) {
        indice = itens.length - 1;
    }

    mostrarItem();
}

function trocarImagem() {

    if (pausado) return;

    proximo();
}

function pausar() {

    pausado = !pausado;

    if (pausado) {
        document.getElementById("pausa").innerHTML = "▶ Continuar";
    } else {
        document.getElementById("pausa").innerHTML = "⏸ Pausar";
    }
}

setInterval(trocarImagem, 3000);

function buscar() {

    let texto = document.getElementById("busca").value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    for (let i = 0; i < cards.length; i++) {

        if (cards[i].textContent.toLowerCase().includes(texto)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

function abrirPainel() {

    let painel = document.getElementById("painel-acessibilidade");

    if (painel.hidden) {
        painel.hidden = false;
    } else {
        painel.hidden = true;
    }
}