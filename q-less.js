const QL_SHEET_URL = '';
const QL_DICT_URL = 'palavras-pt.txt';
const QL_TAM = 13;
const QL_DADOS = 12;
const QL_MIN_LETRAS = 3;
const QL_DATA_INICIO = '2026-12-08';
const QL_FUSO = 'America/Sao_Paulo';

const QL_STATS_KEY = 'qlStats';
const QL_DIA_KEY = 'qlDiaSalvo';
const QL_AJUDA_KEY = 'qlAjudaVista';

const QL_SHARE_SITE_URL = 'https://adbelembarueri.com.br/mais';
const QL_SHARE_SITE_LABEL = 'adbelembarueri.com.br/mais';

const QL_DESAFIOS = [
  'RISTNHOPURSA','GUSCSIEZEEMR','EREUZOVAORFD','APBOJROAVNUO','OUEANIDDLAEF','NLMSEIAEDSEC',
  'HLANOEETRJIA','XERFACDEALAP','OERIARCBUOIH','URROORTECIEE','IARTOHSTLAAU','SDELSEAZFEER',
  'UILEFALDAISS','AOIITSHVORCO','VESMORAIOGZA','EESAEBFIAENN','OPALOITORIMU','AMNRITTROGHO',
  'TRAENALTIAOI','TCIUOMXABLIJ','CRIENUOETIBZ','GOTANTLESVAO','NIHOOPMGIELE','TLOAMEOADGHR',
  'UDUSPJANEEMO','TOEORLNSVCDA','AENULSPSITEB','OMFBTAESARRJ','OFASRDALEMUA','ECLODOXROOLB',
  'AEAODOPBRERX','SEOAAINLRDFI','AUTOXSNFDENA','ILFOEANASIRG','ALOLCRACIRIN','FAGEISDORAIO',
  'IIRNNSZPVATU','GERJIANNOELL','OPENAAXMRSHD','XECSSUADBEON','DUENIMSTLSIE','ARGEACOIAOTT',
  'CSLCRNSAETEA','SVUCGJEITAST','BOIMEEETSREA','EEDFCVANTBNE','OIMLZDNSLIET','UCEVSSIGPEEU',
  'ARLDXOVITMAO','AAMANPEDALOI','GSIOUORDSRUM','ZLRAEGIPEVIU','TASJRCLNASAE','GCPEESIAEAVE',
  'PANBNADSOESA','ERRDRAATAUVM','JPTUNTRAIEND','OSHECREIIITM','PUSANEOSOETI','EPCSVRIEIEAT',
  'CXEHRRTSISEE','AIETOFUOTJND','FGTENAAANALU','ASISMRPUIIXA','LNZAPRTEUOBD','XEEDATSABPRU',
  'UUTAOPDJAEOD','NTEEORBROMLV','MMGCOIEJOFPE','TLEDRSAAISNC','DSZELECEOPOT','LAOSIARZTEMI',
  'IEROTFDLMRAE','LONSDELESPRE','CVRONOSCTREA','IFUNSORTIIXL','RFRTASMARIOR','AEOTAGMXCAFL',
  'ZELASIMDURSU','EEGOHVUMOARD','SANNFMUZIAUG','NNSEDFDONOGI','OEADPRMCIUMC','RRSSIEHOBAOI',
  'RTOTANEOOMLA','CGSTXEVAOMSI','ECRIRNSICTVI','AAMOISDPSEVZ','RECZNEEILDAS','AJIDCAUMTINE',
  'MAAIRNAENOOF','LBACMTZDOOTE','EOMONMBUAVTC','ISTINOMUUAAJ','AOUGMTASHCDI','FIOEISDGOANT',
  'NZEHRPAEOEME','TCAJORCRSIVE','EEOPSZSNAIGA','USAPSADEAEHR','GCUSSSIEINEL','PRENTTALRERO',
  'RULAPROIMUTV','ZOSTEOOIPVLD','AADIBVICIZUN','NTORCAGAENNE','LIENMTOVIDSE','PEFEMUGALODE',
  'ETAETAMCNEEP','CASCORASIUDL','UJNOSFEECAIT','TSIRNIUPEERE','EPMEOIECSJIE','ANTEPCNMCERE',
  'NOTCMCVHAONA','RTSAPOLXIASM','ILRESEMORLNX','ASMHNEJREACR','BASSEOHTLECA','OGNALDEUZEVF',
  'TOEETMLEZIOS','UDORNEXIIAHA','NTSLRMFROAAA','LITRERRACOTS','INPODIODNHSR','SEGCRILAPOUN',
  'NLALEEDGARTU','OAMUADAOJCDS','ANTRUSPEEDBE','MOOOVTNCUTOU','DDNOGOLSEACS','BOSPONURUORX',
  'ECACNIRPRSIM','AFEUAOSGRDPA','SSAOPMVEARAL','GRLTAEEOSEXP','PEETEOTCRSIB','EPSESISODUPA',
  'RLFENEEAOZRS','SPTOBRSEIRNO','AHIETUDIPOIJ','MONVREOOUTOD','MVUDNOTRONEH','MDETAUOHENLT',
  'RMFRAZEELSUS','TEPAAIDNJAAG','ETAEFEJTAUAR','TREILUNOFGIO','ITOARCIPAUNN','MEETETMEOCNI',
  'ESEZUACPSEDA','NREOOEEHADBA','ANOLSAUDETCI','PSRASTSEXCAI','IERNEUIOCSOX','OIEZBILAMNED',
  'ARGOXOAIOECC','INRADASMERUM','ECLSXPOOINJL','RUGTOZHLOPEA','OJROHTLAAIDD','SCDZLODTEAMU',
  'INMZUSECAOAS','OTFTTERARSAJ','RALIUORJELER','NAAFRAENMSRS','TNROPHOETSDE','SIOTXEELIAAP',
  'EPOOLRXJDAIU','GANUIFRUDOUR','CEXANNTAOOST','GESREMIASAAC','MEEGAUOEJEXD','RENSVSRLOMOO',
  'CEASIASRCUES','RUEHOJOAOETN','ZEEDLASDTODA','RPXEAONROEFE','AOTEEIRINCSR','SNUNTIDFROUO',
  'NEEEAFRESZEN','ICTEESRHTPOS','MERTSUONEOIC','EOROAUCXPEAZ','ASTATSCAOOMT','OISOLOTANUER',
  'ERNAAZSIMAER','ECAONSMBCZTE','ADPUROGASUSO','NIMDZEGOIACR','NTSLEERUDPIR','XIMSICAVSEAM',
  'COERSDAAAESE','RSAMIODAMOOU','EROSFGMITCSE','ROANPOCSADNS','SPAAUHXEDAIS','TLCIMODNIEUR',
  'FADEAATDTOIA','DARURTEOACEO','NASTHNZEDASO','LOETAOAEZEBN','AGITSURIUJHS','FNTLAEOESDAT',
  'IMDEAXLNOOES','IITOSIOIDPAN','CANSOEONRCSG','LVRSTOLEABIJ','OALOIPSIESDX','SDRAAAAFTTEC',
  'MCBEROCENIEE','SEIAJSSTPELA','CLEIMSRMAALS','MBIANSUTCEMS','ARDFNEBEUVRN','SUAMCECRSIRI',
  'FDOAOCAAXAVE','OULMGASRZLAR','EAXRTITACDTA','ELEBIIMMOSEA','RATAIFTROPUE','NENEAAECMRBR',
  'LODMEASNARLT','POROERETAUEN','IRTETPMSIASL','JTOLHEOUSARR','NIEELAOGTJIL','SHGOECAENEPT',
  'SDETSZCAEOCE','RTIJRITMANTE','TESUAHZOCIAR','IUMUETRSORRS','OSEECZCNSEED','IJSIUOFONIST',
  'ACARUSNSEUOM','GEJEOAINCTAL','NAREOEODUSPA','CAAEUMZRITMM','EMAUAACDSEPS','AUMCJIDINEOE',
  'EHAAGNPEOJAN','IJEICNIABXEF','SARNCDISMUNA','TCRSUMFBAEAT','ETNJAEOFBSOX','SXASSADOCITC',
  'LGSHIODAOAAI','AURFOECRIVTA','ATESMUEHARIN','GASOEIHAARAT','MAUIAITSCRJL','RDFCEERSAINU',
  'NHIJITSVOIAN','TEECIEARDMNH','STHTATEIAARO','ESIAOTTUSFDM','TULEJTTIETAN','OUVTNZSIEIOL',
  'SISOTTAADISP','JLSROENICAMP','AROCBCISNRXU','MOAOEOOSTBIT','OANRPIROTTRP','ZBATESICUMUP',
  'MACATTXEONIA','OABAUVNUZLUA','JTSAUSIAOAFA','RAOCLAARIIEX','EVIISALNIGLS','ASJIOETMEILE',
  'HSEORPMSILTU','EAETCLRIFEOC','VOOTJUOSMIIR','LTLANTAEAERJ','LSOEEBZANAEN','TAAZEEMSSNAI',
  'ARUPOLXEASAO','ICRJVEDSRUTE','TEEPAZTTISON','NICOLBDJATSO','OIPJPMEVIRID','PSRIAUCINTBM',
  'IAINISJRCAAP','DRTENEETCAUT','OECRDGELEECO','MACGORIOOXAO','THOASCTNCAOE','SLEEAGREUFCI',
  'AECIDFRATZON','NAENPSIACOUO','JIREEOAOMTLS','TSEARTCRUPSI','VOULISTMAEAS','TASDUEEZOVDP',
  'OCFEIAEZGPAI','SZSOIOTIRACI','EJTUODMCLURD','EASAPAOERSED','ESOURUTVCADS','RILROISPEERA',
  'DLIOXESABTEM','MDNCUOLBZOEA','OAUMUVASAMSR','PRMACIUUDJVO','IECZSUFTAENE','OISOLNUFSAMA',
  'OEUDNDCECAUV','GASELUANRHZA','TASFIRROVSEP','XCAOOETBANUM','TECAHARDNSAA','LANGZXEEISTE',
  'TRONPUAATZUO','JEDNEOEALOAS','DROASSERIEUL','IFEUTLSSCSRI','CALAOPDNIMIA','AROFRNENAIJS',
  'ORMOMCEAAAME','AASMOLOGIXAO','IAAEBSJPASRI','TNEENUBNFOIO','FRARUUASUDSE','XLMVAAAACEET',
  'NSMGNCSEIACI','GATEROEEMLAL','RCIDGIOCXINE','RMANSTNOIESR','FNASXEILLSSA','SITUMXAJADSE',
  'OAVPEJESTEEM','OPIDASZITDPS','ITETSASALLEE','ANSTIOATOOUC','DPTORJFOEEMU','NSGIVRONAEPU',
  'EAEEFMERJOTC','TAAONLPDILTJ','NCAHAIJRDIAM','DTOLEUIASPER','SUSRRVATOUEL','RTALUSIUOAFB',
  'MURSAINCDETA','EOSIOHOUXTIC','SMMPIIJEAOTE','ITLRPNNNASIA','OAUBMMTOVEHN','TARISEASNNOF',
  'MDSRNEGOPXAI','AOTTIAROHAES','EOAHODROSTIO','IIESLASLEROS','ELCRUIACOREX','IORAVEJUNOPR',
  'NSOPPREEITIO','REEITONLLCOI','EJCNELSOEALV','DONAIILFSRVE','EATSOORUTPDA','OSDIMITREOAR',
  'DZEEFEIDUSOO','ERIESPMAESOV','CTVAREANEAAM','RREAOSRRXPTI','LNLASRGTUAME','XSREEHALTULA',
  'UECDSDASAASS','IHATAOENRDLI','ESUMMANOOBOZ','EGREPZARADTA','ORINFSONOENO','ORTTOTLHSSAU',
  'EBMEPCMERESS','OPARERTMEMTA','ETJURBNMMONE','OUCSEOETASIM','NOONATBCMITH','EPANMRTVEAJI',
  'LLCROEEEZICA','IDEDIATZPALS','CLRTEEMFZISE','AISMUUENRMNI','PMAOAERPIORD','DNPAANZICMDO',
  'OSANSIANSOEC','OOTLDATENEAU','EIUATSRARLTE','FEIEVOTRSEPA','EEASSAPITOHN','AEOESCMTRLHR',
  'ECRSDMNUDEBI','RXVOIRROLEEP','SIDAEFVCOBTS','ATEEETPUSVOP','OISDTSIPESUN','GOPZEDOETIEL',
  'IOSUAINTMAED','UASDRNNISECP','EOASAPRNRZCI','MUDCOGEEAIOD'
];

