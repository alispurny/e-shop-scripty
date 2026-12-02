/**
 * MyBears Product Guide 2.0.2 — produkčná samostatná verzia SK
 * Version: 2.0.2-sk
 * Product data verified: 2026-07-31
 * Guide UX/scoring updated: 2026-09-14
 *
 * INSTALLATION — HOMEPAGE BUILD
 * Load this file once, ideally before </body>. On the Czech homepage it creates
 * its own container and inserts it before the first product-list module:
 *      <script defer src="https://cdn.jsdelivr.net/gh/USER/REPO@v1.1.0/pruvodce-vyberem-produktu-cz.js"></script>
 *
 * A manually placed element is still supported and takes priority:
 *      <div id="mybears-product-guide" data-mybears-product-guide></div>
 *
 * OPTIONAL CONFIGURATION — define before loading this file:
 * window.MBPG_CONFIG = {
 *   analytics: false,
 *   maxResults: 3,
 *   availabilityCandidatePool: 6,
 *   preferInStock: true,
 *   liveHydrationTimeoutMs: 3500,
 *   enableLiveHydration: true,
 *   enableAddToCart: true,
 *   minimumGoalScore: 30,
 *   enableComparison: true,
 *   labAnalysesUrl: '/laboratorne-analyzy',
 *   overlapCheckerUrl: '/kontrola-prekrytia-ucinnych-latok',
 *   allProductsUrl: '/',
 *   siteOrigin: null,
 *   autoMountHomepage: true,
 *   homepagePathnames: ['/'],
 *   homepageInsertBeforeSelector: '',
 *   homepageInsertAfterSelector: ''
 * };
 *
 * No external dependencies. No cookies. No localStorage. No answer values are sent anywhere.
 */
