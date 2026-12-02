(function () {
    'use strict';

    function initMyBearsHomepageTools() {
        if (
            window.location.pathname !== '/' ||
            !window.location.hostname.endsWith('mybears.sk')
        ) {
            return;
        }

        if (document.getElementById('mybears-smart-tools')) {
            return;
        }

        const targetHeading = Array.from(document.querySelectorAll('h1')).find(function (heading) {
            return heading.textContent.trim() === 'Doplnky, ktoré chceme sami užívať';
        });

        if (!targetHeading) {
            console.warn('MyBears SK: H1 pre vloženie bloku nástrojov nebol nájdený.');
            return;
        }

        const philosophySection = targetHeading.closest('.bic-hptxt');

        if (!philosophySection) {
            console.warn('MyBears SK: Sekcia filozofie .bic-hptxt nebola nájdená.');
            return;
        }

        if (!document.getElementById('mybears-smart-tools-styles')) {
            const style = document.createElement('style');
            style.id = 'mybears-smart-tools-styles';
            style.textContent = ":where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) {\n  --mbs-ink: #172820;\n  --mbs-green: #15362b;\n  --mbs-gold: #dbc442;\n  --mbs-gold-soft: #f9f6e8;\n  --mbs-paper: #fff;\n  --mbs-neutral: #f5f6f5;\n  --mbs-white: #fff;\n  --mbs-line: #dce2de;\n  --mbs-muted: #526158;\n  --mbs-cart: #2dbd69;\n  --mbs-cart-hover: #27ae60;\n  --mbs-cart-active: #229e56;\n  --mbs-gold-hover: #e5d05d;\n  --mbs-price: #145633;\n  --mbs-signal: #216747;\n  --mbs-signal-soft: #e8f2ea;\n  --mbs-danger: #9c362d;\n  --mbs-danger-soft: #fceeea;\n  --mbs-radius: 14px;\n  --mbs-control-radius: 8px;\n  --mbs-type: Arial, Helvetica, sans-serif;\n  --mbs-heading-lg: clamp(2.15rem, 4.1vw, 3.4rem);\n  --mbs-heading-md: clamp(1.6rem, 3vw, 2.45rem);\n  --mbs-price-size: clamp(1.18rem, 1.8vw, 1.55rem);\n  --mbs-safe-bottom: max(.45rem, env(safe-area-inset-bottom, 0px));\n}\n\nbody:has(.cookies.CA:not(.hidden):not([hidden]):not(.d-none):not([aria-hidden=\"true\"]), .cookies-modal.show)\n  :where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) {\n  --mbs-dock-position: static;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-icon {\n  width: 1.15em;\n  height: 1.15em;\n  flex: none;\n  display: inline-block;\n  vertical-align: middle;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter) {\n  min-height: 44px;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n  background: var(--mbs-white);\n  color: var(--mbs-ink);\n  padding: .6rem .88rem;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: .5rem;\n  font: 700 .935rem/1.2 var(--mbs-type);\n  text-decoration: none;\n  cursor: pointer;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary {\n  background: var(--mbs-gold);\n  border-color: var(--mbs-gold);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase {\n  background: var(--mbs-cart);\n  border-color: var(--mbs-cart);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter):hover { border-color: var(--mbs-signal); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary:hover:not(:disabled) { background: var(--mbs-gold-hover); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase:hover:not(:disabled) { background: var(--mbs-cart-hover); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase:active:not(:disabled) { background: var(--mbs-cart-active); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary:active:not(:disabled) { background: #d4bb35; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button:not(.mbs-button--primary, .mbs-button--purchase):active:not(:disabled) { background: var(--mbs-neutral); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter):is(:disabled,[aria-disabled=\"true\"]) {\n  color: var(--mbs-muted);\n  background: var(--mbs-neutral);\n  border-color: var(--mbs-line);\n  cursor: default;\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter, .mbs-choice, .mbs-input, .mbs-scroll):focus-visible {\n  outline: 2px solid var(--mbs-signal);\n  outline-offset: 3px;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-tab[aria-selected=\"true\"], .mbs-filter[aria-pressed=\"true\"], .mbs-choice[aria-pressed=\"true\"]) {\n  border-color: var(--mbs-green);\n  background: var(--mbs-signal-soft);\n  color: var(--mbs-green);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-input {\n  width: 100%;\n  min-height: 44px;\n  padding: .65rem .82rem;\n  font: 1rem/1.3 var(--mbs-type);\n  color: var(--mbs-ink);\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-surface, .mbs-product, .mbs-choice) {\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-choice { min-height: 64px; padding: .8rem 1rem; text-align: left; font: inherit; cursor: pointer; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-notice { padding: .84rem 1rem; color: var(--mbs-green); background: var(--mbs-signal-soft); border-radius: var(--mbs-control-radius); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-notice--error { color: var(--mbs-danger); background: var(--mbs-danger-soft); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-empty { padding: 1rem; background: var(--mbs-neutral); border: 1px dashed var(--mbs-line); border-radius: var(--mbs-radius); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-switch { display: inline-flex; gap: .6rem; min-height: 44px; align-items: center; cursor: pointer; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-switch input { accent-color: var(--mbs-signal); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-progress { display: block; width: 100%; height: .75rem; accent-color: var(--mbs-gold); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-price { color: var(--mbs-price); font-size: var(--mbs-price-size); font-weight: 750; font-variant-numeric: tabular-nums; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-mobile-panel {\n  padding: .6rem .7rem;\n  color: var(--mbs-ink);\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-scroll { max-width: 100%; overflow: auto; overscroll-behavior-inline: contain; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table { width: 100%; border-collapse: separate; border-spacing: 0; color: var(--mbs-ink); background: var(--mbs-white); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table :is(th, td) { padding: .65rem .78rem; border-block-end: 1px solid var(--mbs-line); text-align: start; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table thead th { background: var(--mbs-neutral); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-dialog { max-width: min(calc(100% - 2rem), 32rem); padding: 1.4rem; border: 1px solid var(--mbs-line); border-radius: var(--mbs-radius); color: var(--mbs-ink); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-dialog::backdrop { background: #18282073; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading { display: inline-flex; align-items: center; gap: .55rem; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading::before { content: \"\"; width: .9rem; height: .9rem; border: 2px solid var(--mbs-line); border-top-color: var(--mbs-signal); border-radius: 50%; animation: mbs-turn .85s linear infinite; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-chip {\n  display: inline-grid; place-items: center; flex: none; width: 3rem; height: 3rem;\n  border-radius: .65rem; background: var(--mbpg-icon-bg, var(--mbs-neutral));\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon { display: block; width: 2rem; height: 2rem; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-fill { fill: var(--mbpg-icon-fill,#73a785); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-fill2 { fill: var(--mbpg-icon-fill2,#c8ddce); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent { fill: var(--mbpg-icon-accent,var(--mbs-gold)); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.2; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent-fill { fill: var(--mbpg-icon-accent,var(--mbs-gold)); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-paper { fill: white; opacity: .92; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-line { fill: none; stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-line-fill { fill: var(--mbpg-icon-line,#3c704d); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon :is(.mbpg__art-accent-line, .mbpg__art-danger-line, .mbpg__art-paper-line, .mbpg__art-success-line) { fill: none; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent-line { stroke: var(--mbpg-icon-accent,var(--mbs-gold)); stroke-width: 3; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-danger-line { stroke: var(--mbpg-icon-danger,#c94f4f); stroke-width: 5; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-paper-line { stroke: white; stroke-width: 5; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-success-line { stroke: var(--mbs-signal); stroke-width: 4; }\n@keyframes mbs-turn { to { transform: rotate(1turn); } }\n@media (prefers-reduced-motion: reduce) {\n  :where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading::before { animation: none; }\n}\n\n#mybears-smart-tools.mbhub-gate4 {\n  container: mbhub / inline-size;\n  width: min(1120px, calc(100% - 2rem));\n  margin: clamp(2.25rem, 5vw, 4.2rem) auto;\n  color: var(--mbs-ink);\n  font: 400 1rem/1.53 var(--mbs-type);\n  text-align: start;\n}\n\n.mbhub-gate4,\n.mbhub-gate4 * {\n  box-sizing: border-box;\n}\n\n#mybears-smart-tools.mbhub-gate4 :is(h2, h3, p) {\n  margin: 0;\n  text-align: start;\n}\n\n#mybears-smart-tools.mbhub-gate4 :is(h2, h3)::before,\n#mybears-smart-tools.mbhub-gate4 :is(h2, h3)::after {\n  content: none;\n}\n\n.mbhub-gate4 .mb-tools-head {\n  display: grid;\n  grid-template-columns: minmax(0, .87fr) minmax(0, 1.13fr);\n  align-items: end;\n  gap: .3rem 2rem;\n  margin-bottom: clamp(1.05rem, 2.4cqi, 1.65rem);\n  padding-inline-start: clamp(.85rem, 1.65cqi, 1.2rem);\n  border-inline-start: 4px solid var(--mbs-gold);\n}\n\n.mbhub-gate4 .mb-tools-eyebrow {\n  grid-area: 1 / 1;\n  color: var(--mbs-signal);\n  font-weight: 700;\n  font-size: .79rem;\n}\n\n#mybears-smart-tools.mbhub-gate4 .mb-tools-head h2 {\n  grid-area: 2 / 1;\n  color: var(--mbs-green);\n  font: 750 clamp(1.88rem, 4.2cqi, 2.9rem)/1.07 var(--mbs-type) !important;\n  letter-spacing: -.038em;\n}\n\n#mybears-smart-tools.mbhub-gate4 .mb-tools-head p {\n  grid-area: 1 / 2 / 3;\n  color: var(--mbs-muted);\n  font: 400 clamp(.95rem, 1.55cqi, 1.05rem)/1.48 var(--mbs-type);\n}\n\n.mbhub-gate4 .mb-tools-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: clamp(.65rem, 1.65cqi, 1.1rem);\n}\n\n.mbhub-gate4 .mb-tool-card {\n  display: grid;\n  grid-template-rows: auto auto 1fr auto;\n  justify-items: start;\n  gap: .62rem;\n  min-width: 0;\n  padding: clamp(1rem, 2.05cqi, 1.55rem);\n}\n\n.mbhub-gate4 .mb-tool-card:focus-within {\n  border-color: var(--mbs-signal);\n}\n\n#mybears-smart-tools.mbhub-gate4 .mb-tool-card h3 {\n  color: var(--mbs-green);\n  font: 750 clamp(1.1rem, 1.91cqi, 1.4rem)/1.17 var(--mbs-type) !important;\n  letter-spacing: -.022em;\n  overflow-wrap: anywhere;\n}\n\n#mybears-smart-tools.mbhub-gate4 .mb-tool-card p,\n#mybears-smart-tools.mbhub-gate4 .mb-tools-footer p {\n  color: var(--mbs-muted);\n  font: 400 .94rem/1.5 var(--mbs-type);\n}\n\n.mbhub-gate4 .mb-tools-button {\n  margin-top: .18rem;\n  white-space: normal;\n  text-align: start;\n}\n\n.mbhub-gate4 .mb-tools-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: .65rem 1rem;\n  margin-top: .75rem;\n  padding: .8rem clamp(.85rem, 2.05cqi, 1.55rem);\n  border-radius: var(--mbs-radius);\n  background: var(--mbs-neutral);\n}\n\n.mbhub-gate4 .mb-tools-footer strong {\n  color: var(--mbs-green);\n}\n\n@container mbhub (max-width: 42rem) {\n  .mbhub-gate4 .mb-tools-grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n\n  .mbhub-gate4 .mb-tools-head {\n    display: flex;\n    flex-direction: column;\n    align-items: stretch;\n    gap: .47rem;\n  }\n\n  .mbhub-gate4 .mb-tool-card {\n    grid-template-columns: 2.65rem minmax(0, 1fr);\n    grid-template-rows: auto;\n    column-gap: .7rem;\n  }\n\n  .mbhub-gate4 .mb-tool-card .mbs-theme-chip {\n    grid-row: span 2;\n    width: 2.65rem;\n    height: 2.65rem;\n  }\n\n  .mbhub-gate4 .mb-tool-card .mb-tools-button {\n    grid-column: 2;\n  }\n}\n\n@container mbhub (max-width: 19rem) {\n  .mbhub-gate4 .mb-tool-card .mb-tools-button {\n    grid-column: 1 / -1;\n  }\n}\n";
            document.head.appendChild(style);
        }

        const toolsHtml = `
            <section id="mybears-smart-tools" class="mbhub-gate4 mbs-tool" data-mbhub-version="2.0.0-sk-gate4.1" aria-labelledby="mybears-smart-tools-title">
                <div class="mb-tools-head">
                    <span class="mb-tools-eyebrow">MyBears nástroje</span>
                    <h2 id="mybears-smart-tools-title">Vyberte si rozumne</h2>
                    <p>
                        Porovnajte produkty, skontrolujte ich kombináciu alebo si zostavte vlastný balíček.
                        Naše nástroje vám pomôžu urobiť si vo výbere jasno.
                    </p>
                </div>

                <div class="mb-tools-grid">
                    <article class="mb-tool-card mbs-surface">
                        <span class="mbs-theme-chip" aria-hidden="true" style="--mbpg-icon-bg:#F7F3FC;--mbpg-icon-line:#6650A4;--mbpg-icon-fill:#8D78C4;--mbpg-icon-fill2:#B6A7DD;--mbpg-icon-accent:#DBC442;--mbpg-icon-danger:#c94f4f"><svg class="mbs-theme-icon" viewBox="0 0 64 64" focusable="false"><path class="mbpg__art-fill" d="m32 6 25 13-25 13L7 19z"/><path class="mbpg__art-fill2" d="m7 31 25 13 25-13v10L32 54 7 41z"/><path class="mbpg__art-accent-fill" d="m7 23 25 13 25-13v7L32 43 7 30z"/><path class="mbpg__art-line" d="m7 19 25 13 25-13"/></svg></span>
                        <h3>Porovnať produkty</h3>
                        <p>Porovnajte zloženie, množstvo účinných látok a ďalšie vlastnosti produktov prehľadne vedľa seba.</p>
                        <a href="/interaktivne-porovnanie-produktov"
                           class="mb-tools-button mbs-button mbs-button--primary"
                           title="Porovnať produkty">
                            <span>Porovnať produkty</span><svg class="mbs-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12h14m-5-5 5 5-5 5"/></svg>
                        </a>
                    </article>

                    <article class="mb-tool-card mbs-surface">
                        <span class="mbs-theme-chip" aria-hidden="true" style="--mbpg-icon-bg:#F1F8F3;--mbpg-icon-line:#227C4C;--mbpg-icon-fill:#50A771;--mbpg-icon-fill2:#BDE0C8;--mbpg-icon-accent:#DBC442;--mbpg-icon-danger:#c94f4f"><svg class="mbs-theme-icon" viewBox="0 0 64 64" focusable="false"><path class="mbpg__art-fill" d="M32 6 53 14v15c0 14-9 23-21 29C20 52 11 43 11 29V14z"/><path class="mbpg__art-fill2" d="M32 12v38c9-5 15-11 15-21V18z"/><rect class="mbpg__art-paper" x="28" y="20" width="8" height="24" rx="3"/><rect class="mbpg__art-paper" x="20" y="28" width="24" height="8" rx="3"/><path class="mbpg__art-accent-fill" d="m48 8 2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></svg></span>
                        <h3>Skontrolovať kombináciu</h3>
                        <p>Zistite, ktoré vitamíny, minerály a ďalšie účinné látky sa vo vybraných produktoch prekrývajú.</p>
                        <a href="/kontrola-prekrytia-ucinnych-latok"
                           class="mb-tools-button mbs-button mbs-button--primary"
                           title="Skontrolovať kombináciu">
                            <span>Skontrolovať kombináciu</span><svg class="mbs-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12h14m-5-5 5 5-5 5"/></svg>
                        </a>
                    </article>

                    <article class="mb-tool-card mbs-surface">
                        <span class="mbs-theme-chip" aria-hidden="true" style="--mbpg-icon-bg:#FFF5EC;--mbpg-icon-line:#9B5F1A;--mbpg-icon-fill:#D99043;--mbpg-icon-fill2:#F2C48F;--mbpg-icon-accent:#8BB28A;--mbpg-icon-danger:#c94f4f"><svg class="mbs-theme-icon" viewBox="0 0 64 64" focusable="false"><path class="mbpg__art-fill" d="m7 19 17-9 17 9-17 9z"/><path class="mbpg__art-fill2" d="M7 19v21l17 9V28z"/><path class="mbpg__art-accent-fill" d="M41 19v21l-17 9V28z"/><path class="mbpg__art-fill" d="m32 39 12-6 13 7-13 7z"/><path class="mbpg__art-fill2" d="M32 39v14l12 6V47z"/><path class="mbpg__art-accent-fill" d="M57 40v13l-13 6V47z"/></svg></span>
                        <h3>Zostaviť vlastný balíček</h3>
                        <p>Vyberte si viac produktov MyBears na jednom mieste a vytvorte si vlastnú kombináciu podľa svojich potrieb.</p>
                        <a href="/konfigurator-vlastneho-balicka"
                           class="mb-tools-button mbs-button mbs-button--primary"
                           title="Zostaviť vlastný balíček">
                            <span>Zostaviť vlastný balíček</span><svg class="mbs-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12h14m-5-5 5 5-5 5"/></svg>
                        </a>
                    </article>
                </div>

                <div class="mb-tools-footer">
                    <p><strong>Radšej hotové riešenie?</strong> Vyberte si už zostavenú kombináciu za zvýhodnenú cenu.</p>
                    <a href="/vyhodne-balenia-doplnkov-stravy"
                       class="mb-tools-button mbs-button"
                       title="Prehliadnuť výhodné balenia">
                        <span>Výhodné balenia</span><svg class="mbs-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12h14m-5-5 5 5-5 5"/></svg>
                    </a>
                </div>
            </section>
        `;

        philosophySection.insertAdjacentHTML('afterend', toolsHtml);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMyBearsHomepageTools, { once: true });
    } else {
        initMyBearsHomepageTools();
    }
})();
