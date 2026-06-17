// =====================
// DADOS (JSON)
// =====================
const albums = [
  {
    id: 1,
    titulo: "After Hours",
    artista: "The Weeknd",
    genero: "R&B / Synth-pop",
    ano: 2020,
    nota: 9.2,
    faixas: 14,
    duracao: "56 min",
    gravadora: "Republic Records",
    destaque: true,
    descricao: "Álbum sombrio e cinematográfico que trouxe Blinding Lights, um dos maiores hits da história.",
    conteudo: "After Hours é o quarto álbum de estúdio de The Weeknd, lançado em março de 2020. O projeto narra uma noite de autodestruição e arrependimento, com uma estética inspirada nos anos 80 e filmes noir. A faixa Blinding Lights se tornou uma das músicas mais tocadas de todos os tempos, ficando mais de 57 semanas no top 10 da Billboard Hot 100. O álbum mistura synth-pop, R&B e pop escuro com letras sobre obsessão, traição e solidão.",
    imagemCapa: "img/afterhours.png",
    fotos: [
      { titulo: "Blinding Lights",  url: "img/afterhours.png" },
      { titulo: "Heartless",        url: "img/afterhours.png" },
      { titulo: "Save Your Tears",  url: "img/afterhours.png" },
      { titulo: "In Your Eyes",     url: "img/afterhours.png" },
      { titulo: "Faith",            url: "img/afterhours.png" }
    ]
  },
  {
    id: 2,
    titulo: "Thank U, Next",
    artista: "Ariana Grande",
    genero: "Pop / R&B",
    ano: 2019,
    nota: 8.9,
    faixas: 12,
    duracao: "41 min",
    gravadora: "Republic Records",
    destaque: true,
    descricao: "Álbum gravado em tempo recorde que virou marco do pop moderno com hits como 7 rings.",
    conteudo: "Thank U, Next foi lançado apenas seis meses após o álbum anterior de Ariana Grande. Gravado em meio a um período de luto e superação pessoal, o álbum aborda temas como relacionamentos passados, autoconhecimento e empoderamento. As faixas 7 rings e break up with your girlfriend dominaram as paradas mundiais.",
    imagemCapa: "img/thankunext.png",
    fotos: [
      { titulo: "7 rings",                         url: "img/thankunext.png" },
      { titulo: "thank u, next",                   url: "img/thankunext.png" },
      { titulo: "NASA",                            url: "img/thankunext.png" },
      { titulo: "needy",                           url: "img/thankunext.png" },
      { titulo: "imagine",                         url: "img/thankunext.png" }
    ]
  },
  {
    id: 3,
    titulo: "Future Nostalgia",
    artista: "Dua Lipa",
    genero: "Disco / Dance-pop",
    ano: 2020,
    nota: 9.0,
    faixas: 11,
    duracao: "37 min",
    gravadora: "Warner Records",
    destaque: true,
    descricao: "Um dos melhores álbuns de pop da década, misturando disco retrô com produção moderna.",
    conteudo: "Future Nostalgia é o segundo álbum de estúdio de Dua Lipa. Inspirado no disco e dance-pop dos anos 70 e 80, o álbum é uma celebração da dança e da autoconfiança feminina. Com hits como Levitating e Don't Start Now, ganhou o Grammy de Melhor Álbum Pop Vocal em 2021.",
    imagemCapa: "img/futurenostalgia.png",
    fotos: [
      { titulo: "Levitating",      url: "img/futurenostalgia.png" },
      { titulo: "Don't Start Now", url: "img/futurenostalgia.png" },
      { titulo: "Physical",        url: "img/futurenostalgia.png" },
      { titulo: "Break My Heart",  url: "img/futurenostalgia.png" },
      { titulo: "Hallucinate",     url: "img/futurenostalgia.png" }
    ]
  },
  {
    id: 4,
    titulo: "Chromatica",
    artista: "Lady Gaga",
    genero: "Dance-pop / Eletrônico",
    ano: 2020,
    nota: 8.7,
    faixas: 16,
    duracao: "43 min",
    gravadora: "Interscope Records",
    destaque: false,
    descricao: "Retorno triunfal ao pop dançante com temas de cura, dor e resiliência.",
    conteudo: "Chromatica é o sexto álbum de estúdio de Lady Gaga. Dividido em três atos com interlúdios orquestrais, o álbum aborda a jornada de Gaga pela dor física e mental. Rain on Me, parceria com Ariana Grande, ganhou o Grammy de Melhor Performance Pop Duo.",
    imagemCapa: "img/chromatica.png",
    fotos: [
      { titulo: "Rain on Me",  url: "img/chromatica.png" },
      { titulo: "Stupid Love", url: "img/chromatica.png" },
      { titulo: "911",         url: "img/chromatica.png" },
      { titulo: "Sour Candy",  url: "img/chromatica.png" },
      { titulo: "Enigma",      url: "img/chromatica.png" }
    ]
  },
  {
    id: 5,
    titulo: "Blonde",
    artista: "Frank Ocean",
    genero: "R&B / Soul",
    ano: 2016,
    nota: 9.5,
    faixas: 17,
    duracao: "60 min",
    gravadora: "Boys Don't Cry",
    destaque: false,
    descricao: "Obra introspectiva e experimental sobre amor, crescimento e nostalgia.",
    conteudo: "Blonde é o segundo álbum de Frank Ocean, lançado de forma surpreendente em agosto de 2016 após quatro anos de silêncio. O álbum é uma meditação sobre juventude, amor perdido e identidade. É frequentemente citado como um dos maiores álbuns do século XXI.",
    imagemCapa: "img/blonde.png",
    fotos: [
      { titulo: "Nikes",        url: "img/blonde.png" },
      { titulo: "Nights",       url: "img/blonde.png" },
      { titulo: "Self Control", url: "img/blonde.png" },
      { titulo: "Pink + White", url: "img/blonde.png" },
      { titulo: "Solo",         url: "img/blonde.png" }
    ]
  },
  {
    id: 6,
    titulo: "Happier Than Ever",
    artista: "Billie Eilish",
    genero: "Pop / Indie",
    ano: 2021,
    nota: 8.8,
    faixas: 16,
    duracao: "56 min",
    gravadora: "Darkroom / Interscope",
    destaque: false,
    descricao: "Álbum maduro e íntimo onde Billie processa fama, relacionamentos tóxicos e identidade.",
    conteudo: "Happier Than Ever é o segundo álbum de Billie Eilish. Produzido com seu irmão Finneas, o projeto é mais acústico e introspectivo. A faixa-título virou viral por sua transição dramática de uma balada suave para um rock explosivo.",
    imagemCapa: "img/happierthanever.png",
    fotos: [
      { titulo: "Happier Than Ever", url: "img/happierthanever.png" },
      { titulo: "Therefore I Am",    url: "img/happierthanever.png" },
      { titulo: "Lost Cause",        url: "img/happierthanever.png" },
      { titulo: "NDA",               url: "img/happierthanever.png" },
      { titulo: "Male Fantasy",      url: "img/happierthanever.png" }
    ]
  },
  {
    id: 7,
    titulo: "Midnights",
    artista: "Taylor Swift",
    genero: "Synth-pop / Indie pop",
    ano: 2022,
    nota: 8.6,
    faixas: 13,
    duracao: "44 min",
    gravadora: "Republic Records",
    destaque: false,
    descricao: "13 histórias de noites sem dormir, onde Taylor revisita segredos, erros e arrependimentos.",
    conteudo: "Midnights é o décimo álbum de Taylor Swift. O projeto é descrito como uma coleção de músicas escritas nas madrugadas ao longo de sua vida. Anti-Hero se tornou um dos maiores hits de sua carreira, ficando 8 semanas no topo da Hot 100.",
    imagemCapa: "img/midnights.png",
    fotos: [
      { titulo: "Anti-Hero",         url: "img/midnights.png" },
      { titulo: "Lavender Haze",     url: "img/midnights.png" },
      { titulo: "Maroon",            url: "img/midnights.png" },
      { titulo: "Snow on the Beach", url: "img/midnights.png" },
      { titulo: "Midnight Rain",     url: "img/midnights.png" }
    ]
  },
  {
    id: 8,
    titulo: "Renaissance",
    artista: "Beyoncé",
    genero: "Dance / House",
    ano: 2022,
    nota: 9.3,
    faixas: 16,
    duracao: "62 min",
    gravadora: "Parkwood / Columbia",
    destaque: false,
    descricao: "Uma celebração da cultura dance negra e queer com produção impecável e energia incessante.",
    conteudo: "Renaissance é o sétimo álbum solo de Beyoncé, inspirado em house music, dancehall e ballroom culture. O álbum é um tributo à comunidade LGBTQ+ negra que criou esses gêneros. Foi elogiado como um dos melhores álbuns de dance da história.",
    imagemCapa: "img/renaissance.png",
    fotos: [
      { titulo: "BREAK MY SOUL",      url: "img/renaissance.png" },
      { titulo: "CUFF IT",            url: "img/renaissance.png" },
      { titulo: "ALIEN SUPERSTAR",    url: "img/renaissance.png" },
      { titulo: "ENERGY",             url: "img/renaissance.png" },
      { titulo: "SUMMER RENAISSANCE", url: "img/renaissance.png" }
    ]
  }
];

