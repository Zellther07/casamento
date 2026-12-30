/* =====================================================================
   Lógica do site — lê tudo de js/config.js. Não precisa editar aqui.
   ===================================================================== */
(function () {
  'use strict';

  const C = window.CONFIG;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = v => (Number(v) || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const fmt0 = v => fmt(v).replace(/,00$/, '');   // sem centavos quando for valor inteiro
  const primeiroNome = n => String(n || '').trim().split(/\s+/)[0];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  // ---------- Ícones (linha fina, 24x24) ----------
  const ICONES = {
    coracao: 'M12 20.5s-7.2-4.6-9.4-8.7C.7 8.4 2.7 4.5 6.6 4.5c2 0 3.6 1.2 5.4 3.1 1.8-1.9 3.4-3.1 5.4-3.1 3.9 0 5.9 3.9 4 7.3-2.2 4.1-9.4 8.7-9.4 8.7z',
    casa: 'M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6',
    viagem: 'M10.5 13.5L3 11l1.5-1.5 7 1 5-5a1.8 1.8 0 0 1 2.5 2.5l-5 5 1 7-1.5 1.5-2.5-6-3 3v3l-1.5 1.5L5.5 18 2 16.5 3.5 15h3l3-3z',
    cozinha: 'M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6zM2 10h20M8 10V8a4 4 0 0 1 8 0v2',
    cama: 'M3 19V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12M3 13h18M3 19v2M21 19v2M6 13v-3h5v3M13 13v-3h5v3',
    jantar: 'M7 2v20M5 2v6a2 2 0 0 0 4 0V2M17 2c-2 2-2 8 0 10v10M17 2c2 2 2 8 0 10',
    taca: 'M9 2h6l-.8 8.5a3.2 3.2 0 0 1-6.4 0L9 2zM12 14v7M9 21h6',
    cruz: 'M12 3v18M6 8h12',
    tv: 'M3 5h18v12H3zM8 21h8M12 17v4',
    lavar: 'M4 3h16v18H4zM4 8h16M12 15m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M7 5.5h.01M10 5.5h.01',
    cafe: 'M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8zM17 9h2a2 2 0 0 1 0 4h-2M7 3v2M11 3v2',
    igreja: 'M12 2v5M9.5 4.5h5M6 22V12l6-5 6 5v10M10 22v-5h4v5M2 22h20',
    presente: 'M20 12v9H4v-9M2 7h20v5H2zM12 22V7M12 7H8.5a2.5 2.5 0 1 1 2.5-2.5V7zM12 7h3.5a2.5 2.5 0 1 0-2.5-2.5V7z',
    musica: 'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
    pin: 'M12 22s7-7.2 7-12a7 7 0 0 0-14 0c0 4.8 7 12 7 12zM12 10m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0',
    relogio: 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 7v5l3 2',
    traje: 'M8 3l4 2 4-2 5 3-2 4-3-1v12H8V9L5 10 3 6z',
    carro: 'M5 17H3v-6l2-5h14l2 5v6h-2M5 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0zM15 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0zM9 17h6M3 11h18',
    check: 'M5 12l5 5L20 7',
    copiar: 'M9 9h11v11H9zM5 15H4V4h11v1',
    fechar: 'M6 6l12 12M18 6L6 18',
    play: 'M8 5l11 7-11 7z',
    pause: 'M7 5h3v14H7zM14 5h3v14h-3z',
    prox: 'M6 5l9 7-9 7zM17 5h1.5v14H17z',
    esq: 'M15 6l-6 6 6 6',
    dir: 'M9 6l6 6-6 6',
    waze: 'M12 3a8 8 0 0 0-8 8c0 1.9.6 3.4 1.6 4.5L4 19h2.6A8 8 0 1 0 12 3zM9.5 10h.01M14.5 10h.01M9 14a4 4 0 0 0 6 0',
    cartao: 'M2 6h20v12H2zM2 10h20M6 15h4',
    pix: 'M12 3l4 4-4 4-4-4zM12 13l4 4-4 4-4-4zM3 12l4-4 4 4-4 4zM13 12l4-4 4 4-4 4z',
  };
  const SOLIDOS = new Set(['play', 'pause', 'prox']);
  function icone(nome, cls) {
    const d = ICONES[nome] || ICONES.presente;
    const solido = SOLIDOS.has(nome);
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="' + (solido ? 'currentColor' : 'none') +
      '" stroke="' + (solido ? 'none' : 'currentColor') + '" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  }

  // ---------- Toast ----------
  let toastTimer;
  function toast(msg, ms) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('toast--visivel');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('toast--visivel'), ms || 3800);
  }

  // ---------- Supabase (REST puro, só com a chave pública) ----------
  const SB = {
    ativo: !!(C.supabase && C.supabase.url && C.supabase.anonKey),
    headers() {
      // A chave pública nova (sb_publishable_…) vai só no apikey; a antiga (JWT "anon") também ia como Bearer.
      const k = C.supabase.anonKey, h = { apikey: k, 'Content-Type': 'application/json' };
      if (/^eyJ/.test(k)) h.Authorization = 'Bearer ' + k;
      return h;
    },
    async get(tabela, query) {
      const r = await fetch(C.supabase.url + '/rest/v1/' + tabela + '?' + (query || ''), { headers: this.headers() });
      if (!r.ok) throw new Error(await r.text());
      return r.json();
    },
    async post(tabela, dados) {
      const r = await fetch(C.supabase.url + '/rest/v1/' + tabela, {
        method: 'POST', headers: Object.assign(this.headers(), { Prefer: 'return=minimal' }), body: JSON.stringify(dados),
      });
      if (!r.ok) throw new Error(await r.text());
    },
    async funcao(nome, dados) {
      const r = await fetch(C.supabase.url + '/functions/v1/' + nome, { method: 'POST', headers: this.headers(), body: JSON.stringify(dados) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || ('Erro ' + r.status));
      return j;
    },
  };
  // No ar sem o Supabase ligado, nada pode fingir que salvou: o cartão some e a confirmação de presença
  // mostra "em breve". No computador (localhost/arquivo) continua o modo de teste, com aviso.
  const LOCAL = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);

  // ---------- Datas ----------
  const DATA = new Date(C.data);
  const nomes = C.casal.nome1 + ' & ' + C.casal.nome2;
  const dataLonga = cap(DATA.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
  const dataCurta = DATA.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  const horaTxt = DATA.getHours() + 'h' + (DATA.getMinutes() ? String(DATA.getMinutes()).padStart(2, '0') : '');

  // ---------- Textos fixos ----------
  document.title = nomes + ' — Casamento';
  $('#ab-iniciais').textContent = C.casal.iniciais;
  $('#ab-nomes').textContent = nomes;
  $('#ab-data').innerHTML = esc(dataCurta) + (C.cidade ? '<br>' + esc(C.cidade) : '');
  if (C.pais && (C.pais.dele || C.pais.dela)) {
    $('#ab-pais').innerHTML = [C.pais.dela, C.pais.dele].filter(Boolean).map(esc).join('<br>');
    $('#ab-pais').hidden = false;
    $('#ab-convite').hidden = false;
    const intro = $('#cerimonia-intro');
    intro.textContent = 'Com a bênção de Deus e de seus pais, ' + [C.pais.dela, C.pais.dele].filter(Boolean).join(', ') +
      ', ' + C.casal.nome1 + ' e ' + C.casal.nome2 + ' receberão o Sacramento do Matrimônio.';
    intro.hidden = false;
  }
  $('#topo-iniciais').textContent = C.casal.iniciais;
  $('#hero-nomes').innerHTML = '<span>' + esc(C.casal.nome1) + '</span><em>&amp;</em><span>' + esc(C.casal.nome2) + '</span>';
  $('#hero-data').innerHTML = esc(dataLonga) + '<span class="hero__sep"> · </span><span class="hero__hora">' + esc(horaTxt) + '</span>';
  $('#hero-cidade').textContent = C.cidade || '';
  $('#rodape-latim').textContent = C.versiculo.latim;
  $('#rodape-traducao').textContent = C.versiculo.traducao;
  $('#rodape-nomes').textContent = nomes;
  $('#rodape-data').textContent = dataCurta;
  $('#cerimonia-titulo').textContent = C.cerimonia.titulo || 'Cerimônia';
  (function creditos() {
    const com = (C.musicas || []).filter(m => m.credito);
    if (!com.length) return;
    $('#rodape-creditos-lista').innerHTML = com.map(m => '<li><em>' + esc(m.titulo) + '</em> (' + esc(m.compositor) + ') — ' + esc(m.credito) + '</li>').join('');
    $('#rodape-creditos').hidden = false;
  })();
  $('#festa-titulo').textContent = C.festa.titulo || 'Festa';

  // Foto de capa (só aplica se o arquivo existir)
  if (C.capa) {
    const im = new Image();
    im.onload = () => { const f = $('#hero-fundo'); f.style.backgroundImage = 'url(' + C.capa + ')'; f.classList.add('hero__fundo--foto'); };
    im.src = C.capa;
  }

  // ---------- Música ----------
  const Musica = (function () {
    const audio = $('#audio'), player = $('#player'), btn = $('#player-toggle'), prox = $('#player-prox');
    const titulo = $('#player-titulo'), sub = $('#player-sub');
    const lista = C.musicas || [];
    let i = 0, falhas = 0, ativo = false;
    btn.innerHTML = icone('play');
    prox.innerHTML = icone('prox');

    function carregar(n) {
      i = ((n % lista.length) + lista.length) % lista.length;
      audio.src = lista[i].arquivo;
      audio.volume = Math.min(1, Math.max(0, Number(C.volumeMusica) || 1));
      titulo.textContent = lista[i].titulo;
      sub.textContent = lista[i].compositor || '';
    }
    function estado() {
      const tocando = !audio.paused && !audio.ended && !audio.error;
      player.classList.toggle('player--tocando', tocando);
      btn.innerHTML = icone(tocando ? 'pause' : 'play');
    }
    async function tocar() {
      try { await audio.play(); } catch (e) { /* autoplay bloqueado ou arquivo ausente */ }
      estado();
    }
    audio.addEventListener('play', estado);
    audio.addEventListener('pause', estado);
    audio.addEventListener('playing', () => { falhas = 0; estado(); });
    audio.addEventListener('ended', () => { carregar(i + 1); tocar(); });
    audio.addEventListener('error', () => {
      falhas++;
      if (falhas < lista.length) { carregar(i + 1); if (ativo) tocar(); }
      else { titulo.textContent = 'Músicas ainda não adicionadas'; sub.textContent = 'coloque os MP3 na pasta audio/'; estado(); }
    });
    btn.addEventListener('click', () => { if (audio.paused) tocar(); else audio.pause(); });
    prox.addEventListener('click', () => { falhas = 0; carregar(i + 1); tocar(); });

    return {
      iniciar() {
        if (!lista.length) return;
        ativo = true;
        carregar(0);
        player.classList.add('player--visivel');
        tocar();
      },
    };
  })();

  // ---------- Abertura ----------
  const abertura = $('#abertura');
  document.body.classList.add('travado');
  function fecharAbertura(comMusica) {
    abertura.classList.add('abertura--fechada');
    document.body.classList.remove('travado');
    if (comMusica) Musica.iniciar();
  }
  $('#btn-abrir').addEventListener('click', () => fecharAbertura(true));

  // ---------- Topo ----------
  const topo = $('#topo'), btnMenu = $('#btn-menu');
  const aoRolar = () => topo.classList.toggle('topo--solido', window.scrollY > 40);
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();
  btnMenu.addEventListener('click', () => {
    const aberto = topo.classList.toggle('topo--aberto');
    btnMenu.setAttribute('aria-expanded', String(aberto));
    btnMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });
  $$('#nav a').forEach(a => a.addEventListener('click', () => { topo.classList.remove('topo--aberto'); btnMenu.setAttribute('aria-expanded', 'false'); }));

  // ---------- Contagem regressiva ----------
  (function contagem() {
    const el = $('#contagem');
    const rotulos = ['dias', 'horas', 'min', 'seg'];
    el.innerHTML = rotulos.map(r => '<div class="contagem__item"><div class="contagem__num">00</div><div class="contagem__rot">' + r + '</div></div>').join('');
    const nums = $$('.contagem__num', el);
    let timer;
    function tick() {
      const diff = DATA - Date.now();
      if (diff <= 0) { el.innerHTML = '<span class="contagem--fim">Casados! Deo gratias.</span>'; clearInterval(timer); return; }
      const v = [Math.floor(diff / 864e5), Math.floor(diff / 36e5) % 24, Math.floor(diff / 6e4) % 60, Math.floor(diff / 1e3) % 60];
      v.forEach((n, k) => { nums[k].textContent = String(n).padStart(2, '0'); });
    }
    tick();
    timer = setInterval(tick, 1000);
  })();

  // ---------- Imagens com placeholder elegante ----------
  function imagem(src, alt, cls, container, opts) {
    opts = opts || {};
    const img = new Image();
    img.alt = alt || '';
    if (cls) img.className = cls;
    img.loading = 'lazy';
    img.onerror = () => {
      const ph = document.createElement('div');
      ph.className = 'foto-ph';
      if (opts.ratio) ph.style.aspectRatio = opts.ratio;
      ph.textContent = opts.texto || alt || 'Foto';
      img.replaceWith(ph);
      if (opts.aoFalhar) opts.aoFalhar(ph);
    };
    img.src = src;
    container.appendChild(img);
    return img;
  }

  // ---------- História ----------
  $('#historia-texto').innerHTML = (C.historia.paragrafos || []).map(p => '<p>' + esc(p) + '</p>').join('');
  imagem(C.historia.foto, 'Foto do casal', 'foto', $('#historia-foto'), { ratio: '4 / 5', texto: 'Foto de vocês' });

  // ---------- Galeria + Lightbox ----------
  const fotos = C.fotos || [];
  const Lightbox = (function () {
    const el = $('#lightbox');
    const falhou = {};
    let atual = 0;
    el.innerHTML =
      '<button class="lightbox__btn lightbox__fechar" type="button" aria-label="Fechar">' + icone('fechar') + '</button>' +
      '<button class="lightbox__btn lightbox__ant" type="button" aria-label="Anterior">' + icone('esq') + '</button>' +
      '<img alt="">' +
      '<button class="lightbox__btn lightbox__prox" type="button" aria-label="Próxima">' + icone('dir') + '</button>' +
      '<p class="lightbox__legenda"></p>';
    const img = $('img', el), leg = $('.lightbox__legenda', el);
    const validas = () => fotos.map((f, k) => k).filter(k => !falhou[k]);
    function mostrar(n) {
      const v = validas();
      if (!v.length) return;
      if (!v.includes(n)) n = v[0];
      atual = n;
      img.src = fotos[n].src;
      leg.textContent = fotos[n].alt || '';
    }
    function passo(d) {
      const v = validas();
      const pos = v.indexOf(atual);
      mostrar(v[(pos + d + v.length) % v.length]);
    }
    function abrir(n) { mostrar(n); el.hidden = false; document.body.classList.add('travado'); }
    function fechar() { el.hidden = true; document.body.classList.remove('travado'); }
    $('.lightbox__fechar', el).addEventListener('click', fechar);
    $('.lightbox__ant', el).addEventListener('click', () => passo(-1));
    $('.lightbox__prox', el).addEventListener('click', () => passo(1));
    el.addEventListener('click', e => { if (e.target === el) fechar(); });
    document.addEventListener('keydown', e => {
      if (el.hidden) return;
      if (e.key === 'Escape') fechar();
      if (e.key === 'ArrowLeft') passo(-1);
      if (e.key === 'ArrowRight') passo(1);
    });
    return { abrir, marcarFalha: k => { falhou[k] = true; } };
  })();

  (function galeria() {
    const gal = $('#galeria');
    fotos.forEach((f, k) => {
      const a = document.createElement('a');
      a.className = 'galeria__item';
      a.href = f.src;
      let ok = true;
      imagem(f.src, f.alt || '', '', a, { texto: f.alt || 'Foto', aoFalhar: () => { ok = false; a.removeAttribute('href'); Lightbox.marcarFalha(k); } });
      a.addEventListener('click', e => { e.preventDefault(); if (ok) Lightbox.abrir(k); });
      gal.appendChild(a);
    });
  })();

  // ---------- Locais ----------
  function renderLocal(el, L, iconeNome, hora) {
    const q = encodeURIComponent(L.mapa || (L.local + ', ' + L.endereco));
    el.innerHTML =
      '<div class="local__info">' +
        icone(iconeNome, 'local__icone') +
        '<h3 class="local__nome">' + esc(L.local) + '</h3>' +
        '<p class="local__endereco">' + esc(L.endereco) + '</p>' +
        '<div class="local__hora"><strong>' + esc(hora) + '</strong><span>' + esc(L.horarioRotulo || 'horário') + '</span></div>' +
        (L.descricao ? '<p class="local__desc">' + esc(L.descricao) + '</p>' : '') +
        '<ul class="local__notas">' + (L.notas || []).map(n => '<li>' + icone(n.icone || 'check') + '<span>' + esc(n.texto) + '</span></li>').join('') + '</ul>' +
        '<div class="local__acoes">' +
          '<a class="btn btn--pequeno" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + q + '">' + icone('pin') + ' Google Maps</a>' +
          '<a class="btn btn--pequeno" target="_blank" rel="noopener" href="https://waze.com/ul?q=' + q + '&navigate=yes">' + icone('waze') + ' Waze</a>' +
        '</div>' +
      '</div>' +
      '<div class="local__mapa"><iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa: ' + esc(L.local) + '" src="https://www.google.com/maps?q=' + q + '&output=embed"></iframe></div>';
  }
  renderLocal($('#local-cerimonia'), C.cerimonia, 'igreja', horaTxt);
  renderLocal($('#local-festa'), C.festa, 'taca', C.festa.horario || '');

  // ---------- Modal de presente ----------
  const Modal = (function () {
    const el = $('#modal'), caixa = $('#modal-caixa');
    let p = null, metodo = 'pix', valor = 0, outroAtivo = false;

    function fechar() { el.hidden = true; document.body.classList.remove('travado'); }
    el.addEventListener('click', e => { if (e.target === el) fechar(); });
    document.addEventListener('keydown', e => { if (!el.hidden && e.key === 'Escape') fechar(); });

    function valorCartao(v) {
      if (!C.cartao || !C.cartao.repassarTaxa) return v;
      const t = (Number(C.cartao.taxaPercentual) || 0) / 100;
      return Math.ceil((v / (1 - t)) * 100) / 100;
    }

    function abrir(presente) {
      p = presente; metodo = 'pix'; valor = p.valor; outroAtivo = false;
      el.hidden = false;
      document.body.classList.add('travado');
      render();
      caixa.scrollTop = 0;
    }

    function cabecalho() {
      return '<button class="modal__fechar" type="button" aria-label="Fechar">' + icone('fechar') + '</button>' +
        '<p class="rotulo">' + esc(p.categoria || 'Presente') + '</p>' +
        '<h3 class="modal__titulo">' + esc(p.nome) + '</h3>' +
        '<p class="modal__sub">' + esc(p.descricao || '') + '</p>';
    }

    function blocoValores() {
      const base = Number(p.valor) || 50;
      const opcoes = [base, base * 2, base * 3, base * 5];
      return '<div class="campo"><label>Quanto você quer contribuir?</label><div class="valores">' +
        opcoes.map(v => '<button class="chip' + (!outroAtivo && v === valor ? ' chip--ativo' : '') + '" type="button" data-v="' + v + '">' + fmt(v) + '</button>').join('') +
        '<button class="chip' + (outroAtivo ? ' chip--ativo' : '') + '" type="button" data-v="outro">Outro valor</button></div>' +
        '<input id="valor-outro" type="number" min="1" step="1" inputmode="numeric" placeholder="Digite o valor em reais" value="' + (outroAtivo ? valor : '') + '"' + (outroAtivo ? '' : ' hidden') + '></div>';
    }

    function painelPix() {
      const chave = (C.pix && C.pix.chave) || '';
      let payload = '', aviso = '';
      try {
        payload = window.Pix.gerar({
          chave: chave || '00000000-0000-0000-0000-000000000000',
          nome: C.pix.nome, cidade: C.pix.cidade, valor,
          txid: (C.pix.prefixoTxid || 'PRESENTE') + p.id,
          descricao: 'Presente: ' + p.nome,
        });
      } catch (e) { aviso = '<div class="aviso aviso--erro">' + esc(e.message) + '</div>'; }
      if (!chave) aviso = '<div class="aviso aviso--erro"><strong>Chave Pix não configurada.</strong> Defina <code>pix.chave</code> em js/config.js — este QR é só ilustrativo.</div>';
      // No ar sem o Supabase, o recado não teria onde ser salvo: sem formulário, para não fingir que registrou.
      const registra = SB.ativo || LOCAL;
      return aviso +
        '<div class="qr" id="qr"></div>' +
        '<div class="copia"><input id="pix-codigo" type="text" readonly value="' + esc(payload) + '" aria-label="Código Pix copia e cola">' +
          '<button class="btn btn--pequeno" type="button" id="btn-copiar">' + icone('copiar') + ' Copiar</button></div>' +
        '<ol class="passos">' +
          '<li><span>Abra o app do seu banco e escolha <strong>Pix → Ler QR Code</strong> ou <strong>Pix Copia e Cola</strong>.</span></li>' +
          '<li><span>Confira o valor de <strong>' + fmt(valor) + '</strong> e confirme o pagamento.</span></li>' +
          (registra
            ? '<li><span>Volte aqui e nos conte quem está nos presenteando ♥</span></li>'
            : '<li><span>Pronto! O presente chega direto ao casal ♥</span></li>') +
        '</ol>' +
        (registra ? painelPixForm() : '');
    }

    function painelPixForm() {
      return '<div class="divisor">depois de pagar</div>' +
        '<form id="form-pix" novalidate>' +
          '<div class="campo"><label for="pix-nome">Seu nome</label><input id="pix-nome" type="text" autocomplete="name" placeholder="Quem está presenteando?" required></div>' +
          '<div class="campo"><label for="pix-msg">Mensagem para o casal</label><textarea id="pix-msg" rows="2" placeholder="Um recadinho, uma oração, um conselho… (opcional)"></textarea></div>' +
          '<input class="pote" type="text" name="site" tabindex="-1" autocomplete="off">' +
          '<p class="erro" id="pix-erro" hidden></p>' +
          '<button class="btn btn--gold btn--bloco" type="submit">Já fiz o Pix ♥</button>' +
        '</form>';
    }

    function painelCartao(vC) {
      const ajuda = C.cartao.repassarTaxa
        ? 'O valor no cartão inclui a taxa da operadora (' + (Number(C.cartao.taxaPercentual) || 0).toLocaleString('pt-BR') + '%), para que o presente chegue inteiro ao casal. Parcele em até ' + C.cartao.parcelas + 'x.'
        : 'Parcele em até ' + C.cartao.parcelas + 'x.';
      return '<form id="form-cartao" novalidate>' +
        '<p class="modal__valor" style="margin-bottom:6px">' + fmt(vC) + '</p><p class="ajuda" style="margin-top:0">' + esc(ajuda) + '</p>' +
        '<div class="campo"><label for="ct-nome">Seu nome</label><input id="ct-nome" type="text" autocomplete="name" placeholder="Quem está presenteando?" required></div>' +
        '<div class="campo"><label for="ct-msg">Mensagem para o casal</label><textarea id="ct-msg" rows="2" placeholder="Um recadinho, uma oração, um conselho… (opcional)"></textarea></div>' +
        '<p class="erro" id="ct-erro" hidden></p>' +
        '<button class="btn btn--gold btn--bloco" type="submit">' + icone('cartao') + ' Pagar com cartão</button>' +
        '<p class="ajuda" style="margin:14px 0 0;text-align:center">Você será levado ao Mercado Pago para concluir o pagamento com segurança.</p>' +
      '</form>';
    }

    function render() {
      const temCartao = !!(C.cartao && C.cartao.ativo && (SB.ativo || LOCAL));
      const vC = valorCartao(valor);
      caixa.innerHTML = cabecalho() +
        (p.cota ? blocoValores() : '') +
        '<div class="metodos">' +
          '<button class="metodo' + (metodo === 'pix' ? ' metodo--ativo' : '') + '" type="button" data-m="pix"><strong>Pix</strong><small>' + fmt(valor) + ' · sem taxas</small></button>' +
          (temCartao ? '<button class="metodo' + (metodo === 'cartao' ? ' metodo--ativo' : '') + '" type="button" data-m="cartao"><strong>Cartão</strong><small>' + fmt(vC) + ' · até ' + C.cartao.parcelas + 'x</small></button>' : '') +
        '</div>' +
        '<div id="modal-painel">' + (metodo === 'pix' ? painelPix() : painelCartao(vC)) + '</div>';
      if (!temCartao) $('.metodos', caixa).style.gridTemplateColumns = '1fr';
      ligar();
      if (metodo === 'pix') desenharQr($('#pix-codigo', caixa).value);
    }

    function desenharQr(payload) {
      const alvo = $('#qr', caixa);
      if (!payload) { alvo.hidden = true; return; }
      try {
        const q = window.qrcode(0, 'M');
        q.addData(payload, 'Byte');
        q.make();
        alvo.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
      } catch (e) {
        alvo.innerHTML = '<p class="ajuda" style="margin:0;text-align:center">QR indisponível — use o código "copia e cola".</p>';
      }
    }

    function ligar() {
      $('.modal__fechar', caixa).addEventListener('click', fechar);
      $$('.metodo', caixa).forEach(b => b.addEventListener('click', () => { metodo = b.dataset.m; render(); }));
      $$('.valores .chip', caixa).forEach(b => b.addEventListener('click', () => {
        if (b.dataset.v === 'outro') { outroAtivo = true; render(); $('#valor-outro', caixa).focus(); return; }
        outroAtivo = false; valor = Number(b.dataset.v); render();
      }));
      const outro = $('#valor-outro', caixa);
      if (outro) outro.addEventListener('change', () => {
        const v = Math.round(Number(outro.value) || 0);
        if (v >= 1) { valor = v; render(); }
      });
      const bc = $('#btn-copiar', caixa);
      if (bc) bc.addEventListener('click', () => copiar($('#pix-codigo', caixa)));
      const fp = $('#form-pix', caixa);
      if (fp) fp.addEventListener('submit', e => { e.preventDefault(); declararPix(fp); });
      const fc = $('#form-cartao', caixa);
      if (fc) fc.addEventListener('submit', e => { e.preventDefault(); pagarCartao(fc); });
    }

    async function copiar(input) {
      try { await navigator.clipboard.writeText(input.value); }
      catch (e) { input.select(); input.setSelectionRange(0, 99999); document.execCommand('copy'); }
      toast('Código Pix copiado! Agora é só colar no app do banco.');
    }

    async function declararPix(form) {
      const nome = $('#pix-nome', form).value.trim(), msg = $('#pix-msg', form).value.trim(), erro = $('#pix-erro', form);
      if ($('.pote', form).value) return;
      if (nome.length < 2) { erro.textContent = 'Conte pra gente o seu nome ♥'; erro.hidden = false; return; }
      if (!(valor > 0)) { erro.textContent = 'Escolha um valor para contribuir.'; erro.hidden = false; return; }
      erro.hidden = true;
      const btn = $('button[type=submit]', form);
      btn.disabled = true; btn.textContent = 'Registrando…';
      try {
        if (SB.ativo) {
          await SB.post('contribuicoes', { presente_id: p.id, presente_nome: p.nome, valor, metodo: 'pix', status: 'declarado', nome, mensagem: msg || null });
        } else {
          console.info('[presente] Supabase não configurado; contribuição não salva:', { presente: p.id, valor, nome, msg });
        }
        Presentes.registrarLocal(p, nome);
        sucesso(nome);
        if (!SB.ativo && LOCAL) toast('Supabase ainda não configurado — nada foi salvo (modo de teste).');
      } catch (e) {
        console.error(e);
        erro.textContent = 'Não conseguimos registrar agora, mas o Pix já chegou ao casal. Pode fechar e nos avisar pelo WhatsApp.';
        erro.hidden = false;
        btn.disabled = false; btn.textContent = 'Já fiz o Pix ♥';
      }
    }

    async function pagarCartao(form) {
      const nome = $('#ct-nome', form).value.trim(), msg = $('#ct-msg', form).value.trim(), erro = $('#ct-erro', form);
      if (nome.length < 2) { erro.textContent = 'Conte pra gente o seu nome ♥'; erro.hidden = false; return; }
      if (!(valor > 0)) { erro.textContent = 'Escolha um valor para contribuir.'; erro.hidden = false; return; }
      if (!SB.ativo) { erro.textContent = 'O pagamento por cartão ainda não foi configurado (Supabase + Mercado Pago). Por enquanto, use o Pix.'; erro.hidden = false; return; }
      erro.hidden = true;
      const btn = $('button[type=submit]', form);
      btn.disabled = true; btn.textContent = 'Abrindo o Mercado Pago…';
      try {
        const r = await SB.funcao('criar-checkout', { presente_id: p.id, presente_nome: p.nome, valor: valorCartao(valor), valor_presente: valor, nome, mensagem: msg || null });
        if (!r.url) throw new Error('Resposta sem URL de pagamento');
        location.href = r.url;
      } catch (e) {
        console.error(e);
        erro.textContent = 'Não foi possível iniciar o pagamento. Tente de novo ou use o Pix.';
        erro.hidden = false;
        btn.disabled = false; btn.innerHTML = icone('cartao') + ' Pagar com cartão';
      }
    }

    function sucesso(nome) {
      caixa.innerHTML = '<button class="modal__fechar" type="button" aria-label="Fechar">' + icone('fechar') + '</button>' +
        '<div class="sucesso">' + icone('coracao') + '<h3>Obrigado, ' + esc(primeiroNome(nome)) + '!</h3>' +
        '<p>Que Deus retribua em dobro a sua generosidade. Seu presente já está guardado com muito carinho.</p>' +
        '<button class="btn btn--escuro" type="button" id="btn-fechar-ok">Fechar</button></div>';
      $('.modal__fechar', caixa).addEventListener('click', fechar);
      $('#btn-fechar-ok', caixa).addEventListener('click', fechar);
    }

    return { abrir };
  })();

  // ---------- Lista de presentes ----------
  const Presentes = (function () {
    const grid = $('#lista-presentes'), filtros = $('#filtros');
    const lista = C.presentes || [];
    const cats = ['Todos'].concat(Array.from(new Set(lista.map(p => p.categoria).filter(Boolean))));
    let status = {}, filtro = 'Todos', pagina = 1;
    const POR_PAGINA = Math.max(1, Number(C.presentesPorPagina) || 10);

    const foiDado = p => { const s = status[p.id]; return !!s && !p.cota && s.qtd >= (p.quantidade || 1); };

    function card(p) {
      const s = status[p.id] || { qtd: 0, total: 0, nomes: [], declarados: [] };
      const dado = foiDado(p);
      // Presenteado: só os nomes confirmados. Disponível: também quem declarou um Pix que o casal ainda não conferiu.
      const nomes = dado ? s.nomes : s.nomes.concat(s.declarados);
      const quem = C.mostrarNomes && nomes.length ? nomes.slice(0, 3).join(', ') + (nomes.length > 3 ? ' e outros' : '') : '';
      let progresso = '';
      if (p.cota && p.meta) {
        const pct = Math.min(100, Math.round((s.total / p.meta) * 100));
        progresso = '<div class="barra"><div class="barra__fill" style="width:' + pct + '%"></div></div>' +
          '<div class="barra__legenda"><span>' + fmt0(s.total) + ' de ' + fmt0(p.meta) + '</span><span>' + s.qtd + (s.qtd === 1 ? ' contribuição' : ' contribuições') + '</span></div>';
      }
      const disponiveis = (p.quantidade || 1) - s.qtd;
      return '<article class="presente' + (dado ? ' presente--dado' : '') + '">' +
        (dado ? '<span class="presente__selo">' + icone('coracao') + ' Presenteado</span>' : (p.cota ? '<span class="presente__selo">Cota</span>' : '')) +
        '<div class="presente__imagem' + (p.imagem ? (p.capa ? ' presente__imagem--capa' : ' presente__imagem--foto') : '') + '">' + icone(p.icone || 'presente') + (p.imagem ? '<img src="' + esc(p.imagem) + '" alt="" loading="lazy">' : '') + '</div>' +
        '<div class="presente__corpo">' +
          '<div class="presente__cat">' + esc(p.categoria || '') + '</div>' +
          '<h3 class="presente__nome">' + esc(p.nome) + '</h3>' +
          '<p class="presente__desc">' + esc(p.descricao || '') + '</p>' +
          progresso +
          '<div class="presente__valor">' + (p.cota ? 'a partir de ' + fmt(p.valor) : fmt(p.valor)) +
            (p.quantidade > 1 && !dado ? '<small>' + disponiveis + ' de ' + p.quantidade + ' disponíveis</small>' : '') + '</div>' +
          '<button class="btn btn--bloco" type="button" data-id="' + esc(p.id) + '"' + (dado ? ' disabled' : '') + '>' + (dado ? 'Já presenteado' : (p.cota ? 'Contribuir' : 'Presentear')) + '</button>' +
          (quem ? '<p class="presente__por">' + (dado ? 'por ' : 'com carinho de ') + esc(quem) + '</p>' : '') +
          (p.loja ? '<a class="presente__loja" href="' + esc(p.loja) + '" target="_blank" rel="noopener nofollow">ver modelo de referência</a>' : '') +
        '</div></article>';
    }

    function paginacao(total) {
      const paginas = Math.ceil(total / POR_PAGINA);
      if (paginas <= 1) return '';
      const ini = (pagina - 1) * POR_PAGINA + 1, fim = Math.min(total, pagina * POR_PAGINA);
      let botoes = '<button class="pag__btn" type="button" data-pag="' + (pagina - 1) + '" aria-label="Página anterior"' + (pagina === 1 ? ' disabled' : '') + '>' + icone('esq') + '</button>';
      for (let n = 1; n <= paginas; n++) {
        botoes += '<button class="pag__btn pag__num' + (n === pagina ? ' pag__num--ativa' : '') + '" type="button" data-pag="' + n + '"' + (n === pagina ? ' aria-current="page"' : '') + '>' + n + '</button>';
      }
      botoes += '<button class="pag__btn" type="button" data-pag="' + (pagina + 1) + '" aria-label="Próxima página"' + (pagina === paginas ? ' disabled' : '') + '>' + icone('dir') + '</button>';
      return '<nav class="pag" aria-label="Páginas da lista"><p class="pag__info">' + ini + '–' + fim + ' de ' + total + ' presentes · página ' + pagina + ' de ' + paginas + '</p><div class="pag__botoes">' + botoes + '</div></nav>';
    }

    function render(rolar) {
      const todos = lista.filter(p => filtro === 'Todos' || p.categoria === filtro);
      const paginas = Math.max(1, Math.ceil(todos.length / POR_PAGINA));
      if (pagina > paginas) pagina = paginas;
      const itens = todos.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
      grid.innerHTML = itens.length ? itens.map(card).join('') : '<p class="presentes__vazio">Nenhum presente nesta categoria.</p>';
      $('#paginacao').innerHTML = paginacao(todos.length);
      $$('#paginacao [data-pag]').forEach(b => b.addEventListener('click', () => { pagina = Number(b.dataset.pag); render(true); }));
      if (rolar) {
        const alvo = $('#filtros').hidden ? $('#presentes') : $('#filtros');
        const y = alvo.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
      $$('.presente__imagem img', grid).forEach(img => img.addEventListener('error', () => { img.parentElement.classList.remove('presente__imagem--foto', 'presente__imagem--capa'); img.remove(); }));
      $$('button[data-id]', grid).forEach(b => b.addEventListener('click', () => Modal.abrir(lista.find(p => p.id === b.dataset.id))));
    }
    function renderFiltros() {
      if (cats.length <= 2) { filtros.hidden = true; return; }
      filtros.innerHTML = cats.map(c => '<button class="chip' + (c === filtro ? ' chip--ativo' : '') + '" type="button" data-cat="' + esc(c) + '">' + esc(c) + '</button>').join('');
      $$('.chip', filtros).forEach(b => b.addEventListener('click', () => { filtro = b.dataset.cat; pagina = 1; renderFiltros(); render(); }));
    }
    async function carregarStatus() {
      if (!SB.ativo) return;
      try {
        const rows = await SB.get('presentes_status', 'select=*');
        status = {};
        // qtd/total/nomes = confirmado (cartão aprovado ou Pix conferido); declarados = Pix ainda não conferido
        rows.forEach(r => { status[r.presente_id] = { qtd: Number(r.qtd) || 0, total: Number(r.total) || 0, nomes: r.nomes || [], declarados: r.nomes_declarado || [] }; });
        render();
      } catch (e) { console.warn('Status dos presentes indisponível:', e); }
    }

    renderFiltros();
    render();
    carregarStatus();
    return {
      recarregar: carregarStatus,
      // Pix declarado: o nome aparece na hora; o presente só fica "presenteado" quando o casal confere o Pix
      registrarLocal(p, nome) {
        const s = status[p.id] || { qtd: 0, total: 0, nomes: [], declarados: [] };
        s.declarados.push(primeiroNome(nome));
        status[p.id] = s;
        render();
      },
    };
  })();

  // ---------- RSVP ----------
  (function rsvp() {
    const form = $('#form-rsvp'), erro = $('#rsvp-erro'), prazo = $('#rsvp-prazo');
    if (!SB.ativo && !LOCAL) {
      $('#rsvp-caixa').innerHTML = '<div class="sucesso">' + icone('coracao') + '<h3>Em breve</h3><p>A confirmação de presença abre aqui em breve.</p></div>';
      return;
    }
    if (C.rsvp && C.rsvp.prazo) {
      const d = new Date(C.rsvp.prazo + 'T12:00:00');
      prazo.textContent = 'Por favor, confirme até ' + d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' }) + '.';
    } else prazo.hidden = true;

    const acomp = $('#rsvp-acomp'), campoAcomp = $('#campo-acomp'), linha = $('#rsvp-linha');
    acomp.addEventListener('change', () => { campoAcomp.hidden = Number(acomp.value) === 0; });
    $$('input[name=vai]', form).forEach(r => r.addEventListener('change', () => {
      const vai = form.vai.value === 'sim';
      linha.hidden = !vai;
      campoAcomp.hidden = !vai || Number(acomp.value) === 0;
    }));

    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (form.site.value) return;
      const vai = form.vai.value === 'sim';
      const dados = {
        nome: $('#rsvp-nome').value.trim(),
        telefone: $('#rsvp-telefone').value.trim() || null,
        vai,
        acompanhantes: vai ? (Number(acomp.value) || 0) : 0,
        nomes_acompanhantes: vai ? ($('#rsvp-nomes-acomp').value.trim() || null) : null,
        observacoes: $('#rsvp-obs').value.trim() || null,
      };
      if (dados.nome.length < 2) { erro.textContent = 'Precisamos do seu nome ♥'; erro.hidden = false; return; }
      erro.hidden = true;
      const btn = $('#rsvp-enviar');
      btn.disabled = true; btn.textContent = 'Enviando…';
      try {
        if (SB.ativo) await SB.post('rsvp', dados);
        else console.info('[RSVP] Supabase não configurado; resposta não salva:', dados);
        $('#rsvp-caixa').innerHTML = vai
          ? '<div class="sucesso">' + icone('coracao') + '<h3>Até lá, ' + esc(primeiroNome(dados.nome)) + '!</h3><p>Presença confirmada. Vai ser uma alegria ter você conosco nesse dia.</p><a class="btn btn--escuro" href="#presentes">Ver lista de presentes</a></div>'
          : '<div class="sucesso">' + icone('coracao') + '<h3>Que pena, ' + esc(primeiroNome(dados.nome)) + '.</h3><p>Sentiremos a sua falta — mas você estará nas nossas orações. Obrigado por avisar.</p></div>';
        if (!SB.ativo && LOCAL) toast('Supabase ainda não configurado — nada foi salvo (modo de teste).');
      } catch (e2) {
        console.error(e2);
        const zap = C.rsvp && C.rsvp.whatsapp
          ? ' Se preferir, <a href="https://wa.me/' + esc(C.rsvp.whatsapp) + '?text=' + encodeURIComponent('Olá! Quero confirmar presença no casamento. Nome: ' + dados.nome) + '" target="_blank" rel="noopener"><u>confirme pelo WhatsApp</u></a>.'
          : '';
        erro.innerHTML = 'Não conseguimos enviar agora. Tente de novo em instantes.' + zap;
        erro.hidden = false;
        btn.disabled = false; btn.textContent = 'Enviar confirmação';
      }
    });
  })();

  // ---------- Revelar ao rolar ----------
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entradas => entradas.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('reveal--visivel'); io.unobserve(en.target); }
    }), { threshold: 0, rootMargin: '0px 0px -60px' });
    $$('.reveal').forEach(el => io.observe(el));
  } else {
    $$('.reveal').forEach(el => el.classList.add('reveal--visivel'));
  }

  // ---------- Volta do Mercado Pago (?pagamento=aprovado|pendente|falhou) ----------
  (function retorno() {
    const st = new URLSearchParams(location.search).get('pagamento');
    if (!st) return;
    history.replaceState(null, '', location.pathname + '#presentes');
    const msgs = {
      aprovado: 'Pagamento aprovado — muito obrigado pelo presente! ♥',
      pendente: 'Pagamento em análise. Assim que for aprovado, o presente aparece na lista.',
      falhou: 'O pagamento não foi concluído. Você pode tentar de novo ou usar o Pix.',
    };
    fecharAbertura(false);
    setTimeout(() => { $('#presentes').scrollIntoView(); toast(msgs[st] || msgs.pendente, 6000); }, 200);
    setTimeout(Presentes.recarregar, 2500);
  })();
})();
