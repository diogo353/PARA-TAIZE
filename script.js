// Funções para animações de corações flutuantes

function soltarCoracoes() {
  const coracoesContainer = document.getElementById("coracoes");
  for(let i=0; i<15; i++) {
    const coracao = document.createElement("div");
    coracao.classList.add("coracao");
    coracao.style.left = Math.random() * 100 + "vw";
    coracao.style.animationDuration = 3 + Math.random() * 3 + "s";
    coracao.style.opacity = Math.random() + 0.5;
    coracoesContainer.appendChild(coracao);
    setTimeout(() => coracao.remove(), 6000);
  }
}

// Mensagens - usa array importado de mensagens.js
const mensagemTexto = document.getElementById("mensagemAleatoria");

function novaMensagem() {
  const idx = Math.floor(Math.random() * mensagens.length);
  mensagemTexto.textContent = mensagens[idx];
}

// Inicializa a mensagem ao carregar a página
window.onload = () => {
  novaMensagem();
  soltarCoracoes();
};

// Função para abrir e fechar cartas
function abrirCarta(carta) {
  carta.classList.toggle('flipped');
}

function abrirTodasCartas() {
  const cartas = document.querySelectorAll('.carta');
  cartas.forEach(carta => {
    carta.classList.add('flipped');
  });
}


// Popup surpresa
const popup = document.getElementById("popup");

function mostrarSurpresa() {
  popup.style.display = "flex";
}

function fecharPopup() {
  popup.style.display = "none";
}
