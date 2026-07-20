// ===== Hero starmap animation =====
(function starmap() {
  const canvas = document.getElementById("starmap");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width, height, stars, dpr;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedStars();
  }

  function seedStars() {
    const count = Math.round((width * height) / 9000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.3,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.015 + 0.005,
    }));
  }

  // A handful of stars are linked with faint route lines, evoking a star chart.
  function linkedPairs() {
    const pairs = [];
    const n = Math.min(stars.length, 40);
    for (let i = 0; i < n; i += 1) {
      const a = stars[Math.floor(Math.random() * stars.length)];
      const b = stars[Math.floor(Math.random() * stars.length)];
      const dx = a.x - b.x, dy = a.y - b.y;
      if (Math.sqrt(dx * dx + dy * dy) < 220) pairs.push([a, b]);
    }
    return pairs;
  }

  let pairs = [];
  let t = 0;

  function draw() {
    ctx.clearRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(228, 180, 85, 0.10)";
    ctx.lineWidth = 1;
    pairs.forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    });

    stars.forEach((s) => {
      const twinkle = 0.55 + 0.45 * Math.sin(t * s.speed * 40 + s.phase);
      ctx.beginPath();
      ctx.fillStyle = `rgba(243, 239, 228, ${0.25 + 0.5 * twinkle})`;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    t += 1;
    if (!reduceMotion) requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => {
    resize();
    pairs = linkedPairs();
  });

  resize();
  pairs = linkedPairs();
  draw();
})();

// ===== Contact form =====
(function contactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      feedback.textContent = "Preencha nome, e-mail e mensagem antes de enviar.";
      return;
    }

    const name = form.querySelector("#name").value.trim();
    feedback.textContent = `Mensagem recebida, ${name}. A tripulação responde em breve.`;
    form.reset();
  });
})();

// ===== Estação de embarque (ViaCEP lookup) =====
(function cepLookup() {
  const input = document.getElementById("cep");
  const button = document.getElementById("cep-btn");
  const result = document.getElementById("cep-result");
  if (!input || !button) return;

  input.addEventListener("input", () => {
    const digits = input.value.replace(/\D/g, "").slice(0, 8);
    input.value = digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
  });

  async function lookup() {
    const cep = input.value.replace(/\D/g, "");
    result.classList.remove("is-found", "is-error");

    if (cep.length !== 8) {
      result.textContent = "Digite um CEP com 8 dígitos.";
      result.classList.add("is-error");
      return;
    }

    result.textContent = "Localizando estação...";

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();

      if (data.erro) {
        result.textContent = "CEP não encontrado. Confira os números e tente de novo.";
        result.classList.add("is-error");
        return;
      }

      result.textContent = `Sua jornada começa em ${data.localidade} - ${data.uf}.`;
      result.classList.add("is-found");
    } catch (error) {
      result.textContent = "Não foi possível consultar o CEP agora. Tente novamente.";
      result.classList.add("is-error");
    }
  }

  button.addEventListener("click", lookup);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      lookup();
    }
  });
})();
