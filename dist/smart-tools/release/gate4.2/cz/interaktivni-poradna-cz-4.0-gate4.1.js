/**
 * MyBears — sjednocená grafická verze 2.0.2 (CZ)
 * Vizuální systém vychází z MyBears Product Guide v1.8.
 * Funkční logika původního nástroje zůstává zachována.
 */
/**
 * MyBears – Interaktivní poradna a vylepšení blogu
 * Version: 2.0.6-cz
 * Verified against MyBears /advisor structure: 2026-08-01
 *
 * Hub mount point:
 *   <div id="mybears-interactive-advice" data-mybears-interactive-advice></div>
 *
 * Optional configuration before loading:
 * window.MBIA_CONFIG = {
 *   siteOrigin: null,
 *   advisorIndexUrl: '/advisor',
 *   articlesPerPage: 12,
 *   enableMetadataHydration: true,
 *   metadataConcurrency: 3,
 *   enableShareState: true,
 *   enableArticleEnhancements: true,
 *   enableReadingProgress: true,
 *   enableTableOfContents: true,
 *   enableRelatedArticles: true,
 *   enableReadingPosition: false,
 *   analytics: false,
 *   debug: false
 * };
 *
 * No external dependencies. Cookies are not used.
 * localStorage/sessionStorage are not used unless enableReadingPosition is true.
 */
