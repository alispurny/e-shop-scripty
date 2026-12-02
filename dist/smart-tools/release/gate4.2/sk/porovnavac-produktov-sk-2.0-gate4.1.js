/**
 * MyBears — sjednotená grafická verzia 3.0 (SK)
 * Vizuální systém vychází z MyBears Product Guide v1.8.
 * Funkční logika původního nástroje zůstává zachována.
 */
/**
 * MyBears – Interaktivní porovnání produktov
 * Version: 2.0.0-cz
 * Katalóg produktov overený: 2026-08-01
 *
 * Mount point:
 *   <div id="mybears-product-comparison" data-mybears-product-comparison></div>
 *
 * Optional configuration before loading:
 * window.MBPC_CONFIG = {
 *   siteOrigin: 'https://www.mybears.sk',
 *   maxProducts: 4,
 *   enableLiveProductData: true,
 *   enableAddToCart: true,
 *   enableShareLink: true,
 *   initialProducts: [],
 *   debug: false
 * };
 *
 * No external dependencies. No cookies. No localStorage.
 */
(function () {
  'use strict';

  const VERSION = '3.1.1-sk-gate4.1';
  const DATA_VERIFIED_AT = '2026-08-05';
  const ROOT_SELECTOR = '[data-mybears-product-comparison], #mybears-product-comparison';
  const STYLE_ID = 'mbpc-smart-gate4-styles-sk';
  const PRODUCTS = [{"id":"sleep-gummies","name":"Gumené medvedíky Kvalitný spánok","url":"https://www.mybears.sk/p/gumove-medvediky-kvalitni-spanok","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"sleep":100,"calm":35},"priority":95,"vegan":true,"sugarFree":true,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"lesné ovocie","package":"60 medvedíkov","dose":"1–2 medvedíky približne 60 minút pred spaním","supply":"30–60 dní","summary":"Gumené medvedíky bez cukru na večernú rutinu bez melatonínu.","keyIngredients":["griffonie 25:1 (zdroj 5-HTP)","medovka 10:1","harmanček 5:1","zinok","vitamín B6"],"warnings":["Nekombinujte bez konzultácie s liekmi alebo doplnkami ovplyvňujúcimi serotonín.","Pri užívaní sedatív alebo počas liečby sa poraďte s lekárom alebo lekárnikom."],"facts":["bez melatonínu","večerné užívanie"],"category":"Gumené medvedíky","goalLabels":["spánok a večerná rutina","pokoj a psychická pohoda"],"formLabels":["gumené medvedíky"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"2 medvedíky","dailyAmounts":{"griffonia":40.0,"zinc":10.0,"lemon_balm":30.0,"chamomile":30.0,"b6":0.7},"compositionWarnings":["Pri užívaní antidepresív, liekov ovplyvňujúcich serotonín alebo sedatív konzultujte kombináciu s lekárom alebo lekárnikom."],"detailTags":["Vegan","Halal","Bez cukru","Bez lepku"],"msgFree":false},{"id":"skin-30-gummies","name":"Gumené medvedíky Krásna a zdravá pleť 30+","url":"https://www.mybears.sk/p/gumove-medvediky-krasna-a-zdrava-plet-30","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"mature_skin":100,"beauty":68,"daily":12},"priority":80,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"lesné ovocie","package":"60 medvedíkov","dose":"1–2 medvedíky denne","supply":"30–60 dní","summary":"Antioxidačná a vitamínová kombinácia zameraná na každodennú beauty rutinu.","keyIngredients":["extrakt z borovicovej kôry 30:1","extrakt z hroznových jadier 20:1","koenzým Q10","vitamín C","selén","vitamín B5"],"warnings":[],"facts":["zameranie na pleť 30+","antioxidačné zložky"],"category":"Gumené medvedíky","goalLabels":["starostlivosť o pleť 30+","vlasy, pokožka a nechty","každodenný základ"],"formLabels":["gumené medvedíky"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"2 medvedíky","dailyAmounts":{"pine_bark":1500.0,"grape_seed":1300.0,"vitamin_c":80.0,"coq10":10.0,"b5":6.0,"selenium":55.0,"vitamin_d":10.0},"compositionWarnings":[],"detailTags":["Vegan","Bez lepku"],"msgFree":false},{"id":"hsn-gummies","name":"Gumené medvedíky Zdravé vlasy, koža a nechty","url":"https://www.mybears.sk/p/gumove-medvediky-zdrave-vlasy-koza-a-nechty","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"beauty":100,"mature_skin":45,"daily":18},"priority":92,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"jahoda","package":"60 medvedíkov","dose":"1–2 medvedíky denne","supply":"30–60 dní","summary":"Multivitamínové gumené medvedíky so zinkom, selénom a biotínom.","keyIngredients":["biotín","zinok","selén","vitamíny C a E","vitamín A","vitamín D3","vitamín B6"],"warnings":[],"facts":["komplex pre vlasy, pokožku a nechty"],"category":"Gumené medvedíky","goalLabels":["vlasy, pokožka a nechty","starostlivosť o pleť 30+","každodenný základ"],"formLabels":["gumené medvedíky"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"2 medvedíky","dailyAmounts":{"vitamin_c":80.0,"zinc":10.0,"selenium":55.0,"vitamin_e":12.0,"vitamin_d":5.0,"vitamin_a":800.0,"b6":1.4,"biotin":150.0},"compositionWarnings":[],"detailTags":["Vegan","Halal","Bez lepku"],"msgFree":false},{"id":"kids-omega-multi","name":"Gumené medvedíky Omega 3 & Multivitamín pre deti","url":"https://www.mybears.sk/p/gumove-medvediky-omega-3-multivitamin-pre-deti","kind":"single","audiences":["child"],"forms":["gummies"],"goals":{"child_daily":100,"immunity":56,"daily":55},"priority":100,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"pomaranč","package":"30 medvedíkov","dose":"1–2 medvedíky denne pre deti od 3 rokov","supply":"15–30 dní","summary":"Detská kombinácia omega-3 z ľanového oleja a vitamínov od 3 rokov.","keyIngredients":["omega-3 z ľanového oleja","vitamíny A, C, D3 a E","vitamíny B3, B5, B6 a B12"],"warnings":["Určené pre deti od 3 rokov.","Obsahuje želatínu, preto nie je vhodný pre vegánov ani vegetariánov.","Rastlinné omega-3 nie je zdrojom EPA a DHA ako rybí olej."],"facts":["pre deti od 3 rokov","rastlinný zdroj omega-3"],"category":"Gumené medvedíky","goalLabels":["vitamíny a omega-3 pre dieťa","imunita","každodenný základ"],"formLabels":["gumené medvedíky"],"audienceLabels":["deti od 3 rokov"],"components":[],"defaultDoseLabel":"1 medvedík","dailyAmounts":{"omega3_plant":100.0,"vitamin_c":60.0,"niacin":8.0,"vitamin_e":6.0,"b5":6.0,"b12":2.5,"b6":1.4,"vitamin_a":400.0,"vitamin_d":2.5},"compositionWarnings":["Vždy rešpektujte dávkovanie podľa veku dieťaťa a ďalšie doplnky konzultujte s pediatrom."],"detailTags":["Bez lepku"],"msgFree":false},{"id":"active-brain-gummies","name":"Gumené medvedíky Aktívny mozog","url":"https://www.mybears.sk/p/gumove-medvediky-aktivny-mozog","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"focus":100,"energy":62,"daily":18},"priority":88,"vegan":true,"sugarFree":false,"glutenFree":false,"halal":false,"caffeine":true,"flavor":"krvavý pomaranč","package":"60 medvedíkov","dose":"1–2 medvedíky denne, ideálne ráno","supply":"30–60 dní","summary":"Gumené medvedíky s vitamínmi skupiny B, železom, hubami a zeleným čajom.","keyIngredients":["Lion’s Mane 5:1","Cordyceps 1:1","ženšen 4:1","zelený čaj 10:1","vitamíny B1, B5, B6 a B12","železo"],"warnings":["Obsahuje extrakt zo zeleného čaju; pri citlivosti na stimulačné látky zvoľte iný produkt."],"facts":["odporúčané ranné užívanie","obsahuje zelený čaj"],"category":"Gumené medvedíky","goalLabels":["sústredenie a mentálny výkon","energia a aktívny režim","každodenný základ"],"formLabels":["gumené medvedíky"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"2 medvedíky","dailyAmounts":{"b1":1.1,"b5":5.0,"b6":1.4,"b12":2.5,"iron":6.0,"lions_mane":250.0,"cordyceps":100.0,"ginseng":80.0,"green_tea":50.0},"compositionWarnings":["Obsahuje extrakt zo zeleného čaju a ženšen; pri citlivosti na stimulanty alebo užívaní liekov skontrolujte vhodnosť kombinácie."],"detailTags":["Vegan"],"msgFree":false},{"id":"preworkout-gummies","name":"Gumené medvedíky Nakopávač – Pre-workout","url":"https://www.mybears.sk/p/gumove-medvediky-nakopavac-preworkout","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"sport":100,"energy":78},"priority":89,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":true,"flavor":"čučoriedka","package":"60 medvedíkov","dose":"1–3 medvedíky 20–30 minút pred fyzickou aktivitou","supply":"20–60 dávok","summary":"Predtréningové gumené medvedíky s citrulínom, taurínom, zeleným čajom a kofeínom.","keyIngredients":["L-citrulín","taurín","kofeín zo zeleného čaju","vitamín B6","niacín"],"warnings":["Obsahuje kofeín; nie je vhodný pre deti, tehotné a dojčiace ženy ani osoby citlivé na kofeín.","Obsahuje želatínu, preto nie je vegánsky."],"facts":["3 medvedíky obsahujú 15 mg kofeínu","užívanie pred aktivitou"],"category":"Gumené medvedíky","goalLabels":["šport a fyzická výkonnosť","energia a aktívny režim"],"formLabels":["gumené medvedíky"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"3 medvedíky","dailyAmounts":{"l_citrulline":600.0,"taurine":300.0,"green_tea":60.0,"caffeine":15.0,"niacin":2.25,"b6":1.0499999999999998},"compositionWarnings":["Obsahuje kofeín. Započítajte aj kávu, energetické nápoje, čaj a ďalšie zdroje kofeínu."],"detailTags":["Bez lepku"],"msgFree":false},{"id":"acv-gummies","name":"Gumené medvedíky Jablčný ocot + chróm + vitamín C","url":"https://www.mybears.sk/p/gumove-medvediky-na-chudnutie-travenie-detox","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"digestion":82,"daily":25,"energy":12},"priority":70,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"jablko","package":"60 medvedíkov","dose":"1 medvedík denne","supply":"60 dní","summary":"Gumené medvedíky s jablčným octom, vitamínom C a chrómom.","keyIngredients":["500 mg prášku z jablčného octu","vitamín C","chróm"],"warnings":["Porovnávač nepripisuje produktu účinok na chudnutie; opis vychádza iba zo zloženia a zvolenej oblasti."],"facts":["1 medvedík denne"],"category":"Gumené medvedíky","goalLabels":["trávenie a mikroflóra","každodenný základ","energia a aktívny režim"],"formLabels":["gumené medvedíky"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"1 medvedík","dailyAmounts":{"apple_cider_vinegar":500.0,"vitamin_c":20.0,"chromium":6.0},"compositionWarnings":["Pri diabete alebo užívaní liekov ovplyvňujúcich glykémiu konzultujte kombináciu s lekárom."],"detailTags":["Vegan","Halal","Bez lepku"],"msgFree":false},{"id":"relax-gummies","name":"Gumené medvedíky Pohodička – Relax","url":"https://www.mybears.sk/p/gumove-medvediky-pohodicka-relax","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"calm":100,"sleep":30,"daily":10},"priority":91,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"čierne ríbezle a lesné ovocie","package":"60 medvedíkov","dose":"1–2 medvedíky denne","supply":"30–60 dní","summary":"Kombinácia medovky, L-theanínu, harmančeka, vitamínu E a B6.","keyIngredients":["medovka","L-theanín","harmanček","vitamín E","vitamín B6"],"warnings":[],"facts":["bez kofeínu"],"category":"Gumené medvedíky","goalLabels":["pokoj a psychická pohoda","spánok a večerná rutina","každodenný základ"],"formLabels":["gumené medvedíky"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"2 medvedíky","dailyAmounts":{"lemon_balm":45.0,"l_theanine":30.0,"vitamin_e":12.0,"chamomile":10.0,"b6":1.4},"compositionWarnings":["Pri súčasnom užívaní sedatív alebo liekov na spánok konzultujte kombináciu s odborníkom."],"detailTags":["Vegan","Halal","Bez lepku"],"msgFree":false},{"id":"mood-gummies","name":"Gumené medvedíky Dobrá náladička","url":"https://www.mybears.sk/p/gumove-medvediky-dobra-naladicka","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"calm":88,"energy":28,"daily":15},"priority":84,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"pomaranč","package":"60 medvedíkov","dose":"1–2 medvedíky denne","supply":"30–60 dní","summary":"Kombinácia L-theanínu, ašvagandy, rozchodnice a vitamínov skupiny B.","keyIngredients":["L-theanín","ašvaganda 10:1","rozchodnica ružová 6:1","vitamíny skupiny B"],"warnings":["Pri liečbe, v tehotenstve alebo počas dojčenia konzultujte užívanie adaptogénov s lekárom."],"facts":["adaptogénne rastlinné extrakty"],"category":"Gumené medvedíky","goalLabels":["pokoj a psychická pohoda","energia a aktívny režim","každodenný základ"],"formLabels":["gumené medvedíky"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"2 medvedíky","dailyAmounts":{"l_theanine":88.0,"ashwagandha":100.0,"rhodiola":50.0,"niacin":8.0,"b6":0.86,"b2":0.74,"b1":0.6,"b12":0.6},"compositionWarnings":["Ašvagandu a rozchodnicu konzultujte pri ochorení štítnej žľazy, autoimunitnom ochorení, ťažkostiach s pečeňou, tehotenstve, dojčení alebo pri užívaní liekov."],"detailTags":["Vegan","Halal","Bez lepku"],"msgFree":false},{"id":"probiotic-gummies","name":"Gumené medvedíky Zdravá črevná mikroflóra","url":"https://www.mybears.sk/p/gumove-medvediky-zdrava-crevna-mikroflora","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"digestion":100,"immunity":28,"daily":18},"priority":96,"vegan":false,"sugarFree":true,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"jahoda","package":"60 medvedíkov","dose":"1 medvedík denne","supply":"60 dní","summary":"Gumené medvedíky bez cukru s Bacillus coagulans a vitamínom C.","keyIngredients":["Bacillus coagulans MTCC 5856","1 miliarda CFU v denná dávce","vitamín C"],"warnings":["Produkt nie je označený ako vegánsky."],"facts":["bez cukru","1 medvedík denne"],"category":"Gumené medvedíky","goalLabels":["trávenie a mikroflóra","imunita","každodenný základ"],"formLabels":["gumené medvedíky"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"1 medvedík","dailyAmounts":{"bacillus_coagulans":1.0,"vitamin_c":40.0},"compositionWarnings":[],"detailTags":["Bez cukru","Bez lepku"],"msgFree":false},{"id":"immunity-gummies","name":"Gumené medvedíky Silná imunita","url":"https://www.mybears.sk/p/gumove-medvediky-silna-imunita","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"immunity":100,"daily":28},"priority":94,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"malina","package":"60 medvedíkov","dose":"1–2 medvedíky denne","supply":"30–60 dní","summary":"Vitamín C, zinok, selén a vitamín B6 v gumených medvedíkoch.","keyIngredients":["vitamín C","zinok","selén","vitamín B6"],"warnings":[],"facts":["2 medvedíky obsahujú 160 mg vitamínu C"],"category":"Gumené medvedíky","goalLabels":["imunita","každodenný základ"],"formLabels":["gumené medvedíky"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"2 medvedíky","dailyAmounts":{"vitamin_c":160.0,"zinc":4.0,"selenium":22.0,"b6":0.6},"compositionWarnings":[],"detailTags":["Vegan","Halal","Bez lepku"],"msgFree":false},{"id":"multivitamin-gummies","name":"Gumené medvedíky Multivitamín","url":"https://www.mybears.sk/p/gumove-medvediky-multivitamin","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"daily":100,"immunity":42,"energy":32,"beauty":20},"priority":86,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"jahoda","package":"60 medvedíkov","dose":"1–2 medvedíky denne","supply":"30–60 dní","summary":"Široká kombinácia vitamínov s jódom a biotínom.","keyIngredients":["vitamíny A, C, D3 a E","vitamíny B5, B6 a B12","biotín","kyselina listová","jód","zinok v zložení"],"warnings":["Obsahuje želatínu, preto nie je vegánsky.","Pri ochorení štítnej žľazy alebo užívaní liekov ovplyvňujúcich jej funkciu konzultujte obsah jódu s lekárom alebo lekárnikom.","Pri kombinácii s ďalšími multivitamínmi skontrolujte celkový príjem vitamínov A a D."],"facts":["9 vitamínov a jód","1–2 medvedíky denne"],"category":"Gumené medvedíky","goalLabels":["každodenný základ","imunita","energia a aktívny režim","vlasy, pokožka a nechty"],"formLabels":["gumené medvedíky"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"2 medvedíky","dailyAmounts":{"vitamin_c":80.0,"vitamin_e":13.4,"b12":4.0,"b5":3.0,"b6":1.0,"vitamin_a":600.0,"folate":240.0,"biotin":60.0,"iodine":40.0,"inositol":20.0,"vitamin_d":10.0},"compositionWarnings":[],"detailTags":["Bez lepku"],"msgFree":false},{"id":"biotin-gummies","name":"Gumené medvedíky Biotín 5 mg","url":"https://www.mybears.sk/p/gumove-medvediky-s-biotinom","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"beauty":100,"mature_skin":38},"priority":89,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"vodný melón","package":"60 medvedíkov","dose":"1 medvedík denne","supply":"60 dní","summary":"Vysokodávkový biotín vo forme gumených medvedíkov.","keyIngredients":["biotín 5 mg (5 000 µg)"],"warnings":["Vysoké dávky biotínu môžu skresliť niektoré laboratórne vyšetrenia; pred odberom informujte zdravotníkov."],"facts":["1 medvedík denne","5 000 µg biotínu"],"category":"Gumené medvedíky","goalLabels":["vlasy, pokožka a nechty","starostlivosť o pleť 30+"],"formLabels":["gumené medvedíky"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"1 medvedík","dailyAmounts":{"biotin":5000.0},"compositionWarnings":["Vysoké dávky biotínu môžu skresliť niektoré laboratórne testy. Informujte lekára a laboratórium pred odberom."],"detailTags":["Vegan","Halal","Bez lepku"],"msgFree":false},{"id":"magnesium-bisglycinate","name":"Horčík bisglycinát + vitamín B6 P5P","url":"https://www.mybears.sk/p/horcik-chelat-bisglycinat-vitamin-b6-p5p-doplnok-stravy","kind":"single","audiences":["adult"],"forms":["capsules"],"goals":{"calm":70,"sleep":58,"daily":48,"sport":38,"energy":30},"priority":99,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"bez príchute","package":"90 kapsúl","dose":"2–3 kapsuly denne","supply":"30–45 dní","summary":"Horčík vo forme bisglycinátu s aktívnou formou vitamínu B6.","keyIngredients":["100 mg horčíka v 1 kapsule","1,4 mg vitamínu B6 P5P v 1 kapsule"],"warnings":["Doplnky s horčíkom môžu ovplyvniť vstrebávanie niektorých liekov; dodržujte odporúčaný odstup podľa lekára alebo lekárnika."],"facts":["bisglycinát horečnatý","aktívny vitamín B6 P5P"],"category":"Kapsuly a softgely","goalLabels":["pokoj a psychická pohoda","spánok a večerná rutina","každodenný základ","šport a fyzická výkonnosť","energia a aktívny režim"],"formLabels":["kapsuly"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"2 kapsuly","dailyAmounts":{"magnesium":200.0,"b6":2.8,"acacia_fiber":190.0},"compositionWarnings":[],"detailTags":["Vegan","Bez lepku","Bez pridaných glutamátov"],"msgFree":true},{"id":"iron-c-b12-b9","name":"Vitamín C + železo + B12 + B9","url":"https://www.mybears.sk/p/vitamin-c-zelezo-b12-b9-kyselina-listova-doplnok-stravy","kind":"single","audiences":["adult"],"forms":["capsules"],"goals":{"energy":82,"daily":48,"immunity":32},"priority":72,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"bez príchute","package":"60 kapsúl","dose":"1 kapsuly denne","supply":"60 dní","summary":"Koncentrovaná kapsula so železom, vitamínom C, B12 a folátom.","keyIngredients":["vitamín C z aceroly 100 mg","železo AB Fortis® 20 mg","vitamín B12 50 µg (methylkobalamin)","folát 200 µg (L-methylfolát vápenatý)"],"warnings":["Železo nie je vhodné užívať preventívne bez znalosti potreby; pri liečbe alebo zdravotných ťažkostiach sa poraďte s lekárom."],"facts":["1 kapsuly denne","železo AB Fortis®"],"category":"Kapsuly a softgely","goalLabels":["energia a aktívny režim","každodenný základ","imunita"],"formLabels":["kapsuly"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"1 kapsula","dailyAmounts":{"vitamin_c":100.0,"iron":20.0,"b12":50.0,"folate":200.0,"acacia_fiber":130.0},"compositionWarnings":["Železo neužívajte dlhodobo bez znalosti potreby alebo laboratórnych hodnôt. Pri liečbe a v tehotenstve konzultujte dávku s lekárom."],"detailTags":["Vegan","Bez lepku","Bez pridaných glutamátov"],"msgFree":true},{"id":"zinc-bisglycinate","name":"Zinok chelát 25 mg","url":"https://www.mybears.sk/p/zinok-chelat-15-mg-bisglycinat-doplnok-stravy","kind":"single","audiences":["adult"],"forms":["capsules"],"goals":{"immunity":82,"beauty":55,"daily":40},"priority":90,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"bez príchute","package":"60 kapsúl","dose":"1 kapsuly denne","supply":"60 dní","summary":"Jedna kapsula obsahuje 25 mg zinku v chelátovej forme.","keyIngredients":["zinok bisglycinát 25 mg"],"warnings":["Dlhodobé užívanie vysoké dávky zinku konzultujte s odborníkom, zejména kvůli rovnováze mědi."],"facts":["1 kapsuly denne","chelátová forma"],"category":"Kapsuly a softgely","goalLabels":["imunita","vlasy, pokožka a nechty","každodenný základ"],"formLabels":["kapsuly"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"1 kapsula","dailyAmounts":{"zinc":25.0,"acacia_fiber":240.0},"compositionWarnings":["Pri kombinovaní s ďalšími zdrojmi zinku alebo pri dlhodobom užívaní skontrolujte celkový príjem s odborníkom."],"detailTags":["Vegan","Bez lepku","Bez pridaných glutamátov"],"msgFree":true},{"id":"vitamin-d3-k2","name":"Vitamín D3 + K2 MK-7","url":"https://www.mybears.sk/p/vitamin-d3-2000-iu-doplnok-stravy","kind":"single","audiences":["adult"],"forms":["capsules"],"goals":{"daily":78,"immunity":75,"joints":18},"priority":91,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"bez príchute","package":"60 kapsúl","dose":"1 kapsuly denne","supply":"60 dní","summary":"Vitamín D3 2000 IU a K2 MK-7 v jednej kapsule.","keyIngredients":["vitamín D3 50 µg / 2 000 IU","vitamín K2 MK-7"],"warnings":["Vitamín K môže ovplyvniť liečbu warfarínom a ďalšími antikoagulanciami; užívanie konzultujte s lekárom."],"facts":["D3 + K2 MK-7","vegánska kapsuly"],"category":"Kapsuly a softgely","goalLabels":["každodenný základ","imunita","kĺby a pohybový aparát"],"formLabels":["kapsuly"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"1 kapsula","dailyAmounts":{"vitamin_d":50.0,"vitamin_k2":75.0,"acacia_fiber":260.0},"compositionWarnings":["Vitamín K môže interagovať s warfarínom a ďalšími antagonistami vitamínu K. Zmenu príjmu konzultujte s ošetrujúcim lekárom."],"detailTags":["Vegan","Bez lepku","Bez pridaných glutamátov"],"msgFree":true},{"id":"green-mix","name":"Zelený mix 450 mg","url":"https://www.mybears.sk/p/zeleny-mix-450-mg-bio","kind":"single","audiences":["adult"],"forms":["capsules"],"goals":{"daily":65,"energy":45,"digestion":28},"priority":75,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"bez príchute","package":"90 kapsúl","dose":"2–3 kapsuly denne","supply":"20–30 dní","summary":"Zmes spiruliny, chlorelly, zeleného jačmeňa a moringy.","keyIngredients":["spirulina 25 %","chlorella 25 %","zelený jačmeň 25 %","moringa 25 %"],"warnings":[],"facts":["450 mg zmesi v kapsule","4 zelené zložky"],"category":"Kapsuly a softgely","goalLabels":["každodenný základ","energia a aktívny režim","trávenie a mikroflóra"],"formLabels":["kapsuly"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"2 kapsuly","dailyAmounts":{"spirulina":225.0,"chlorella":225.0,"green_barley":225.0,"moringa":225.0,"acacia_fiber":300.0},"compositionWarnings":[],"detailTags":["Vegan","Bez lepku","Bez pridaných glutamátov"],"msgFree":true},{"id":"omega3-softgels","name":"Omega 3 – EPA + DHA","url":"https://www.mybears.sk/p/omega-3-mastne-kyseliny-300-mg-epa-220-mg-dha-doplnok-stravy","kind":"single","audiences":["adult"],"forms":["softgels"],"goals":{"daily":84,"focus":55,"immunity":20},"priority":93,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"bez príchute","package":"60 softgelov","dose":"1–2 kapsuly denne s jedlom","supply":"30–60 dní","summary":"Rybí olej so štandardizovaným obsahom EPA a DHA.","keyIngredients":["omega-3 celkom 550 mg","EPA 330 mg","DHA 220 mg"],"warnings":["Pri užívaní liekov na zrážanlivosť krvi alebo pred zákrokom konzultujte omega-3 s lekárom."],"facts":["rybí olej","EPA + DHA"],"category":"Kapsuly a softgely","goalLabels":["každodenný základ","sústredenie a mentálny výkon","imunita"],"formLabels":["softgely"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"2 softgely","dailyAmounts":{"fish_oil":2000.0,"omega3":1100.0,"epa":660.0,"dha":440.0},"compositionWarnings":["Pri liečbe ovplyvňujúcej zrážanlivosť krvi, pred operáciou alebo pri poruche zrážanlivosti konzultujte omega-3 s lekárom."],"detailTags":["Bez lepku"],"msgFree":false},{"id":"magnesium-malate-potassium","name":"Horčík malát + draslík","url":"https://www.mybears.sk/p/horcik-malat-draslik","kind":"single","audiences":["adult"],"forms":["capsules"],"goals":{"energy":94,"sport":76,"daily":44},"priority":97,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"bez príchute","package":"90 kapsúl","dose":"2 kapsuly denne","supply":"45 dní","summary":"Kombinácia horčíka vo forme malátu a draslíka.","keyIngredients":["horčík 170 mg v dennej dávke","draslík 200 mg v dennej dávke"],"warnings":["Pri ochorení obličiek alebo užívaní liekov ovplyvňujúcich draslík konzultujte užívanie s lekárom."],"facts":["2 kapsuly denne","45 denných dávok"],"category":"Kapsuly a softgely","goalLabels":["energia a aktívny režim","šport a fyzická výkonnosť","každodenný základ"],"formLabels":["kapsuly"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"2 kapsuly","dailyAmounts":{"magnesium":170.0,"potassium":200.0},"compositionWarnings":["Pri ochorení obličiek alebo pri užívaní liekov zvyšujúcich draslík konzultujte kombináciu s lekárom."],"detailTags":["Vegan","Bez lepku","Bez pridaných glutamátov"],"msgFree":true},{"id":"joint-collagen","name":"Kolagén na kĺby","url":"https://www.mybears.sk/p/kolagen-na-klby","kind":"single","audiences":["adult"],"forms":["powder"],"goals":{"joints":100,"sport":45,"daily":12},"priority":100,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"broskyňa","package":"30 dávok","dose":"14,10 g (1 kopcovitá odmerka) denne","supply":"30 dní","summary":"Komplexná kĺbová výživa s kolagénom, glukozamínom, MSM, chondroitínom, D3 a K2.","keyIngredients":["hovädzie kolagénové peptidy 8 000 mg","glukozamín 1 500 mg","MSM 1 500 mg","chondroitín 1 000 mg","kyselina hyaluronová 100 mg","boswellia 300 mg","vitamíny C, D3 a K2","kurkuma a BioPerine®"],"warnings":["Pri užívaní antikoagulancií, alergii na kôrovce, v tehotenstve, počas dojčenia alebo pred zákrokom konzultujte zloženie s lekárom."],"facts":["30 dávok","hovädzí kolagén"],"category":"Kolagény","goalLabels":["kĺby a pohybový aparát","šport a fyzická výkonnosť","každodenný základ"],"formLabels":["prášok"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"1 denná dávka","dailyAmounts":{"bovine_collagen":8000.0,"glucosamine":1500.0,"msm":1500.0,"chondroitin":1000.0,"acerola_extract":589.0,"vitamin_c":100.0,"boswellia":300.0,"boswellic_acids":210.0,"hyaluronic_acid":100.0,"turmeric":50.0,"vitamin_k2":75.0,"vitamin_d":50.0,"manganese":1.0,"copper":500.0,"bioperine":1.06,"piperine":1.0},"compositionWarnings":["Obsahuje vitamín K2, glukozamín, chondroitín, kurkumu a piperín. Pri užívaní liekov, najmä na zrážanlivosť krvi, konzultujte kombináciu s lekárom."],"detailTags":["Bez lepku","Bez pridaných glutamátov"],"msgFree":true},{"id":"beauty-collagen","name":"Beauty kolagén","url":"https://www.mybears.sk/p/beauty-kolagen","kind":"single","audiences":["adult"],"forms":["powder"],"goals":{"beauty":100,"mature_skin":82,"daily":20},"priority":99,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"mango","package":"30 dávok","dose":"8,84 g (3/4 odmerky) denne","supply":"30 dní","summary":"Rybí kolagén s MSM, vitamínom C, keratínom, kyselinou hyalurónovou a beauty mikroživinami.","keyIngredients":["rybie kolagénové peptidy 5 000 mg","vitamín C z aceroly","keratín","MSM","kyselina hyaluronová","koenzým Q10","zinok, selén a biotín","lyofilizované mango"],"warnings":["Nevhodné pri alergii na ryby."],"facts":["30 dávok","rybí kolagén"],"category":"Kolagény","goalLabels":["vlasy, pokožka a nechty","starostlivosť o pleť 30+","každodenný základ"],"formLabels":["prášok"],"audienceLabels":["dospelí"],"components":[],"defaultDoseLabel":"1 denná dávka","dailyAmounts":{"fish_collagen":5000.0,"msm":1000.0,"acerola_extract":589.0,"vitamin_c":100.0,"keratin":500.0,"hyaluronic_acid":200.0,"coq10":50.0,"zinc":10.0,"vitamin_e":12.0,"selenium":30.0,"biotin":150.0},"compositionWarnings":["Obsahuje rybí kolagén. Pri alergii na ryby výrobok neužívajte."],"detailTags":["Bez lepku","Bez pridaných glutamátov"],"msgFree":true},{"id":"bundle-hsn-gummies","name":"Výhodný balíček Zdravé vlasy, koža a nechty – gumené medvedíky","url":"https://www.mybears.sk/p/vyhodny-balicek-zdrave-vlasy-koza-a-nechty-gumove-medvedici","kind":"bundle","audiences":["adult"],"forms":["gummies"],"goals":{"beauty":100,"mature_skin":48},"priority":94,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"kombinácia produktov","package":"2 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Dvojica beauty gumené medvedíky pre komplexnú starostlivosť o vlasy, pokožku a nechty.","keyIngredients":["Gumené medvedíky Zdravé vlasy, koža a nechty","Gumené medvedíky Biotín 5 mg"],"warnings":["Vysoké dávky biotínu môžu ovplyvniť laboratórne testy."],"facts":["výhodný balíček","2 produkty"],"category":"Balíčky","goalLabels":["vlasy, pokožka a nechty","starostlivosť o pleť 30+"],"formLabels":["gumené medvedíky"],"audienceLabels":["dospelí"],"components":["hsn-gummies","biotin-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-digestion","name":"Výhodný balíček Trávenie & črevná mikroflóra","url":"https://www.mybears.sk/p/vyhodny-balicek-travenie-crevna-mikroflora-gumove-medvedici","kind":"bundle","audiences":["adult"],"forms":["gummies"],"goals":{"digestion":100,"daily":22},"priority":90,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinácia produktov","package":"2 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Kombinácia gumených medvedíkov s jablčným octom a probiotickou kultúrou.","keyIngredients":["Gumené medvedíky Jablčný ocot + chróm + vitamín C","Gumené medvedíky Zdravá črevná mikroflóra"],"warnings":["Celý balíček nie je označený ako vegánsky."],"facts":["výhodný balíček","2 produkty"],"category":"Balíčky","goalLabels":["trávenie a mikroflóra","každodenný základ"],"formLabels":["gumené medvedíky"],"audienceLabels":["dospelí"],"components":["acv-gummies","probiotic-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-sleep","name":"Výhodný balíček Kvalitný spánok","url":"https://www.mybears.sk/p/vyhodny-balicek-kvalitni-spanok-veganske-kapsule-gumove-medvediky","kind":"bundle","audiences":["adult"],"forms":["capsules","gummies"],"goals":{"sleep":100,"calm":72,"daily":25},"priority":100,"vegan":true,"sugarFree":true,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinácia produktov","package":"2 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Večerná kombinácia horčíka a bezcukrových gumené medvedíky bez melatoninu.","keyIngredients":["Horčík bisglycinát + B6 P5P","Gumené medvedíky bez cukru Kvalitný spánok"],"warnings":["Pri užívaní liekov ovplyvňujúcich serotonín alebo sedatív konzultujte gumené medvedíky s odborníkom."],"facts":["výhodný balíček","2 produkty"],"category":"Balíčky","goalLabels":["spánok a večerná rutina","pokoj a psychická pohoda","každodenný základ"],"formLabels":["kapsuly","gumené medvedíky"],"audienceLabels":["dospelí"],"components":["magnesium-bisglycinate","sleep-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-zinc-biotin","name":"Výhodný balíček Zinok + Biotín","url":"https://www.mybears.sk/p/vyhodny-balicek-zdrave-vlasy-koza-a-nechty-veganske-kapsule-gumove-medvediky","kind":"bundle","audiences":["adult"],"forms":["capsules","gummies"],"goals":{"beauty":100,"immunity":45},"priority":93,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinácia produktov","package":"2 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Kombinácia zinku a vysokodávkového biotínu pre beauty rutinu.","keyIngredients":["Zinok chelát 25 mg","Gumené medvedíky Biotín 5 mg"],"warnings":["Vysoké dávky biotínu môžu ovplyvniť laboratórne testy.","Dlhodobé užívanie 25 mg zinku konzultujte s odborníkom."],"facts":["výhodný balíček","2 produkty"],"category":"Balíčky","goalLabels":["vlasy, pokožka a nechty","imunita"],"formLabels":["kapsuly","gumené medvedíky"],"audienceLabels":["dospelí"],"components":["zinc-bisglycinate","biotin-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-good-mood","name":"Výhodný balíček Dobrá náladička","url":"https://www.mybears.sk/p/vyhodny-balicek-dobra-naladicka-veganske-kapsule-gumove-medvediky","kind":"bundle","audiences":["adult"],"forms":["capsules","gummies"],"goals":{"calm":100,"sleep":42,"daily":25},"priority":91,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinácia produktov","package":"2 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Kombinácia horčíka, adaptogenů a L-theanínu pre pokojnejšiu rutinu.","keyIngredients":["Horčík bisglycinát + B6 P5P","Gumené medvedíky Dobrá náladička"],"warnings":["Pri liečbe, v tehotenstve alebo počas dojčenia konzultujte adaptogény s lekárom."],"facts":["výhodný balíček","2 produkty"],"category":"Balíčky","goalLabels":["pokoj a psychická pohoda","spánok a večerná rutina","každodenný základ"],"formLabels":["kapsuly","gumené medvedíky"],"audienceLabels":["dospelí"],"components":["magnesium-bisglycinate","mood-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-mental-2","name":"Výhodný balíček Mentálny výkon 2.0","url":"https://www.mybears.sk/p/vyhodny-balicek-uspesne-ucenie-mentalny-vykon-pri-narocnom-povolani-2-0-gumove-medvediky","kind":"bundle","audiences":["adult"],"forms":["capsules","gummies"],"goals":{"focus":100,"sleep":72,"energy":68,"calm":45},"priority":96,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":true,"flavor":"kombinácia produktov","package":"3 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Troproduktová denná a večerná rutina pre sústredenie a regeneráciu.","keyIngredients":["Gumené medvedíky Aktívny mozog","Gumené medvedíky bez cukru Kvalitný spánok","Horčík bisglycinát + B6 P5P"],"warnings":["Obsahuje zelený čaj.","Pri liečbe ovplyvňujúcej serotonín konzultujte večerné gumené medvedíky s odborníkom."],"facts":["výhodný balíček","3 produkty"],"category":"Balíčky","goalLabels":["sústredenie a mentálny výkon","spánok a večerná rutina","energia a aktívny režim","pokoj a psychická pohoda"],"formLabels":["kapsuly","gumené medvedíky"],"audienceLabels":["dospelí"],"components":["active-brain-gummies","sleep-gummies","magnesium-bisglycinate"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-beauty-iron","name":"Výhodný balíček Krása – železo + biotín","url":"https://www.mybears.sk/p/vyhodny-balicek-krasa-veganske-kapsule-a-gumove-medvediky","kind":"bundle","audiences":["adult"],"forms":["capsules","gummies"],"goals":{"beauty":94,"energy":70,"daily":35},"priority":82,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinácia produktov","package":"2 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Beauty balíček spájajúci biotín s komplexom obsahujúcim železo.","keyIngredients":["Vitamín C + Železo + B12 + B9","Gumené medvedíky Biotín 5 mg"],"warnings":["Železo užívajte iba pri odôvodnenej potrebe.","Biotín môže ovplyvniť laboratórne testy."],"facts":["výhodný balíček","2 produkty"],"category":"Balíčky","goalLabels":["vlasy, pokožka a nechty","energia a aktívny režim","každodenný základ"],"formLabels":["kapsuly","gumené medvedíky"],"audienceLabels":["dospelí"],"components":["iron-c-b12-b9","biotin-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-detox-energy","name":"Výhodný balíček Zelený reštart & energia","url":"https://www.mybears.sk/p/vyhodny-balicek-detox-energia-veganske-kapsule","kind":"bundle","audiences":["adult"],"forms":["capsules"],"goals":{"energy":85,"daily":72,"digestion":30},"priority":88,"vegan":true,"sugarFree":true,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinácia produktov","package":"2 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Vegánska kapsulová kombinácia horčíka a zeleného mixu.","keyIngredients":["Horčík bisglycinát + B6 P5P","Zelený mix"],"warnings":[],"facts":["výhodný balíček","2 produkty"],"category":"Balíčky","goalLabels":["energia a aktívny režim","každodenný základ","trávenie a mikroflóra"],"formLabels":["kapsuly"],"audienceLabels":["dospelí"],"components":["magnesium-bisglycinate","green-mix"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":true},{"id":"bundle-harmony","name":"Výhodný balíček Harmónia","url":"https://www.mybears.sk/p/vyhodny-balicek-harmonia-veganske-kapsule","kind":"bundle","audiences":["adult"],"forms":["capsules"],"goals":{"daily":82,"immunity":67,"calm":42},"priority":76,"vegan":true,"sugarFree":true,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinácia produktov","package":"2 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Kombinácia horčíka a vitamínov D3 + K2 pre každodennú rutinu.","keyIngredients":["Horčík bisglycinát + B6 P5P","Vitamín D3 + K2 MK-7"],"warnings":["Vitamín K môže ovplyvniť liečbu warfarínom."],"facts":["výhodný balíček","2 produkty"],"category":"Balíčky","goalLabels":["každodenný základ","imunita","pokoj a psychická pohoda"],"formLabels":["kapsuly"],"audienceLabels":["dospelí"],"components":["magnesium-bisglycinate","vitamin-d3-k2"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":true},{"id":"bundle-energy","name":"Výhodný balíček Energia","url":"https://www.mybears.sk/p/vyhodny-balicek-energia-veganske-kapsule","kind":"bundle","audiences":["adult"],"forms":["capsules"],"goals":{"energy":88,"daily":65,"immunity":45},"priority":91,"vegan":true,"sugarFree":true,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinácia produktov","package":"2 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Vegánska kapsulová kombinácia horčíka a zinku.","keyIngredients":["Horčík bisglycinát + B6 P5P","Zinok chelát 25 mg"],"warnings":["Dlhodobé užívanie 25 mg zinku konzultujte s odborníkom."],"facts":["výhodný balíček","2 produkty"],"category":"Balíčky","goalLabels":["energia a aktívny režim","každodenný základ","imunita"],"formLabels":["kapsuly"],"audienceLabels":["dospelí"],"components":["magnesium-bisglycinate","zinc-bisglycinate"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":true},{"id":"bundle-performance","name":"Výhodný balíček Fyzická výkonnosť","url":"https://www.mybears.sk/p/vyhodny-balicek-fyzicka-vykonnost-veganske-kapsule-gumove-medvediky","kind":"bundle","audiences":["adult"],"forms":["capsules","gummies"],"goals":{"sport":100,"energy":92},"priority":93,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":true,"flavor":"kombinácia produktov","package":"2 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Kombinácia horčíka a pre-workout gumené medvedíky pre športovú rutinu.","keyIngredients":["Horčík bisglycinát + B6 P5P","Gumené medvedíky Nakopávač – pre-workout"],"warnings":["Obsahuje kofeín.","Pre-workout gumené medvedíky obsahujú želatínu, preto celý balíček nie je vegánsky."],"facts":["výhodný balíček","2 produkty"],"category":"Balíčky","goalLabels":["šport a fyzická výkonnosť","energia a aktívny režim"],"formLabels":["kapsuly","gumené medvedíky"],"audienceLabels":["dospelí"],"components":["magnesium-bisglycinate","preworkout-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-mental","name":"Výhodný balíček Úspešné učenie & mentálny výkon","url":"https://www.mybears.sk/p/vyhodny-balicek-uspesne-ucenie-mentalny-vykon-pri-narocnom-povolani-gumove-medvediky","kind":"bundle","audiences":["adult"],"forms":["capsules","gummies"],"goals":{"focus":100,"calm":74,"energy":70},"priority":92,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":true,"flavor":"kombinácia produktov","package":"3 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Denná kombinácia pre sústredenie doplnená relaxačnou rutinou.","keyIngredients":["Gumené medvedíky Aktívny mozog","Gumené medvedíky Pohodička & Relax","Horčík bisglycinát + B6 P5P"],"warnings":["Obsahuje zelený čaj."],"facts":["výhodný balíček","3 produkty"],"category":"Balíčky","goalLabels":["sústredenie a mentálny výkon","pokoj a psychická pohoda","energia a aktívny režim"],"formLabels":["kapsuly","gumené medvedíky"],"audienceLabels":["dospelí"],"components":["active-brain-gummies","relax-gummies","magnesium-bisglycinate"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-family-immunity","name":"Výhodný balíček Silná imunita pre celú rodinu","url":"https://www.mybears.sk/p/vyhodny-balicek-silna-imunita-pre-celu-rodinu-gumove-medvediky","kind":"bundle","audiences":["family","adult","child"],"forms":["gummies"],"goals":{"immunity":100,"child_daily":68,"daily":40},"priority":96,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinácia produktov","package":"2 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Rodinný balíček s oddelenými gumenými medvedíkmi pre dospelých a deti od 3 rokov.","keyIngredients":["Gumené medvedíky Silná imunita pre dospelých","Gumené medvedíky Omega 3 & Multivitamín pre deti"],"warnings":["Detský produkt je určený od 3 rokov.","Vegánske zaradenie celého balíčka nie je jednoznačne potvrdené."],"facts":["výhodný balíček","2 produkty"],"category":"Balíčky","goalLabels":["imunita","vitamíny a omega-3 pre dieťa","každodenný základ"],"formLabels":["gumené medvedíky"],"audienceLabels":["rodina","dospelí","deti od 3 rokov"],"components":["immunity-gummies","kids-omega-multi"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-sport","name":"Výhodný balíček Šport","url":"https://www.mybears.sk/p/vyhodny-balicek-sport-veganske-kapsule-gumove-medvediky","kind":"bundle","audiences":["adult"],"forms":["capsules","softgels","gummies"],"goals":{"sport":100,"energy":86,"daily":42,"immunity":30},"priority":98,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":true,"flavor":"kombinácia produktov","package":"4 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Štvorproduktový športový balíček s horčíkom, zinkom, omega-3 a pre-workout gumenými medvedíkmi.","keyIngredients":["Horčík bisglycinát + B6 P5P","Zinok chelát 25 mg","Omega 3 EPA + DHA","Gumené medvedíky Nakopávač – pre-workout"],"warnings":["Obsahuje kofeín a rybí olej; balíček nie je vegánsky.","Pri antikoagulačnej liečbe konzultujte omega-3 s lekárom."],"facts":["výhodný balíček","4 produkty"],"category":"Balíčky","goalLabels":["šport a fyzická výkonnosť","energia a aktívny režim","každodenný základ","imunita"],"formLabels":["kapsuly","softgely","gumené medvedíky"],"audienceLabels":["dospelí"],"components":["magnesium-bisglycinate","zinc-bisglycinate","omega3-softgels","preworkout-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-immunity-capsules","name":"Výhodný balíček Imunita – kapsuly","url":"https://www.mybears.sk/p/vyhodny-balicek-imunita-veganske-kapsule","kind":"bundle","audiences":["adult"],"forms":["capsules","softgels"],"goals":{"immunity":100,"daily":72},"priority":96,"vegan":false,"sugarFree":true,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinácia produktov","package":"4 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Komplexný kapsulový balíček pre každodennú rutinu a oblasť imunity.","keyIngredients":["Vitamín D3 + K2 MK-7","Zinok chelát 25 mg","Horčík bisglycinát + B6 P5P","Omega 3 EPA + DHA"],"warnings":["Obsahuje rybí olej, preto nie je vegánsky.","Vitamín K a omega-3 konzultujte pri liečbe ovplyvňujúcej zrážanlivosť krvi."],"facts":["výhodný balíček","4 produkty"],"category":"Balíčky","goalLabels":["imunita","každodenný základ"],"formLabels":["kapsuly","softgely"],"audienceLabels":["dospelí"],"components":["vitamin-d3-k2","zinc-bisglycinate","magnesium-bisglycinate","omega3-softgels"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-vitality","name":"Výhodný balíček Vitalita","url":"https://www.mybears.sk/p/vyhodny-balicek-vitalita-veganske-kapsule","kind":"bundle","audiences":["adult"],"forms":["capsules","softgels"],"goals":{"daily":100,"energy":55,"immunity":62,"focus":35},"priority":92,"vegan":false,"sugarFree":true,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinácia produktov","package":"3 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Každodenná kombinácia horčíka, vitamínov D3/K2 a omega-3.","keyIngredients":["Horčík bisglycinát + B6 P5P","Vitamín D3 + K2 MK-7","Omega 3 EPA + DHA"],"warnings":["Obsahuje rybí olej, preto nie je vegánsky.","Pri antikoagulačnej liečbe konzultujte zloženie s lekárom."],"facts":["výhodný balíček","3 produkty"],"category":"Balíčky","goalLabels":["každodenný základ","imunita","energia a aktívny režim","sústredenie a mentálny výkon"],"formLabels":["kapsuly","softgely"],"audienceLabels":["dospelí"],"components":["magnesium-bisglycinate","vitamin-d3-k2","omega3-softgels"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-immunity-mixed","name":"Výhodný balíček Imunita – kapsuly + gumené medvedíky","url":"https://www.mybears.sk/p/vyhodny-balicek-imunita-veganske-kapsule-gumove-medvediky","kind":"bundle","audiences":["adult"],"forms":["capsules","softgels","gummies"],"goals":{"immunity":100,"daily":78},"priority":99,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinácia produktov","package":"4 produkty v balíčku","dose":"podľa dávkovania jednotlivých produktov","supply":"podľa jednotlivých balení","summary":"Rozšírený imunitný balíček kombinujúci kapsuly, softgely a gumené medvedíky.","keyIngredients":["Horčík bisglycinát + B6 P5P","Vitamín D3 + K2 MK-7","Omega 3 EPA + DHA","Gumené medvedíky Silná imunita"],"warnings":["Obsahuje rybí olej, preto nie je vegánsky.","Vitamín K a omega-3 konzultujte pri liečbe ovplyvňujúcej zrážanlivosť krvi."],"facts":["výhodný balíček","4 produkty"],"category":"Balíčky","goalLabels":["imunita","každodenný základ"],"formLabels":["kapsuly","softgely","gumené medvedíky"],"audienceLabels":["dospelí"],"components":["magnesium-bisglycinate","vitamin-d3-k2","omega3-softgels","immunity-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false}];
  const SUBSTANCES = {"vitamin_a":{"label":"Vitamín A","group":"Vitamíny","unit":"µg","nrv":800,"limit":3000,"limitType":"UL","order":10,"note":"Kontrolná hranica sa vzťahuje na preformovaný vitamín A; produkty MyBears tu používajú retinyl-palmitát."},"vitamin_d":{"label":"Vitamín D","group":"Vitamíny","unit":"µg","nrv":5,"limit":100,"limitType":"UL","order":20},"vitamin_e":{"label":"Vitamín E","group":"Vitamíny","unit":"mg","nrv":12,"order":30},"vitamin_k2":{"label":"Vitamín K2 (MK-7)","group":"Vitamíny","unit":"µg","nrv":75,"order":40,"special":"vitamin_k"},"vitamin_c":{"label":"Vitamín C","group":"Vitamíny","unit":"mg","nrv":80,"order":50},"b1":{"label":"Vitamín B1 (tiamín)","group":"Vitamíny","unit":"mg","nrv":1.1,"order":60},"b2":{"label":"Vitamín B2 (riboflavín)","group":"Vitamíny","unit":"mg","nrv":1.4,"order":70},"niacin":{"label":"Niacín (vitamín B3)","group":"Vitamíny","unit":"mg","nrv":16,"order":80,"note":"Horná hranica sa líši podľa použitej formy niacínu, preto ju nástroj nevyhodnocuje."},"b5":{"label":"Kyselina pantoténová (B5)","group":"Vitamíny","unit":"mg","nrv":6,"order":90},"b6":{"label":"Vitamín B6","group":"Vitamíny","unit":"mg","nrv":1.4,"limit":12.5,"limitType":"UL","order":100},"b12":{"label":"Vitamín B12","group":"Vitamíny","unit":"µg","nrv":2.5,"order":110},"folate":{"label":"Folát / kyselina listová","group":"Vitamíny","unit":"µg","nrv":200,"limit":1000,"limitType":"UL","order":120},"biotin":{"label":"Biotín","group":"Vitamíny","unit":"µg","nrv":50,"order":130,"special":"biotin"},"iodine":{"label":"Jód","group":"Minerálne látky","unit":"µg","nrv":150,"order":210},"potassium":{"label":"Draslík","group":"Minerálne látky","unit":"mg","nrv":2000,"order":220,"special":"potassium"},"magnesium":{"label":"Horčík","group":"Minerálne látky","unit":"mg","nrv":375,"order":230},"iron":{"label":"Železo","group":"Minerálne látky","unit":"mg","nrv":14,"limit":40,"limitType":"Bezpečná úroveň","order":240,"special":"iron"},"zinc":{"label":"Zinok","group":"Minerálne látky","unit":"mg","nrv":10,"order":250,"special":"zinc"},"copper":{"label":"Meď","group":"Minerálne látky","unit":"µg","nrv":1000,"order":260},"manganese":{"label":"Mangán","group":"Minerálne látky","unit":"mg","nrv":2,"limit":8,"limitType":"Bezpečná úroveň","order":270},"selenium":{"label":"Selén","group":"Minerálne látky","unit":"µg","nrv":55,"limit":255,"limitType":"UL","order":280},"chromium":{"label":"Chróm","group":"Minerálne látky","unit":"µg","nrv":40,"order":290},"omega3_plant":{"label":"Omega-3 z ľanového oleja","group":"Omega-3 a tuky","unit":"mg","order":310},"fish_oil":{"label":"Rybí olej","group":"Omega-3 a tuky","unit":"mg","order":320,"special":"omega3"},"omega3":{"label":"Omega-3 celkom","group":"Omega-3 a tuky","unit":"mg","order":330,"special":"omega3"},"epa":{"label":"EPA","group":"Omega-3 a tuky","unit":"mg","order":340,"special":"omega3"},"dha":{"label":"DHA","group":"Omega-3 a tuky","unit":"mg","order":350,"special":"omega3"},"griffonia":{"label":"Extrakt z griffónie 25:1","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":410,"special":"serotonin"},"lemon_balm":{"label":"Extrakt z medovky","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":420,"special":"sedative"},"chamomile":{"label":"Extrakt z harmančeka","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":430,"special":"sedative"},"pine_bark":{"label":"Extrakt z borovicovej kôry 30:1","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":440},"grape_seed":{"label":"Extrakt z hroznových jadier 20:1","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":450},"coq10":{"label":"Koenzým Q10","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":460},"lions_mane":{"label":"Herícium / Lion's Mane 5:1","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":470},"cordyceps":{"label":"Cordyceps 1:1","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":480},"ginseng":{"label":"Ženšen 4:1","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":490,"special":"stimulant"},"green_tea":{"label":"Extrakt zo zeleného čaju","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":500,"special":"stimulant"},"l_citrulline":{"label":"L-citrulín","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":510},"taurine":{"label":"Taurín","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":520},"caffeine":{"label":"Kofeín","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":530,"special":"caffeine"},"apple_cider_vinegar":{"label":"Jablčný ocot v prášku","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":540,"special":"glucose"},"l_theanine":{"label":"L-theanín","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":550},"ashwagandha":{"label":"Extrakt z ašvagandy 10:1","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":560,"special":"ashwagandha"},"rhodiola":{"label":"Extrakt z rozchodnice 6:1","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":570,"special":"stimulant"},"bacillus_coagulans":{"label":"Bacillus coagulans MTCC 5856","group":"Mikroorganizmy a vláknina","unit":"mld. CFU","order":610},"acacia_fiber":{"label":"Akáciová vláknina","group":"Mikroorganizmy a vláknina","unit":"mg","order":620},"inositol":{"label":"Inozitol","group":"Rastlinné extrakty a ďalšie látky","unit":"µg","order":580,"note":"Hodnota je prevzatá z aktuálnej deklarácie produktu."},"spirulina":{"label":"Spirulina","group":"Zelené zmesi","unit":"mg","order":710},"chlorella":{"label":"Chlorella","group":"Zelené zmesi","unit":"mg","order":720},"green_barley":{"label":"Zelený jačmeň","group":"Zelené zmesi","unit":"mg","order":730},"moringa":{"label":"Moringa","group":"Zelené zmesi","unit":"mg","order":740},"bovine_collagen":{"label":"Hovädzie kolagénové peptidy","group":"Kolagény a kĺbové látky","unit":"mg","order":810},"fish_collagen":{"label":"Rybie kolagénové peptidy","group":"Kolagény a kĺbové látky","unit":"mg","order":820},"glucosamine":{"label":"Glukozamín sulfát","group":"Kolagény a kĺbové látky","unit":"mg","order":830,"special":"anticoagulant"},"msm":{"label":"MSM","group":"Kolagény a kĺbové látky","unit":"mg","order":840},"chondroitin":{"label":"Chondroitín sulfát","group":"Kolagény a kĺbové látky","unit":"mg","order":850,"special":"anticoagulant"},"acerola_extract":{"label":"Extrakt z aceroly","group":"Rastlinné extrakty a ďalšie látky","unit":"mg","order":590},"boswellia":{"label":"Extrakt z boswellie 10:1","group":"Kolagény a kĺbové látky","unit":"mg","order":860},"boswellic_acids":{"label":"Kyseliny boswellové","group":"Kolagény a kĺbové látky","unit":"mg","order":870},"hyaluronic_acid":{"label":"Kyselina hyalurónová","group":"Kolagény a kĺbové látky","unit":"mg","order":880},"turmeric":{"label":"Extrakt z kurkumy 4:1","group":"Kolagény a kĺbové látky","unit":"mg","order":890,"special":"anticoagulant"},"bioperine":{"label":"BioPerine®","group":"Kolagény a kĺbové látky","unit":"mg","order":900,"special":"medication"},"piperine":{"label":"Piperín","group":"Kolagény a kĺbové látky","unit":"mg","order":910,"special":"medication"},"keratin":{"label":"Keratín","group":"Kolagény a kĺbové látky","unit":"mg","order":920}};
  const PRESETS = [{"id":"magnesium","label":"Horčíky","products":["magnesium-bisglycinate","magnesium-malate-potassium"]},{"id":"collagens","label":"Kolagény","products":["beauty-collagen","joint-collagen"]},{"id":"sleep","label":"Spánok a relax","products":["sleep-gummies","relax-gummies","mood-gummies","magnesium-bisglycinate"]},{"id":"beauty","label":"Vlasy a pokožka","products":["hsn-gummies","biotin-gummies","skin-30-gummies","beauty-collagen"]},{"id":"immunity","label":"Imunita","products":["immunity-gummies","vitamin-d3-k2","zinc-bisglycinate","multivitamin-gummies"]},{"id":"focus","label":"Sústredenie a výkon","products":["active-brain-gummies","preworkout-gummies","magnesium-malate-potassium","omega3-softgels"]}];
  const GOAL_LABELS = {"sleep":"spánok a večerná rutina","calm":"pokoj a psychická pohoda","focus":"sústredenie a mentálny výkon","energy":"energia a aktívny režim","immunity":"imunita","beauty":"vlasy, pokožka a nechty","mature_skin":"starostlivosť o pleť 30+","digestion":"trávenie a mikroflóra","sport":"šport a fyzická výkonnosť","joints":"kĺby a pohybový aparát","daily":"každodenný základ","child_daily":"vitamíny a omega-3 pre dieťa"};
  const PRODUCT_MAP = new Map(PRODUCTS.map(function (p) { return [p.id, p]; }));
  const pageCache = new Map();
  let instanceCounter = 0;

  const DEFAULT_CONFIG = Object.freeze({
    siteOrigin: 'https://www.mybears.sk',
    maxProducts: 4,
    enableLiveProductData: true,
    enableAddToCart: true,
    enableShareLink: true,
    analytics: true,
    initialProducts: [],
    scrollOffset: 24,
    debug: false
  });

  const CONFIG = Object.assign({}, DEFAULT_CONFIG, window.MBPC_CONFIG || {});
  CONFIG.maxProducts = Math.max(2, Math.min(4, Number(CONFIG.maxProducts) || 4));

  const CSS_TEXT = ":where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) {\n  --mbs-ink: #172820;\n  --mbs-green: #15362b;\n  --mbs-gold: #dbc442;\n  --mbs-gold-soft: #f9f6e8;\n  --mbs-paper: #fff;\n  --mbs-neutral: #f5f6f5;\n  --mbs-white: #fff;\n  --mbs-line: #dce2de;\n  --mbs-muted: #526158;\n  --mbs-cart: #2dbd69;\n  --mbs-cart-hover: #27ae60;\n  --mbs-cart-active: #229e56;\n  --mbs-gold-hover: #e5d05d;\n  --mbs-price: #145633;\n  --mbs-signal: #216747;\n  --mbs-signal-soft: #e8f2ea;\n  --mbs-danger: #9c362d;\n  --mbs-danger-soft: #fceeea;\n  --mbs-radius: 14px;\n  --mbs-control-radius: 8px;\n  --mbs-type: Arial, Helvetica, sans-serif;\n  --mbs-heading-lg: clamp(2.15rem, 4.1vw, 3.4rem);\n  --mbs-heading-md: clamp(1.6rem, 3vw, 2.45rem);\n  --mbs-price-size: clamp(1.18rem, 1.8vw, 1.55rem);\n  --mbs-safe-bottom: max(.45rem, env(safe-area-inset-bottom, 0px));\n}\n\nbody:has(.cookies.CA:not(.hidden):not([hidden]):not(.d-none):not([aria-hidden=\"true\"]), .cookies-modal.show)\n  :where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) {\n  --mbs-dock-position: static;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-icon {\n  width: 1.15em;\n  height: 1.15em;\n  flex: none;\n  display: inline-block;\n  vertical-align: middle;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter) {\n  min-height: 44px;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n  background: var(--mbs-white);\n  color: var(--mbs-ink);\n  padding: .6rem .88rem;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: .5rem;\n  font: 700 .935rem/1.2 var(--mbs-type);\n  text-decoration: none;\n  cursor: pointer;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary {\n  background: var(--mbs-gold);\n  border-color: var(--mbs-gold);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase {\n  background: var(--mbs-cart);\n  border-color: var(--mbs-cart);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter):hover { border-color: var(--mbs-signal); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary:hover:not(:disabled) { background: var(--mbs-gold-hover); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase:hover:not(:disabled) { background: var(--mbs-cart-hover); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase:active:not(:disabled) { background: var(--mbs-cart-active); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary:active:not(:disabled) { background: #d4bb35; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button:not(.mbs-button--primary, .mbs-button--purchase):active:not(:disabled) { background: var(--mbs-neutral); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter):is(:disabled,[aria-disabled=\"true\"]) {\n  color: var(--mbs-muted);\n  background: var(--mbs-neutral);\n  border-color: var(--mbs-line);\n  cursor: default;\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter, .mbs-choice, .mbs-input, .mbs-scroll):focus-visible {\n  outline: 2px solid var(--mbs-signal);\n  outline-offset: 3px;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-tab[aria-selected=\"true\"], .mbs-filter[aria-pressed=\"true\"], .mbs-choice[aria-pressed=\"true\"]) {\n  border-color: var(--mbs-green);\n  background: var(--mbs-signal-soft);\n  color: var(--mbs-green);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-input {\n  width: 100%;\n  min-height: 44px;\n  padding: .65rem .82rem;\n  font: 1rem/1.3 var(--mbs-type);\n  color: var(--mbs-ink);\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-surface, .mbs-product, .mbs-choice) {\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-choice { min-height: 64px; padding: .8rem 1rem; text-align: left; font: inherit; cursor: pointer; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-notice { padding: .84rem 1rem; color: var(--mbs-green); background: var(--mbs-signal-soft); border-radius: var(--mbs-control-radius); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-notice--error { color: var(--mbs-danger); background: var(--mbs-danger-soft); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-empty { padding: 1rem; background: var(--mbs-neutral); border: 1px dashed var(--mbs-line); border-radius: var(--mbs-radius); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-switch { display: inline-flex; gap: .6rem; min-height: 44px; align-items: center; cursor: pointer; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-switch input { accent-color: var(--mbs-signal); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-progress { display: block; width: 100%; height: .75rem; accent-color: var(--mbs-gold); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-price { color: var(--mbs-price); font-size: var(--mbs-price-size); font-weight: 750; font-variant-numeric: tabular-nums; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-mobile-panel {\n  padding: .6rem .7rem;\n  color: var(--mbs-ink);\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-scroll { max-width: 100%; overflow: auto; overscroll-behavior-inline: contain; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table { width: 100%; border-collapse: separate; border-spacing: 0; color: var(--mbs-ink); background: var(--mbs-white); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table :is(th, td) { padding: .65rem .78rem; border-block-end: 1px solid var(--mbs-line); text-align: start; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table thead th { background: var(--mbs-neutral); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-dialog { max-width: min(calc(100% - 2rem), 32rem); padding: 1.4rem; border: 1px solid var(--mbs-line); border-radius: var(--mbs-radius); color: var(--mbs-ink); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-dialog::backdrop { background: #18282073; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading { display: inline-flex; align-items: center; gap: .55rem; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading::before { content: \"\"; width: .9rem; height: .9rem; border: 2px solid var(--mbs-line); border-top-color: var(--mbs-signal); border-radius: 50%; animation: mbs-turn .85s linear infinite; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-chip {\n  display: inline-grid; place-items: center; flex: none; width: 3rem; height: 3rem;\n  border-radius: .65rem; background: var(--mbpg-icon-bg, var(--mbs-neutral));\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon { display: block; width: 2rem; height: 2rem; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-fill { fill: var(--mbpg-icon-fill,#73a785); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-fill2 { fill: var(--mbpg-icon-fill2,#c8ddce); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent { fill: var(--mbpg-icon-accent,var(--mbs-gold)); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.2; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent-fill { fill: var(--mbpg-icon-accent,var(--mbs-gold)); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-paper { fill: white; opacity: .92; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-line { fill: none; stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-line-fill { fill: var(--mbpg-icon-line,#3c704d); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon :is(.mbpg__art-accent-line, .mbpg__art-danger-line, .mbpg__art-paper-line, .mbpg__art-success-line) { fill: none; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent-line { stroke: var(--mbpg-icon-accent,var(--mbs-gold)); stroke-width: 3; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-danger-line { stroke: var(--mbpg-icon-danger,#c94f4f); stroke-width: 5; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-paper-line { stroke: white; stroke-width: 5; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-success-line { stroke: var(--mbs-signal); stroke-width: 4; }\n@keyframes mbs-turn { to { transform: rotate(1turn); } }\n@media (prefers-reduced-motion: reduce) {\n  :where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading::before { animation: none; }\n}\n\n.mbpc--smart {\n  --mbpc-column: 11.5rem;\n  --mbpc-attribute: 10.25rem;\n  container: mbpc-frame / inline-size;\n  max-width: 76rem;\n  margin: clamp(1rem, 3vw, 2rem) auto 3rem;\n  color: var(--mbs-ink);\n  font: 400 1rem/1.53 var(--mbs-type);\n}\n\n.mbpc--smart, .mbpc--smart *, .mbpc--smart *::before, .mbpc--smart *::after { box-sizing: border-box; }\n.mbpc--smart :is(h2,h3,h4,p) { font-family: var(--mbs-type) !important; text-align: start !important; }\n.mbpc--smart :is(h3,h4) { color: var(--mbs-ink) !important; }\n.mbpc--smart :is(button,input,select) { font-family: var(--mbs-type); }\n.mbpc--smart :is(a,button,input,select,[tabindex]):focus-visible {\n  outline: 2px solid var(--mbs-signal) !important;\n  outline-offset: 3px;\n}\n.mbpc--smart .mbpc__hero :focus-visible { outline-color: var(--mbs-gold) !important; }\n\n.mbpc--smart .mbpc__shell {\n  background: var(--mbs-paper);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n}\n\n.mbpc--smart .mbpc__hero {\n  padding: clamp(1.2rem, 2.45vw, 2.3rem) clamp(1.1rem, 4.55vw, 3.8rem);\n  border-radius: calc(var(--mbs-radius) - 1px) calc(var(--mbs-radius) - 1px) 0 0;\n  background: var(--mbs-green);\n  color: #fff;\n}\n.mbpc--smart .mbpc__hero-layout {\n  display: grid;\n  grid-template-columns: minmax(0, 1.16fr) minmax(14rem, .84fr);\n  align-items: center;\n  gap: clamp(1.2rem, 4vw, 3.5rem);\n}\n.mbpc--smart .mbpc__hero-copy { min-width: 0; }\n.mbpc--smart .mbpc__title {\n  margin: 0;\n  color: #fff !important;\n  -webkit-text-fill-color: #fff;\n  font-size: clamp(2.35rem, 5vw, 3.55rem) !important;\n  font-weight: 750 !important;\n  line-height: 1.03 !important;\n  letter-spacing: -.045em;\n  text-wrap: balance;\n}\n.mbpc--smart .mbpc__lead {\n  max-width: 53ch;\n  margin: .72rem 0 1rem;\n  color: #e8eee8 !important;\n  font-size: clamp(1rem, 1.45vw, 1.14rem);\n}\n.mbpc--smart .mbpc__hero-actions { display: flex; align-items: center; gap: .55rem .85rem; flex-wrap: wrap; }\n.mbpc--smart .mbpc__privacy {\n  margin: 0;\n  color: #d3e2d7 !important;\n  font-size: .79rem;\n}\n.mbpc--smart .mbpc__hero-products {\n  min-width: 0;\n  display: grid;\n  grid-template-columns: repeat(3,minmax(0,1fr));\n  align-items: center;\n  gap: clamp(.1rem, .45vw, .4rem);\n  padding: clamp(.2rem, .65vw, .55rem) clamp(.28rem, .7vw, .62rem);\n  border-bottom: 3px solid var(--mbs-gold);\n  border-radius: .75rem;\n  background: #fff;\n  isolation: isolate;\n}\n.mbpc--smart .mbpc__hero-pack {\n  display: grid;\n  place-items: center;\n  aspect-ratio: 1;\n  min-width: 0;\n  padding: 0;\n}\n.mbpc--smart .mbpc__hero-pack:nth-child(2) { transform: translateY(-.12rem); }\n.mbpc--smart .mbpc__hero-pack img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  mix-blend-mode: multiply;\n}\n\n.mbpc--smart .mbpc__body {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(15rem, 19rem);\n  gap: clamp(1rem, 2.6vw, 2.25rem);\n  align-items: start;\n  padding: clamp(1rem, 3.4vw, 2.65rem);\n}\n.mbpc--smart :is([data-role=\"selector\"],[data-role=\"comparison\"]) { min-width: 0; }\n.mbpc--smart [data-role=\"comparison\"] { grid-column: 1 / -1; }\n.mbpc--smart .mbpc__section-title {\n  margin: 0 0 .75rem;\n  line-height: 1.13 !important;\n  font-size: 1.25rem !important;\n  font-weight: 750 !important;\n  letter-spacing: -.023em;\n}\n.mbpc--smart .mbpc__section-title--catalog {\n  margin-top: 1.75rem;\n  font-size: clamp(1.65rem, 2.8vw, 2.45rem) !important;\n}\n.mbpc--smart .mbpc__section-note {\n  margin: -.25rem 0 1rem;\n  color: var(--mbs-muted);\n  font-size: .915rem;\n}\n.mbpc--smart .mbpc__presets { display: flex; flex-wrap: wrap; gap: .45rem; }\n.mbpc--smart .mbpc__preset {\n  min-height: 39px;\n  padding: .5rem .75rem;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n  background: #fff;\n  color: var(--mbs-ink);\n  font-size: .8rem;\n  line-height: 1.2;\n  font-weight: 700;\n  cursor: pointer;\n}\n.mbpc--smart .mbpc__preset:hover { background: var(--mbs-gold-soft); border-color: var(--mbs-gold); }\n.mbpc--smart .mbpc__filters {\n  display: grid;\n  grid-template-columns: minmax(12rem, 1.35fr) repeat(3,minmax(0,1fr));\n  gap: .6rem;\n  padding: .9rem;\n  background: var(--mbs-neutral);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n}\n.mbpc--smart .mbpc__field { min-width: 0; }\n.mbpc--smart .mbpc__field label { display: block; margin-bottom: .23rem; color: var(--mbs-ink); font-size: .75rem; font-weight: 700; }\n.mbpc--smart .mbpc__search-box { position: relative; }\n.mbpc--smart .mbpc__search-box .mbs-icon { position: absolute; inset: .82rem auto auto .68rem; color: var(--mbs-muted); pointer-events: none; }\n.mbpc--smart :is(.mbpc__input,.mbpc__select) {\n  display: block;\n  width: 100%;\n  min-width: 0;\n  min-height: 44px;\n  padding: .55rem .65rem;\n  border: 1px solid #b9c3ba;\n  border-radius: var(--mbs-control-radius);\n  background: #fff;\n  color: var(--mbs-ink);\n  font-size: 1rem;\n}\n.mbpc--smart .mbpc__search-box .mbpc__input { padding-inline-start: 2rem; }\n.mbpc--smart .mbpc__catalog-head {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: .55rem;\n  margin: .55rem 0 .35rem;\n  color: var(--mbs-muted);\n  font-size: .84rem;\n}\n.mbpc--smart .mbpc__clear-filters {\n  padding: .5rem .05rem;\n  border: 0;\n  background: transparent;\n  color: var(--mbs-green);\n  font-size: .84rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n\n.mbpc--smart .mbpc__grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%,12.25rem), 1fr));\n  gap: .75rem;\n}\n.mbpc--smart .mbpc__card {\n  display: grid;\n  grid-template-rows: auto 1fr;\n  min-width: 0;\n  padding: .55rem;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n  background: #fff;\n}\n.mbpc--smart .mbpc__card--selected { border-color: var(--mbs-signal); background: #f3f8f2; }\n.mbpc--smart .mbpc__card-media {\n  position: relative;\n  min-width: 0;\n  display: grid;\n  place-items: center;\n  min-height: 7rem;\n  padding: .2rem;\n  border-radius: .58rem;\n  background: #f8f5eb;\n}\n.mbpc--smart .mbpc__card-image {\n  display: block;\n  width: min(100%, 9rem);\n  height: auto;\n  aspect-ratio: 1;\n  max-height: 9rem;\n  object-fit: contain;\n  border-radius: .34rem;\n}\n.mbpc--smart .mbpc__selected-mark {\n  position: absolute;\n  top: .38rem;\n  right: .38rem;\n  display: inline-flex;\n  align-items: center;\n  gap: .2rem;\n  padding: .22rem .42rem;\n  border-radius: .35rem;\n  color: #fff;\n  background: var(--mbs-green);\n  font-size: .67rem;\n  font-weight: 700;\n}\n.mbpc--smart .mbpc__card-copy {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  padding: .58rem .25rem .25rem;\n}\n.mbpc--smart .mbpc__card-category { margin: 0 0 .23rem; color: var(--mbs-muted); font-size: .71rem; font-weight: 700; letter-spacing: .04em; }\n.mbpc--smart .mbpc__card-title { margin: 0; font-size: 1.03rem !important; line-height: 1.23 !important; font-weight: 750 !important; }\n.mbpc--smart .mbpc__card-summary { margin: .42rem 0 .55rem; color: var(--mbs-muted); font-size: .825rem; line-height: 1.45; }\n.mbpc--smart .mbpc__tags { display: flex; flex-wrap: wrap; gap: .26rem; margin: 0 0 .7rem; }\n.mbpc--smart .mbpc__tag {\n  padding: .15rem .37rem;\n  border-radius: .25rem;\n  background: var(--mbs-paper);\n  color: #4a544b;\n  font-size: .675rem;\n  line-height: 1.25;\n}\n.mbpc--smart .mbpc__tag--green { background: var(--mbs-signal-soft); color: var(--mbs-green); }\n.mbpc--smart .mbpc__offer {\n  display: flex;\n  gap: .35rem .65rem;\n  flex-wrap: wrap;\n  align-items: center;\n  min-height: 2.1rem;\n  margin-top: auto;\n  padding: .3rem 0;\n  border-top: 1px solid var(--mbs-line);\n  color: var(--mbs-muted);\n  font-size: .73rem;\n}\n.mbpc--smart .mbpc__offer strong { color: var(--mbs-price); font-size: var(--mbs-price-size); font-variant-numeric: tabular-nums; }\n.mbpc--smart .mbpc__availability { font-size: .72rem; color: var(--mbs-muted); }\n.mbpc--smart .mbpc__availability--in { color: var(--mbs-signal); font-weight: 700; }\n.mbpc--smart .mbpc__availability--out { color: var(--mbs-danger); font-weight: 700; }\n.mbpc--smart .mbpc__card-actions { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: .4rem; }\n.mbpc--smart :is(.mbpc__button,.mbpc__select-product,.mbpc__detail-link) {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: .36rem;\n  min-height: 43px;\n  padding: .5rem .75rem;\n  border: 1px solid #d9d4c6;\n  border-radius: var(--mbs-control-radius);\n  color: var(--mbs-green);\n  background: #fff;\n  font: 700 .86rem/1.2 var(--mbs-type);\n  text-align: center;\n  text-decoration: none;\n  cursor: pointer;\n}\n.mbpc--smart :is(.mbpc__button,.mbpc__select-product,.mbpc__detail-link):hover:not(:disabled) { border-color: var(--mbs-signal); }\n.mbpc--smart .mbpc__select-product { border-color: var(--mbs-green); }\n.mbpc--smart .mbpc__select-product--remove { background: var(--mbs-signal-soft); }\n.mbpc--smart .mbpc__detail-link { min-width: 42px; padding-inline: .5rem; }\n.mbpc--smart :is(.mbpc__button,.mbpc__select-product):disabled { opacity: .48; cursor: default; }\n.mbpc--smart .mbpc__button--primary {\n  border-color: var(--mbs-gold);\n  background: var(--mbs-gold);\n  color: var(--mbs-ink);\n}\n.mbpc--smart .mbpc__button--primary:hover:not(:disabled) { background: #e6d15f; border-color: #e6d15f; }\n.mbpc--smart .mbpc__button--quiet { border-color: var(--mbs-line); background: #fff; }\n.mbpc--smart .mbpc__more { display: flex; justify-content: center; margin-top: 1rem; }\n.mbpc--smart .mbpc__empty { padding: 1.4rem; border: 1px dashed #c7cdbc; border-radius: var(--mbs-radius); background: #fff; color: var(--mbs-muted); }\n\n.mbpc--smart .mbpc__tray-slot { align-self: stretch; min-width: 0; }\n.mbpc--smart .mbpc__tray {\n  position: sticky;\n  top: 1rem;\n  min-width: 0;\n  align-self: start;\n  padding: 1rem;\n  border: 1px solid var(--mbs-line);\n  border-top: 2px solid var(--mbs-gold);\n  border-radius: var(--mbs-radius);\n  background: var(--mbs-neutral);\n}\n.mbpc--smart .mbpc__tray-head { display: flex; justify-content: space-between; align-items: center; gap: .45rem; }\n.mbpc--smart .mbpc__tray-title { display: inline-flex; gap: .45rem; align-items: center; color: var(--mbs-green); font-size: .92rem; font-weight: 750; }\n.mbpc--smart .mbpc__tray-count { color: var(--mbs-ink); font-size: .8rem; font-weight: 750; white-space: nowrap; }\n.mbpc--smart .mbpc__tray-toggle { display: none; }\n.mbpc--smart .mbpc__tray-empty { margin: .65rem 0; color: var(--mbs-muted); font-size: .82rem; }\n.mbpc--smart .mbpc__tray-items { display: grid; gap: .38rem; margin: .68rem 0; padding: 0; list-style: none; }\n.mbpc--smart .mbpc__tray-item {\n  display: grid;\n  grid-template-columns: 2.35rem minmax(0,1fr) auto;\n  align-items: center;\n  gap: .35rem;\n  min-width: 0;\n  margin: 0;\n  padding: .25rem .18rem .25rem .3rem;\n  border-radius: .4rem;\n  background: #fff;\n}\n.mbpc--smart .mbpc__tray-image img { display: block; width: 100%; height: auto; aspect-ratio: 1; object-fit: contain; border-radius: .2rem; }\n.mbpc--smart .mbpc__tray-name { font-size: .76rem; font-weight: 700; line-height: 1.22; overflow-wrap: anywhere; }\n.mbpc--smart .mbpc__tray-remove { width: 2rem; height: 2rem; display: grid; place-items: center; padding: 0; border: 0; background: transparent; color: var(--mbs-green); cursor: pointer; }\n.mbpc--smart .mbpc__tray-actions { display: grid; gap: .25rem; }\n.mbpc--smart .mbpc__status { margin-top: .55rem; padding: .6rem; border-radius: .38rem; background: #fff; color: var(--mbs-green); font-size: .78rem; }\n\n.mbpc--smart .mbpc__comparison { min-width: 0; margin-top: 1.1rem; padding-top: 1.5rem; border-top: 1px solid var(--mbs-line); }\n.mbpc--smart .mbpc__compare-tools { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: .75rem 1rem; margin-bottom: .9rem; }\n.mbpc--smart .mbpc__compare-tools .mbpc__section-title { font-size: clamp(1.75rem, 3vw, 2.55rem) !important; }\n.mbpc--smart .mbpc__options { display: flex; align-items: center; gap: .36rem .9rem; flex-wrap: wrap; }\n.mbpc--smart .mbpc__check { display: inline-flex; align-items: center; gap: .35rem; min-height: 42px; color: var(--mbs-ink); font-size: .84rem; font-weight: 700; cursor: pointer; }\n.mbpc--smart .mbpc__check input { width: 1.12rem; height: 1.12rem; accent-color: var(--mbs-signal); }\n.mbpc--smart .mbpc__insights { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: .65rem; margin-bottom: 1rem; }\n.mbpc--smart .mbpc__insight { padding: .72rem .8rem; border: 1px solid var(--mbs-line); border-top: 2px solid var(--mbs-gold); border-radius: .4rem; background: var(--mbs-neutral); color: var(--mbs-muted); font-size: .83rem; }\n.mbpc--smart .mbpc__insight strong { display: block; margin-bottom: .26rem; color: var(--mbs-ink); }\n.mbpc--smart .mbpc__ingredient-title { margin: 1.75rem 0 .5rem; font-size: 1.4rem !important; line-height: 1.2 !important; }\n.mbpc--smart .mbpc__ingredient-note { max-width: 76ch; margin: 0 0 .75rem; color: var(--mbs-muted); font-size: .86rem; }\n.mbpc--smart .mbpc__scroll-help { display: none; }\n.mbpc--smart .mbpc__pair { display: none; }\n.mbpc--smart .mbpc__table [hidden] { display: none !important; }\n.mbpc--smart .mbpc__table-wrap {\n  max-width: 100%;\n  max-height: min(70svh, 36rem);\n  overflow: auto;\n  overscroll-behavior-inline: contain;\n  border: 1px solid #d5d7c6;\n  border-radius: var(--mbs-radius);\n  background: #fff;\n}\n.mbpc--smart .mbpc__table {\n  min-width: calc(var(--mbpc-attribute) + var(--mbpc-product-count, 2) * var(--mbpc-column));\n  width: 100%;\n  max-width: none !important;\n  table-layout: fixed;\n  border-collapse: separate;\n  border-spacing: 0;\n  background: #fff;\n  color: var(--mbs-ink);\n  font-size: .87rem;\n  line-height: 1.4;\n}\n.mbpc--smart .mbpc__parameter-col { width: var(--mbpc-attribute); }\n.mbpc--smart .mbpc__table :is(th,td) {\n  padding: .68rem .72rem;\n  border-right: 1px solid #e0e3d8;\n  border-bottom: 1px solid #e0e3d8;\n  text-align: start;\n  vertical-align: middle;\n  overflow-wrap: anywhere;\n}\n.mbpc--smart .mbpc__table tbody tr:nth-child(even) td { background: #f9faf7; }\n.mbpc--smart .mbpc__table tbody th { color: var(--mbs-ink); }\n.mbpc--smart .mbpc__table thead th {\n  position: sticky;\n  top: 0;\n  z-index: 3;\n  color: #fff !important;\n  background: var(--mbs-green);\n  border-right-color: #416156;\n  border-bottom: 2px solid var(--mbs-gold);\n  vertical-align: top;\n}\n.mbpc--smart .mbpc__table .mbpc__row-label { position: sticky; left: 0; z-index: 2; background: #f5f6ef; font-weight: 750; }\n.mbpc--smart .mbpc__table thead .mbpc__row-label { z-index: 4; background: var(--mbs-green); vertical-align: middle; }\n.mbpc--smart .mbpc__parameter-head span { display: block; margin-top: .34rem; font-weight: 400; font-size: .73rem; }\n.mbpc--smart .mbpc__table .mbpc__difference { background: #f3f8f2 !important; }\n.mbpc--smart .mbpc__group-row th { background: #edf2e9; color: var(--mbs-green); white-space: normal; font-size: .82rem; }\n.mbpc--smart .mbpc__amount { font-weight: 750; }\n.mbpc--smart .mbpc__nrv { display: block; color: var(--mbs-muted); font-size: .71rem; }\n.mbpc--smart .mbpc__yes { color: var(--mbs-signal); font-weight: 750; }\n.mbpc--smart .mbpc__no { color: var(--mbs-danger); font-weight: 750; }\n.mbpc--smart .mbpc__unknown { color: var(--mbs-muted); }\n.mbpc--smart .mbpc__list { margin: 0; padding-left: 1rem; }\n.mbpc--smart .mbpc__list li + li { margin-top: .15rem; }\n.mbpc--smart .mbpc__product-head-inner { display: grid; align-content: start; gap: .25rem; }\n.mbpc--smart .mbpc__product-image {\n  width: 5.5rem;\n  height: 5.5rem;\n  object-fit: contain;\n  display: block;\n  border-radius: .35rem;\n  background: white;\n}\n.mbpc--smart .mbpc__product-name { font-size: .85rem; font-weight: 750; line-height: 1.16; }\n.mbpc--smart .mbpc__product-price { color: #fff; font-size: 1.2rem; font-weight: 750; font-variant-numeric: tabular-nums; }\n.mbpc--smart .mbpc__table thead .mbpc__availability { color: #e4eee6; }\n.mbpc--smart .mbpc__table thead .mbpc__availability--in { color: #a4e3ba; }\n.mbpc--smart .mbpc__table thead .mbpc__availability--out { color: #ffd1c9; }\n.mbpc--smart .mbpc__head-actions { display: flex; flex-wrap: wrap; gap: .3rem; padding-top: .2rem; }\n.mbpc--smart .mbpc__head-actions .mbpc__button { flex: 1 1 auto; min-height: 35px; padding: .35rem .42rem; font-size: .72rem; }\n.mbpc--smart .mbpc__head-actions .mbs-button--purchase { background: var(--mbs-cart); border-color: var(--mbs-cart); color: var(--mbs-ink); }\n.mbpc--smart .mbpc__head-actions .mbs-button--purchase:hover { background: #55c986; border-color: #55c986; }\n.mbpc--smart .mbpc__head-actions a:focus-visible { outline-color: var(--mbs-gold) !important; }\n.mbpc--smart .mbpc__footnotes { margin-top: 1rem; padding: .85rem 1rem; border-left: 3px solid var(--mbs-gold); background: var(--mbs-neutral); color: var(--mbs-muted); font-size: .83rem; }\n.mbpc--smart .mbpc__footnotes p { margin: 0; }\n.mbpc--smart .mbpc__footnotes p + p { margin-top: .4rem; }\n\n@media(max-width: 1100px) {\n  .mbpc--smart .mbpc__filters { grid-template-columns: repeat(2,minmax(0,1fr)); }\n}\n@container mbpc-frame (min-width: 64rem) {\n  .mbpc--smart .mbpc__hero { padding-block: 3.6rem; }\n  .mbpc--smart .mbpc__table-wrap { max-height: none; overflow: visible; }\n  .mbpc--smart .mbpc__table thead th { top: var(--mbs-sticky-top,0px); }\n}\n@media(max-width: 820px) {\n  .mbpc--smart .mbpc__body { grid-template-columns: minmax(0,1fr); }\n  .mbpc--smart .mbpc__scroll-help { display: block; margin: .4rem 0; color: var(--mbs-muted); font-size: .76rem; }\n  .mbpc--smart .mbpc__tray-slot {\n    position: var(--mbs-dock-position, sticky);\n    bottom: var(--mbs-safe-bottom,env(safe-area-inset-bottom,0px));\n    z-index: 8;\n  }\n  .mbpc--smart .mbpc__tray-slot:is([data-in-flow],:has(.mbpc__tray:is([data-empty=\"true\"],[data-expanded=\"true\"]))) { position: static; }\n  .mbpc--smart .mbpc__tray {\n    display: grid;\n    grid-template-columns: auto minmax(0,1fr);\n    align-items: center;\n    gap: .35rem;\n    position: static;\n    padding: .5rem;\n    box-shadow: 0 -3px 14px #18282014;\n  }\n  .mbpc--smart .mbpc__tray :is(.mbpc__tray-title,.mbpc__tray-count) { display: none; }\n  .mbpc--smart .mbpc__tray .mbpc__tray-toggle { display: inline-flex; min-height: 44px; padding-inline: .62rem; }\n  .mbpc--smart .mbpc__tray-toggle .mbs-icon { transform: rotate(90deg); }\n  .mbpc--smart .mbpc__tray-toggle[aria-expanded=\"true\"] .mbs-icon { transform: rotate(-90deg); }\n  .mbpc--smart .mbpc__tray-details,\n  .mbpc--smart .mbpc__tray .mbpc__status { grid-column: 1 / -1; grid-row: 2; }\n  .mbpc--smart .mbpc__tray .mbpc__status { grid-row: 3; }\n  .mbpc--smart .mbpc__tray[data-expanded=\"false\"] :is(.mbpc__tray-details,.mbpc__tray-reset) { display: none; }\n  .mbpc--smart .mbpc__tray-items { grid-template-columns: repeat(2,minmax(0,1fr)); margin-block: .25rem; }\n  .mbpc--smart .mbpc__tray-actions { grid-column: 2; grid-row: 1; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: .35rem; }\n  .mbpc--smart .mbpc__tray-image { display: none; }\n  .mbpc--smart .mbpc__tray-item { grid-template-columns: minmax(0,1fr) auto; padding-left: .5rem; }\n  .mbpc--smart .mbpc__tray-remove { width: 2.1rem; }\n  .mbpc--smart [data-role=\"selector\"] :is(button,input,select,a) { scroll-margin-block-end: calc(4.5rem + var(--mbs-safe-bottom,0px)); }\n}\n@media(max-width: 600px) {\n  .mbpc--smart { --mbpc-column: 10.4rem; --mbpc-attribute: 7.25rem; }\n  .mbpc--smart .mbpc__hero-layout { grid-template-columns: minmax(0,1fr); }\n  .mbpc--smart .mbpc__title { font-size: clamp(2.05rem, 8.6vw, 2.8rem) !important; }\n  .mbpc--smart .mbpc__hero-products { max-width: 20rem; width: 100%; }\n  .mbpc--smart .mbpc__hero-pack { aspect-ratio: 1; }\n  .mbpc--smart .mbpc__hero-pack img { max-height: 6rem; }\n  .mbpc--smart .mbpc__insights { grid-template-columns: minmax(0,1fr); }\n  .mbpc--smart .mbpc__table :is(th,td) { padding: .59rem .49rem; }\n  .mbpc--smart .mbpc__parameter-head span { display: none; }\n  .mbpc--smart .mbpc__product-image { width: 3.25rem; height: 3.25rem; }\n  .mbpc--smart .mbpc__pair {\n    display: grid;\n    gap: .55rem;\n    margin-bottom: .75rem;\n    padding: .65rem;\n    border: 1px solid var(--mbs-line);\n    border-radius: var(--mbs-control-radius);\n    background: var(--mbs-neutral);\n  }\n  .mbpc--smart .mbpc__pair .mbpc__button { justify-self: start; }\n  .mbpc--smart .mbpc__pair-controls { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: .55rem; }\n  .mbpc--smart .mbpc__pair p { margin: 0; color: var(--mbs-muted); font-size: .76rem; }\n  .mbpc--smart [data-pair=\"true\"] .mbpc__scroll-help { display: none; }\n  .mbpc--smart [data-pair=\"true\"] .mbpc__table-wrap { max-height: none; overflow: visible; }\n  .mbpc--smart [data-pair=\"true\"] .mbpc__table { min-width: 0; --mbpc-attribute: clamp(4.15rem,25%,6.25rem); font-size: .75rem; }\n  .mbpc--smart [data-pair=\"true\"] .mbpc__table :is(th,td) { padding: .49rem .35rem; overflow-wrap: anywhere; }\n  .mbpc--smart [data-pair=\"true\"] .mbpc__product-name { font-size: .75rem; }\n  .mbpc--smart [data-pair=\"true\"] .mbpc__product-image { width: 2.9rem; height: 2.9rem; }\n  .mbpc--smart [data-pair=\"true\"] .mbpc__head-actions .mbpc__button { font-size: .68rem; min-height: 36px; }\n}\n@media(max-width: 500px) {\n  .mbpc--smart .mbpc__body { padding: .8rem; }\n  .mbpc--smart .mbpc__filters { gap: .55rem; padding: .65rem; }\n  .mbpc--smart .mbpc__filters .mbpc__field:first-child { grid-column: 1 / -1; }\n  .mbpc--smart .mbpc__grid { grid-template-columns: minmax(0,1fr); }\n  .mbpc--smart .mbpc__card { grid-template-columns: minmax(5.1rem,.31fr) minmax(0,1fr); grid-template-rows: auto; gap: .45rem; }\n  .mbpc--smart .mbpc__card-media { align-self: start; min-height: 5.2rem; }\n  .mbpc--smart .mbpc__card-copy { padding-top: .2rem; }\n  .mbpc--smart .mbpc__selected-mark { top: .2rem; right: .2rem; font-size: .57rem; }\n  .mbpc--smart .mbpc__tray-name { font-size: .7rem; }\n  .mbpc--smart .mbpc__tray-actions .mbpc__button { padding-inline: .35rem; font-size: .78rem; }\n  .mbpc--smart .mbpc__options { gap: .2rem .7rem; }\n}\n@media print {\n  body:has(.mbpc--smart) * { visibility: hidden !important; }\n  .mbpc--smart, .mbpc--smart * { visibility: visible !important; }\n  .mbpc--smart { position: absolute; inset: 0; width: 100%; margin: 0; }\n  .mbpc--smart :is(.mbpc__hero,[data-role=\"selector\"],.mbpc__tray-slot,.mbpc__compare-tools,.mbpc__head-actions,.mbpc__screen-only) { display: none !important; }\n  .mbpc--smart :is(.mbpc__shell,.mbpc__comparison) { border: 0; }\n  .mbpc--smart .mbpc__body { display: block; padding: 0; }\n  .mbpc--smart .mbpc__table-wrap { max-height: none; overflow: visible; }\n  .mbpc--smart .mbpc__table { min-width: 0; width: 100%; font-size: 8pt; }\n  .mbpc--smart .mbpc__table :is(th,td) { position: static; padding: .2rem; }\n  .mbpc--smart .mbpc__parameter-col { width: 18%; }\n  .mbpc--smart .mbpc__table [hidden] { display: table-cell !important; }\n  .mbpc--smart .mbpc__table col[hidden] { display: table-column !important; }\n  .mbpc--smart .mbpc__pair { display: none !important; }\n}\n";
  const PRODUCT_IMAGES = {"/p/beauty-kolagen":"https://mybears.s27.cdn-upgates.com/_cache/f/0/f077c98879dd7e219a77d4a48a79b114-beauty-collagen-na-vlasy-nehty-a-plet.jpg","/p/gumove-medvediky-aktivny-mozog":"https://mybears.s27.cdn-upgates.com/_cache/d/9/d9a144efb9721ede7999ef7a809ce8be-gumovi-medvidci-aktivni-mozek.jpg","/p/gumove-medvediky-dobra-naladicka":"https://mybears.s27.cdn-upgates.com/_cache/b/3/b3ad236f912aca7d46efdb1292f3d93c-dobra-naladicka-veganske-gumove-bonbony.jpg","/p/gumove-medvediky-krasna-a-zdrava-plet-30":"https://mybears.s27.cdn-upgates.com/_cache/c/3/c36105cdb0ca5fb743412a3c4370d5af-zdrava-a-krasna-plet-30-gumove-benbony.jpg","/p/gumove-medvediky-kvalitni-spanok":"https://mybears.s27.cdn-upgates.com/_cache/e/c/ec698f60de3222f81faa0d7960dd6ca0-kvalitni-spanek-veganske-gumove-bonbony-bez-cukru.jpg","/p/gumove-medvediky-multivitamin":"https://mybears.s27.cdn-upgates.com/_cache/a/2/a2716bc6d12ffff50c9fe70418d9d1bd-multivitamin-gumove-bonbony.jpg","/p/gumove-medvediky-na-chudnutie-travenie-detox":"https://mybears.s27.cdn-upgates.com/_cache/f/a/fa1d023163139ef299917081ec40f2e1-hubnuti-traveni-detox-veganske-gumove-bonbony.jpg","/p/gumove-medvediky-nakopavac-preworkout":"https://mybears.s27.cdn-upgates.com/_cache/8/3/8375fdce98a1ec69baf27447d6473874-nakopavac-gumove-bonbony.jpg","/p/gumove-medvediky-omega-3-multivitamin-pre-deti":"https://mybears.s27.cdn-upgates.com/_cache/a/9/a9e404ffd054454b73eddc4b508abaf8-omega-3-a-multivitamin-pro-deti-od-3-let.jpg","/p/gumove-medvediky-pohodicka-relax":"https://mybears.s27.cdn-upgates.com/_cache/7/b/7b0e3c86aa4d9b25a6efe9513fbabc53-pohodicka-relax-veganske-gumove-bonbony.jpg","/p/gumove-medvediky-s-biotinom":"https://mybears.s27.cdn-upgates.com/_cache/4/0/40574cec37cad925578d2c757bd54d11-biotin-veganske-gumove-bonbony.jpg","/p/gumove-medvediky-silna-imunita":"https://mybears.s27.cdn-upgates.com/_cache/5/a/5af4f6f3244abc4ff4a1ca5c167fd72b-silna-imunita-veganske-gumove-bonbony.jpg","/p/gumove-medvediky-zdrava-crevna-mikroflora":"https://mybears.s27.cdn-upgates.com/_cache/5/1/5137f7e7363e968ad9835accc3ab9b45-zdrava-strevni-mikroflora-probiotika-gumove-bonbony-bez-cukru.jpg","/p/gumove-medvediky-zdrave-vlasy-koza-a-nechty":"https://mybears.s27.cdn-upgates.com/_cache/3/1/31895677197e15b4c0f5e8137e32b3e5-zdrave-vlasy-kuze-a-nehty-veganske-gumove-bonbony.jpg","/p/horcik-chelat-bisglycinat-vitamin-b6-p5p-doplnok-stravy":"https://mybears.s27.cdn-upgates.com/_cache/5/9/59691da0f713abd44dcd9c7af3ec0195-horcik-chelat-b6-p5p.jpg","/p/horcik-malat-draslik":"https://mybears.s27.cdn-upgates.com/_cache/d/d/dd660f2da2714214f21123063b413ced-horcik-malat-draslik.jpg","/p/kolagen-na-klby":"https://mybears.s27.cdn-upgates.com/_cache/4/f/4f4be6d5a4c6362a4921f5a59dd9b087-kolagen-na-klouby.jpg","/p/omega-3-mastne-kyseliny-300-mg-epa-220-mg-dha-doplnok-stravy":"https://mybears.s27.cdn-upgates.com/_cache/b/f/bfcd90af56fe685a29f81132dc1a3e06-omega-3-mastne-kyseliny-300-mg-epa-220-mg-dha-softgelove-kapsle.jpg","/p/vitamin-c-zelezo-b12-b9-kyselina-listova-doplnok-stravy":"https://mybears.s27.cdn-upgates.com/_cache/6/2/620b22e76f162949fba2b14b6b453d9b-vitamin-c-zelezo-b12-b9.jpg","/p/vitamin-d3-2000-iu-doplnok-stravy":"https://mybears.s27.cdn-upgates.com/_cache/d/2/d21bed6de0e975e7781b8dc9a9ba5ce4-vitamin-d3-k2-mk-7.jpg","/p/vyhodny-balicek-detox-energia-veganske-kapsule":"https://mybears.s27.cdn-upgates.com/_cache/b/f/bfda7360d32bdc819a5814bea09393b6-5-balicek-detox-energie-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-zeleny-mix-45.jpg","/p/vyhodny-balicek-dobra-naladicka-veganske-kapsule-gumove-medvediky":"https://mybears.s27.cdn-upgates.com/_cache/1/f/1f071bd088366446925871d9c75bd94e-10-balicek-dobra-naladicka-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-dobra-nala.jpg","/p/vyhodny-balicek-energia-veganske-kapsule":"https://mybears.s27.cdn-upgates.com/_cache/5/7/5772e3b03e1942aaa2c20529efa481d0-1-balicek-energie-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-a-zinek-chelat-25-m.jpg","/p/vyhodny-balicek-fyzicka-vykonnost-veganske-kapsule-gumove-medvediky":"https://mybears.s27.cdn-upgates.com/_cache/d/6/d6dac3ba074a0b5c55c6df58d0b2d8dc-8-balicek-fyzicka-vykonnost-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-nakopavac.jpg","/p/vyhodny-balicek-harmonia-veganske-kapsule":"https://mybears.s27.cdn-upgates.com/_cache/a/b/ab148b668b4a42e6e5f81d70ff0642b7-14-balicek-harmonie-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-vitamin-d3-2000-i.jpg","/p/vyhodny-balicek-imunita-veganske-kapsule":"https://mybears.s27.cdn-upgates.com/_cache/c/7/c7dbe1cc827b90e46bc17a246e86be17-7-balicek-imunita-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-zinek-chelat-15-mg-.jpg","/p/vyhodny-balicek-imunita-veganske-kapsule-gumove-medvediky":"https://mybears.s27.cdn-upgates.com/_cache/9/5/954fa4d1c3126c9b2c33d87bfa24fb4d-3-balicek-imunita-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-vitamin-d3-2000-iu-.jpg","/p/vyhodny-balicek-krasa-veganske-kapsule-a-gumove-medvediky":"https://mybears.s27.cdn-upgates.com/_cache/9/0/90aa7c00757a2921658e77eb7660e2b8-16-balicek-krasa-biotin-vitamin-c-zelezo-b9-b12.jpg","/p/vyhodny-balicek-kvalitni-spanok-veganske-kapsule-gumove-medvediky":"https://mybears.s27.cdn-upgates.com/_cache/9/6/968f5b3f9e2844d917fd58a9ba7dba05-9-balicek-kvalitni-spanek-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-kvalitni-sp.jpg","/p/vyhodny-balicek-silna-imunita-pre-celu-rodinu-gumove-medvediky":"https://mybears.s27.cdn-upgates.com/_cache/2/2/2232d02a0fddaa192aaba32d3165b21b-15-balicek-imunita-pro-celou-rodinu-iminuta-gumovi-medvidci-omega-3-multivitamin-pro-deti.jpg","/p/vyhodny-balicek-sport-veganske-kapsule-gumove-medvediky":"https://mybears.s27.cdn-upgates.com/_cache/e/a/ea8b204c92faa9f63fd575a83823e247-4-balicek-sport-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-zinek-chelat-15-mg-bi.jpg","/p/vyhodny-balicek-travenie-crevna-mikroflora-gumove-medvedici":"https://mybears.s27.cdn-upgates.com/_cache/6/7/671b56f8ab3077739e4db280328bcc7f-13-balicek-traveni-strevni-mikroflora-hubnuti-traveni-detox-a-zdrava-strevni-mikroflora-probiotika.jpg","/p/vyhodny-balicek-uspesne-ucenie-mentalny-vykon-pri-narocnom-povolani-2-0-gumove-medvediky":"https://mybears.s27.cdn-upgates.com/_cache/b/e/beb1ce243d02a4ad579d878f58aeaf1b-balicek-uceni-2-0.jpg","/p/vyhodny-balicek-uspesne-ucenie-mentalny-vykon-pri-narocnom-povolani-gumove-medvediky":"https://mybears.s27.cdn-upgates.com/_cache/4/2/42343400b89bed20ccafb4b2df048de6-balicek-uceni.jpg","/p/vyhodny-balicek-vitalita-veganske-kapsule":"https://mybears.s27.cdn-upgates.com/_cache/8/6/861acb356e9f54084f07ef2fed451a7f-11-balicek-vitalita-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-vitamin-d3-2000-i.jpg","/p/vyhodny-balicek-zdrave-vlasy-koza-a-nechty-gumove-medvedici":"https://mybears.s27.cdn-upgates.com/_cache/8/4/84724b47514b8268844d17b5bcd84b79-2-balicek-zdrave-vlasy-nehty-a-pokozka-zdrave-vlasy-kuze-a-nehty-veganske-gumove-bonbony-bez-cukru-a.jpg","/p/vyhodny-balicek-zdrave-vlasy-koza-a-nechty-veganske-kapsule-gumove-medvediky":"https://mybears.s27.cdn-upgates.com/_cache/f/5/f5e1b96071a203c692f6a3ef93e76e75-6-balicek-zdrave-vlasy-nehty-a-pokozka-zinek-chelat-25-mg-bisglycinat-zinecnaty-veganske-kapsle-biot.jpg","/p/zeleny-mix-450-mg-bio":"https://mybears.s27.cdn-upgates.com/_cache/9/9/991405bd9232cd8e7900d13e46f3902c-zeleny-mix-450-mg.jpg","/p/zinok-chelat-15-mg-bisglycinat-doplnok-stravy":"https://mybears.s27.cdn-upgates.com/_cache/8/1/81b0d11ef07ddb2a73fccdbe50e76966-zinek-chelat-25-mg.jpg"};
  const PRODUCT_ICONS = {"arrow":"<svg class=\"mbs-icon\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.5 12h14m-5-5 5 5-5 5\"/></svg>","close":"<svg class=\"mbs-icon\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m6 6 12 12M18 6 6 18\"/></svg>","check":"<svg class=\"mbs-icon\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m5 12.5 4 4L19 7\"/></svg>","search":"<svg class=\"mbs-icon\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"10.5\" cy=\"10.5\" r=\"5.6\"/><path d=\"m15 15 4.5 4.5\"/></svg>","compare":"<svg class=\"mbs-icon\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 6H5v12h5m4-12h5v12h-5m-2-2v4m0-16v4\"/></svg>","add":"<svg class=\"mbs-icon\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg>","external":"<svg class=\"mbs-icon\" viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 5H5v10h10v-2m-6 0 6-8m-5 0h5v5\"/></svg>"};

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>'"]/g, function (char) {
      return ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'})[char];
    });
  }

  function absoluteUrl(path) {
    try { return new URL(path, CONFIG.siteOrigin || window.location.origin).href; }
    catch (e) { return path; }
  }


  const NEUTRAL_PHOTO = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect width="160" height="160" fill="#f3f1ea"/><path d="M56 77l24-14 24 14v27l-24 14-24-14zM56 77l24 14 24-14M80 91v27" fill="none" stroke="#797e75" stroke-width="2.5" stroke-linejoin="round"/></svg>'
  );

  function savedPhoto(product) {
    const pictures = CONFIG.productImages || {};
    const path = new URL(product.url, window.location.origin).pathname;
    return pictures[product.id] || pictures[product.url] ||
      pictures[path] || PRODUCT_IMAGES[product.id] || PRODUCT_IMAGES[product.url] ||
      PRODUCT_IMAGES[path] || NEUTRAL_PHOTO;
  }

  function productImage(product, live) {
    return live && live.image ? live.image : savedPhoto(product);
  }

  function icon(name) {
    return PRODUCT_ICONS[name];
  }

  function heroMarkup(uid) {
    const showcase = ['probiotic-gummies','magnesium-bisglycinate','beauty-collagen'].map(function(id) {
      const product = PRODUCT_MAP.get(id);
      return '<div class="mbpc__hero-pack"><img src="' + escapeHtml(savedPhoto(product)) + '" alt="" width="160" height="160" data-product-image-id="' + id + '"></div>';
    }).join('');
    return '<div class="mbpc__shell"><header class="mbpc__hero" aria-labelledby="' + uid + '-title">' +
      '<div class="mbpc__hero-layout"><div class="mbpc__hero-copy"><h2 class="mbpc__title" id="' + uid + '-title">Porovnajte produkty MyBears vedľa seba</h2>' +
      '<p class="mbpc__lead">Zistite, ako sa líšia zložením, dávkovaním aj cenou. Vyberte až ' + CONFIG.maxProducts + ' produkty a pozrite si ich v jednej tabuľke.</p>' +
      '<div class="mbpc__hero-actions"><button class="mbpc__button mbpc__button--primary" data-action="browse" type="button">Vybrať produkty ' + icon('arrow') + '</button>' +
      '<p class="mbpc__privacy">Bez registrácie · výber sa neukladá</p></div></div>' +
      '<div class="mbpc__hero-products" aria-hidden="true">' + showcase + '</div></div></header>' +
      '<div class="mbpc__body" data-role="app"></div></div>';
  }

  function offerMarkup(live) {
    if (live.loading) return '<span class="mbpc__offer-loading">Načítavam ponuku…</span>';
    const price = Number.isFinite(live.price) ? '<strong>' + formatPrice(live.price,live.currency) + '</strong>' : '';
    const status = live.availability ? '<span class="mbpc__availability' +
      (live.inStock === true ? ' mbpc__availability--in' : live.inStock === false ? ' mbpc__availability--out' : '') +
      '">' + escapeHtml(live.availability) + '</span>' : '';
    return price || status ? price + status : '<span>Údaje v detaile produktu</span>';
  }

  function restoreFocus(active, freshRoot) {
    if (!active) return;
    const keys = ['id','data-action','data-id','data-filter','data-option','data-pair-select'];
    const signature = keys.filter(function(key) { return active.hasAttribute(key); });
    if (!signature.length) return;
    const replacement = Array.from(freshRoot.querySelectorAll('button, a[href], input, select')).find(function(element) {
      return signature.every(function(key) { return element.getAttribute(key) === active.getAttribute(key); });
    });
    if (replacement && !replacement.disabled) replacement.focus({preventScroll:true});
  }
  function boolLabel(value, negativeLabel) {
    if (value === true) return '<span class="mbpc__yes">Áno</span>';
    if (value === false) return '<span class="mbpc__no">' + escapeHtml(negativeLabel || 'Ne') + '</span>';
    return '<span class="mbpc__unknown">Neuvedené</span>';
  }

  function textValue(value) {
    if (Array.isArray(value)) return value.join('|');
    if (value == null) return '';
    return String(value).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().toLocaleLowerCase('sk-SK');
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CSS_TEXT;
    document.head.appendChild(style);
  }

  function formatPrice(value, currency) {
    if (!Number.isFinite(Number(value))) return '';
    return new Intl.NumberFormat('sk-SK', {style:'currency',currency:currency || 'EUR',maximumFractionDigits:2}).format(Number(value));
  }

  function formatNumber(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return '';
    const digits = Math.abs(n) >= 100 ? 0 : Math.abs(n) >= 10 ? 1 : Math.abs(n) >= 1 ? 2 : 3;
    return new Intl.NumberFormat('sk-SK',{maximumFractionDigits:digits}).format(n);
  }

  function packageDays(product) {
    if (product.kind === 'bundle') return null;
    const packageMatch = String(product.package || '').match(/(\d+)/);
    if (!packageMatch) return null;
    const packageCount = Number(packageMatch[1]);
    const doseText = product.defaultDoseLabel || product.dose || '';
    const doseMatch = String(doseText).match(/(\d+(?:[.,]\d+)?)/);
    const dailyUnits = doseMatch ? Number(doseMatch[1].replace(',','.')) : 1;
    if (!packageCount || !dailyUnits) return null;
    return packageCount / dailyUnits;
  }

  function buildCartUrl(product) {
    try {
      const url = new URL(product.url, CONFIG.siteOrigin || window.location.origin);
      url.searchParams.set('addtocart','1');
      url.searchParams.set('quantity','1');
      url.searchParams.set('return','back');
      return url.href;
    } catch (e) { return product.url; }
  }

  function findJsonLdProduct(value) {
    if (!value) return null;
    if (Array.isArray(value)) {
      for (let i=0;i<value.length;i+=1) { const found=findJsonLdProduct(value[i]); if (found) return found; }
      return null;
    }
    if (typeof value !== 'object') return null;
    const type=value['@type'];
    if (type === 'Product' || (Array.isArray(type) && type.indexOf('Product') !== -1)) return value;
    if (value['@graph']) return findJsonLdProduct(value['@graph']);
    return null;
  }

  async function fetchProductMeta(product) {
    if (!CONFIG.enableLiveProductData) return {};
    const url = absoluteUrl(product.url);
    if (pageCache.has(url)) return pageCache.get(url);
    const promise = fetch(url, {credentials:'same-origin',headers:{'Accept':'text/html'}}).then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.text();
    }).then(function (html) {
      const doc = new DOMParser().parseFromString(html,'text/html');
      let node = null;
      Array.from(doc.querySelectorAll('script[type="application/ld+json"]')).some(function (script) {
        try { node = findJsonLdProduct(JSON.parse(script.textContent)); }
        catch (e) { node = null; }
        return !!node;
      });
      const offer = node && Array.isArray(node.offers) ? node.offers[0] : node && node.offers;
      let image = node && node.image;
      if (Array.isArray(image)) image=image[0];
      if (image && typeof image === 'object') image=image.url || image.contentUrl;
      if (!image) {
        const img=doc.querySelector('[itemprop="image"], .product-image img, .product-detail img, img[data-main-image]');
        image=img && (img.getAttribute('src') || img.getAttribute('data-src'));
      }
      let price = offer && (offer.price || offer.lowPrice);
      if (!price) {
        const el=doc.querySelector('[itemprop="price"], .price-final, .product-price, [data-price]');
        price=el && (el.getAttribute('content') || el.getAttribute('data-price') || (el.textContent || '').replace(/[^0-9,.-]/g,'').replace(',','.'));
      }
      const availabilityRaw = offer && offer.availability ? String(offer.availability) : '';
      let availability='';
      let inStock=null;
      if (/InStock|LimitedAvailability/i.test(availabilityRaw)) { availability='Skladom'; inStock=true; }
      else if (/OutOfStock|SoldOut/i.test(availabilityRaw)) { availability='Nie je skladom'; inStock=false; }
      else {
        const stockEl=doc.querySelector('.availability, [itemprop="availability"], .stock, .product-availability');
        availability=stockEl ? stockEl.textContent.trim().replace(/\s+/g,' ') : '';
        if (availability) inStock=!/nie je|vypredané|nedostup/i.test(availability);
      }
      const ratingNode=node && node.aggregateRating;
      return {
        name:node && node.name ? String(node.name) : product.name,
        image:image ? absoluteUrl(image) : '',
        price:Number(price),
        currency:offer && offer.priceCurrency ? offer.priceCurrency : 'EUR',
        availability:availability,
        inStock:inStock,
        rating:ratingNode && Number(ratingNode.ratingValue),
        reviewCount:ratingNode && Number(ratingNode.reviewCount || ratingNode.ratingCount)
      };
    }).catch(function (error) {
      if (CONFIG.debug && window.console) console.warn('[MBPC] Live product data failed', product.id, error);
      return {error:true};
    });
    pageCache.set(url,promise);
    return promise;
  }

  function selectionFromHash() {
    if (!CONFIG.enableShareLink) return [];
    const match=String(window.location.hash || '').match(/(?:^#|&)porovnat=([^&]+)/);
    if (!match) return [];
    return decodeURIComponent(match[1]).split(',').filter(function (id) { return PRODUCT_MAP.has(id); }).slice(0,CONFIG.maxProducts);
  }

  function updateHash(ids) {
    if (!CONFIG.enableShareLink) return;
    const base=window.location.href.split('#')[0];
    const hash=ids.length ? '#porovnat=' + encodeURIComponent(ids.join(',')) : '';
    try { history.replaceState(null,'',base+hash); } catch (e) {}
  }

  function emit(eventName, detail) {
    if (!CONFIG.analytics || !window.dataLayer || !Array.isArray(window.dataLayer)) return;
    window.dataLayer.push(Object.assign({event:eventName,component:'mybears_product_comparison'},detail||{}));
  }

  function createApp(root) {
    instanceCounter+=1;
    const uid='mbpc-'+instanceCounter;
    const hashSelection=selectionFromHash();
    const initial=hashSelection.length ? hashSelection : (Array.isArray(CONFIG.initialProducts) ? CONFIG.initialProducts : []);
    const state={
      selected:initial.filter(function (id) { return PRODUCT_MAP.has(id); }).slice(0,CONFIG.maxProducts),
      query:'',category:'Vše',goal:'Vše',feature:'Vše',
      hideSame:false,highlight:true,visibleCount:12,
      live:new Map(),status:'',comparisonVisible:initial.length>=2
    };

    root.classList.add('mbpc','mbpc--smart');
    root.setAttribute('data-mbpc-version',VERSION);
    root.innerHTML=heroMarkup(uid);
    const app=root.querySelector('[data-role="app"]');

    let trayExpanded=false;
    let comparisonPair=null;
    let printing=false;
    const narrowComparison=window.matchMedia('(max-width: 600px)');
    const narrowDock=window.matchMedia('(max-width: 820px)');
    let dockFrame=0;

    function scheduleDockCheck(){
      if(dockFrame)return;
      dockFrame=window.requestAnimationFrame(function(){
        dockFrame=0;
        const slot=app.querySelector('.mbpc__tray-slot');
        const tray=slot && slot.firstElementChild;
        const selector=app.querySelector('[data-role="selector"]');
        if(!tray || !selector)return;

        let avoid=false;
        if(narrowDock.matches && state.selected.length && !trayExpanded){
          const viewport=window.visualViewport;
          const bottom=(viewport?viewport.height+viewport.offsetTop:window.innerHeight)-
            (parseFloat(getComputedStyle(slot).bottom)||0);
          const top=bottom-slot.getBoundingClientRect().height;
          if(selector.getBoundingClientRect().bottom>top){
            const targets=selector.querySelectorAll('.mbpc__filters,.mbpc__card:last-child,button:not([disabled]),a[href]');
            avoid=Array.from(targets).some(function(target){
              const rect=target.getBoundingClientRect();
              return rect.width && rect.height && rect.bottom>top && rect.top<bottom;
            });
          }
        }
        slot.toggleAttribute('data-in-flow',avoid);
      });
    }

    window.addEventListener('scroll',scheduleDockCheck,{passive:true});
    window.addEventListener('resize',scheduleDockCheck,{passive:true});
    if(window.visualViewport)window.visualViewport.addEventListener('resize',scheduleDockCheck,{passive:true});

    function pairControls(products) {
      if (comparisonPair && !comparisonPair.every(function(id){return state.selected.includes(id);})) {
        comparisonPair=state.selected.slice(0,2);
      }
      const active=Boolean(comparisonPair);
      const controls=active && products.length>2 ? ['first','second'].map(function(key,index){
        const label=index===0?'Prvý produkt':'Druhý produkt';
        const options=products.map(function(p){
          return '<option value="'+escapeHtml(p.id)+'"'+(p.id===comparisonPair[index]?' selected':'')+
            (p.id===comparisonPair[1-index]?' disabled':'')+'>'+escapeHtml(p.name)+'</option>';
        }).join('');
        return '<div class="mbpc__field"><label for="'+uid+'-pair-'+key+'">'+label+'</label>'+
          '<select class="mbpc__select" id="'+uid+'-pair-'+key+'" data-pair-select="'+key+'">'+options+'</select></div>';
      }).join(''):'';
      return '<div class="mbpc__pair"><button type="button" class="mbpc__button" data-action="toggle-pair" aria-pressed="'+active+'">'+
        (active?'Zobraziť celé porovnanie':'Zobraziť dva produkty vedľa seba')+'</button>'+
        (controls?'<div class="mbpc__pair-controls">'+controls+'</div>':'')+
        (active && products.length>2?'<p>Výber a zvýraznenie rozdielov naďalej zahŕňajú všetky vybrané produkty.</p>':'')+'</div>';
    }

    function applyPair(wrapper,products) {
      const active=!printing && narrowComparison.matches && Boolean(comparisonPair);
      wrapper.dataset.pair=String(active);
      if (!active) return;
      const visible=products.map(function(p){return comparisonPair.includes(p.id);});
      const order=comparisonPair.map(function(id){return products.findIndex(function(p){return p.id===id;});});
      wrapper.querySelectorAll('.mbpc__table').forEach(function(table){
        const columns=Array.from(table.querySelectorAll('.mbpc__product-col'));
        columns.forEach(function(column,index){
          column.hidden=!visible[index];
        });
        order.forEach(function(index){columns[index].parentElement.appendChild(columns[index]);});
        Array.from(table.rows).forEach(function(row){
          const cells=Array.from(row.cells);
          if (cells.length===1 && row.classList.contains('mbpc__group-row')) {
            cells[0].colSpan=3;
          } else {
            cells.slice(1).forEach(function(cell,index){cell.hidden=!visible[index];});
            order.forEach(function(index){row.appendChild(cells[index+1]);});
          }
        });
      });
    }

    function refreshPairViewport(){if(comparisonPair)renderComparison();}
    if(narrowComparison.addEventListener)narrowComparison.addEventListener('change',refreshPairViewport);
    else narrowComparison.addListener(refreshPairViewport);
    window.addEventListener('beforeprint',function(){printing=true;refreshPairViewport();});
    window.addEventListener('afterprint',function(){printing=false;refreshPairViewport();});

    function changePresentation(event){
      const element=event.target;
      if (!element.matches('[data-pair-select]') || !comparisonPair || !state.selected.includes(element.value)) return;
      const index=element.getAttribute('data-pair-select')==='first'?0:1;
      if(element.value===comparisonPair[1-index])return;
      comparisonPair[index]=element.value;
      renderComparison();
    }

    app.addEventListener('change',changePresentation);
    root.addEventListener('click',function(event){
      const control=event.target.closest('[data-action]');
      if(!control)return;
      const action=control.getAttribute('data-action');
      if(action==='browse'){
        const search=root.querySelector('#'+uid+'-search');
        if (!search) return;
        search.focus({preventScroll:true});
        search.scrollIntoView({block:'center',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
      }else if(action==='toggle-tray'){
        trayExpanded=!trayExpanded;
        renderTray();
        if(trayExpanded)app.querySelector('[data-role="tray"]').scrollIntoView({block:'nearest'});
      }else if(action==='toggle-pair' && state.selected.length>=2){
        comparisonPair=comparisonPair?null:state.selected.slice(0,2);
        renderComparison();
      }
    });
    root.addEventListener('error',function(event){
      const img=event.target;
      if (!img.matches || !img.matches('img[data-product-image-id]')) return;
      const fallback=savedPhoto(PRODUCT_MAP.get(img.getAttribute('data-product-image-id')));
      if (img.getAttribute('src')===NEUTRAL_PHOTO) return;
      img.src=img.getAttribute('src')===fallback?NEUTRAL_PHOTO:fallback;
      img.classList.remove('is-live');
    },true);

    function filteredProducts() {
      const q=state.query.trim().toLocaleLowerCase('sk-SK');
      return PRODUCTS.filter(function (p) {
        if (state.category!=='Vše' && p.category!==state.category) return false;
        if (state.goal!=='Vše' && !Object.prototype.hasOwnProperty.call(p.goals || {},state.goal)) return false;
        if (state.feature==='vegan' && p.vegan!==true) return false;
        if (state.feature==='sugarFree' && p.sugarFree!==true) return false;
        if (state.feature==='glutenFree' && p.glutenFree!==true) return false;
        if (state.feature==='halal' && p.halal!==true) return false;
        if (state.feature==='caffeineFree' && p.caffeine!==false) return false;
        if (state.feature==='msgFree' && p.msgFree!==true) return false;
        if (!q) return true;
        const ingredientLabels=Object.keys(p.dailyAmounts || {}).map(function (id) { return SUBSTANCES[id] ? SUBSTANCES[id].label : id; });
        const hay=[p.name,p.summary,p.category,p.package,p.dose,p.flavor].concat(p.goalLabels || [],p.formLabels || [],p.keyIngredients || [],p.facts || [],ingredientLabels).join(' ').toLocaleLowerCase('sk-SK');
        return hay.indexOf(q)!==-1;
      });
    }

    function selectedProducts() { return state.selected.map(function (id) { return PRODUCT_MAP.get(id); }).filter(Boolean); }

    function setStatus(message) {
      state.status=message;
      renderTray();
      if (message) window.setTimeout(function () { if (state.status===message) { state.status=''; renderTray(); } },3500);
    }

    let analyticsStarted = false;
    function startAnalytics(){if(analyticsStarted)return;analyticsStarted=true;emit('porovnavac_zahajeni');}
    function toggleProduct(id) {
      const index=state.selected.indexOf(id);
      if (index!==-1) state.selected.splice(index,1);
      else {
        if (state.selected.length>=CONFIG.maxProducts) { setStatus('Môžete porovnať najviac '+CONFIG.maxProducts+' produkty.'); return; }
        state.selected.push(id);
        hydrate(id);
      }
      startAnalytics();
      emit(index!==-1?'porovnavac_odebrani_produktu':'porovnavac_pridani_produktu',{product_id:id,selected_count:state.selected.length});
      state.comparisonVisible=state.selected.length>=2 && state.comparisonVisible;
      updateHash(state.selected);
      render();
    }

    function loadPreset(id) {
      const preset=PRESETS.find(function (x) { return x.id===id; });
      if (!preset) return;
      state.selected=preset.products.slice(0,CONFIG.maxProducts);
      state.comparisonVisible=true;
      updateHash(state.selected);
      state.selected.forEach(hydrate);
      render();
      window.setTimeout(scrollToComparison,20);
      startAnalytics();emit('porovnavac_vyber_kombinace',{preset_id:id,selected_count:state.selected.length});
    }

    function clearFilters() { state.query='';state.category='Vše';state.goal='Vše';state.feature='Vše';state.visibleCount=12;render(); }
    function clearSelection() { state.selected=[];state.comparisonVisible=false;updateHash([]);render(); }

    function hydrate(id) {
      if (!CONFIG.enableLiveProductData || state.live.has(id)) return;
      const product=PRODUCT_MAP.get(id); if (!product) return;
      state.live.set(id,{loading:true});
      fetchProductMeta(product).then(function (meta) {
        state.live.set(id,meta || {});
        if (meta && meta.image) {
          root.querySelectorAll('img[data-product-image-id="'+id+'"]').forEach(function(img){img.src=meta.image;img.classList.add('is-live');});
        }
        root.querySelectorAll('[data-product-offer-id="'+id+'"]').forEach(function(offer){
          offer.innerHTML=offerMarkup(meta || {});
        });
        renderComparison(); renderTray();
      });
    }

    function scrollToComparison() {
      const el=root.querySelector('[data-role="comparison"]');
      if (!el) return;
      const top=el.getBoundingClientRect().top+window.pageYOffset-(Number(CONFIG.scrollOffset)||0);
      window.scrollTo({top:top,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    }

    function showComparison() {
      if (state.selected.length<2) { setStatus('Vyberte aspoň dva produkty.'); return; }
      state.comparisonVisible=true;
      state.selected.forEach(hydrate);
      renderComparison();
      window.setTimeout(scrollToComparison,20);
      startAnalytics();emit('porovnavac_dokonceni',{selected_count:state.selected.length});
    }

    function productTags(p) {
      if (Array.isArray(p.detailTags) && p.detailTags.length) return p.detailTags.slice(0,5);
      const tags=[];
      if (p.vegan===true) tags.push('Vegan');
      if (p.sugarFree===true) tags.push('Bez cukru');
      if (p.glutenFree===true) tags.push('Bez lepku');
      if (p.halal===true) tags.push('Halal');
      return tags.slice(0,4);
    }

    function renderSelector() {
      const list=filteredProducts();
      const visible=list.slice(0,state.visibleCount);
      const cards=visible.map(function (p) {
        const selected=state.selected.indexOf(p.id)!==-1;
        const disabled=!selected && state.selected.length>=CONFIG.maxProducts;
        const tags=productTags(p).map(function (t) { return '<span class="mbpc__tag mbpc__tag--green">'+escapeHtml(t)+'</span>'; }).join('');
        const topGoal=p.goalLabels && p.goalLabels[0] ? '<span class="mbpc__tag">'+escapeHtml(p.goalLabels[0])+'</span>' : '';

        const live=liveFor(p), imageSrc=productImage(p,live);
        return '<article class="mbpc__card'+(selected?' mbpc__card--selected':'')+(disabled?' mbpc__card--disabled':'')+'" data-product-card="'+escapeHtml(p.id)+'">' +
          '<div class="mbpc__card-media"><img class="mbpc__card-image'+(live.image?' is-live':'')+'" src="'+escapeHtml(imageSrc)+'" alt="'+escapeHtml(p.name)+'" width="160" height="160" loading="lazy" decoding="async" data-product-image-id="'+escapeHtml(p.id)+'">' +
          (selected?' <span class="mbpc__selected-mark">'+icon('check')+' Vybrané</span>':'')+'</div>' +
          '<div class="mbpc__card-copy"><div class="mbpc__card-category">'+escapeHtml(p.category)+'</div><h4 class="mbpc__card-title">'+escapeHtml(p.name)+'</h4>' +
          '<p class="mbpc__card-summary">'+escapeHtml(p.summary)+'</p><div class="mbpc__tags">'+topGoal+tags+'</div>' +
          '<div class="mbpc__offer" data-product-offer-id="'+escapeHtml(p.id)+'">'+offerMarkup(state.live.has(p.id)? live:CONFIG.enableLiveProductData?{loading:true}:live)+'</div>' +
          '<div class="mbpc__card-actions"><button type="button" class="mbpc__select-product'+(selected?' mbpc__select-product--remove':'')+'" data-action="toggle" data-id="'+escapeHtml(p.id)+'" aria-label="'+(selected?'Odobrať ':'Pridať ')+escapeHtml(p.name)+'" aria-pressed="'+selected+'" '+(disabled?'disabled':'')+'>' +
          icon(selected?'close':'add')+(selected?'Odobrať':'Pridať')+'</button><a class="mbpc__detail-link" href="'+escapeHtml(absoluteUrl(p.url))+'" target="_blank" rel="noopener" aria-label="Otvoriť detail produktu '+escapeHtml(p.name)+'">'+icon('external')+'</a></div></div></article>';
      }).join('');
      const goals=Object.keys(GOAL_LABELS).map(function (id) { return '<option value="'+escapeHtml(id)+'" '+(state.goal===id?'selected':'')+'>'+escapeHtml(GOAL_LABELS[id])+'</option>'; }).join('');
      const html='<section class="mbpc__section mbpc__section--selector"><h3 class="mbpc__section-title">Rýchle kombinácie</h3><div class="mbpc__presets">'+PRESETS.map(function (p) { return '<button type="button" class="mbpc__preset" data-action="preset" data-id="'+p.id+'">'+escapeHtml(p.label)+'</button>'; }).join('')+'</div><h3 class="mbpc__section-title mbpc__section-title--catalog">Vyberte vlastné produkty</h3><p class="mbpc__section-note">Pridajte aspoň dva produkty z ľubovoľných kategórií.</p><div class="mbpc__filters"><div class="mbpc__field"><label for="'+uid+'-search">Hľadať produkt alebo látku</label><div class="mbpc__search-box">'+icon('search')+'<input id="'+uid+'-search" class="mbpc__input" type="search" value="'+escapeHtml(state.query)+'" placeholder="Napr. horčík, biotín, spánok"></div></div><div class="mbpc__field"><label for="'+uid+'-category">Kategória</label><select id="'+uid+'-category" class="mbpc__select" data-filter="category"><option value="Vše">Všetko</option>'+['Gumené medvedíky','Kapsuly a softgely','Kolagény','Balíčky'].map(function (x) { return '<option '+(state.category===x?'selected':'')+'>'+escapeHtml(x)+'</option>'; }).join('')+'</select></div><div class="mbpc__field"><label for="'+uid+'-goal">Zameranie</label><select id="'+uid+'-goal" class="mbpc__select" data-filter="goal"><option value="Vše">Všetko</option>'+goals+'</select></div><div class="mbpc__field"><label for="'+uid+'-feature">Vlastnosť</label><select id="'+uid+'-feature" class="mbpc__select" data-filter="feature"><option value="Vše" '+(state.feature==='Vše'?'selected':'')+'>Všetko</option><option value="vegan" '+(state.feature==='vegan'?'selected':'')+'>Vegan</option><option value="sugarFree" '+(state.feature==='sugarFree'?'selected':'')+'>Bez cukru</option><option value="glutenFree" '+(state.feature==='glutenFree'?'selected':'')+'>Bez lepku</option><option value="halal" '+(state.feature==='halal'?'selected':'')+'>Halal</option><option value="caffeineFree" '+(state.feature==='caffeineFree'?'selected':'')+'>Bez kofeínu</option><option value="msgFree" '+(state.feature==='msgFree'?'selected':'')+'>Bez pridaných glutamátov</option></select></div></div><div class="mbpc__catalog-head"><div class="mbpc__count" role="status">Zobrazené '+visible.length+' z '+list.length+' produktov</div><button type="button" class="mbpc__clear-filters" data-action="clear-filters">Zrušiť filtre</button></div>'+(cards?'<div class="mbpc__grid">'+cards+'</div>':'<div class="mbpc__empty">Zadaným filtrom nezodpovedá žiadny produkt.</div>')+(visible.length<list.length?'<div class="mbpc__more"><button type="button" class="mbpc__button" data-action="show-more">Zobraziť ďalšie produkty</button></div>':'')+'</section>';
      const old=app.querySelector('[data-role="selector"]');
      const wrap=document.createElement('div'); wrap.setAttribute('data-role','selector'); wrap.innerHTML=html;
      const active=old && old.contains(document.activeElement)?document.activeElement:null;
      if (old) old.replaceWith(wrap); else app.prepend(wrap);
      restoreFocus(active,wrap);
      scheduleDockCheck();
      visible.forEach(function(p){hydrate(p.id);});
      const search=wrap.querySelector('#'+uid+'-search');
      if (search) search.addEventListener('input',function (e) { const position=e.target.selectionStart; state.query=e.target.value; state.visibleCount=12; renderSelector(); renderTray(); const next=root.querySelector('#'+uid+'-search'); if (next) { next.focus(); try { next.setSelectionRange(position,position); } catch (err) {} } });
    }


    function renderTray() {
      const items=selectedProducts();
      if (!items.length) trayExpanded=false;
      const list=items.map(function(p) {
        return '<li class="mbpc__tray-item"><span class="mbpc__tray-image"><img src="'+escapeHtml(productImage(p,liveFor(p)))+'" alt="" width="42" height="42" data-product-image-id="'+escapeHtml(p.id)+'"></span><span class="mbpc__tray-name">'+escapeHtml(p.name)+'</span>' +
          '<button class="mbpc__tray-remove" type="button" data-action="toggle" data-id="'+escapeHtml(p.id)+'" aria-label="Odobrať '+escapeHtml(p.name)+'">'+icon('close')+'</button></li>';
      }).join('');
      const count='Vybrané '+items.length+' z '+CONFIG.maxProducts;
      const countDisplay=items.length+' / '+CONFIG.maxProducts;
      const html='<div class="mbpc__tray-head"><div class="mbpc__tray-title">'+icon('compare')+' <span>Vybrané produkty</span></div><span class="mbpc__tray-count" aria-label="'+count+'">'+countDisplay+'</span>'+
        '<button type="button" class="mbpc__button mbpc__tray-toggle" data-action="toggle-tray" aria-expanded="'+trayExpanded+'" aria-controls="'+uid+'-tray-details" aria-label="'+countDisplay+' – '+(trayExpanded?'Zbaliť':'Rozbaliť')+' vybrané produkty"><span>'+countDisplay+'</span>'+icon('arrow')+'</button></div>'+
        '<div class="mbpc__tray-details" data-role="tray-details" id="'+uid+'-tray-details">'+
        (items.length?'<ul class="mbpc__tray-items">'+list+'</ul>':'<p class="mbpc__tray-empty">Pridajte aspoň dva produkty z ponuky.</p>')+'</div>'+
        '<div class="mbpc__tray-actions"><button type="button" class="mbpc__button mbpc__button--primary" data-action="compare" '+(items.length<2?'disabled':'')+'>Porovnať produkty '+icon('arrow')+'</button><button type="button" class="mbpc__button mbpc__button--quiet mbpc__tray-reset" data-action="clear-selection" '+(!items.length?'disabled':'')+'>Vymazať výber</button></div>'+
        (state.status?'<div class="mbpc__status" role="status">'+escapeHtml(state.status)+'</div>':'');
      let tray=app.querySelector('[data-role="tray"]');
      if (!tray) {
        const traySlot=document.createElement('div');
        traySlot.className='mbpc__tray-slot';
        tray=document.createElement('aside');
        tray.className='mbpc__tray mbs-mobile-panel';
        tray.setAttribute('data-role','tray');
        tray.setAttribute('aria-label','Výber na porovnanie');
        traySlot.appendChild(tray);
        app.appendChild(traySlot);
      }
      const active=tray.contains(document.activeElement)?document.activeElement:null;
      tray.dataset.empty=String(items.length===0);
      tray.dataset.expanded=String(trayExpanded);
      tray.innerHTML=html;
      restoreFocus(active,tray);
      scheduleDockCheck();
    }

    function displayValue(value) { return value == null || value==='' ? '<span class="mbpc__unknown">—</span>' : value; }

    function liveFor(p) { return state.live.get(p.id) || {}; }

    function pricePerDay(p) {
      const live=liveFor(p); const days=packageDays(p);
      if (!Number.isFinite(live.price) || !days) return '<span class="mbpc__unknown">—</span>';
      return 'přibližně '+formatPrice(live.price/days,live.currency)+'/den';
    }

    function listHtml(values) {
      const arr=(values || []).filter(Boolean);
      if (!arr.length) return '<span class="mbpc__unknown">—</span>';
      return '<ul class="mbpc__list">'+arr.map(function (x) { return '<li>'+escapeHtml(x)+'</li>'; }).join('')+'</ul>';
    }

    function comparisonRows(products) {
      return [
        {id:'price',label:'Aktuálna cena',get:function(p){const l=liveFor(p);return l.loading?'Načítavam…':Number.isFinite(l.price)?'<span class="mbpc__amount">'+formatPrice(l.price,l.currency)+'</span>':'Na detaile produktu';},norm:function(p){const l=liveFor(p);return Number.isFinite(l.price)?String(l.price):'';}},
        {id:'perday',label:'Orientačná cena za deň',get:pricePerDay,norm:function(p){const l=liveFor(p),d=packageDays(p);return Number.isFinite(l.price)&&d?String(Math.round(l.price/d*100)/100):'';}},
        {id:'availability',label:'Dostupnosť',get:function(p){const l=liveFor(p);return escapeHtml(l.availability || (l.loading?'Načítavam…':'Na detaile produktu'));},norm:function(p){return String(liveFor(p).availability || '');}},
        {id:'rating',label:'Hodnotenie zákazníkov',get:function(p){const l=liveFor(p);return Number.isFinite(l.rating)?escapeHtml(formatNumber(l.rating)+' / 5'+(l.reviewCount?' ('+l.reviewCount+' hodnotení)':'')):'—';},norm:function(p){return String(liveFor(p).rating || '');}},
        {id:'kind',label:'Typ riešenia',get:function(p){return p.kind==='bundle'?'Výhodný balíček':'Samostatný produkt';},norm:function(p){return p.kind;}},
        {id:'form',label:'Forma',get:function(p){return escapeHtml(p.formLabels.join(', '));},norm:function(p){return p.formLabels.join('|');}},
        {id:'audience',label:'Určenie',get:function(p){return escapeHtml(p.audienceLabels.join(', '));},norm:function(p){return p.audienceLabels.join('|');}},
        {id:'goals',label:'Hlavné zameranie',get:function(p){return listHtml((p.goalLabels||[]).slice(0,4));},norm:function(p){return (p.goalLabels||[]).slice(0,4).join('|');}},
        {id:'package',label:'Balenie',get:function(p){return escapeHtml(p.package);},norm:function(p){return p.package;}},
        {id:'dose',label:'Odporúčané užívanie',get:function(p){return escapeHtml(p.dose);},norm:function(p){return p.dose;}},
        {id:'supply',label:'Výdrž balenia',get:function(p){return escapeHtml(p.supply);},norm:function(p){return p.supply;}},
        {id:'flavor',label:'Príchuť',get:function(p){return escapeHtml(p.flavor || 'bez příchuti');},norm:function(p){return p.flavor || '';}},
        {id:'vegan',label:'Vegan',get:function(p){return boolLabel(p.vegan);},norm:function(p){return String(p.vegan);}},
        {id:'sugar',label:'Bez cukru',get:function(p){return boolLabel(p.sugarFree);},norm:function(p){return String(p.sugarFree);}},
        {id:'gluten',label:'Bez lepku',get:function(p){return boolLabel(p.glutenFree);},norm:function(p){return String(p.glutenFree);}},
        {id:'halal',label:'Halal',get:function(p){return boolLabel(p.halal);},norm:function(p){return String(p.halal);}},
        {id:'msgFree',label:'Bez pridaných glutamátov',get:function(p){return boolLabel(p.msgFree);},norm:function(p){return String(p.msgFree);}},
        {id:'caffeine',label:'Obsahuje kofeín / stimulanty',get:function(p){return p.caffeine===true?'<span class="mbpc__no">Áno</span>':p.caffeine===false?'<span class="mbpc__yes">Nie</span>':'<span class="mbpc__unknown">Neuvedené</span>';},norm:function(p){return String(p.caffeine);}},
        {id:'ingredients',label:pLabel('Kľúčové zložky / obsah balíčka'),get:function(p){return listHtml(p.keyIngredients);},norm:function(p){return (p.keyIngredients||[]).join('|');}},
        {id:'facts',label:'Dôležité vlastnosti',get:function(p){return listHtml(p.facts);},norm:function(p){return (p.facts||[]).join('|');}},
        {id:'warnings',label:'Upozornenia',get:function(p){return listHtml([].concat(p.warnings||[],p.compositionWarnings||[]));},norm:function(p){return [].concat(p.warnings||[],p.compositionWarnings||[]).join('|');}}
      ];
    }

    function pLabel(x){return x;}

    function equalColumnGroup(products) {
      return '<colgroup><col class="mbpc__parameter-col">' + '<col class="mbpc__product-col">'.repeat(products.length) + '</colgroup>';
    }

    function productHeader(p) {
      const live=liveFor(p);
      const imageSrc=productImage(p,live);
      const image='<img class="mbpc__product-image'+(live.image?' is-live':'')+'" src="'+escapeHtml(imageSrc)+'" alt="'+escapeHtml(live.name || p.name)+'" loading="lazy" data-product-image-id="'+escapeHtml(p.id)+'">';
      const price=Number.isFinite(live.price)?'<div class="mbpc__product-price">'+formatPrice(live.price,live.currency)+'</div>':'';
      const availability=live.availability?'<div class="mbpc__availability '+(live.inStock===true?'mbpc__availability--in':live.inStock===false?'mbpc__availability--out':'')+'">'+escapeHtml(live.availability)+'</div>':'';
      const add=CONFIG.enableAddToCart && live.inStock!==false?'<a class="mbpc__button mbs-button mbs-button--purchase" href="'+escapeHtml(buildCartUrl(p))+'" data-action="add-cart" data-id="'+p.id+'">Do košíka</a>':'';
      return '<div class="mbpc__product-head-inner">'+image+'<div class="mbpc__product-name">'+escapeHtml(live.name || p.name)+'</div>'+price+availability+'<div class="mbpc__head-actions"><a class="mbpc__button" href="'+escapeHtml(absoluteUrl(p.url))+'" target="_blank" rel="noopener" data-action="product-link">Detail produktu</a>'+add+'<button type="button" class="mbpc__button" data-action="toggle" data-id="'+p.id+'">Odobrať</button></div></div>';
    }

    function insightCards(products) {
      const forms=Array.from(new Set(products.flatMap(function (p) { return p.formLabels; })));
      const common=[];
      if (products.every(function(p){return p.vegan===true;})) common.push('všetky sú vegánske');
      if (products.every(function(p){return p.sugarFree===true;})) common.push('všetky sú bez cukru');
      if (products.every(function(p){return p.glutenFree===true;})) common.push('všetky sú bez lepku');
      if (products.every(function(p){return p.msgFree===true;})) common.push('všetky sú bez pridaných glutamátov');
      const activeSets=products.map(function(p){return new Set(Object.keys(p.dailyAmounts||{}));});
      let shared=[];
      if (activeSets.length && activeSets.every(function(s){return s.size;})) {
        shared=Array.from(activeSets[0]).filter(function(id){return activeSets.slice(1).every(function(s){return s.has(id);});});
      }
      const prices=products.map(function(p){return liveFor(p).price;}).filter(Number.isFinite);
      const priceText=prices.length>=2?'Rozdiel medzi najnižšou a najvyššou aktuálnou cenou je '+formatPrice(Math.max.apply(null,prices)-Math.min.apply(null,prices),liveFor(products[0]).currency || 'CZK')+'.':'Ceny sa načítajú z produktových stránok.';
      return '<div class="mbpc__insights"><div class="mbpc__insight"><strong>Formy</strong>'+escapeHtml(forms.length===1?'Všetky produkty majú formu '+forms[0]+'.':'Porovnávate '+forms.length+' rôzne formy: '+forms.join(', ')+'.')+'</div><div class="mbpc__insight"><strong>Spoločné vlastnosti</strong>'+escapeHtml(common.length?common.join(', ')+'.':'Vybrané produkty nemajú spoločnú diétnu vlastnosť potvrdenú pri všetkých položkách.')+'</div><div class="mbpc__insight"><strong>Aktívne látky a cena</strong>'+escapeHtml(shared.length?'Spoločné deklarované látky: '+shared.slice(0,3).map(function(id){return SUBSTANCES[id]?SUBSTANCES[id].label:id;}).join(', ')+(shared.length>3?'…':'')+'. ': '')+escapeHtml(priceText)+'</div></div>';
    }

    function renderIngredientTable(products) {
      const ids=new Set();
      products.forEach(function(p){Object.keys(p.dailyAmounts||{}).forEach(function(id){ids.add(id);});});
      if (!ids.size) return '';
      const sorted=Array.from(ids).sort(function(a,b){return ((SUBSTANCES[a]&&SUBSTANCES[a].order)||9999)-((SUBSTANCES[b]&&SUBSTANCES[b].order)||9999);});
      let lastGroup=''; let rows='';
      sorted.forEach(function(id){
        const def=SUBSTANCES[id] || {label:id,group:'Ďalšie látky',unit:'',order:9999};
        if (def.group!==lastGroup) { lastGroup=def.group; rows+='<tr class="mbpc__group-row"><th colspan="'+(products.length+1)+'">'+escapeHtml(lastGroup)+'</th></tr>'; }
        const values=products.map(function(p){return p.dailyAmounts && Object.prototype.hasOwnProperty.call(p.dailyAmounts,id)?Number(p.dailyAmounts[id]):null;});
        const normalized=values.map(function(v){return v==null?'':String(v);});
        const differs=new Set(normalized).size>1;
        rows+='<tr><th class="mbpc__row-label" scope="row">'+escapeHtml(def.label)+'</th>'+products.map(function(p,index){
          const value=values[index];
          if (value==null) return '<td '+(state.highlight&&differs?'class="mbpc__difference"':'')+'><span class="mbpc__unknown">—</span></td>';
          const nrv=def.nrv?'<span class="mbpc__nrv">'+formatNumber(value/def.nrv*100)+' % RHP</span>':'';
          return '<td '+(state.highlight&&differs?'class="mbpc__difference"':'')+'><span class="mbpc__amount">'+formatNumber(value)+' '+escapeHtml(def.unit || '')+'</span>'+nrv+'</td>';
        }).join('')+'</tr>';
      });
      return '<h3 class="mbpc__ingredient-title">Deklarované účinné látky</h3><p class="mbpc__ingredient-note">Množstvá sú prepočítané na východiskovú dennú dávku uvedenú v databáze nástroja. Pri výhodných balíčkoch sa súčty z jednotlivých produktov zámerne nepočítajú; na to slúži samostatná Kontrola prekryvu účinných látok.</p><p class="mbpc__scroll-help">Ďalšie produkty zobrazíte posunutím tabuľky do strany.</p><div class="mbpc__table-wrap mbs-scroll" tabindex="0" role="region" aria-label="Deklarované účinné látky"><table class="mbpc__table mbs-table" style="--mbpc-product-count:'+products.length+'">'+equalColumnGroup(products)+'<thead><tr><th class="mbpc__row-label" scope="col">Účinná látka</th>'+products.map(function(p){return '<th class="mbpc__product-head" scope="col">'+escapeHtml(p.name)+'</th>';}).join('')+'</tr></thead><tbody>'+rows+'</tbody></table></div>';
    }

    function renderComparison() {
      let section=app.querySelector('[data-role="comparison"]');
      if (!state.comparisonVisible || state.selected.length<2) { if (section) section.remove(); return; }
      const products=selectedProducts();
      products.forEach(function(p){hydrate(p.id);});
      const rows=comparisonRows(products).filter(function(row){
        if (!state.hideSame) return true;
        const vals=products.map(row.norm);
        return new Set(vals).size>1;
      });
      const tableRows=rows.map(function(row){
        const vals=products.map(row.norm); const differs=new Set(vals).size>1;
        return '<tr><th class="mbpc__row-label" scope="row">'+escapeHtml(row.label)+'</th>'+products.map(function(p){return '<td '+(state.highlight&&differs?'class="mbpc__difference"':'')+'>'+displayValue(row.get(p))+'</td>';}).join('')+'</tr>';
      }).join('');
      const html='<section class="mbpc__section mbpc__comparison"><div class="mbpc__compare-tools"><div><h3 class="mbpc__section-title" style="margin-bottom:4px">Výsledné porovnanie</h3><div class="mbpc__section-note" style="margin:0">Tabuľka nezvýhodňuje jeden produkt ako „lepší“. Ukazuje iba rozdiely v deklarovaných vlastnostiach.</div></div><div class="mbpc__options"><label class="mbpc__check"><input type="checkbox" data-option="highlight" '+(state.highlight?'checked':'')+'> Zvýrazniť rozdiely</label><label class="mbpc__check"><input type="checkbox" data-option="hideSame" '+(state.hideSame?'checked':'')+'> Skryť zhodné riadky</label><button type="button" class="mbpc__button" data-action="share">Kopírovať odkaz</button><button type="button" class="mbpc__button" data-action="print">Tlač / PDF</button></div></div>'+insightCards(products)+pairControls(products)+'<p class="mbpc__scroll-help">Ďalšie produkty zobrazíte posunutím tabuľky do strany.</p><div class="mbpc__table-wrap mbs-scroll" tabindex="0" role="region" aria-label="Parametre produktov"><table class="mbpc__table mbs-table" style="--mbpc-product-count:'+products.length+'">'+equalColumnGroup(products)+'<thead><tr><th class="mbpc__row-label" scope="col"><div class="mbpc__parameter-head"><strong>Parameter</strong><span>Porovnávané vlastnosti produktov</span></div></th>'+products.map(function(p){return '<th class="mbpc__product-head" scope="col">'+productHeader(p)+'</th>';}).join('')+'</tr></thead><tbody>'+tableRows+'</tbody></table></div>'+renderIngredientTable(products)+'<div class="mbpc__footnotes"><p><strong>Dôležité:</strong> Porovnanie má informačný charakter a nenahrádza etiketu ani individuálne odporúčanie lekára či lekárnika. Pred nákupom vždy otvorte detail produktu a overte aktuálne zloženie, dávkovanie a upozornenia.</p><p>RHP je referenčná hodnota príjmu, nie odporúčaná individuálna dávka ani maximálna bezpečná hranica.</p><p class="mbpc__screen-only">Produktová databáza bola naposledy overená '+DATA_VERIFIED_AT+'. Cena, dostupnosť, obrázok a hodnotenie sa pri otvorení porovnania načítajú z aktuálnej produktovej stránky, ak je táto funkcia zapnutá.</p></div></section>';
      const wrapper=document.createElement('div');wrapper.setAttribute('data-role','comparison');wrapper.innerHTML=html;
      const active=section && section.contains(document.activeElement)?document.activeElement:null;
      const positions=section ? Array.from(section.querySelectorAll('.mbpc__table-wrap'),function(table){return [table.scrollLeft,table.scrollTop];}) : [];
      applyPair(wrapper,products);
      if (section) section.replaceWith(wrapper); else app.appendChild(wrapper);
      wrapper.querySelectorAll('.mbpc__table-wrap').forEach(function(table,index){
        if (positions[index]) { table.scrollLeft=positions[index][0]; table.scrollTop=positions[index][1]; }
      });
      restoreFocus(active,wrapper);
      section=wrapper;
    }

    function copyShareLink() {
      updateHash(state.selected);
      const text=window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function(){setStatus('Odkaz na porovnanie bol skopírovaný.');}).catch(fallback);
      else fallback();
      function fallback(){
        const area=document.createElement('textarea');area.value=text;area.style.position='fixed';area.style.opacity='0';document.body.appendChild(area);area.select();
        try { document.execCommand('copy'); setStatus('Odkaz na porovnanie bol skopírovaný.'); } catch(e) { setStatus('Odkaz sa nepodarilo skopírovať.'); }
        area.remove();
      }
    }

    function render() { renderSelector(); renderTray(); renderComparison(); }

    app.addEventListener('click',function(e){
      const target=e.target.closest('[data-action]'); if (!target) return;
      const action=target.getAttribute('data-action');
      if (action==='toggle') { e.preventDefault(); toggleProduct(target.getAttribute('data-id')); }
      else if (action==='preset') { loadPreset(target.getAttribute('data-id')); }
      else if (action==='clear-filters') clearFilters();
      else if (action==='clear-selection') clearSelection();
      else if (action==='show-more') { state.visibleCount+=12; renderSelector(); }
      else if (action==='compare') showComparison();
      else if (action==='share') copyShareLink();
      else if (action==='print') window.print();
      else if (action==='add-cart') emit('porovnavac_klik_vlozit_do_kosiku',{product_id:target.getAttribute('data-id')});
      else if (action==='product-link') emit('porovnavac_klik_na_produkt',{product_id:target.getAttribute('data-id')});
    });

    app.addEventListener('change',function(e){
      if (e.target.matches('[data-filter="category"]')) { state.category=e.target.value;state.visibleCount=12;renderSelector(); }
      else if (e.target.matches('[data-filter="goal"]')) { state.goal=e.target.value;state.visibleCount=12;renderSelector(); }
      else if (e.target.matches('[data-filter="feature"]')) { state.feature=e.target.value;state.visibleCount=12;renderSelector(); }
      else if (e.target.matches('[data-option="highlight"]')) { state.highlight=e.target.checked;renderComparison(); }
      else if (e.target.matches('[data-option="hideSame"]')) { state.hideSame=e.target.checked;renderComparison(); }
    });

    state.selected.forEach(hydrate);
    render();
    emit('porovnavac_otevreni');
  }

  function mount() {
    injectStyles();
    document.querySelectorAll(ROOT_SELECTOR).forEach(function(root){ if (!root.__mbpcMounted) { root.__mbpcMounted=true; createApp(root); } });
  }

  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();

  window.MyBearsProductComparison={version:VERSION,mount:mount,products:PRODUCTS.slice()};
})();
