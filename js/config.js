/* =====================================================================
   CONFIGURAÇÃO DO SITE — tudo que é "de vocês" fica aqui.
   Os itens marcados com CONFIRMAR ainda dependem de vocês.
   ===================================================================== */
window.CONFIG = {

  // ---------- O casal ----------
  // Pela etiqueta, a noiva vem primeiro (nome1) em tudo: site, monograma e convites.
  casal: {
    nome1: 'Ana Carolina',
    nome2: 'Gabriel',
    iniciais: 'A & G',
    completo1: 'Ana Carolina Alves Facholi',
    completo2: 'Gabriel Endres de Almeida',
  },

  // Pais (aparecem no convite de abertura, na seção da cerimônia e nos convites).
  // Os pais da noiva vêm primeiro / à esquerda, como manda a etiqueta.
  pais: {
    dela: 'Edson Facholi e Ana Paula Pinho Alves Facholi',
    dele: 'Sérgio Pereira de Almeida e Sandra Endres',
  },

  // Data e hora da cerimônia (fuso de Brasília)
  data: '2027-04-17T16:30:00-03:00',
  cidade: 'Presidente Venceslau, SP',

  // Foto de capa (fundo da página inicial). Se o arquivo não existir, usa um fundo neutro.
  capa: 'img/capa.jpg',

  // Endereço público do site (usado no QR code dos convites e na prévia do WhatsApp).
  site: {
    url: 'https://casamentocarolegabriel.com.br',
  },

  // ---------- Nossa história ----------
  historia: {
    foto: 'img/historia.jpg',           // os dois adolescentes, no grupo da paróquia
    paragrafos: [
      'Nos conhecemos no grupo de adolescentes da paróquia, viramos amigos e permanecemos no mesmo grupo.',
      'Entre missas, lanches no sábado e conversas no final de semana, descobrimos que queríamos caminhar juntos — e caminhar na mesma direção.',
      'Agora, com a bênção das nossas famílias e da Igreja, queremos celebrar com vocês o sacramento que vai unir as nossas vidas para sempre.',
    ],
  },

  // Fotos da galeria (arquivos em img/galeria/). Ordem = ordem de exibição; "alt" vira a legenda ao ampliar.
  fotos: [
    { src: 'img/galeria/01.jpg', alt: 'Em Aparecida' },
    { src: 'img/galeria/02.jpg', alt: 'Um dia de sol' },
    { src: 'img/galeria/03.jpg', alt: 'Festa neon' },
    { src: 'img/galeria/04.jpg', alt: 'O pedido' },
    { src: 'img/galeria/05.jpg', alt: 'Noivos!' },
    { src: 'img/galeria/06.jpg', alt: 'As alianças' },
  ],

  // ---------- Cerimônia ----------
  cerimonia: {
    titulo: 'Cerimônia',
    local: 'Capela Sagrado Coração',
    endereco: 'R. Cel. Miguel Brizola de Oliveira, 752 — Residencial Paineiras, Presidente Venceslau - SP',
    descricao: 'Missa com a celebração do Sacramento do Matrimônio.',
    mapa: 'Capela Sagrado Coração, R. Cel. Miguel Brizola de Oliveira, 752, Presidente Venceslau - SP',
    notas: [
      { icone: 'relogio', texto: 'Chegue com 20 minutos de antecedência.' },
      { icone: 'traje',   texto: 'Traje: social completo.' },            // CONFIRMAR
    ],
  },

  // ---------- Festa ----------
  festa: {
    titulo: 'Festa',
    local: 'Salão Colizeus',
    endereco: 'R. Duque de Caxias, 1311 — Chácaras Vila Carmem, Presidente Venceslau - SP',
    horario: 'Logo após',               // CONFIRMAR — troque por '18h30' etc. se quiserem hora fixa
    horarioRotulo: 'a cerimônia',
    descricao: 'Depois da missa, seguimos juntos para o salão: jantar, brindes e muita alegria.',
    mapa: 'Salão Colizeus, R. Duque de Caxias, 1311, Presidente Venceslau - SP',
    notas: [],
  },

  // ---------- Confirmação de presença ----------
  rsvp: {
    prazo: '2027-03-17',        // CONFIRMAR — data-limite para confirmar (um mês antes), ou '' para não mostrar
    whatsapp: '',               // CONFIRMAR — número com DDI/DDD (ex.: '5518999999999'); usado como alternativa ao formulário
  },

  // ---------- Pix (presentes) ----------
  // Chave aleatória (fica pública no site, por isso não é CPF/telefone).
  pix: {
    chave: '044f9175-2e0b-43ae-a031-a361ef6306a5',
    nome: 'Gabriel Endres de Almeida',   // titular da conta (máx. 25 caracteres)
    cidade: 'PRES VENCESLAU',            // máx. 15 caracteres — campo só informativo do padrão Pix
    prefixoTxid: 'CASAMENTO',            // identificador que aparece no extrato (letras e números)
  },

  // ---------- Cartão de crédito (Mercado Pago via Supabase Edge Function) ----------
  cartao: {
    ativo: true,             // false = mostra só o Pix
    parcelas: 12,            // máximo de parcelas oferecido
    repassarTaxa: false,     // false = o convidado paga o valor do presente e a taxa sai do que vocês recebem (escolha do casal, 30/12/2026)
    taxaPercentual: 3.98,    // taxa do MP no crédito à vista, recebendo em 30 dias (painel, 30/12/2026); só entra no preço se repassarTaxa = true
  },

  // ---------- Supabase (registro de presentes e confirmações) ----------
  // Projeto "Casamento" (30/12/2026). Vazio = o site funciona, só não registra nada.
  supabase: {
    url: 'https://wixdgbjshfbqnvvrykkw.supabase.co',
    anonKey: 'sb_publishable_NVO237tE86JMPLqD5HBPRA_ww-HiCmp',   // chave PÚBLICA (publishable); NUNCA a secreta (sb_secret_…)
  },

  // Mostrar o primeiro nome de quem presenteou nos cartões ("Presenteado por Ana")
  mostrarNomes: true,

  // ---------- Músicas (arquivos MP3 em audio/, tocadas nesta ordem) ----------
  volumeMusica: 0.4,    // 0 a 1 — volume do player (as faixas também foram gravadas mais suaves)
  // Gravações livres do Wikimedia Commons. "credito" aparece no rodapé (as licenças CC BY-SA exigem atribuição).
  musicas: [
    { titulo: 'Ave Maria',        compositor: 'J. S. Bach / C. Gounod', arquivo: 'audio/ave-maria-bach-gounod.mp3', credito: 'John Michel, violoncelo (domínio público)' },
    { titulo: 'Panis Angelicus',  compositor: 'C. Franck',        arquivo: 'audio/panis-angelicus.mp3',       credito: 'Coral Ahots-Argiak, Vitoria-Gasteiz (CC0)' },
    { titulo: 'Ave Maria',        compositor: 'F. Schubert',      arquivo: 'audio/ave-maria-schubert.mp3',    credito: 'Beniamino Gigli, gravação de 1948 (domínio público, Internet Archive)' },
    { titulo: 'Ave Verum Corpus', compositor: 'W. A. Mozart',     arquivo: 'audio/ave-verum-corpus.mp3',      credito: 'Coro e orquestra de Senftenberg, 2008 (CC BY-SA 3.0)' },
    { titulo: 'Ave Maria',        compositor: 'A. Bruckner',      arquivo: 'audio/ave-maria-bruckner.mp3',    credito: 'US Navy Band Sea Chanters (domínio público)' },
    { titulo: 'Laudate Dominum',  compositor: 'W. A. Mozart',     arquivo: 'audio/laudate-dominum.mp3',       credito: 'Concerto de dezembro de 2006, coleção Al Goldstein/ibiblio (CC BY-SA 2.0)' },
    { titulo: 'Ave Maria',        compositor: 'R. Parsons',       arquivo: 'audio/ave-maria-parsons.mp3',     credito: 'Coro da St. Paul’s Episcopal Church, Indianápolis (CC0)' },
    { titulo: 'Salve Regina',     compositor: 'Canto gregoriano', arquivo: 'audio/salve-regina.mp3',          credito: 'Les Petits Chanteurs de Passy (CC BY-SA 3.0)' },
  ],

  // ---------- Versículo do rodapé ----------
  versiculo: {
    latim: 'Quod ergo Deus coniunxit, homo non separet.',
    traducao: '“O que Deus uniu, o homem não separe.” — Mt 19, 6',
  },

  // ---------- Lista de presentes ----------
  // A lista (100 produtos, com fotos e preços pesquisados) está em js/presentes.js.
  presentesPorPagina: 12,     // itens por página (12 enche todas as linhas com 1, 2, 3 ou 4 colunas)
};
