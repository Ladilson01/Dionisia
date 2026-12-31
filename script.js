const inicio = document.getElementById("inicio");
const universo = document.getElementById("universo");

document.getElementById("abrir").addEventListener("click", () => {
  inicio.classList.remove("ativa");
  universo.classList.add("ativa");
  iniciarCeu();
});

document.getElementById("voltar").addEventListener("click", () => {
  universo.classList.remove("ativa");
  inicio.classList.add("ativa");
});

let animacaoIniciada = false;
function iniciarCeu() {
  if (animacaoIniciada) return;
  animacaoIniciada = true;
  const canvas = document.getElementById("ceu");
  const ctx = canvas.getContext("2d");
  let largura, altura, estrelas = [], particulas = [];
  const quantidade = Math.min(260, Math.floor(window.innerWidth * window.innerHeight / 4800));

  function ajustar() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    largura = window.innerWidth; altura = window.innerHeight;
    canvas.width = largura * dpr; canvas.height = altura * dpr;
    canvas.style.width = largura + "px"; canvas.style.height = altura + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    estrelas = Array.from({length: quantidade}, () => ({
      x: Math.random() * largura, y: Math.random() * altura,
      r: Math.random() * 1.5 + .25, fase: Math.random() * Math.PI * 2,
      velocidade: .008 + Math.random() * .018
    }));
    particulas = Array.from({length: 440}, () => ({
      angulo: Math.random() * Math.PI * 2,
      raio: 35 + Math.pow(Math.random(), .7) * Math.min(largura, altura) * .42,
      tamanho: .45 + Math.random() * 1.45,
      tom: Math.random()
    }));
  }
  ajustar();
  window.addEventListener("resize", ajustar);

  let tempo = 0;
  function desenhar() {
    tempo += .008;
    ctx.clearRect(0, 0, largura, altura);
    const cx = largura / 2, cy = altura / 2 - 18;
    // Estrelas distantes a cintilar
    estrelas.forEach(e => {
      const brilho = .35 + (Math.sin(tempo * 2 + e.fase) + 1) * .3;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,238,249,${brilho})`; ctx.fill();
    });
    // Braços espirais da galáxia
    for (let braço = 0; braço < 3; braço++) {
      particulas.forEach((p, i) => {
        const espiral = p.angulo + tempo * .18 + braço * (Math.PI * 2 / 3) + p.raio * .009;
        const x = cx + Math.cos(espiral) * p.raio;
        const y = cy + Math.sin(espiral) * p.raio * .48;
        const alpha = Math.max(.12, .78 - p.raio / (Math.min(largura, altura) * .7));
        ctx.beginPath(); ctx.arc(x, y, p.tamanho, 0, Math.PI * 2);
        ctx.fillStyle = p.tom > .5 ? `rgba(255,190,220,${alpha})` : `rgba(185,184,255,${alpha})`;
        ctx.fill();
      });
    }
    // Halo luminoso no centro
    const halo = ctx.createRadialGradient(cx, cy, 2, cx, cy, Math.min(largura, altura) * .23);
    halo.addColorStop(0, "rgba(239,150,196,.16)");
    halo.addColorStop(1, "rgba(239,150,196,0)");
    ctx.fillStyle = halo; ctx.fillRect(0, 0, largura, altura);
    requestAnimationFrame(desenhar);
  }
  desenhar();
}