// =====================
// MONTAR CARROSEL (HOME)
// =====================
function montarCarrosel() {
  const indicators = document.getElementById("carousel-indicators");
  const inner = document.getElementById("carousel-inner");
  if (!indicators || !inner) return;

  const destaques = albums.filter(a => a.destaque);

  destaques.forEach((album, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("data-bs-target", "#carouselDestaques");
    btn.setAttribute("data-bs-slide-to", String(i));
    btn.setAttribute("aria-label", `Slide ${i + 1}`);
    if (i === 0) { btn.classList.add("active"); btn.setAttribute("aria-current", "true"); }
    indicators.appendChild(btn);

    const item = document.createElement("div");
    item.className = "carousel-item" + (i === 0 ? " active" : "");
    item.innerHTML = `
      <a href="detalhes.html?id=${album.id}">
        <img src="${album.imagemCapa}" class="d-block w-100 carousel-img" alt="${album.titulo}">
        <div class="carousel-caption">
          <span class="carousel-genero">${album.genero}</span>
          <h5>${album.titulo}</h5>
          <p>${album.artista} · ${album.ano} · <span class="carousel-nota">⭐ ${album.nota}</span></p>
          <p class="carousel-desc">${album.descricao}</p>
        </div>
      </a>
    `;
    inner.appendChild(item);
  });

  const carouselEl = document.getElementById("carouselDestaques");
  if (carouselEl && typeof bootstrap !== "undefined") {
    new bootstrap.Carousel(carouselEl, { interval: 4000, ride: "carousel" });
  }
}