const QL_ICONS = {
  x: ['M6 6 L18 18 M18 6 L6 18'],
  ajuda: [
    ['M21 12 A9 9 0 1 1 3 12 A9 9 0 1 1 21 12 Z', 'a'],
    'M9.5 9.5 A2.5 2.5 0 1 1 12.8 11.9 C12.2 12.3 12 12.8 12 13.6',
    'M12 17.2 V17.3',
  ],
  grafico: ['M5 20 V12 M12 20 V5 M19 20 V9 M3 20 H21'],
  relogio: [
    ['M21 12 A9 9 0 1 1 3 12 A9 9 0 1 1 21 12 Z', 'a'],
    'M12 7 V12 L15.5 14',
  ],
  girar: ['M19.5 12 A7.5 7.5 0 0 0 6.2 7.2 M5.5 3.8 V7.8 H9.5 M4.5 12 A7.5 7.5 0 0 0 17.8 16.8 M18.5 20.2 V16.2 H14.5'],
  camera: [
    ['M4 8 H7.5 L9 5.5 H15 L16.5 8 H20 V19 H4 Z', 'a'],
    'M8.8 13.5 a3.2 3.2 0 1 0 6.4 0 a3.2 3.2 0 1 0 -6.4 0 Z',
  ],
  trofeu: [
    ['M7.5 4 H16.5 V9.5 A4.5 4.5 0 0 1 7.5 9.5 Z', 'a'],
    'M7.5 6 H4.5 V8 A3 3 0 0 0 7.5 11 M16.5 6 H19.5 V8 A3 3 0 0 1 16.5 11 M12 14 V17.5 M9.5 17.5 H14.5 V20.5 H9.5 Z M8 20.5 H16',
  ],
  check: ['M5 12.5 L10 17.5 L19 7'],
  lixeira: ['M5 7 H19 M10 7 V5 H14 V7 M7 7 L8 20 H16 L17 7 M10 11 V16 M14 11 V16'],
  som: ['M4 9 H8 L13 5 V19 L8 15 H4 Z', 'M16 9.5 C17.4 10.8 17.4 13.2 16 14.5', 'M18.6 7 C21.2 9.8 21.2 14.2 18.6 17'],
  mudo: ['M4 9 H8 L13 5 V19 L8 15 H4 Z', 'M17 9.5 L22 14.5 M22 9.5 L17 14.5'],
  dado: [
    ['M5.5 3.5 H18.5 A2 2 0 0 1 20.5 5.5 V18.5 A2 2 0 0 1 18.5 20.5 H5.5 A2 2 0 0 1 3.5 18.5 V5.5 A2 2 0 0 1 5.5 3.5 Z', 'a'],
    'M8.3 8.3 V8.4 M15.7 8.3 V8.4 M12 12 V12.1 M8.3 15.7 V15.8 M15.7 15.7 V15.8',
  ],
  esq: ['M15 5 L8 12 L15 19'],
  dir: ['M9 5 L16 12 L9 19'],
  cima: ['M5 15 L12 8 L19 15'],
  baixo: ['M5 9 L12 16 L19 9'],
};

