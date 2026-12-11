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
.ql-overlay{position:fixed;inset:0;background:rgba(10,9,7,.85);backdrop-filter:blur(6px);z-index:500;display:none;align-items:center;justify-content:center;padding:14px}
.ql-overlay.open{display:flex}
.ql-box{background:linear-gradient(180deg,#1c1a17,#100f0d);width:100%;max-width:520px;height:min(800px,96vh);height:min(800px,96dvh);display:flex;flex-direction:column;border-radius:14px;position:relative;box-shadow:0 24px 70px rgba(0,0,0,.55);border:1px solid rgba(169,134,58,.25)}
.ql-close{position:absolute;top:12px;right:12px;width:34px;height:34px;border-radius:50%;border:none;background:rgba(255,255,255,.08);color:#f1ece1;cursor:pointer;z-index:5;display:flex;align-items:center;justify-content:center;padding:0}
.ql-close:hover{background:rgba(255,255,255,.16)}
.ql-body{padding:16px 14px 14px;color:#f1ece1;font-family:var(--sans,sans-serif);flex:1 1 auto;min-height:0;overflow-y:auto;display:flex;flex-direction:column}
.ql-ico{display:inline-block;vertical-align:-.16em;flex:none}
.ql-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-right:44px;margin-bottom:6px}
.ql-title{font-size:20px;font-weight:800;color:#fff;letter-spacing:.01em}
.ql-head-b{display:flex;gap:6px}
.ql-icbtn{width:34px;height:34px;border-radius:50%;border:none;background:rgba(255,255,255,.08);color:#f1ece1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}
.ql-icbtn:hover{background:rgba(255,255,255,.16)}
.ql-icbtn:disabled{opacity:.35;cursor:not-allowed}
.ql-sub{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px;font-size:11px;color:#c9c4b8;margin-bottom:8px;text-align:center}
.ql-chip{display:inline-flex;align-items:center;gap:5px;border:1px solid rgba(201,162,74,.4);background:rgba(201,162,74,.08);color:var(--gold,#c9a24a);border-radius:999px;padding:3px 10px;font-weight:700;letter-spacing:.06em;font-size:11px;font-variant-numeric:tabular-nums}
.ql-msg{min-height:20px;text-align:center;font-size:12px;font-weight:700;color:#fff;margin-bottom:6px;opacity:0;transition:opacity .15s}
.ql-msg.on{opacity:1}
.ql-board{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:2px;width:100%;max-width:480px;margin:0 auto 10px;touch-action:manipulation}
.ql-cell{aspect-ratio:1;border:none;border-radius:5px;background:rgba(255,255,255,.04);padding:0;cursor:pointer;font-family:var(--sans,sans-serif);font-weight:800;font-size:clamp(14px,4.4vw,20px);color:#2a2418;display:flex;align-items:center;justify-content:center;box-sizing:border-box}
.ql-cell.vazia:hover{background:rgba(255,255,255,.1)}
.ql-cell.alvo{background:rgba(201,162,74,.18)}
.ql-cell.tile{background:#efe6d0;box-shadow:0 2px 0 #b9ac8a}
.ql-cell.sel{outline:2px solid var(--gold,#c9a24a);outline-offset:1px;background:#f7efd9}
.ql-cell.erro{background:#e6a3a3;box-shadow:0 2px 0 #a85a5a}
.ql-cell.ok{background:#b9dcbf;box-shadow:0 2px 0 #6fa57a}
.ql-cell:disabled{cursor:default}
.ql-bandeja{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;max-width:380px;width:100%;margin:0 auto 10px}
.ql-slot{aspect-ratio:1;border-radius:9px;border:1.5px dashed rgba(255,255,255,.14);background:transparent;padding:0;cursor:pointer}
.ql-slot.cheio{border:none;background:#efe6d0;box-shadow:0 3px 0 #b9ac8a;color:#2a2418;font-family:var(--sans,sans-serif);font-weight:800;font-size:clamp(18px,5.6vw,24px);display:flex;align-items:center;justify-content:center}
.ql-slot.cheio.sel{outline:2px solid var(--gold,#c9a24a);outline-offset:2px;background:#f7efd9;transform:translateY(-2px)}
.ql-ferr{display:flex;justify-content:center;flex-wrap:wrap;gap:6px;margin-bottom:10px}
.ql-btn{background:var(--accent,#7a2e2e);color:#fff;border:none;padding:11px 20px;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;border-radius:999px;cursor:pointer;transition:transform .15s,box-shadow .15s;font-family:var(--sans,sans-serif);display:flex;align-items:center;justify-content:center;gap:8px;margin:0 auto}
.ql-btn:hover{transform:translateY(-1px);box-shadow:0 8px 22px rgba(0,0,0,.4)}
.ql-btn.sec{background:rgba(255,255,255,.06);color:#e8e3d8;border:1px solid rgba(255,255,255,.16)}
.ql-btn.peq{padding:8px 14px;margin:0}
.ql-btn:disabled{opacity:.5;cursor:not-allowed}
.ql-setas{display:flex;justify-content:center;align-items:center;gap:6px;margin-bottom:10px;font-size:10px;color:#a8a396;text-transform:uppercase;letter-spacing:.06em}
.ql-fim{text-align:center;margin-top:2px}
.ql-fim-ico{display:block;margin:0 auto 6px;color:var(--gold,#c9a24a)}
.ql-fim-titulo{font-size:16px;font-weight:700;color:#fff;margin-bottom:4px}
.ql-fim-tempo{font-size:34px;font-weight:800;letter-spacing:.06em;color:var(--gold,#c9a24a);margin-bottom:6px;font-variant-numeric:tabular-nums}
.ql-fim-pal{font-size:12px;color:#c9c4b8;line-height:1.7;max-width:420px;margin:0 auto 8px}
.ql-prox{display:flex;align-items:center;justify-content:center;gap:6px;font-size:12px;color:#c9c4b8;margin:6px 0 12px}
.ql-prox .ql-ico{color:var(--gold,#c9a24a)}
.ql-prox b{color:#fff;font-variant-numeric:tabular-nums}
.ql-acoes{display:flex;flex-direction:column;gap:8px;max-width:300px;margin:0 auto}
.ql-center{text-align:center;color:#c9c4b8;font-size:14px;padding:60px 20px}
.ql-h2{font-size:18px;font-weight:700;color:#fff;margin:0 0 12px;padding-right:44px}
.ql-p{font-size:13px;color:#c9c4b8;line-height:1.65;margin:0 0 12px}
.ql-nums{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:6px 0 18px;text-align:center}
.ql-num b{display:block;font-size:22px;font-weight:800;color:var(--gold,#c9a24a);line-height:1.1;font-variant-numeric:tabular-nums}
.ql-num span{font-size:10px;text-transform:uppercase;letter-spacing:.05em;color:#c9c4b8}
.ql-voltar{margin-top:18px}
`;

let _ql = {
  aberto: false, tela: 'jogo', modo: 'dia', dia: '', letras: null,
  board: [], sel: null, status: 'jogando', erros: [],
  acum: 0, tIni: null, tempoFinal: 0, aviso: '',
  timers: { aviso: null, relogio: null, contagem: null },
};

function qlLimparTimers() {
  const t = _ql.timers;
  if (t.aviso) clearTimeout(t.aviso);
  if (t.relogio) clearInterval(t.relogio);
  if (t.contagem) clearInterval(t.contagem);
  t.aviso = t.relogio = t.contagem = null;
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
  if (_ql.tela === 'ajuda') body.innerHTML = qlAjudaHtml();
  else if (_ql.tela === 'stats') body.innerHTML = qlStatsHtml();
  else {
    body.innerHTML = qlJogoHtml();
    if (_ql.status === 'venceu' && _ql.modo === 'dia') qlIniciarContagem();
  }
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
  for (let i = 0; i < T * T; i++) {
    const d = _ql.board[i];
    if (d === null) {
      const alvo = sel && !fim ? ' alvo' : '';
      h += `<button type="button" class="ql-cell vazia${alvo}" ${fim ? 'disabled' : ''} onclick="qlCelula(${i})" aria-label="Casa vazia"></button>`;
    } else {
      let cls = 'ql-cell tile';
      if (fim) cls += ' ok';
      else if (_ql.erros.includes(i)) cls += ' erro';
      if (sel && sel.tipo === 'tab' && sel.idx === i) cls += ' sel';
      h += `<button type="button" class="${cls}" ${fim ? 'disabled' : ''} onclick="qlCelula(${i})" aria-label="Letra ${_ql.letras[d]}">${_ql.letras[d]}</button>`;
    }
  }
  return `<div class="ql-board" id="qlBoard" style="--n:${T}">${h}</div>`;
}

function qlBandejaHtml() {
  const naBoard = new Set(_ql.board.filter(v => v !== null));
  let h = '';
  for (let d = 0; d < QL_DADOS; d++) {
    if (naBoard.has(d)) {
      h += `<button type="button" class="ql-slot" onclick="qlSlot(${d})" aria-label="Devolver letra"></button>`;
    } else {
      const sel = _ql.sel && _ql.sel.tipo === 'band' && _ql.sel.idx === d ? ' sel' : '';
      h += `<button type="button" class="ql-slot cheio${sel}" onclick="qlSlot(${d})" aria-label="Letra ${_ql.letras[d]}">${_ql.letras[d]}</button>`;
    }
  }
  return `<div class="ql-bandeja" id="qlBandeja">${h}</div>`;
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
      <div class="ql-title">Dados Cruzados</div>
      <div class="ql-head-b">
        <button type="button" class="ql-icbtn" aria-label="Como jogar" onclick="qlIr('ajuda')">${qlIcon('ajuda', 18)}</button>
        <button type="button" class="ql-icbtn" aria-label="Estatísticas" onclick="qlIr('stats')">${qlIcon('grafico', 18)}</button>
      </div>
    </div>
    <div class="ql-sub">
      <span class="ql-chip">${qlIcon('relogio', 13)} <span id="qlTempo">${qlFormatarTempo(venceu ? _ql.tempoFinal : qlTempoMs())}</span></span>
      <span>${dia ? `Desafio do dia · ${qlDataExtenso(_ql.dia)}` : 'Treino (não conta nas estatísticas)'}</span>
    </div>`;
  if (venceu) return cab + qlFimHtml();
  return `${cab}
    <div class="ql-msg" id="qlMsg" role="status" aria-live="polite"></div>
    <div id="qlArea">${qlAreaHtml()}</div>
    <div class="ql-ferr">
      <button type="button" class="ql-btn peq" onclick="qlVerificar()">${qlIcon('check', 14)} Verificar</button>
      <button type="button" class="ql-btn peq sec" onclick="qlLimpar()">${qlIcon('lixeira', 14)} Limpar</button>
      <button type="button" class="ql-btn peq sec" onclick="qlMover(-1,0)" aria-label="Mover tudo para a esquerda">${qlIcon('esq', 14)}</button>
      <button type="button" class="ql-btn peq sec" onclick="qlMover(0,-1)" aria-label="Mover tudo para cima">${qlIcon('cima', 14)}</button>
      <button type="button" class="ql-btn peq sec" onclick="qlMover(0,1)" aria-label="Mover tudo para baixo">${qlIcon('baixo', 14)}</button>
      <button type="button" class="ql-btn peq sec" onclick="qlMover(1,0)" aria-label="Mover tudo para a direita">${qlIcon('dir', 14)}</button>
    </div>`;
}

function qlFimHtml() {
  const dia = _ql.modo === 'dia';
  const analise = qlAnalisar();
  const palavras = analise.palavras.map(p => qlEsc(p.texto)).join(' · ');
  return `
    <div class="ql-board-fim">${qlBoardHtml(true)}</div>
    <div class="ql-fim">
      ${qlIcon('trofeu', 36, 'ql-fim-ico')}
      <div class="ql-fim-titulo">Grade fechada! Você usou todas as letras.</div>
      <div class="ql-fim-tempo">${qlFormatarTempo(_ql.tempoFinal)}</div>
      <div class="ql-fim-pal">${palavras}</div>
      ${dia ? `<div class="ql-prox">${qlIcon('relogio', 14)} Próximo desafio em <b id="qlContagem">${qlFormatarContagem(qlSegundosAteMeiaNoite())}</b></div>` : '<div style="height:8px"></div>'}
      <div class="ql-acoes">
        <button class="ql-btn" id="qlShareBtn" onclick="qlCompartilhar(this)">${qlIcon('camera', 15)} Compartilhar como imagem</button>
        <button class="ql-btn sec" onclick="qlIr('stats')">${qlIcon('grafico', 15)} Estatísticas</button>
        <button class="ql-btn sec" onclick="qlTreino()">${qlIcon('girar', 15)} ${dia ? 'Jogar um treino' : 'Outro treino'}</button>
        ${dia ? '' : `<button class="ql-btn sec" onclick="qlDiaAtual()">Voltar ao desafio do dia</button>`}
      </div>
    </div>`;
}

function qlAjudaHtml() {
  return `
    <h2 class="ql-h2">Como jogar</h2>
    <p class="ql-p">Você tem ${QL_DADOS} letras. Monte uma grade de palavras cruzadas usando <b>todas</b> elas, com todas as palavras conectadas entre si.</p>
    <p class="ql-p">As palavras valem na horizontal e na vertical e precisam ter ${QL_MIN_LETRAS} letras ou mais. Toda sequência de letras que se forma na grade, mesmo sem querer, precisa ser uma palavra de verdade.</p>
    <p class="ql-p">Toque numa letra da bandeja e depois numa casa da grade para colocá-la. Toque numa letra já colocada para movê-la ou para devolvê-la à bandeja. As setas movem a grade inteira.</p>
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
  return _ql.aberto && !!_ql.letras && _ql.tela === 'jogo' && _ql.status === 'jogando';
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
  if (!qlPodeJogar()) return;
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
    qlAposMudanca();
    return;
  }
  if (sel && sel.tipo === 'tab' && sel.idx === i) _ql.sel = null;
  else _ql.sel = { tipo: 'tab', idx: i };
  qlRenderArea();
}

function qlSlot(d) {
  if (!qlPodeJogar()) return;
  const sel = _ql.sel;
  const naBoard = _ql.board.includes(d);
  if (sel && sel.tipo === 'tab') {
    _ql.board[sel.idx] = null;
    _ql.sel = null;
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
}

function qlIr(tela) {
  _ql.tela = tela;
  qlRender();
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
  qlRender();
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
  await qlIniciar('dia');
  let vista = false;
  try { vista = !!localStorage.getItem(QL_AJUDA_KEY); } catch (e) {}
  if (!vista && _ql.letras) {
    try { localStorage.setItem(QL_AJUDA_KEY, '1'); } catch (e) {}
    _ql.tela = 'ajuda';
    qlRender();
  }
}

function qlFechar() {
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

window.abrirQLess = qlAbrir;