(function () {
  'use strict';

  const VERSION = '2.0.6-cz-gate4.1';
  if (window.MyBearsInteractiveAdvice?.version === VERSION) return;
  const VERIFIED_AT = '2026-08-01';
  const ROOT_SELECTOR = '[data-mybears-interactive-advice], #mybears-interactive-advice';
  const STYLE_ID = 'mbia-styles-v6';
  const ARTICLE_PATH_RE = /^\/advisor\/[^/?#]+\/?$/i;
  const DEFAULT_CONFIG = {
    siteOrigin: null,
    advisorIndexUrl: '/advisor',
    articlesPerPage: 12,
    enableMetadataHydration: true,
    metadataConcurrency: 3,
    enableShareState: true,
    enableArticleEnhancements: true,
    currentArticleUrl: null,
    enableReadingProgress: true,
    enableTableOfContents: true,
    enableRelatedArticles: true,
    enableReadingPosition: false,
    analytics: true,
    debug: false,
    articleContentSelectors: [
      'main .article-detail',
      'main .advisor-detail',
      'main .article-content',
      'main .content-inner',
      'main .content',
      'main'
    ]
  };
  const CONFIG = Object.assign({}, DEFAULT_CONFIG, window.MBIA_CONFIG || {});

  const TOPICS = [
    {
      id: 'glykemie', label: 'Glykémie a metabolismus', icon: '◒',
      keywords: ['glykem', 'cukr v krvi', 'hba1c', 'prediabet', 'diabet', 'inzulin', 'insulin', 'homa-ir', 'glykemický index', 'glykemická nálož', 'metabolický syndrom', 'triglycerid', 'obvod pasu']
    },
    {
      id: 'cholesterol', label: 'Cholesterol a srdce', icon: '♡',
      keywords: ['cholesterol', 'ldl', 'hdl', 'triglycerid', 'kardiovask', 'srdce', 'krevní tlak', 'omega 3', 'omega-3']
    },
    {
      id: 'traveni', label: 'Trávení a mikroflóra', icon: '◌',
      keywords: ['tráven', 'nadým', 'nafoukl', 'zácp', 'průjem', 'střev', 'mikroflór', 'probiotik', 'prebiotik', 'vláknin', 'jablečný ocet', 'břich']
    },
    {
      id: 'spanek-stres', label: 'Spánek, stres a psychika', icon: '☾',
      keywords: ['spánek', 'spaní', 'nespav', 'kortizol', 'stres', 'relax', 'psychik', 'úzkost', 'nálad', 'meduňk', '5-htp', 'serotonin', 'noční buzení']
    },
    {
      id: 'klouby-kosti', label: 'Klouby, kosti a pohyb', icon: '◇',
      keywords: ['kloub', 'chrupav', 'osteoartr', 'osteopor', 'koleno', 'šlach', 'vaz', 'kost', 'glukosamin', 'chondroitin', 'msm', 'boswell', 'kurkumin', 'pohybový aparát']
    },
    {
      id: 'krasa-pokozka', label: 'Pokožka, vlasy a krása', icon: '✦',
      keywords: ['pokož', 'pleť', 'kůž', 'kožní', 'akné', 'kolagen', 'vlasy', 'nehty', 'beauty', 'hyaluron', 'hydratace pleti', 'spfn', 'spf']
    },
    {
      id: 'vitaminy-mineraly', label: 'Vitamíny a minerály', icon: '＋',
      keywords: ['vitamín', 'vitamin', 'minerál', 'hořčík', 'zinek', 'železo', 'selen', 'biotin', 'b12', 'b6', 'd3', 'k2', 'folát', 'kyselina listová', 'cholin', 'koenzym q10']
    },
    {
      id: 'sport-vykon', label: 'Sport, energie a výkon', icon: '△',
      keywords: ['sport', 'běh', 'běhání', 'trénink', 'výkon', 'regenerac', 'sval', 'pre-workout', 'preworkout', 'kofein', 'energie', 'e-sport', 'gamer', 'soustředění']
    },
    {
      id: 'imunita', label: 'Imunita', icon: '✚',
      keywords: ['imunit', 'obranyschop', 'nachlaz', 'infekc', 'vitamín c', 'vitamin c', 'vitamín d', 'vitamin d']
    },
    {
      id: 'deti-rodina', label: 'Děti a rodina', icon: '●',
      keywords: ['děti', 'dítě', 'děts', 'rodina', 'škol', 'pediatr']
    },
    {
      id: 'zivotni-styl', label: 'Životní styl a prevence', icon: '○',
      keywords: ['pitný režim', 'dehydrat', 'longevity', 'dlouhověk', 'prevence', 'hubnutí', 'hmotnost', 'jídelníček', 'strava', 'kancelář', 'únava', 'režim', 'zdravý životní styl']
    },
    {
      id: 'slozeni-doplnku', label: 'Složení a výběr doplňků', icon: '≡',
      keywords: ['jak vybrat', 'rozdíl mezi', 'složení', 'etiket', 'doplň', 'gummies', 'bez cukru', 'sladid', 'maltitol', 'erytritol', 'protispékav', 'stearan', 'e551', 'vstřebatel', 'forma látky']
    }
  ];

  const INTENTS = [
    { id: 'all', label: 'Všechny články', keywords: [] },
    { id: 'understand', label: 'Chci porozumět hodnotám a pojmům', keywords: ['hodnot', 'co je', 'co znamená', 'rozdíl', 'příznaky', 'diagnost', 'vyšetřen', 'test', 'hba1c', 'ldl', 'hdl', 'homa-ir'] },
    { id: 'problem', label: 'Řeším konkrétní potíž', keywords: ['bolest', 'únava', 'nadým', 'zácpa', 'nespav', 'buzení', 'suchá', 'dehydrat', 'akné', 'zarudnutí', 'chuť na sladké', 'mozková mlha'] },
    { id: 'choose', label: 'Chci lépe vybrat doplněk', keywords: ['jak vybrat', 'složení', 'dávkování', 'forma', 'porovn', 'vs.', 'rozdíl mezi', 'kdy brát', 'jak užívat', 'doplň'] },
    { id: 'routine', label: 'Chci zlepšit každodenní rutinu', keywords: ['tipy', 'rutina', 'prevence', 'jídelníček', 'pohyb', 'pitný režim', 'spánek', 'regenerace', 'jak často', 'co pomáhá'] }
  ];

  const PILLAR_PATTERNS = {
    'glykemie': ['glykemie-cukr-v-krvi', 'metabolicky-syndrom', 'prediabetes'],
    'cholesterol': ['cholesterol', 'jak-snizit-cholesterol'],
    'traveni': ['nadymani-a-nafoukle-bricho', 'traveni', 'probiotika'],
    'spanek-stres': ['spanek', 'kortizol-a-spanek'],
    'klouby-kosti': ['kloubni-vyziva', 'bolest-kloubu', 'osteoartroza'],
    'krasa-pokozka': ['typy-pokozky', 'kolagen-na-pokozku', 'jak-vybrat-beauty'],
    'vitaminy-mineraly': ['vitaminy-a-mineraly', 'vitamin-b12'],
    'sport-vykon': ['sport', 'behani'],
    'imunita': ['imunita'],
    'deti-rodina': ['deti'],
    'zivotni-styl': ['longevity', 'pitny-rezim'],
    'slozeni-doplnku': ['jak-vybrat', 'slozeni']
  };

  const FALLBACK_ARTICLES = [
    {
      title: 'Glykémie a cukr v krvi: normální hodnoty nalačno, po jídle a HbA1c',
      url: '/advisor/glykemie-cukr-v-krvi-hodnoty-nalacno-po-jidle-hba1c',
      description: 'Přehled hodnot glykémie nalačno, po jídle, OGTT a HbA1c včetně vysvětlení domácího a laboratorního měření.'
    },
    {
      title: 'Prediabetes: hodnoty cukru v krvi, příznaky a co lze změnit',
      url: '/advisor/prediabetes-hodnoty-priznaky-co-delat',
      description: 'Co znamená prediabetes, jak se vyšetřuje a které změny životního stylu mají smysl.'
    },
    {
      title: 'Inzulinová rezistence: příznaky, vyšetření, HOMA-IR a léčba',
      url: '/advisor/inzulinova-rezistence-priznaky-homa-ir-lecba',
      description: 'Vysvětlení inzulinové rezistence, HOMA-IR a souvislostí s pohybem, stravou, spánkem a hmotností.'
    },
    {
      title: 'Metabolický syndrom: jak spolu souvisejí obvod pasu, tlak, cukr a triglyceridy',
      url: '/advisor/metabolicky-syndrom-priznaky-kriteria-lecba',
      description: 'Pět kritérií metabolického syndromu, jejich vzájemné souvislosti a praktický plán změn.'
    },
    {
      title: 'Kloubní výživa: které složky fungují a proč je kombinovat',
      url: '/advisor/kloubni-vyziva-ktere-slozky-funguji-a-proc-je-kombinovat',
      description: 'Přehled kolagenu, glukosaminu, chondroitinu, MSM, kyseliny hyaluronové a rostlinných extraktů.'
    },
    {
      title: 'Bolest kloubů: nejčastější příčiny a kdy zpozornět',
      url: '/advisor/bolest-kloubu-priciny-kdy-k-lekari',
      description: 'Nejčastější příčiny bolesti kloubů, varovné signály a praktická péče při mírných obtížích.'
    },
    {
      title: 'Kolagen na pokožku: kdy má smysl a co od něj čekat',
      url: '/advisor/kolagen-na-pokozku-kdy-ma-smysl',
      description: 'Realistický pohled na kolagen, SPF, hydrataci a dlouhodobou beauty rutinu.'
    },
    {
      title: 'Pitný režim: kolik pít a jak poznat dehydrataci',
      url: '/advisor/pitny-rezim-kolik-pit-jak-poznat-dehydrataci',
      description: 'Kolik tekutin potřebujete, co se počítá do pitného režimu a jak poznat první známky dehydratace.'
    },
    {
      title: 'Vitamín B12: příznaky nedostatku, testy a jak doplňovat',
      url: '/advisor/vitamin-b12-priznaky-nedostatku-testy-a-jak-doplnovat',
      description: 'Rizikové skupiny, laboratorní vyšetření, zdroje B12 a praktické možnosti doplňování.'
    },
    {
      title: 'Kortizol a spánek: proč se v noci budíte a ráno jste unavení',
      url: '/advisor/kortizol-a-spanek-proc-se-budite-v-noci',
      description: 'Souvislosti stresu, večerního přebuzení, nočního buzení a ranní únavy.'
    },
    {
      title: 'Gummies bez cukru: maltitol, erytritol a jak to funguje',
      url: '/advisor/vitaminy-bez-cukru-co-znamena-bez-cukru-u-gummies',
      description: 'Jak číst označení bez cukru, jak se liší sladidla a které informace na etiketě sledovat.'
    },
    {
      title: 'Longevity: 5 pilířů, jak žít déle a zdravěji',
      url: '/advisor/longevity-jak-snizit-riziko-civilizacnich-nemoci-a-zit-dele',
      description: 'Pohyb, spánek, strava, prevence a realistická role doplňků v dlouhodobé rutině.'
    }
  ];

  const CSS_TEXT = ".mbia__progress{position:fixed;z-index:9999;left:0;top:0;width:100%;height:4px;background:transparent;pointer-events:none}\n.mbia__progress-bar{height:100%;width:0;background:var(--mb-green,#2dc26b);transition:width .08s linear}\n.mbia-article-tools{max-width:920px;margin:20px auto;font-family:Arial,Helvetica,sans-serif;color:#1f2933;font-weight:400}\n.mbia-article-tools *{box-sizing:border-box}\n.mbia-toc{margin:22px 0;padding:18px;border:1px solid #d9e5dd;border-radius:12px;background:#f7fbf8}\n.mbia-toc__title{margin:0 0 10px;font-size:17px;line-height:1.3;font-weight:700}\n.mbia-toc__list{margin:0;padding-left:20px}\n.mbia-toc__list li{margin:6px 0}\n.mbia-toc__list li.mbia-toc__sub{margin-left:18px;font-size:14px}\n.mbia-toc__list a{color:#176d3d;text-decoration:none;font-weight:400}\n.mbia-toc__list a:hover{text-decoration:underline}\n.mbia-related{margin:30px 0;padding:20px;border:1px solid #d9e5dd;border-radius:12px;background:#fff}\n.mbia-related__title{margin:0 0 6px;font-size:20px;font-weight:700}\n.mbia-related__lead{margin:0 0 14px;color:#59636e;font-size:14px;line-height:1.5}\n.mbia-related__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}\n.mbia-related__item{display:block;padding:13px;border:1px solid #d9e5dd;border-radius:9px;color:#1f2933;text-decoration:none;background:#fff}\n.mbia-related__item:hover{border-color:#2dc26b;background:#f7fbf8}\n.mbia-related__item strong{display:block;margin-bottom:5px;font-size:14px;line-height:1.4;font-weight:700}\n.mbia-related__item span{display:block;color:#59636e;font-size:12px;font-weight:400}\n.mbia-related__item strong {\n  font:700 14px/1.4 Arial,Helvetica,sans-serif !important;\n  font-synthesis:none !important;\n  letter-spacing:0 !important;\n  text-shadow:none !important;\n  -webkit-text-stroke:0 transparent !important;\n}\n\n\n@media (max-width:650px){.mbia-related__grid{grid-template-columns:1fr}.mbia-toc{padding:15px}}\n@media (prefers-reduced-motion:reduce){.mbia__progress-bar{transition:none}}\n@media print{.mbia__progress{display:none}}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) {\n  --mbs-ink: #172820;\n  --mbs-green: #15362b;\n  --mbs-gold: #dbc442;\n  --mbs-gold-soft: #f9f6e8;\n  --mbs-paper: #fff;\n  --mbs-neutral: #f5f6f5;\n  --mbs-white: #fff;\n  --mbs-line: #dce2de;\n  --mbs-muted: #526158;\n  --mbs-cart: #2dbd69;\n  --mbs-cart-hover: #27ae60;\n  --mbs-cart-active: #229e56;\n  --mbs-gold-hover: #e5d05d;\n  --mbs-price: #145633;\n  --mbs-signal: #216747;\n  --mbs-signal-soft: #e8f2ea;\n  --mbs-danger: #9c362d;\n  --mbs-danger-soft: #fceeea;\n  --mbs-radius: 14px;\n  --mbs-control-radius: 8px;\n  --mbs-type: Arial, Helvetica, sans-serif;\n  --mbs-heading-lg: clamp(2.15rem, 4.1vw, 3.4rem);\n  --mbs-heading-md: clamp(1.6rem, 3vw, 2.45rem);\n  --mbs-price-size: clamp(1.18rem, 1.8vw, 1.55rem);\n  --mbs-safe-bottom: max(.45rem, env(safe-area-inset-bottom, 0px));\n}\n\nbody:has(.cookies.CA:not(.hidden):not([hidden]):not(.d-none):not([aria-hidden=\"true\"]), .cookies-modal.show)\n  :where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) {\n  --mbs-dock-position: static;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-icon {\n  width: 1.15em;\n  height: 1.15em;\n  flex: none;\n  display: inline-block;\n  vertical-align: middle;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter) {\n  min-height: 44px;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n  background: var(--mbs-white);\n  color: var(--mbs-ink);\n  padding: .6rem .88rem;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: .5rem;\n  font: 700 .935rem/1.2 var(--mbs-type);\n  text-decoration: none;\n  cursor: pointer;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary {\n  background: var(--mbs-gold);\n  border-color: var(--mbs-gold);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase {\n  background: var(--mbs-cart);\n  border-color: var(--mbs-cart);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter):hover { border-color: var(--mbs-signal); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary:hover:not(:disabled) { background: var(--mbs-gold-hover); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase:hover:not(:disabled) { background: var(--mbs-cart-hover); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase:active:not(:disabled) { background: var(--mbs-cart-active); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary:active:not(:disabled) { background: #d4bb35; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button:not(.mbs-button--primary, .mbs-button--purchase):active:not(:disabled) { background: var(--mbs-neutral); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter):is(:disabled,[aria-disabled=\"true\"]) {\n  color: var(--mbs-muted);\n  background: var(--mbs-neutral);\n  border-color: var(--mbs-line);\n  cursor: default;\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter, .mbs-choice, .mbs-input, .mbs-scroll):focus-visible {\n  outline: 2px solid var(--mbs-signal);\n  outline-offset: 3px;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-tab[aria-selected=\"true\"], .mbs-filter[aria-pressed=\"true\"], .mbs-choice[aria-pressed=\"true\"]) {\n  border-color: var(--mbs-green);\n  background: var(--mbs-signal-soft);\n  color: var(--mbs-green);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-input {\n  width: 100%;\n  min-height: 44px;\n  padding: .65rem .82rem;\n  font: 1rem/1.3 var(--mbs-type);\n  color: var(--mbs-ink);\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-surface, .mbs-product, .mbs-choice) {\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-choice { min-height: 64px; padding: .8rem 1rem; text-align: left; font: inherit; cursor: pointer; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-notice { padding: .84rem 1rem; color: var(--mbs-green); background: var(--mbs-signal-soft); border-radius: var(--mbs-control-radius); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-notice--error { color: var(--mbs-danger); background: var(--mbs-danger-soft); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-empty { padding: 1rem; background: var(--mbs-neutral); border: 1px dashed var(--mbs-line); border-radius: var(--mbs-radius); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-switch { display: inline-flex; gap: .6rem; min-height: 44px; align-items: center; cursor: pointer; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-switch input { accent-color: var(--mbs-signal); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-progress { display: block; width: 100%; height: .75rem; accent-color: var(--mbs-gold); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-price { color: var(--mbs-price); font-size: var(--mbs-price-size); font-weight: 750; font-variant-numeric: tabular-nums; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-mobile-panel {\n  padding: .6rem .7rem;\n  color: var(--mbs-ink);\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-scroll { max-width: 100%; overflow: auto; overscroll-behavior-inline: contain; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table { width: 100%; border-collapse: separate; border-spacing: 0; color: var(--mbs-ink); background: var(--mbs-white); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table :is(th, td) { padding: .65rem .78rem; border-block-end: 1px solid var(--mbs-line); text-align: start; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table thead th { background: var(--mbs-neutral); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-dialog { max-width: min(calc(100% - 2rem), 32rem); padding: 1.4rem; border: 1px solid var(--mbs-line); border-radius: var(--mbs-radius); color: var(--mbs-ink); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-dialog::backdrop { background: #18282073; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading { display: inline-flex; align-items: center; gap: .55rem; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading::before { content: \"\"; width: .9rem; height: .9rem; border: 2px solid var(--mbs-line); border-top-color: var(--mbs-signal); border-radius: 50%; animation: mbs-turn .85s linear infinite; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-chip {\n  display: inline-grid; place-items: center; flex: none; width: 3rem; height: 3rem;\n  border-radius: .65rem; background: var(--mbpg-icon-bg, var(--mbs-neutral));\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon { display: block; width: 2rem; height: 2rem; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-fill { fill: var(--mbpg-icon-fill,#73a785); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-fill2 { fill: var(--mbpg-icon-fill2,#c8ddce); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent { fill: var(--mbpg-icon-accent,var(--mbs-gold)); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.2; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent-fill { fill: var(--mbpg-icon-accent,var(--mbs-gold)); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-paper { fill: white; opacity: .92; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-line { fill: none; stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-line-fill { fill: var(--mbpg-icon-line,#3c704d); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon :is(.mbpg__art-accent-line, .mbpg__art-danger-line, .mbpg__art-paper-line, .mbpg__art-success-line) { fill: none; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent-line { stroke: var(--mbpg-icon-accent,var(--mbs-gold)); stroke-width: 3; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-danger-line { stroke: var(--mbpg-icon-danger,#c94f4f); stroke-width: 5; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-paper-line { stroke: white; stroke-width: 5; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-success-line { stroke: var(--mbs-signal); stroke-width: 4; }\n@keyframes mbs-turn { to { transform: rotate(1turn); } }\n@media (prefers-reduced-motion: reduce) {\n  :where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading::before { animation: none; }\n}\n\n.mbia.mbia--gate4 {\n  container: mbia / inline-size;\n  width: min(100%, 1120px);\n  margin: clamp(1.25rem, 3.6vw, 2.75rem) auto;\n  color: var(--mbs-ink);\n  font: 400 1rem/1.53 var(--mbs-type);\n  text-align: start;\n}\n\n.mbia--gate4,\n.mbia--gate4 * {\n  box-sizing: border-box;\n}\n\n.mbia--gate4 .mbia__shell {\n  overflow: clip;\n}\n\n.mbia--gate4 :is(h2, h3, h4, p) {\n  margin: 0;\n  text-align: start;\n}\n\n.mbia--gate4 :is(h2, h3, h4)::before,\n.mbia--gate4 :is(h2, h3, h4)::after {\n  content: none;\n}\n\n.mbia--gate4 .mbia__hero {\n  padding: clamp(1.25rem, 3.4cqi, 2.75rem) clamp(1.2rem, 4.2cqi, 3rem);\n  border-block-end: 3px solid var(--mbs-gold);\n  background: var(--mbs-green);\n  color: var(--mbs-white);\n}\n\n:is(#mybears-interactive-advice, [data-mybears-interactive-advice]).mbia--gate4 .mbia__title {\n  max-width: 24ch;\n  margin: 0;\n  color: var(--mbs-white) !important;\n  font: 750 clamp(1.8rem, 4.55cqi, 3.25rem)/1.07 var(--mbs-type) !important;\n  letter-spacing: -.038em;\n  text-align: start !important;\n  text-wrap: balance;\n  overflow-wrap: anywhere;\n}\n\n:is(#mybears-interactive-advice, [data-mybears-interactive-advice]).mbia--gate4 .mbia__lead {\n  max-width: 65ch;\n  margin: .75rem 0 0;\n  color: var(--mbs-white) !important;\n  font: 400 clamp(.95rem, 1.65cqi, 1.08rem)/1.53 var(--mbs-type);\n  text-align: start !important;\n}\n\n.mbia--gate4 .mbia__body {\n  min-width: 0;\n  padding: clamp(1rem, 3.4cqi, 2.6rem) clamp(1rem, 4.2cqi, 3rem);\n}\n\n:is(#mybears-interactive-advice, [data-mybears-interactive-advice]).mbia--gate4 .mbia__section-title {\n  margin: 0 0 .65rem;\n  color: var(--mbs-green) !important;\n  font: 750 clamp(1.18rem, 2.55cqi, 1.75rem)/1.12 var(--mbs-type) !important;\n  letter-spacing: -.024em;\n  text-align: start !important;\n  overflow-wrap: anywhere;\n}\n\n.mbia--gate4 .mbia__search-panel {\n  display: grid;\n  grid-template-columns: minmax(0, 1.18fr) minmax(0, .9fr) auto;\n  gap: .75rem;\n  padding: clamp(.85rem, 2.35cqi, 1.42rem);\n  border-radius: var(--mbs-radius);\n  background: var(--mbs-neutral);\n}\n\n.mbia--gate4 .mbia__field {\n  min-width: 0;\n}\n\n.mbia--gate4 .mbia__field:first-child {\n  grid-column: 1 / -1;\n}\n\n.mbia--gate4 .mbia__label {\n  display: block;\n  margin-bottom: .35rem;\n  color: var(--mbs-green);\n  font-weight: 700;\n  font-size: .86rem;\n}\n\n.mbia--gate4 .mbia__query-row {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  gap: .45rem;\n}\n\n.mbia--gate4 .mbia__query-row > * {\n  min-width: 0;\n  min-height: 48px;\n}\n\n.mbia--gate4 .mbia__input,\n.mbia--gate4 .mbia__select {\n  max-width: 100%;\n  font-size: 1rem;\n}\n\n.mbia--gate4 .mbia__select {\n  appearance: auto;\n  padding: .55rem .65rem;\n}\n\n.mbia--gate4 .mbia__topic-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12.5rem), 1fr));\n  gap: .45rem;\n  margin-block: 1rem;\n}\n\n.mbia--gate4 .mbia__topic {\n  display: flex;\n  justify-content: flex-start;\n  gap: .44rem;\n  min-width: 0;\n  min-height: 48px;\n  padding: .34rem .5rem;\n  font-size: .83rem;\n  text-align: start;\n}\n\n.mbia--gate4 .mbia__topic .mbs-theme-chip {\n  width: 1.95rem;\n  height: 1.95rem;\n}\n\n.mbia--gate4 .mbia__topic .mbs-theme-icon {\n  width: 1.47rem;\n  height: 1.47rem;\n}\n\n.mbia--gate4 .mbia__topic-name {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n\n.mbia--gate4 .mbia__topic-count {\n  flex: none;\n  margin-inline-start: auto;\n  color: var(--mbs-muted);\n  font-weight: 650;\n  font-size: .72rem;\n}\n\n.mbia--gate4 .mbia__series {\n  margin-block: clamp(1.2rem, 3cqi, 2rem);\n}\n\n.mbia--gate4 .mbia__series-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));\n  gap: .55rem;\n}\n\n.mbia--gate4 .mbia__series-btn {\n  display: grid;\n  grid-template-columns: 2rem minmax(0, 1fr) .85rem;\n  align-items: center;\n  gap: .55rem;\n  min-width: 0;\n  padding: .5rem;\n}\n\n.mbia--gate4 .mbia__series-btn:hover {\n  border-color: var(--mbs-signal);\n}\n\n.mbia--gate4 .mbia__series-btn .mbs-theme-chip,\n.mbia--gate4 .mbia__series-btn .mbs-theme-icon {\n  width: 2rem;\n  height: 2rem;\n}\n\n.mbia--gate4 .mbia__series-copy {\n  display: grid;\n  gap: .13rem;\n  min-width: 0;\n}\n\n.mbia--gate4 .mbia__series-name {\n  color: var(--mbs-green);\n  font-size: .84rem;\n  line-height: 1.24;\n  font-weight: 750;\n}\n\n.mbia--gate4 .mbia__series-info,\n.mbia--gate4 .mbia__result-count {\n  color: var(--mbs-muted);\n  font-size: .78rem;\n}\n\n.mbia--gate4 .mbia__series-btn > .mbs-icon {\n  width: .86rem;\n  height: .86rem;\n  color: var(--mbs-signal);\n}\n\n.mbia--gate4 [data-role=\"results\"] {\n  scroll-margin-block-start: 1.15rem;\n}\n\n.mbia--gate4 .mbia__toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: .55rem;\n  margin: clamp(1.4rem, 3.7cqi, 2.4rem) 0 .9rem;\n}\n\n.mbia--gate4 .mbia__toolbar .mbia__section-title {\n  margin-bottom: .25rem;\n}\n\n.mbia--gate4 .mbia__result-count {\n  font-size: .86rem;\n}\n\n.mbia--gate4 .mbia__grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: clamp(.7rem, 1.55cqi, 1.1rem);\n}\n\n.mbia--gate4 .mbia__card {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  overflow: clip;\n}\n\n.mbia--gate4 .mbia__card:focus-within {\n  border-color: var(--mbs-signal);\n}\n\n.mbia--gate4 .mbia__image-wrap {\n  position: relative;\n  aspect-ratio: 16 / 9;\n  background: var(--mbs-neutral);\n}\n\n.mbia--gate4 .mbia__image {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.mbia--gate4 .mbia__image[hidden],\n.mbia--gate4 .mbia__image:not([hidden]) + .mbia__image-placeholder {\n  display: none;\n}\n\n.mbia--gate4 .mbia__image-placeholder {\n  display: grid;\n  place-items: center;\n  height: 100%;\n}\n\n.mbia--gate4 .mbia__image-placeholder .mbs-theme-chip {\n  width: 4.4rem;\n  height: 4.4rem;\n}\n\n.mbia--gate4 .mbia__image-placeholder .mbs-theme-icon {\n  width: 3rem;\n  height: 3rem;\n}\n\n.mbia--gate4 .mbia__new {\n  position: absolute;\n  inset: .6rem auto auto .6rem;\n  padding: .25rem .52rem;\n  border-radius: 100px;\n  background: var(--mbs-white);\n  color: var(--mbs-green);\n  font-size: .72rem;\n  font-weight: 700;\n}\n\n.mbia--gate4 .mbia__card-body {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  gap: .6rem;\n  min-width: 0;\n  padding: clamp(.85rem, 1.55cqi, 1rem);\n}\n\n.mbia--gate4 .mbia__card-topics,\n.mbia--gate4 .mbia__card-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: .3rem .55rem;\n}\n\n.mbia--gate4 .mbia__tag {\n  padding: .19rem .44rem;\n  border-radius: 3px;\n  background: var(--mbs-neutral);\n  color: var(--mbs-green);\n  font-weight: 700;\n  font-size: .71rem;\n}\n\n:is(#mybears-interactive-advice, [data-mybears-interactive-advice]).mbia--gate4 .mbia__card-title {\n  color: var(--mbs-green) !important;\n  font: 750 clamp(1.07rem, 1.82cqi, 1.32rem)/1.23 var(--mbs-type) !important;\n  letter-spacing: -.019em;\n  text-align: start !important;\n  overflow-wrap: anywhere;\n}\n\n:is(#mybears-interactive-advice, [data-mybears-interactive-advice]).mbia--gate4 .mbia__card-title a {\n  color: inherit;\n  font: inherit !important;\n  text-decoration: none;\n}\n\n.mbia--gate4 .mbia__card-title a:hover {\n  text-decoration: underline;\n  text-underline-offset: .15em;\n}\n\n.mbia--gate4 .mbia__description {\n  display: -webkit-box;\n  -webkit-line-clamp: 4;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  color: var(--mbs-muted);\n  font: 400 .93rem/1.45 var(--mbs-type);\n}\n\n.mbia--gate4 .mbia__card-meta {\n  margin-top: auto;\n  color: var(--mbs-muted);\n  font-size: .78rem;\n}\n\n.mbia--gate4 .mbia__btn {\n  text-align: center;\n  text-decoration: none;\n}\n\n.mbia--gate4 .mbia__load-more-wrap {\n  display: flex;\n  justify-content: center;\n  margin-top: 1.1rem;\n}\n\n.mbia--gate4 :is(.mbia__empty, .mbia__error) {\n  padding: clamp(.9rem, 2.2cqi, 1.4rem);\n}\n\n.mbia--gate4 :is(.mbia__empty-title, .mbia__error-title) {\n  margin-bottom: .35rem;\n  color: inherit !important;\n  font: 750 1.12rem/1.26 var(--mbs-type) !important;\n  text-align: start !important;\n}\n\n.mbia--gate4 :is(.mbia__empty, .mbia__error) a {\n  color: inherit;\n  text-decoration: underline;\n}\n\n.mbia--gate4 .mbia__skeleton {\n  display: grid;\n  min-height: 8rem;\n  align-items: center;\n  padding: 1rem;\n  border-radius: var(--mbs-radius);\n  background: var(--mbs-neutral);\n  color: var(--mbs-muted);\n}\n\n.mbia--gate4 .mbia__note {\n  margin-block-start: 1.25rem;\n  padding-block-start: .72rem;\n  border-block-start: 1px solid var(--mbs-line);\n  color: var(--mbs-muted);\n  font-size: .82rem;\n}\n\n.mbia--gate4 :is(a, button, input, select):focus-visible {\n  outline: 2px solid var(--mbs-signal);\n  outline-offset: 3px;\n}\n\n@container mbia (max-width: 54rem) {\n  .mbia--gate4 .mbia__grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n\n@container mbia (max-width: 38rem) {\n  .mbia--gate4 .mbia__search-panel {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n\n  .mbia--gate4 .mbia__field:last-child {\n    grid-column: 1 / -1;\n  }\n\n  .mbia--gate4 .mbia__field:last-child .mbia__label {\n    display: none;\n  }\n\n  .mbia--gate4 .mbia__grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n\n  .mbia--gate4 :is(.mbia__topic-row, .mbia__series-grid) {\n    grid-template-columns: none;\n    grid-auto-flow: column;\n    grid-auto-columns: max(10.25rem, 52cqi);\n    gap: .45rem;\n    padding: .22rem .2rem .55rem;\n    overflow-x: auto;\n    scrollbar-width: thin;\n    scroll-snap-type: x proximity;\n    overscroll-behavior-inline: contain;\n  }\n\n  .mbia--gate4 .mbia__topic-row {\n    grid-template-rows: repeat(2, auto);\n  }\n\n  .mbia--gate4 :is(.mbia__topic, .mbia__series-btn) {\n    scroll-snap-align: start;\n  }\n}\n\n@container mbia (max-width: 27rem) {\n  .mbia--gate4 .mbia__query-row {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n\n@media print {\n  .mbia--gate4 :is(.mbia__search-panel, .mbia__topic-row, .mbia__series, .mbia__toolbar, .mbia__load-more-wrap, .mbia__card-actions, .mbia__note) {\n    display: none !important;\n  }\n\n  .mbia--gate4 .mbia__hero {\n    background: white;\n  }\n\n  :is(#mybears-interactive-advice, [data-mybears-interactive-advice]).mbia--gate4 :is(.mbia__title, .mbia__lead) {\n    color: black !important;\n  }\n\n  .mbia--gate4 .mbia__card {\n    break-inside: avoid;\n  }\n}\n";

  const topicIcons = {"glykemie":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#FFF9E8;--mbpg-icon-line:#A66D00;--mbpg-icon-fill:#F3BA2B;--mbpg-icon-fill2:#76AE68;--mbpg-icon-accent:#E68821;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><circle class=\"mbpg__art-fill\" cx=\"31\" cy=\"33\" r=\"23\"/><circle class=\"mbpg__art-paper\" cx=\"31\" cy=\"33\" r=\"17\"/><path class=\"mbpg__art-accent-line\" d=\"M31 16v17l15 9M31 33 16-9M31 33l-15 9M31 33 16-9\"/><path class=\"mbpg__art-fill2\" d=\"M40 9c7-6 14-4 18 2-6 5-12 5-18-2z\"/></svg></span>","cholesterol":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#F2F8F3;--mbpg-icon-line:#46825D;--mbpg-icon-fill:#71A984;--mbpg-icon-fill2:#BEDBC5;--mbpg-icon-accent:#DBC442;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><path class=\"mbpg__art-fill2\" d=\"M32 53C17 49 10 40 9 27c10-1 18 3 23 13 5-10 13-14 23-13-1 13-8 22-23 26z\"/><path class=\"mbpg__art-fill\" d=\"M32 40c-10-8-11-18 0-30 11 12 10 22 0 30z\"/><circle class=\"mbpg__art-accent\" cx=\"32\" cy=\"28\" r=\"4\"/><path class=\"mbpg__art-line\" d=\"M32 39V53M12 29c8 2 14 7 20 14M52 29c-8 2-14 7-20 14\"/></svg></span>","traveni":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#F6F9ED;--mbpg-icon-line:#647D35;--mbpg-icon-fill:#A2BB6B;--mbpg-icon-fill2:#D6E2B3;--mbpg-icon-accent:#2DC26B;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><path class=\"mbpg__art-fill\" d=\"M24 7v14c0 6 3 10 9 10 4 0 7-3 7-7V14c0-5 4-8 9-8h3v25c0 16-10 27-25 27C12 58 5 47 8 35c2-7 7-12 13-14\"/><path class=\"mbpg__art-fill2\" d=\"M16 42c8-3 17-1 23 5-5 6-13 8-21 5z\"/><path class=\"mbpg__art-accent-line\" d=\"M18 46c7 0 13 2 18 6\"/><path class=\"mbpg__art-line\" d=\"M24 7v14c0 6 3 10 9 10 4 0 7-3 7-7\"/></svg></span>","spanek-stres":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#F7F3FD;--mbpg-icon-line:#6548A8;--mbpg-icon-fill:#876CC4;--mbpg-icon-fill2:#D8CCF1;--mbpg-icon-accent:#DBC442;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><path class=\"mbpg__art-fill\" d=\"M42 43c-17 3-29-11-23-27 2-5 6-9 11-11-2 15 10 27 25 23-2 7-7 12-13 15z\"/><ellipse class=\"mbpg__art-fill2\" cx=\"28\" cy=\"49\" rx=\"18\" ry=\"6\"/><path class=\"mbpg__art-accent-fill\" d=\"m49 11 2 5 5 2-5 2-2 5-2-5-5-2 5-2zM43 28l1 3 3 1-3 1-1 3-1-3-3-1 3-1z\"/><path class=\"mbpg__art-line\" d=\"M30 5c-2 15 10 27 25 23\"/></svg></span>","klouby-kosti":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#edf7f6;--mbpg-icon-line:#2c6270;--mbpg-icon-fill:#65a7ad;--mbpg-icon-fill2:#b9dbdf;--mbpg-icon-accent:#36788b;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><path class=\"mbpg__art-fill2\" d=\"M20 12c-6-6-15 3-9 9l7 7 9-9zM44 52c6 6 15-3 9-9l-7-7-9 9z\"/><path class=\"mbpg__art-fill\" d=\"m23 20 21 21-8 8-21-21z\"/><circle class=\"mbpg__art-accent\" cx=\"32\" cy=\"32\" r=\"8\"/><circle class=\"mbpg__art-paper\" cx=\"32\" cy=\"32\" r=\"3\"/><path class=\"mbpg__art-line\" d=\"m23 20 21 21\"/></svg></span>","krasa-pokozka":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#FFF3F7;--mbpg-icon-line:#A94E6F;--mbpg-icon-fill:#D77F9D;--mbpg-icon-fill2:#F2C6D5;--mbpg-icon-accent:#DBC442;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><circle class=\"mbpg__art-fill2\" cx=\"31\" cy=\"33\" r=\"17\"/><path class=\"mbpg__art-fill\" d=\"m28 8 4 11 11 4-11 4-4 11-4-11-11-4 11-4z\"/><path class=\"mbpg__art-accent-fill\" d=\"m48 31 3 8 8 3-8 3-3 8-3-8-8-3 8-3zM16 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"/></svg></span>","vitaminy-mineraly":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#F2F5FB;--mbpg-icon-line:#4165A6;--mbpg-icon-fill:#7C9FD5;--mbpg-icon-fill2:#E39AB2;--mbpg-icon-accent:#FFFFFF;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><path class=\"mbpg__art-fill\" d=\"M14 17c7-7 18-7 25 0l8 8-25 25-8-8c-7-7-7-18 0-25z\"/><path class=\"mbpg__art-fill2\" d=\"m39 17 11 11c7 7 7 18 0 25s-18 7-25 0l-3-3 25-25z\"/><path class=\"mbpg__art-paper\" d=\"m24 28 12 12-5 5-12-12z\"/><path class=\"mbpg__art-line\" d=\"m22 50 25-25\"/></svg></span>","sport-vykon":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#fff4ea;--mbpg-icon-line:#894715;--mbpg-icon-fill:#dd9151;--mbpg-icon-fill2:#f4c299;--mbpg-icon-accent:#b35d27;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><rect class=\"mbpg__art-accent\" x=\"18\" y=\"27\" width=\"28\" height=\"10\" rx=\"5\"/><rect class=\"mbpg__art-fill\" x=\"9\" y=\"18\" width=\"11\" height=\"28\" rx=\"5\"/><rect class=\"mbpg__art-fill2\" x=\"44\" y=\"18\" width=\"11\" height=\"28\" rx=\"5\"/><rect class=\"mbpg__art-fill2\" x=\"4\" y=\"24\" width=\"7\" height=\"16\" rx=\"3\"/><rect class=\"mbpg__art-fill\" x=\"53\" y=\"24\" width=\"7\" height=\"16\" rx=\"3\"/><path class=\"mbpg__art-line\" d=\"M20 32h24\"/></svg></span>","imunita":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#F1F8F3;--mbpg-icon-line:#227C4C;--mbpg-icon-fill:#50A771;--mbpg-icon-fill2:#BDE0C8;--mbpg-icon-accent:#DBC442;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><path class=\"mbpg__art-fill\" d=\"M32 6 53 14v15c0 14-9 23-21 29C20 52 11 43 11 29V14z\"/><path class=\"mbpg__art-fill2\" d=\"M32 12v38c9-5 15-11 15-21V18z\"/><rect class=\"mbpg__art-paper\" x=\"28\" y=\"20\" width=\"8\" height=\"24\" rx=\"3\"/><rect class=\"mbpg__art-paper\" x=\"20\" y=\"28\" width=\"24\" height=\"8\" rx=\"3\"/><path class=\"mbpg__art-accent-fill\" d=\"m48 8 2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"/></svg></span>","deti-rodina":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#F7F3FC;--mbpg-icon-line:#65509F;--mbpg-icon-fill:#9C87CE;--mbpg-icon-fill2:#D3C8EC;--mbpg-icon-accent:#DBC442;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><circle class=\"mbpg__art-fill\" cx=\"25\" cy=\"20\" r=\"10\"/><circle class=\"mbpg__art-fill2\" cx=\"44\" cy=\"24\" r=\"8\"/><path class=\"mbpg__art-line\" d=\"M8 54c1-13 8-21 18-21s17 8 18 21M37 54c.8-10 5-16 12-16 4 0 7 2 9 5\"/><path class=\"mbpg__art-accent-fill\" d=\"M9 44c4-5 9-8 15-9-4 4-6 10-6 18H8z\"/></svg></span>","zivotni-styl":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#FFF9EA;--mbpg-icon-line:#A97300;--mbpg-icon-fill:#F0BE2F;--mbpg-icon-fill2:#FFE49A;--mbpg-icon-accent:#E89327;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><circle class=\"mbpg__art-fill\" cx=\"32\" cy=\"32\" r=\"15\"/><circle class=\"mbpg__art-accent\" cx=\"32\" cy=\"32\" r=\"7\"/><path class=\"mbpg__art-accent-line\" d=\"M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6\"/></svg></span>","slozeni-doplnku":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#F7F3FC;--mbpg-icon-line:#6650A4;--mbpg-icon-fill:#8D78C4;--mbpg-icon-fill2:#B6A7DD;--mbpg-icon-accent:#DBC442;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><path class=\"mbpg__art-fill\" d=\"m32 6 25 13-25 13L7 19z\"/><path class=\"mbpg__art-fill2\" d=\"m7 31 25 13 25-13v10L32 54 7 41z\"/><path class=\"mbpg__art-accent-fill\" d=\"m7 23 25 13 25-13v7L32 43 7 30z\"/><path class=\"mbpg__art-line\" d=\"m7 19 25 13 25-13\"/></svg></span>","all":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#FFF9EC;--mbpg-icon-line:#8A6A13;--mbpg-icon-fill:#EACB68;--mbpg-icon-fill2:#F5E7B4;--mbpg-icon-accent:#DBC442;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><rect class=\"mbpg__art-fill2\" x=\"8\" y=\"13\" width=\"48\" height=\"8\" rx=\"4\"/><rect class=\"mbpg__art-fill\" x=\"8\" y=\"28\" width=\"48\" height=\"8\" rx=\"4\"/><rect class=\"mbpg__art-fill2\" x=\"8\" y=\"43\" width=\"48\" height=\"8\" rx=\"4\"/><circle class=\"mbpg__art-accent\" cx=\"42\" cy=\"17\" r=\"8\"/><circle class=\"mbpg__art-accent\" cx=\"22\" cy=\"32\" r=\"8\"/><circle class=\"mbpg__art-accent\" cx=\"38\" cy=\"47\" r=\"8\"/><circle class=\"mbpg__art-paper\" cx=\"42\" cy=\"17\" r=\"3\"/><circle class=\"mbpg__art-paper\" cx=\"22\" cy=\"32\" r=\"3\"/><circle class=\"mbpg__art-paper\" cx=\"38\" cy=\"47\" r=\"3\"/></svg></span>"};
  const fallbackImages = {};

  function topicIcon(topicId) {
    return topicIcons[topicId] || topicIcons.all;
  }

  const indexCache = new Map();
  const metadataCache = new Map();
  let metadataActive = 0;
  const metadataQueue = [];
  let instanceCounter = 0;

  function log() {
    if (CONFIG.debug && window.console) console.log.apply(console, ['[MBIA]'].concat(Array.prototype.slice.call(arguments)));
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>'"]/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char];
    });
  }

  function normalizeText(value) {
    return String(value == null ? '' : value)
      .replace(/\s+/g, ' ')
      .trim();
  }

  function searchText(value) {
    return normalizeText(value)
      .toLocaleLowerCase('cs-CZ')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function slugify(value) {
    return searchText(value)
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80);
  }

  function absoluteUrl(path) {
    try { return new URL(path, CONFIG.siteOrigin || window.location.origin).href; }
    catch (error) { return path; }
  }

  function relativeUrl(path) {
    try {
      const url = new URL(path, CONFIG.siteOrigin || window.location.origin);
      return url.pathname + url.search + url.hash;
    } catch (error) { return path; }
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CSS_TEXT;
    document.head.appendChild(style);
  }

  function emit(eventName, data) {
    if (!CONFIG.analytics || !window.dataLayer || !Array.isArray(window.dataLayer)) return;
    window.dataLayer.push(Object.assign({ event: eventName, component: 'mybears_interactive_advice' }, data && typeof data.article_count === 'number' ? { article_count: data.article_count } : {}));
  }

  function safeImageUrl(img) {
    if (!img) return '';
    const attrs = ['src', 'data-src', 'data-lazy-src', 'data-original'];
    for (let i = 0; i < attrs.length; i += 1) {
      const value = img.getAttribute(attrs[i]);
      if (value && !/^data:image\/svg/i.test(value)) return absoluteUrl(value);
    }
    const srcset = img.getAttribute('srcset') || img.getAttribute('data-srcset');
    if (srcset) {
      const candidate = srcset.split(',').pop().trim().split(/\s+/)[0];
      if (candidate) return absoluteUrl(candidate);
    }
    return '';
  }

  function findCardContainer(link) {
    let node = link.closest('article, li, .article, .article-item, .item, .list-item, .post, .blog-item');
    if (node) return node;
    node = link.parentElement;
    for (let depth = 0; node && depth < 6; depth += 1, node = node.parentElement) {
      const articleLinks = node.querySelectorAll ? node.querySelectorAll('h2 a[href*="/advisor/"],h3 a[href*="/advisor/"]') : [];
      const textLength = normalizeText(node.textContent).length;
      if (articleLinks.length <= 1 && textLength >= 80 && textLength <= 1800) return node;
    }
    return link.parentElement;
  }

  function findDescription(container, title) {
    if (!container) return '';
    const paragraphs = Array.from(container.querySelectorAll('p'))
      .map(function (p) { return normalizeText(p.textContent); })
      .filter(function (text) {
        return text.length >= 55 && text.length <= 900 &&
          searchText(text).indexOf('pokracovat na cely clanek') === -1 &&
          searchText(text) !== searchText(title);
      })
      .sort(function (a, b) { return b.length - a.length; });
    if (paragraphs.length) return paragraphs[0];
    const raw = normalizeText(container.textContent)
      .replace(normalizeText(title), '')
      .replace(/Pokračovat na celý článek/gi, '')
      .trim();
    return raw.length > 55 ? raw.slice(0, 700) : '';
  }

  function classifyTopics(article) {
    const haystack = searchText([article.title, article.description, article.slug].join(' '));
    const scored = TOPICS.map(function (topic) {
      let score = 0;
      topic.keywords.forEach(function (keyword) {
        const needle = searchText(keyword);
        if (!needle) return;
        if (haystack.indexOf(needle) !== -1) score += needle.length > 10 ? 3 : 2;
        if (searchText(article.title).indexOf(needle) !== -1) score += 2;
      });
      return { id: topic.id, score: score };
    }).filter(function (item) { return item.score > 0; })
      .sort(function (a, b) { return b.score - a.score; });
    if (!scored.length) return ['zivotni-styl'];
    const best = scored[0].score;
    return scored.filter(function (item, index) { return index < 3 && item.score >= Math.max(2, best - 2); })
      .map(function (item) { return item.id; });
  }

  function classifyIntents(article) {
    const haystack = searchText([article.title, article.description, article.slug].join(' '));
    const result = INTENTS.filter(function (intent) {
      if (intent.id === 'all') return false;
      return intent.keywords.some(function (keyword) { return haystack.indexOf(searchText(keyword)) !== -1; });
    }).map(function (intent) { return intent.id; });
    return result.length ? result : ['routine'];
  }

  function enrichArticle(article, index) {
    const url = new URL(article.url, CONFIG.siteOrigin || window.location.origin);
    const result = Object.assign({}, article, {
      url: relativeUrl(url.href),
      absoluteUrl: url.href,
      slug: url.pathname.split('/').filter(Boolean).pop() || slugify(article.title),
      order: Number.isFinite(index) ? index : 9999,
      image: article.image || '',
      publishedAt: article.publishedAt || '',
      readingMinutes: article.readingMinutes || null,
      wordCount: article.wordCount || null
    });
    result.topics = classifyTopics(result);
    result.intents = classifyIntents(result);
    return result;
  }

  function parseAdvisorIndex(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const selectors = [
      'main h2 a[href*="/advisor/"]',
      'main h3 a[href*="/advisor/"]',
      'h2 a[href*="/advisor/"]',
      'h3 a[href*="/advisor/"]'
    ];
    const links = Array.from(doc.querySelectorAll(selectors.join(',')));
    const seen = new Set();
    const articles = [];
    links.forEach(function (link) {
      let url;
      try { url = new URL(link.getAttribute('href'), CONFIG.siteOrigin || window.location.origin); }
      catch (error) { return; }
      if (!ARTICLE_PATH_RE.test(url.pathname)) return;
      if (seen.has(url.pathname)) return;
      const title = normalizeText(link.textContent);
      if (title.length < 8 || /pokračovat|celý článek/i.test(title)) return;
      const container = findCardContainer(link);
      const imageNode = container && container.querySelector('img');
      let image = safeImageUrl(imageNode);
      if (!image && container && container.previousElementSibling) image = safeImageUrl(container.previousElementSibling.querySelector && container.previousElementSibling.querySelector('img'));
      const description = findDescription(container, title);
      seen.add(url.pathname);
      articles.push(enrichArticle({ title: title, url: url.href, description: description, image: image }, articles.length));
    });
    return articles;
  }

  function fetchAdvisorIndex() {
    const url = absoluteUrl(CONFIG.advisorIndexUrl);
    if (indexCache.has(url)) return indexCache.get(url);
    const promise = fetch(url, { credentials: 'same-origin', headers: { Accept: 'text/html' } })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.text();
      })
      .then(function (html) {
        const articles = parseAdvisorIndex(html);
        if (articles.length < 3) throw new Error('Na stránce blogu nebyl nalezen dostatečný počet článků.');
        return articles;
      })
      .catch(function (error) {
        log('Index fetch failed; using fallback data.', error);
        return FALLBACK_ARTICLES.map(function (article, index) { return enrichArticle(article, index); });
      });
    indexCache.set(url, promise);
    return promise;
  }

  function findJsonLdArticle(value) {
    if (!value) return null;
    if (Array.isArray(value)) {
      for (let i = 0; i < value.length; i += 1) {
        const found = findJsonLdArticle(value[i]);
        if (found) return found;
      }
      return null;
    }
    if (typeof value !== 'object') return null;
    const type = value['@type'];
    const types = Array.isArray(type) ? type : [type];
    if (types.some(function (item) { return /Article|BlogPosting|NewsArticle/i.test(String(item)); })) return value;
    if (value['@graph']) return findJsonLdArticle(value['@graph']);
    return null;
  }

  function extractReadableText(doc) {
    const clone = doc.cloneNode(true);
    clone.querySelectorAll('script,style,noscript,nav,header,footer,form,.recommended-products,.products,.cookie,.breadcrumb').forEach(function (node) { node.remove(); });
    const selector = CONFIG.articleContentSelectors.find(function (item) { return clone.querySelector(item); });
    const root = selector ? clone.querySelector(selector) : clone.body;
    return normalizeText(root ? root.textContent : '');
  }

  function fetchArticleMetadata(article) {
    if (!CONFIG.enableMetadataHydration) return Promise.resolve(article);
    const url = absoluteUrl(article.url);
    if (metadataCache.has(url)) return metadataCache.get(url);
    const promise = new Promise(function (resolve) {
      metadataQueue.push({ article: article, resolve: resolve });
      drainMetadataQueue();
    });
    metadataCache.set(url, promise);
    return promise;
  }

  function drainMetadataQueue() {
    const limit = Math.max(1, Number(CONFIG.metadataConcurrency) || 3);
    while (metadataActive < limit && metadataQueue.length) {
      const task = metadataQueue.shift();
      metadataActive += 1;
      fetch(absoluteUrl(task.article.url), { credentials: 'same-origin', headers: { Accept: 'text/html' } })
        .then(function (response) {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          return response.text();
        })
        .then(function (html) {
          const doc = new DOMParser().parseFromString(html, 'text/html');
          let jsonLd = null;
          Array.from(doc.querySelectorAll('script[type="application/ld+json"]')).some(function (script) {
            try { jsonLd = findJsonLdArticle(JSON.parse(script.textContent)); }
            catch (error) { jsonLd = null; }
            return !!jsonLd;
          });
          const metaPublished = doc.querySelector('meta[property="article:published_time"],meta[name="date"],meta[itemprop="datePublished"]');
          const publishedAt = (jsonLd && (jsonLd.datePublished || jsonLd.dateCreated)) || (metaPublished && metaPublished.getAttribute('content')) || '';
          let image = task.article.image;
          if (!image && jsonLd && jsonLd.image) {
            const imageValue = Array.isArray(jsonLd.image) ? jsonLd.image[0] : jsonLd.image;
            image = typeof imageValue === 'object' ? imageValue.url || imageValue.contentUrl : imageValue;
          }
          if (!image) {
            const ogImage = doc.querySelector('meta[property="og:image"]');
            image = ogImage && ogImage.getAttribute('content');
          }
          const text = extractReadableText(doc);
          const wordCount = text ? text.split(/\s+/).filter(Boolean).length : null;
          const readingMinutes = wordCount ? Math.max(2, Math.round(wordCount / 210)) : null;
          task.resolve(Object.assign({}, task.article, {
            image: image ? absoluteUrl(image) : task.article.image,
            publishedAt: publishedAt,
            wordCount: wordCount,
            readingMinutes: readingMinutes
          }));
        })
        .catch(function (error) {
          log('Article metadata failed', task.article.url, error);
          task.resolve(task.article);
        })
        .finally(function () {
          metadataActive -= 1;
          drainMetadataQueue();
        });
    }
  }

  function topicById(id) {
    return TOPICS.find(function (topic) { return topic.id === id; });
  }

  function formatDate(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
  }

  function pillarScore(article, topicId) {
    const patterns = PILLAR_PATTERNS[topicId] || [];
    const slug = searchText(article.slug);
    for (let i = 0; i < patterns.length; i += 1) {
      if (slug.indexOf(searchText(patterns[i])) !== -1) return 100 - i * 5;
    }
    return 0;
  }

  function readStateFromHash() {
    if (!CONFIG.enableShareState) return {};
    const hash = String(window.location.hash || '').replace(/^#/, '');
    const params = new URLSearchParams(hash);
    return {
      query: params.get('hledat') || '',
      topic: params.get('tema') || 'all',
      intent: params.get('zamer') || 'all',
      sort: params.get('razeni') || 'newest'
    };
  }

  function updateStateHash(state) {
    if (!CONFIG.enableShareState) return;
    const params = new URLSearchParams();
    if (state.query) params.set('hledat', state.query);
    if (state.topic !== 'all') params.set('tema', state.topic);
    if (state.intent !== 'all') params.set('zamer', state.intent);
    if (state.sort !== 'newest') params.set('razeni', state.sort);
    const next = params.toString();
    try { history.replaceState(null, '', window.location.pathname + window.location.search + (next ? '#' + next : '')); }
    catch (error) { /* no-op */ }
  }

  function createHub(root) {
    instanceCounter += 1;
    const uid = 'mbia-' + instanceCounter;
    const initial = readStateFromHash();
    const state = {
      articles: [],
      query: initial.query || '',
      topic: initial.topic || 'all',
      intent: initial.intent || 'all',
      sort: (initial.sort === 'series' && (initial.topic || 'all') === 'all') ? 'newest' : (initial.sort || 'newest'),
      visible: Math.max(6, Number(CONFIG.articlesPerPage) || 12),
      loading: true,
      metadata: new Map(),
      observer: null
    };

    root.classList.add('mbia', 'mbia--gate4', 'mbs-tool');
    root.setAttribute('data-mbia-version', VERSION);
    root.innerHTML = '<div class="mbia__shell mbs-surface"><header class="mbia__hero"><h2 class="mbia__title">Najděte článek podle toho, co právě řešíte</h2><p class="mbia__lead">Vyhledávejte v článcích nebo si projděte celé tematické série od základů až po podrobnosti.</p></header><div class="mbia__body" data-role="body"><div class="mbia__skeleton" role="status"><span class="mbs-loading">Načítání článků</span></div></div></div>';
    const body = root.querySelector('[data-role="body"]');
    body.addEventListener('click', function (event) {
      if (event.target.closest('.mbia__card-title a,.mbia__card-actions a')) emit('poradna_klik_na_clanek');
    });
    body.addEventListener('error', function (event) {
      if (event.target.matches?.('.mbia__image')) event.target.hidden = true;
    }, true);

    function topicCounts() {
      const counts = new Map();
      TOPICS.forEach(function (topic) { counts.set(topic.id, 0); });
      state.articles.forEach(function (article) {
        article.topics.forEach(function (topicId) { counts.set(topicId, (counts.get(topicId) || 0) + 1); });
      });
      return counts;
    }

    function filteredArticles() {
      const query = searchText(state.query);
      let result = state.articles.filter(function (article) {
        if (state.topic !== 'all' && article.topics.indexOf(state.topic) === -1) return false;
        if (state.intent !== 'all' && article.intents.indexOf(state.intent) === -1) return false;
        if (query) {
          const topicNames = article.topics.map(function (id) { const topic = topicById(id); return topic ? topic.label : ''; });
          const haystack = searchText([article.title, article.description, article.slug].concat(topicNames).join(' '));
          const words = query.split(/\s+/).filter(Boolean);
          if (!words.every(function (word) { return haystack.indexOf(word) !== -1; })) return false;
        }
        return true;
      });
      result = result.slice();
      if (state.sort === 'az') result.sort(function (a, b) { return a.title.localeCompare(b.title, 'cs-CZ'); });
      else if (state.sort === 'reading') result.sort(function (a, b) {
        const am = (state.metadata.get(a.url) || a).readingMinutes || 999;
        const bm = (state.metadata.get(b.url) || b).readingMinutes || 999;
        return am - bm || a.order - b.order;
      });
      else if (state.sort === 'series' && state.topic !== 'all') result.sort(function (a, b) {
        return pillarScore(b, state.topic) - pillarScore(a, state.topic) || a.order - b.order;
      });
      else result.sort(function (a, b) {
        const ad = new Date((state.metadata.get(a.url) || a).publishedAt || 0).getTime();
        const bd = new Date((state.metadata.get(b.url) || b).publishedAt || 0).getTime();
        if (ad && bd && ad !== bd) return bd - ad;
        return a.order - b.order;
      });
      return result;
    }

    function articleView(article) {
      return state.metadata.get(article.url) || article;
    }

    function cardHtml(article, featured) {
      const view = articleView(article);
      const topics = article.topics.slice(0, 2).map(function (id) {
        const topic = topicById(id);
        return topic ? '<span class="mbia__tag">' + escapeHtml(topic.label) + '</span>' : '';
      }).join('');
      const imageSource = CONFIG.articleImages?.[article.url] || view.image || fallbackImages[article.url];
      const picture = imageSource ? '<img class="mbia__image" src="' + escapeHtml(imageSource) + '" alt="" loading="lazy" decoding="async">' : '';
      const image = picture + '<div class="mbia__image-placeholder" aria-hidden="true">' + topicIcon(article.topics[0]) + '</div>';
      const date = formatDate(view.publishedAt);
      const reading = view.readingMinutes ? view.readingMinutes + ' min čtení' : '';
      const isNew = article.order < 4 && !state.query && state.topic === 'all' && state.intent === 'all';
      return '<article class="mbia__card mbs-surface" data-article-url="' + escapeHtml(article.url) + '"><div class="mbia__image-wrap">' + image + (isNew ? '<span class="mbia__new">Nově v poradně</span>' : '') + '</div><div class="mbia__card-body"><div class="mbia__card-topics">' + topics + '</div><h3 class="mbia__card-title"><a href="' + escapeHtml(article.url) + '">' + escapeHtml(article.title) + '</a></h3>' + (article.description ? '<p class="mbia__description">' + escapeHtml(article.description) + '</p>' : '') + '<div class="mbia__card-meta">' + (date ? '<span>Publikováno ' + escapeHtml(date) + '</span>' : '') + (reading ? '<span>' + escapeHtml(reading) + '</span>' : '') + '</div><div class="mbia__card-actions"><a class="mbia__btn mbia__btn--primary mbs-button mbs-button--primary" href="' + escapeHtml(article.url) + '">Přečíst článek<svg class="mbs-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12h14m-5-5 5 5-5 5"/></svg></a></div></div></article>';
    }

    function seriesHtml() {
      const counts = topicCounts();
      const series = TOPICS.map(function (topic) { return { topic: topic, count: counts.get(topic.id) || 0 }; })
        .filter(function (item) { return item.count >= 3; })
        .sort(function (a, b) { return b.count - a.count; })
        .slice(0, 8);
      if (!series.length) return '';
      return '<section class="mbia__series" aria-labelledby="' + uid + '-series"><h3 class="mbia__section-title" id="' + uid + '-series">Projděte si celé tematické série</h3><div class="mbia__series-grid">' + series.map(function (item) {
        return '<button type="button" class="mbia__series-btn mbs-choice" data-series="' + escapeHtml(item.topic.id) + '">' + topicIcon(item.topic.id) + '<span class="mbia__series-copy"><span class="mbia__series-name">' + escapeHtml(item.topic.label) + '</span><span class="mbia__series-info">' + item.count + ' článků v tématu</span></span><svg class="mbs-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12h14m-5-5 5 5-5 5"/></svg></button>';
      }).join('') + '</div></section>';
    }

    function renderControls() {
      const active = body.contains(document.activeElement) ? document.activeElement : null;
      const counts = topicCounts();
      body.innerHTML = '<section class="mbia__search-section" aria-labelledby="' + uid + '-search"><h3 class="mbia__section-title" id="' + uid + '-search">Co hledáte?</h3><div class="mbia__search-panel"><div class="mbia__field"><label class="mbia__label" for="' + uid + '-query">Hledat v článcích</label><div class="mbia__query-row"><input class="mbia__input mbs-input" id="' + uid + '-query" type="search" value="' + escapeHtml(state.query) + '" placeholder="Např. glykémie, hořčík, nadýmání, klouby…" autocomplete="off" enterkeyhint="search"><button type="button" class="mbia__btn mbia__btn--primary mbs-button mbs-button--primary mbia__search-submit" data-search-submit aria-controls="' + uid + '-results" aria-label="Zobrazit články odpovídající zadanému výrazu"><svg class="mbs-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="5.6"/><path d="m15 15 4.5 4.5"/></svg>Zobrazit články</button></div></div><div class="mbia__field"><label class="mbia__label" for="' + uid + '-intent">Podle záměru</label><select class="mbia__select mbs-input" id="' + uid + '-intent">' + INTENTS.map(function (intent) { return '<option value="' + escapeHtml(intent.id) + '"' + (state.intent === intent.id ? ' selected' : '') + '>' + escapeHtml(intent.label) + '</option>'; }).join('') + '</select></div><div class="mbia__field"><label class="mbia__label" for="' + uid + '-sort">Řazení</label><select class="mbia__select mbs-input" id="' + uid + '-sort"><option value="newest"' + (state.sort === 'newest' ? ' selected' : '') + '>Nejnovější</option><option value="az"' + (state.sort === 'az' ? ' selected' : '') + '>Název A–Z</option><option value="reading"' + (state.sort === 'reading' ? ' selected' : '') + '>Nejkratší čtení</option><option value="series"' + (state.sort === 'series' ? ' selected' : '') + (state.topic === 'all' ? ' disabled' : '') + '>Od základů do detailu</option></select></div><div class="mbia__field"><label class="mbia__label">Filtry</label><button type="button" class="mbia__btn mbia__btn--secondary mbs-button" data-clear style="width:100%">Vymazat výběr</button></div></div><div class="mbia__topic-row" role="group" aria-label="Témata článků"><button type="button" class="mbia__topic mbs-filter" data-topic="all" aria-pressed="' + (state.topic === 'all') + '">Všechna témata <span class="mbia__topic-count">' + state.articles.length + '</span></button>' + TOPICS.map(function (topic) {
        const count = counts.get(topic.id) || 0;
        if (!count) return '';
        return '<button type="button" class="mbia__topic mbs-filter" data-topic="' + escapeHtml(topic.id) + '" aria-pressed="' + (state.topic === topic.id) + '">' + topicIcon(topic.id) + '<span class="mbia__topic-name">' + escapeHtml(topic.label) + '</span>' + ' <span class="mbia__topic-count">' + count + '</span></button>';
      }).join('') + '</div></section>' + seriesHtml() + '<div id="' + uid + '-results" data-role="results" tabindex="-1" aria-live="polite"></div><div class="mbia__note">Interaktivní přehled načítá články z hlavního blogu MyBears. Informace v článcích mají vzdělávací charakter a nenahrazují individuální vyšetření ani doporučení lékaře.</div>';
      bindControls();
      renderResults();
      if (active?.hasAttribute('data-topic')) body.querySelector('[data-topic][aria-pressed="true"]')?.focus({ preventScroll: true });
      if (active?.matches('[data-clear],[data-results-clear]')) body.querySelector('input[type="search"]')?.focus();
    }

    function bindControls() {
      const query = body.querySelector('#' + uid + '-query');
      const searchSubmit = body.querySelector('[data-search-submit]');
      let timer = null;

      function scrollToResultsOnMobile() {
        const isMobile = window.matchMedia && window.matchMedia('(max-width: 650px)').matches;
        if (!isMobile) return;
        window.requestAnimationFrame(function () {
          const results = body.querySelector('[data-role="results"]');
          if (!results) return;
          const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
          results.scrollIntoView({ behavior: behavior, block: 'start' });
          try { results.focus({ preventScroll: true }); } catch (error) { results.focus(); }
        });
      }

      function applyQuery(shouldScroll) {
        window.clearTimeout(timer);
        state.query = query.value.trim();
        state.visible = Math.max(6, Number(CONFIG.articlesPerPage) || 12);
        updateStateHash(state);
        renderResults();
        if (shouldScroll) scrollToResultsOnMobile();
        emit('poradna_hledani', { query: state.query });
      }

      query.addEventListener('input', function () {
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          state.query = query.value.trim();
          state.visible = Math.max(6, Number(CONFIG.articlesPerPage) || 12);
          updateStateHash(state);
          renderResults();
        }, 180);
      });
      query.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter') return;
        event.preventDefault();
        applyQuery(true);
      });
      searchSubmit.addEventListener('click', function () {
        applyQuery(true);
      });
      body.querySelector('#' + uid + '-intent').addEventListener('change', function (event) {
        state.intent = event.target.value;
        state.visible = Math.max(6, Number(CONFIG.articlesPerPage) || 12);
        updateStateHash(state);
        renderResults();
      });
      body.querySelector('#' + uid + '-sort').addEventListener('change', function (event) {
        state.sort = event.target.value;
        updateStateHash(state);
        renderResults();
      });
      body.querySelector('[data-clear]').addEventListener('click', function () {
        state.query = '';
        state.topic = 'all';
        state.intent = 'all';
        state.sort = 'newest';
        state.visible = Math.max(6, Number(CONFIG.articlesPerPage) || 12);
        updateStateHash(state);
        renderControls();
      });
      body.querySelectorAll('[data-topic]').forEach(function (button) {
        button.addEventListener('click', function () {
          state.topic = button.getAttribute('data-topic') || 'all';
          if (state.topic === 'all' && state.sort === 'series') state.sort = 'newest';
          state.visible = Math.max(6, Number(CONFIG.articlesPerPage) || 12);
          updateStateHash(state);
          renderControls();
          emit('poradna_vyber_tematu');
        });
      });
      body.querySelectorAll('[data-series]').forEach(function (button) {
        button.addEventListener('click', function () {
          state.topic = button.getAttribute('data-series') || 'all';
          state.intent = 'all';
          state.sort = 'series';
          state.visible = Math.max(6, Number(CONFIG.articlesPerPage) || 12);
          updateStateHash(state);
          renderControls();
          const results = body.querySelector('[data-role="results"]');
          const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
          results.scrollIntoView({ behavior: behavior, block: 'start' });
          results.focus({ preventScroll: true });
          emit('poradna_otevreni_serie');
        });
      });
    }

    function setupMetadataHydration(articles) {
      if (!CONFIG.enableMetadataHydration) return;
      if (state.observer) state.observer.disconnect();
      state.observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const url = entry.target.getAttribute('data-article-url');
          const article = state.articles.find(function (item) { return item.url === url; });
          if (!article || state.metadata.has(url)) return;
          state.observer.unobserve(entry.target);
          fetchArticleMetadata(article).then(function (hydrated) {
            state.metadata.set(url, hydrated);
            const currentCards = body.querySelectorAll('[data-article-url="' + (window.CSS && CSS.escape ? CSS.escape(url) : url.replace(/"/g, '\\"')) + '"]');
            currentCards.forEach(function (card) {
              const wrapper = document.createElement('div');
              wrapper.innerHTML = cardHtml(article, false);
              const focused = card.contains(document.activeElement)
                ? (document.activeElement.matches('.mbia__btn--primary') ? '.mbia__btn--primary' : '.mbia__card-title a')
                : null;
              const nextCard = wrapper.firstElementChild;
              card.replaceWith(nextCard);
              if (focused) nextCard.querySelector(focused)?.focus({ preventScroll: true });
            });
          });
        });
      }, { rootMargin: '350px 0px' });
      body.querySelectorAll('[data-article-url]').forEach(function (card) { state.observer.observe(card); });
    }

    function renderResults() {
      const container = body.querySelector('[data-role="results"]');
      if (!container) return;
      const result = filteredArticles();
      const visible = result.slice(0, state.visible);
      const regular = visible;
      const activeTopic = topicById(state.topic);
      const heading = activeTopic ? activeTopic.label : state.query ? 'Výsledky hledání' : 'Všechny články';
      let html = '<div class="mbia__toolbar"><div><h3 class="mbia__section-title" style="margin-bottom:3px">' + escapeHtml(heading) + '</h3><div class="mbia__result-count">Nalezeno <strong>' + result.length + '</strong> článků</div></div>' + ((state.query || state.topic !== 'all' || state.intent !== 'all') ? '<button type="button" class="mbia__clear mbs-button" data-results-clear>Zrušit filtry</button>' : '') + '</div>';
      if (!result.length) {
        html += '<div class="mbia__empty mbs-empty"><h4 class="mbia__empty-title">Pro tuto kombinaci jsme článek nenašli</h4><p>Zkuste obecnější výraz nebo zrušte některý filtr. Můžete také přejít na kompletní <a href="' + escapeHtml(CONFIG.advisorIndexUrl) + '">blog MyBears</a>.</p></div>';
      } else {
        if (regular.length) html += '<div class="mbia__grid">' + regular.map(function (article) { return cardHtml(article, false); }).join('') + '</div>';
        if (state.visible < result.length) html += '<div class="mbia__load-more-wrap"><button type="button" class="mbia__btn mbia__btn--secondary mbs-button" data-load-more>Zobrazit další články (' + Math.min(Number(CONFIG.articlesPerPage) || 12, result.length - state.visible) + ')</button></div>';
      }
      container.innerHTML = html;
      const clear = container.querySelector('[data-results-clear]');
      if (clear) clear.addEventListener('click', function () {
        state.query = '';
        state.topic = 'all';
        state.intent = 'all';
        state.visible = Math.max(6, Number(CONFIG.articlesPerPage) || 12);
        updateStateHash(state);
        renderControls();
      });
      const more = container.querySelector('[data-load-more]');
      if (more) more.addEventListener('click', function () {
        state.visible += Math.max(6, Number(CONFIG.articlesPerPage) || 12);
        renderResults();
      });
      setupMetadataHydration(visible);
    }

    fetchAdvisorIndex().then(function (articles) {
      state.articles = articles;
      state.loading = false;
      renderControls();
      emit('poradna_otevreni', { article_count: articles.length });
    }).catch(function (error) {
      log(error);
      body.innerHTML = '<div class="mbia__error mbs-notice mbs-notice--error" role="alert"><h3 class="mbia__error-title">Články se nepodařilo načíst</h3><p>Otevřete prosím přímo <a href="' + escapeHtml(CONFIG.advisorIndexUrl) + '">blog MyBears</a>.</p></div>';
    });
  }

  function uniqueHeadingId(heading, used) {
    const base = heading.id || slugify(heading.textContent) || 'cast-clanku';
    let id = base;
    let index = 2;
    while (used.has(id) || document.getElementById(id)) {
      if (heading.id === id && !used.has(id)) break;
      id = base + '-' + index;
      index += 1;
    }
    used.add(id);
    heading.id = id;
    return id;
  }

  function findArticleContent() {
    for (let i = 0; i < CONFIG.articleContentSelectors.length; i += 1) {
      const node = document.querySelector(CONFIG.articleContentSelectors[i]);
      if (node && node.querySelectorAll('h2,h3').length >= 2) return node;
    }
    return null;
  }

  function installReadingProgress(content) {
    if (!CONFIG.enableReadingProgress || document.querySelector('.mbia__progress')) return;
    const progress = document.createElement('div');
    progress.className = 'mbia__progress';
    progress.setAttribute('aria-hidden', 'true');
    progress.innerHTML = '<div class="mbia__progress-bar"></div>';
    document.body.appendChild(progress);
    const bar = progress.firstElementChild;
    let ticking = false;
    function update() {
      ticking = false;
      const rect = content.getBoundingClientRect();
      const start = window.scrollY + rect.top;
      const end = start + content.offsetHeight - window.innerHeight;
      const ratio = end > start ? Math.max(0, Math.min(1, (window.scrollY - start) / (end - start))) : 0;
      bar.style.width = (ratio * 100).toFixed(2) + '%';
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  function hasExistingTableOfContents(content) {
    const headings = Array.from(content.querySelectorAll('h2,h3,h4,strong,b')).slice(0, 20);
    if (headings.some(function (node) {
      const text = searchText(node.textContent);
      return text === 'obsah clanku' || text === 'obsah';
    })) return true;
    const candidates = Array.from(content.querySelectorAll('nav,[class*=\"toc\" i],[id*=\"toc\" i],ol,ul')).slice(0, 20);
    return candidates.some(function (node) {
      return node.querySelectorAll('a[href^=\"#\"]').length >= 3;
    });
  }

  function installTableOfContents(content) {
    if (!CONFIG.enableTableOfContents || document.querySelector('.mbia-toc') || hasExistingTableOfContents(content)) return;
    const headings = Array.from(content.querySelectorAll('h2,h3')).filter(function (heading) {
      return normalizeText(heading.textContent).length > 2 && !heading.closest('.cta-box,.recommended-products,.products,.mbia-related,.mbia-toc');
    });
    if (headings.length < 3) return;
    const used = new Set();
    const items = headings.map(function (heading) {
      const id = uniqueHeadingId(heading, used);
      return '<li class="' + (heading.tagName === 'H3' ? 'mbia-toc__sub' : '') + '"><a href="#' + escapeHtml(id) + '">' + escapeHtml(normalizeText(heading.textContent)) + '</a></li>';
    }).join('');
    const toc = document.createElement('nav');
    toc.className = 'mbia-toc mbia-article-tools';
    toc.setAttribute('aria-label', 'Obsah článku');
    toc.innerHTML = '<h2 class="mbia-toc__title">Obsah článku</h2><ol class="mbia-toc__list">' + items + '</ol>';
    const firstHeading = headings[0];
    firstHeading.parentNode.insertBefore(toc, firstHeading);
    toc.addEventListener('click', function (event) {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const target = document.getElementById(decodeURIComponent(link.getAttribute('href').slice(1)));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      try { history.replaceState(null, '', link.getAttribute('href')); } catch (error) { /* no-op */ }
    });
  }

  function installReadingPosition(content) {
    if (!CONFIG.enableReadingPosition || !window.sessionStorage) return;
    const key = 'mbia-scroll:' + window.location.pathname;
    const saved = Number(sessionStorage.getItem(key));
    if (saved > 100 && saved < content.offsetHeight) {
      window.setTimeout(function () { window.scrollTo({ top: saved, behavior: 'auto' }); }, 80);
    }
    let timer = null;
    window.addEventListener('scroll', function () {
      window.clearTimeout(timer);
      timer = window.setTimeout(function () { sessionStorage.setItem(key, String(Math.round(window.scrollY))); }, 250);
    }, { passive: true });
  }

  function installRelatedArticles(content) {
    if (!CONFIG.enableRelatedArticles || document.querySelector('.mbia-related')) return;
    const existingRelated = Array.from(content.querySelectorAll('h2,h3,h4')).some(function (heading) {
      const text = searchText(heading.textContent);
      return text.indexOf('pokracujte v tematu') !== -1 || text.indexOf('doporucene clanky') !== -1 || text.indexOf('souvisejici clanky') !== -1;
    });
    if (existingRelated) return;
    fetchAdvisorIndex().then(function (articles) {
      const currentPath = (CONFIG.currentArticleUrl ? new URL(CONFIG.currentArticleUrl, CONFIG.siteOrigin || window.location.origin).pathname : window.location.pathname).replace(/\/$/, '');
      const current = articles.find(function (article) { return article.url.replace(/\/$/, '') === currentPath; });
      if (!current) return;
      const related = articles.filter(function (article) {
        return article.url.replace(/\/$/, '') !== currentPath && article.topics.some(function (topic) { return current.topics.indexOf(topic) !== -1; });
      }).sort(function (a, b) {
        const sharedA = a.topics.filter(function (topic) { return current.topics.indexOf(topic) !== -1; }).length;
        const sharedB = b.topics.filter(function (topic) { return current.topics.indexOf(topic) !== -1; }).length;
        return sharedB - sharedA || pillarScore(b, current.topics[0]) - pillarScore(a, current.topics[0]) || a.order - b.order;
      }).slice(0, 3);
      if (!related.length) return;
      const section = document.createElement('section');
      section.className = 'mbia-related mbia-article-tools';
      section.innerHTML = '<h2 class="mbia-related__title">Pokračujte v tématu</h2><p class="mbia-related__lead">Vybrali jsme další články, které přirozeně navazují na právě přečtené téma.</p><div class="mbia-related__grid">' + related.map(function (article) {
        const topic = topicById(article.topics[0]);
        return '<a class="mbia-related__item" href="' + escapeHtml(article.url) + '"><strong>' + escapeHtml(article.title) + '</strong><span>' + escapeHtml(topic ? topic.label : 'Poradna MyBears') + '</span></a>';
      }).join('') + '</div>';
      content.appendChild(section);
    });
  }

  function enhanceArticlePage() {
    const articlePath = CONFIG.currentArticleUrl ? new URL(CONFIG.currentArticleUrl, CONFIG.siteOrigin || window.location.origin).pathname : window.location.pathname;
    if (!CONFIG.enableArticleEnhancements || !ARTICLE_PATH_RE.test(articlePath)) return;
    const content = findArticleContent();
    if (!content) return;
    installReadingProgress(content);
    installTableOfContents(content);
    installReadingPosition(content);
    installRelatedArticles(content);
    emit('poradna_nacteni_clanku');
  }

  function init() {
    injectStyles();
    document.querySelectorAll(ROOT_SELECTOR).forEach(function (root) {
      const mountedVersion = root.getAttribute('data-mbia-version');
      if (root.getAttribute('data-mbia-mounted') === 'true' && mountedVersion === VERSION) return;
      if (root.getAttribute('data-mbia-mounted') === 'true' && mountedVersion !== VERSION) {
        root.innerHTML = '';
        root.removeAttribute('data-mbia-mounted');
      }
      root.setAttribute('data-mbia-mounted', 'true');
      createHub(root);
    });
    enhanceArticlePage();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();

  window.MyBearsInteractiveAdvice = Object.freeze({
    version: VERSION,
    verifiedAt: VERIFIED_AT,
    refresh: init,
    parseAdvisorIndex: parseAdvisorIndex,
    classifyTopics: classifyTopics
  });
}());
