/* ==================================================
   PROGRAMAÇÃO.JS
   Interatividade do Portfólio
================================================== */

// ===============================
// MENU RESPONSIVO
// ===============================

const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
        menu.classList.toggle("ativo");
    });
}

// ===============================
// FECHAR MENU AO CLICAR EM UM LINK
// ===============================

const links = document.querySelectorAll("#menu a");

links.forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("ativo");
    });
});

// ===============================
// ANO AUTOMÁTICO
// ===============================

const ano = document.getElementById("ano");

if (ano) {
    ano.textContent = new Date().getFullYear();
}

// ===============================
// DESTACAR MENU DURANTE A ROLAGEM
// ===============================

const secoes = document.querySelectorAll("main section");

function destacarMenu() {

    let secaoAtual = "";

    secoes.forEach(secao => {

        const topo = secao.offsetTop - 180;
        const altura = secao.offsetHeight;

        if (window.scrollY >= topo && window.scrollY < topo + altura) {
            secaoAtual = secao.getAttribute("id");
        }

    });

    links.forEach(link => {

        link.classList.remove("ativo");

        if (link.getAttribute("href") === "#" + secaoAtual) {
            link.classList.add("ativo");
        }

    });

}

// ===============================
// ANIMAÇÃO AO ROLAR A PÁGINA
// ===============================

function revelarSecoes() {

    const alturaTela = window.innerHeight;

    secoes.forEach(secao => {

        // A hero fica sempre visível
        if (secao.classList.contains("hero")) {
            secao.classList.add("mostrar");
            return;
        }

        const topo = secao.getBoundingClientRect().top;

        if (topo < alturaTela - 100) {
            secao.classList.add("mostrar");
        }

    });

}

// ===============================
// EVENTOS
// ===============================

window.addEventListener("scroll", () => {
    destacarMenu();
    revelarSecoes();
});

// Executa ao carregar
window.addEventListener("load", () => {
    destacarMenu();
    revelarSecoes();
});