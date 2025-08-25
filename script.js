// Seleção dos elementos
const envelope = document.getElementById('envelope');
const countdown = document.getElementById('countdown');
const music = document.getElementById('bgMusic');

// Função para soltar confete
function soltaConfete(quantidade) {
  confetti({
    particleCount: quantidade,
    spread: 80,
    origin: { y: 0.6 }
  });
}

// Função para iniciar contagem regressiva
function iniciaContagem() {
  const dataEvento = new Date("2025-09-27T17:00:00").getTime();

  const intervalo = setInterval(() => {
    const agora = new Date().getTime();
    const distancia = dataEvento - agora;

    if (distancia <= 0) {
      clearInterval(intervalo);
      countdown.innerHTML = "🎉 Chegou o grande dia!";
      return;
    }

    const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

    countdown.innerHTML = `⏳ Faltam ${dias}d ${horas}h ${minutos}m ${segundos}s`;
  }, 1000);
}

// Função para abrir o envelope
function abrirEnvelope() {
  if (envelope.classList.contains('open')) return;
  envelope.classList.add('open');

  // Inicia música
  if (music) {
    music.currentTime = 0; // começa do início (já no refrão se o mp3 foi cortado)
    music.play().catch(err => console.log("Erro ao tocar música:", err));
  }

  // Solta confete e inicia contagem
  setTimeout(() => soltaConfete(100), 800);
  iniciaContagem();
}

// Botão de confirmar presença
document.getElementById('confirmarBtn').addEventListener('click', () => {
  window.open("https://forms.gle/UDdWvyx3ZVDCyhFr6", "_blank");
});