(function () {
  'use strict';

  const VERSION = '2.0.2-sk-gate4.1';
  if (window.MyBearsProductGuide?.version === VERSION) return;
  const DATA_VERIFIED_AT = '2026-07-31';
  const GUIDE_UPDATED_AT = '2026-09-14';
  const ROOT_SELECTOR = '[data-mybears-product-guide], [data-mb-product-guide], #mybears-product-guide';
  const STYLE_ID = 'mbpg-complete-styles-v202-sk';
  const instances = new Map();
  const pageCache = new Map();
  let instanceCounter = 0;

  const DEFAULT_CONFIG = Object.freeze({
    analytics: false,
    maxResults: 3,
    availabilityCandidatePool: 6,
    preferInStock: true,
    liveHydrationTimeoutMs: 3500,
    minimumGoalScore: 30,
    enableLiveHydration: true,
    enableAddToCart: true,
    enableComparison: true,
    labAnalysesUrl: '/laboratorne-analyzy',
    overlapCheckerUrl: '/kontrola-prekrytia-ucinnych-latok',
    allProductsUrl: '/',
    siteOrigin: null,
    scrollOffset: 24,
    debug: false,
    autoMountHomepage: true,
    homepagePathnames: ['/'],
    homepageMountId: 'mybears-product-guide-homepage',
    homepageInsertBeforeSelector: '',
    homepageInsertAfterSelector: '',
    homepageMainSelector: 'main, [role="main"], #content, .content, .main' 
  });

  let runtimeConfig = mergeConfig(DEFAULT_CONFIG, window.MBPG_CONFIG || {});

  const GOAL_LABELS = Object.freeze({
    sleep: 'spánok a večerná rutina',
    calm: 'pokoj a psychická pohoda',
    focus: 'sústredenie a mentálny výkon',
    energy: 'energia a aktívny režim',
    immunity: 'imunita',
    beauty: 'vlasy, pokožka a nechty',
    mature_skin: 'starostlivosť o pleť 30+',
    digestion: 'trávenie a mikroflóra',
    sport: 'šport a fyzická výkonnosť',
    joints: 'kĺby a pohybový aparát',
    daily: 'každodenný základ',
    child_daily: 'vitamíny a omega-3 pre dieťa'
  });

  const FORM_LABELS = Object.freeze({
    gummies: 'gumené medvedíky',
    capsules: 'kapsuly',
    softgels: 'softgely',
    powder: 'prášok',
    mixed: 'kombinácia foriem'
  });


  /**
   * MyBears illustrated icon system — version 1.8.
   * Compact multi-colour SVG mini-illustrations created specifically for the guide.
   * They remain embedded in this one JavaScript file and do not load external assets.
   */
  const ICON_ILLUSTRATIONS = Object.freeze({"user":"<circle class=\"mbpg__art-fill2\" cx=\"32\" cy=\"20\" r=\"11\"/><path class=\"mbpg__art-fill\" d=\"M14 54c1.8-15 9-23 18-23s16.2 8 18 23z\"/><path class=\"mbpg__art-line\" d=\"M22 19c2.5-7 16.5-7 20 0M16 53c2-14 8-21 16-21s14 7 16 21\"/><circle class=\"mbpg__art-accent\" cx=\"45\" cy=\"16\" r=\"4\"/>","bear":"<circle class=\"mbpg__art-fill2\" cx=\"19\" cy=\"18\" r=\"9\"/><circle class=\"mbpg__art-fill2\" cx=\"45\" cy=\"18\" r=\"9\"/><rect class=\"mbpg__art-fill\" x=\"13\" y=\"14\" width=\"38\" height=\"39\" rx=\"18\"/><ellipse class=\"mbpg__art-paper\" cx=\"32\" cy=\"38\" rx=\"12\" ry=\"9\"/><circle class=\"mbpg__art-line-fill\" cx=\"25\" cy=\"30\" r=\"2.2\"/><circle class=\"mbpg__art-line-fill\" cx=\"39\" cy=\"30\" r=\"2.2\"/><path class=\"mbpg__art-line\" d=\"M28 42c2.5 2 5.5 2 8 0\"/><circle class=\"mbpg__art-accent\" cx=\"32\" cy=\"37\" r=\"2.7\"/>","family":"<circle class=\"mbpg__art-fill\" cx=\"25\" cy=\"20\" r=\"10\"/><circle class=\"mbpg__art-fill2\" cx=\"44\" cy=\"24\" r=\"8\"/><path class=\"mbpg__art-line\" d=\"M8 54c1-13 8-21 18-21s17 8 18 21M37 54c.8-10 5-16 12-16 4 0 7 2 9 5\"/><path class=\"mbpg__art-accent-fill\" d=\"M9 44c4-5 9-8 15-9-4 4-6 10-6 18H8z\"/>","moon":"<path class=\"mbpg__art-fill\" d=\"M42 43c-17 3-29-11-23-27 2-5 6-9 11-11-2 15 10 27 25 23-2 7-7 12-13 15z\"/><ellipse class=\"mbpg__art-fill2\" cx=\"28\" cy=\"49\" rx=\"18\" ry=\"6\"/><path class=\"mbpg__art-accent-fill\" d=\"m49 11 2 5 5 2-5 2-2 5-2-5-5-2 5-2zM43 28l1 3 3 1-3 1-1 3-1-3-3-1 3-1z\"/><path class=\"mbpg__art-line\" d=\"M30 5c-2 15 10 27 25 23\"/>","leaf-heart":"<path class=\"mbpg__art-fill2\" d=\"M32 53C17 49 10 40 9 27c10-1 18 3 23 13 5-10 13-14 23-13-1 13-8 22-23 26z\"/><path class=\"mbpg__art-fill\" d=\"M32 40c-10-8-11-18 0-30 11 12 10 22 0 30z\"/><circle class=\"mbpg__art-accent\" cx=\"32\" cy=\"28\" r=\"4\"/><path class=\"mbpg__art-line\" d=\"M32 39V53M12 29c8 2 14 7 20 14M52 29c-8 2-14 7-20 14\"/>","brain":"<path class=\"mbpg__art-fill2\" d=\"M27 10c-8-4-15 3-13 10-8 2-9 13-2 17-4 8 4 16 12 13 2 8 13 8 16 1V14c-2-5-8-7-13-4z\"/><path class=\"mbpg__art-fill\" d=\"M37 10c8-4 15 3 13 10 8 2 9 13 2 17 4 8-4 16-12 13-2 8-13 8-16 1V14c2-5 8-7 13-4z\"/><path class=\"mbpg__art-line\" d=\"M32 12v40M16 23c5-2 9 0 12 4M48 23c-5-2-9 0-12 4M17 39c4-3 8-3 11-1M47 39c-4-3-8-3-11-1\"/><circle class=\"mbpg__art-accent\" cx=\"22\" cy=\"31\" r=\"3\"/><circle class=\"mbpg__art-accent\" cx=\"43\" cy=\"31\" r=\"3\"/>","bolt":"<circle class=\"mbpg__art-fill2\" cx=\"42\" cy=\"13\" r=\"7\"/><path class=\"mbpg__art-fill\" d=\"M28 22 40 31l10-1 2 7-14 2-8-5-5 10 11 6-4 7-16-9 7-17-9 6-4-6z\"/><path class=\"mbpg__art-accent-line\" d=\"M8 18h16M5 25h12M8 47h9\"/><path class=\"mbpg__art-line\" d=\"m29 21 11 10 10-1M23 32 14 37M30 34l-5 10 11 6\"/>","shield":"<path class=\"mbpg__art-fill\" d=\"M32 6 53 14v15c0 14-9 23-21 29C20 52 11 43 11 29V14z\"/><path class=\"mbpg__art-fill2\" d=\"M32 12v38c9-5 15-11 15-21V18z\"/><rect class=\"mbpg__art-paper\" x=\"28\" y=\"20\" width=\"8\" height=\"24\" rx=\"3\"/><rect class=\"mbpg__art-paper\" x=\"20\" y=\"28\" width=\"24\" height=\"8\" rx=\"3\"/><path class=\"mbpg__art-accent-fill\" d=\"m48 8 2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"/>","sparkles":"<circle class=\"mbpg__art-fill2\" cx=\"31\" cy=\"33\" r=\"17\"/><path class=\"mbpg__art-fill\" d=\"m28 8 4 11 11 4-11 4-4 11-4-11-11-4 11-4z\"/><path class=\"mbpg__art-accent-fill\" d=\"m48 31 3 8 8 3-8 3-3 8-3-8-8-3 8-3zM16 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"/>","flower":"<circle class=\"mbpg__art-accent\" cx=\"32\" cy=\"32\" r=\"7\"/><ellipse class=\"mbpg__art-fill\" cx=\"32\" cy=\"15\" rx=\"8\" ry=\"13\"/><ellipse class=\"mbpg__art-fill2\" cx=\"49\" cy=\"32\" rx=\"13\" ry=\"8\"/><ellipse class=\"mbpg__art-fill\" cx=\"32\" cy=\"49\" rx=\"8\" ry=\"13\"/><ellipse class=\"mbpg__art-fill2\" cx=\"15\" cy=\"32\" rx=\"13\" ry=\"8\"/><path class=\"mbpg__art-line\" d=\"M32 22v20M22 32h20\"/>","digestion":"<path class=\"mbpg__art-fill\" d=\"M24 7v14c0 6 3 10 9 10 4 0 7-3 7-7V14c0-5 4-8 9-8h3v25c0 16-10 27-25 27C12 58 5 47 8 35c2-7 7-12 13-14\"/><path class=\"mbpg__art-fill2\" d=\"M16 42c8-3 17-1 23 5-5 6-13 8-21 5z\"/><path class=\"mbpg__art-accent-line\" d=\"M18 46c7 0 13 2 18 6\"/><path class=\"mbpg__art-line\" d=\"M24 7v14c0 6 3 10 9 10 4 0 7-3 7-7\"/>","dumbbell":"<rect class=\"mbpg__art-accent\" x=\"18\" y=\"27\" width=\"28\" height=\"10\" rx=\"5\"/><rect class=\"mbpg__art-fill\" x=\"9\" y=\"18\" width=\"11\" height=\"28\" rx=\"5\"/><rect class=\"mbpg__art-fill2\" x=\"44\" y=\"18\" width=\"11\" height=\"28\" rx=\"5\"/><rect class=\"mbpg__art-fill2\" x=\"4\" y=\"24\" width=\"7\" height=\"16\" rx=\"3\"/><rect class=\"mbpg__art-fill\" x=\"53\" y=\"24\" width=\"7\" height=\"16\" rx=\"3\"/><path class=\"mbpg__art-line\" d=\"M20 32h24\"/>","bone":"<path class=\"mbpg__art-fill2\" d=\"M20 12c-6-6-15 3-9 9l7 7 9-9zM44 52c6 6 15-3 9-9l-7-7-9 9z\"/><path class=\"mbpg__art-fill\" d=\"m23 20 21 21-8 8-21-21z\"/><circle class=\"mbpg__art-accent\" cx=\"32\" cy=\"32\" r=\"8\"/><circle class=\"mbpg__art-paper\" cx=\"32\" cy=\"32\" r=\"3\"/><path class=\"mbpg__art-line\" d=\"m23 20 21 21\"/>","sun":"<circle class=\"mbpg__art-fill\" cx=\"32\" cy=\"32\" r=\"15\"/><circle class=\"mbpg__art-accent\" cx=\"32\" cy=\"32\" r=\"7\"/><path class=\"mbpg__art-accent-line\" d=\"M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6\"/>","citrus":"<circle class=\"mbpg__art-fill\" cx=\"31\" cy=\"33\" r=\"23\"/><circle class=\"mbpg__art-paper\" cx=\"31\" cy=\"33\" r=\"17\"/><path class=\"mbpg__art-accent-line\" d=\"M31 16v17l15 9M31 33 16-9M31 33l-15 9M31 33 16-9\"/><path class=\"mbpg__art-fill2\" d=\"M40 9c7-6 14-4 18 2-6 5-12 5-18-2z\"/>","check-circle":"<circle class=\"mbpg__art-fill\" cx=\"32\" cy=\"32\" r=\"25\"/><path class=\"mbpg__art-paper-line\" d=\"m19 32 9 9 18-20\"/><path class=\"mbpg__art-accent-fill\" d=\"m50 8 2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"/>","pill":"<path class=\"mbpg__art-fill\" d=\"M14 17c7-7 18-7 25 0l8 8-25 25-8-8c-7-7-7-18 0-25z\"/><path class=\"mbpg__art-fill2\" d=\"m39 17 11 11c7 7 7 18 0 25s-18 7-25 0l-3-3 25-25z\"/><path class=\"mbpg__art-paper\" d=\"m24 28 12 12-5 5-12-12z\"/><path class=\"mbpg__art-line\" d=\"m22 50 25-25\"/>","spoon":"<ellipse class=\"mbpg__art-fill\" cx=\"20\" cy=\"20\" rx=\"13\" ry=\"16\"/><path class=\"mbpg__art-fill2\" d=\"M26 32 52 58c3 3 8-2 5-5L31 27z\"/><ellipse class=\"mbpg__art-paper\" cx=\"20\" cy=\"18\" rx=\"8\" ry=\"6\"/><circle class=\"mbpg__art-accent\" cx=\"18\" cy=\"17\" r=\"2\"/><circle class=\"mbpg__art-accent\" cx=\"24\" cy=\"20\" r=\"2\"/>","layers":"<path class=\"mbpg__art-fill\" d=\"m32 6 25 13-25 13L7 19z\"/><path class=\"mbpg__art-fill2\" d=\"m7 31 25 13 25-13v10L32 54 7 41z\"/><path class=\"mbpg__art-accent-fill\" d=\"m7 23 25 13 25-13v7L32 43 7 30z\"/><path class=\"mbpg__art-line\" d=\"m7 19 25 13 25-13\"/>","shuffle":"<path class=\"mbpg__art-fill\" d=\"M8 15h10c14 0 13 34 28 34h8l-6-6 4-4 12 12-12 12-4-4 6-6h-8C27 53 28 19 18 19H8z\"/><path class=\"mbpg__art-fill2\" d=\"M8 49h10c7 0 10-8 13-16l6 7c-4 8-9 13-19 13H8zM40 15h14l-6-6 4-4 12 12-12 12-4-4 6-6H40z\"/><circle class=\"mbpg__art-accent\" cx=\"11\" cy=\"17\" r=\"4\"/>","package":"<path class=\"mbpg__art-fill\" d=\"m8 20 24-12 24 12-24 13z\"/><path class=\"mbpg__art-fill2\" d=\"M8 20v28l24 12V33z\"/><path class=\"mbpg__art-accent-fill\" d=\"M56 20v28L32 60V33z\"/><path class=\"mbpg__art-paper\" d=\"m27 11 8-4 8 4-8 4z\"/><path class=\"mbpg__art-line\" d=\"M32 33v27\"/>","packages":"<path class=\"mbpg__art-fill\" d=\"m7 19 17-9 17 9-17 9z\"/><path class=\"mbpg__art-fill2\" d=\"M7 19v21l17 9V28z\"/><path class=\"mbpg__art-accent-fill\" d=\"M41 19v21l-17 9V28z\"/><path class=\"mbpg__art-fill\" d=\"m32 39 12-6 13 7-13 7z\"/><path class=\"mbpg__art-fill2\" d=\"M32 39v14l12 6V47z\"/><path class=\"mbpg__art-accent-fill\" d=\"M57 40v13l-13 6V47z\"/>","circle":"<circle class=\"mbpg__art-fill2\" cx=\"32\" cy=\"32\" r=\"24\"/><circle class=\"mbpg__art-paper\" cx=\"32\" cy=\"32\" r=\"13\"/><circle class=\"mbpg__art-fill\" cx=\"25\" cy=\"29\" r=\"5\"/><circle class=\"mbpg__art-accent\" cx=\"39\" cy=\"29\" r=\"5\"/><rect class=\"mbpg__art-line-fill\" x=\"25\" y=\"39\" width=\"14\" height=\"4\" rx=\"2\"/>","leaf":"<path class=\"mbpg__art-fill\" d=\"M56 8C34 8 16 19 11 41c15 5 34-1 45-18z\"/><path class=\"mbpg__art-fill2\" d=\"M12 44c13-12 25-20 38-26-9 10-18 21-25 35z\"/><path class=\"mbpg__art-line\" d=\"M8 57c11-19 25-32 42-39\"/>","sugar-off":"<path class=\"mbpg__art-paper\" d=\"m14 19 18-9 18 9-18 10z\"/><path class=\"mbpg__art-fill2\" d=\"M14 19v23l18 9V29z\"/><path class=\"mbpg__art-fill\" d=\"M50 19v23l-18 9V29z\"/><path class=\"mbpg__art-accent-line\" d=\"M9 9 55 55\"/><path class=\"mbpg__art-line\" d=\"M32 29v22\"/>","wheat-off":"<path class=\"mbpg__art-accent-line\" d=\"M10 9 54 55\"/><path class=\"mbpg__art-line\" d=\"M32 8v48M24 14c6 0 8 5 8 10-6 0-8-5-8-10M40 21c-6 0-8 5-8 10 6 0 8-5 8-10M24 29c6 0 8 5 8 10-6 0-8-5-8-10M40 37c-6 0-8 5-8 10 6 0 8-5 8-10\"/><path class=\"mbpg__art-fill\" d=\"M24 14c6 0 8 5 8 10-6 0-8-5-8-10M40 21c-6 0-8 5-8 10 6 0 8-5 8-10M24 29c6 0 8 5 8 10-6 0-8-5-8-10M40 37c-6 0-8 5-8 10 6 0 8-5 8-10\"/>","crescent-star":"<path class=\"mbpg__art-fill\" d=\"M43 46C26 50 13 36 18 20c2-7 7-12 14-15-2 17 11 30 28 27-3 7-9 12-17 14z\"/><path class=\"mbpg__art-accent-fill\" d=\"m48 8 3 7 7 3-7 3-3 7-3-7-7-3 7-3z\"/><circle class=\"mbpg__art-fill2\" cx=\"17\" cy=\"45\" r=\"6\"/>","coffee":"<path class=\"mbpg__art-fill\" d=\"M12 23h34v13c0 12-7 19-17 19S12 48 12 36z\"/><path class=\"mbpg__art-fill2\" d=\"M46 28h5c8 0 8 15 0 15h-6\"/><ellipse class=\"mbpg__art-accent\" cx=\"29\" cy=\"24\" rx=\"17\" ry=\"5\"/><path class=\"mbpg__art-line\" d=\"M20 6c-5 6 5 7 0 13M30 6c-5 6 5 7 0 13M40 6c-5 6 5 7 0 13\"/><rect class=\"mbpg__art-line-fill\" x=\"8\" y=\"57\" width=\"44\" height=\"4\" rx=\"2\"/>","coffee-off":"<path class=\"mbpg__art-fill\" d=\"M12 23h34v13c0 12-7 19-17 19S12 48 12 36z\"/><path class=\"mbpg__art-fill2\" d=\"M46 28h5c8 0 8 15 0 15h-6\"/><ellipse class=\"mbpg__art-accent\" cx=\"29\" cy=\"24\" rx=\"17\" ry=\"5\"/><path class=\"mbpg__art-line\" d=\"M20 6c-5 6 5 7 0 13M30 6c-5 6 5 7 0 13M40 6c-5 6 5 7 0 13\"/><path class=\"mbpg__art-danger-line\" d=\"M8 8 56 56\"/>","clipboard-check":"<rect class=\"mbpg__art-fill2\" x=\"12\" y=\"10\" width=\"40\" height=\"47\" rx=\"8\"/><rect class=\"mbpg__art-fill\" x=\"22\" y=\"5\" width=\"20\" height=\"12\" rx=\"5\"/><path class=\"mbpg__art-line\" d=\"M22 27h20M22 36h12M22 45h9\"/><path class=\"mbpg__art-accent-line\" d=\"m38 43 5 5 10-12\"/>","sliders":"<rect class=\"mbpg__art-fill2\" x=\"8\" y=\"13\" width=\"48\" height=\"8\" rx=\"4\"/><rect class=\"mbpg__art-fill\" x=\"8\" y=\"28\" width=\"48\" height=\"8\" rx=\"4\"/><rect class=\"mbpg__art-fill2\" x=\"8\" y=\"43\" width=\"48\" height=\"8\" rx=\"4\"/><circle class=\"mbpg__art-accent\" cx=\"42\" cy=\"17\" r=\"8\"/><circle class=\"mbpg__art-accent\" cx=\"22\" cy=\"32\" r=\"8\"/><circle class=\"mbpg__art-accent\" cx=\"38\" cy=\"47\" r=\"8\"/><circle class=\"mbpg__art-paper\" cx=\"42\" cy=\"17\" r=\"3\"/><circle class=\"mbpg__art-paper\" cx=\"22\" cy=\"32\" r=\"3\"/><circle class=\"mbpg__art-paper\" cx=\"38\" cy=\"47\" r=\"3\"/>","package-check":"<path class=\"mbpg__art-fill\" d=\"m8 20 24-12 24 12-24 13z\"/><path class=\"mbpg__art-fill2\" d=\"M8 20v28l24 12V33z\"/><path class=\"mbpg__art-accent-fill\" d=\"M56 20v28L32 60V33z\"/><circle class=\"mbpg__art-paper\" cx=\"45\" cy=\"42\" r=\"11\"/><path class=\"mbpg__art-success-line\" d=\"m39 42 4 4 8-9\"/>","info":"<circle class=\"mbpg__art-fill\" cx=\"32\" cy=\"32\" r=\"25\"/><circle class=\"mbpg__art-paper\" cx=\"32\" cy=\"20\" r=\"4\"/><rect class=\"mbpg__art-paper\" x=\"28\" y=\"28\" width=\"8\" height=\"21\" rx=\"4\"/>","check":"<circle class=\"mbpg__art-fill\" cx=\"32\" cy=\"32\" r=\"25\"/><path class=\"mbpg__art-paper-line\" d=\"m18 32 9 9 20-22\"/>","gift":"<rect class=\"mbpg__art-fill\" x=\"8\" y=\"24\" width=\"48\" height=\"34\" rx=\"5\"/><rect class=\"mbpg__art-fill2\" x=\"6\" y=\"19\" width=\"52\" height=\"12\" rx=\"5\"/><rect class=\"mbpg__art-accent\" x=\"28\" y=\"19\" width=\"8\" height=\"39\"/><path class=\"mbpg__art-accent-fill\" d=\"M31 19C17 20 12 13 16 8c5-6 15 3 16 11zM33 19c14 1 19-6 15-11-5-6-15 3-15 11z\"/>","child":"<g transform=\"translate(7 5) scale(.8)\"><circle class=\"mbpg__art-fill2\" cx=\"32\" cy=\"20\" r=\"11\"/><path class=\"mbpg__art-fill\" d=\"M14 54c1.8-15 9-23 18-23s16.2 8 18 23z\"/><path class=\"mbpg__art-line\" d=\"M22 19c2.5-7 16.5-7 20 0M16 53c2-14 8-21 16-21s14 7 16 21\"/><circle class=\"mbpg__art-accent\" cx=\"45\" cy=\"16\" r=\"4\"/></g><path class=\"mbpg__art-accent-fill\" d=\"m19 39 2 4 4 2-4 2-2 4-2-4-4-2 4-2z\"/>"});
  const ICON_THEMES = Object.freeze({"clipboard-check":{"bg":"#F4F7FC","bg2":"#EAF0FA","line":"#3F64A3","fill":"#7FA2D8","fill2":"#C8D8F0","accent":"#2DC26B","ring":"#D8E3F3","strong":"#3F64A3"},"sliders":{"bg":"#FFF9EC","bg2":"#FFF1CF","line":"#8A6A13","fill":"#EACB68","fill2":"#F5E7B4","accent":"#DBC442","ring":"#EEE0B3","strong":"#987000"},"package-check":{"bg":"#F1F8F3","bg2":"#E6F3E9","line":"#247B4D","fill":"#65B482","fill2":"#BFE0C9","accent":"#DBC442","ring":"#D1E7D7","strong":"#247B4D"},"user":{"bg":"#F3F7FC","bg2":"#E9F0FA","line":"#3F64A3","fill":"#7FA2D8","fill2":"#C8D8F0","accent":"#DBC442","ring":"#D9E4F3","strong":"#3F64A3"},"bear":{"bg":"#FFF9EC","bg2":"#FFF0C8","line":"#8C6810","fill":"#D9B63F","fill2":"#F0D981","accent":"#8A5A25","ring":"#EEDFAE","strong":"#987000"},"family":{"bg":"#F7F3FC","bg2":"#EEE8F8","line":"#65509F","fill":"#9C87CE","fill2":"#D3C8EC","accent":"#DBC442","ring":"#E1D8F1","strong":"#65509F"},"moon":{"bg":"#F7F3FD","bg2":"#EEE8FA","line":"#6548A8","fill":"#876CC4","fill2":"#D8CCF1","accent":"#DBC442","ring":"#E0D7F1","strong":"#6548A8"},"leaf-heart":{"bg":"#F2F8F3","bg2":"#E8F3EA","line":"#46825D","fill":"#71A984","fill2":"#BEDBC5","accent":"#DBC442","ring":"#D5E7D8","strong":"#46825D"},"brain":{"bg":"#F1F5FB","bg2":"#E8EEF8","line":"#3D65A6","fill":"#87A9D9","fill2":"#C9D8F0","accent":"#DBC442","ring":"#D8E1F1","strong":"#3D65A6"},"bolt":{"bg":"#FFF9E9","bg2":"#FFF0C8","line":"#9F7300","fill":"#F0B91F","fill2":"#FFE18B","accent":"#2DC26B","ring":"#EFDBA8","strong":"#B87E00"},"shield":{"bg":"#F1F8F3","bg2":"#E8F3EB","line":"#227C4C","fill":"#50A771","fill2":"#BDE0C8","accent":"#DBC442","ring":"#D4E6D8","strong":"#227C4C"},"sparkles":{"bg":"#FFF3F7","bg2":"#FBE9F0","line":"#A94E6F","fill":"#D77F9D","fill2":"#F2C6D5","accent":"#DBC442","ring":"#F0D2DD","strong":"#A94E6F"},"flower":{"bg":"#fff5f7","bg2":"#fbe9ef","line":"#8b5570","fill":"#e49bb4","fill2":"#f5cad8","accent":"#dbc442","ring":"#f0d7df","strong":"#8b5570"},"digestion":{"bg":"#F6F9ED","bg2":"#EEF3E2","line":"#647D35","fill":"#A2BB6B","fill2":"#D6E2B3","accent":"#2DC26B","ring":"#E0E8CA","strong":"#647D35"},"dumbbell":{"bg":"#fff4ea","bg2":"#fce8d7","line":"#894715","fill":"#dd9151","fill2":"#f4c299","accent":"#b35d27","ring":"#f0d5be","strong":"#894715"},"bone":{"bg":"#edf7f6","bg2":"#daefed","line":"#2c6270","fill":"#65a7ad","fill2":"#b9dbdf","accent":"#36788b","ring":"#cee5e8","strong":"#2c6270"},"sun":{"bg":"#FFF9EA","bg2":"#FFF1CF","line":"#A97300","fill":"#F0BE2F","fill2":"#FFE49A","accent":"#E89327","ring":"#EFE0B4","strong":"#A97300"},"citrus":{"bg":"#FFF9E8","bg2":"#FFF0C8","line":"#A66D00","fill":"#F3BA2B","fill2":"#76AE68","accent":"#E68821","ring":"#EFDAA5","strong":"#A66D00"},"check-circle":{"bg":"#F1F8F3","bg2":"#E8F4EB","line":"#247B4D","fill":"#4FAE73","fill2":"#BFE1C9","accent":"#DBC442","ring":"#D5E8DA","strong":"#247B4D"},"pill":{"bg":"#F2F5FB","bg2":"#E9EFF8","line":"#4165A6","fill":"#7C9FD5","fill2":"#E39AB2","accent":"#FFFFFF","ring":"#D8E1F1","strong":"#4165A6"},"spoon":{"bg":"#FFF9EC","bg2":"#FFF2D3","line":"#8F6800","fill":"#D9B44B","fill2":"#75A7B8","accent":"#F7E6A7","ring":"#EFE0B7","strong":"#8F6800"},"layers":{"bg":"#F7F3FC","bg2":"#EEE8F8","line":"#6650A4","fill":"#8D78C4","fill2":"#B6A7DD","accent":"#DBC442","ring":"#E2D8F2","strong":"#6650A4"},"shuffle":{"bg":"#F5F7F5","bg2":"#EDF1EE","line":"#57615B","fill":"#6DA782","fill2":"#8BA0C8","accent":"#DBC442","ring":"#DEE2DF","strong":"#57615B"},"package":{"bg":"#FFF9EC","bg2":"#FFF2D3","line":"#8F6800","fill":"#D9B44B","fill2":"#F0D98A","accent":"#76A76D","ring":"#EFE0B7","strong":"#8F6800"},"packages":{"bg":"#FFF5EC","bg2":"#FCEADC","line":"#9B5F1A","fill":"#D99043","fill2":"#F2C48F","accent":"#8BB28A","ring":"#EFD3BC","strong":"#9B5F1A"},"circle":{"bg":"#F4F8F5","bg2":"#ECF2ED","line":"#457456","fill":"#72A884","fill2":"#C6DDCC","accent":"#DBC442","ring":"#D9E5DB","strong":"#457456"},"leaf":{"bg":"#F1F8F3","bg2":"#E8F3EB","line":"#2D7C50","fill":"#57A474","fill2":"#B9DCC4","accent":"#DBC442","ring":"#D4E6D8","strong":"#2D7C50"},"sugar-off":{"bg":"#FFF4F4","bg2":"#FBEAEA","line":"#8E6B52","fill":"#D5B18F","fill2":"#F1DED0","accent":"#DBC442","danger":"#C94F4F","ring":"#EFD3D3","strong":"#AA4A4A"},"wheat-off":{"bg":"#FAF6ED","bg2":"#F2EADC","line":"#936B34","fill":"#D4A85B","fill2":"#EFD59E","accent":"#DBC442","danger":"#C94F4F","ring":"#E7D8BE","strong":"#936B34"},"crescent-star":{"bg":"#F7F3FD","bg2":"#EEE8FA","line":"#6548A8","fill":"#876CC4","fill2":"#D8CCF1","accent":"#DBC442","ring":"#E0D7F1","strong":"#6548A8"},"coffee":{"bg":"#F9F3EE","bg2":"#F0E7E0","line":"#795640","fill":"#A87858","fill2":"#D8B79E","accent":"#6C3D24","ring":"#E3D5CB","strong":"#795640"},"coffee-off":{"bg":"#F9F3EE","bg2":"#F0E7E0","line":"#795640","fill":"#A87858","fill2":"#D8B79E","accent":"#6C3D24","danger":"#C94F4F","ring":"#E3D5CB","strong":"#795640"},"info":{"bg":"#FFF9EC","bg2":"#FFF2D3","line":"#8F6800","fill":"#DBC442","fill2":"#F2E49A","accent":"#FFFFFF","ring":"#EFE0B7","strong":"#8F6800"},"check":{"bg":"#F1F8F3","bg2":"#E8F4EB","line":"#247B4D","fill":"#4FAE73","fill2":"#BFE1C9","accent":"#FFFFFF","ring":"#D5E8DA","strong":"#247B4D"},"gift":{"bg":"#FFF3F7","bg2":"#FBE9F0","line":"#A94E6F","fill":"#D77F9D","fill2":"#F2C6D5","accent":"#DBC442","ring":"#F0D2DD","strong":"#A94E6F"},"child":{"bg":"#fff5e4","bg2":"#ffefd4","line":"#8a5940","fill":"#d79065","fill2":"#f5cdae","accent":"#dbc442","ring":"#f0dbc1","strong":"#8a5940"}});

  function iconTheme(name) {
    return ICON_THEMES[name] || { bg:'#F2F7F3', bg2:'#EBF2ED', line:'#3C704D', fill:'#73A785', fill2:'#C8DDCE', accent:'#DBC442', ring:'#D7E4DA', strong:'#3C704D' };
  }

  function iconStyleVars(name) {
    const theme = iconTheme(name);
    return [
      `--mbpg-icon-bg:${theme.bg}`,
      `--mbpg-icon-bg2:${theme.bg2}`,
      `--mbpg-icon-line:${theme.line}`,
      `--mbpg-icon-fill:${theme.fill}`,
      `--mbpg-icon-fill2:${theme.fill2}`,
      `--mbpg-icon-accent:${theme.accent}`,
      `--mbpg-icon-danger:${theme.danger || '#C94F4F'}`,
      `--mbpg-icon-ring:${theme.ring}`,
      `--mbpg-icon-strong:${theme.strong}`
    ].join(';') + ';';
  }

  function iconSvg(name) {
    const art = ICON_ILLUSTRATIONS[name] || ICON_ILLUSTRATIONS.circle;
    return `<svg class="mbpg__svg-icon mbs-theme-icon" style="${iconStyleVars(name)}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${art}</svg>`;
  }

  const CATALOG = [
  {
    "id": "sleep-gummies",
    "name": "Gumené medvedíky Kvalitný spánok",
    "url": "/p/gumove-medvediky-kvalitni-spanok",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "sleep": 100,
      "calm": 35
    },
    "priority": 95,
    "vegan": true,
    "sugarFree": true,
    "glutenFree": true,
    "halal": true,
    "caffeine": false,
    "flavor": "lesné ovocie",
    "package": "60 gumených medvedíkov",
    "dose": "1–2 medvedíky približne 60 minút pred spaním",
    "supply": "30–60 dní",
    "summary": "Vegánske gummies bez cukru pre večernú rutinu bez melatonínu.",
    "keyIngredients": [
      "griffonie 25:1 (zdroj 5-HTP)",
      "medovka 10:1",
      "harmanček 5:1",
      "zinok",
      "vitamín B6"
    ],
    "warnings": [
      "Nekombinujte bez konzultácie s liekmi alebo doplnkami ovplyvňujúcimi serotonín.",
      "Pri užívaní sedatív alebo počas liečby sa poraďte s lekárom alebo lekárnikom."
    ],
    "facts": [
      "bez melatonínu",
      "večerné užívanie"
    ]
  },
  {
    "id": "skin-30-gummies",
    "name": "Gumené medvedíky Krásna a zdravá pleť 30+",
    "url": "/p/gumove-medvediky-krasna-a-zdrava-plet-30",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "mature_skin": 100,
      "beauty": 68,
      "daily": 12
    },
    "priority": 80,
    "vegan": true,
    "sugarFree": false,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "lesné ovocie",
    "package": "60 gumených medvedíkov",
    "dose": "1–2 medvedíky denne",
    "supply": "30–60 dní",
    "summary": "Antioxidačne zamerané gummies na starostlivosť o pleť po tridsiatke.",
    "keyIngredients": [
      "extrakt z borovicovej kôry 30:1",
      "extrakt z hroznových jadier 20:1",
      "koenzým Q10",
      "vitamín C",
      "selén",
      "vitamín B5"
    ],
    "warnings": [],
    "facts": [
      "zameranie na pleť 30+",
      "antioxidačné zložky"
    ]
  },
  {
    "id": "hsn-gummies",
    "name": "Gumené medvedíky Zdravé vlasy, koža a nechty",
    "url": "/p/gumove-medvediky-zdrave-vlasy-koza-a-nechty",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "beauty": 100,
      "mature_skin": 45,
      "daily": 18
    },
    "priority": 92,
    "vegan": true,
    "sugarFree": false,
    "glutenFree": true,
    "halal": true,
    "caffeine": false,
    "flavor": "jahoda",
    "package": "60 gumených medvedíkov",
    "dose": "1–2 medvedíky denne",
    "supply": "30–60 dní",
    "summary": "Komplex vitamínov a minerálov zameraný na vlasy, pokožku a nechty.",
    "keyIngredients": [
      "biotín",
      "zinok",
      "selén",
      "vitamíny C a E",
      "vitamín A",
      "vitamín D3",
      "vitamín B6"
    ],
    "warnings": [],
    "facts": [
      "komplex pre vlasy, pokožku a nechty"
    ]
  },
  {
    "id": "kids-omega-multi",
    "name": "Gumené medvedíky Omega 3 & Multivitamín pre deti",
    "url": "/p/gumove-medvediky-omega-3-multivitamin-pre-deti",
    "kind": "single",
    "audiences": [
      "child"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "child_daily": 100,
      "immunity": 56,
      "daily": 55
    },
    "priority": 100,
    "vegan": false,
    "sugarFree": false,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "pomaranč",
    "package": "30 gumených medvedíkov",
    "dose": "1–2 medvedíky denne pre deti od 3 rokov",
    "supply": "15–30 dní",
    "summary": "Detské multivitamínové gummies s rastlinnými omega-3 z ľanového oleja.",
    "keyIngredients": [
      "omega-3 z ľanového oleja",
      "vitamíny A, C, D3 a E",
      "vitamíny B3, B5, B6 a B12"
    ],
    "warnings": [
      "Určené pre deti od 3 rokov.",
      "Obsahuje želatínu, preto nie je vhodný pre vegánov ani vegetariánov.",
      "Rastlinné omega-3 nie sú zdrojom EPA a DHA ako rybí olej."
    ],
    "facts": [
      "pre deti od 3 rokov",
      "rastlinný zdroj omega-3"
    ]
  },
  {
    "id": "active-brain-gummies",
    "name": "Gumené medvedíky Aktívny mozog",
    "url": "/p/gumove-medvediky-aktivny-mozog",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "focus": 100,
      "energy": 62,
      "daily": 18
    },
    "priority": 88,
    "vegan": true,
    "sugarFree": false,
    "glutenFree": true,
    "halal": null,
    "caffeine": true,
    "flavor": "krvavý pomaranč",
    "package": "60 gumených medvedíkov",
    "dose": "1–2 medvedíky denne, ideálne ráno",
    "supply": "30–60 dní",
    "summary": "Ranné gummies zamerané na sústredenie a mentálny výkon.",
    "keyIngredients": [
      "Lion’s Mane 5:1",
      "Cordyceps 1:1",
      "ženšen 4:1",
      "zelený čaj 10:1",
      "vitamíny B1, B5, B6 a B12",
      "železo"
    ],
    "warnings": [
      "Obsahuje extrakt zo zeleného čaju; pri citlivosti na stimulačné látky zvoľte iný produkt."
    ],
    "facts": [
      "odporúčané ranné užívanie",
      "obsahuje zelený čaj"
    ]
  },
  {
    "id": "preworkout-gummies",
    "name": "Gumené medvedíky Nakopávač – pre-workout",
    "url": "/p/gumove-medvediky-nakopavac-preworkout",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "sport": 100,
      "energy": 78
    },
    "priority": 89,
    "vegan": false,
    "sugarFree": false,
    "glutenFree": true,
    "halal": null,
    "caffeine": true,
    "flavor": "čučoriedka",
    "package": "60 gumených medvedíkov",
    "dose": "1–3 medvedíky 20–30 minút pred fyzickou aktivitou",
    "supply": "20–60 dávok",
    "summary": "Pre-workout gummies na užitie pred fyzickou aktivitou.",
    "keyIngredients": [
      "L-citrulín",
      "taurín",
      "kofeín zo zeleného čaju",
      "vitamín B6",
      "niacín"
    ],
    "warnings": [
      "Obsahuje kofeín; nie je vhodné pre deti, tehotné a dojčiace ženy ani osoby citlivé na kofeín.",
      "Obsahuje želatínu, preto nie je vegánsky."
    ],
    "facts": [
      "3 gummies obsahujú 15 mg kofeínu",
      "užitie pred aktivitou"
    ]
  },
  {
    "id": "acv-gummies",
    "name": "Gumené medvedíky Jablčný ocot + chróm + vitamín C",
    "url": "/p/gumove-medvediky-na-chudnutie-travenie-detox",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "digestion": 82,
      "daily": 25,
      "energy": 12
    },
    "priority": 70,
    "vegan": true,
    "sugarFree": false,
    "glutenFree": true,
    "halal": true,
    "caffeine": false,
    "flavor": "jablko",
    "package": "60 gumených medvedíkov",
    "dose": "1 medvedík denne",
    "supply": "60 dní",
    "summary": "Gummies s jablčným octom, chrómom a vitamínom C pre každodennú rutinu.",
    "keyIngredients": [
      "500 mg prášku z jablčného octa",
      "vitamín C",
      "chróm"
    ],
    "warnings": [
      "Sprievodca nepripisuje produktu účinok na chudnutie; odporúčanie vychádza iba zo zloženia a zvolenej oblasti."
    ],
    "facts": [
      "1 medvedík denne"
    ]
  },
  {
    "id": "relax-gummies",
    "name": "Gumené medvedíky Pohodička & Relax",
    "url": "/p/gumove-medvediky-pohodicka-relax",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "calm": 100,
      "sleep": 30,
      "daily": 10
    },
    "priority": 91,
    "vegan": true,
    "sugarFree": false,
    "glutenFree": true,
    "halal": true,
    "caffeine": false,
    "flavor": "čierne ríbezle a lesné ovocie",
    "package": "60 gumených medvedíkov",
    "dose": "1–2 medvedíky denne",
    "supply": "30–60 dní",
    "summary": "Gummies pre pokojnejšiu dennú alebo večernú rutinu.",
    "keyIngredients": [
      "medovka",
      "L-theanin",
      "harmanček",
      "vitamín E",
      "vitamín B6"
    ],
    "warnings": [],
    "facts": [
      "bez kofeínu"
    ]
  },
  {
    "id": "mood-gummies",
    "name": "Gumené medvedíky Dobrá náladička",
    "url": "/p/gumove-medvediky-dobra-naladicka",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "calm": 88,
      "energy": 28,
      "daily": 15
    },
    "priority": 84,
    "vegan": true,
    "sugarFree": false,
    "glutenFree": true,
    "halal": true,
    "caffeine": false,
    "flavor": "pomaranč",
    "package": "60 gumených medvedíkov",
    "dose": "1–2 medvedíky denne",
    "supply": "30–60 dní",
    "summary": "Adaptogénne zamerané gummies s L-theanínom a vitamínmi skupiny B.",
    "keyIngredients": [
      "L-theanin",
      "ashwagandha 10:1",
      "rozchodnica ružová 6:1",
      "vitamíny skupiny B"
    ],
    "warnings": [
      "Pri liečbe, tehotenstve alebo dojčení konzultujte užívanie adaptogénov s lekárom."
    ],
    "facts": [
      "adaptogénne rastlinné extrakty"
    ]
  },
  {
    "id": "probiotic-gummies",
    "name": "Gumené medvedíky Zdravá črevná mikroflóra – probiotiká",
    "url": "/p/gumove-medvediky-zdrava-crevna-mikroflora",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "digestion": 100,
      "immunity": 28,
      "daily": 18
    },
    "priority": 96,
    "vegan": false,
    "sugarFree": true,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "jahoda",
    "package": "60 gumených medvedíkov",
    "dose": "1 medvedík denne",
    "supply": "60 dní",
    "summary": "Probiotické gummies bez cukru s jednou miliardou kultúr v dennej dávke.",
    "keyIngredients": [
      "Bacillus coagulans MTCC 5856",
      "1 miliarda KTJ v dennej dávke",
      "vitamín C"
    ],
    "warnings": [
      "Obsahuje želatínu, preto nie je vegánsky."
    ],
    "facts": [
      "bez cukru",
      "1 medvedík denne"
    ]
  },
  {
    "id": "immunity-gummies",
    "name": "Gumené medvedíky Silná imunita",
    "url": "/p/gumove-medvediky-silna-imunita",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "immunity": 100,
      "daily": 28
    },
    "priority": 94,
    "vegan": true,
    "sugarFree": false,
    "glutenFree": true,
    "halal": true,
    "caffeine": false,
    "flavor": "malina",
    "package": "60 gumených medvedíkov",
    "dose": "1–2 medvedíky denne",
    "supply": "30–60 dní",
    "summary": "Gummies s vitamínom C, zinkom, selénom a vitamínom B6.",
    "keyIngredients": [
      "vitamín C",
      "zinok",
      "selén",
      "vitamín B6"
    ],
    "warnings": [],
    "facts": [
      "2 gummies obsahujú 160 mg vitamínu C"
    ]
  },
  {
    "id": "multivitamin-gummies",
    "name": "Gumené medvedíky Multivitamín",
    "url": "/p/gumove-medvediky-multivitamin",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "daily": 100,
      "immunity": 42,
      "energy": 32,
      "beauty": 20
    },
    "priority": 86,
    "vegan": false,
    "sugarFree": false,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "jahoda",
    "package": "60 gumených medvedíkov",
    "dose": "1–2 medvedíky denne",
    "supply": "30–60 dní",
    "summary": "Multivitamínové gummies pre jednoduchú každodennú rutinu.",
    "keyIngredients": [
      "vitamíny A, C, D3 a E",
      "vitamíny B5, B6, B7, B9 a B12",
      "jód",
      "inositol",
      "zinok v zložení"
    ],
    "warnings": [
      "Obsahuje želatínu, preto nie je vegánsky.",
      "Pri ochorení štítnej žľazy alebo užívaní liekov ovplyvňujúcich jej funkciu konzultujte obsah jódu s lekárom alebo lekárnikom.",
      "Pri kombinácii s ďalšími multivitamínmi skontrolujte celkový príjem vitamínov A a D."
    ],
    "facts": [
      "9 vitamínov a jód",
      "1–2 medvedíky denne"
    ]
  },
  {
    "id": "biotin-gummies",
    "name": "Gumené medvedíky s biotínom",
    "url": "/p/gumove-medvediky-s-biotinom",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "beauty": 100,
      "mature_skin": 38
    },
    "priority": 89,
    "vegan": true,
    "sugarFree": false,
    "glutenFree": true,
    "halal": true,
    "caffeine": false,
    "flavor": "vodný melón",
    "package": "60 gumených medvedíkov",
    "dose": "1 medvedík denne",
    "supply": "60 dní",
    "summary": "Vysokodávkový biotín v jednej dennej gummy.",
    "keyIngredients": [
      "biotín 5 mg (5 000 µg)"
    ],
    "warnings": [
      "Vysoké dávky biotínu môžu skresliť niektoré laboratórne vyšetrenia; pred odberom informujte zdravotníkov."
    ],
    "facts": [
      "1 medvedík denne",
      "5 000 µg biotínu"
    ]
  },
  {
    "id": "magnesium-bisglycinate",
    "name": "Horčík chelát 100 mg (bisglycinát) + B6 1,4 mg P5P",
    "url": "/p/horcik-chelat-bisglycinat-vitamin-b6-p5p-doplnok-stravy",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules"
    ],
    "goals": {
      "calm": 70,
      "sleep": 58,
      "daily": 48,
      "sport": 38,
      "energy": 30
    },
    "priority": 99,
    "vegan": true,
    "sugarFree": true,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "bez príchute",
    "package": "90 vegánskych kapsúl",
    "dose": "2–3 kapsuly denne",
    "supply": "30–45 dní",
    "summary": "Chelátová forma horčíka s aktívnou formou vitamínu B6 P5P.",
    "keyIngredients": [
      "100 mg horčíka v 1 kapsule",
      "1,4 mg vitamínu B6 P5P v 1 kapsule"
    ],
    "warnings": [
      "Doplnky s horčíkom môžu ovplyvniť vstrebávanie niektorých liekov; dodržujte odporúčaný odstup podľa lekára alebo lekárnika."
    ],
    "facts": [
      "bisglycinát horečnatý",
      "aktívny B6 P5P"
    ]
  },
  {
    "id": "iron-c-b12-b9",
    "name": "Vitamín C + Železo + B12 + B9",
    "url": "/p/vitamin-c-zelezo-b12-b9-kyselina-listova-doplnok-stravy",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules"
    ],
    "goals": {
      "energy": 82,
      "daily": 48,
      "immunity": 32
    },
    "priority": 72,
    "vegan": true,
    "sugarFree": true,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "bez príchute",
    "package": "60 vegánskych kapsúl",
    "dose": "1 kapsula denne",
    "supply": "60 dní",
    "summary": "Komplex železa, vitamínu C, B12 a folátu v jednej kapsule.",
    "keyIngredients": [
      "vitamín C z aceroly 100 mg",
      "železo AB Fortis® 20 mg",
      "vitamín B12 50 µg (metylkobalamín)",
      "folát 200 µg (L-metylfolát vápenatý)"
    ],
    "warnings": [
      "Železo nie je vhodné užívať preventívne bez znalosti potreby; pri liečbe alebo zdravotných ťažkostiach sa poraďte s lekárom."
    ],
    "facts": [
      "1 kapsula denne",
      "železo AB Fortis®"
    ]
  },
  {
    "id": "zinc-bisglycinate",
    "name": "Zinok chelát 25 mg (bisglycinát)",
    "url": "/p/zinok-chelat-15-mg-bisglycinat-doplnok-stravy",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules"
    ],
    "goals": {
      "immunity": 82,
      "beauty": 55,
      "daily": 40
    },
    "priority": 90,
    "vegan": true,
    "sugarFree": true,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "bez príchute",
    "package": "60 vegánskych kapsúl",
    "dose": "1 kapsula denne",
    "supply": "60 dní",
    "summary": "Chelátová forma zinku v dennej dávke 25 mg.",
    "keyIngredients": [
      "zinok bisglycinát 25 mg"
    ],
    "warnings": [
      "Dlhodobé užívanie vysokej dávky zinku konzultujte s odborníkom, najmä s ohľadom na rovnováhu medi."
    ],
    "facts": [
      "1 kapsula denne",
      "chelátová forma"
    ]
  },
  {
    "id": "vitamin-d3-k2",
    "name": "Vitamín D3 2000 IU + K2 MK-7",
    "url": "/p/vitamin-d3-2000-iu-doplnok-stravy",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules"
    ],
    "goals": {
      "daily": 78,
      "immunity": 75,
      "joints": 18
    },
    "priority": 91,
    "vegan": true,
    "sugarFree": true,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "bez príchute",
    "package": "60 vegánskych kapsúl",
    "dose": "1 kapsula denne",
    "supply": "60 dní",
    "summary": "Kombinácia vitamínu D3 2000 IU a vitamínu K2 vo forme MK-7.",
    "keyIngredients": [
      "vitamín D3 50 µg / 2 000 IU",
      "vitamín K2 MK-7"
    ],
    "warnings": [
      "Vitamín K môže ovplyvniť liečbu warfarínom a ďalšími antikoagulanciami; užívanie konzultujte s lekárom."
    ],
    "facts": [
      "D3 + K2 MK-7",
      "vegánska kapsula"
    ]
  },
  {
    "id": "green-mix",
    "name": "Zelený Mix BIO 450 mg",
    "url": "/p/zeleny-mix-450-mg-bio",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules"
    ],
    "goals": {
      "daily": 65,
      "energy": 45,
      "digestion": 28
    },
    "priority": 75,
    "vegan": true,
    "sugarFree": true,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "bez príchute",
    "package": "60 vegánskych kapsúl",
    "dose": "2–3 kapsuly denne",
    "supply": "20–30 dní",
    "summary": "BIO zmes štyroch zelených superpotravín v kapsulách.",
    "keyIngredients": [
      "spirulina 25 %",
      "chlorella 25 %",
      "zelený jačmeň 25 %",
      "moringa 25 %",
      "450 mg zmesi v kapsule"
    ],
    "warnings": [],
    "facts": [
      "BIO zmes",
      "4 zelené zložky"
    ]
  },
  {
    "id": "omega3-softgels",
    "name": "Omega 3 – 330 mg EPA + 220 mg DHA",
    "url": "/p/omega-3-mastne-kyseliny-300-mg-epa-220-mg-dha-doplnok-stravy",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "softgels"
    ],
    "goals": {
      "daily": 84,
      "focus": 55,
      "immunity": 20
    },
    "priority": 93,
    "vegan": false,
    "sugarFree": true,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "bez príchute",
    "package": "60 softgelových kapsúl",
    "dose": "1–2 kapsuly denne s jedlom",
    "supply": "30–60 dní",
    "summary": "Koncentrovaný rybí olej s EPA a DHA v softgelovej kapsule.",
    "keyIngredients": [
      "omega-3 celkom 550 mg",
      "EPA 330 mg",
      "DHA 220 mg"
    ],
    "warnings": [
      "Pri užívaní liekov na zrážanlivosť krvi alebo pred zákrokom konzultujte omega-3 s lekárom."
    ],
    "facts": [
      "rybí olej",
      "EPA + DHA"
    ]
  },
  {
    "id": "magnesium-malate-potassium",
    "name": "Horčík malát 170 mg + draslík 200 mg",
    "url": "/p/horcik-malat-draslik",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules"
    ],
    "goals": {
      "energy": 94,
      "sport": 76,
      "daily": 44
    },
    "priority": 97,
    "vegan": true,
    "sugarFree": true,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "bez príchute",
    "package": "90 vegánskych kapsúl",
    "dose": "2 kapsuly denne",
    "supply": "45 dní",
    "summary": "Kombinácia horčíka vo forme malátu a draslíka pre dennú a športovú rutinu.",
    "keyIngredients": [
      "horčík 170 mg v dennej dávke",
      "draslík 200 mg v dennej dávke"
    ],
    "warnings": [
      "Pri ochorení obličiek alebo užívaní liekov ovplyvňujúcich draslík konzultujte užívanie s lekárom."
    ],
    "facts": [
      "2 kapsuly denne",
      "45 denných dávok"
    ]
  },
  {
    "id": "joint-collagen",
    "name": "Kolagén na kĺby",
    "url": "/p/kolagen-na-klby",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "powder"
    ],
    "goals": {
      "joints": 100,
      "sport": 45,
      "daily": 12
    },
    "priority": 100,
    "vegan": false,
    "sugarFree": null,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "broskyňa",
    "package": "423 g (30 dávok)",
    "dose": "14,10 g (1 vrchovatá odmerka) denne",
    "supply": "30 dní",
    "summary": "Komplexná prášková zmes s hovädzím kolagénom pre kĺbovú rutinu.",
    "keyIngredients": [
      "hovädzie kolagénové peptidy 8 000 mg",
      "glukozamín 1 500 mg",
      "MSM 1 500 mg",
      "chondroitín 1 000 mg",
      "kyselina hyalurónová 100 mg",
      "boswellia 300 mg",
      "vitamíny C, D3 a K2",
      "kurkuma a BioPerine®"
    ],
    "warnings": [
      "Pri užívaní antikoagulancií, alergii na kôrovce, tehotenstve, dojčení alebo pred zákrokom konzultujte zloženie s lekárom."
    ],
    "facts": [
      "30 dávok",
      "hovädzí kolagén"
    ]
  },
  {
    "id": "beauty-collagen",
    "name": "Beauty kolagén",
    "url": "/p/beauty-kolagen",
    "kind": "single",
    "audiences": [
      "adult"
    ],
    "forms": [
      "powder"
    ],
    "goals": {
      "beauty": 100,
      "mature_skin": 82,
      "daily": 20
    },
    "priority": 99,
    "vegan": false,
    "sugarFree": null,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "mango",
    "package": "265 g (30 dávok)",
    "dose": "8,84 g (3/4 odmerky) denne",
    "supply": "30 dní",
    "summary": "Práškový rybí kolagén s beauty komplexom a lyofilizovaným mangom.",
    "keyIngredients": [
      "rybie kolagénové peptidy 5 000 mg",
      "vitamín C z aceroly",
      "keratín",
      "MSM",
      "kyselina hyalurónová 200 mg (50–100 kDa)",
      "koenzým Q10",
      "zinok, selén a biotín",
      "lyofilizované mango"
    ],
    "warnings": [
      "Nevhodné pri alergii na ryby."
    ],
    "facts": [
      "30 dávok",
      "rybí kolagén"
    ]
  },
  {
    "id": "bundle-hsn-gummies",
    "name": "Výhodný balíček Zdravé vlasy, koža a nechty – gumené medvedíky",
    "url": "/p/vyhodny-balicek-zdrave-vlasy-koza-a-nechty-gumove-medvedici",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "beauty": 100,
      "mature_skin": 48
    },
    "priority": 94,
    "vegan": true,
    "sugarFree": false,
    "glutenFree": true,
    "halal": true,
    "caffeine": false,
    "flavor": "kombinácia produktov",
    "package": "2 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Dvojica beauty gummies pre komplexnú starostlivosť o vlasy, pokožku a nechty.",
    "keyIngredients": [
      "Gummies Zdravé vlasy, koža a nechty",
      "Gummies Biotín 5 mg"
    ],
    "warnings": [
      "Vysoké dávky biotínu môžu ovplyvniť laboratórne testy."
    ],
    "facts": [
      "výhodný balíček",
      "2 produkty"
    ]
  },
  {
    "id": "bundle-digestion",
    "name": "Výhodný balíček Trávenie & črevná mikroflóra",
    "url": "/p/vyhodny-balicek-travenie-crevna-mikroflora-gumove-medvedici",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "digestion": 100,
      "daily": 22
    },
    "priority": 90,
    "vegan": false,
    "sugarFree": false,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "kombinácia produktov",
    "package": "2 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Kombinácia gummies s jablčným octom a probiotickými kultúrami.",
    "keyIngredients": [
      "Gummies Jablčný ocot + chróm + vitamín C",
      "Probiotické gummies Zdravá črevná mikroflóra"
    ],
    "warnings": [
      "Probiotické gummies obsahujú želatínu; celý balíček preto nie je vegánsky."
    ],
    "facts": [
      "výhodný balíček",
      "2 produkty"
    ]
  },
  {
    "id": "bundle-sleep",
    "name": "Výhodný balíček Kvalitný spánok",
    "url": "/p/vyhodny-balicek-kvalitni-spanok-veganske-kapsule-gumove-medvediky",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules",
      "gummies"
    ],
    "goals": {
      "sleep": 100,
      "calm": 72,
      "daily": 25
    },
    "priority": 100,
    "vegan": true,
    "sugarFree": true,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "kombinácia produktov",
    "package": "2 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Večerná kombinácia horčíka a gummies bez cukru a bez melatonínu.",
    "keyIngredients": [
      "Horčík bisglycinát + B6 P5P",
      "Gummies Kvalitný spánok bez cukru"
    ],
    "warnings": [
      "Pri užívaní liekov ovplyvňujúcich serotonín alebo sedatív konzultujte gummies s odborníkom."
    ],
    "facts": [
      "výhodný balíček",
      "2 produkty"
    ]
  },
  {
    "id": "bundle-zinc-biotin",
    "name": "Výhodný balíček Zinok + Biotín gummies",
    "url": "/p/vyhodny-balicek-zdrave-vlasy-koza-a-nechty-veganske-kapsule-gumove-medvediky",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules",
      "gummies"
    ],
    "goals": {
      "beauty": 100,
      "immunity": 45
    },
    "priority": 93,
    "vegan": true,
    "sugarFree": false,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "kombinácia produktov",
    "package": "2 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Kombinácia zinku a vysokodávkového biotínu pre beauty rutinu.",
    "keyIngredients": [
      "Zinok chelát 25 mg",
      "Gummies Biotín 5 mg"
    ],
    "warnings": [
      "Vysoké dávky biotínu môžu ovplyvniť laboratórne testy.",
      "Dlhodobé užívanie 25 mg zinku konzultujte s odborníkom."
    ],
    "facts": [
      "výhodný balíček",
      "2 produkty"
    ]
  },
  {
    "id": "bundle-good-mood",
    "name": "Výhodný balíček Dobrá náladička",
    "url": "/p/vyhodny-balicek-dobra-naladicka-veganske-kapsule-gumove-medvediky",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules",
      "gummies"
    ],
    "goals": {
      "calm": 100,
      "sleep": 42,
      "daily": 25
    },
    "priority": 91,
    "vegan": true,
    "sugarFree": false,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "kombinácia produktov",
    "package": "2 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Kombinácia horčíka, adaptogénov a L-theanínu pre pokojnejšiu rutinu.",
    "keyIngredients": [
      "Horčík bisglycinát + B6 P5P",
      "Gummies Dobrá náladička"
    ],
    "warnings": [
      "Pri liečbe, tehotenstve alebo dojčení konzultujte adaptogény s lekárom."
    ],
    "facts": [
      "výhodný balíček",
      "2 produkty"
    ]
  },
  {
    "id": "bundle-mental-2",
    "name": "Výhodný balíček Mentálny výkon 2.0",
    "url": "/p/vyhodny-balicek-uspesne-ucenie-mentalny-vykon-pri-narocnom-povolani-2-0-gumove-medvediky",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules",
      "gummies"
    ],
    "goals": {
      "focus": 100,
      "sleep": 72,
      "energy": 68,
      "calm": 45
    },
    "priority": 96,
    "vegan": true,
    "sugarFree": false,
    "glutenFree": true,
    "halal": null,
    "caffeine": true,
    "flavor": "kombinácia produktov",
    "package": "3 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Trojproduktová denná a večerná rutina pre sústredenie a regeneráciu.",
    "keyIngredients": [
      "Gummies Aktívny mozog",
      "Gummies Kvalitný spánok bez cukru",
      "Horčík bisglycinát + B6 P5P"
    ],
    "warnings": [
      "Obsahuje zelený čaj.",
      "Pri liečbe ovplyvňujúcej serotonín konzultujte večerné gummies s odborníkom."
    ],
    "facts": [
      "výhodný balíček",
      "3 produkty"
    ]
  },
  {
    "id": "bundle-beauty-iron",
    "name": "Výhodný balíček Krása – železo + biotín",
    "url": "/p/vyhodny-balicek-krasa-veganske-kapsule-a-gumove-medvediky",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules",
      "gummies"
    ],
    "goals": {
      "beauty": 94,
      "energy": 70,
      "daily": 35
    },
    "priority": 82,
    "vegan": true,
    "sugarFree": false,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "kombinácia produktov",
    "package": "2 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Beauty balíček spájajúci biotín s komplexom obsahujúcim železo.",
    "keyIngredients": [
      "Vitamín C + železo + B12 + B9",
      "Gummies Biotín 5 mg"
    ],
    "warnings": [
      "železo užívajte iba pri odôvodnenej potrebe.",
      "Biotín môže ovplyvniť laboratórne testy."
    ],
    "facts": [
      "výhodný balíček",
      "2 produkty"
    ]
  },
  {
    "id": "bundle-detox-energy",
    "name": "Výhodný balíček Zelený reštart & energia",
    "url": "/p/vyhodny-balicek-detox-energia-veganske-kapsule",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules"
    ],
    "goals": {
      "energy": 85,
      "daily": 72,
      "digestion": 30
    },
    "priority": 88,
    "vegan": true,
    "sugarFree": true,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "kombinácia produktov",
    "package": "2 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Vegánska kapsulová kombinácia horčíka a zeleného BIO mixu.",
    "keyIngredients": [
      "Horčík bisglycinát + B6 P5P",
      "Zelený Mix BIO"
    ],
    "warnings": [],
    "facts": [
      "výhodný balíček",
      "2 produkty"
    ]
  },
  {
    "id": "bundle-harmony",
    "name": "Výhodný balíček Harmónia",
    "url": "/p/vyhodny-balicek-harmonia-veganske-kapsule",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules"
    ],
    "goals": {
      "daily": 82,
      "immunity": 67,
      "calm": 42
    },
    "priority": 76,
    "vegan": true,
    "sugarFree": true,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "kombinácia produktov",
    "package": "2 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Kombinácia horčíka a vitamínov D3 + K2 pre každodennú rutinu.",
    "keyIngredients": [
      "Horčík bisglycinát + B6 P5P",
      "Vitamín D3 + K2 MK-7"
    ],
    "warnings": [
      "Vitamín K môže ovplyvniť liečbu warfarínom."
    ],
    "facts": [
      "výhodný balíček",
      "2 produkty"
    ]
  },
  {
    "id": "bundle-energy",
    "name": "Výhodný balíček Energia",
    "url": "/p/vyhodny-balicek-energia-veganske-kapsule",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules"
    ],
    "goals": {
      "energy": 88,
      "daily": 65,
      "immunity": 45
    },
    "priority": 91,
    "vegan": true,
    "sugarFree": true,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "kombinácia produktov",
    "package": "2 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Vegánska kapsulová kombinácia horčíka a zinku.",
    "keyIngredients": [
      "Horčík bisglycinát + B6 P5P",
      "Zinok chelát 25 mg"
    ],
    "warnings": [
      "Dlhodobé užívanie 25 mg zinku konzultujte s odborníkom."
    ],
    "facts": [
      "výhodný balíček",
      "2 produkty"
    ]
  },
  {
    "id": "bundle-performance",
    "name": "Výhodný balíček Fyzická výkonnosť",
    "url": "/p/vyhodny-balicek-fyzicka-vykonnost-veganske-kapsule-gumove-medvediky",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules",
      "gummies"
    ],
    "goals": {
      "sport": 100,
      "energy": 92
    },
    "priority": 93,
    "vegan": false,
    "sugarFree": false,
    "glutenFree": true,
    "halal": null,
    "caffeine": true,
    "flavor": "kombinácia produktov",
    "package": "2 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Kombinácia horčíka a pre-workout gummies pre športovú rutinu.",
    "keyIngredients": [
      "Horčík bisglycinát + B6 P5P",
      "Gummies Nakopávač – pre-workout"
    ],
    "warnings": [
      "Obsahuje kofeín.",
      "Pre-workout gummies obsahujú želatínu, preto celý balíček nie je vegánsky."
    ],
    "facts": [
      "výhodný balíček",
      "2 produkty"
    ]
  },
  {
    "id": "bundle-mental",
    "name": "Výhodný balíček Úspešné učenie & mentálny výkon",
    "url": "/p/vyhodny-balicek-uspesne-ucenie-mentalny-vykon-pri-narocnom-povolani-gumove-medvediky",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules",
      "gummies"
    ],
    "goals": {
      "focus": 100,
      "calm": 74,
      "energy": 70
    },
    "priority": 92,
    "vegan": true,
    "sugarFree": false,
    "glutenFree": true,
    "halal": null,
    "caffeine": true,
    "flavor": "kombinácia produktov",
    "package": "3 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Denná kombinácia pre sústredenie doplnená relaxačnou rutinou.",
    "keyIngredients": [
      "Gummies Aktívny mozog",
      "Gummies Pohodička & Relax",
      "Horčík bisglycinát + B6 P5P"
    ],
    "warnings": [
      "Obsahuje zelený čaj."
    ],
    "facts": [
      "výhodný balíček",
      "3 produkty"
    ]
  },
  {
    "id": "bundle-family-immunity",
    "name": "Výhodný balíček Silná imunita pre celú rodinu",
    "url": "/p/vyhodny-balicek-silna-imunita-pre-celu-rodinu-gumove-medvediky",
    "kind": "bundle",
    "audiences": [
      "family",
      "adult",
      "child"
    ],
    "forms": [
      "gummies"
    ],
    "goals": {
      "immunity": 100,
      "child_daily": 68,
      "daily": 40
    },
    "priority": 96,
    "vegan": false,
    "sugarFree": false,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "kombinácia produktov",
    "package": "2 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Rodinný balíček s oddelenými gummies pre dospelých a deti od 3 rokov.",
    "keyIngredients": [
      "Gummies Silná imunita pre dospelých",
      "Gummies Omega 3 & Multivitamín pre deti"
    ],
    "warnings": [
      "Detský produkt je určený od 3 rokov.",
      "Vegánsky status celého balíčka nie je jednoznačne potvrdený."
    ],
    "facts": [
      "výhodný balíček",
      "2 produkty"
    ]
  },
  {
    "id": "bundle-sport",
    "name": "Výhodný balíček Šport",
    "url": "/p/vyhodny-balicek-sport-veganske-kapsule-gumove-medvediky",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules",
      "softgels",
      "gummies"
    ],
    "goals": {
      "sport": 100,
      "energy": 86,
      "daily": 42,
      "immunity": 30
    },
    "priority": 98,
    "vegan": false,
    "sugarFree": false,
    "glutenFree": true,
    "halal": null,
    "caffeine": true,
    "flavor": "kombinácia produktov",
    "package": "4 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Štvorproduktový športový balíček s horčíkom, zinkom, omega-3 a pre-workout gummies.",
    "keyIngredients": [
      "Horčík bisglycinát + B6 P5P",
      "Zinok chelát 25 mg",
      "Omega 3 EPA + DHA",
      "Gummies Nakopávač – pre-workout"
    ],
    "warnings": [
      "Obsahuje kofeín a rybí olej; balíček nie je vegánsky.",
      "Pri antikoagulačnej liečbe konzultujte omega-3 s lekárom."
    ],
    "facts": [
      "výhodný balíček",
      "4 produkty"
    ]
  },
  {
    "id": "bundle-immunity-capsules",
    "name": "Výhodný balíček Imunita – kapsuly",
    "url": "/p/vyhodny-balicek-imunita-veganske-kapsule",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules",
      "softgels"
    ],
    "goals": {
      "immunity": 100,
      "daily": 72
    },
    "priority": 96,
    "vegan": false,
    "sugarFree": true,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "kombinácia produktov",
    "package": "4 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Komplexný kapsulový balíček pre každodennú rutinu a imunitnú oblasť.",
    "keyIngredients": [
      "Vitamín D3 + K2 MK-7",
      "Zinok chelát 25 mg",
      "Horčík bisglycinát + B6 P5P",
      "Omega 3 EPA + DHA"
    ],
    "warnings": [
      "Obsahuje rybí olej, preto nie je vegánsky.",
      "Vitamín K a omega-3 konzultujte pri liečbe ovplyvňujúcej zrážanlivosť krvi."
    ],
    "facts": [
      "výhodný balíček",
      "4 produkty"
    ]
  },
  {
    "id": "bundle-vitality",
    "name": "Výhodný balíček Vitalita",
    "url": "/p/vyhodny-balicek-vitalita-veganske-kapsule",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules",
      "softgels"
    ],
    "goals": {
      "daily": 100,
      "energy": 55,
      "immunity": 62,
      "focus": 35
    },
    "priority": 92,
    "vegan": false,
    "sugarFree": true,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "kombinácia produktov",
    "package": "3 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Každodenná kombinácia horčíka, vitamínov D3/K2 a omega-3.",
    "keyIngredients": [
      "Horčík bisglycinát + B6 P5P",
      "Vitamín D3 + K2 MK-7",
      "Omega 3 EPA + DHA"
    ],
    "warnings": [
      "Obsahuje rybí olej, preto nie je vegánsky.",
      "Pri antikoagulačnej liečbe konzultujte zloženie s lekárom."
    ],
    "facts": [
      "výhodný balíček",
      "3 produkty"
    ]
  },
  {
    "id": "bundle-immunity-mixed",
    "name": "Výhodný balíček Imunita – kapsuly + gummies",
    "url": "/p/vyhodny-balicek-imunita-veganske-kapsule-gumove-medvediky",
    "kind": "bundle",
    "audiences": [
      "adult"
    ],
    "forms": [
      "capsules",
      "softgels",
      "gummies"
    ],
    "goals": {
      "immunity": 100,
      "daily": 78
    },
    "priority": 99,
    "vegan": false,
    "sugarFree": false,
    "glutenFree": true,
    "halal": null,
    "caffeine": false,
    "flavor": "kombinácia produktov",
    "package": "4 produkty v balíčku",
    "dose": "podľa dávkovania jednotlivých produktov",
    "supply": "podľa jednotlivých balení",
    "summary": "Rozšírený imunitný balíček kombinujúci kapsuly, softgely a gummies.",
    "keyIngredients": [
      "Horčík bisglycinát + B6 P5P",
      "Vitamín D3 + K2 MK-7",
      "Omega 3 EPA + DHA",
      "Gummies Silná imunita"
    ],
    "warnings": [
      "Obsahuje rybí olej, preto nie je vegánsky.",
      "Vitamín K a omega-3 konzultujte pri liečbe ovplyvňujúcej zrážanlivosť krvi."
    ],
    "facts": [
      "výhodný balíček",
      "4 produkty"
    ]
  }
];

  const QUESTIONS = [
    {
      id: 'audience',
      title: 'Pre koho produkt vyberáte?',
      description: 'Najskôr zvoľte, komu má odporúčanie slúžiť.',
      options: [
        { value: 'adult', label: 'Pre dospelého', description: 'Doplnky a rutiny určené dospelým', icon: 'user' },
        { value: 'child', label: 'Pre dieťa od 3 rokov', description: 'Iba produkty výslovne určené deťom', icon: 'bear' },
        { value: 'family', label: 'Pre celú rodinu', description: 'Rodinné kombinácie s oddelenými produktmi', icon: 'family' }
      ]
    },
    {
      id: 'goal',
      title: 'Na čo sa chcete zamerať?',
      description: 'Vyberte hlavnú oblasť. Odporúčanie sa bude riadiť predovšetkým týmto cieľom.',
      options: [
        { value: 'sleep', label: 'Spánok a večerná rutina', description: 'Produkty vhodné pre večerný režim', icon: 'moon', audiences: ['adult'] },
        { value: 'calm', label: 'Pokoj a psychická pohoda', description: 'Produkty pre pokojnejšiu dennú alebo večernú rutinu', icon: 'leaf-heart', audiences: ['adult'] },
        { value: 'focus', label: 'Sústredenie a mentálny výkon', description: 'Produkty pre pracovnú alebo študijnú rutinu', icon: 'brain', audiences: ['adult'] },
        { value: 'energy', label: 'Energia a aktívny režim', description: 'Produkty vhodné pre aktívny každodenný režim', icon: 'bolt', audiences: ['adult'] },
        { value: 'immunity', label: 'Imunita', description: 'Vitamíny, minerály a rodinné varianty', icon: 'shield', audiences: ['adult', 'child', 'family'] },
        { value: 'beauty', label: 'Vlasy, pokožka a nechty', description: 'Beauty produkty, minerály a kolagén', icon: 'sparkles', audiences: ['adult'] },
        { value: 'mature_skin', label: 'Starostlivosť o pleť 30+', description: 'Kolagén a antioxidačne zamerané zloženie', icon: 'flower', audiences: ['adult'] },
        { value: 'digestion', label: 'Trávenie a mikroflóra', description: 'Probiotiká a súvisiace rutiny', icon: 'digestion', audiences: ['adult'] },
        { value: 'sport', label: 'Šport a fyzická výkonnosť', description: 'Horčík, pre-workout a športové rutiny', icon: 'dumbbell', audiences: ['adult'] },
        { value: 'joints', label: 'Kĺby a pohybový aparát', description: 'Komplexná kĺbová výživa a súvisiace produkty', icon: 'bone', audiences: ['adult'] },
        { value: 'daily', label: 'Každodenný základ', description: 'Univerzálne vitamíny, minerály a omega-3', icon: 'sun', audiences: ['adult'] },
        { value: 'child_daily', label: 'Vitamíny pre dieťa', description: 'Denné gummies pre deti od 3 rokov', icon: 'citrus', audiences: ['child'] }
      ]
    },
    {
      id: 'form',
      title: 'Aká forma vám vyhovuje?',
      description: 'Ak nemáte preferenciu, nechajte rozhodnúť predovšetkým zloženie a zameranie produktu.',
      options: [
        { value: 'any', label: 'Je mi to jedno', description: 'Rozhodne najmä zameranie a zloženie', icon: 'check-circle' },
        { value: 'gummies', label: 'Gumené medvedíky', description: 'Pohodlná ochutená forma', icon: 'bear' },
        { value: 'capsules', label: 'Kapsuly alebo softgely', description: 'Klasická forma bez príchute', icon: 'pill', audiences: ['adult'] },
        { value: 'powder', label: 'Práškové doplnky a kolagény', description: 'Kolagénové zmesi s odmerkou', icon: 'spoon', audiences: ['adult'] },
        { value: 'mixed', label: 'Kombinácia viacerých foriem', description: 'Vhodné, ak vám neprekáža viac produktov v rutine', icon: 'layers', audiences: ['adult', 'family'] }
      ]
    },
    {
      id: 'diet',
      title: 'Je pre vás niektorá vlastnosť produktu dôležitá?',
      description: 'Vyberte iba vtedy, ak je táto podmienka pre vás zásadná.',
      options: [
        { value: 'any', label: 'Bez osobitnej požiadavky', description: 'Neobmedzovať odporúčanie podľa týchto vlastností', icon: 'circle' },
        { value: 'vegan', label: 'Iba vegánske', description: 'Len produkty s potvrdeným vegánskym vyhotovením', icon: 'leaf' },
        { value: 'sugarFree', label: 'Iba bez cukru', description: 'Len produkty jednoznačne označené ako bez cukru', icon: 'sugar-off' },
        { value: 'glutenFree', label: 'Iba bez lepku', description: 'Len produkty s potvrdeným bezlepkovým vyhotovením', icon: 'wheat-off' },
        { value: 'halal', label: 'Iba halal', description: 'Len produkty s potvrdeným označením halal', icon: 'crescent-star' }
      ]
    },
    {
      id: 'stimulants',
      title: 'Chcete sa vyhnúť kofeínu?',
      description: 'Túto otázku zobrazujeme iba vtedy, keď môže skutočne ovplyvniť výber.',
      audiences: ['adult'],
      options: [
        { value: 'any', label: 'Nevadí mi', description: 'Môžu sa zobraziť aj produkty s kofeínom alebo zeleným čajom', icon: 'coffee' },
        { value: 'avoid', label: 'Chcem variant bez kofeínu', description: 'Produkty s kofeínom budú z odporúčania vyradené', icon: 'coffee-off' }
      ]
    }
  ];

  const STYLE_CSS = ":where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) {\n  --mbs-ink: #172820;\n  --mbs-green: #15362b;\n  --mbs-gold: #dbc442;\n  --mbs-gold-soft: #f9f6e8;\n  --mbs-paper: #fff;\n  --mbs-neutral: #f5f6f5;\n  --mbs-white: #fff;\n  --mbs-line: #dce2de;\n  --mbs-muted: #526158;\n  --mbs-cart: #2dbd69;\n  --mbs-cart-hover: #27ae60;\n  --mbs-cart-active: #229e56;\n  --mbs-gold-hover: #e5d05d;\n  --mbs-price: #145633;\n  --mbs-signal: #216747;\n  --mbs-signal-soft: #e8f2ea;\n  --mbs-danger: #9c362d;\n  --mbs-danger-soft: #fceeea;\n  --mbs-radius: 14px;\n  --mbs-control-radius: 8px;\n  --mbs-type: Arial, Helvetica, sans-serif;\n  --mbs-heading-lg: clamp(2.15rem, 4.1vw, 3.4rem);\n  --mbs-heading-md: clamp(1.6rem, 3vw, 2.45rem);\n  --mbs-price-size: clamp(1.18rem, 1.8vw, 1.55rem);\n  --mbs-safe-bottom: max(.45rem, env(safe-area-inset-bottom, 0px));\n}\n\nbody:has(.cookies.CA:not(.hidden):not([hidden]):not(.d-none):not([aria-hidden=\"true\"]), .cookies-modal.show)\n  :where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) {\n  --mbs-dock-position: static;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-icon {\n  width: 1.15em;\n  height: 1.15em;\n  flex: none;\n  display: inline-block;\n  vertical-align: middle;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter) {\n  min-height: 44px;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n  background: var(--mbs-white);\n  color: var(--mbs-ink);\n  padding: .6rem .88rem;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: .5rem;\n  font: 700 .935rem/1.2 var(--mbs-type);\n  text-decoration: none;\n  cursor: pointer;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary {\n  background: var(--mbs-gold);\n  border-color: var(--mbs-gold);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase {\n  background: var(--mbs-cart);\n  border-color: var(--mbs-cart);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter):hover { border-color: var(--mbs-signal); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary:hover:not(:disabled) { background: var(--mbs-gold-hover); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase:hover:not(:disabled) { background: var(--mbs-cart-hover); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase:active:not(:disabled) { background: var(--mbs-cart-active); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary:active:not(:disabled) { background: #d4bb35; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button:not(.mbs-button--primary, .mbs-button--purchase):active:not(:disabled) { background: var(--mbs-neutral); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter):is(:disabled,[aria-disabled=\"true\"]) {\n  color: var(--mbs-muted);\n  background: var(--mbs-neutral);\n  border-color: var(--mbs-line);\n  cursor: default;\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter, .mbs-choice, .mbs-input, .mbs-scroll):focus-visible {\n  outline: 2px solid var(--mbs-signal);\n  outline-offset: 3px;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-tab[aria-selected=\"true\"], .mbs-filter[aria-pressed=\"true\"], .mbs-choice[aria-pressed=\"true\"]) {\n  border-color: var(--mbs-green);\n  background: var(--mbs-signal-soft);\n  color: var(--mbs-green);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-input {\n  width: 100%;\n  min-height: 44px;\n  padding: .65rem .82rem;\n  font: 1rem/1.3 var(--mbs-type);\n  color: var(--mbs-ink);\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-surface, .mbs-product, .mbs-choice) {\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-choice { min-height: 64px; padding: .8rem 1rem; text-align: left; font: inherit; cursor: pointer; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-notice { padding: .84rem 1rem; color: var(--mbs-green); background: var(--mbs-signal-soft); border-radius: var(--mbs-control-radius); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-notice--error { color: var(--mbs-danger); background: var(--mbs-danger-soft); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-empty { padding: 1rem; background: var(--mbs-neutral); border: 1px dashed var(--mbs-line); border-radius: var(--mbs-radius); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-switch { display: inline-flex; gap: .6rem; min-height: 44px; align-items: center; cursor: pointer; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-switch input { accent-color: var(--mbs-signal); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-progress { display: block; width: 100%; height: .75rem; accent-color: var(--mbs-gold); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-price { color: var(--mbs-price); font-size: var(--mbs-price-size); font-weight: 750; font-variant-numeric: tabular-nums; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-mobile-panel {\n  padding: .6rem .7rem;\n  color: var(--mbs-ink);\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-scroll { max-width: 100%; overflow: auto; overscroll-behavior-inline: contain; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table { width: 100%; border-collapse: separate; border-spacing: 0; color: var(--mbs-ink); background: var(--mbs-white); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table :is(th, td) { padding: .65rem .78rem; border-block-end: 1px solid var(--mbs-line); text-align: start; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table thead th { background: var(--mbs-neutral); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-dialog { max-width: min(calc(100% - 2rem), 32rem); padding: 1.4rem; border: 1px solid var(--mbs-line); border-radius: var(--mbs-radius); color: var(--mbs-ink); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-dialog::backdrop { background: #18282073; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading { display: inline-flex; align-items: center; gap: .55rem; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading::before { content: \"\"; width: .9rem; height: .9rem; border: 2px solid var(--mbs-line); border-top-color: var(--mbs-signal); border-radius: 50%; animation: mbs-turn .85s linear infinite; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-chip {\n  display: inline-grid; place-items: center; flex: none; width: 3rem; height: 3rem;\n  border-radius: .65rem; background: var(--mbpg-icon-bg, var(--mbs-neutral));\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon { display: block; width: 2rem; height: 2rem; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-fill { fill: var(--mbpg-icon-fill,#73a785); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-fill2 { fill: var(--mbpg-icon-fill2,#c8ddce); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent { fill: var(--mbpg-icon-accent,var(--mbs-gold)); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.2; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent-fill { fill: var(--mbpg-icon-accent,var(--mbs-gold)); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-paper { fill: white; opacity: .92; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-line { fill: none; stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-line-fill { fill: var(--mbpg-icon-line,#3c704d); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon :is(.mbpg__art-accent-line, .mbpg__art-danger-line, .mbpg__art-paper-line, .mbpg__art-success-line) { fill: none; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent-line { stroke: var(--mbpg-icon-accent,var(--mbs-gold)); stroke-width: 3; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-danger-line { stroke: var(--mbpg-icon-danger,#c94f4f); stroke-width: 5; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-paper-line { stroke: white; stroke-width: 5; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-success-line { stroke: var(--mbs-signal); stroke-width: 4; }\n@keyframes mbs-turn { to { transform: rotate(1turn); } }\n@media (prefers-reduced-motion: reduce) {\n  :where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading::before { animation: none; }\n}\n\n/* The homepage still ships its original ID-scoped guide styles. */\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] {\n  container: mbpg / inline-size;\n  width: min(100%, 1120px);\n  margin: clamp(24px, 5vw, 56px) auto;\n  color: var(--mbs-ink);\n  font: 400 1rem/1.53 var(--mbs-type);\n  text-align: start;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"],\n.mbpg[data-mbpg-design=\"gate3\"] * {\n  box-sizing: border-box;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :where(h2, h3, h4, p, figure) {\n  margin: 0;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :focus-visible {\n  outline: 2px solid var(--mbs-signal);\n  outline-offset: 3px;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] h2[tabindex=\"-1\"]:focus-visible {\n  outline: none;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(h2, h3, h4, p, ul, li, summary) {\n  text-align: start;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__shell {\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n  background: var(--mbs-white);\n  box-shadow: none;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__step {\n  overflow: visible;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__body {\n  padding: clamp(1.15rem, 4.3cqi, 3.2rem);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__topline {\n  display: none;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro {\n  overflow: hidden;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-layout {\n  display: grid;\n  grid-template-columns: minmax(0, 1.08fr) minmax(0, .92fr);\n  background: var(--mbs-green);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-copy {\n  align-self: center;\n  min-width: 0;\n  padding: clamp(1.3rem, 3.2cqi, 2.45rem) clamp(1.2rem, 4.05cqi, 3.35rem);\n  color: var(--mbs-white);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-label {\n  color: #e7e9dd;\n  font-size: .79rem;\n  font-weight: 700;\n  line-height: 1.3;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] :is(.mbpg__title, .mbpg__question-title) {\n  margin: 0;\n  color: var(--mbs-green);\n  font-family: var(--mbs-type);\n  font-size: clamp(1.7rem, 4.2cqi, 3.2rem) !important;\n  line-height: 1.07 !important;\n  font-weight: 750;\n  letter-spacing: -.038em;\n  overflow-wrap: anywhere;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__intro .mbpg__title {\n  max-width: 18ch;\n  margin: .56rem 0 .76rem;\n  color: var(--mbs-white);\n  font-size: clamp(1.95rem, 4.57cqi, 3.35rem) !important;\n  letter-spacing: -.046em;\n  text-wrap: balance;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__lead,\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__question-description {\n  max-width: 62ch;\n  margin-top: .65rem;\n  color: var(--mbs-muted);\n  font-size: clamp(.98rem, 1.55cqi, 1.1rem) !important;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__intro .mbpg__lead {\n  max-width: 42ch;\n  color: var(--mbs-white);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-action,\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__actions {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: .75rem 1rem;\n  margin-top: 1.35rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-action {\n  gap: .55rem .72rem;\n  margin-top: 1.15rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__time {\n  color: #e7e9dd;\n  font-size: .85rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: .55rem;\n  min-height: 46px;\n  padding: .64rem .92rem;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n  background: var(--mbs-white);\n  color: var(--mbs-green);\n  font: 700 .94rem/1.25 var(--mbs-type);\n  text-align: center;\n  text-decoration: none;\n  cursor: pointer;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__button--primary {\n  width: auto;\n  border-color: var(--mbs-gold);\n  background: var(--mbs-gold);\n  color: var(--mbs-ink);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button--ghost {\n  background: transparent;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button:not(.mbs-button--purchase):hover:not(:disabled, [aria-disabled=\"true\"]) {\n  border-color: var(--mbs-signal);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button--primary:hover:not(:disabled) {\n  background: #e9d36a;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button.mbs-button--purchase {\n  border-color: var(--mbs-cart);\n  background: var(--mbs-cart);\n  color: var(--mbs-ink);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button.mbs-button--purchase:hover {\n  background: var(--mbs-cart-hover);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button.mbs-button--purchase:active {\n  background: var(--mbs-cart-active);\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__intro .mbpg__button {\n  min-height: 46px;\n  padding-inline: 1.05rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro :focus-visible {\n  outline-color: var(--mbs-white);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__button:is(:disabled, [aria-disabled=\"true\"]) {\n  opacity: .66;\n  cursor: default;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__shell-status {\n  margin-block-start: .65rem;\n  color: #ffdfa3;\n  font-weight: 700;\n  font-size: .92rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__shell-status[hidden] {\n  display: none;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-media {\n  display: grid;\n  grid-template-columns: minmax(0, .9fr) minmax(0, 1.18fr) minmax(0, .9fr);\n  place-content: center;\n  align-items: center;\n  gap: 0;\n  padding: clamp(.75rem, 2.25cqi, 1.5rem) clamp(.2rem, .85cqi, .85rem);\n  background: var(--mbs-neutral);\n  isolation: isolate;\n  min-width: 0;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-image {\n  display: block;\n  width: 100%;\n  max-width: 100%;\n  height: auto;\n  aspect-ratio: 1;\n  object-fit: contain;\n  mix-blend-mode: multiply;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-image--magnesium {\n  transform: translate(3%, 2%) scale(1.07);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-image--microbiome {\n  transform: translate(-3%, 4%) scale(1.07);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-footer {\n  padding: .9rem clamp(1.15rem, 4.05cqi, 3.35rem) 1rem;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__steps {\n  display: flex !important;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  gap: .5rem 1.25rem;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  color: var(--mbs-green);\n  font-size: .94rem;\n  font-weight: 700;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__steps li {\n  display: flex;\n  align-items: center;\n  gap: .42rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__steps .mbs-icon {\n  color: var(--mbs-signal);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__privacy {\n  margin: .64rem 0 0;\n  padding-top: .6rem;\n  border-top: 1px solid var(--mbs-line);\n  color: var(--mbs-muted);\n  font-size: .78rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__progress {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) max-content;\n  align-items: center;\n  gap: .4rem clamp(.58rem, 1.55cqi, 1.1rem);\n  margin-bottom: clamp(1.4rem, 3.8cqi, 2.8rem);\n  color: var(--mbs-green);\n  font-size: .85rem;\n  font-weight: 700;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__progress-value {\n  font-variant-numeric: tabular-nums;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__progress progress {\n  appearance: none;\n  width: 100%;\n  height: .45rem;\n  border: 0;\n  border-radius: 999px;\n  background: var(--mbs-neutral);\n  color: var(--mbs-gold);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__progress progress::-webkit-progress-bar {\n  border-radius: 999px;\n  background: var(--mbs-neutral);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__progress progress::-webkit-progress-value {\n  border-radius: 999px;\n  background: var(--mbs-gold);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__progress progress::-moz-progress-bar {\n  border-radius: 999px;\n  background: var(--mbs-gold);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__options {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));\n  gap: .7rem;\n  margin-top: 1.45rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.45rem minmax(0, 1fr) 1.05rem;\n  align-items: center;\n  gap: .7rem;\n  min-height: 4.8rem;\n  padding: .75rem .85rem;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n  background: var(--mbs-white);\n  color: var(--mbs-ink);\n  text-align: start;\n  cursor: pointer;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option:hover,\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option.is-selected {\n  border-color: var(--mbs-signal);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option.is-selected {\n  background: var(--mbs-signal-soft);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option:focus-within {\n  outline: 2px solid var(--mbs-signal);\n  outline-offset: 2px;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option input {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  margin: 0;\n  opacity: 0;\n  cursor: pointer;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option-copy {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option-copy strong {\n  display: block;\n  color: var(--mbs-green);\n  font-size: 1rem;\n  line-height: 1.25;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__option-copy small {\n  display: block;\n  margin-top: .18rem;\n  color: var(--mbs-muted);\n  font-size: .84rem;\n  line-height: 1.35;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__radio {\n  width: 1.05rem;\n  height: 1.05rem;\n  border: 1px solid #72847a;\n  border-radius: 50%;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .is-selected .mbpg__radio {\n  border-color: var(--mbs-signal);\n  background: var(--mbs-signal);\n  box-shadow: inset 0 0 0 .19rem var(--mbs-signal-soft);\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__actions--between {\n  justify-content: space-between;\n  padding: 1.02rem 0 0;\n  border: 0;\n  border-top: 1px solid var(--mbs-line);\n  border-radius: 0;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__icon {\n  display: grid;\n  width: 2.45rem;\n  height: 2.45rem;\n  place-items: center;\n  border-radius: .55rem;\n  background: var(--mbpg-icon-bg, var(--mbs-neutral));\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__svg-icon {\n  display: block;\n  width: 1.9rem;\n  height: 1.9rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__loading-state {\n  min-height: 16rem;\n  padding-block: 3rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__loading-icon {\n  margin-bottom: .95rem;\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] :is(.mbpg__eyebrow, .mbpg__match-label) {\n  display: inline-block;\n  margin: 0 0 .6rem;\n  color: var(--mbs-signal);\n  font-size: .8rem;\n  font-weight: 750;\n  letter-spacing: normal;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__result-summary, .mbpg__notice) {\n  display: flex;\n  align-items: flex-start;\n  gap: .7rem;\n  margin-block: 1.18rem;\n  padding: .8rem 1rem;\n  background: var(--mbs-signal-soft);\n  border-radius: var(--mbs-control-radius);\n  overflow-wrap: anywhere;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__result-summary strong {\n  display: block;\n  margin-bottom: .1rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__notice-icon {\n  flex: none;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__featured-product {\n  display: grid;\n  grid-template-columns: minmax(0, .72fr) minmax(0, 1.28fr);\n  align-items: start;\n  overflow: hidden;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-media {\n  display: grid;\n  min-width: 0;\n  place-items: start center;\n  align-self: stretch;\n  padding: clamp(.65rem, 3cqi, 2rem);\n  background: var(--mbs-neutral);\n  isolation: isolate;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-media img {\n  display: block;\n  width: min(100%, 24rem);\n  height: auto;\n  aspect-ratio: 1;\n  object-fit: contain;\n  mix-blend-mode: multiply;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-placeholder .mbpg__svg-icon {\n  width: 76px;\n  height: 76px;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-copy {\n  min-width: 0;\n  padding: clamp(1rem, 2.45cqi, 2rem);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-title {\n  color: var(--mbs-green);\n  font: 750 clamp(1.34rem, 3.15cqi, 2rem)/1.12 var(--mbs-type);\n  letter-spacing: -.023em;\n  overflow-wrap: anywhere;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__product-title, .mbpg__alternative-copy) a {\n  color: inherit;\n  text-decoration: none;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__product-title, .mbpg__alternative-copy) a:hover {\n  text-decoration: underline;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-summary {\n  margin: .72rem 0;\n  color: var(--mbs-muted);\n  font-size: .95rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__price-line, .mbpg__trust-badges) {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: .35rem .7rem;\n  margin-top: .63rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__price-line {\n  font-size: .93rem;\n  font-weight: 750;\n  color: var(--mbs-price);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__price {\n  font-size: var(--mbs-price-size, 1.3rem);\n  font-weight: 800;\n  font-variant-numeric: tabular-nums;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative .mbpg__price {\n  font-size: 1.02rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__purchase-actions {\n  gap: .55rem;\n  margin: .95rem 0 1.12rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__availability {\n  padding: .2rem .43rem;\n  border-radius: .3rem;\n  background: var(--mbs-neutral);\n  color: var(--mbs-muted);\n  font-size: .78rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__availability.is-in {\n  background: var(--mbs-signal-soft);\n  color: var(--mbs-signal);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__availability.is-out {\n  background: #faede8;\n  color: var(--mbs-danger);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__trust-badges {\n  font-size: .8rem;\n  color: var(--mbs-muted);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__trust-badges > span {\n  padding: .17rem .4rem;\n  border: 1px solid var(--mbs-line);\n  border-radius: .28rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__lab-link, .mbpg__alternative-link) {\n  color: var(--mbs-signal);\n  text-underline-offset: .15em;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__why {\n  margin: .8rem 0;\n  padding: .72rem .8rem;\n  border-inline-start: 3px solid var(--mbs-gold);\n  background: var(--mbs-neutral);\n  font-size: .91rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__why, .mbpg__details-content) ul {\n  margin: .35rem 0 0;\n  padding-inline-start: 1.15rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbs-table {\n  width: 100%;\n  margin-block: .9rem;\n  font-size: .86rem;\n  overflow-wrap: anywhere;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbs-table :is(td, th) {\n  padding: .42rem .52rem;\n  text-align: start;\n  vertical-align: top;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__table-scroll table {\n  min-width: 28rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__details, .mbpg__compare) {\n  border-block: 1px solid var(--mbs-line);\n  padding: .35rem 0;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] :is(.mbpg__details, .mbpg__compare) summary {\n  display: list-item;\n  padding: .33rem .35rem;\n  min-height: 44px;\n  color: var(--mbs-green);\n  font-size: .91rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__details-content {\n  padding: .3rem .6rem .65rem;\n  font-size: .9rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__warning-list {\n  color: var(--mbs-danger);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative-title {\n  margin-top: 1.65rem;\n  color: var(--mbs-green);\n  font-size: 1.24rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternatives {\n  margin: .45rem 0 1.2rem;\n  border-block-start: 1px solid var(--mbs-line);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative {\n  display: grid;\n  grid-template-columns: 3.4rem minmax(0, 1fr) minmax(0, auto) auto;\n  align-items: center;\n  gap: .65rem .82rem;\n  padding: .68rem 0;\n  border-bottom: 1px solid var(--mbs-line);\n  overflow-wrap: anywhere;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative-media {\n  display: grid;\n  place-items: center;\n  width: 3.4rem;\n  height: 3.4rem;\n  overflow: hidden;\n  border-radius: .37rem;\n  background: var(--mbs-neutral);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative-media img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative-copy small,\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__next-tools span {\n  display: block;\n  color: var(--mbs-muted);\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative-link {\n  display: inline-flex;\n  align-items: center;\n  min-height: 44px;\n  font-size: .87rem;\n}\n\n.mbpg[data-mbpg-design=\"gate3\"] .mbpg__next-tools {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: .65rem 1rem;\n  margin-block: 1rem;\n  padding: .8rem 1rem;\n  background: var(--mbs-neutral);\n  border-radius: var(--mbs-control-radius);\n}\n\n:is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .tldr-box {\n  margin: 0;\n  padding: .7rem .8rem;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n  background: var(--mbs-white);\n  color: var(--mbs-muted);\n  font-size: .81rem;\n}\n\n@container mbpg (max-width: 43rem) {\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-layout,\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__featured-product {\n    grid-template-columns: minmax(0, 1fr);\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-media {\n    grid-template-columns: minmax(0, 6.9rem) minmax(0, 8.35rem) minmax(0, 6.9rem);\n    justify-content: center;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-media img {\n    width: min(100%, 14rem);\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__product-media {\n    min-height: 7rem;\n  }\n}\n\n@container mbpg (max-width: 32rem) {\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-media {\n    padding-block: .52rem;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-footer {\n    padding-block: .72rem .8rem;\n  }\n\n  :is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__steps {\n    display: grid !important;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: .38rem .55rem;\n    font-size: .88rem;\n    line-height: 1.28;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__steps svg {\n    flex-shrink: 0;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__options {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr);\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__option {\n    grid-template-columns: 2.15rem minmax(0, 1fr) .95rem;\n    padding: .65rem;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__icon {\n    width: 2.15rem;\n    height: 2.15rem;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative {\n    grid-template-columns: 3.4rem minmax(0, 1fr) auto;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative .mbpg__price-line {\n    grid-column: 2 / -1;\n    grid-row: 2;\n    margin: 0;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__alternative-link {\n    grid-row: 1;\n    grid-column: 3;\n  }\n\n  :is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__actions--between {\n    display: grid;\n    grid-template-columns: minmax(3.75rem, auto) minmax(0, 1fr);\n    gap: .55rem;\n  }\n\n  :is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__actions--sticky {\n    position: var(--mbs-dock-position, sticky);\n    z-index: 4;\n    bottom: var(--mbs-safe-bottom, env(safe-area-inset-bottom, 0px));\n    margin-inline: calc(-1 * clamp(1.15rem, 4.3cqi, 3.2rem));\n    padding: .55rem clamp(1.15rem, 4.3cqi, 3.2rem);\n    border: 1px solid var(--mbs-line);\n    border-radius: var(--mbs-radius);\n    background: var(--mbs-white);\n    box-shadow: 0 -4px 15px rgb(21 54 43 / 6%);\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__option {\n    scroll-margin-block-end: 4.5rem;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__purchase-actions {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n\n@container mbpg (max-width: 22rem) {\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-copy {\n    padding-inline: 1rem;\n  }\n\n  :is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__intro .mbpg__title {\n    font-size: 1.77rem !important;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-action {\n    gap: .55rem;\n  }\n\n  :is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__intro .mbpg__button {\n    padding-inline: .65rem;\n    font-size: .9rem;\n  }\n\n  .mbpg[data-mbpg-design=\"gate3\"] .mbpg__intro-action .mbs-icon {\n    display: none;\n  }\n\n  :is(#mybears-product-guide-homepage, .mbpg)[data-mbpg-design=\"gate3\"] .mbpg__steps {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n";

  function introPhoto(path, fallback) {
    const configured = window.MBPG_CONFIG?.productImages?.[path];
    const source = typeof configured === 'string' && configured ? configured : fallback;
    return source.replace(/[&<>"']/g, (character) => '&#' + character.charCodeAt(0) + ';');
  }

  function progressText(completed, total) {
    return Math.round(completed / total * 100) + ' % dokončených';
  }

  function updateGuideProgress(root, completed, total) {
    const meter = root.querySelector('.mbpg__progress progress');
    root.querySelector('[data-mbpg-step]').textContent = 'Krok ' + (completed + 1) + ' z ' + total;
    root.querySelector('[data-mbpg-percent]').textContent = progressText(completed, total);
    meter.max = total;
    meter.value = completed;
  }

  function mergeConfig(base, override) {
    return Object.assign({}, base, override || {});
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function unique(values) {
    return Array.from(new Set((values || []).filter(Boolean)));
  }

  function selectorEscape(value) {
    if (window.CSS && typeof window.CSS.escape === 'function') return window.CSS.escape(String(value));
    return String(value).replace(/[^a-zA-Z0-9_-]/g, (character) => `\\${character}`);
  }

  function fullUrl(path) {
    try { return new URL(path, runtimeConfig.siteOrigin || window.location.origin).href; }
    catch (_) { return path; }
  }

  // MyBears Product Guide 2.0 metadata.
  // Lab status is informational only; it never makes a product medically more suitable.
  const LAB_TESTED_PRODUCT_IDS = new Set([
    'magnesium-bisglycinate',
    'magnesium-malate-potassium',
    'zinc-bisglycinate',
    'vitamin-d3-k2',
    'iron-c-b12-b9',
    'green-mix',
    'joint-collagen',
    'beauty-collagen'
  ]);

  // Products containing iron are not automatically recommended from a generic lifestyle goal.
  // They remain in the catalogue, but require deliberate product selection outside this guide.
  const GUIDE_RESTRICTED_PRODUCT_IDS = new Set([
    'iron-c-b12-b9',
    'bundle-beauty-iron'
  ]);

  function isLabTested(product) {
    return Boolean(product && LAB_TESTED_PRODUCT_IDS.has(product.id));
  }

  function isGuideEligible(product) {
    return Boolean(product && !GUIDE_RESTRICTED_PRODUCT_IDS.has(product.id));
  }

  function availabilityWeight(live) {
    if (!runtimeConfig.preferInStock) return 0;
    if (live?.availability === 'in') return 2;
    if (live?.availability === 'out') return 0;
    return 1;
  }

  function availabilityMarkup(live, loadingLabel = 'Overujeme cenu a dostupnosť…') {
    if (!live) return `<span>${escapeHtml(loadingLabel)}</span>`;
    const availabilityText = live.availability === 'in'
      ? 'Skladom'
      : live.availability === 'out'
        ? 'Momentálne nedostupné'
        : 'Dostupnosť na detaile';
    const availabilityClass = live.availability === 'in' ? ' is-in' : live.availability === 'out' ? ' is-out' : '';
    return `${live.price ? `<span class="mbpg__price mbs-price">${escapeHtml(live.price)}</span>` : '<span>Cena na detaile produktu</span>'}<span class="mbpg__availability${availabilityClass}">${availabilityText}</span>`;
  }

  function productTrustBadges(product) {
    return unique([
      isLabTested(product) ? 'Laboratórne overené' : null,
      product.vegan === true ? 'Vegan' : null,
      product.glutenFree === true ? 'Bez lepku' : null,
      product.halal === true ? 'Halal' : null
    ]);
  }

  function productHighlights(product) {
    const ingredients = (product.keyIngredients || []).slice(0, 2);
    return unique([
      ...ingredients,
      ...(product.facts || []).slice(0, 1),
      isLabTested(product) ? 'laboratórne overené' : null
    ]).slice(0, 3);
  }

  function productIconKey(product) {
    if (product.kind === 'bundle') return 'gift';
    if (product.forms.includes('gummies')) return 'bear';
    if (product.forms.includes('powder')) return 'spoon';
    if (product.forms.includes('softgels') || product.forms.includes('capsules')) return 'pill';
    return 'package';
  }

  function formatBooleanLabel(value, trueLabel) {
    return value === true ? trueLabel : null;
  }

  function productBadges(product) {
    return unique([
      product.kind === 'bundle' ? 'výhodný balíček' : null,
      ...product.forms.map((form) => FORM_LABELS[form]),
      isLabTested(product) ? 'laboratórne overené' : null,
      formatBooleanLabel(product.vegan, 'vegan'),
      formatBooleanLabel(product.sugarFree, 'bez cukru'),
      formatBooleanLabel(product.glutenFree, 'bez lepku'),
      formatBooleanLabel(product.halal, 'halal'),
      product.caffeine ? 'obsahuje kofeín / zelený čaj' : null
    ]);
  }

  function findOption(questionId, value) {
    const question = QUESTIONS.find((item) => item.id === questionId);
    return question?.options.find((item) => item.value === value) || null;
  }

  function isAllowedForAudience(item, audience) {
    return !Array.isArray(item.audiences) || item.audiences.includes(audience);
  }

  function productMatchesSelectedForm(product, selectedForm) {
    if (!selectedForm || selectedForm === 'any') return true;
    const forms = unique(product.forms || []);
    if (!forms.length) return false;

    if (selectedForm === 'capsules') {
      return forms.every((form) => form === 'capsules' || form === 'softgels');
    }
    if (selectedForm === 'gummies') return forms.length === 1 && forms[0] === 'gummies';
    if (selectedForm === 'powder') return forms.length === 1 && forms[0] === 'powder';
    if (selectedForm === 'mixed') return product.kind === 'bundle' && forms.length > 1;
    return forms.includes(selectedForm);
  }

  function matchesProductFilters(product, answers, includeGoalThreshold = true) {
    if (!isGuideEligible(product)) return false;

    const audience = answers.audience;
    if (audience && !product.audiences.includes(audience)) return false;

    if (includeGoalThreshold && answers.goal) {
      const goalScore = Number(product.goals?.[answers.goal] || 0);
      if (goalScore < Number(runtimeConfig.minimumGoalScore || 30)) return false;
    }

    if (!productMatchesSelectedForm(product, answers.form)) return false;
    if (answers.diet && answers.diet !== 'any' && product[answers.diet] !== true) return false;
    if (answers.stimulants === 'avoid' && product.caffeine === true) return false;

    return true;
  }

  function candidateProducts(answers, includeGoalThreshold = true) {
    return CATALOG.filter((product) => matchesProductFilters(product, answers || {}, includeGoalThreshold));
  }

  function candidateCount(answers, includeGoalThreshold = true) {
    return candidateProducts(answers, includeGoalThreshold).length;
  }

  function hasCandidate(answers, includeGoalThreshold = true) {
    return candidateCount(answers, includeGoalThreshold) > 0;
  }

  function strictMatch(product, answers) {
    return matchesProductFilters(product, answers, true);
  }

  function scoreProduct(product, answers) {
    let score = Number(product.priority || 0) / 10;
    const reasons = [];
    const goalScore = Number(product.goals?.[answers.goal] || 0);
    score += goalScore;

    if (goalScore >= 80) reasons.push(`veľmi dobre zodpovedá oblasti „${GOAL_LABELS[answers.goal] || answers.goal}“`);
    else if (goalScore > 0) reasons.push(`zodpovedá oblasti „${GOAL_LABELS[answers.goal] || answers.goal}“`);

    if (answers.form && answers.form !== 'any' && productMatchesSelectedForm(product, answers.form)) {
      score += 22;
      if (answers.form === 'capsules') reasons.push('vyhovuje kapsulová alebo softgelová forma');
      else if (answers.form === 'mixed') reasons.push('vyhovuje kombinácia viacerých foriem');
      else reasons.push(`vyhovuje forma ${FORM_LABELS[answers.form] || answers.form}`);
    }

    // Without an explicit preference, a simple single product is easier to start with.
    if (product.kind === 'single') score += 5;
    else if (product.kind === 'bundle') score -= 2;

    if (answers.diet && answers.diet !== 'any' && product[answers.diet] === true) {
      score += 10;
      const dietLabels = {
        vegan: 'spĺňa vegánske vyhotovenie',
        sugarFree: 'je bez cukru',
        glutenFree: 'je bez lepku',
        halal: 'má potvrdené označenie halal'
      };
      reasons.push(dietLabels[answers.diet]);
    }

    if (answers.stimulants === 'avoid' && product.caffeine === false) {
      score += 4;
      reasons.push('neobsahuje kofeín');
    }

    // Trust information is shown to the user, but only gives a tiny tie-break boost.
    // It must never override suitability for the selected goal.
    if (isLabTested(product)) score += 1;

    const highlights = productHighlights(product);
    highlights.forEach((item) => {
      if (reasons.length < 3) reasons.push(item);
    });

    return { product, score, reasons: unique(reasons).slice(0, 3), live: null };
  }

  function rankProducts(answers, maxResults) {
    const ranked = CATALOG
      .filter((product) => strictMatch(product, answers))
      .map((product) => scoreProduct(product, answers))
      .sort((a, b) => b.score - a.score || b.product.priority - a.product.priority || a.product.name.localeCompare(b.product.name, 'sk'));

    return ranked.slice(0, Math.max(1, Number(maxResults) || 3));
  }

  async function enrichRankingWithAvailability(entries, maxResults) {
    if (!runtimeConfig.enableLiveHydration || !entries.length) {
      return entries.slice(0, Math.max(1, Number(maxResults) || 3));
    }

    const enriched = await Promise.all(entries.map(async (entry) => {
      const live = await hydrateProduct(entry.product);
      return Object.assign({}, entry, { live });
    }));

    enriched.sort((a, b) => {
      const availabilityDifference = availabilityWeight(b.live) - availabilityWeight(a.live);
      if (availabilityDifference) return availabilityDifference;
      return b.score - a.score || b.product.priority - a.product.priority || a.product.name.localeCompare(b.product.name, 'sk');
    });

    const limit = Math.max(1, Number(maxResults) || 3);
    const notOut = enriched.filter((entry) => entry.live?.availability !== 'out');
    if (runtimeConfig.preferInStock && notOut.length) return notOut.slice(0, limit);
    return enriched.slice(0, limit);
  }

  async function rankProductsWithSafetyFallback(answers, maxResults) {
    const poolSize = Math.max(
      Number(maxResults) || 3,
      Number(runtimeConfig.availabilityCandidatePool) || 6,
      (Number(maxResults) || 3) * 3
    );

    const strictPool = rankProducts(answers, poolSize);
    if (strictPool.length) {
      const entries = await enrichRankingWithAvailability(strictPool, maxResults);
      return { entries, fallbackUsed: false, relaxed: [] };
    }

    // Defensive fallback for stale state or a changed catalogue. We only relax secondary preferences.
    const relaxedAnswers = Object.assign({}, answers, {
      form: 'any',
      stimulants: 'any'
    });
    const fallbackPool = rankProducts(relaxedAnswers, poolSize);
    const fallback = await enrichRankingWithAvailability(fallbackPool, maxResults);
    return {
      entries: fallback,
      fallbackUsed: fallback.length > 0,
      relaxed: fallback.length ? ['forma', 'kofeín'] : []
    };
  }

  function buildCartUrl(product) {
    const url = new URL(product.url, runtimeConfig.siteOrigin || window.location.origin);
    url.searchParams.set('addtocart', '1');
    url.searchParams.set('quantity', '1');
    url.searchParams.set('return', 'back');
    return url.href;
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID) || document.querySelector('#mbpg-lazy-shell-styles[data-mbpg-design="gate3"]')) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = STYLE_CSS;
    document.head.appendChild(style);
  }

  function collectJsonLd(value, output) {
    if (!value) return;
    if (Array.isArray(value)) {
      value.forEach((item) => collectJsonLd(item, output));
      return;
    }
    if (typeof value !== 'object') return;
    output.push(value);
    if (value['@graph']) collectJsonLd(value['@graph'], output);
  }

  function parseProductPage(html, product) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const nodes = [];
    doc.querySelectorAll('script[type="application/ld+json"]').forEach((script) => {
      try { collectJsonLd(JSON.parse(script.textContent), nodes); }
      catch (_) { /* malformed third-party JSON-LD is ignored */ }
    });

    const schemaProduct = nodes.find((node) => {
      const type = node?.['@type'];
      return type === 'Product' || (Array.isArray(type) && type.includes('Product'));
    });
    const offer = Array.isArray(schemaProduct?.offers) ? schemaProduct.offers[0] : schemaProduct?.offers;

    const schemaImage = Array.isArray(schemaProduct?.image) ? schemaProduct.image[0] : schemaProduct?.image;
    const metaImage = doc.querySelector('meta[property="og:image"]')?.content || doc.querySelector('link[itemprop="image"]')?.href;
    const rawPrice = offer?.price || doc.querySelector('meta[property="product:price:amount"]')?.content || doc.querySelector('[itemprop="price"]')?.getAttribute('content');
    const currency = offer?.priceCurrency || doc.querySelector('meta[property="product:price:currency"]')?.content || 'EUR';
    const availabilityRaw = String(offer?.availability || doc.querySelector('link[itemprop="availability"]')?.href || '');
    let availability = 'unknown';
    if (/InStock|LimitedAvailability|PreOrder/i.test(availabilityRaw)) availability = 'in';
    if (/OutOfStock|Discontinued|SoldOut/i.test(availabilityRaw)) availability = 'out';

    const priceNumber = Number(String(rawPrice || '').replace(/\s/g, '').replace(',', '.'));
    let price = null;
    if (Number.isFinite(priceNumber) && priceNumber > 0) {
      try {
        price = new Intl.NumberFormat('sk-SK', { style: 'currency', currency, maximumFractionDigits: 0 }).format(priceNumber);
      } catch (_) {
        price = `${priceNumber} ${currency}`;
      }
    }

    return {
      image: schemaImage || metaImage || null,
      price,
      availability,
      sku: schemaProduct?.sku || null,
      liveName: schemaProduct?.name || product.name
    };
  }

  async function hydrateProduct(product) {
    if (pageCache.has(product.id)) return pageCache.get(product.id);

    const promise = (async () => {
      const controller = typeof AbortController === 'function' ? new AbortController() : null;
      const timeoutMs = Math.max(500, Number(runtimeConfig.liveHydrationTimeoutMs) || 3500);
      const timeoutId = controller ? window.setTimeout(() => controller.abort(), timeoutMs) : null;

      try {
        const response = await fetch(fullUrl(product.url), {
          credentials: 'same-origin',
          headers: { Accept: 'text/html' },
          cache: 'default',
          signal: controller?.signal
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const html = await response.text();
        return parseProductPage(html, product);
      } catch (error) {
        if (runtimeConfig.debug) console.warn('[MyBears Product Guide] Live product data failed:', product.id, error);
        return { image: null, price: null, availability: 'unknown', sku: null, liveName: product.name };
      } finally {
        if (timeoutId) window.clearTimeout(timeoutId);
      }
    })();

    pageCache.set(product.id, promise);
    return promise;
  }

  function sendEvent(root, name, detail) {
    const safeDetail = Object.assign({ version: VERSION }, detail || {});
    root.dispatchEvent(new CustomEvent(`mbpg:${name}`, { bubbles: true, detail: safeDetail }));
    if (runtimeConfig.analytics && Array.isArray(window.dataLayer)) {
      window.dataLayer.push(Object.assign({ event: ({ start: 'pruvodce_zahajeni', complete: 'pruvodce_dokonceni', product_click: 'pruvodce_klik_na_produkt', add_to_cart: 'pruvodce_klik_vlozit_do_kosiku' })[name] || `pruvodce_${name}`, mbpg_version: VERSION }, safeDetail));
    }
  }

  class ProductGuide {
    constructor(root) {
      this.root = root;
      this.uid = `mbpg-${++instanceCounter}`;
      this.answers = {};
      this.stepIndex = -1;
      this.visibleQuestions = [];
      this.results = [];
      this.resultRequestId = 0;
      this.boundClick = this.onClick.bind(this);
      this.boundChange = this.onChange.bind(this);
      this.root.addEventListener('click', this.boundClick);
      this.root.addEventListener('change', this.boundChange);
      this.root.classList.add('mbpg');
      this.root.setAttribute('data-mbpg-ready', VERSION);
      this.root.setAttribute('data-mbpg-design', 'gate3');
      this.renderIntro();
    }

    destroy() {
      this.root.removeEventListener('click', this.boundClick);
      this.root.removeEventListener('change', this.boundChange);
      this.root.removeAttribute('data-mbpg-ready');
      this.root.innerHTML = '';
    }

    currentAudience() {
      return this.answers.audience || null;
    }

    getVisibleQuestions() {
      const audience = this.currentAudience();
      const visible = [];
      const priorAnswers = {};

      for (const question of QUESTIONS) {
        if (question.audiences && audience && !question.audiences.includes(audience)) continue;

        let options = question.options
          .filter((option) => !option.audiences || !audience || option.audiences.includes(audience))
          .map((option) => {
            const proposedAnswers = Object.assign({}, priorAnswers, { [question.id]: option.value });
            return Object.assign({}, option, { candidateCount: candidateCount(proposedAnswers, true) });
          })
          .filter((option) => option.candidateCount > 0);

        // A question with only the neutral answer would not refine the result.
        // The stimulant question is also omitted unless the customer has a real choice.
        if (!options.length) continue;
        if (question.id === 'stimulants' && options.length < 2) continue;
        if (options.length === 1 && options[0].value === 'any') continue;

        visible.push(Object.assign({}, question, { options }));

        const storedValue = this.answers[question.id];
        if (storedValue && options.some((option) => option.value === storedValue)) {
          priorAnswers[question.id] = storedValue;
        }
      }

      return visible;
    }

    scrollIntoView() {
      const rect = this.root.getBoundingClientRect();
      const offset = Number(runtimeConfig.scrollOffset || 0);
      const top = Math.max(0, window.scrollY + rect.top - offset);
      if (Math.abs(window.scrollY - top) > 1) {
        window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
    }

    renderIntro() {
      this.resultRequestId += 1;
      this.root.innerHTML = `
      <section class="mbpg__shell mbpg__intro" aria-labelledby="${this.uid}-title">
        <div class="mbpg__intro-layout">
          <div class="mbpg__intro-copy">
            <p class="mbpg__intro-label">Produktový sprievodca MyBears</p>
            <h2 class="mbpg__title" id="${this.uid}-title">Pomôžeme vám vybrať vhodný produkt</h2>
            <p class="mbpg__lead">Povedzte nám, na čo sa chcete zamerať a aká forma vám vyhovuje. Odporučíme vhodné produkty MyBears a vysvetlíme prečo.</p>
            <div class="mbpg__intro-action">
              <button class="mbpg__button mbpg__button--primary mbs-button mbs-button--primary" type="button" data-mbpg-action="start"><span>Nájsť vhodný produkt</span><svg class="mbs-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12h14m-5-5 5 5-5 5"/></svg></button>
              <span class="mbpg__time">Približne 1 minúta</span>
            </div>
            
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

    start() {
      this.answers = {};
      this.stepIndex = 0;
      this.visibleQuestions = this.getVisibleQuestions();
      sendEvent(this.root, 'start', {});
      this.renderQuestion();
      this.scrollIntoView();
    }

    renderQuestion() {
      this.visibleQuestions = this.getVisibleQuestions();
      if (this.stepIndex >= this.visibleQuestions.length) this.stepIndex = this.visibleQuestions.length - 1;
      const question = this.visibleQuestions[this.stepIndex];
      if (!question) return this.renderResults();

      if (this.answers[question.id] && !question.options.some((option) => option.value === this.answers[question.id])) {
        delete this.answers[question.id];
      }

      const selected = this.answers[question.id];
      const current = this.stepIndex + 1;
      const total = this.visibleQuestions.length;
      const titleId = `${this.uid}-question-${question.id}`;

      this.root.innerHTML = `
        <section class="mbpg__shell mbpg__step" aria-labelledby="${titleId}">
          <div class="mbpg__topline"></div>
          <div class="mbpg__body">
            <div class="mbpg__progress">
              <span data-mbpg-step>Krok ${current} z ${total}</span>
              <progress class="mbs-progress" aria-label="Dokončené kroky" value="${this.stepIndex}" max="${total}"></progress>
              <span class="mbpg__progress-value" data-mbpg-percent>${progressText(this.stepIndex, total)}</span>
            </div>

            <h2 class="mbpg__question-title" id="${titleId}" tabindex="-1">${escapeHtml(question.title)}</h2>
            ${question.description ? `<p class="mbpg__question-description">${escapeHtml(question.description)}</p>` : ''}

            <div class="mbpg__options" role="radiogroup" aria-labelledby="${titleId}">
              ${question.options.map((option, index) => `
                <label class="mbpg__option mbs-choice${selected === option.value ? ' is-selected' : ''}">
                  <input type="radio" name="${this.uid}-${escapeHtml(question.id)}" value="${escapeHtml(option.value)}" ${selected === option.value ? 'checked' : ''}>
                  <span class="mbpg__icon mbpg__option-icon" style="${iconStyleVars(question.id === 'audience' && option.value === 'child' ? 'child' : option.icon || 'circle')}" aria-hidden="true">${iconSvg(question.id === 'audience' && option.value === 'child' ? 'child' : option.icon || 'circle')}</span>
                  <span class="mbpg__option-copy"><strong>${escapeHtml(option.label)}</strong><small>${escapeHtml(option.description || '')}</small></span>
                  <span class="mbpg__radio" aria-hidden="true"></span>
                </label>`).join('')}
            </div>

            <div class="mbpg__actions mbpg__actions--between${question.options.length > 6 ? ' mbpg__actions--sticky mbs-mobile-panel' : ''}" role="group" aria-label="Ovládanie sprievodcu">
              <button class="mbpg__button mbpg__button--secondary" type="button" data-mbpg-action="back">${this.stepIndex === 0 ? 'Zrušiť' : 'Späť'}</button>
              <button class="mbpg__button mbpg__button--primary" type="button" data-mbpg-action="next" ${selected ? '' : 'disabled'}>${current === total ? 'Zobraziť odporúčanie' : 'Pokračovať'}</button>
            </div>
          </div>
        </section>`;

      requestAnimationFrame(() => this.root.querySelector('.mbpg__question-title')?.focus({ preventScroll: true }));
    }

    selectAnswer(input) {
      const question = this.visibleQuestions[this.stepIndex];
      if (!question) return;
      this.answers[question.id] = input.value;

      const questionIndex = QUESTIONS.findIndex((item) => item.id === question.id);
      QUESTIONS.slice(questionIndex + 1).forEach((item) => delete this.answers[item.id]);

      const allowedQuestions = this.getVisibleQuestions();
      const allowedQuestionIds = new Set(allowedQuestions.map((item) => item.id));
      Object.keys(this.answers).forEach((key) => {
        if (!allowedQuestionIds.has(key)) delete this.answers[key];
      });
      allowedQuestions.forEach((item) => {
        if (this.answers[item.id] && !item.options.some((option) => option.value === this.answers[item.id])) delete this.answers[item.id];
      });

      this.root.querySelectorAll('.mbpg__option').forEach((item) => item.classList.remove('is-selected'));
      input.closest('.mbpg__option')?.classList.add('is-selected');
      const next = this.root.querySelector('[data-mbpg-action="next"]');
      if (next) {
        next.disabled = false;
        next.textContent = this.stepIndex + 1 === allowedQuestions.length ? 'Zobraziť odporúčanie' : 'Pokračovať';
      }
      updateGuideProgress(this.root, this.stepIndex, allowedQuestions.length);
    }

    next() {
      const question = this.visibleQuestions[this.stepIndex];
      if (!question || !this.answers[question.id]) return;

      // Defensive invariant: an accepted answer must always leave at least one product.
      if (!hasCandidate(this.answers, true)) {
        delete this.answers[question.id];
        this.renderQuestion();
        return;
      }

      this.visibleQuestions = this.getVisibleQuestions();
      if (this.stepIndex >= this.visibleQuestions.length - 1) return this.renderResults();
      this.stepIndex += 1;
      this.renderQuestion();
      this.scrollIntoView();
    }

    back() {
      if (this.stepIndex <= 0) {
        this.renderIntro();
        this.root.querySelector('[data-mbpg-action="start"]')?.focus({ preventScroll: true });
        return;
      }
      this.stepIndex -= 1;
      this.renderQuestion();
      this.scrollIntoView();
    }

    answerSummary() {
      return this.visibleQuestions
        .map((question) => findOption(question.id, this.answers[question.id])?.label)
        .filter(Boolean);
    }

    featuredProductCard(entry) {
      const product = entry.product;
      const live = entry.live || null;
      const detailUrl = fullUrl(product.url);
      const warnings = product.warnings || [];
      const trustBadges = productTrustBadges(product);
      const specialBadges = productBadges(product)
        .filter((tag) => !['gumené medvedíky', 'kapsuly', 'softgely', 'prášok', 'kombinácia foriem', 'výhodný balíček', 'laboratórne overené'].includes(tag));
      const labLink = isLabTested(product)
        ? `<a class="mbpg__lab-link" href="${escapeHtml(fullUrl(runtimeConfig.labAnalysesUrl))}">Laboratórne analýzy</a>`
        : '';
      const imageMarkup = live?.image
        ? `<img src="${escapeHtml(fullUrl(live.image))}" alt="${escapeHtml(product.name)}" loading="lazy" decoding="async">`
        : `<div class="mbpg__product-placeholder" style="${iconStyleVars(productIconKey(product))}" aria-hidden="true">${iconSvg(productIconKey(product))}</div>`;
      const addToCart = runtimeConfig.enableAddToCart
        ? (live?.availability === 'out'
          ? `<span class="mbpg__button mbpg__button--ghost" aria-disabled="true">Momentálne nedostupné</span>`
          : `<a class="mbpg__button mbs-button mbs-button--purchase" href="${escapeHtml(buildCartUrl(product))}" data-mbpg-add="${escapeHtml(product.id)}">Do košíka</a>`)
        : '';

      return `
        <article class="mbpg__featured-product mbs-product" data-mbpg-product-id="${escapeHtml(product.id)}" id="${this.uid}-product-${escapeHtml(product.id)}">
          <div class="mbpg__product-media" data-mbpg-media>${imageMarkup}</div>
          <div class="mbpg__product-copy">
            <span class="mbpg__match-label">Naše odporúčanie</span>
            <h3 class="mbpg__product-title"><a href="${escapeHtml(detailUrl)}" data-mbpg-product-link="${escapeHtml(product.id)}">${escapeHtml(product.name)}</a></h3>
            <div class="mbpg__price-line" data-mbpg-price>${availabilityMarkup(live)}</div>
            ${trustBadges.length ? `<div class="mbpg__trust-badges">${trustBadges.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}${labLink}</div>` : ''}
            <p class="mbpg__product-summary">${escapeHtml(product.summary)}</p>

            <div class="mbpg__actions mbpg__purchase-actions">
              ${addToCart}
              <a class="mbpg__button mbpg__button--secondary mbs-button" href="${escapeHtml(detailUrl)}" data-mbpg-product-link="${escapeHtml(product.id)}">Detail produktu</a>
            </div>

            <div class="mbpg__why">
              <strong>Prečo zodpovedá vášmu výberu</strong>
              <ul>${(entry.reasons || []).map((reason) => `<li>${escapeHtml(reason)}</li>`).join('')}</ul>
            </div>

            <table class="mbpg__facts-table mbs-table">
              <thead><tr><th scope="col">Parameter</th><th scope="col">Informácie</th></tr></thead>
              <tbody>
                <tr><th scope="row">Balenie</th><td>${escapeHtml(product.package)}</td></tr>
                <tr><th scope="row">Dávkovanie</th><td>${escapeHtml(product.dose)}</td></tr>
                <tr><th scope="row">Vystačí</th><td>${escapeHtml(product.supply)}</td></tr>
                ${product.flavor ? `<tr><th scope="row">Príchuť</th><td>${escapeHtml(product.flavor)}</td></tr>` : ''}
                <tr><th scope="row">Vyhotovenie</th><td>${escapeHtml(specialBadges.join(' · ') || 'bez osobitnej požiadavky')}</td></tr>
              </tbody>
            </table>

            <details class="mbpg__details">
              <summary>Podrobnosti o zložení a použití</summary>
              <div class="mbpg__details-content">
                <h4>${product.kind === 'bundle' ? 'Obsah balíčka' : 'Hlavné zložky'}</h4>
                <ul>${(product.keyIngredients || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
                ${warnings.length ? `<h4>Upozornenie pred užívaním</h4><ul class="mbpg__warning-list">${warnings.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}
              </div>
            </details>


          </div>
        </article>`;
    }

    alternativeProductRow(entry) {
      const product = entry.product;
      const live = entry.live || null;
      const detailUrl = fullUrl(product.url);
      const compactInfo = unique([
        product.forms.map((form) => FORM_LABELS[form] || form).join(', '),
        product.kind === 'bundle' ? 'výhodný balíček' : null,
        isLabTested(product) ? 'laboratórne overené' : null,
        product.vegan === true ? 'vegan' : null
      ]).join(' · ');

      const image = live?.image
        ? `<img src="${escapeHtml(fullUrl(live.image))}" alt="" loading="lazy" decoding="async">`
        : `<span class="mbpg__alternative-placeholder" aria-hidden="true">${iconSvg('package-check')}</span>`;

      return `
        <article class="mbpg__alternative" data-mbpg-product-id="${escapeHtml(product.id)}" id="${this.uid}-product-${escapeHtml(product.id)}">
          <span class="mbpg__alternative-media" data-mbpg-media>${image}</span>
          <span class="mbpg__alternative-copy">
            <strong><a href="${escapeHtml(detailUrl)}" data-mbpg-product-link="${escapeHtml(product.id)}">${escapeHtml(product.name)}</a></strong>
            <small>${escapeHtml(compactInfo || product.summary)}</small>
          </span>
          <span class="mbpg__price-line" data-mbpg-price>${availabilityMarkup(live, 'Overujeme…')}</span>
          <a class="mbpg__alternative-link" href="${escapeHtml(detailUrl)}" data-mbpg-product-link="${escapeHtml(product.id)}">Detail</a>
        </article>`;
    }

    comparisonTable(entries) {
      if (!runtimeConfig.enableComparison || entries.length < 2) return '';
      const rows = [
        ['Forma', (p) => p.forms.map((form) => FORM_LABELS[form] || form).join(', ')],
        ['Typ', (p) => p.kind === 'bundle' ? 'výhodný balíček' : 'samostatný produkt'],
        ['Balenie', (p) => p.package],
        ['Dávkovanie', (p) => p.dose],
        ['Vystačí', (p) => p.supply],
        ['Laboratórne overenie', (p) => isLabTested(p) ? 'áno – výsledky na webe' : 'bez zverejnenej analýzy v sprievodcovi'],
        ['Vyhotovenie', (p) => productBadges(p).filter((tag) => !['gumené medvedíky','kapsuly','softgely','prášok','kombinácia foriem','výhodný balíček'].includes(tag)).join(', ') || 'bez potvrdeného osobitného označenia'],
        ['Hlavný obsah', (p) => (p.keyIngredients || []).slice(0, 4).join('; ')]
      ];
      return `
        <details class="mbpg__compare">
          <summary>Porovnať odporúčané produkty</summary>
          <div class="mbpg__table-scroll mbs-scroll" tabindex="0" role="region" aria-label="Porovnanie odporúčaných produktov">
            <table class="mbs-table">
              <thead><tr><th scope="col">Parameter</th>${entries.map((entry) => `<th scope="col">${escapeHtml(entry.product.name)}</th>`).join('')}</tr></thead>
              <tbody>${rows.map(([label, getter]) => `<tr><th scope="row">${escapeHtml(label)}</th>${entries.map((entry) => `<td>${escapeHtml(getter(entry.product))}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
        </details>`;
    }

    async renderResults() {
      this.visibleQuestions = this.getVisibleQuestions();
      const requestId = ++this.resultRequestId;

      this.root.innerHTML = `
        <section class="mbpg__shell" aria-labelledby="${this.uid}-loading-title">
          <div class="mbpg__topline"></div>
          <div class="mbpg__body mbpg__loading-state" role="status">
            <span class="mbpg__icon mbpg__loading-icon" style="${iconStyleVars('package-check')}" aria-hidden="true">${iconSvg('package-check')}</span>
            <h2 class="mbpg__title" id="${this.uid}-loading-title">Vyhodnocujeme vaše odpovede</h2>
            <p class="mbpg__lead">Porovnávame vhodnosť produktov a overujeme ich aktuálnu cenu a dostupnosť.</p>
          </div>
        </section>`;

      const ranking = await rankProductsWithSafetyFallback(this.answers, runtimeConfig.maxResults);
      if (requestId !== this.resultRequestId || !this.root.isConnected) return;

      this.results = ranking.entries;
      const answerSummary = this.answerSummary();
      const resultIds = this.results.map((entry) => entry.product.id);
      sendEvent(this.root, 'complete', { result_count: this.results.length, result_ids: resultIds, fallback_used: ranking.fallbackUsed });

      if (!this.results.length) {
        this.root.innerHTML = `
          <section class="mbpg__shell" aria-labelledby="${this.uid}-no-result">
            <div class="mbpg__topline"></div>
            <div class="mbpg__body mbpg__empty">
              <h2 class="mbpg__title" id="${this.uid}-no-result" tabindex="-1">Pre túto kombináciu nemáme vhodné automatické odporúčanie</h2>
              <p class="mbpg__lead">Skúste upraviť niektorú z preferencií alebo si prezrite celú ponuku. Sprievodca zámerne neukazuje produkt za každú cenu, ak výber nedáva dostatočný zmysel.</p>
              <div class="mbpg__actions mbpg__actions--results">
                <button class="mbpg__button mbpg__button--primary" type="button" data-mbpg-action="restart">Spustiť znova</button>
                <a class="mbpg__button mbpg__button--secondary" href="${escapeHtml(fullUrl(runtimeConfig.allProductsUrl))}">Zobraziť všetky produkty</a>
              </div>
            </div>
          </section>`;
        this.root.querySelector('.mbpg__title')?.focus({ preventScroll: true });
        this.scrollIntoView();
        return;
      }

      const featured = this.results[0];
      const alternatives = this.results.slice(1);
      const fallbackMessage = ranking.fallbackUsed
        ? `<div class="mbpg__notice"><span class="mbpg__notice-icon" aria-hidden="true">${iconSvg('info')}</span><div><strong>Uvoľnili sme vedľajšie preferencie.</strong> Pre zachovanie zmysluplného odporúčania sme nezohľadnili: ${escapeHtml(ranking.relaxed.join(', '))}. Hlavná oblasť a cieľová skupina zostali zachované.</div></div>`
        : '';
      const overlapLink = runtimeConfig.overlapCheckerUrl
        ? `<a class="mbpg__button mbpg__button--secondary" href="${escapeHtml(fullUrl(runtimeConfig.overlapCheckerUrl))}">Skontrolovať prekrytie účinných látok</a>`
        : '';

      this.root.innerHTML = `
        <section class="mbpg__shell" aria-labelledby="${this.uid}-results-title">
          <div class="mbpg__topline"></div>
          <div class="mbpg__body">
            <div class="mbpg__results-head">
              <span class="mbpg__eyebrow">Výsledok sprievodcu</span>
              <h2 class="mbpg__title" id="${this.uid}-results-title" tabindex="-1">Najlepšie zodpovedá vášmu výberu</h2>
              <p class="mbpg__lead">Odporúčanie vychádza z vybranej oblasti, formy a vašich požiadaviek. Pri poradí zohľadňujeme aj aktuálnu dostupnosť produktu.</p>
            </div>

            <div class="mbpg__result-summary"><span class="mbpg__notice-icon" aria-hidden="true">${iconSvg('check')}</span><div><strong>Vaše preferencie</strong>${escapeHtml(answerSummary.join(' · '))}</div></div>

            ${this.featuredProductCard(featured)}

            ${alternatives.length ? `
              <h3 class="mbpg__alternative-title">Ďalšie vhodné možnosti</h3>
              <div class="mbpg__alternatives">${alternatives.map((entry) => this.alternativeProductRow(entry)).join('')}</div>` : ''}

            ${this.comparisonTable(this.results)}
            ${fallbackMessage}

            <div class="mbpg__next-tools">
              <div><strong>Už užívate ďalšie doplnky?</strong><span>Overte si, či sa vám zbytočne neprekrývajú rovnaké účinné látky.</span></div>
              ${overlapLink}
            </div>

            <div class="tldr-box"><p><strong>Dôležité upozornenie:</strong> Sprievodca posudzuje parametre produktov a zvolené preferencie. Nevyhodnocuje diagnózy, liečbu, tehotenstvo ani individuálnu potrebu konkrétnych látok. Preto napríklad automaticky neodporúča doplnok so železom iba na základe všeobecnej voľby „energia“. Pred použitím vždy skontrolujte aktuálnu etiketu a upozornenia na detaile produktu.</p></div>

            <div class="mbpg__actions mbpg__actions--results">
              <button class="mbpg__button mbpg__button--secondary" type="button" data-mbpg-action="edit">Upraviť poslednú odpoveď</button>
              <button class="mbpg__button mbpg__button--ghost" type="button" data-mbpg-action="restart">Začať znova</button>
            </div>
          </div>
        </section>`;

      requestAnimationFrame(() => this.root.querySelector('.mbpg__title')?.focus({ preventScroll: true }));
      this.scrollIntoView();
    }

    edit() {
      this.visibleQuestions = this.getVisibleQuestions();
      this.stepIndex = Math.max(0, this.visibleQuestions.length - 1);
      this.renderQuestion();
      this.scrollIntoView();
    }

    onChange(event) {
      const input = event.target.closest('input[type="radio"]');
      if (input && this.root.contains(input)) this.selectAnswer(input);
    }

    onClick(event) {
      const actionElement = event.target.closest('[data-mbpg-action]');
      if (actionElement && this.root.contains(actionElement)) {
        const action = actionElement.dataset.mbpgAction;
        if (action === 'start') this.start();
        if (action === 'next') this.next();
        if (action === 'back') this.back();
        if (action === 'edit') this.edit();
        if (action === 'restart') this.start();
        return;
      }

      const productLink = event.target.closest('[data-mbpg-product-link]');
      if (productLink && this.root.contains(productLink)) {
        sendEvent(this.root, 'product_click', { product_id: productLink.dataset.mbpgProductLink });
      }

      const addLink = event.target.closest('[data-mbpg-add]');
      if (addLink && this.root.contains(addLink) && addLink.getAttribute('aria-disabled') !== 'true') {
        sendEvent(this.root, 'add_to_cart', { product_id: addLink.dataset.mbpgAdd });
      }
    }
  }

  function normalizePathname(pathname) {
    const value = String(pathname || '/').split('?')[0].split('#')[0];
    if (value === '/') return '/';
    return `/${value.replace(/^\/+|\/+$/g, '')}/`;
  }

  function isConfiguredHomepage() {
    if (!runtimeConfig.autoMountHomepage) return false;
    const current = normalizePathname(window.location.pathname);
    const paths = Array.isArray(runtimeConfig.homepagePathnames) && runtimeConfig.homepagePathnames.length
      ? runtimeConfig.homepagePathnames
      : ['/'];
    if (paths.some((path) => normalizePathname(path) === current)) return true;

    const body = document.body;
    if (!body) return false;
    return ['homepage', 'page-homepage', 'category-homepage', 'home-page']
      .some((className) => body.classList.contains(className));
  }

  function safeQuery(selector, scope) {
    if (!selector || typeof selector !== 'string') return null;
    try { return (scope || document).querySelector(selector); }
    catch (error) {
      if (runtimeConfig.debug) console.warn('[MyBears Product Guide] Invalid placement selector:', selector, error);
      return null;
    }
  }

  function uniqueProductLinks(node) {
    if (!node?.querySelectorAll) return [];
    return unique(Array.from(node.querySelectorAll('a[href*="/p/"]'))
      .filter((link) => !link.closest('header, nav, footer, [role="navigation"], [class*="cart" i], [id*="cart" i], [class*="menu" i], [id*="menu" i]'))
      .map((link) => {
        try { return new URL(link.getAttribute('href'), window.location.origin).pathname; }
        catch (_) { return link.getAttribute('href'); }
      }));
  }

  function findFirstProductModule(scope) {
    if (!scope?.querySelectorAll) return null;
    const links = Array.from(scope.querySelectorAll('a[href*="/p/"]'))
      .filter((link) => !link.closest('header, nav, footer, [role="navigation"], [class*="cart" i], [id*="cart" i], [class*="menu" i], [id*="menu" i]'));

    for (const link of links) {
      let node = link.parentElement;
      while (node && node !== scope && node !== document.body) {
        const productLinks = uniqueProductLinks(node);
        if (productLinks.length >= 2) return node;
        node = node.parentElement;
      }
    }
    return null;
  }

function normalizePlacementText(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function smallestCommonAncestor(nodes) {
    const anchors = (nodes || []).filter(Boolean);
    if (!anchors.length) return null;

    let node = anchors[0];
    while (node && node !== document.body && node !== document.documentElement) {
      if (anchors.every((anchor) => node.contains(anchor))) return node;
      node = node.parentElement;
    }
    return null;
  }

  function findBenefitGroup(scope = document) {
    const root = scope?.querySelectorAll ? scope : document;
    const elements = Array.from(root.querySelectorAll(
      'a, h1, h2, h3, h4, h5, strong, p, span, div, li, section, article'
    ));

    const textOf = (element) => normalizePlacementText(element?.textContent || '');

    function findMatches(needles) {
      const normalizedNeedles = needles.map(normalizePlacementText);
      return elements
        .filter((element) => {
          const text = textOf(element);
          return normalizedNeedles.some((needle) => text.includes(needle));
        })
        .sort((a, b) => textOf(a).length - textOf(b).length);
    }

    function isPlausibleBenefitContainer(node) {
      if (!node || node === document.body || node === document.documentElement) return false;
      const text = textOf(node);
      if (!text || text.length > 2400) return false;

      // A real benefits strip must not swallow the product grid. This prevents
      // a duplicate "MyBears klub" in the footer from promoting the common
      // ancestor to the whole page/main content.
      if (uniqueProductLinks(node).length >= 2) return false;
      return true;
    }

    const quality = findMatches([
      'kvalitné suroviny',
      'kvalitne suroviny',
      'kvalita bez kompromisov',
      'kvalita a transparentné zloženie',
      'bio & vegan & halal & gmp'
    ]);

    const transparency = findMatches([
      'transparentné zloženie',
      'transparentne zlozenie',
      'transparentné účinné dávky',
      'transparentne uvádzame zloženie',
      'kvalita a transparentné zloženie'
    ]);

    const laboratory = findMatches([
      'laboratórne overujeme',
      'laboratorne overujeme',
      'laboratórne testované',
      'laboratorne testovane'
    ]);

    const club = findMatches(['mybears klub']);

    // Current 2026 homepage: 4 pillars. Try several candidates for MyBears klub,
    // because the same wording also exists lower on the page and in the footer.
    const primary = [quality[0], transparency[0], laboratory[0]].filter(Boolean);
    if (primary.length >= 3) {
      for (const clubAnchor of club.slice(0, 8)) {
        const candidate = smallestCommonAncestor([...primary, clubAnchor]);
        if (isPlausibleBenefitContainer(candidate)) return candidate;
      }

      // Still support a temporary 3-card state while homepage content is being
      // published or asynchronously hydrated.
      const candidate = smallestCommonAncestor(primary);
      if (isPlausibleBenefitContainer(candidate)) return candidate;
    }

    // Legacy SK homepage fallback: quality + laboratory or combined
    // quality/transparency card. Require at least two independent anchors.
    const legacyAnchors = [quality[0], transparency[0], laboratory[0]].filter(Boolean);
    if (legacyAnchors.length >= 2) {
      const candidate = smallestCommonAncestor(legacyAnchors);
      if (isPlausibleBenefitContainer(candidate)) return candidate;
    }

    return null;
  }

  function findProductTabsGroup(scope = document) {
    const root = scope?.querySelectorAll ? scope : document;
    const elements = Array.from(root.querySelectorAll(
      'a, button, h2, h3, h4, strong, span, div, li, nav, section'
    ));
    const textOf = (element) => normalizePlacementText(element?.textContent || '');

    function smallestMatch(needle) {
      const target = normalizePlacementText(needle);
      return elements
        .filter((element) => textOf(element).includes(target))
        .sort((a, b) => textOf(a).length - textOf(b).length)[0] || null;
    }

    const superPrice = smallestMatch('super cena');
    const bestsellers = smallestMatch('najpredávanejšie') || smallestMatch('najpredavanejsie');
    if (!superPrice || !bestsellers) return null;

    const candidate = smallestCommonAncestor([superPrice, bestsellers]);
    if (!candidate || candidate === document.body || candidate === document.documentElement) return null;

    const text = textOf(candidate);
    if (text.length > 1600) return null;
    return candidate;
  }

  function createHomepageRoot() {
    if (!isConfiguredHomepage()) return null;
    if (document.querySelector(ROOT_SELECTOR)) return null;

    const root = document.createElement('section');
    root.id = runtimeConfig.homepageMountId || 'mybears-product-guide-homepage';
    root.setAttribute('data-mybears-product-guide', '');
    root.setAttribute('data-mbpg-auto', 'homepage');
    root.setAttribute('aria-label', 'Sprievodca výberom produktov MyBears');

    const customBefore = safeQuery(runtimeConfig.homepageInsertBeforeSelector);
    if (customBefore?.parentNode) {
      customBefore.parentNode.insertBefore(root, customBefore);
      return root;
    }

    const customAfter = safeQuery(runtimeConfig.homepageInsertAfterSelector);
    if (customAfter?.parentNode) {
      customAfter.parentNode.insertBefore(root, customAfter.nextSibling);
      return root;
    }

    const benefitGroup = findBenefitGroup(document);
    if (benefitGroup?.parentNode) {
      benefitGroup.parentNode.insertBefore(root, benefitGroup.nextSibling);
      return root;
    }

    // Exact visual fallback for the homepage layout: the guide belongs directly
    // above the product tabs ("Super cena" / "Najpredávanejšie"). This is more
    // deterministic than appending to <main> if the benefit cards are temporarily
    // unavailable while Upgates hydrates the page.
    const productTabs = findProductTabsGroup(document);
    if (productTabs?.parentNode) {
      productTabs.parentNode.insertBefore(root, productTabs);
      return root;
    }

    const main = safeQuery(runtimeConfig.homepageMainSelector) || document.body;
    const productModule = findFirstProductModule(main);
    if (productModule?.parentNode) {
      productModule.parentNode.insertBefore(root, productModule);
      return root;
    }

    if (main) {
      const firstMeaningful = Array.from(main.children || []).find((element) =>
        !element.matches('script, style, link, noscript')
      );

      if (firstMeaningful?.nextSibling) {
        main.insertBefore(root, firstMeaningful.nextSibling);
      } else {
        main.appendChild(root);
      }

      return root;
    }

    return null;
  }

  function mount(root) {
    if (!root || instances.has(root) || root.getAttribute('data-mbpg-ready')) return instances.get(root) || null;
    const guide = new ProductGuide(root);
    instances.set(root, guide);
    return guide;
  }

  function boot(scope) {
    const base = scope?.querySelectorAll ? scope : document;

    // Upgates can render / replace homepage modules after DOMContentLoaded.
    // Therefore homepage auto-mount must not depend on boot() being called
    // only with document/body. If the guide is still missing, retry the
    // homepage placement whenever boot is invoked for newly inserted content.
    if (isConfiguredHomepage() && !document.querySelector(ROOT_SELECTOR)) {
      createHomepageRoot();
    }

    const roots = [];
    if (base.matches?.(ROOT_SELECTOR)) roots.push(base);
    base.querySelectorAll?.(ROOT_SELECTOR).forEach((root) => roots.push(root));

    // The root may have been created outside of the newly added subtree.
    // Always include the document-level root as a defensive fallback.
    const documentRoot = document.querySelector(ROOT_SELECTOR);
    if (documentRoot && !roots.includes(documentRoot)) roots.push(documentRoot);

    if (!roots.length) return Array.from(instances.values());

    injectStyles();
    roots.forEach(mount);
    return Array.from(instances.values());
  }

  function destroyAll() {
    instances.forEach((guide) => guide.destroy());
    instances.clear();
  }

  function configure(nextConfig) {
    runtimeConfig = mergeConfig(runtimeConfig, nextConfig || {});
    return Object.assign({}, runtimeConfig);
  }

  window.MyBearsProductGuide = Object.freeze({
    version: VERSION,
    dataVerifiedAt: DATA_VERIFIED_AT,
    guideUpdatedAt: GUIDE_UPDATED_AT,
    catalog: CATALOG,
    questions: QUESTIONS,
    boot,
    autoMountHomepage: createHomepageRoot,
    configure,
    destroyAll,
    rank: (answers, maxResults) => rankProducts(answers, maxResults || runtimeConfig.maxResults),
    candidateCount: (answers) => candidateCount(answers || {}, true)
  });

  let homepageRetryTimer = null;

  function retryHomepageMount(delay) {
    if (!isConfiguredHomepage()) return;
    window.clearTimeout(homepageRetryTimer);
    homepageRetryTimer = window.setTimeout(() => {
      boot(document);
    }, Math.max(0, Number(delay) || 0));
  }

  function initialBoot() {
    boot(document);
    // Defensive retries for Upgates modules that are hydrated shortly after
    // DOMContentLoaded. Calls are idempotent because createHomepageRoot() and
    // mount() both refuse duplicate instances.
    window.setTimeout(() => boot(document), 250);
    window.setTimeout(() => boot(document), 1000);
    window.setTimeout(() => boot(document), 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialBoot, { once: true });
  } else {
    initialBoot();
  }

  const observer = new MutationObserver((mutations) => {
    let hasElementAddition = false;
    mutations.forEach((mutation) => mutation.addedNodes.forEach((node) => {
      if (node.nodeType === 1) {
        hasElementAddition = true;
        boot(node);
      }
    }));

    // Debounced document-level retry ensures that a benefit row / product grid
    // rendered asynchronously can still become the placement anchor.
    if (hasElementAddition && !document.querySelector(ROOT_SELECTOR)) {
      retryHomepageMount(80);
    }
  });

  if (document.documentElement) {
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }

})();