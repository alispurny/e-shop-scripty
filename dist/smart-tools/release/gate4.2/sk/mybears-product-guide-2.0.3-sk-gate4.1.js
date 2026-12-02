/**
 * MyBears Product Guide 2.0 — lightweight homepage shell SK
 * Version: 2.0.3-sk-lazy-shell
 *
 * Homepage najprv vykreslí iba ľahký vizuálny úvod.
 * Kompletný katalóg, otázky a scoring sa načítajú až po kliknutí na tlačidlo.
 */
(function () {
  'use strict';

  const VERSION = '2.0.3-sk-gate4.1-lazy-shell';
  const ROOT_SELECTOR = '[data-mybears-product-guide], [data-mb-product-guide], #mybears-product-guide, #mybears-product-guide-homepage';
  const SHELL_STYLE_ID = 'mbpg-lazy-shell-styles';

  const cfg = Object.assign({
    coreUrl: '',
    homepageMountId: 'mybears-product-guide-homepage',
    homepageInsertBeforeSelector: '',
    homepageInsertAfterSelector: '',
    homepageMainSelector: 'main, [role="main"], #content, .content, .main'
  }, window.MBPG_LAZY_CONFIG || {});

  const currentScript = document.currentScript;
  const currentSrc = currentScript && currentScript.src
    ? currentScript.src.split('#')[0].split('?')[0]
    : '';

  function siblingUrl(filename) {
    return currentSrc ? currentSrc.replace(/[^/]+$/, filename) : '';
  }

  const CORE_URL = cfg.coreUrl || siblingUrl('mybears-product-guide-2.0-sk-core-gate4.1.js');

  function isHomepage() {
    if (window.upgates) {
      if (upgates.language && String(upgates.language).toLowerCase() !== 'sk') return false;
      if (upgates.pageType) return upgates.pageType === 'homepage';
    }

    const host = String(location.hostname || '').toLowerCase();
    if (!host.endsWith('.sk')) return false;
    return (location.pathname.replace(/\/+$/, '') || '/') === '/';
  }

  function safeQuery(selector, scope) {
    if (!selector || typeof selector !== 'string') return null;
    try { return (scope || document).querySelector(selector); }
    catch (_) { return null; }
  }

  function injectShellStyles() {
    if (document.getElementById(SHELL_STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = SHELL_STYLE_ID;
    style.dataset.mbpgDesign = 'gate3';
    style.textContent = ":where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) {\n  --mbs-ink: #172820;\n  --mbs-green: #15362b;\n  --mbs-gold: #dbc442;\n  --mbs-gold-soft: #f9f6e8;\n  --mbs-paper: #fff;\n  --mbs-neutral: #f5f6f5;\n  --mbs-white: #fff;\n  --mbs-line: #dce2de;\n  --mbs-muted: #526158;\n  --mbs-cart: #2dbd69;\n  --mbs-cart-hover: #27ae60;\n  --mbs-cart-active: #229e56;\n  --mbs-gold-hover: #e5d05d;\n  --mbs-price: #145633;\n  --mbs-signal: #216747;\n  --mbs-signal-soft: #e8f2ea;\n  --mbs-danger: #9c362d;\n  --mbs-danger-soft: #fceeea;\n  --mbs-radius: 14px;\n  --mbs-control-radius: 8px;\n  --mbs-type: Arial, Helvetica, sans-serif;\n  --mbs-heading-lg: clamp(2.15rem, 4.1vw, 3.4rem);\n  --mbs-heading-md: clamp(1.6rem, 3vw, 2.45rem);\n  --mbs-price-size: clamp(1.18rem, 1.8vw, 1.55rem);\n  --mbs-safe-bottom: max(.45rem, env(safe-area-inset-bottom, 0px));\n}\n\nbody:has(.cookies.CA:not(.hidden):not([hidden]):not(.d-none):not([aria-hidden=\"true\"]), .cookies-modal.show)\n  :where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) {\n  --mbs-dock-position: static;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-icon {\n  width: 1.15em;\n  height: 1.15em;\n  flex: none;\n  display: inline-block;\n  vertical-align: middle;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter) {\n  min-height: 44px;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n  background: var(--mbs-white);\n  color: var(--mbs-ink);\n  padding: .6rem .88rem;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: .5rem;\n  font: 700 .935rem/1.2 var(--mbs-type);\n  text-decoration: none;\n  cursor: pointer;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary {\n  background: var(--mbs-gold);\n  border-color: var(--mbs-gold);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase {\n  background: var(--mbs-cart);\n  border-color: var(--mbs-cart);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter):hover { border-color: var(--mbs-signal); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary:hover:not(:disabled) { background: var(--mbs-gold-hover); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase:hover:not(:disabled) { background: var(--mbs-cart-hover); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase:active:not(:disabled) { background: var(--mbs-cart-active); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary:active:not(:disabled) { background: #d4bb35; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button:not(.mbs-button--primary, .mbs-button--purchase):active:not(:disabled) { background: var(--mbs-neutral); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter):is(:disabled,[aria-disabled=\"true\"]) {\n  color: var(--mbs-muted);\n  background: var(--mbs-neutral);\n  border-color: var(--mbs-line);\n  cursor: default;\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter, .mbs-choice, .mbs-input, .mbs-scroll):focus-visible {\n  outline: 2px solid var(--mbs-signal);\n  outline-offset: 3px;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-tab[aria-selected=\"true\"], .mbs-filter[aria-pressed=\"true\"], .mbs-choice[aria-pressed=\"true\"]) {\n  border-color: var(--mbs-green);\n  background: var(--mbs-signal-soft);\n  color: var(--mbs-green);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-input {\n  width: 100%;\n  min-height: 44px;\n  padding: .65rem .82rem;\n  font: 1rem/1.3 var(--mbs-type);\n  color: var(--mbs-ink);\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-surface, .mbs-product, .mbs-choice) {\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-choice { min-height: 64px; padding: .8rem 1rem; text-align: left; font: inherit; cursor: pointer; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-notice { padding: .84rem 1rem; color: var(--mbs-green); background: var(--mbs-signal-soft); border-radius: var(--mbs-control-radius); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-notice--error { color: var(--mbs-danger); background: var(--mbs-danger-soft); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-empty { padding: 1rem; background: var(--mbs-neutral); border: 1px dashed var(--mbs-line); border-radius: var(--mbs-radius); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-switch { display: inline-flex; gap: .6rem; min-height: 44px; align-items: center; cursor: pointer; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-switch input { accent-color: var(--mbs-signal); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-progress { display: block; width: 100%; height: .75rem; accent-color: var(--mbs-gold); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-price { color: var(--mbs-price); font-size: var(--mbs-price-size); font-weight: 750; font-variant-numeric: tabular-nums; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-mobile-panel {\n  padding: .6rem .7rem;\n  color: var(--mbs-ink);\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-scroll { max-width: 100%; overflow: auto; overscroll-behavior-inline: contain; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table { width: 100%; border-collapse: separate; border-spacing: 0; color: var(--mbs-ink); background: var(--mbs-white); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table :is(th, td) { padding: .65rem .78rem; border-block-end: 1px solid var(--mbs-line); text-align: start; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table thead th { background: var(--mbs-neutral); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-dialog { max-width: min(calc(100% - 2rem), 32rem); padding: 1.4rem; border: 1px solid var(--mbs-line); border-radius: var(--mbs-radius); color: var(--mbs-ink); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-dialog::backdrop { background: #18282073; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading { display: inline-flex; align-items: center; gap: .55rem; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading::before { content: \"\"; width: .9rem; height: .9rem; border: 2px solid var(--mbs-line); border-top-color: var(--mbs-signal); border-radius: 50%; animation: mbs-turn .85s linear infinite; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-chip {\n  display: inline-grid; place-items: center; flex: none; width: 3rem; height: 3rem;\n  border-radius: .65rem; background: var(--mbpg-icon-bg, var(--mbs-neutral));\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon { display: block; width: 2rem; height: 2rem; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-fill { fill: var(--mbpg-icon-fill,#73a785); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-fill2 { fill: var(--mbpg-icon-fill2,#c8ddce); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent { fill: var(--mbpg-icon-accent,var(--mbs-gold)); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.2; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent-fill { fill: var(--mbpg-icon-accent,var(--mbs-gold)); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-paper { fill: white; opacity: .92; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-line { fill: none; stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-line-fill { fill: var(--mbpg-icon-line,#3c704d); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon :is(.mbpg__art-accent-line, .mbpg__art-danger-line, .mbpg__art-paper-line, .mbpg__art-success-line) { fill: none; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent-line { stroke: var(--mbpg-icon-accent,var(--mbs-gold)); stroke-width: 3; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-danger-line { stroke: var(--mbpg-icon-danger,#c94f4f); stroke-width: 5; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-paper-line { stroke: white; stroke-width: 5; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-success-line { stroke: var(--mbs-signal); stroke-width: 4; }\n@keyframes mbs-turn { to { transform: rotate(1turn); } }\n@media (prefers-reduced-motion: reduce) {\n  :where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading::before { animation: none; }\n}\n\n/* The homepage still ships its original ID-scoped guide styles. */\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] {\n  container: mbpg / inline-size;\n  width: min(100%, 1120px);\n  margin: clamp(24px, 5vw, 56px) auto;\n  color: var(--mbs-ink);\n  font: 400 1rem/1.53 var(--mbs-type);\n  text-align: start;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"],\n.mbpg[data-mbpg-design=\"gate3\"] * {\n  box-sizing: border-box;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :where(h2, h3, h4, p, figure) {\n  margin: 0;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :focus-visible {\n  outline: 2px solid var(--mbs-signal);\n  outline-offset: 3px;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] h2[tabindex=\"-1\"]:focus-visible {\n  outline: none;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(h2, h3, h4, p, ul, li, summary) {\n  text-align: start;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__shell {\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n  background: var(--mbs-white);\n  box-shadow: none;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__step {\n  overflow: visible;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__body {\n  padding: clamp(1.15rem, 4.3cqi, 3.2rem);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__topline {\n  display: none;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro {\n  overflow: hidden;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-layout {\n  display: grid;\n  grid-template-columns: minmax(0, 1.08fr) minmax(0, .92fr);\n  background: var(--mbs-green);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-copy {\n  align-self: center;\n  min-width: 0;\n  padding: clamp(1.3rem, 3.2cqi, 2.45rem) clamp(1.2rem, 4.05cqi, 3.35rem);\n  color: var(--mbs-white);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-label {\n  color: #e7e9dd;\n  font-size: .79rem;\n  font-weight: 700;\n  line-height: 1.3;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] :is(.mbpg__title, .mbpg__question-title) {\n  margin: 0;\n  color: var(--mbs-green);\n  font-family: var(--mbs-type);\n  font-size: clamp(1.7rem, 4.2cqi, 3.2rem) !important;\n  line-height: 1.07 !important;\n  font-weight: 750;\n  letter-spacing: -.038em;\n  overflow-wrap: anywhere;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__intro .mbpg__title {\n  max-width: 18ch;\n  margin: .56rem 0 .76rem;\n  color: var(--mbs-white);\n  font-size: clamp(1.95rem, 4.57cqi, 3.35rem) !important;\n  letter-spacing: -.046em;\n  text-wrap: balance;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__lead,\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__question-description {\n  max-width: 62ch;\n  margin-top: .65rem;\n  color: var(--mbs-muted);\n  font-size: clamp(.98rem, 1.55cqi, 1.1rem) !important;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__intro .mbpg__lead {\n  max-width: 42ch;\n  color: var(--mbs-white);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-action,\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__actions {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: .75rem 1rem;\n  margin-top: 1.35rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-action {\n  gap: .55rem .72rem;\n  margin-top: 1.15rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__time {\n  color: #e7e9dd;\n  font-size: .85rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: .55rem;\n  min-height: 46px;\n  padding: .64rem .92rem;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n  background: var(--mbs-white);\n  color: var(--mbs-green);\n  font: 700 .94rem/1.25 var(--mbs-type);\n  text-align: center;\n  text-decoration: none;\n  cursor: pointer;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__button--primary {\n  width: auto;\n  border-color: var(--mbs-gold);\n  background: var(--mbs-gold);\n  color: var(--mbs-ink);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button--ghost {\n  background: transparent;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button:not(.mbs-button--purchase):hover:not(:disabled, [aria-disabled=\"true\"]) {\n  border-color: var(--mbs-signal);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button--primary:hover:not(:disabled) {\n  background: #e9d36a;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button.mbs-button--purchase {\n  border-color: var(--mbs-cart);\n  background: var(--mbs-cart);\n  color: var(--mbs-ink);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button.mbs-button--purchase:hover {\n  background: var(--mbs-cart-hover);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button.mbs-button--purchase:active {\n  background: var(--mbs-cart-active);\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__intro .mbpg__button {\n  min-height: 46px;\n  padding-inline: 1.05rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro :focus-visible {\n  outline-color: var(--mbs-white);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button:is(:disabled, [aria-disabled=\"true\"]) {\n  opacity: .66;\n  cursor: default;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__shell-status {\n  margin-block-start: .65rem;\n  color: #ffdfa3;\n  font-weight: 700;\n  font-size: .92rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__shell-status[hidden] {\n  display: none;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-media {\n  display: grid;\n  grid-template-columns: minmax(0, .9fr) minmax(0, 1.18fr) minmax(0, .9fr);\n  place-content: center;\n  align-items: center;\n  gap: 0;\n  padding: clamp(.75rem, 2.25cqi, 1.5rem) clamp(.2rem, .85cqi, .85rem);\n  background: var(--mbs-neutral);\n  isolation: isolate;\n  min-width: 0;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-image {\n  display: block;\n  width: 100%;\n  max-width: 100%;\n  height: auto;\n  aspect-ratio: 1;\n  object-fit: contain;\n  mix-blend-mode: multiply;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-image--magnesium {\n  transform: translate(3%, 2%) scale(1.07);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-image--microbiome {\n  transform: translate(-3%, 4%) scale(1.07);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-footer {\n  padding: .9rem clamp(1.15rem, 4.05cqi, 3.35rem) 1rem;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__steps {\n  display: flex !important;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  gap: .5rem 1.25rem;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  color: var(--mbs-green);\n  font-size: .94rem;\n  font-weight: 700;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__steps li {\n  display: flex;\n  align-items: center;\n  gap: .42rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__steps .mbs-icon {\n  color: var(--mbs-signal);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__privacy {\n  margin: .64rem 0 0;\n  padding-top: .6rem;\n  border-top: 1px solid var(--mbs-line);\n  color: var(--mbs-muted);\n  font-size: .78rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__progress {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) max-content;\n  align-items: center;\n  gap: .4rem clamp(.58rem, 1.55cqi, 1.1rem);\n  margin-bottom: clamp(1.4rem, 3.8cqi, 2.8rem);\n  color: var(--mbs-green);\n  font-size: .85rem;\n  font-weight: 700;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__progress-value {\n  font-variant-numeric: tabular-nums;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__progress progress {\n  appearance: none;\n  width: 100%;\n  height: .45rem;\n  border: 0;\n  border-radius: 999px;\n  background: var(--mbs-neutral);\n  color: var(--mbs-gold);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__progress progress::-webkit-progress-bar {\n  border-radius: 999px;\n  background: var(--mbs-neutral);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__progress progress::-webkit-progress-value {\n  border-radius: 999px;\n  background: var(--mbs-gold);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__progress progress::-moz-progress-bar {\n  border-radius: 999px;\n  background: var(--mbs-gold);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__options {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));\n  gap: .7rem;\n  margin-top: 1.45rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.45rem minmax(0, 1fr) 1.05rem;\n  align-items: center;\n  gap: .7rem;\n  min-height: 4.8rem;\n  padding: .75rem .85rem;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n  background: var(--mbs-white);\n  color: var(--mbs-ink);\n  text-align: start;\n  cursor: pointer;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option:hover,\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option.is-selected {\n  border-color: var(--mbs-signal);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option.is-selected {\n  background: var(--mbs-signal-soft);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option:focus-within {\n  outline: 2px solid var(--mbs-signal);\n  outline-offset: 2px;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option input {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  margin: 0;\n  opacity: 0;\n  cursor: pointer;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option-copy {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option-copy strong {\n  display: block;\n  color: var(--mbs-green);\n  font-size: 1rem;\n  line-height: 1.25;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option-copy small {\n  display: block;\n  margin-top: .18rem;\n  color: var(--mbs-muted);\n  font-size: .84rem;\n  line-height: 1.35;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__radio {\n  width: 1.05rem;\n  height: 1.05rem;\n  border: 1px solid #72847a;\n  border-radius: 50%;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .is-selected .mbpg__radio {\n  border-color: var(--mbs-signal);\n  background: var(--mbs-signal);\n  box-shadow: inset 0 0 0 .19rem var(--mbs-signal-soft);\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__actions--between {\n  justify-content: space-between;\n  padding: 1.02rem 0 0;\n  border: 0;\n  border-top: 1px solid var(--mbs-line);\n  border-radius: 0;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__icon {\n  display: grid;\n  width: 2.45rem;\n  height: 2.45rem;\n  place-items: center;\n  border-radius: .55rem;\n  background: var(--mbpg-icon-bg, var(--mbs-neutral));\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__svg-icon {\n  display: block;\n  width: 1.9rem;\n  height: 1.9rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__loading-state {\n  min-height: 16rem;\n  padding-block: 3rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__loading-icon {\n  margin-bottom: .95rem;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] :is(.mbpg__eyebrow, .mbpg__match-label) {\n  display: inline-block;\n  margin: 0 0 .6rem;\n  color: var(--mbs-signal);\n  font-size: .8rem;\n  font-weight: 750;\n  letter-spacing: normal;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__result-summary, .mbpg__notice) {\n  display: flex;\n  align-items: flex-start;\n  gap: .7rem;\n  margin-block: 1.18rem;\n  padding: .8rem 1rem;\n  background: var(--mbs-signal-soft);\n  border-radius: var(--mbs-control-radius);\n  overflow-wrap: anywhere;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__result-summary strong {\n  display: block;\n  margin-bottom: .1rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__notice-icon {\n  flex: none;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__featured-product {\n  display: grid;\n  grid-template-columns: minmax(0, .72fr) minmax(0, 1.28fr);\n  align-items: start;\n  overflow: hidden;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-media {\n  display: grid;\n  min-width: 0;\n  place-items: start center;\n  align-self: stretch;\n  padding: clamp(.65rem, 3cqi, 2rem);\n  background: var(--mbs-neutral);\n  isolation: isolate;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-media img {\n  display: block;\n  width: min(100%, 24rem);\n  height: auto;\n  aspect-ratio: 1;\n  object-fit: contain;\n  mix-blend-mode: multiply;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-placeholder .mbpg__svg-icon {\n  width: 76px;\n  height: 76px;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-copy {\n  min-width: 0;\n  padding: clamp(1rem, 2.45cqi, 2rem);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-title {\n  color: var(--mbs-green);\n  font: 750 clamp(1.34rem, 3.15cqi, 2rem)/1.12 var(--mbs-type);\n  letter-spacing: -.023em;\n  overflow-wrap: anywhere;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__product-title, .mbpg__alternative-copy) a {\n  color: inherit;\n  text-decoration: none;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__product-title, .mbpg__alternative-copy) a:hover {\n  text-decoration: underline;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-summary {\n  margin: .72rem 0;\n  color: var(--mbs-muted);\n  font-size: .95rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__price-line, .mbpg__trust-badges) {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: .35rem .7rem;\n  margin-top: .63rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__price-line {\n  font-size: .93rem;\n  font-weight: 750;\n  color: var(--mbs-price);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__price {\n  font-size: var(--mbs-price-size, 1.3rem);\n  font-weight: 800;\n  font-variant-numeric: tabular-nums;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative .mbpg__price {\n  font-size: 1.02rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__purchase-actions {\n  gap: .55rem;\n  margin: .95rem 0 1.12rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__availability {\n  padding: .2rem .43rem;\n  border-radius: .3rem;\n  background: var(--mbs-neutral);\n  color: var(--mbs-muted);\n  font-size: .78rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__availability.is-in {\n  background: var(--mbs-signal-soft);\n  color: var(--mbs-signal);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__availability.is-out {\n  background: #faede8;\n  color: var(--mbs-danger);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__trust-badges {\n  font-size: .8rem;\n  color: var(--mbs-muted);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__trust-badges > span {\n  padding: .17rem .4rem;\n  border: 1px solid var(--mbs-line);\n  border-radius: .28rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__lab-link, .mbpg__alternative-link) {\n  color: var(--mbs-signal);\n  text-underline-offset: .15em;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__why {\n  margin: .8rem 0;\n  padding: .72rem .8rem;\n  border-inline-start: 3px solid var(--mbs-gold);\n  background: var(--mbs-neutral);\n  font-size: .91rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__why, .mbpg__details-content) ul {\n  margin: .35rem 0 0;\n  padding-inline-start: 1.15rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbs-table {\n  width: 100%;\n  margin-block: .9rem;\n  font-size: .86rem;\n  overflow-wrap: anywhere;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbs-table :is(td, th) {\n  padding: .42rem .52rem;\n  text-align: start;\n  vertical-align: top;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__table-scroll table {\n  min-width: 28rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__details, .mbpg__compare) {\n  border-block: 1px solid var(--mbs-line);\n  padding: .35rem 0;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__details, .mbpg__compare) summary {\n  display: list-item;\n  padding: .33rem .35rem;\n  min-height: 44px;\n  color: var(--mbs-green);\n  font-size: .91rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__details-content {\n  padding: .3rem .6rem .65rem;\n  font-size: .9rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__warning-list {\n  color: var(--mbs-danger);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative-title {\n  margin-top: 1.65rem;\n  color: var(--mbs-green);\n  font-size: 1.24rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternatives {\n  margin: .45rem 0 1.2rem;\n  border-block-start: 1px solid var(--mbs-line);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative {\n  display: grid;\n  grid-template-columns: 3.4rem minmax(0, 1fr) minmax(0, auto) auto;\n  align-items: center;\n  gap: .65rem .82rem;\n  padding: .68rem 0;\n  border-bottom: 1px solid var(--mbs-line);\n  overflow-wrap: anywhere;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative-media {\n  display: grid;\n  place-items: center;\n  width: 3.4rem;\n  height: 3.4rem;\n  overflow: hidden;\n  border-radius: .37rem;\n  background: var(--mbs-neutral);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative-media img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative-copy small,\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__next-tools span {\n  display: block;\n  color: var(--mbs-muted);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative-link {\n  display: inline-flex;\n  align-items: center;\n  min-height: 44px;\n  font-size: .87rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__next-tools {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: .65rem 1rem;\n  margin-block: 1rem;\n  padding: .8rem 1rem;\n  background: var(--mbs-neutral);\n  border-radius: var(--mbs-control-radius);\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .tldr-box {\n  margin: 0;\n  padding: .7rem .8rem;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n  background: var(--mbs-white);\n  color: var(--mbs-muted);\n  font-size: .81rem;\n}\n\n@container mbpg (max-width: 43rem) {\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-layout,\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__featured-product {\n    grid-template-columns: minmax(0, 1fr);\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-media {\n    grid-template-columns: minmax(0, 6.9rem) minmax(0, 8.35rem) minmax(0, 6.9rem);\n    justify-content: center;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-media img {\n    width: min(100%, 14rem);\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-media {\n    min-height: 7rem;\n  }\n}\n\n@container mbpg (max-width: 32rem) {\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-media {\n    padding-block: .52rem;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-footer {\n    padding-block: .72rem .8rem;\n  }\n\n  :is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__steps {\n    display: grid !important;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: .38rem .55rem;\n    font-size: .88rem;\n    line-height: 1.28;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__steps svg {\n    flex-shrink: 0;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__options {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr);\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__option {\n    grid-template-columns: 2.15rem minmax(0, 1fr) .95rem;\n    padding: .65rem;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__icon {\n    width: 2.15rem;\n    height: 2.15rem;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative {\n    grid-template-columns: 3.4rem minmax(0, 1fr) auto;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative .mbpg__price-line {\n    grid-column: 2 / -1;\n    grid-row: 2;\n    margin: 0;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative-link {\n    grid-row: 1;\n    grid-column: 3;\n  }\n\n  :is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__actions--between {\n    display: grid;\n    grid-template-columns: minmax(3.75rem, auto) minmax(0, 1fr);\n    gap: .55rem;\n  }\n\n  :is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__actions--sticky {\n    position: var(--mbs-dock-position, sticky);\n    z-index: 4;\n    bottom: var(--mbs-safe-bottom, env(safe-area-inset-bottom, 0px));\n    margin-inline: calc(-1 * clamp(1.15rem, 4.3cqi, 3.2rem));\n    padding: .55rem clamp(1.15rem, 4.3cqi, 3.2rem);\n    border: 1px solid var(--mbs-line);\n    border-radius: var(--mbs-radius);\n    background: var(--mbs-white);\n    box-shadow: 0 -4px 15px rgb(21 54 43 / 6%);\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__option {\n    scroll-margin-block-end: 4.5rem;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__purchase-actions {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n\n@container mbpg (max-width: 22rem) {\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-copy {\n    padding-inline: 1rem;\n  }\n\n  :is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__intro .mbpg__title {\n    font-size: 1.77rem !important;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-action {\n    gap: .55rem;\n  }\n\n  :is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__intro .mbpg__button {\n    padding-inline: .65rem;\n    font-size: .9rem;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-action .mbs-icon {\n    display: none;\n  }\n\n  :is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__steps {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n";
    document.head.appendChild(style);
  }

  function normalizedText(element) {
    return (element?.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function findBenefitGroup(scope = document) {
    const root = scope?.querySelectorAll ? scope : document;
    const elements = Array.from(root.querySelectorAll('a,h1,h2,h3,h4,strong,p,span,div,li,section,article'));

    function findSmallest(predicate) {
      const found = elements.filter((element) => predicate(normalizedText(element)));
      found.sort((a, b) => normalizedText(a).length - normalizedText(b).length);
      return found[0] || null;
    }

    const quality = findSmallest((text) =>
      text.includes('kvalitné suroviny') || text.includes('kvalitne suroviny') ||
      (text.includes('bio') && text.includes('vegan') && text.includes('halal') && text.includes('gmp')) ||
      text.includes('kvalita bez kompromisov') || text.includes('kvalita a transparentné zloženie')
    );

    const transparency = findSmallest((text) =>
      text.includes('transparentné zloženie') || text.includes('transparentne zlozenie') ||
      text.includes('transparentné účinné dávky') || text.includes('kvalita a transparentné zloženie')
    );

    const laboratory = findSmallest((text) =>
      text.includes('laboratórne overujeme') || text.includes('laboratorne overujeme') ||
      text.includes('laboratórne testované') || text.includes('laboratorne testovane')
    );

    const anchors = [quality, transparency, laboratory].filter(Boolean);
    if (anchors.length < 2) return null;

    let node = anchors[0];
    while (node && node !== document.body) {
      if (anchors.every((anchor) => node.contains(anchor))) return node;
      node = node.parentElement;
    }
    return null;
  }

  function createHomepageRoot() {
    const existing = document.querySelector(ROOT_SELECTOR);
    if (existing) return existing;

    const root = document.createElement('section');
    root.id = cfg.homepageMountId || 'mybears-product-guide-homepage';
    root.setAttribute('data-mybears-product-guide', '');
    root.setAttribute('data-mbpg-auto', 'homepage');
    root.setAttribute('aria-label', 'Sprievodca výberom produktov MyBears');

    const customBefore = safeQuery(cfg.homepageInsertBeforeSelector);
    if (customBefore?.parentNode) {
      customBefore.parentNode.insertBefore(root, customBefore);
      return root;
    }

    const customAfter = safeQuery(cfg.homepageInsertAfterSelector);
    if (customAfter?.parentNode) {
      customAfter.parentNode.insertBefore(root, customAfter.nextSibling);
      return root;
    }

    const main = safeQuery(cfg.homepageMainSelector) || document.body;
    const benefitsSection = safeQuery('.section.lrs.bic-hdln, .bic-hdln');
    const recommendedSection = safeQuery('.section.lrs.bic-topoffer, .bic-topoffer');

    if (
      benefitsSection?.parentNode === main &&
      recommendedSection?.parentNode === main
    ) {
      main.insertBefore(recommendedSection, benefitsSection.nextSibling);
      main.insertBefore(root, recommendedSection.nextSibling);
      return root;
    }

    const benefitGroup = findBenefitGroup(document);
    if (benefitGroup?.parentNode) {
      benefitGroup.parentNode.insertBefore(root, benefitGroup.nextSibling);
      return root;
    }

    main.appendChild(root);
    return root;
  }

  function introPhoto(path, fallback) {
    const configured = window.MBPG_CONFIG?.productImages?.[path];
    const source = typeof configured === 'string' && configured ? configured : fallback;
    return source.replace(/[&<>"']/g, (character) => '&#' + character.charCodeAt(0) + ';');
  }

  function renderIntro(root) {
    root.classList.add('mbpg');
    root.setAttribute('data-mbpg-shell', VERSION);
    root.setAttribute('data-mbpg-design', 'gate3');
    root.innerHTML = `
      <section class="mbpg__shell mbpg__intro" aria-labelledby="mbpg-shell-title">
        <div class="mbpg__intro-layout">
          <div class="mbpg__intro-copy">
            <p class="mbpg__intro-label">Produktový sprievodca MyBears</p>
            <h2 class="mbpg__title" id="mbpg-shell-title">Pomôžeme vám vybrať vhodný produkt</h2>
            <p class="mbpg__lead">Povedzte nám, na čo sa chcete zamerať a aká forma vám vyhovuje. Odporučíme vhodné produkty MyBears a vysvetlíme prečo.</p>
            <div class="mbpg__intro-action">
              <button class="mbpg__button mbpg__button--primary mbs-button mbs-button--primary" type="button" data-mbpg-shell-start><span>Nájsť vhodný produkt</span><svg class="mbs-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12h14m-5-5 5 5-5 5"/></svg></button>
              <span class="mbpg__time">Približne 1 minúta</span>
            </div>
            <p class="mbpg__shell-status" role="status" data-mbpg-shell-status hidden></p>
          </div>
          <figure class="mbpg__intro-media">
            <img class="mbpg__intro-image mbpg__intro-image--magnesium" src="${introPhoto("/p/horcik-chelat-bisglycinat-vitamin-b6-p5p-doplnok-stravy", "https://mybears.s27.cdn-upgates.com/_cache/5/9/59691da0f713abd44dcd9c7af3ec0195-horcik-chelat-b6-p5p.jpg")}" alt="Horčík MyBears" loading="lazy" decoding="async"><img class="mbpg__intro-image mbpg__intro-image--collagen" src="${introPhoto("/p/beauty-kolagen", "https://mybears.s27.cdn-upgates.com/_cache/f/0/f077c98879dd7e219a77d4a48a79b114-beauty-collagen-na-vlasy-nehty-a-plet.jpg")}" alt="Beauty kolagen MyBears" loading="lazy" decoding="async"><img class="mbpg__intro-image mbpg__intro-image--microbiome" src="${introPhoto("/p/gumove-medvediky-zdrava-crevna-mikroflora", "https://mybears.s27.cdn-upgates.com/_cache/5/1/5137f7e7363e968ad9835accc3ab9b45-zdrava-strevni-mikroflora-probiotika-gumove-bonbony-bez-cukru.jpg")}" alt="Zdravá črevná mikroflóra MyBears" loading="lazy" decoding="async">
          </figure>
        </div>
        <div class="mbpg__intro-footer">
          <ul class="mbpg__steps" aria-label="Ako sprievodca funguje">
            <li><svg class="mbs-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6h14M5 12h14M5 18h14M9 4v4m6 2v4m-5 2v4"/></svg> Zvolíte si zameranie</li>
            <li><svg class="mbs-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4 4L19 7"/></svg> Upresníte preferencie</li>
            <li><svg class="mbs-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h18l-2 10H5L3 9Zm5 0 4-5 4 5m-6 3v4m4-4v4"/></svg> Získate odporúčanie</li>
          </ul>
          <p class="mbpg__privacy"><strong>Vaše odpovede zostávajú iba v tomto sprievodcovi.</strong> Odporúčanie vychádza z parametrov produktov a vašich preferencií. Nevyhodnocuje zdravotný stav ani nenahrádza konzultáciu s lekárom alebo lekárnikom.</p>
        </div>
      </section>`;
  }

  let corePromise = null;

  function loadCore() {
    if (window.MyBearsProductGuide?.boot) return Promise.resolve(window.MyBearsProductGuide);
    if (corePromise) return corePromise;

    corePromise = new Promise((resolve, reject) => {
      if (!CORE_URL) return reject(new Error('Nedá sa odvodiť URL core súboru.'));

      // Core je pôvodná plná SK verzia. Pri lazy načítaní nechceme,
      // aby si sama vytvárala ďalší homepage root; existujúci shell prevezme boot().
      window.MBPG_CONFIG = Object.assign({}, window.MBPG_CONFIG || {}, {
        autoMountHomepage: false
      });

      const script = document.createElement('script');
      script.src = CORE_URL;
      script.async = true;
      script.setAttribute('data-mbpg-core', 'lazy');
      script.onload = () => window.MyBearsProductGuide?.boot
        ? resolve(window.MyBearsProductGuide)
        : reject(new Error('Core sa načítal, ale API nie je dostupné.'));
      script.onerror = () => {
        script.remove();
        reject(new Error('Core JS sa nepodarilo načítať.'));
      };
      document.head.appendChild(script);
    });
    corePromise = corePromise.catch((error) => {
      corePromise = null;
      throw error;
    });
    return corePromise;
  }

  async function activate(root, button) {
    if (button.dataset.loading === '1') return;
    button.dataset.loading = '1';
    button.disabled = true;
    const buttonLabel = button.querySelector('span');
    const status = root.querySelector('[data-mbpg-shell-status]');
    if (status) status.hidden = true;
    const originalText = buttonLabel.textContent;
    buttonLabel.textContent = 'Načítavam sprievodcu…';

    try {
      const api = await loadCore();
      const guides = api.boot(document);
      const guide = guides.find((item) => item?.root === root) || guides[0];
      if (!guide || typeof guide.start !== 'function') throw new Error('Sprievodcu sa nepodarilo inicializovať.');
      guide.start();
    } catch (error) {
      console.error('[MyBears Product Guide]', error);
      button.dataset.loading = '0';
      button.disabled = false;
      buttonLabel.textContent = originalText;
      if (status) {
        status.hidden = false;
        status.textContent = 'Sprievodcu sa nepodarilo načítať. Skúste to znova.';
      }
      button.focus({ preventScroll: true });
    }
  }

  function bootShell() {
    if (!isHomepage()) return;
    injectShellStyles();
    const root = createHomepageRoot();
    if (!root || root.getAttribute('data-mbpg-shell') === VERSION || root.hasAttribute('data-mbpg-ready')) return;
    renderIntro(root);

    root.addEventListener('click', (event) => {
      const button = event.target.closest('[data-mbpg-shell-start]');
      if (!button || !root.contains(button)) return;
      activate(root, button);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootShell, { once: true });
  } else {
    bootShell();
  }
})();