// =====================
// MONTAR CARDS GRID (HOME)
// =====================
function montarCards() {
  const container = document.getElementById("cards-container");
  if (!container) return;
  container.innerHTML = "";

  albums.forEach(album => {
    const col = document.createElement("div");
    col.className = "col";
    col.innerHTML = `
      <div class="card h-100 album-card">
        <a href="detalhes.html?id=${album.id}">
          <img src="${album.imagemCopa || album.imagemCapa}" class="card-img-top" alt="${album.titulo}">
        </a>
        <div class="card-body d-flex flex-column">
          <span class="card-genero">${album.genero}</span>
          <h5 class="card-title">
            <a href="detalhes.html?id=${album.id}" class="card-titulo-link">${album.titulo}</a>
          </h5>
          <p class="card-artista">${album.artista} · ${album.ano}</p>
          <p class="card-text flex-grow-1">${album.descricao}</p>
          <div class="d-flex justify-content-between align-items-center mt-3">
            <span class="nota-badge">⭐ ${album.nota}</span>
            <a href="detalhes.html?id=${album.id}" class="btn-ver">Ver detalhes →</a>
          </div>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

// =====================
// MONTAR DETALHES
// =====================
function montarDetalhes() {
  const container = document.getElementById("detalhe-container");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const album = albums.find(a => a.id === id);

  if (!album) {
    container.innerHTML = `<div class="text-center py-5"><h2>Álbum não encontrado.</h2><a href="index.html" class="btn-voltar mt-3 d-inline-block">← Voltar</a></div>`;
    return;
  }

  document.title = `${album.titulo} — MusicBoxd`;

  const fotosHTML = album.fotos.map(f => `
    <div class="foto-item">
      <img src="${f.url}" alt="${f.titulo}" class="foto-img">
      <p class="foto-titulo">${f.titulo}</p>
    </div>
  `).join("");

  container.innerHTML = `
    <a href="index.html" class="btn-voltar">← Voltar</a>

    <section class="mb-5">
      <h2 class="section-title mb-4">Informações Gerais</h2>
      <div class="detalhe-card">
        <img src="${album.imagemCapa}" alt="${album.titulo}" class="detalhe-img">
        <div class="detalhe-info">
          <span class="detalhe-genero">${album.genero}</span>
          <h1 class="detalhe-titulo">${album.titulo}</h1>
          <p class="detalhe-artista">${album.artista}</p>
          <div class="detalhe-meta">
            <div class="meta-item">
              <span class="meta-label">Ano de lançamento</span>
              <span class="meta-valor">${album.ano}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Avaliação</span>
              <span class="nota-badge">⭐ ${album.nota}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Número de faixas</span>
              <span class="meta-valor">${album.faixas} faixas</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Duração</span>
              <span class="meta-valor">${album.duracao}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Gravadora</span>
              <span class="meta-valor">${album.gravadora}</span>
            </div>
          </div>
          <p class="detalhe-descricao">"${album.descricao}"</p>
          <hr class="detalhe-divisor">
          <p class="detalhe-conteudo">${album.conteudo}</p>
        </div>
      </div>
    </section>

    <section>
      <h2 class="section-title mb-4">Faixas do Álbum</h2>
      <div class="fotos-wrapper">
        ${fotosHTML}
      </div>
    </section>
  `;
}

// =====================
// INICIALIZAÇÃO
// =====================
document.addEventListener("DOMContentLoaded", () => {
  montarCarrosel();
  montarCards();
  montarDetalhes();
});