function qlIcon(nome, size, cls) {
  const def = QL_ICONS[nome];
  if (!def) return '';
  const s = size || 18;
  const paths = def.map(p => {
    const d = typeof p === 'string' ? p : p[0];
    const m = typeof p === 'string' ? '' : p[1];
    if (m === 'a') return `<path d="${d}" fill="currentColor" fill-opacity=".2"/>`;
    return `<path d="${d}"/>`;
  }).join('');
  return `<svg class="ql-ico${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
}

function qlDrawIconCanvas(ctx, nome, cx, cy, size, color) {
  const def = QL_ICONS[nome];
  if (!def) return;
  ctx.save();
  ctx.translate(cx - size / 2, cy - size / 2);
  ctx.scale(size / 24, size / 24);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 1.7;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  def.forEach(p => {
    const d = typeof p === 'string' ? p : p[0];
    const m = typeof p === 'string' ? '' : p[1];
    const path = new Path2D(d);
    if (m === 'a') { ctx.save(); ctx.globalAlpha = 0.2; ctx.fill(path); ctx.restore(); }
    ctx.stroke(path);
  });
  ctx.restore();
}

function qlHoje() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: QL_FUSO }).format(new Date());
}
function qlParseDia(s) {
  const [a, m, d] = s.split('-').map(Number);
  return Date.UTC(a, m - 1, d);
}
function qlDiasEntre(a, b) { return Math.round((qlParseDia(b) - qlParseDia(a)) / 86400000); }
function qlDiaDeslocado(dia, delta) {
  return new Date(qlParseDia(dia) + delta * 86400000).toISOString().slice(0, 10);
}
function qlNormData(v) {
  const s = (v || '').toString().trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  return '';
}
function qlDataExtenso(dia) {
  return new Date(qlParseDia(dia)).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', timeZone: 'UTC' });
}
function qlSegundosAteMeiaNoite() {
  const hms = new Intl.DateTimeFormat('en-GB', { timeZone: QL_FUSO, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).format(new Date());
  const [h, m, s] = hms.split(':').map(Number);
  return 86400 - (h * 3600 + m * 60 + s);
}
function qlFormatarContagem(seg) {
  const p = n => String(n).padStart(2, '0');
  return `${p(Math.floor(seg / 3600))}:${p(Math.floor(seg % 3600 / 60))}:${p(seg % 60)}`;
}
function qlFormatarTempo(ms) {
  const t = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
}
function qlPick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

const qlEsc = window.escHtml || function (s) {
  return s == null ? '' : String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
};

async function qlCarregarDicionario() {
  if (!window._dicionarioPT) {
    window._dicionarioPT = (async () => {
      try {
        const base = typeof BASE !== 'undefined' ? BASE : '';
        const r = await fetch(base + QL_DICT_URL);
        if (!r.ok) throw new Error('http');
        const texto = await r.text();
        const set = new Set(texto.split('\n').filter(Boolean));
        if (set.size < 1000) throw new Error('vazio');
        window._dicionarioSet = set;
        return set;
      } catch (e) {
        console.warn('[Dados Cruzados] não foi possível carregar o dicionário:', e && e.message);
        window._dicionarioPT = null;
        window._dicionarioSet = null;
        return null;
      }
    })();
  }
  return window._dicionarioPT;
}

async function qlDesafioDoDia(dia) {
  if (QL_SHEET_URL && typeof window.fetchSheet === 'function') {
    try {
      const rows = (await window.fetchSheet(QL_SHEET_URL)) || [];
      const achada = rows.find(r => qlNormData(r.data) === dia);
      const letras = achada ? (achada.letras || '').replace(/[^A-Za-z]/g, '').toUpperCase() : '';
      if (letras.length === QL_DADOS) return letras;
    } catch (e) {}
  }
  const n = qlDiasEntre(QL_DATA_INICIO, dia);
  return QL_DESAFIOS[((n % QL_DESAFIOS.length) + QL_DESAFIOS.length) % QL_DESAFIOS.length];
}

function qlStatsVazias() {
  return { jogos: 0, melhor: 0, soma: 0, sequencia: 0, melhorSequencia: 0, ultimaVitoria: '' };
}
function qlLerStats() {
  try {
    const s = JSON.parse(localStorage.getItem(QL_STATS_KEY) || 'null');
    if (s && typeof s.jogos === 'number') return Object.assign(qlStatsVazias(), s);
  } catch (e) {}
  return qlStatsVazias();
}
function qlRegistrarResultado(ms, dia) {
  const s = qlLerStats();
  s.jogos++;
  s.soma += ms;
  if (!s.melhor || ms < s.melhor) s.melhor = ms;
  s.sequencia = s.ultimaVitoria === qlDiaDeslocado(dia, -1) ? s.sequencia + 1 : 1;
  s.ultimaVitoria = dia;
  if (s.sequencia > s.melhorSequencia) s.melhorSequencia = s.sequencia;
  try { localStorage.setItem(QL_STATS_KEY, JSON.stringify(s)); } catch (e) {}
}
function qlSequenciaAtual(s, hoje) {
  return (s.ultimaVitoria === hoje || s.ultimaVitoria === qlDiaDeslocado(hoje, -1)) ? s.sequencia : 0;
}
function qlLerDiaSalvo() {
  try { return JSON.parse(localStorage.getItem(QL_DIA_KEY) || 'null'); } catch (e) { return null; }
}
function qlSalvarDia() {
  if (_ql.modo !== 'dia' || !_ql.letras) return;
  try {
    localStorage.setItem(QL_DIA_KEY, JSON.stringify({
      dia: _ql.dia, letras: _ql.letras.join(''), board: _ql.board,
      acum: qlTempoMs(), status: _ql.status, tempo: _ql.tempoFinal,
    }));
  } catch (e) {}
}

const QL_CSS = `
.ql-overlay{position:fixed;inset:0;background:rgba(8,6,4,.93);z-index:500;display:none;align-items:center;justify-content:center;padding:10px}
.ql-overlay.open{display:flex}
.ql-overlay,.ql-overlay *{touch-action:manipulation}
.ql-box{--ouro:#d9b45f;--marfim:#f4ecd6;--tinta:#2a1f12;--vinho:#7a2e2e;background:radial-gradient(120% 70% at 50% -10%,#3a2c1c 0%,#1a1510 45%,#0d0b08 100%);width:100%;max-width:520px;height:min(820px,calc(100vh - 20px));height:min(820px,calc(100dvh - 20px));display:flex;flex-direction:column;border-radius:18px;position:relative;box-shadow:0 20px 50px rgba(0,0,0,.6);border:1px solid rgba(217,180,95,.3);overflow:hidden}
.ql-close{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;border:none;background:rgba(255,255,255,.08);color:#f1ece1;cursor:pointer;z-index:5;display:flex;align-items:center;justify-content:center;padding:0}
.ql-close:hover{background:rgba(255,255,255,.16)}
.ql-body{padding:12px 14px 10px;color:#f1ece1;font-family:var(--sans,sans-serif);flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;display:flex;flex-direction:column;position:relative}
.ql-body.ql-jogo{overflow:hidden}
.ql-body.ql-jogo>*{flex:none}
.ql-body.ql-jogo>.ql-area{flex:1 1 0}
.ql-ico{display:inline-block;vertical-align:-.16em;flex:none}
.ql-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-right:44px;margin-bottom:4px}
.ql-title{display:flex;align-items:center;gap:8px;font-size:clamp(15px,4.6vw,20px);font-weight:800;color:#fff;letter-spacing:.01em;white-space:nowrap}
.ql-logo{color:var(--ouro)}
.ql-head-b{display:flex;gap:6px}
.ql-icbtn{width:32px;height:32px;border-radius:50%;border:none;background:rgba(255,255,255,.08);color:#f1ece1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}
.ql-icbtn:hover{background:rgba(255,255,255,.16)}
.ql-sub{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px;font-size:11px;color:#c9c4b8;margin-bottom:4px;text-align:center}
.ql-chip{display:inline-flex;align-items:center;gap:5px;border:1px solid rgba(217,180,95,.4);background:rgba(217,180,95,.08);color:var(--ouro);border-radius:999px;padding:2px 10px;font-weight:700;letter-spacing:.06em;font-size:11px;font-variant-numeric:tabular-nums}
.ql-msg{min-height:16px;line-height:16px;text-align:center;font-size:12px;font-weight:700;color:#fff;margin-bottom:4px;opacity:0;transition:opacity .15s;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ql-msg.on{opacity:1}
.ql-area{display:flex;flex-direction:column;min-height:0}
.ql-mesa{flex:1 1 0;min-height:0;width:100%;max-width:480px;margin:0 auto 10px;container-type:size;display:flex;align-items:center;justify-content:center}
.ql-board{--n:13;container-type:size;width:min(100cqw,100cqh);height:min(100cqw,100cqh);box-sizing:border-box;padding:7px;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));grid-template-rows:repeat(var(--n),minmax(0,1fr));gap:2px;border-radius:14px;background:linear-gradient(180deg,#1f1a13,#120f0b);border:1px solid rgba(217,180,95,.22);user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.ql-cell{min-width:0;min-height:0;overflow:hidden;border:none;border-radius:22%;background:rgba(217,180,95,.07);padding:0;cursor:pointer;font-family:var(--sans,sans-serif);font-weight:800;font-size:calc(min(100cqw,100cqh) / var(--n) * .58);line-height:1;color:var(--tinta);display:flex;align-items:center;justify-content:center;box-sizing:border-box}
.ql-cell.vazia:hover{background:rgba(217,180,95,.16)}
.ql-cell.alvo{background:rgba(217,180,95,.14)}
.ql-cell.tile,.ql-slot.cheio,.ql-ghost{background:linear-gradient(145deg,#fdf7e6 0%,#efe4c4 55%,#dccda3 100%);color:var(--tinta);font-family:var(--sans,sans-serif);font-weight:800;box-shadow:inset 0 1px 0 rgba(255,255,255,.9),inset 0 -2px 3px rgba(130,100,40,.22),0 2px 0 #a99560;touch-action:none;cursor:grab;-webkit-touch-callout:none}
.ql-cell.tile.sel{box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 2px 0 #a99560,0 0 0 2px var(--ouro),0 0 10px rgba(217,180,95,.6);z-index:1}
.ql-cell.tile.erro{background:linear-gradient(145deg,#f7cbc7,#dc8f8a);box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 2px 0 #9d4a46}
.ql-cell.tile.ok{background:linear-gradient(145deg,#fbe9a8,#e0b84e);box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 2px 0 #8d6b1c;animation:qlOnda .6s ease both;animation-delay:calc(var(--w) * 70ms);cursor:default;touch-action:manipulation}
.ql-cell.dropalvo{background:rgba(217,180,95,.45);box-shadow:inset 0 0 0 2px var(--ouro)}
.arrastando{opacity:.28}
.ql-feltro{flex:none;width:100%;max-width:400px;max-width:min(400px,60vh);max-width:min(400px,60dvh);margin:0 auto 8px;padding:10px;border-radius:16px;background:radial-gradient(120% 140% at 50% 0%,#5a2323 0%,#3a1616 55%,#240d0d 100%);border:1px solid rgba(217,180,95,.45);box-shadow:inset 0 3px 12px rgba(0,0,0,.6);box-sizing:border-box;position:relative;z-index:2;perspective:600px}
.ql-feltro.dropalvo{box-shadow:inset 0 3px 12px rgba(0,0,0,.6),0 0 0 2px var(--ouro)}
.ql-bandeja{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px;container-type:inline-size;user-select:none;-webkit-user-select:none}
.ql-slot{aspect-ratio:1;min-width:0;min-height:0;overflow:hidden;border-radius:22%;border:none;background:rgba(0,0,0,.28);padding:0;cursor:pointer;line-height:1}
.ql-slot.cheio{display:flex;align-items:center;justify-content:center;font-size:calc(100cqw / 6 * .5)}
.ql-slot.cheio.sel{transform:translateY(-3px);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 2px 0 #a99560,0 0 0 2px var(--ouro),0 0 12px rgba(217,180,95,.6)}
.ql-slot.rolando{animation:qlRolar .7s cubic-bezier(.22,.8,.3,1) var(--delay,0ms) both}
.ql-slot.pousou{animation:qlPouso .28s ease-out}
.ql-ghost{position:fixed;z-index:1000;pointer-events:none;border-radius:22%;display:flex;align-items:center;justify-content:center;font-size:24px;line-height:1;transform:translate(-50%,-50%) rotate(-5deg) scale(1.08);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 12px 20px rgba(0,0,0,.55)}
@keyframes qlRolar{0%{transform:translate(var(--dx,0),-170px) rotate(var(--rot,200deg)) rotateX(300deg) scale(1.3);opacity:0}15%{opacity:1}65%{transform:translate(0,8px) rotate(calc(var(--rot,200deg) * -.08)) rotateX(-12deg) scale(1)}82%{transform:translateY(-9px) rotate(2deg)}100%{transform:none}}
@keyframes qlPouso{0%{transform:translateY(-5px) scale(1.06)}100%{transform:none}}
@keyframes qlOnda{0%{transform:scale(1)}45%{transform:scale(1.15)}100%{transform:scale(1)}}
.ql-ferr{display:flex;justify-content:center;flex-wrap:nowrap;gap:5px;margin-bottom:6px}
.ql-rodape{display:flex;justify-content:center;gap:18px;padding-top:0}
.ql-link{background:none;border:none;color:#a8a396;font-family:var(--sans,sans-serif);font-size:11px;letter-spacing:.04em;cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:4px}
.ql-link:hover{color:var(--ouro)}
.ql-btn{background:var(--vinho);color:#fff;border:1px solid rgba(217,180,95,.35);padding:11px 20px;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;border-radius:999px;cursor:pointer;transition:transform .15s,box-shadow .15s;font-family:var(--sans,sans-serif);display:flex;align-items:center;justify-content:center;gap:8px;margin:0 auto}
.ql-btn:hover{transform:translateY(-1px);box-shadow:0 8px 22px rgba(0,0,0,.4)}
.ql-btn.sec{background:rgba(255,255,255,.06);color:#e8e3d8;border:1px solid rgba(255,255,255,.16)}
.ql-btn.peq{padding:8px 14px;margin:0;white-space:nowrap}
.ql-btn.seta{padding:8px 0;width:30px;flex:none}
.ql-btn:disabled{opacity:.5;cursor:not-allowed}
.ql-fim{text-align:center}
.ql-fim-linha{display:flex;align-items:center;justify-content:center;gap:10px}
.ql-fim-ico{color:var(--ouro)}
.ql-fim-titulo{font-size:14px;font-weight:700;color:#fff}
.ql-fim-tempo{font-size:30px;font-weight:800;line-height:1.1;color:var(--ouro);font-variant-numeric:tabular-nums}
.ql-fim-pal{font-size:11px;color:#c9c4b8;line-height:1.5;max-width:420px;margin:2px auto 4px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.ql-prox{display:flex;align-items:center;justify-content:center;gap:6px;font-size:11px;color:#c9c4b8;margin:0 0 8px}
.ql-prox .ql-ico{color:var(--ouro)}
.ql-prox b{color:#fff;font-variant-numeric:tabular-nums}
.ql-acoes{display:grid;grid-template-columns:1fr 1fr;gap:6px;max-width:340px;margin:0 auto 6px}
.ql-acoes .ql-btn{padding:10px 8px;width:100%;margin:0}
.ql-acoes .cheia{grid-column:1 / -1}
.ql-center{text-align:center;color:#c9c4b8;font-size:14px;padding:60px 20px}
.ql-h2{font-size:19px;font-weight:700;color:#fff;margin:0 0 12px;padding-right:44px}
.ql-h3{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--ouro);margin:18px 0 8px}
.ql-p{font-size:13px;color:#c9c4b8;line-height:1.65;margin:0 0 12px}
.ql-p a{color:var(--ouro)}
.ql-peq{font-size:11px;color:#a8a396;line-height:1.6;margin:0}
.ql-honra{border:1px solid rgba(217,180,95,.4);background:linear-gradient(180deg,rgba(217,180,95,.1),rgba(217,180,95,.03));border-radius:14px;padding:14px 16px;margin:6px 0 4px}
.ql-honra-t{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:700;color:var(--ouro);margin-bottom:8px}
.ql-honra .ql-p b{color:#fff}
.ql-nums{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:6px 0 18px;text-align:center}
.ql-num b{display:block;font-size:22px;font-weight:800;color:var(--ouro);line-height:1.1;font-variant-numeric:tabular-nums}
.ql-num span{font-size:10px;text-transform:uppercase;letter-spacing:.05em;color:#c9c4b8}
.ql-voltar{margin-top:18px}
@media (orientation:landscape) and (max-height:560px){
.ql-box{max-width:860px}
.ql-body.ql-jogo{display:grid;grid-template-columns:minmax(0,1fr) 300px;grid-template-rows:auto auto auto auto auto 1fr;column-gap:14px;align-content:stretch}
.ql-body.ql-jogo>*{grid-column:2;min-width:0}
.ql-body.ql-jogo>.ql-area{display:contents}
.ql-body.ql-jogo .ql-mesa{grid-column:1;grid-row:1 / 7;margin:0;max-width:none}
.ql-body.ql-jogo .ql-feltro{grid-column:2;align-self:start}
.ql-body.ql-jogo .ql-rodape{align-self:end}
}
@media (prefers-reduced-motion:reduce){.ql-slot.rolando,.ql-slot.pousou,.ql-cell.tile.ok{animation:none}}
`;

let _ql = {
  aberto: false, tela: 'jogo', modo: 'dia', dia: '', letras: null,
  board: [], sel: null, status: 'jogando', erros: [],
  acum: 0, tIni: null, tempoFinal: 0, aviso: '',
  rolando: false, jaRolou: false, primeiraVez: false, suprimirClique: false,
  timers: { aviso: null, relogio: null, contagem: null, rolagem: null },
};

function qlLimparTimers() {
  const t = _ql.timers;
  if (t.aviso) clearTimeout(t.aviso);
  if (t.relogio) clearInterval(t.relogio);
  if (t.contagem) clearInterval(t.contagem);
  if (t.rolagem) clearInterval(t.rolagem);
  t.aviso = t.relogio = t.contagem = t.rolagem = null;
  _ql.rolando = false;
}

function qlTempoMs() {
  return _ql.acum + (_ql.tIni ? Date.now() - _ql.tIni : 0);
}

function qlEnsureDom() {
  if (document.getElementById('qlOverlay')) return;
  const style = document.createElement('style');
  style.textContent = QL_CSS;
  document.head.appendChild(style);
  const div = document.createElement('div');
  div.id = 'qlOverlay';
  div.className = 'ql-overlay';
  div.setAttribute('role', 'dialog');
  div.setAttribute('aria-modal', 'true');
  div.setAttribute('aria-label', 'Dados Cruzados');
  div.innerHTML = `<div class="ql-box"><button type="button" class="ql-close" aria-label="Fechar" onclick="qlFechar()">${qlIcon('x', 16)}</button><div class="ql-body" id="qlBody"></div></div>`;
  document.body.appendChild(div);
  div.addEventListener('click', e => { if (e.target === div) qlFechar(); });
  div.addEventListener('pointerdown', qlPointerDown);
}

function qlAnalisar() {
  const T = QL_TAM, b = _ql.board;
  const dic = window._dicionarioSet || null;
  const palavras = [];
  const invalidas = new Set();
  const ocupadas = [];
  for (let i = 0; i < b.length; i++) if (b[i] !== null) ocupadas.push(i);
  const letraEm = i => _ql.letras[b[i]];
  for (let y = 0; y < T; y++) {
    for (let x = 0; x < T; x++) {
      const i = y * T + x;
      if (b[i] === null) continue;
      [[1, 0], [0, 1]].forEach(([dx, dy]) => {
        const px = x - dx, py = y - dy;
        if (px >= 0 && py >= 0 && b[py * T + px] !== null) return;
        let s = '', cx = x, cy = y;
        const cells = [];
        while (cx < T && cy < T && b[cy * T + cx] !== null) {
          s += letraEm(cy * T + cx);
          cells.push(cy * T + cx);
          cx += dx; cy += dy;
        }
        if (s.length < 2) return;
        const ok = s.length >= QL_MIN_LETRAS && !!dic && dic.has(s.toLowerCase());
        palavras.push({ texto: s, ok, cells });
        if (!ok) cells.forEach(c => invalidas.add(c));
      });
    }
  }
  let conectado = true;
  if (ocupadas.length > 1) {
    const vistas = new Set([ocupadas[0]]);
    const pilha = [ocupadas[0]];
    while (pilha.length) {
      const c = pilha.pop();
      const x = c % T, y = Math.floor(c / T);
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= T || ny >= T) return;
        const n = ny * T + nx;
        if (b[n] !== null && !vistas.has(n)) { vistas.add(n); pilha.push(n); }
      });
    }
    conectado = vistas.size === ocupadas.length;
  }
  return { pecas: ocupadas.length, palavras, invalidas, conectado };
}

function qlRender() {
  const body = document.getElementById('qlBody');
  if (!body) return;
  if (_ql.timers.contagem) { clearInterval(_ql.timers.contagem); _ql.timers.contagem = null; }
  qlPararRolagem();
  body.className = 'ql-body' + (_ql.tela === 'jogo' && _ql.letras ? ' ql-jogo' : '');
  if (_ql.tela === 'ajuda') body.innerHTML = qlAjudaHtml();
  else if (_ql.tela === 'stats') body.innerHTML = qlStatsHtml();
  else if (_ql.tela === 'sobre') body.innerHTML = qlSobreHtml();
  else {
    body.innerHTML = qlJogoHtml();
    if (_ql.status === 'venceu' && _ql.modo === 'dia') qlIniciarContagem();
  }
  body.scrollTop = 0;
  qlAjustarRelogio();
}

function qlAjustarRelogio() {
  if (_ql.timers.relogio) { clearInterval(_ql.timers.relogio); _ql.timers.relogio = null; }
  if (_ql.tela !== 'jogo' || _ql.status !== 'jogando' || !_ql.tIni) return;
  _ql.timers.relogio = setInterval(() => {
    const el = document.getElementById('qlTempo');
    if (el) el.textContent = qlFormatarTempo(qlTempoMs());
  }, 500);
}

function qlBoardHtml(fim) {
  const T = QL_TAM;
  const sel = _ql.sel;
  let h = '';
  let k = 0;
  for (let i = 0; i < T * T; i++) {
    const d = _ql.board[i];
    if (d === null) {
      const alvo = sel && !fim ? ' alvo' : '';
      h += `<button type="button" class="ql-cell vazia${alvo}" data-cel="${i}" ${fim ? 'disabled' : ''} onclick="qlCelula(${i})" aria-label="Casa vazia"></button>`;
    } else {
      let cls = 'ql-cell tile';
      if (fim) cls += ' ok';
      else if (_ql.erros.includes(i)) cls += ' erro';
      if (sel && sel.tipo === 'tab' && sel.idx === i) cls += ' sel';
      const arr = fim ? '' : ` data-qdrag data-tipo="tab" data-idx="${i}"`;
      h += `<button type="button" class="${cls}" data-cel="${i}"${arr} style="--w:${k++}" ${fim ? 'disabled' : ''} onclick="qlCelula(${i})" aria-label="Letra ${_ql.letras[d]}">${_ql.letras[d]}</button>`;
    }
  }
  return `<div class="ql-mesa"><div class="ql-board" id="qlBoard" style="--n:${T}">${h}</div></div>`;
}

function qlBandejaHtml() {
  const naBoard = new Set(_ql.board.filter(v => v !== null));
  let h = '';
  for (let d = 0; d < QL_DADOS; d++) {
    if (naBoard.has(d)) {
      h += `<button type="button" class="ql-slot" onclick="qlSlot(${d})" aria-label="Devolver letra"></button>`;
    } else {
      const sel = _ql.sel && _ql.sel.tipo === 'band' && _ql.sel.idx === d ? ' sel' : '';
      h += `<button type="button" class="ql-slot cheio${sel}" data-qdrag data-tipo="band" data-idx="${d}" onclick="qlSlot(${d})" aria-label="Letra ${_ql.letras[d]}">${_ql.letras[d]}</button>`;
    }
  }
  return `<div class="ql-feltro"><div class="ql-bandeja" id="qlBandeja">${h}</div></div>`;
}

function qlAreaHtml() {
  return qlBoardHtml(false) + qlBandejaHtml();
}

function qlRenderArea() {
  const el = document.getElementById('qlArea');
  if (el) el.innerHTML = qlAreaHtml();
  else qlRender();
}

function qlJogoHtml() {
  if (!_ql.letras) {
    return `<div class="ql-center">Não foi possível carregar o dicionário de palavras.<br>Verifique a internet e tente de novo.</div>
      <button class="ql-btn sec" onclick="qlIniciar('${_ql.modo}')">Tentar de novo</button>`;
  }
  const dia = _ql.modo === 'dia';
  const venceu = _ql.status === 'venceu';
  const cab = `
    <div class="ql-head">
      <div class="ql-title">${qlIcon('dado', 22, 'ql-logo')}<span>Dados Cruzados</span></div>
      <div class="ql-head-b">
        <button type="button" class="ql-icbtn" aria-label="Como jogar" onclick="qlIr('ajuda')">${qlIcon('ajuda', 17)}</button>
        <button type="button" class="ql-icbtn" aria-label="Estatísticas" onclick="qlIr('stats')">${qlIcon('grafico', 17)}</button>
      </div>
    </div>
    <div class="ql-sub">
      <span class="ql-chip">${qlIcon('relogio', 13)} <span id="qlTempo">${qlFormatarTempo(venceu ? _ql.tempoFinal : qlTempoMs())}</span></span>
      <span>${dia ? `Desafio do dia · ${qlDataExtenso(_ql.dia)}` : 'Treino (não conta nas estatísticas)'}</span>
    </div>`;
  const rodape = `
    <div class="ql-rodape">
      <button type="button" class="ql-link" id="qlSomBtn" onclick="qlAlternarSom()">${qlSomBtnHtml()}</button>
      <button type="button" class="ql-link" onclick="qlIr('sobre')">${qlIcon('info', 14)} Sobre</button>
    </div>`;
  if (venceu) return `${cab}<div class="ql-area">${qlBoardHtml(true)}</div>${qlFimHtml()}${rodape}`;
  return `${cab}
    <div class="ql-msg" id="qlMsg" role="status" aria-live="polite"></div>
    <div class="ql-area" id="qlArea">${qlAreaHtml()}</div>
    <div class="ql-ferr">
      <button type="button" class="ql-btn peq" onclick="qlVerificar()">Verificar</button>
      <button type="button" class="ql-btn peq sec" onclick="qlLimpar()">Limpar</button>
      <button type="button" class="ql-btn peq sec seta" onclick="qlMover(-1,0)" aria-label="Mover tudo para a esquerda">${qlIcon('esq', 14)}</button>
      <button type="button" class="ql-btn peq sec seta" onclick="qlMover(0,-1)" aria-label="Mover tudo para cima">${qlIcon('cima', 14)}</button>
      <button type="button" class="ql-btn peq sec seta" onclick="qlMover(0,1)" aria-label="Mover tudo para baixo">${qlIcon('baixo', 14)}</button>
      <button type="button" class="ql-btn peq sec seta" onclick="qlMover(1,0)" aria-label="Mover tudo para a direita">${qlIcon('dir', 14)}</button>
    </div>${rodape}`;
}

function qlFimHtml() {
  const dia = _ql.modo === 'dia';
  const analise = qlAnalisar();
  const palavras = analise.palavras.map(p => qlEsc(p.texto)).join(' · ');
  return `<div class="ql-fim">
      <div class="ql-fim-linha">
        ${qlIcon('trofeu', 28, 'ql-fim-ico')}
        <span class="ql-fim-tempo">${qlFormatarTempo(_ql.tempoFinal)}</span>
        <span class="ql-fim-titulo">Grade fechada!</span>
      </div>
      <div class="ql-fim-pal">${palavras}</div>
      ${dia ? `<div class="ql-prox">${qlIcon('relogio', 13)} Próximo desafio em <b id="qlContagem">${qlFormatarContagem(qlSegundosAteMeiaNoite())}</b></div>` : ''}
      <div class="ql-acoes">
        <button class="ql-btn cheia" id="qlShareBtn" onclick="qlCompartilhar(this)">${qlIcon('camera', 15)} Compartilhar como imagem</button>
        <button class="ql-btn sec" onclick="qlIr('stats')">${qlIcon('grafico', 14)} Estatísticas</button>
        <button class="ql-btn sec" onclick="qlTreino()">${qlIcon('girar', 14)} ${dia ? 'Treino' : 'Outro treino'}</button>
        ${dia ? '' : `<button class="ql-btn sec cheia" onclick="qlDiaAtual()">Voltar ao desafio do dia</button>`}
      </div>
    </div>`;
}

function qlAjudaHtml() {
  return `
    <h2 class="ql-h2">Como jogar</h2>
    <p class="ql-p">Você tem ${QL_DADOS} dados de letras. Monte uma grade de palavras cruzadas usando <b>todos</b> eles, com todas as palavras conectadas entre si.</p>
    <p class="ql-p">As palavras valem na horizontal e na vertical e precisam ter ${QL_MIN_LETRAS} letras ou mais. Toda sequência de letras que se forma na grade, mesmo sem querer, precisa ser uma palavra de verdade.</p>
    <p class="ql-p"><b>Arraste</b> um dado da bandeja até a grade. Arraste um dado já colocado para mudá-lo de lugar, trocá-lo com outro ou devolvê-lo à bandeja. Se preferir, toque no dado e depois na casa. As setas movem a grade inteira.</p>
    <p class="ql-p">Acentos não importam. Plurais e verbos conjugados valem, mas nomes próprios não. Quando a grade estiver completa e correta, o jogo termina sozinho e o tempo é registrado. Há um desafio novo por dia, à meia-noite (horário de Brasília).</p>
    <button class="ql-btn ql-voltar" onclick="qlIr('jogo')">Jogar</button>
  `;
}

function qlStatsHtml() {
  const s = qlLerStats();
  const hoje = qlHoje();
  const media = s.jogos ? qlFormatarTempo(s.soma / s.jogos) : '-';
  return `
    <h2 class="ql-h2">Estatísticas</h2>
    <div class="ql-nums">
      <div class="ql-num"><b>${s.jogos}</b><span>Resolvidos</span></div>
      <div class="ql-num"><b>${s.melhor ? qlFormatarTempo(s.melhor) : '-'}</b><span>Melhor</span></div>
      <div class="ql-num"><b>${media}</b><span>Média</span></div>
      <div class="ql-num"><b>${qlSequenciaAtual(s, hoje)}</b><span>Sequência</span></div>
    </div>
    <p class="ql-p">Melhor sequência de dias: ${s.melhorSequencia}</p>
    <button class="ql-btn ql-voltar" onclick="qlIr('jogo')">Voltar</button>
  `;
}

function qlAviso(msg, ms) {
  _ql.aviso = msg;
  const el = document.getElementById('qlMsg');
  if (el) { el.textContent = msg; el.classList.add('on'); }
  if (_ql.timers.aviso) clearTimeout(_ql.timers.aviso);
  _ql.timers.aviso = setTimeout(() => {
    _ql.timers.aviso = null;
    const e = document.getElementById('qlMsg');
    if (e) { e.textContent = ''; e.classList.remove('on'); }
  }, ms || 2600);
}

function qlPodeJogar() {
  return _ql.aberto && !!_ql.letras && _ql.tela === 'jogo' && _ql.status === 'jogando' && !_ql.rolando;
}

function qlAposMudanca() {
  _ql.erros = [];
  qlSalvarDia();
  qlRenderArea();
  qlChecarVitoria();
}

function qlIniciarRelogio() {
  if (!_ql.tIni) { _ql.tIni = Date.now(); qlAjustarRelogio(); }
}

function qlCelula(i) {
  if (_ql.suprimirClique || !qlPodeJogar()) return;
  const b = _ql.board;
  const sel = _ql.sel;
  if (b[i] === null) {
    if (!sel) return;
    if (sel.tipo === 'band') {
      b[i] = sel.idx;
      qlIniciarRelogio();
    } else {
      b[i] = b[sel.idx];
      b[sel.idx] = null;
    }
    _ql.sel = null;
    qlSomColocar();
    qlAposMudanca();
    return;
  }
  if (sel && sel.tipo === 'tab' && sel.idx === i) _ql.sel = null;
  else _ql.sel = { tipo: 'tab', idx: i };
  qlRenderArea();
}

function qlSlot(d) {
  if (_ql.suprimirClique || !qlPodeJogar()) return;
  const sel = _ql.sel;
  const naBoard = _ql.board.includes(d);
  if (sel && sel.tipo === 'tab') {
    _ql.board[sel.idx] = null;
    _ql.sel = null;
    qlSomColocar();
    qlAposMudanca();
    return;
  }
  if (naBoard) return;
  if (sel && sel.tipo === 'band' && sel.idx === d) _ql.sel = null;
  else _ql.sel = { tipo: 'band', idx: d };
  qlRenderArea();
}

function qlLimpar() {
  if (!qlPodeJogar()) return;
  _ql.board = new Array(QL_TAM * QL_TAM).fill(null);
  _ql.sel = null;
  qlAposMudanca();
}

function qlMover(dx, dy) {
  if (!qlPodeJogar()) return;
  const T = QL_TAM;
  const nova = new Array(T * T).fill(null);
  for (let i = 0; i < T * T; i++) {
    if (_ql.board[i] === null) continue;
    const x = (i % T) + dx, y = Math.floor(i / T) + dy;
    if (x < 0 || y < 0 || x >= T || y >= T) { qlAviso('A grade já está na borda'); return; }
    nova[y * T + x] = _ql.board[i];
  }
  _ql.board = nova;
  _ql.sel = null;
  qlAposMudanca();
}

function qlVerificar() {
  if (!qlPodeJogar()) return;
  const a = qlAnalisar();
  if (a.pecas === 0) { qlAviso('Coloque letras na grade primeiro'); return; }
  const ruins = a.palavras.filter(p => !p.ok);
  _ql.erros = [...a.invalidas];
  qlRenderArea();
  if (ruins.length) {
    const nomes = [...new Set(ruins.map(p => p.texto))].slice(0, 3).map(t => `"${t}"`).join(', ');
    qlAviso(ruins.length === 1 ? `${nomes} não é uma palavra válida` : `Palavras inválidas: ${nomes}`, 3600);
    return;
  }
  if (!a.conectado) { qlAviso('Todas as palavras precisam estar conectadas', 3200); return; }
  if (a.pecas < QL_DADOS) { qlAviso(`Tudo certo até aqui. Faltam ${QL_DADOS - a.pecas} letras`, 3200); return; }
  qlChecarVitoria();
}

function qlChecarVitoria() {
  if (_ql.status !== 'jogando') return;
  const a = qlAnalisar();
  if (a.pecas !== QL_DADOS || !a.conectado || !a.palavras.length || !a.palavras.every(p => p.ok)) return;
  _ql.tempoFinal = qlTempoMs();
  _ql.acum = _ql.tempoFinal;
  _ql.tIni = null;
  _ql.status = 'venceu';
  _ql.sel = null;
  if (_ql.modo === 'dia') qlRegistrarResultado(_ql.tempoFinal, _ql.dia);
  qlSalvarDia();
  qlRender();
  qlSomVitoria();
}

function qlIr(tela) {
  _ql.tela = tela;
  qlRender();
  if (tela === 'jogo') qlTentarRolar();
}

function qlIniciarContagem() {
  if (_ql.timers.contagem) clearInterval(_ql.timers.contagem);
  _ql.timers.contagem = setInterval(() => {
    const seg = qlSegundosAteMeiaNoite();
    const el = document.getElementById('qlContagem');
    if (el) el.textContent = qlFormatarContagem(seg);
    if (seg <= 1 && _ql.aberto && _ql.modo === 'dia') {
      clearInterval(_ql.timers.contagem);
      _ql.timers.contagem = null;
      setTimeout(() => { if (_ql.aberto) qlIniciar('dia'); }, 1500);
    }
  }, 1000);
}

async function qlIniciar(modo) {
  qlLimparTimers();
  const dic = await qlCarregarDicionario();
  _ql.tela = 'jogo';
  _ql.modo = modo;
  _ql.dia = qlHoje();
  _ql.board = new Array(QL_TAM * QL_TAM).fill(null);
  _ql.sel = null;
  _ql.erros = [];
  _ql.status = 'jogando';
  _ql.acum = 0;
  _ql.tIni = null;
  _ql.tempoFinal = 0;
  _ql.jaRolou = false;
  _ql.rolando = false;
  if (!dic) { _ql.letras = null; qlRender(); return; }

  const doDia = await qlDesafioDoDia(_ql.dia);
  let letras = doDia;
  if (modo === 'treino') {
    const outras = QL_DESAFIOS.filter(l => l !== doDia);
    letras = qlPick(outras);
  }
  _ql.letras = letras.split('');
  if (modo === 'dia') {
    const salvo = qlLerDiaSalvo();
    if (salvo && salvo.dia === _ql.dia && salvo.letras === letras && Array.isArray(salvo.board) && salvo.board.length === QL_TAM * QL_TAM) {
      _ql.board = salvo.board;
      _ql.acum = salvo.acum || 0;
      _ql.status = salvo.status === 'venceu' ? 'venceu' : 'jogando';
      _ql.tempoFinal = salvo.tempo || 0;
      if (_ql.status === 'jogando' && _ql.board.some(v => v !== null)) _ql.tIni = Date.now();
    }
  }
  if (_ql.primeiraVez) {
    _ql.primeiraVez = false;
    _ql.tela = 'ajuda';
    try { localStorage.setItem(QL_AJUDA_KEY, '1'); } catch (e) {}
    qlRender();
    return;
  }
  qlRender();
  qlTentarRolar();
}
function qlTreino() { qlIniciar('treino'); }
function qlDiaAtual() { qlIniciar('dia'); }

function qlRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function qlNumeroDoDia() {
  return Math.max(1, qlDiasEntre(QL_DATA_INICIO, _ql.dia) + 1);
}

function qlBuildShareCanvas() {
  const W = 1080, H = 1920;
  const T = QL_TAM;
  const dia = _ql.modo === 'dia';
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  const gold = '#c9a24a', white = '#f5f1e6', muted = '#b9b2a2';

  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#221f1b');
  grad.addColorStop(1, '#0c0b09');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(201,162,74,0.35)';
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, W - 40, H - 40);
  ctx.strokeRect(34, 34, W - 68, H - 68);

  ctx.textAlign = 'center';
  ctx.fillStyle = gold;
  ctx.font = '600 26px Montserrat, sans-serif';
  ctx.fillText(dia ? `DESAFIO DO DIA · ${qlDataExtenso(_ql.dia).toUpperCase()}` : 'TREINO', W / 2, 96);
  ctx.fillStyle = white;
  ctx.font = '700 84px Montserrat, sans-serif';
  ctx.fillText('DADOS CRUZADOS', W / 2, 200);
  if (dia) {
    ctx.fillStyle = muted;
    ctx.font = '400 28px Montserrat, sans-serif';
    ctx.fillText(`#${qlNumeroDoDia()}`, W / 2, 250);
  }

  qlDrawIconCanvas(ctx, 'trofeu', W / 2, 420, 120, gold);
  ctx.fillStyle = gold;
  ctx.font = '700 130px Montserrat, sans-serif';
  ctx.fillText(qlFormatarTempo(_ql.tempoFinal), W / 2, 620);
  ctx.fillStyle = muted;
  ctx.font = '400 30px Montserrat, sans-serif';
  ctx.fillText('fechei a grade com todas as letras', W / 2, 672);

  let minX = T, maxX = -1, minY = T, maxY = -1;
  _ql.board.forEach((d, i) => {
    if (d === null) return;
    const x = i % T, y = Math.floor(i / T);
    minX = Math.min(minX, x); maxX = Math.max(maxX, x);
    minY = Math.min(minY, y); maxY = Math.max(maxY, y);
  });
  const cols = maxX - minX + 1, rows = maxY - minY + 1;
  const gap = 10;
  const sq = Math.min(100, Math.floor((880 - gap * (cols - 1)) / cols), Math.floor((860 - gap * (rows - 1)) / rows));
  const gw = cols * sq + (cols - 1) * gap, gh = rows * sq + (rows - 1) * gap;
  const x0 = (W - gw) / 2, y0 = 780 + (860 - gh) / 2;
  _ql.board.forEach((d, i) => {
    if (d === null) return;
    const x = (i % T) - minX, y = Math.floor(i / T) - minY;
    ctx.fillStyle = '#c9a24a';
    qlRoundRect(ctx, x0 + x * (sq + gap), y0 + y * (sq + gap), sq, sq, 14);
    ctx.fill();
  });

  ctx.fillStyle = muted;
  ctx.font = '400 28px Montserrat, sans-serif';
  ctx.fillText('Consegue fechar a grade de hoje?', W / 2, H - 130);
  ctx.fillStyle = gold;
  ctx.font = '600 32px Montserrat, sans-serif';
  ctx.fillText(QL_SHARE_SITE_LABEL, W / 2, H - 70);
  return canvas;
}

function qlShareText() {
  const nome = _ql.modo === 'dia' ? `Dados Cruzados #${qlNumeroDoDia()}` : 'Dados Cruzados (treino)';
  return `${nome} em ${qlFormatarTempo(_ql.tempoFinal)}. Consegue fazer melhor? ${QL_SHARE_SITE_URL}`;
}

async function qlCompartilhar(btnEl) {
  const originalHtml = btnEl ? btnEl.innerHTML : '';
  if (btnEl) { btnEl.disabled = true; btnEl.textContent = 'Gerando imagem…'; }
  try {
    if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) {} }
    const canvas = qlBuildShareCanvas();
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png', 0.95));
    const file = new File([blob], 'dados-cruzados-resultado.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'Dados Cruzados', text: qlShareText() });
    } else {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'dados-cruzados-resultado.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }
  } catch (e) {
    if (!e || e.name !== 'AbortError') console.error('[Dados Cruzados] erro ao compartilhar imagem:', e);
  } finally {
    if (btnEl) { btnEl.disabled = false; btnEl.innerHTML = originalHtml; }
  }
}

async function qlAbrir() {
  qlEnsureDom();
  _ql.aberto = true;
  document.getElementById('qlOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('qlBody').innerHTML = '<div class="ql-center">Carregando o desafio do dia…</div>';
  if (qlSomAtivo()) qlAudio();
  let vista = false;
  try { vista = !!localStorage.getItem(QL_AJUDA_KEY); } catch (e) {}
  _ql.primeiraVez = !vista;
  await qlIniciar('dia');
}

function qlFechar() {
  qlDragLimpar();
  if (_ql.tIni) { _ql.acum = qlTempoMs(); _ql.tIni = null; }
  qlSalvarDia();
  const ov = document.getElementById('qlOverlay');
  if (ov) ov.classList.remove('open');
  document.body.style.overflow = '';
  _ql.aberto = false;
  qlLimparTimers();
}

document.addEventListener('keydown', e => {
  if (!_ql.aberto) return;
  if (e.key === 'Escape') { qlFechar(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey || !qlPodeJogar()) return;
  if (e.key === 'Backspace' || e.key === 'Delete') {
    if (_ql.sel && _ql.sel.tipo === 'tab') {
      _ql.board[_ql.sel.idx] = null;
      _ql.sel = null;
      qlAposMudanca();
    }
    return;
  }
  if (e.key && e.key.length === 1 && /[a-z]/i.test(e.key)) {
    const l = e.key.toUpperCase();
    const naBoard = new Set(_ql.board.filter(v => v !== null));
    const atual = _ql.sel && _ql.sel.tipo === 'band' ? _ql.sel.idx : -1;
    const livres = _ql.letras.map((c, i) => i).filter(i => _ql.letras[i] === l && !naBoard.has(i));
    if (!livres.length) return;
    const prox = livres.find(i => i > atual) ?? livres[0];
    _ql.sel = { tipo: 'band', idx: prox };
    qlRenderArea();
  }
});

const QL_SOM_KEY = 'qlSom';
const QL_VERSAO = '1.0';

let _qlAudio = null;

function qlSomAtivo() {
  try { return localStorage.getItem(QL_SOM_KEY) !== '0'; } catch (e) { return true; }
}

function qlAudio() {
  try {
    if (!_qlAudio) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      _qlAudio = new C();
    }
    if (_qlAudio.state === 'suspended') _qlAudio.resume();
    return _qlAudio;
  } catch (e) { return null; }
}

function qlClack(vol, freq, dur) {
  if (!qlSomAtivo()) return;
  const ctx = qlAudio();
  if (!ctx) return;
  try {
    const n = Math.floor(ctx.sampleRate * (dur || 0.05));
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = freq;
    f.Q.value = 1.2;
    const g = ctx.createGain();
    g.gain.value = vol;
    src.connect(f);
    f.connect(g);
    g.connect(ctx.destination);
    src.start();
  } catch (e) {}
}

function qlVibrar(padrao) {
  if (!qlSomAtivo() || !navigator.vibrate) return;
  try { navigator.vibrate(padrao); } catch (e) {}
}

function qlSomPouso() {
  qlClack(0.55, 1300 + Math.random() * 1400, 0.05);
  qlVibrar(8);
}

function qlSomColocar() {
  qlClack(0.38, 900 + Math.random() * 200, 0.04);
  qlVibrar(6);
}

function qlSomVitoria() {
  qlVibrar([14, 50, 14, 50, 30]);
  if (!qlSomAtivo()) return;
  const ctx = qlAudio();
  if (!ctx) return;
  try {
    [523.25, 659.25, 783.99, 1046.5].forEach((fr, i) => {
      const t = ctx.currentTime + i * 0.11;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.value = fr;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.22, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.5);
    });
  } catch (e) {}
}

function qlAlternarSom() {
  const novo = !qlSomAtivo();
  try { localStorage.setItem(QL_SOM_KEY, novo ? '1' : '0'); } catch (e) {}
  const b = document.getElementById('qlSomBtn');
  if (b) b.innerHTML = qlSomBtnHtml();
  if (novo) qlClack(0.4, 1200, 0.05);
}

function qlSomBtnHtml() {
  const on = qlSomAtivo();
  return `${qlIcon(on ? 'som' : 'mudo', 14)} Som e vibração: ${on ? 'ligados' : 'desligados'}`;
}

function qlReduzirMovimento() {
  try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
}

function qlPararRolagem() {
  if (_ql.timers.rolagem) { clearInterval(_ql.timers.rolagem); _ql.timers.rolagem = null; }
  _ql.rolando = false;
}

function qlTentarRolar() {
  if (_ql.tela !== 'jogo' || _ql.status !== 'jogando' || !_ql.letras || _ql.jaRolou) return;
  _ql.jaRolou = true;
  if (_ql.board.some(v => v !== null)) return;
  qlRolar();
}

function qlRolar() {
  const slots = [...document.querySelectorAll('#qlBandeja .ql-slot.cheio')];
  if (!slots.length || qlReduzirMovimento()) return;
  const alfabeto = 'AEIOSRDMNTCLPUVGBFHZJX';
  const inicio = Date.now();
  const pousos = slots.map((s, i) => 760 + i * 60 + Math.random() * 80);
  const feito = new Array(slots.length).fill(false);
  _ql.rolando = true;
  slots.forEach((s, i) => {
    s.style.setProperty('--dx', (Math.random() * 70 - 35).toFixed(0) + 'px');
    s.style.setProperty('--rot', ((Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 180)).toFixed(0) + 'deg');
    s.style.setProperty('--delay', (i * 45) + 'ms');
    s.textContent = alfabeto[Math.floor(Math.random() * alfabeto.length)];
    s.classList.add('rolando');
  });
  _ql.timers.rolagem = setInterval(() => {
    const t = Date.now() - inicio;
    let todos = true;
    slots.forEach((s, i) => {
      if (feito[i]) return;
      if (t >= pousos[i]) {
        feito[i] = true;
        s.textContent = _ql.letras[i];
        s.classList.remove('rolando');
        s.classList.add('pousou');
        qlSomPouso();
      } else {
        todos = false;
        s.textContent = alfabeto[Math.floor(Math.random() * alfabeto.length)];
      }
    });
    if (todos) {
      clearInterval(_ql.timers.rolagem);
      _ql.timers.rolagem = null;
      _ql.rolando = false;
    }
  }, 70);
}

let _qlDrag = null;

function qlDestinoValido(d, alvo) {
  if (!alvo) return false;
  if (alvo.tipo === 'bandeja') return d.tipo === 'tab';
  const ocupada = _ql.board[alvo.idx] !== null;
  if (d.tipo === 'tab' && alvo.idx === d.idx) return false;
  if (!ocupada) return true;
  return d.tipo === 'tab';
}

function qlDragAlvo(x, y) {
  const el = document.elementFromPoint(x, y);
  if (!el) return null;
  const cel = el.closest('[data-cel]');
  if (cel) return { tipo: 'cel', idx: +cel.dataset.cel, el: cel };
  const fel = el.closest('.ql-feltro');
  if (fel) return { tipo: 'bandeja', el: fel };
  return null;
}

function qlDragLimpar() {
  window.removeEventListener('pointermove', qlPointerMove);
  window.removeEventListener('pointerup', qlPointerUp);
  window.removeEventListener('pointercancel', qlPointerCancel);
  if (_qlDrag) {
    if (_qlDrag.ghost) _qlDrag.ghost.remove();
    if (_qlDrag.el) _qlDrag.el.classList.remove('arrastando');
  }
  document.querySelectorAll('.dropalvo').forEach(n => n.classList.remove('dropalvo'));
  _qlDrag = null;
}

function qlPointerDown(e) {
  if (!qlPodeJogar() || _qlDrag) return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  const el = e.target.closest('[data-qdrag]');
  if (!el) return;
  _qlDrag = {
    tipo: el.dataset.tipo, idx: +el.dataset.idx, el,
    x0: e.clientX, y0: e.clientY, ativo: false, ghost: null, alvo: null,
    toque: e.pointerType !== 'mouse',
  };
  window.addEventListener('pointermove', qlPointerMove, { passive: false });
  window.addEventListener('pointerup', qlPointerUp);
  window.addEventListener('pointercancel', qlPointerCancel);
}

function qlPointerMove(e) {
  const d = _qlDrag;
  if (!d) return;
  if (!d.ativo) {
    const dx = e.clientX - d.x0, dy = e.clientY - d.y0;
    if (dx * dx + dy * dy < 64) return;
    d.ativo = true;
    _ql.sel = null;
    const r = d.el.getBoundingClientRect();
    const g = document.createElement('div');
    g.className = 'ql-ghost';
    g.textContent = _ql.letras[d.tipo === 'band' ? d.idx : _ql.board[d.idx]];
    g.style.width = g.style.height = Math.round(Math.max(r.width, 38) * 1.15) + 'px';
    document.body.appendChild(g);
    d.ghost = g;
    d.el.classList.add('arrastando');
  }
  e.preventDefault();
  const x = e.clientX;
  const y = e.clientY + (d.toque ? -34 : 0);
  d.ghost.style.left = x + 'px';
  d.ghost.style.top = y + 'px';
  const alvo = qlDragAlvo(x, y);
  const novo = qlDestinoValido(d, alvo) ? alvo.el : null;
  if (d.hl !== novo) {
    if (d.hl) d.hl.classList.remove('dropalvo');
    if (novo) novo.classList.add('dropalvo');
    d.hl = novo;
  }
  d.alvo = alvo;
}

function qlPointerUp() {
  const d = _qlDrag;
  if (!d) return;
  const ativo = d.ativo;
  const origem = { tipo: d.tipo, idx: d.idx };
  const alvo = d.alvo;
  const valido = ativo && qlDestinoValido(d, alvo);
  qlDragLimpar();
  if (!ativo) return;
  _ql.suprimirClique = true;
  setTimeout(() => { _ql.suprimirClique = false; }, 80);
  if (valido) qlSoltar(origem, alvo);
}

function qlPointerCancel() {
  qlDragLimpar();
}

function qlSoltar(origem, alvo) {
  const b = _ql.board;
  if (alvo.tipo === 'bandeja') {
    b[origem.idx] = null;
  } else if (origem.tipo === 'band') {
    b[alvo.idx] = origem.idx;
    qlIniciarRelogio();
  } else {
    const tmp = b[alvo.idx];
    b[alvo.idx] = b[origem.idx];
    b[origem.idx] = tmp;
  }
  _ql.sel = null;
  qlSomColocar();
  qlAposMudanca();
}

function qlSobreHtml() {
  return `
    <h2 class="ql-h2">Sobre o Dados Cruzados</h2>
    <p class="ql-p">Dados Cruzados é um jogo de palavras feito para o nosso site: doze dados de letras, uma grade de palavras cruzadas para fechar e um desafio novo todos os dias.</p>
    <div class="ql-honra">
      <div class="ql-honra-t">${qlIcon('trofeu', 18)} Inspirado no Q-Less</div>
      <p class="ql-p">Este jogo nasceu de uma ideia que não é nossa. O Q-Less foi criado por <b>Tom Sturdevant</b> e lançado em 2018. Rolar doze dados de letras e fechar uma grade de palavras conectadas é uma sacada simples e genial, e foi ela que nos encantou. Fica aqui o nosso agradecimento e o nosso reconhecimento ao criador.</p>
      <p class="ql-p">Se você gostou do Dados Cruzados, conheça o original e prestigie o autor. <a href="https://en.wikipedia.org/wiki/Q-Less_(game)" target="_blank" rel="noopener noreferrer">Saiba mais sobre o Q-Less</a>.</p>
      <p class="ql-peq">Dados Cruzados é um projeto independente, sem vínculo com o criador nem com o Q-Less. As letras, as palavras, o visual e o código são próprios.</p>
    </div>
    <div class="ql-h3">Créditos</div>
    <p class="ql-p">Dicionário de palavras: VERO, o Verificador Ortográfico do LibreOffice em português do Brasil, de Raimundo Santos Moura e equipe (licenças LGPL 3 e MPL), filtrado com as listas an-array-of-portuguese-words e pyspellchecker (licença MIT).</p>
    <p class="ql-peq">Versão ${QL_VERSAO}</p>
    <button class="ql-btn ql-voltar" onclick="qlIr('jogo')">Voltar</button>
  `;
}

window.abrirQLess = qlAbrir;
