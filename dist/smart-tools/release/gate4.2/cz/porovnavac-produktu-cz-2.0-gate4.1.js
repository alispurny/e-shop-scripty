/**
 * MyBears — sjednocená grafická verze 3.0 (CZ)
 * Vizuální systém vychází z MyBears Product Guide v1.8.
 * Funkční logika původního nástroje zůstává zachována.
 */
/**
 * MyBears – Interaktivní porovnání produktů
 * Version: 2.0.0-cz
 * Product catalogue verified: 2026-08-01
 *
 * Mount point:
 *   <div id="mybears-product-comparison" data-mybears-product-comparison></div>
 *
 * Optional configuration before loading:
 * window.MBPC_CONFIG = {
 *   siteOrigin: null,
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

  const VERSION = '3.1.1-cz-gate4.1';
  const DATA_VERIFIED_AT = '2026-08-05';
  const ROOT_SELECTOR = '[data-mybears-product-comparison], #mybears-product-comparison';
  const STYLE_ID = 'mbpc-smart-gate4-styles-cz';
  const PRODUCTS = [{"id":"sleep-gummies","name":"Gumoví medvídci Kvalitní spánek","url":"/p/gumovi-medvidci-kvalitni-spanek","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"sleep":100,"calm":35},"priority":95,"vegan":true,"sugarFree":true,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"lesní ovoce","package":"60 medvídků","dose":"1–2 medvídci přibližně 60 minut před spaním","supply":"30–60 dní","summary":"Bezcukrové gummies pro večerní rutinu bez melatoninu.","keyIngredients":["griffonie 25:1 (zdroj 5-HTP)","meduňka 10:1","heřmánek 5:1","zinek","vitamín B6"],"warnings":["Nekombinovat bez konzultace s léky nebo doplňky ovlivňujícími serotonin.","Při užívání sedativ či léčbě se poraďte s lékařem nebo lékárníkem."],"facts":["bez melatoninu","večerní užívání"],"category":"Gummies","goalLabels":["spánek a večerní rutina","klid a psychická pohoda"],"formLabels":["gummies"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"2 medvídci","dailyAmounts":{"griffonia":40.0,"zinc":10.0,"lemon_balm":30.0,"chamomile":30.0,"b6":0.7},"compositionWarnings":["Při užívání antidepresiv, léků ovlivňujících serotonin nebo sedativ konzultujte kombinaci s lékařem nebo lékárníkem."],"detailTags":["Vegan","Halal","Bez cukru","Bez lepku"],"msgFree":false},{"id":"skin-30-gummies","name":"Gumoví medvídci Krásná a zdravá pleť 30+","url":"/p/gumovi-medvidci-krasna-a-zdrava-plet-30","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"mature_skin":100,"beauty":68,"daily":12},"priority":80,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"lesní ovoce","package":"60 medvídků","dose":"1–2 medvídci denně","supply":"30–60 dní","summary":"Antioxidační a vitaminová kombinace zaměřená na pleť.","keyIngredients":["extrakt z borové kůry 30:1","extrakt z hroznových jader 20:1","koenzym Q10","vitamín C","selen","vitamín B5"],"warnings":[],"facts":["zaměření na pleť 30+","antioxidační složky"],"category":"Gummies","goalLabels":["péče o pleť 30+","vlasy, pokožka a nehty","každodenní základ"],"formLabels":["gummies"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"2 medvídci","dailyAmounts":{"pine_bark":1500.0,"grape_seed":1300.0,"vitamin_c":80.0,"coq10":10.0,"b5":6.0,"selenium":55.0,"vitamin_d":10.0},"compositionWarnings":[],"detailTags":["Vegan","Bez lepku"],"msgFree":false},{"id":"hsn-gummies","name":"Gumoví medvídci Zdravé vlasy, kůže a nehty","url":"/p/gumovi-medvidci-zdrave-vlasy-kuze-a-nehty","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"beauty":100,"mature_skin":45,"daily":18},"priority":92,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"jahoda","package":"60 medvídků","dose":"1–2 medvídci denně","supply":"30–60 dní","summary":"Multivitaminové gummies se zinkem, selenem a biotinem.","keyIngredients":["biotin","zinek","selen","vitamíny C a E","vitamín A","vitamín D3","vitamín B6"],"warnings":[],"facts":["komplex pro vlasy, pokožku a nehty"],"category":"Gummies","goalLabels":["vlasy, pokožka a nehty","péče o pleť 30+","každodenní základ"],"formLabels":["gummies"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"2 medvídci","dailyAmounts":{"vitamin_c":80.0,"zinc":10.0,"selenium":55.0,"vitamin_e":12.0,"vitamin_d":5.0,"vitamin_a":800.0,"b6":1.4,"biotin":150.0},"compositionWarnings":[],"detailTags":["Vegan","Halal","Bez lepku"],"msgFree":false},{"id":"kids-omega-multi","name":"Gumoví medvídci Omega 3 & Multivitamin pro děti","url":"/p/gumovi-medvidci-omega-3-multivitamin-pro-deti","kind":"single","audiences":["child"],"forms":["gummies"],"goals":{"child_daily":100,"immunity":56,"daily":55},"priority":100,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"pomeranč","package":"30 medvídků","dose":"1–2 medvídci denně pro děti od 3 let","supply":"15–30 dní","summary":"Dětská kombinace omega-3 z lněného oleje a vitaminů od 3 let.","keyIngredients":["omega-3 z lněného oleje","vitamíny A, C, D3 a E","vitamíny B3, B5, B6 a B12"],"warnings":["Určeno pro děti od 3 let.","Obsahuje želatinu, proto není vhodný pro vegany ani vegetariány.","Rostlinné omega-3 není zdrojem EPA a DHA jako rybí olej."],"facts":["pro děti od 3 let","rostlinný zdroj omega-3"],"category":"Gummies","goalLabels":["vitamíny a omega-3 pro dítě","imunita","každodenní základ"],"formLabels":["gummies"],"audienceLabels":["děti od 3 let"],"components":[],"defaultDoseLabel":"1 medvídek","dailyAmounts":{"omega3_plant":100.0,"vitamin_c":60.0,"niacin":8.0,"vitamin_e":6.0,"b5":6.0,"b12":2.5,"b6":1.4,"vitamin_a":400.0,"vitamin_d":2.5},"compositionWarnings":["Pro dítě vždy respektujte dávkování podle věku a další doplňky konzultujte s pediatrem."],"detailTags":["Bez lepku"],"msgFree":false},{"id":"active-brain-gummies","name":"Gumoví medvídci Aktivní mozek","url":"/p/gumovi-medvidci-aktivni-mozek","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"focus":100,"energy":62,"daily":18},"priority":88,"vegan":true,"sugarFree":false,"glutenFree":false,"halal":false,"caffeine":true,"flavor":"krvavý pomeranč","package":"60 medvídků","dose":"1–2 medvídci denně, ideálně ráno","supply":"30–60 dní","summary":"Gummies s vitaminy skupiny B, železem, houbami a zeleným čajem.","keyIngredients":["Lion’s Mane 5:1","Cordyceps 1:1","ženšen 4:1","zelený čaj 10:1","vitamíny B1, B5, B6 a B12","železo"],"warnings":["Obsahuje extrakt ze zeleného čaje; při citlivosti na stimulační látky zvolte jiný produkt."],"facts":["doporučené ranní užívání","obsahuje zelený čaj"],"category":"Gummies","goalLabels":["soustředění a mentální výkon","energie a aktivní režim","každodenní základ"],"formLabels":["gummies"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"2 medvídci","dailyAmounts":{"b1":1.1,"b5":5.0,"b6":1.4,"b12":2.5,"iron":6.0,"lions_mane":250.0,"cordyceps":100.0,"ginseng":80.0,"green_tea":50.0},"compositionWarnings":["Obsahuje extrakt ze zeleného čaje a ženšen; při citlivosti na stimulanty nebo užívání léků zkontrolujte vhodnost kombinace."],"detailTags":["Vegan"],"msgFree":false},{"id":"preworkout-gummies","name":"Gumoví medvídci Nakopávač – Pre-workout","url":"/p/gumovi-medvidci-nakopavac-preworkout","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"sport":100,"energy":78},"priority":89,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":true,"flavor":"borůvka","package":"60 medvídků","dose":"1–3 medvídci 20–30 minut před fyzickou aktivitou","supply":"20–60 dávek","summary":"Předtréninkové gummies s citrulinem, taurinem, zeleným čajem a kofeinem.","keyIngredients":["L-citrulin","taurin","kofein ze zeleného čaje","vitamín B6","niacin"],"warnings":["Obsahuje kofein; není vhodné pro děti, těhotné a kojící ženy ani osoby citlivé na kofein.","Obsahuje želatinu, proto není veganský."],"facts":["3 gummies obsahují 15 mg kofeinu","užití před aktivitou"],"category":"Gummies","goalLabels":["sport a fyzická výkonnost","energie a aktivní režim"],"formLabels":["gummies"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"3 medvídci","dailyAmounts":{"l_citrulline":600.0,"taurine":300.0,"green_tea":60.0,"caffeine":15.0,"niacin":2.25,"b6":1.0499999999999998},"compositionWarnings":["Obsahuje kofein. Započítejte také kávu, energetické nápoje, čaj a další zdroje kofeinu."],"detailTags":["Bez lepku"],"msgFree":false},{"id":"acv-gummies","name":"Gumoví medvídci Jablečný ocet + chrom + vitamín C","url":"/p/gumovi-medvidci-na-hubnuti-traveni-detox","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"digestion":82,"daily":25,"energy":12},"priority":70,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"jablko","package":"60 medvídků","dose":"1 medvídek denně","supply":"60 dní","summary":"Gummies s jablečným octem, vitaminem C a chromem.","keyIngredients":["500 mg prášku z jablečného octa","vitamín C","chrom"],"warnings":["Průvodce nepřisuzuje produktu účinek na hubnutí; doporučení vychází pouze ze složení a preferované oblasti."],"facts":["1 medvídek denně"],"category":"Gummies","goalLabels":["trávení a mikroflóra","každodenní základ","energie a aktivní režim"],"formLabels":["gummies"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"1 medvídek","dailyAmounts":{"apple_cider_vinegar":500.0,"vitamin_c":20.0,"chromium":6.0},"compositionWarnings":["Při diabetu nebo užívání léků ovlivňujících glykemii konzultujte kombinaci s lékařem."],"detailTags":["Vegan","Halal","Bez lepku"],"msgFree":false},{"id":"relax-gummies","name":"Gumoví medvídci Pohodička – Relax","url":"/p/gumovi-medvidci-pohodicka-relax","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"calm":100,"sleep":30,"daily":10},"priority":91,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"černý rybíz a lesní ovoce","package":"60 medvídků","dose":"1–2 medvídci denně","supply":"30–60 dní","summary":"Kombinace meduňky, L-theaninu, heřmánku, vitaminu E a B6.","keyIngredients":["meduňka","L-theanin","heřmánek","vitamín E","vitamín B6"],"warnings":[],"facts":["bez kofeinu"],"category":"Gummies","goalLabels":["klid a psychická pohoda","spánek a večerní rutina","každodenní základ"],"formLabels":["gummies"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"2 medvídci","dailyAmounts":{"lemon_balm":45.0,"l_theanine":30.0,"vitamin_e":12.0,"chamomile":10.0,"b6":1.4},"compositionWarnings":["Při současném užívání sedativ nebo léků na spánek konzultujte kombinaci s odborníkem."],"detailTags":["Vegan","Halal","Bez lepku"],"msgFree":false},{"id":"mood-gummies","name":"Gumoví medvídci Dobrá náladička","url":"/p/gumovi-medvidci-dobra-naladicka","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"calm":88,"energy":28,"daily":15},"priority":84,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"pomeranč","package":"60 medvídků","dose":"1–2 medvídci denně","supply":"30–60 dní","summary":"Adaptogenní kombinace L-theaninu, ašvagandy, rozchodnice a vitaminů B.","keyIngredients":["L-theanin","ashwagandha 10:1","rozchodnice růžová 6:1","vitamíny skupiny B"],"warnings":["Při léčbě, těhotenství nebo kojení konzultujte užívání adaptogenů s lékařem."],"facts":["adaptogenní rostlinné extrakty"],"category":"Gummies","goalLabels":["klid a psychická pohoda","energie a aktivní režim","každodenní základ"],"formLabels":["gummies"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"2 medvídci","dailyAmounts":{"l_theanine":88.0,"ashwagandha":100.0,"rhodiola":50.0,"niacin":8.0,"b6":0.86,"b2":0.74,"b1":0.6,"b12":0.6},"compositionWarnings":["Ašvagandu a rozchodnici konzultujte při onemocnění štítné žlázy, autoimunitním onemocnění, jaterních potížích, těhotenství, kojení nebo při užívání léků."],"detailTags":["Vegan","Halal","Bez lepku"],"msgFree":false},{"id":"probiotic-gummies","name":"Gumoví medvídci Zdravá střevní mikroflóra","url":"/p/gumovi-medvidci-zdrava-strevni-mikroflora","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"digestion":100,"immunity":28,"daily":18},"priority":96,"vegan":false,"sugarFree":true,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"jahoda","package":"60 medvídků","dose":"1 medvídek denně","supply":"60 dní","summary":"Probiotické gummies s Bacillus coagulans a vitaminem C.","keyIngredients":["Bacillus coagulans MTCC 5856","1 miliarda CFU v denní dávce","vitamín C"],"warnings":["Obsahuje želatinu, proto není veganský."],"facts":["bez cukru","1 medvídek denně"],"category":"Gummies","goalLabels":["trávení a mikroflóra","imunita","každodenní základ"],"formLabels":["gummies"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"1 medvídek","dailyAmounts":{"bacillus_coagulans":1.0,"vitamin_c":40.0},"compositionWarnings":[],"detailTags":["Bez cukru","Bez lepku"],"msgFree":false},{"id":"immunity-gummies","name":"Gumoví medvídci Silná imunita","url":"/p/gumovi-medvidci-silna-imunita","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"immunity":100,"daily":28},"priority":94,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"malina","package":"60 medvídků","dose":"1–2 medvídci denně","supply":"30–60 dní","summary":"Vitamin C, zinek, selen a vitamin B6 v gummies.","keyIngredients":["vitamín C","zinek","selen","vitamín B6"],"warnings":[],"facts":["2 gummies obsahují 160 mg vitamínu C"],"category":"Gummies","goalLabels":["imunita","každodenní základ"],"formLabels":["gummies"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"2 medvídci","dailyAmounts":{"vitamin_c":160.0,"zinc":4.0,"selenium":22.0,"b6":0.6},"compositionWarnings":[],"detailTags":["Vegan","Halal","Bez lepku"],"msgFree":false},{"id":"multivitamin-gummies","name":"Gumoví medvídci Multivitamin","url":"/p/gumovi-medvidci-multivitamin","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"daily":100,"immunity":42,"energy":32,"beauty":20},"priority":86,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"jahoda","package":"60 medvídků","dose":"1–2 medvídci denně","supply":"30–60 dní","summary":"Široká kombinace vitaminů s jódem a biotinem.","keyIngredients":["vitamíny A, C, D3 a E","vitamíny B5, B6, B7, B9 a B12","jód","inositol","zinek ve složení"],"warnings":["Obsahuje želatinu, proto není veganský.","Při onemocnění štítné žlázy nebo užívání léků ovlivňujících její funkci konzultujte obsah jódu s lékařem nebo lékárníkem.","Při kombinaci s dalšími multivitamíny zkontrolujte celkový příjem vitamínů A a D."],"facts":["9 vitamínů a jód","1–2 medvídci denně"],"category":"Gummies","goalLabels":["každodenní základ","imunita","energie a aktivní režim","vlasy, pokožka a nehty"],"formLabels":["gummies"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"2 medvídci","dailyAmounts":{"vitamin_c":80.0,"vitamin_e":13.4,"b12":4.0,"b5":3.0,"b6":1.0,"vitamin_a":600.0,"folate":240.0,"biotin":60.0,"iodine":40.0,"inositol":20.0,"vitamin_d":10.0},"compositionWarnings":[],"detailTags":["Bez lepku"],"msgFree":false},{"id":"biotin-gummies","name":"Gumoví medvídci Biotin 5 mg","url":"/p/gumovi-medvidci-biotin","kind":"single","audiences":["adult"],"forms":["gummies"],"goals":{"beauty":100,"mature_skin":38},"priority":89,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"vodní meloun","package":"60 medvídků","dose":"1 medvídek denně","supply":"60 dní","summary":"Vysokodávkový biotin ve formě gummies.","keyIngredients":["biotin 5 mg (5 000 µg)"],"warnings":["Vysoké dávky biotinu mohou zkreslit některá laboratorní vyšetření; před odběrem informujte zdravotníky."],"facts":["1 medvídek denně","5 000 µg biotinu"],"category":"Gummies","goalLabels":["vlasy, pokožka a nehty","péče o pleť 30+"],"formLabels":["gummies"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"1 medvídek","dailyAmounts":{"biotin":5000.0},"compositionWarnings":["Vysoké dávky biotinu mohou zkreslit některé laboratorní testy. Informujte lékaře a laboratoř před odběrem."],"detailTags":["Vegan","Halal","Bez lepku"],"msgFree":false},{"id":"magnesium-bisglycinate","name":"Hořčík bisglycinát + vitamín B6 P5P","url":"/p/horcik-chelat-bisglycinat-vitamin-b6-p5p-doplnek-stravy","kind":"single","audiences":["adult"],"forms":["capsules"],"goals":{"calm":70,"sleep":58,"daily":48,"sport":38,"energy":30},"priority":99,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"bez příchuti","package":"90 kapslí","dose":"2–3 kapsle denně","supply":"30–45 dní","summary":"Hořčík v bisglycinátové formě s aktivní formou vitaminu B6.","keyIngredients":["100 mg hořčíku v 1 kapsli","1,4 mg vitamínu B6 P5P v 1 kapsli"],"warnings":["Doplňky s hořčíkem mohou ovlivnit vstřebávání některých léků; dodržujte doporučený odstup podle lékaře nebo lékárníka."],"facts":["bisglycinát hořečnatý","aktivní B6 P5P"],"category":"Kapsle a softgely","goalLabels":["klid a psychická pohoda","spánek a večerní rutina","každodenní základ","sport a fyzická výkonnost","energie a aktivní režim"],"formLabels":["kapsle"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"2 kapsle","dailyAmounts":{"magnesium":200.0,"b6":2.8,"acacia_fiber":190.0},"compositionWarnings":[],"detailTags":["Vegan","Bez lepku","Bez přidaných glutamátů"],"msgFree":true},{"id":"iron-c-b12-b9","name":"Vitamín C + železo + B12 + B9","url":"/p/vitamin-c-zelezo-b12-b9-kyselina-listova-doplnek-stravy","kind":"single","audiences":["adult"],"forms":["capsules"],"goals":{"energy":82,"daily":48,"immunity":32},"priority":72,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"bez příchuti","package":"60 kapslí","dose":"1 kapsle denně","supply":"60 dní","summary":"Koncentrovaná kapsle s železem, vitaminem C, B12 a folátem.","keyIngredients":["vitamín C z aceroly 100 mg","železo AB Fortis® 20 mg","vitamín B12 50 µg (methylkobalamin)","folát 200 µg (L-methylfolát vápenatý)"],"warnings":["Železo není vhodné užívat preventivně bez znalosti potřeby; při léčbě nebo zdravotních potížích se poraďte s lékařem."],"facts":["1 kapsle denně","železo AB Fortis®"],"category":"Kapsle a softgely","goalLabels":["energie a aktivní režim","každodenní základ","imunita"],"formLabels":["kapsle"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"1 kapsle","dailyAmounts":{"vitamin_c":100.0,"iron":20.0,"b12":50.0,"folate":200.0,"acacia_fiber":130.0},"compositionWarnings":["Železo neužívejte dlouhodobě bez znalosti potřeby nebo laboratorních hodnot. Při léčbě a v těhotenství konzultujte dávku s lékařem."],"detailTags":["Vegan","Bez lepku","Bez přidaných glutamátů"],"msgFree":true},{"id":"zinc-bisglycinate","name":"Zinek chelát 25 mg","url":"/p/zinek-chelat-15-mg-bisglycinat-doplnek-stravy","kind":"single","audiences":["adult"],"forms":["capsules"],"goals":{"immunity":82,"beauty":55,"daily":40},"priority":90,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"bez příchuti","package":"60 kapslí","dose":"1 kapsle denně","supply":"60 dní","summary":"Jedna kapsle obsahuje 25 mg zinku v chelátové formě.","keyIngredients":["zinek bisglycinát 25 mg"],"warnings":["Dlouhodobé užívání vysoké dávky zinku konzultujte s odborníkem, zejména kvůli rovnováze mědi."],"facts":["1 kapsle denně","chelátová forma"],"category":"Kapsle a softgely","goalLabels":["imunita","vlasy, pokožka a nehty","každodenní základ"],"formLabels":["kapsle"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"1 kapsle","dailyAmounts":{"zinc":25.0,"acacia_fiber":240.0},"compositionWarnings":["Při kombinování s dalšími zdroji zinku nebo při dlouhodobém užívání zkontrolujte celkový příjem s odborníkem."],"detailTags":["Vegan","Bez lepku","Bez přidaných glutamátů"],"msgFree":true},{"id":"vitamin-d3-k2","name":"Vitamín D3 + K2 MK-7","url":"/p/vitamin-d3-2000-iu-doplnek-stravy","kind":"single","audiences":["adult"],"forms":["capsules"],"goals":{"daily":78,"immunity":75,"joints":18},"priority":91,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"bez příchuti","package":"60 kapslí","dose":"1 kapsle denně","supply":"60 dní","summary":"Vitamín D3 2000 IU a K2 MK-7 v jedné kapsli.","keyIngredients":["vitamín D3 50 µg / 2 000 IU","vitamín K2 MK-7"],"warnings":["Vitamín K může ovlivnit léčbu warfarinem a dalšími antikoagulancii; užívání konzultujte s lékařem."],"facts":["D3 + K2 MK-7","veganská kapsle"],"category":"Kapsle a softgely","goalLabels":["každodenní základ","imunita","klouby a pohybový aparát"],"formLabels":["kapsle"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"1 kapsle","dailyAmounts":{"vitamin_d":50.0,"vitamin_k2":75.0,"acacia_fiber":260.0},"compositionWarnings":["Vitamín K může interagovat s warfarinem a dalšími antagonisty vitaminu K. Změnu příjmu konzultujte s ošetřujícím lékařem."],"detailTags":["Vegan","Bez lepku","Bez přidaných glutamátů"],"msgFree":true},{"id":"green-mix","name":"Zelený mix 450 mg","url":"/p/zeleny-mix-450-mg-bio","kind":"single","audiences":["adult"],"forms":["capsules"],"goals":{"daily":65,"energy":45,"digestion":28},"priority":75,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"bez příchuti","package":"90 kapslí","dose":"2–3 kapsle denně","supply":"20–30 dní","summary":"Směs spiruliny, chlorelly, zeleného ječmene a moringy.","keyIngredients":["spirulina 25 %","chlorella 25 %","zelený ječmen 25 %","moringa 25 %","450 mg směsi v kapsli"],"warnings":[],"facts":["směs čtyř zelených složek","4 zelené složky"],"category":"Kapsle a softgely","goalLabels":["každodenní základ","energie a aktivní režim","trávení a mikroflóra"],"formLabels":["kapsle"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"2 kapsle","dailyAmounts":{"spirulina":225.0,"chlorella":225.0,"green_barley":225.0,"moringa":225.0,"acacia_fiber":300.0},"compositionWarnings":[],"detailTags":["Vegan","Bez lepku","Bez přidaných glutamátů"],"msgFree":true},{"id":"omega3-softgels","name":"Omega 3 – EPA + DHA","url":"/p/omega-3-mastne-kyseliny-300-mg-epa-220-mg-dha-doplnek-stravy","kind":"single","audiences":["adult"],"forms":["softgels"],"goals":{"daily":84,"focus":55,"immunity":20},"priority":93,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"bez příchuti","package":"60 softgelů","dose":"1–2 kapsle denně s jídlem","supply":"30–60 dní","summary":"Rybí olej se standardizovaným obsahem EPA a DHA.","keyIngredients":["omega-3 celkem 550 mg","EPA 330 mg","DHA 220 mg"],"warnings":["Při užívání léků na srážlivost krve nebo před zákrokem konzultujte omega-3 s lékařem."],"facts":["rybí olej","EPA + DHA"],"category":"Kapsle a softgely","goalLabels":["každodenní základ","soustředění a mentální výkon","imunita"],"formLabels":["softgely"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"2 softgely","dailyAmounts":{"fish_oil":2000.0,"omega3":1100.0,"epa":660.0,"dha":440.0},"compositionWarnings":["Při léčbě ovlivňující srážlivost krve, před operací nebo při poruše srážlivosti konzultujte omega-3 s lékařem."],"detailTags":["Bez lepku"],"msgFree":false},{"id":"magnesium-malate-potassium","name":"Hořčík malát + draslík","url":"/p/horcik-malat-draslik","kind":"single","audiences":["adult"],"forms":["capsules"],"goals":{"energy":94,"sport":76,"daily":44},"priority":97,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"bez příchuti","package":"90 kapslí","dose":"2 kapsle denně","supply":"45 dní","summary":"Kombinace hořčíku v malátové formě a draslíku.","keyIngredients":["hořčík 170 mg v denní dávce","draslík 200 mg v denní dávce"],"warnings":["Při onemocnění ledvin nebo užívání léků ovlivňujících draslík konzultujte užívání s lékařem."],"facts":["2 kapsle denně","45 denních dávek"],"category":"Kapsle a softgely","goalLabels":["energie a aktivní režim","sport a fyzická výkonnost","každodenní základ"],"formLabels":["kapsle"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"2 kapsle","dailyAmounts":{"magnesium":170.0,"potassium":200.0},"compositionWarnings":["Při onemocnění ledvin nebo při užívání léků zvyšujících draslík konzultujte kombinaci s lékařem."],"detailTags":["Vegan","Bez lepku","Bez přidaných glutamátů"],"msgFree":true},{"id":"joint-collagen","name":"Kolagen na klouby","url":"/p/kolagen-na-klouby","kind":"single","audiences":["adult"],"forms":["powder"],"goals":{"joints":100,"sport":45,"daily":12},"priority":100,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"broskev","package":"30 dávek","dose":"14,10 g (1 vrchovatá odměrka) denně","supply":"30 dní","summary":"Komplexní kloubní výživa s kolagenem, glukosaminem, MSM, chondroitinem, D3 a K2.","keyIngredients":["hovězí kolagenní peptidy 8 000 mg","glukosamin 1 500 mg","MSM 1 500 mg","chondroitin 1 000 mg","kyselina hyaluronová 100 mg","boswellia 300 mg","vitamíny C, D3 a K2","kurkuma a BioPerine®"],"warnings":["Při užívání antikoagulancií, alergii na korýše, těhotenství, kojení nebo před zákrokem konzultujte složení s lékařem."],"facts":["30 dávek","hovězí kolagen"],"category":"Kolageny","goalLabels":["klouby a pohybový aparát","sport a fyzická výkonnost","každodenní základ"],"formLabels":["prášek"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"1 denní dávka","dailyAmounts":{"bovine_collagen":8000.0,"glucosamine":1500.0,"msm":1500.0,"chondroitin":1000.0,"acerola_extract":589.0,"vitamin_c":100.0,"boswellia":300.0,"boswellic_acids":210.0,"hyaluronic_acid":100.0,"turmeric":50.0,"vitamin_k2":75.0,"vitamin_d":50.0,"manganese":1.0,"copper":500.0,"bioperine":1.06,"piperine":1.0},"compositionWarnings":["Obsahuje vitamin K2, glukosamin, chondroitin, kurkumu a piperin. Při užívání léků, zejména na srážlivost krve, konzultujte kombinaci s lékařem."],"detailTags":["Bez lepku","Bez přidaných glutamátů"],"msgFree":true},{"id":"beauty-collagen","name":"Beauty kolagen","url":"/p/beauty-kolagen","kind":"single","audiences":["adult"],"forms":["powder"],"goals":{"beauty":100,"mature_skin":82,"daily":20},"priority":99,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":false,"caffeine":false,"flavor":"mango","package":"30 dávek","dose":"8,84 g (3/4 odměrky) denně","supply":"30 dní","summary":"Rybí kolagen s MSM, vitaminem C, keratinem, kyselinou hyaluronovou a beauty mikronutrienty.","keyIngredients":["rybí kolagenní peptidy 5 000 mg","vitamín C z aceroly","keratin","MSM","kyselina hyaluronová","koenzym Q10","zinek, selen a biotin","lyofilizované mango"],"warnings":["Nevhodné při alergii na ryby."],"facts":["30 dávek","rybí kolagen"],"category":"Kolageny","goalLabels":["vlasy, pokožka a nehty","péče o pleť 30+","každodenní základ"],"formLabels":["prášek"],"audienceLabels":["dospělí"],"components":[],"defaultDoseLabel":"1 denní dávka","dailyAmounts":{"fish_collagen":5000.0,"msm":1000.0,"acerola_extract":589.0,"vitamin_c":100.0,"keratin":500.0,"hyaluronic_acid":200.0,"coq10":50.0,"zinc":10.0,"vitamin_e":12.0,"selenium":30.0,"biotin":150.0},"compositionWarnings":["Obsahuje rybí kolagen. Při alergii na ryby výrobek neužívejte."],"detailTags":["Bez lepku","Bez přidaných glutamátů"],"msgFree":true},{"id":"bundle-hsn-gummies","name":"Výhodný balíček Zdravé vlasy, nehty a pokožka – gummies","url":"/p/vyhodny-balicek-zdrave-vlasy-nehty-a-pokozka-gumovi-medvidci","kind":"bundle","audiences":["adult"],"forms":["gummies"],"goals":{"beauty":100,"mature_skin":48},"priority":94,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":true,"caffeine":false,"flavor":"kombinace produktů","package":"2 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Dvojice beauty gummies pro komplexní péči o vlasy, pokožku a nehty.","keyIngredients":["Gummies Zdravé vlasy, kůže a nehty","Gummies Biotin 5 mg"],"warnings":["Vysoké dávky biotinu mohou ovlivnit laboratorní testy."],"facts":["zvýhodněný balíček","2 produkty"],"category":"Balíčky","goalLabels":["vlasy, pokožka a nehty","péče o pleť 30+"],"formLabels":["gummies"],"audienceLabels":["dospělí"],"components":["hsn-gummies","biotin-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-digestion","name":"Výhodný balíček Trávení & střevní mikroflóra","url":"/p/vyhodny-balicek-traveni-strevni-mikroflora-gumovi-medvidci","kind":"bundle","audiences":["adult"],"forms":["gummies"],"goals":{"digestion":100,"daily":22},"priority":90,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinace produktů","package":"2 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Kombinace gummies s jablečným octem a probiotickými kulturami.","keyIngredients":["Gummies Jablečný ocet + chrom + vitamín C","Probiotické gummies Zdravá střevní mikroflóra"],"warnings":["Probiotické gummies obsahují želatinu; celý balíček proto není veganský."],"facts":["zvýhodněný balíček","2 produkty"],"category":"Balíčky","goalLabels":["trávení a mikroflóra","každodenní základ"],"formLabels":["gummies"],"audienceLabels":["dospělí"],"components":["acv-gummies","probiotic-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-sleep","name":"Výhodný balíček Kvalitní spánek","url":"/p/vyhodny-balicek-kvalitni-spanek-veganske-kapsle-gumovi-medvidci","kind":"bundle","audiences":["adult"],"forms":["capsules","gummies"],"goals":{"sleep":100,"calm":72,"daily":25},"priority":100,"vegan":true,"sugarFree":true,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinace produktů","package":"2 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Večerní kombinace hořčíku a bezcukrových gummies bez melatoninu.","keyIngredients":["Hořčík bisglycinát + B6 P5P","Bezcukrové gummies Kvalitní spánek"],"warnings":["Při užívání léků ovlivňujících serotonin nebo sedativ konzultujte gummies s odborníkem."],"facts":["zvýhodněný balíček","2 produkty"],"category":"Balíčky","goalLabels":["spánek a večerní rutina","klid a psychická pohoda","každodenní základ"],"formLabels":["kapsle","gummies"],"audienceLabels":["dospělí"],"components":["magnesium-bisglycinate","sleep-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-zinc-biotin","name":"Výhodný balíček Zinek + Biotin gummies","url":"/p/vyhodny-balicek-zdrave-vlasy-nehty-a-pokozka-veganske-kapsle-gumovi-medvidci","kind":"bundle","audiences":["adult"],"forms":["capsules","gummies"],"goals":{"beauty":100,"immunity":45},"priority":93,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinace produktů","package":"2 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Kombinace zinku a vysokodávkového biotinu pro beauty rutinu.","keyIngredients":["Zinek chelát 25 mg","Gummies Biotin 5 mg"],"warnings":["Vysoké dávky biotinu mohou ovlivnit laboratorní testy.","Dlouhodobé užívání 25 mg zinku konzultujte s odborníkem."],"facts":["zvýhodněný balíček","2 produkty"],"category":"Balíčky","goalLabels":["vlasy, pokožka a nehty","imunita"],"formLabels":["kapsle","gummies"],"audienceLabels":["dospělí"],"components":["zinc-bisglycinate","biotin-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-good-mood","name":"Výhodný balíček Dobrá náladička","url":"/p/vyhodny-balicek-dobra-naladicka-veganske-kapsle-gumovi-medvidci","kind":"bundle","audiences":["adult"],"forms":["capsules","gummies"],"goals":{"calm":100,"sleep":42,"daily":25},"priority":91,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinace produktů","package":"2 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Kombinace hořčíku, adaptogenů a L-theaninu pro klidnější rutinu.","keyIngredients":["Hořčík bisglycinát + B6 P5P","Gummies Dobrá náladička"],"warnings":["Při léčbě, těhotenství nebo kojení konzultujte adaptogeny s lékařem."],"facts":["zvýhodněný balíček","2 produkty"],"category":"Balíčky","goalLabels":["klid a psychická pohoda","spánek a večerní rutina","každodenní základ"],"formLabels":["kapsle","gummies"],"audienceLabels":["dospělí"],"components":["magnesium-bisglycinate","mood-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-mental-2","name":"Výhodný balíček Mentální výkon 2.0","url":"/p/vyhodny-balicek-uspesne-uceni-mentalni-vykon-pri-narocnem-povolani-2-0-gumovi-medvidci","kind":"bundle","audiences":["adult"],"forms":["capsules","gummies"],"goals":{"focus":100,"sleep":72,"energy":68,"calm":45},"priority":96,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":true,"flavor":"kombinace produktů","package":"3 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Tříproduktová denní a večerní rutina pro soustředění a regeneraci.","keyIngredients":["Gummies Aktivní mozek","Bezcukrové gummies Kvalitní spánek","Hořčík bisglycinát + B6 P5P"],"warnings":["Obsahuje zelený čaj.","Při léčbě ovlivňující serotonin konzultujte večerní gummies s odborníkem."],"facts":["zvýhodněný balíček","3 produkty"],"category":"Balíčky","goalLabels":["soustředění a mentální výkon","spánek a večerní rutina","energie a aktivní režim","klid a psychická pohoda"],"formLabels":["kapsle","gummies"],"audienceLabels":["dospělí"],"components":["active-brain-gummies","sleep-gummies","magnesium-bisglycinate"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-beauty-iron","name":"Výhodný balíček Krása – železo + biotin","url":"/p/vyhodny-balicek-krasa-veganske-kapsle-a-gumovi-medvidci","kind":"bundle","audiences":["adult"],"forms":["capsules","gummies"],"goals":{"beauty":94,"energy":70,"daily":35},"priority":82,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinace produktů","package":"2 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Beauty balíček spojující biotin s komplexem obsahujícím železo.","keyIngredients":["Vitamín C + Železo + B12 + B9","Gummies Biotin 5 mg"],"warnings":["Železo užívejte pouze při odůvodněné potřebě.","Biotin může ovlivnit laboratorní testy."],"facts":["zvýhodněný balíček","2 produkty"],"category":"Balíčky","goalLabels":["vlasy, pokožka a nehty","energie a aktivní režim","každodenní základ"],"formLabels":["kapsle","gummies"],"audienceLabels":["dospělí"],"components":["iron-c-b12-b9","biotin-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-detox-energy","name":"Výhodný balíček Zelený restart & energie","url":"/p/vyhodny-balicek-detox-energie-veganske-kapsle","kind":"bundle","audiences":["adult"],"forms":["capsules"],"goals":{"energy":85,"daily":72,"digestion":30},"priority":88,"vegan":true,"sugarFree":true,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinace produktů","package":"2 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Veganská kapslová kombinace hořčíku a zeleného mixu.","keyIngredients":["Hořčík bisglycinát + B6 P5P","Zelený Mix"],"warnings":[],"facts":["zvýhodněný balíček","2 produkty"],"category":"Balíčky","goalLabels":["energie a aktivní režim","každodenní základ","trávení a mikroflóra"],"formLabels":["kapsle"],"audienceLabels":["dospělí"],"components":["magnesium-bisglycinate","green-mix"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":true},{"id":"bundle-harmony","name":"Výhodný balíček Harmonie","url":"/p/vyhodny-balicek-harmonie-veganske-kapsle","kind":"bundle","audiences":["adult"],"forms":["capsules"],"goals":{"daily":82,"immunity":67,"calm":42},"priority":76,"vegan":true,"sugarFree":true,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinace produktů","package":"2 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Kombinace hořčíku a vitamínů D3 + K2 pro každodenní rutinu.","keyIngredients":["Hořčík bisglycinát + B6 P5P","Vitamín D3 + K2 MK-7"],"warnings":["Vitamín K může ovlivnit léčbu warfarinem."],"facts":["zvýhodněný balíček","2 produkty"],"category":"Balíčky","goalLabels":["každodenní základ","imunita","klid a psychická pohoda"],"formLabels":["kapsle"],"audienceLabels":["dospělí"],"components":["magnesium-bisglycinate","vitamin-d3-k2"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":true},{"id":"bundle-energy","name":"Výhodný balíček Energie","url":"/p/vyhodny-balicek-energii-veganske-kapsle","kind":"bundle","audiences":["adult"],"forms":["capsules"],"goals":{"energy":88,"daily":65,"immunity":45},"priority":91,"vegan":true,"sugarFree":true,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinace produktů","package":"2 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Veganská kapslová kombinace hořčíku a zinku.","keyIngredients":["Hořčík bisglycinát + B6 P5P","Zinek chelát 25 mg"],"warnings":["Dlouhodobé užívání 25 mg zinku konzultujte s odborníkem."],"facts":["zvýhodněný balíček","2 produkty"],"category":"Balíčky","goalLabels":["energie a aktivní režim","každodenní základ","imunita"],"formLabels":["kapsle"],"audienceLabels":["dospělí"],"components":["magnesium-bisglycinate","zinc-bisglycinate"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":true},{"id":"bundle-performance","name":"Výhodný balíček Fyzická výkonnost","url":"/p/vyhodny-balicek-fyzicka-vykonnost-veganske-kapsle-gumovi-medvidci","kind":"bundle","audiences":["adult"],"forms":["capsules","gummies"],"goals":{"sport":100,"energy":92},"priority":93,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":true,"flavor":"kombinace produktů","package":"2 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Kombinace hořčíku a pre-workout gummies pro sportovní rutinu.","keyIngredients":["Hořčík bisglycinát + B6 P5P","Gummies Nakopávač – pre-workout"],"warnings":["Obsahuje kofein.","Pre-workout gummies obsahují želatinu, proto celý balíček není veganský."],"facts":["zvýhodněný balíček","2 produkty"],"category":"Balíčky","goalLabels":["sport a fyzická výkonnost","energie a aktivní režim"],"formLabels":["kapsle","gummies"],"audienceLabels":["dospělí"],"components":["magnesium-bisglycinate","preworkout-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-mental","name":"Výhodný balíček Úspěšné učení & mentální výkon","url":"/p/vyhodny-balicek-uspesne-uceni-mentalni-vykon-pri-narocnem-povolani-gumovi-medvidci","kind":"bundle","audiences":["adult"],"forms":["capsules","gummies"],"goals":{"focus":100,"calm":74,"energy":70},"priority":92,"vegan":true,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":true,"flavor":"kombinace produktů","package":"3 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Denní kombinace pro soustředění doplněná relaxační rutinou.","keyIngredients":["Gummies Aktivní mozek","Gummies Pohodička & Relax","Hořčík bisglycinát + B6 P5P"],"warnings":["Obsahuje zelený čaj."],"facts":["zvýhodněný balíček","3 produkty"],"category":"Balíčky","goalLabels":["soustředění a mentální výkon","klid a psychická pohoda","energie a aktivní režim"],"formLabels":["kapsle","gummies"],"audienceLabels":["dospělí"],"components":["active-brain-gummies","relax-gummies","magnesium-bisglycinate"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-family-immunity","name":"Výhodný balíček Silná imunita pro celou rodinu","url":"/p/vyhodny-balicek-silna-imunita-pro-celou-rodinu","kind":"bundle","audiences":["family","adult","child"],"forms":["gummies"],"goals":{"immunity":100,"child_daily":68,"daily":40},"priority":96,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinace produktů","package":"2 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Rodinný balíček s oddělenými gummies pro dospělé a děti od 3 let.","keyIngredients":["Gummies Silná imunita pro dospělé","Gummies Omega 3 & Multivitamín pro děti"],"warnings":["Dětský produkt je určen od 3 let.","Veganský status celého balíčku není jednoznačně potvrzen."],"facts":["zvýhodněný balíček","2 produkty"],"category":"Balíčky","goalLabels":["imunita","vitamíny a omega-3 pro dítě","každodenní základ"],"formLabels":["gummies"],"audienceLabels":["rodina","dospělí","děti od 3 let"],"components":["immunity-gummies","kids-omega-multi"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-sport","name":"Výhodný balíček Sport","url":"/p/vyhodny-balicek-sport-veganske-kapsle-gumovi-medvidci","kind":"bundle","audiences":["adult"],"forms":["capsules","softgels","gummies"],"goals":{"sport":100,"energy":86,"daily":42,"immunity":30},"priority":98,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":true,"flavor":"kombinace produktů","package":"4 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Čtyřproduktový sportovní balíček s hořčíkem, zinkem, omega-3 a pre-workout gummies.","keyIngredients":["Hořčík bisglycinát + B6 P5P","Zinek chelát 25 mg","Omega 3 EPA + DHA","Gummies Nakopávač – pre-workout"],"warnings":["Obsahuje kofein a rybí olej; balíček není veganský.","Při antikoagulační léčbě konzultujte omega-3 s lékařem."],"facts":["zvýhodněný balíček","4 produkty"],"category":"Balíčky","goalLabels":["sport a fyzická výkonnost","energie a aktivní režim","každodenní základ","imunita"],"formLabels":["kapsle","softgely","gummies"],"audienceLabels":["dospělí"],"components":["magnesium-bisglycinate","zinc-bisglycinate","omega3-softgels","preworkout-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-immunity-capsules","name":"Výhodný balíček Imunita – kapsle","url":"/p/vyhodny-balicek-imunita-veganske-kapsle","kind":"bundle","audiences":["adult"],"forms":["capsules","softgels"],"goals":{"immunity":100,"daily":72},"priority":96,"vegan":false,"sugarFree":true,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinace produktů","package":"4 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Komplexní kapslový balíček pro každodenní rutinu a imunitní oblast.","keyIngredients":["Vitamín D3 + K2 MK-7","Zinek chelát 25 mg","Hořčík bisglycinát + B6 P5P","Omega 3 EPA + DHA"],"warnings":["Obsahuje rybí olej, proto není veganský.","Vitamín K a omega-3 konzultujte při léčbě ovlivňující srážlivost krve."],"facts":["zvýhodněný balíček","4 produkty"],"category":"Balíčky","goalLabels":["imunita","každodenní základ"],"formLabels":["kapsle","softgely"],"audienceLabels":["dospělí"],"components":["vitamin-d3-k2","zinc-bisglycinate","magnesium-bisglycinate","omega3-softgels"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-vitality","name":"Výhodný balíček Vitalita","url":"/p/vyhodny-balicek-vitalita-veganske-kapsle","kind":"bundle","audiences":["adult"],"forms":["capsules","softgels"],"goals":{"daily":100,"energy":55,"immunity":62,"focus":35},"priority":92,"vegan":false,"sugarFree":true,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinace produktů","package":"3 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Každodenní kombinace hořčíku, vitamínů D3/K2 a omega-3.","keyIngredients":["Hořčík bisglycinát + B6 P5P","Vitamín D3 + K2 MK-7","Omega 3 EPA + DHA"],"warnings":["Obsahuje rybí olej, proto není veganský.","Při antikoagulační léčbě konzultujte složení s lékařem."],"facts":["zvýhodněný balíček","3 produkty"],"category":"Balíčky","goalLabels":["každodenní základ","imunita","energie a aktivní režim","soustředění a mentální výkon"],"formLabels":["kapsle","softgely"],"audienceLabels":["dospělí"],"components":["magnesium-bisglycinate","vitamin-d3-k2","omega3-softgels"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false},{"id":"bundle-immunity-mixed","name":"Výhodný balíček Imunita – kapsle + gummies","url":"/p/vyhodny-balicek-imunita-veganske-kapsle-gumovi-medvidci","kind":"bundle","audiences":["adult"],"forms":["capsules","softgels","gummies"],"goals":{"immunity":100,"daily":78},"priority":99,"vegan":false,"sugarFree":false,"glutenFree":true,"halal":null,"caffeine":false,"flavor":"kombinace produktů","package":"4 produkty v balíčku","dose":"dle dávkování jednotlivých produktů","supply":"dle jednotlivých balení","summary":"Rozšířený imunitní balíček kombinující kapsle, softgely a gummies.","keyIngredients":["Hořčík bisglycinát + B6 P5P","Vitamín D3 + K2 MK-7","Omega 3 EPA + DHA","Gummies Silná imunita"],"warnings":["Obsahuje rybí olej, proto není veganský.","Vitamín K a omega-3 konzultujte při léčbě ovlivňující srážlivost krve."],"facts":["zvýhodněný balíček","4 produkty"],"category":"Balíčky","goalLabels":["imunita","každodenní základ"],"formLabels":["kapsle","softgely","gummies"],"audienceLabels":["dospělí"],"components":["magnesium-bisglycinate","vitamin-d3-k2","omega3-softgels","immunity-gummies"],"defaultDoseLabel":null,"dailyAmounts":{},"compositionWarnings":[],"detailTags":[],"msgFree":false}];
  const SUBSTANCES = {"vitamin_a":{"label":"Vitamín A","group":"Vitamíny","unit":"µg","nrv":800,"limit":3000,"limitType":"UL","order":10,"note":"Kontrolní hranice se vztahuje na předem vytvořený vitamín A; produkty MyBears zde používají retinyl-palmitát."},"vitamin_d":{"label":"Vitamín D","group":"Vitamíny","unit":"µg","nrv":5,"limit":100,"limitType":"UL","order":20},"vitamin_e":{"label":"Vitamín E","group":"Vitamíny","unit":"mg","nrv":12,"order":30},"vitamin_k2":{"label":"Vitamín K2 (MK-7)","group":"Vitamíny","unit":"µg","nrv":75,"order":40,"special":"vitamin_k"},"vitamin_c":{"label":"Vitamín C","group":"Vitamíny","unit":"mg","nrv":80,"order":50},"b1":{"label":"Vitamín B1 (thiamin)","group":"Vitamíny","unit":"mg","nrv":1.1,"order":60},"b2":{"label":"Vitamín B2 (riboflavin)","group":"Vitamíny","unit":"mg","nrv":1.4,"order":70},"niacin":{"label":"Niacin (vitamín B3)","group":"Vitamíny","unit":"mg","nrv":16,"order":80,"note":"Horní hranice se liší podle použité formy niacinu, proto ji nástroj nevyhodnocuje."},"b5":{"label":"Kyselina pantothenová (B5)","group":"Vitamíny","unit":"mg","nrv":6,"order":90},"b6":{"label":"Vitamín B6","group":"Vitamíny","unit":"mg","nrv":1.4,"limit":12.5,"limitType":"UL","order":100},"b12":{"label":"Vitamín B12","group":"Vitamíny","unit":"µg","nrv":2.5,"order":110},"folate":{"label":"Folát / kyselina listová","group":"Vitamíny","unit":"µg","nrv":200,"limit":1000,"limitType":"UL","order":120},"biotin":{"label":"Biotin","group":"Vitamíny","unit":"µg","nrv":50,"order":130,"special":"biotin"},"iodine":{"label":"Jód","group":"Minerální látky","unit":"µg","nrv":150,"order":210},"potassium":{"label":"Draslík","group":"Minerální látky","unit":"mg","nrv":2000,"order":220,"special":"potassium"},"magnesium":{"label":"Hořčík","group":"Minerální látky","unit":"mg","nrv":375,"order":230},"iron":{"label":"Železo","group":"Minerální látky","unit":"mg","nrv":14,"limit":40,"limitType":"Bezpečná úroveň","order":240,"special":"iron"},"zinc":{"label":"Zinek","group":"Minerální látky","unit":"mg","nrv":10,"order":250,"special":"zinc"},"copper":{"label":"Měď","group":"Minerální látky","unit":"µg","nrv":1000,"order":260},"manganese":{"label":"Mangan","group":"Minerální látky","unit":"mg","nrv":2,"limit":8,"limitType":"Bezpečná úroveň","order":270},"selenium":{"label":"Selen","group":"Minerální látky","unit":"µg","nrv":55,"limit":255,"limitType":"UL","order":280},"chromium":{"label":"Chrom","group":"Minerální látky","unit":"µg","nrv":40,"order":290},"omega3_plant":{"label":"Omega-3 z lněného oleje","group":"Omega-3 a tuky","unit":"mg","order":310},"fish_oil":{"label":"Rybí olej","group":"Omega-3 a tuky","unit":"mg","order":320,"special":"omega3"},"omega3":{"label":"Omega-3 celkem","group":"Omega-3 a tuky","unit":"mg","order":330,"special":"omega3"},"epa":{"label":"EPA","group":"Omega-3 a tuky","unit":"mg","order":340,"special":"omega3"},"dha":{"label":"DHA","group":"Omega-3 a tuky","unit":"mg","order":350,"special":"omega3"},"griffonia":{"label":"Extrakt z griffonie 25:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":410,"special":"serotonin"},"lemon_balm":{"label":"Extrakt z meduňky","group":"Rostlinné extrakty a další látky","unit":"mg","order":420,"special":"sedative"},"chamomile":{"label":"Extrakt z heřmánku","group":"Rostlinné extrakty a další látky","unit":"mg","order":430,"special":"sedative"},"pine_bark":{"label":"Extrakt z borové kůry 30:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":440},"grape_seed":{"label":"Extrakt z hroznových jader 20:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":450},"coq10":{"label":"Koenzym Q10","group":"Rostlinné extrakty a další látky","unit":"mg","order":460},"lions_mane":{"label":"Hericium / Lion's Mane 5:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":470},"cordyceps":{"label":"Cordyceps 1:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":480},"ginseng":{"label":"Ženšen 4:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":490,"special":"stimulant"},"green_tea":{"label":"Extrakt ze zeleného čaje","group":"Rostlinné extrakty a další látky","unit":"mg","order":500,"special":"stimulant"},"l_citrulline":{"label":"L-citrulin","group":"Rostlinné extrakty a další látky","unit":"mg","order":510},"taurine":{"label":"Taurin","group":"Rostlinné extrakty a další látky","unit":"mg","order":520},"caffeine":{"label":"Kofein","group":"Rostlinné extrakty a další látky","unit":"mg","order":530,"special":"caffeine"},"apple_cider_vinegar":{"label":"Jablečný ocet v prášku","group":"Rostlinné extrakty a další látky","unit":"mg","order":540,"special":"glucose"},"l_theanine":{"label":"L-theanin","group":"Rostlinné extrakty a další látky","unit":"mg","order":550},"ashwagandha":{"label":"Extrakt z ašvagandy 10:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":560,"special":"ashwagandha"},"rhodiola":{"label":"Extrakt z rozchodnice 6:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":570,"special":"stimulant"},"bacillus_coagulans":{"label":"Bacillus coagulans MTCC 5856","group":"Mikroorganismy a vláknina","unit":"mld. CFU","order":610},"acacia_fiber":{"label":"Akáciová vláknina","group":"Mikroorganismy a vláknina","unit":"mg","order":620},"inositol":{"label":"Inositol","group":"Rostlinné extrakty a další látky","unit":"µg","order":580,"note":"Hodnota je převzata z aktuální deklarace produktu."},"spirulina":{"label":"Spirulina","group":"Zelené směsi","unit":"mg","order":710},"chlorella":{"label":"Chlorella","group":"Zelené směsi","unit":"mg","order":720},"green_barley":{"label":"Zelený ječmen","group":"Zelené směsi","unit":"mg","order":730},"moringa":{"label":"Moringa","group":"Zelené směsi","unit":"mg","order":740},"bovine_collagen":{"label":"Hovězí kolagenní peptidy","group":"Kolageny a kloubní látky","unit":"mg","order":810},"fish_collagen":{"label":"Rybí kolagenní peptidy","group":"Kolageny a kloubní látky","unit":"mg","order":820},"glucosamine":{"label":"Glukosamin sulfát","group":"Kolageny a kloubní látky","unit":"mg","order":830,"special":"anticoagulant"},"msm":{"label":"MSM","group":"Kolageny a kloubní látky","unit":"mg","order":840},"chondroitin":{"label":"Chondroitin sulfát","group":"Kolageny a kloubní látky","unit":"mg","order":850,"special":"anticoagulant"},"acerola_extract":{"label":"Extrakt z aceroly","group":"Rostlinné extrakty a další látky","unit":"mg","order":590},"boswellia":{"label":"Extrakt z boswellie 10:1","group":"Kolageny a kloubní látky","unit":"mg","order":860},"boswellic_acids":{"label":"Kyseliny boswellové","group":"Kolageny a kloubní látky","unit":"mg","order":870},"hyaluronic_acid":{"label":"Kyselina hyaluronová","group":"Kolageny a kloubní látky","unit":"mg","order":880},"turmeric":{"label":"Extrakt z kurkumy 4:1","group":"Kolageny a kloubní látky","unit":"mg","order":890,"special":"anticoagulant"},"bioperine":{"label":"BioPerine®","group":"Kolageny a kloubní látky","unit":"mg","order":900,"special":"medication"},"piperine":{"label":"Piperin","group":"Kolageny a kloubní látky","unit":"mg","order":910,"special":"medication"},"keratin":{"label":"Keratin","group":"Kolageny a kloubní látky","unit":"mg","order":920}};
  const PRESETS = [{"id":"magnesium","label":"Hořčíky","products":["magnesium-bisglycinate","magnesium-malate-potassium"]},{"id":"collagens","label":"Kolageny","products":["beauty-collagen","joint-collagen"]},{"id":"sleep","label":"Spánek a relax","products":["sleep-gummies","relax-gummies","mood-gummies","magnesium-bisglycinate"]},{"id":"beauty","label":"Vlasy a pokožka","products":["hsn-gummies","biotin-gummies","skin-30-gummies","beauty-collagen"]},{"id":"immunity","label":"Imunita","products":["immunity-gummies","vitamin-d3-k2","zinc-bisglycinate","multivitamin-gummies"]},{"id":"focus","label":"Soustředění a výkon","products":["active-brain-gummies","preworkout-gummies","magnesium-malate-potassium","omega3-softgels"]}];
  const GOAL_LABELS = {"sleep":"spánek a večerní rutina","calm":"klid a psychická pohoda","focus":"soustředění a mentální výkon","energy":"energie a aktivní režim","immunity":"imunita","beauty":"vlasy, pokožka a nehty","mature_skin":"péče o pleť 30+","digestion":"trávení a mikroflóra","sport":"sport a fyzická výkonnost","joints":"klouby a pohybový aparát","daily":"každodenní základ","child_daily":"vitamíny a omega-3 pro dítě"};
  const PRODUCT_MAP = new Map(PRODUCTS.map(function (p) { return [p.id, p]; }));
  const pageCache = new Map();
  let instanceCounter = 0;

  const DEFAULT_CONFIG = Object.freeze({
    siteOrigin: null,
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
  const PRODUCT_IMAGES = {"/p/beauty-kolagen":"https://mybears.s27.cdn-upgates.com/_cache/f/0/f077c98879dd7e219a77d4a48a79b114-beauty-collagen-na-vlasy-nehty-a-plet.jpg","/p/gumovi-medvidci-aktivni-mozek":"https://mybears.s27.cdn-upgates.com/_cache/d/9/d9a144efb9721ede7999ef7a809ce8be-gumovi-medvidci-aktivni-mozek.jpg","/p/gumovi-medvidci-biotin":"https://mybears.s27.cdn-upgates.com/_cache/4/0/40574cec37cad925578d2c757bd54d11-biotin-veganske-gumove-bonbony.jpg","/p/gumovi-medvidci-dobra-naladicka":"https://mybears.s27.cdn-upgates.com/_cache/b/3/b3ad236f912aca7d46efdb1292f3d93c-dobra-naladicka-veganske-gumove-bonbony.jpg","/p/gumovi-medvidci-krasna-a-zdrava-plet-30":"https://mybears.s27.cdn-upgates.com/_cache/c/3/c36105cdb0ca5fb743412a3c4370d5af-zdrava-a-krasna-plet-30-gumove-benbony.jpg","/p/gumovi-medvidci-kvalitni-spanek":"https://mybears.s27.cdn-upgates.com/_cache/e/c/ec698f60de3222f81faa0d7960dd6ca0-kvalitni-spanek-veganske-gumove-bonbony-bez-cukru.jpg","/p/gumovi-medvidci-multivitamin":"https://mybears.s27.cdn-upgates.com/_cache/a/2/a2716bc6d12ffff50c9fe70418d9d1bd-multivitamin-gumove-bonbony.jpg","/p/gumovi-medvidci-na-hubnuti-traveni-detox":"https://mybears.s27.cdn-upgates.com/_cache/f/a/fa1d023163139ef299917081ec40f2e1-hubnuti-traveni-detox-veganske-gumove-bonbony.jpg","/p/gumovi-medvidci-nakopavac-preworkout":"https://mybears.s27.cdn-upgates.com/_cache/8/3/8375fdce98a1ec69baf27447d6473874-nakopavac-gumove-bonbony.jpg","/p/gumovi-medvidci-omega-3-multivitamin-pro-deti":"https://mybears.s27.cdn-upgates.com/_cache/a/9/a9e404ffd054454b73eddc4b508abaf8-omega-3-a-multivitamin-pro-deti-od-3-let.jpg","/p/gumovi-medvidci-pohodicka-relax":"https://mybears.s27.cdn-upgates.com/_cache/7/b/7b0e3c86aa4d9b25a6efe9513fbabc53-pohodicka-relax-veganske-gumove-bonbony.jpg","/p/gumovi-medvidci-silna-imunita":"https://mybears.s27.cdn-upgates.com/_cache/5/a/5af4f6f3244abc4ff4a1ca5c167fd72b-silna-imunita-veganske-gumove-bonbony.jpg","/p/gumovi-medvidci-zdrava-strevni-mikroflora":"https://mybears.s27.cdn-upgates.com/_cache/5/1/5137f7e7363e968ad9835accc3ab9b45-zdrava-strevni-mikroflora-probiotika-gumove-bonbony-bez-cukru.jpg","/p/gumovi-medvidci-zdrave-vlasy-kuze-a-nehty":"https://mybears.s27.cdn-upgates.com/_cache/3/1/31895677197e15b4c0f5e8137e32b3e5-zdrave-vlasy-kuze-a-nehty-veganske-gumove-bonbony.jpg","/p/horcik-chelat-bisglycinat-vitamin-b6-p5p-doplnek-stravy":"https://mybears.s27.cdn-upgates.com/_cache/5/9/59691da0f713abd44dcd9c7af3ec0195-horcik-chelat-b6-p5p.jpg","/p/horcik-malat-draslik":"https://mybears.s27.cdn-upgates.com/_cache/d/d/dd660f2da2714214f21123063b413ced-horcik-malat-draslik.jpg","/p/kolagen-na-klouby":"https://mybears.s27.cdn-upgates.com/_cache/4/f/4f4be6d5a4c6362a4921f5a59dd9b087-kolagen-na-klouby.jpg","/p/omega-3-mastne-kyseliny-300-mg-epa-220-mg-dha-doplnek-stravy":"https://mybears.s27.cdn-upgates.com/_cache/b/f/bfcd90af56fe685a29f81132dc1a3e06-omega-3-mastne-kyseliny-300-mg-epa-220-mg-dha-softgelove-kapsle.jpg","/p/vitamin-c-zelezo-b12-b9-kyselina-listova-doplnek-stravy":"https://mybears.s27.cdn-upgates.com/_cache/6/2/620b22e76f162949fba2b14b6b453d9b-vitamin-c-zelezo-b12-b9.jpg","/p/vitamin-d3-2000-iu-doplnek-stravy":"https://mybears.s27.cdn-upgates.com/_cache/d/2/d21bed6de0e975e7781b8dc9a9ba5ce4-vitamin-d3-k2-mk-7.jpg","/p/vyhodny-balicek-detox-energie-veganske-kapsle":"https://mybears.s27.cdn-upgates.com/_cache/b/f/bfda7360d32bdc819a5814bea09393b6-5-balicek-detox-energie-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-zeleny-mix-45.jpg","/p/vyhodny-balicek-dobra-naladicka-veganske-kapsle-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/1/f/1f071bd088366446925871d9c75bd94e-10-balicek-dobra-naladicka-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-dobra-nala.jpg","/p/vyhodny-balicek-energii-veganske-kapsle":"https://mybears.s27.cdn-upgates.com/_cache/5/7/5772e3b03e1942aaa2c20529efa481d0-1-balicek-energie-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-a-zinek-chelat-25-m.jpg","/p/vyhodny-balicek-fyzicka-vykonnost-veganske-kapsle-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/d/6/d6dac3ba074a0b5c55c6df58d0b2d8dc-8-balicek-fyzicka-vykonnost-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-nakopavac.jpg","/p/vyhodny-balicek-harmonie-veganske-kapsle":"https://mybears.s27.cdn-upgates.com/_cache/a/b/ab148b668b4a42e6e5f81d70ff0642b7-14-balicek-harmonie-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-vitamin-d3-2000-i.jpg","/p/vyhodny-balicek-imunita-veganske-kapsle":"https://mybears.s27.cdn-upgates.com/_cache/c/7/c7dbe1cc827b90e46bc17a246e86be17-7-balicek-imunita-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-zinek-chelat-15-mg-.jpg","/p/vyhodny-balicek-imunita-veganske-kapsle-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/9/5/954fa4d1c3126c9b2c33d87bfa24fb4d-3-balicek-imunita-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-vitamin-d3-2000-iu-.jpg","/p/vyhodny-balicek-krasa-veganske-kapsle-a-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/9/0/90aa7c00757a2921658e77eb7660e2b8-16-balicek-krasa-biotin-vitamin-c-zelezo-b9-b12.jpg","/p/vyhodny-balicek-kvalitni-spanek-veganske-kapsle-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/9/6/968f5b3f9e2844d917fd58a9ba7dba05-9-balicek-kvalitni-spanek-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-kvalitni-sp.jpg","/p/vyhodny-balicek-silna-imunita-pro-celou-rodinu":"https://mybears.s27.cdn-upgates.com/_cache/2/2/2232d02a0fddaa192aaba32d3165b21b-15-balicek-imunita-pro-celou-rodinu-iminuta-gumovi-medvidci-omega-3-multivitamin-pro-deti.jpg","/p/vyhodny-balicek-sport-veganske-kapsle-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/e/a/ea8b204c92faa9f63fd575a83823e247-4-balicek-sport-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-zinek-chelat-15-mg-bi.jpg","/p/vyhodny-balicek-traveni-strevni-mikroflora-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/6/7/671b56f8ab3077739e4db280328bcc7f-13-balicek-traveni-strevni-mikroflora-hubnuti-traveni-detox-a-zdrava-strevni-mikroflora-probiotika.jpg","/p/vyhodny-balicek-uspesne-uceni-mentalni-vykon-pri-narocnem-povolani-2-0-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/b/e/beb1ce243d02a4ad579d878f58aeaf1b-balicek-uceni-2-0.jpg","/p/vyhodny-balicek-uspesne-uceni-mentalni-vykon-pri-narocnem-povolani-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/4/2/42343400b89bed20ccafb4b2df048de6-balicek-uceni.jpg","/p/vyhodny-balicek-vitalita-veganske-kapsle":"https://mybears.s27.cdn-upgates.com/_cache/8/6/861acb356e9f54084f07ef2fed451a7f-11-balicek-vitalita-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-vitamin-d3-2000-i.jpg","/p/vyhodny-balicek-zdrave-vlasy-nehty-a-pokozka-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/8/4/84724b47514b8268844d17b5bcd84b79-2-balicek-zdrave-vlasy-nehty-a-pokozka-zdrave-vlasy-kuze-a-nehty-veganske-gumove-bonbony-bez-cukru-a.jpg","/p/vyhodny-balicek-zdrave-vlasy-nehty-a-pokozka-veganske-kapsle-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/f/5/f5e1b96071a203c692f6a3ef93e76e75-6-balicek-zdrave-vlasy-nehty-a-pokozka-zinek-chelat-25-mg-bisglycinat-zinecnaty-veganske-kapsle-biot.jpg","/p/zeleny-mix-450-mg-bio":"https://mybears.s27.cdn-upgates.com/_cache/9/9/991405bd9232cd8e7900d13e46f3902c-zeleny-mix-450-mg.jpg","/p/zinek-chelat-15-mg-bisglycinat-doplnek-stravy":"https://mybears.s27.cdn-upgates.com/_cache/8/1/81b0d11ef07ddb2a73fccdbe50e76966-zinek-chelat-25-mg.jpg"};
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
      '<div class="mbpc__hero-layout"><div class="mbpc__hero-copy"><h2 class="mbpc__title" id="' + uid + '-title">Porovnejte produkty MyBears vedle sebe</h2>' +
      '<p class="mbpc__lead">Zjistěte, jak se liší složením, dávkováním i cenou. Vyberte až ' + CONFIG.maxProducts + ' produkty a prohlédněte si je v jedné tabulce.</p>' +
      '<div class="mbpc__hero-actions"><button class="mbpc__button mbpc__button--primary" data-action="browse" type="button">Vybrat produkty ' + icon('arrow') + '</button>' +
      '<p class="mbpc__privacy">Bez registrace · výběr se neukládá</p></div></div>' +
      '<div class="mbpc__hero-products" aria-hidden="true">' + showcase + '</div></div></header>' +
      '<div class="mbpc__body" data-role="app"></div></div>';
  }

  function offerMarkup(live) {
    if (live.loading) return '<span class="mbpc__offer-loading">Načítám nabídku…</span>';
    const price = Number.isFinite(live.price) ? '<strong>' + formatPrice(live.price,live.currency) + '</strong>' : '';
    const status = live.availability ? '<span class="mbpc__availability' +
      (live.inStock === true ? ' mbpc__availability--in' : live.inStock === false ? ' mbpc__availability--out' : '') +
      '">' + escapeHtml(live.availability) + '</span>' : '';
    return price || status ? price + status : '<span>Údaje na detailu produktu</span>';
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
    if (value === true) return '<span class="mbpc__yes">Ano</span>';
    if (value === false) return '<span class="mbpc__no">' + escapeHtml(negativeLabel || 'Ne') + '</span>';
    return '<span class="mbpc__unknown">Neuvedeno</span>';
  }

  function textValue(value) {
    if (Array.isArray(value)) return value.join('|');
    if (value == null) return '';
    return String(value).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().toLocaleLowerCase('cs-CZ');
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
    return new Intl.NumberFormat('cs-CZ', {style:'currency',currency:currency || 'CZK',maximumFractionDigits:0}).format(Number(value));
  }

  function formatNumber(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return '';
    const digits = Math.abs(n) >= 100 ? 0 : Math.abs(n) >= 10 ? 1 : Math.abs(n) >= 1 ? 2 : 3;
    return new Intl.NumberFormat('cs-CZ',{maximumFractionDigits:digits}).format(n);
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
      if (/InStock|LimitedAvailability/i.test(availabilityRaw)) { availability='Skladem'; inStock=true; }
      else if (/OutOfStock|SoldOut/i.test(availabilityRaw)) { availability='Není skladem'; inStock=false; }
      else {
        const stockEl=doc.querySelector('.availability, [itemprop="availability"], .stock, .product-availability');
        availability=stockEl ? stockEl.textContent.trim().replace(/\s+/g,' ') : '';
        if (availability) inStock=!/není|vyprodáno|nedostup/i.test(availability);
      }
      const ratingNode=node && node.aggregateRating;
      return {
        name:node && node.name ? String(node.name) : product.name,
        image:image ? absoluteUrl(image) : '',
        price:Number(price),
        currency:offer && offer.priceCurrency ? offer.priceCurrency : 'CZK',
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
        const label=index===0?'První produkt':'Druhý produkt';
        const options=products.map(function(p){
          return '<option value="'+escapeHtml(p.id)+'"'+(p.id===comparisonPair[index]?' selected':'')+
            (p.id===comparisonPair[1-index]?' disabled':'')+'>'+escapeHtml(p.name)+'</option>';
        }).join('');
        return '<div class="mbpc__field"><label for="'+uid+'-pair-'+key+'">'+label+'</label>'+
          '<select class="mbpc__select" id="'+uid+'-pair-'+key+'" data-pair-select="'+key+'">'+options+'</select></div>';
      }).join(''):'';
      return '<div class="mbpc__pair"><button type="button" class="mbpc__button" data-action="toggle-pair" aria-pressed="'+active+'">'+
        (active?'Zobrazit úplné porovnání':'Zobrazit dva produkty vedle sebe')+'</button>'+
        (controls?'<div class="mbpc__pair-controls">'+controls+'</div>':'')+
        (active && products.length>2?'<p>Výběr a zvýraznění rozdílů dál zahrnují všechny vybrané produkty.</p>':'')+'</div>';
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
      const q=state.query.trim().toLocaleLowerCase('cs-CZ');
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
        const hay=[p.name,p.summary,p.category,p.package,p.dose,p.flavor].concat(p.goalLabels || [],p.formLabels || [],p.keyIngredients || [],p.facts || [],ingredientLabels).join(' ').toLocaleLowerCase('cs-CZ');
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
        if (state.selected.length>=CONFIG.maxProducts) { setStatus('Můžete porovnat nejvýše '+CONFIG.maxProducts+' produkty.'); return; }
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
      if (state.selected.length<2) { setStatus('Vyberte alespoň dva produkty.'); return; }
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
          (selected?' <span class="mbpc__selected-mark">'+icon('check')+' Vybráno</span>':'')+'</div>' +
          '<div class="mbpc__card-copy"><div class="mbpc__card-category">'+escapeHtml(p.category)+'</div><h4 class="mbpc__card-title">'+escapeHtml(p.name)+'</h4>' +
          '<p class="mbpc__card-summary">'+escapeHtml(p.summary)+'</p><div class="mbpc__tags">'+topGoal+tags+'</div>' +
          '<div class="mbpc__offer" data-product-offer-id="'+escapeHtml(p.id)+'">'+offerMarkup(state.live.has(p.id)? live:CONFIG.enableLiveProductData?{loading:true}:live)+'</div>' +
          '<div class="mbpc__card-actions"><button type="button" class="mbpc__select-product'+(selected?' mbpc__select-product--remove':'')+'" data-action="toggle" data-id="'+escapeHtml(p.id)+'" aria-label="'+(selected?'Odebrat ':'Přidat ')+escapeHtml(p.name)+'" aria-pressed="'+selected+'" '+(disabled?'disabled':'')+'>' +
          icon(selected?'close':'add')+(selected?'Odebrat':'Přidat')+'</button><a class="mbpc__detail-link" href="'+escapeHtml(absoluteUrl(p.url))+'" target="_blank" rel="noopener" aria-label="Otevřít detail produktu '+escapeHtml(p.name)+'">'+icon('external')+'</a></div></div></article>';
      }).join('');
      const goals=Object.keys(GOAL_LABELS).map(function (id) { return '<option value="'+escapeHtml(id)+'" '+(state.goal===id?'selected':'')+'>'+escapeHtml(GOAL_LABELS[id])+'</option>'; }).join('');
      const html='<section class="mbpc__section mbpc__section--selector"><h3 class="mbpc__section-title">Rychlé kombinace</h3><div class="mbpc__presets">'+PRESETS.map(function (p) { return '<button type="button" class="mbpc__preset" data-action="preset" data-id="'+p.id+'">'+escapeHtml(p.label)+'</button>'; }).join('')+'</div><h3 class="mbpc__section-title mbpc__section-title--catalog">Vyberte vlastní produkty</h3><p class="mbpc__section-note">Přidejte alespoň dva produkty z libovolných kategorií.</p><div class="mbpc__filters"><div class="mbpc__field"><label for="'+uid+'-search">Hledat produkt nebo látku</label><div class="mbpc__search-box">'+icon('search')+'<input id="'+uid+'-search" class="mbpc__input" type="search" value="'+escapeHtml(state.query)+'" placeholder="Např. hořčík, biotin, spánek"></div></div><div class="mbpc__field"><label for="'+uid+'-category">Kategorie</label><select id="'+uid+'-category" class="mbpc__select" data-filter="category"><option>Vše</option>'+['Gummies','Kapsle a softgely','Kolageny','Balíčky'].map(function (x) { return '<option '+(state.category===x?'selected':'')+'>'+escapeHtml(x)+'</option>'; }).join('')+'</select></div><div class="mbpc__field"><label for="'+uid+'-goal">Zaměření</label><select id="'+uid+'-goal" class="mbpc__select" data-filter="goal"><option value="Vše">Vše</option>'+goals+'</select></div><div class="mbpc__field"><label for="'+uid+'-feature">Vlastnost</label><select id="'+uid+'-feature" class="mbpc__select" data-filter="feature"><option value="Vše" '+(state.feature==='Vše'?'selected':'')+'>Vše</option><option value="vegan" '+(state.feature==='vegan'?'selected':'')+'>Vegan</option><option value="sugarFree" '+(state.feature==='sugarFree'?'selected':'')+'>Bez cukru</option><option value="glutenFree" '+(state.feature==='glutenFree'?'selected':'')+'>Bez lepku</option><option value="halal" '+(state.feature==='halal'?'selected':'')+'>Halal</option><option value="caffeineFree" '+(state.feature==='caffeineFree'?'selected':'')+'>Bez kofeinu</option><option value="msgFree" '+(state.feature==='msgFree'?'selected':'')+'>Bez přidaných glutamátů</option></select></div></div><div class="mbpc__catalog-head"><div class="mbpc__count" role="status">Zobrazeno '+visible.length+' z '+list.length+' produktů</div><button type="button" class="mbpc__clear-filters" data-action="clear-filters">Zrušit filtry</button></div>'+(cards?'<div class="mbpc__grid">'+cards+'</div>':'<div class="mbpc__empty">Zadaným filtrům neodpovídá žádný produkt.</div>')+(visible.length<list.length?'<div class="mbpc__more"><button type="button" class="mbpc__button" data-action="show-more">Zobrazit další produkty</button></div>':'')+'</section>';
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
          '<button class="mbpc__tray-remove" type="button" data-action="toggle" data-id="'+escapeHtml(p.id)+'" aria-label="Odebrat '+escapeHtml(p.name)+'">'+icon('close')+'</button></li>';
      }).join('');
      const count='Vybráno '+items.length+' z '+CONFIG.maxProducts;
      const countDisplay=items.length+' / '+CONFIG.maxProducts;
      const html='<div class="mbpc__tray-head"><div class="mbpc__tray-title">'+icon('compare')+' <span>Vybrané produkty</span></div><span class="mbpc__tray-count" aria-label="'+count+'">'+countDisplay+'</span>'+
        '<button type="button" class="mbpc__button mbpc__tray-toggle" data-action="toggle-tray" aria-expanded="'+trayExpanded+'" aria-controls="'+uid+'-tray-details" aria-label="'+countDisplay+' – '+(trayExpanded?'Sbalit':'Rozbalit')+' vybrané produkty"><span>'+countDisplay+'</span>'+icon('arrow')+'</button></div>'+
        '<div class="mbpc__tray-details" data-role="tray-details" id="'+uid+'-tray-details">'+
        (items.length?'<ul class="mbpc__tray-items">'+list+'</ul>':'<p class="mbpc__tray-empty">Přidejte alespoň dva produkty z nabídky.</p>')+'</div>'+
        '<div class="mbpc__tray-actions"><button type="button" class="mbpc__button mbpc__button--primary" data-action="compare" '+(items.length<2?'disabled':'')+'>Porovnat produkty '+icon('arrow')+'</button><button type="button" class="mbpc__button mbpc__button--quiet mbpc__tray-reset" data-action="clear-selection" '+(!items.length?'disabled':'')+'>Vymazat výběr</button></div>'+
        (state.status?'<div class="mbpc__status" role="status">'+escapeHtml(state.status)+'</div>':'');
      let tray=app.querySelector('[data-role="tray"]');
      if (!tray) {
        const traySlot=document.createElement('div');
        traySlot.className='mbpc__tray-slot';
        tray=document.createElement('aside');
        tray.className='mbpc__tray mbs-mobile-panel';
        tray.setAttribute('data-role','tray');
        tray.setAttribute('aria-label','Výběr pro porovnání');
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
        {id:'price',label:'Aktuální cena',get:function(p){const l=liveFor(p);return l.loading?'Načítám…':Number.isFinite(l.price)?'<span class="mbpc__amount">'+formatPrice(l.price,l.currency)+'</span>':'Na detailu produktu';},norm:function(p){const l=liveFor(p);return Number.isFinite(l.price)?String(l.price):'';}},
        {id:'perday',label:'Orientační cena za den',get:pricePerDay,norm:function(p){const l=liveFor(p),d=packageDays(p);return Number.isFinite(l.price)&&d?String(Math.round(l.price/d*100)/100):'';}},
        {id:'availability',label:'Dostupnost',get:function(p){const l=liveFor(p);return escapeHtml(l.availability || (l.loading?'Načítám…':'Na detailu produktu'));},norm:function(p){return String(liveFor(p).availability || '');}},
        {id:'rating',label:'Hodnocení zákazníků',get:function(p){const l=liveFor(p);return Number.isFinite(l.rating)?escapeHtml(formatNumber(l.rating)+' / 5'+(l.reviewCount?' ('+l.reviewCount+' hodnocení)':'')):'—';},norm:function(p){return String(liveFor(p).rating || '');}},
        {id:'kind',label:'Typ řešení',get:function(p){return p.kind==='bundle'?'Zvýhodněný balíček':'Samostatný produkt';},norm:function(p){return p.kind;}},
        {id:'form',label:'Forma',get:function(p){return escapeHtml(p.formLabels.join(', '));},norm:function(p){return p.formLabels.join('|');}},
        {id:'audience',label:'Určení',get:function(p){return escapeHtml(p.audienceLabels.join(', '));},norm:function(p){return p.audienceLabels.join('|');}},
        {id:'goals',label:'Hlavní zaměření',get:function(p){return listHtml((p.goalLabels||[]).slice(0,4));},norm:function(p){return (p.goalLabels||[]).slice(0,4).join('|');}},
        {id:'package',label:'Balení',get:function(p){return escapeHtml(p.package);},norm:function(p){return p.package;}},
        {id:'dose',label:'Doporučené užívání',get:function(p){return escapeHtml(p.dose);},norm:function(p){return p.dose;}},
        {id:'supply',label:'Výdrž balení',get:function(p){return escapeHtml(p.supply);},norm:function(p){return p.supply;}},
        {id:'flavor',label:'Příchuť',get:function(p){return escapeHtml(p.flavor || 'bez příchuti');},norm:function(p){return p.flavor || '';}},
        {id:'vegan',label:'Vegan',get:function(p){return boolLabel(p.vegan);},norm:function(p){return String(p.vegan);}},
        {id:'sugar',label:'Bez cukru',get:function(p){return boolLabel(p.sugarFree);},norm:function(p){return String(p.sugarFree);}},
        {id:'gluten',label:'Bez lepku',get:function(p){return boolLabel(p.glutenFree);},norm:function(p){return String(p.glutenFree);}},
        {id:'halal',label:'Halal',get:function(p){return boolLabel(p.halal);},norm:function(p){return String(p.halal);}},
        {id:'msgFree',label:'Bez přidaných glutamátů',get:function(p){return boolLabel(p.msgFree);},norm:function(p){return String(p.msgFree);}},
        {id:'caffeine',label:'Obsahuje kofein / stimulanty',get:function(p){return p.caffeine===true?'<span class="mbpc__no">Ano</span>':p.caffeine===false?'<span class="mbpc__yes">Ne</span>':'<span class="mbpc__unknown">Neuvedeno</span>';},norm:function(p){return String(p.caffeine);}},
        {id:'ingredients',label:pLabel('Klíčové složky / obsah balíčku'),get:function(p){return listHtml(p.keyIngredients);},norm:function(p){return (p.keyIngredients||[]).join('|');}},
        {id:'facts',label:'Důležité vlastnosti',get:function(p){return listHtml(p.facts);},norm:function(p){return (p.facts||[]).join('|');}},
        {id:'warnings',label:'Upozornění',get:function(p){return listHtml([].concat(p.warnings||[],p.compositionWarnings||[]));},norm:function(p){return [].concat(p.warnings||[],p.compositionWarnings||[]).join('|');}}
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
      const add=CONFIG.enableAddToCart && live.inStock!==false?'<a class="mbpc__button mbs-button mbs-button--purchase" href="'+escapeHtml(buildCartUrl(p))+'" data-action="add-cart" data-id="'+p.id+'">Do košíku</a>':'';
      return '<div class="mbpc__product-head-inner">'+image+'<div class="mbpc__product-name">'+escapeHtml(live.name || p.name)+'</div>'+price+availability+'<div class="mbpc__head-actions"><a class="mbpc__button" href="'+escapeHtml(absoluteUrl(p.url))+'" target="_blank" rel="noopener" data-action="product-link">Detail produktu</a>'+add+'<button type="button" class="mbpc__button" data-action="toggle" data-id="'+p.id+'">Odebrat</button></div></div>';
    }

    function insightCards(products) {
      const forms=Array.from(new Set(products.flatMap(function (p) { return p.formLabels; })));
      const common=[];
      if (products.every(function(p){return p.vegan===true;})) common.push('všechny jsou veganské');
      if (products.every(function(p){return p.sugarFree===true;})) common.push('všechny jsou bez cukru');
      if (products.every(function(p){return p.glutenFree===true;})) common.push('všechny jsou bez lepku');
      if (products.every(function(p){return p.msgFree===true;})) common.push('všechny jsou bez přidaných glutamátů');
      const activeSets=products.map(function(p){return new Set(Object.keys(p.dailyAmounts||{}));});
      let shared=[];
      if (activeSets.length && activeSets.every(function(s){return s.size;})) {
        shared=Array.from(activeSets[0]).filter(function(id){return activeSets.slice(1).every(function(s){return s.has(id);});});
      }
      const prices=products.map(function(p){return liveFor(p).price;}).filter(Number.isFinite);
      const priceText=prices.length>=2?'Rozdíl mezi nejnižší a nejvyšší aktuální cenou je '+formatPrice(Math.max.apply(null,prices)-Math.min.apply(null,prices),liveFor(products[0]).currency || 'CZK')+'.':'Ceny se načtou z produktových stránek.';
      return '<div class="mbpc__insights"><div class="mbpc__insight"><strong>Formy</strong>'+escapeHtml(forms.length===1?'Všechny produkty mají formu '+forms[0]+'.':'Porovnáváte '+forms.length+' různé formy: '+forms.join(', ')+'.')+'</div><div class="mbpc__insight"><strong>Společné vlastnosti</strong>'+escapeHtml(common.length?common.join(', ')+'.':'Vybrané produkty nemají společnou dietní vlastnost potvrzenou u všech položek.')+'</div><div class="mbpc__insight"><strong>Aktivní látky a cena</strong>'+escapeHtml(shared.length?'Společné deklarované látky: '+shared.slice(0,3).map(function(id){return SUBSTANCES[id]?SUBSTANCES[id].label:id;}).join(', ')+(shared.length>3?'…':'')+'. ': '')+escapeHtml(priceText)+'</div></div>';
    }

    function renderIngredientTable(products) {
      const ids=new Set();
      products.forEach(function(p){Object.keys(p.dailyAmounts||{}).forEach(function(id){ids.add(id);});});
      if (!ids.size) return '';
      const sorted=Array.from(ids).sort(function(a,b){return ((SUBSTANCES[a]&&SUBSTANCES[a].order)||9999)-((SUBSTANCES[b]&&SUBSTANCES[b].order)||9999);});
      let lastGroup=''; let rows='';
      sorted.forEach(function(id){
        const def=SUBSTANCES[id] || {label:id,group:'Další látky',unit:'',order:9999};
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
      return '<h3 class="mbpc__ingredient-title">Deklarované účinné látky</h3><p class="mbpc__ingredient-note">Množství jsou přepočtena na výchozí denní dávku uvedenou v databázi nástroje. U zvýhodněných balíčků se součty z jednotlivých produktů záměrně nepočítají; k tomu slouží samostatná Kontrola překryvu účinných látek.</p><p class="mbpc__scroll-help">Další produkty zobrazíte posunutím tabulky do strany.</p><div class="mbpc__table-wrap mbs-scroll" tabindex="0" role="region" aria-label="Deklarované účinné látky"><table class="mbpc__table mbs-table" style="--mbpc-product-count:'+products.length+'">'+equalColumnGroup(products)+'<thead><tr><th class="mbpc__row-label" scope="col">Účinná látka</th>'+products.map(function(p){return '<th class="mbpc__product-head" scope="col">'+escapeHtml(p.name)+'</th>';}).join('')+'</tr></thead><tbody>'+rows+'</tbody></table></div>';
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
      const html='<section class="mbpc__section mbpc__comparison"><div class="mbpc__compare-tools"><div><h3 class="mbpc__section-title" style="margin-bottom:4px">Výsledné porovnání</h3><div class="mbpc__section-note" style="margin:0">Tabulka nezvýhodňuje jeden produkt jako „lepší“. Ukazuje pouze rozdíly v deklarovaných vlastnostech.</div></div><div class="mbpc__options"><label class="mbpc__check"><input type="checkbox" data-option="highlight" '+(state.highlight?'checked':'')+'> Zvýraznit rozdíly</label><label class="mbpc__check"><input type="checkbox" data-option="hideSame" '+(state.hideSame?'checked':'')+'> Skrýt shodné řádky</label><button type="button" class="mbpc__button" data-action="share">Kopírovat odkaz</button><button type="button" class="mbpc__button" data-action="print">Tisk / PDF</button></div></div>'+insightCards(products)+pairControls(products)+'<p class="mbpc__scroll-help">Další produkty zobrazíte posunutím tabulky do strany.</p><div class="mbpc__table-wrap mbs-scroll" tabindex="0" role="region" aria-label="Parametry produktů"><table class="mbpc__table mbs-table" style="--mbpc-product-count:'+products.length+'">'+equalColumnGroup(products)+'<thead><tr><th class="mbpc__row-label" scope="col"><div class="mbpc__parameter-head"><strong>Parametr</strong><span>Porovnávané vlastnosti produktů</span></div></th>'+products.map(function(p){return '<th class="mbpc__product-head" scope="col">'+productHeader(p)+'</th>';}).join('')+'</tr></thead><tbody>'+tableRows+'</tbody></table></div>'+renderIngredientTable(products)+'<div class="mbpc__footnotes"><p><strong>Důležité:</strong> Srovnání má informační charakter a nenahrazuje etiketu ani individuální doporučení lékaře či lékárníka. Před nákupem vždy otevřete detail produktu a ověřte aktuální složení, dávkování a upozornění.</p><p>RHP je referenční hodnota příjmu, nikoli doporučená individuální dávka nebo maximální bezpečná hranice.</p><p class="mbpc__screen-only">Produktová databáze byla naposledy ověřena '+DATA_VERIFIED_AT+'. Cena, dostupnost, obrázek a hodnocení se při otevření porovnání načítají z aktuální produktové stránky, pokud je tato funkce zapnutá.</p></div></section>';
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
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function(){setStatus('Odkaz na porovnání byl zkopírován.');}).catch(fallback);
      else fallback();
      function fallback(){
        const area=document.createElement('textarea');area.value=text;area.style.position='fixed';area.style.opacity='0';document.body.appendChild(area);area.select();
        try { document.execCommand('copy'); setStatus('Odkaz na porovnání byl zkopírován.'); } catch(e) { setStatus('Odkaz se nepodařilo zkopírovat.'); }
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
