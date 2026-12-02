/**
 * MyBears — sjednocená grafická verze 2.0 (CZ)
 * Vizuální systém vychází z MyBears Product Guide v1.8.
 * Funkční logika, výpočty, interní ID, URL a veřejné API zůstávají zachované.
 */
/**
 * MyBears — Kontrola překryvu účinných látek
 * Version: 1.0.0
 * Product data verified: 2026-08-01
 *
 * Mount point:
 *   <div id="mybears-overlap-checker" data-mybears-overlap-checker></div>
 *
 * Optional config before loading:
 * window.MBOC_CONFIG = {
 *   siteOrigin: null,
 *   enableLiveProductData: true,
 *   initialProfile: 'adult',
 *   debug: false
 * };
 *
 * No external dependencies. No cookies. No localStorage. No health answers are sent anywhere.
 */
(function () {
  'use strict';

  const VERSION = '2.3.0-smart-cz';
  const DATA_VERIFIED_AT = '2026-08-05';
  const ROOT_SELECTOR = '[data-mybears-overlap-checker], #mybears-overlap-checker';
  const STYLE_ID = 'mboc-styles-v23-smart-cz';
  const DEFAULT_CONFIG = Object.freeze({
    siteOrigin: null,
    enableLiveProductData: true,
    initialProfile: 'adult',
    analytics: true,
    debug: false,
    scrollOffset: 24
  });
  const CONFIG = Object.assign({}, DEFAULT_CONFIG, window.MBOC_CONFIG || {});
  const SUBSTANCES = Object.freeze({"vitamin_a":{"label":"Vitamín A","group":"Vitamíny","unit":"µg","nrv":800,"limit":3000,"limitType":"UL","order":10,"note":"Kontrolní hranice se vztahuje na předem vytvořený vitamín A; produkty MyBears zde používají retinyl-palmitát."},"vitamin_d":{"label":"Vitamín D","group":"Vitamíny","unit":"µg","nrv":5,"limit":100,"limitType":"UL","order":20},"vitamin_e":{"label":"Vitamín E","group":"Vitamíny","unit":"mg","nrv":12,"order":30},"vitamin_k2":{"label":"Vitamín K2 (MK-7)","group":"Vitamíny","unit":"µg","nrv":75,"order":40,"special":"vitamin_k"},"vitamin_c":{"label":"Vitamín C","group":"Vitamíny","unit":"mg","nrv":80,"order":50},"b1":{"label":"Vitamín B1 (thiamin)","group":"Vitamíny","unit":"mg","nrv":1.1,"order":60},"b2":{"label":"Vitamín B2 (riboflavin)","group":"Vitamíny","unit":"mg","nrv":1.4,"order":70},"niacin":{"label":"Niacin (vitamín B3)","group":"Vitamíny","unit":"mg","nrv":16,"order":80,"note":"Horní hranice se liší podle použité formy niacinu, proto ji nástroj nevyhodnocuje."},"b5":{"label":"Kyselina pantothenová (B5)","group":"Vitamíny","unit":"mg","nrv":6,"order":90},"b6":{"label":"Vitamín B6","group":"Vitamíny","unit":"mg","nrv":1.4,"limit":12.5,"limitType":"UL","order":100},"b12":{"label":"Vitamín B12","group":"Vitamíny","unit":"µg","nrv":2.5,"order":110},"folate":{"label":"Folát / kyselina listová","group":"Vitamíny","unit":"µg","nrv":200,"limit":1000,"limitType":"UL","order":120},"biotin":{"label":"Biotin","group":"Vitamíny","unit":"µg","nrv":50,"order":130,"special":"biotin"},"iodine":{"label":"Jód","group":"Minerální látky","unit":"µg","nrv":150,"order":210},"potassium":{"label":"Draslík","group":"Minerální látky","unit":"mg","nrv":2000,"order":220,"special":"potassium"},"magnesium":{"label":"Hořčík","group":"Minerální látky","unit":"mg","nrv":375,"order":230},"iron":{"label":"Železo","group":"Minerální látky","unit":"mg","nrv":14,"limit":40,"limitType":"Bezpečná úroveň","order":240,"special":"iron"},"zinc":{"label":"Zinek","group":"Minerální látky","unit":"mg","nrv":10,"order":250,"special":"zinc"},"copper":{"label":"Měď","group":"Minerální látky","unit":"µg","nrv":1000,"order":260},"manganese":{"label":"Mangan","group":"Minerální látky","unit":"mg","nrv":2,"limit":8,"limitType":"Bezpečná úroveň","order":270},"selenium":{"label":"Selen","group":"Minerální látky","unit":"µg","nrv":55,"limit":255,"limitType":"UL","order":280},"chromium":{"label":"Chrom","group":"Minerální látky","unit":"µg","nrv":40,"order":290},"omega3_plant":{"label":"Omega-3 z lněného oleje","group":"Omega-3 a tuky","unit":"mg","order":310},"fish_oil":{"label":"Rybí olej","group":"Omega-3 a tuky","unit":"mg","order":320,"special":"omega3"},"omega3":{"label":"Omega-3 celkem","group":"Omega-3 a tuky","unit":"mg","order":330,"special":"omega3"},"epa":{"label":"EPA","group":"Omega-3 a tuky","unit":"mg","order":340,"special":"omega3"},"dha":{"label":"DHA","group":"Omega-3 a tuky","unit":"mg","order":350,"special":"omega3"},"griffonia":{"label":"Extrakt z griffonie 25:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":410,"special":"serotonin"},"lemon_balm":{"label":"Extrakt z meduňky","group":"Rostlinné extrakty a další látky","unit":"mg","order":420,"special":"sedative"},"chamomile":{"label":"Extrakt z heřmánku","group":"Rostlinné extrakty a další látky","unit":"mg","order":430,"special":"sedative"},"pine_bark":{"label":"Extrakt z borové kůry 30:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":440},"grape_seed":{"label":"Extrakt z hroznových jader 20:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":450},"coq10":{"label":"Koenzym Q10","group":"Rostlinné extrakty a další látky","unit":"mg","order":460},"lions_mane":{"label":"Hericium / Lion's Mane 5:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":470},"cordyceps":{"label":"Cordyceps 1:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":480},"ginseng":{"label":"Ženšen 4:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":490,"special":"stimulant"},"green_tea":{"label":"Extrakt ze zeleného čaje","group":"Rostlinné extrakty a další látky","unit":"mg","order":500,"special":"stimulant"},"l_citrulline":{"label":"L-citrulin","group":"Rostlinné extrakty a další látky","unit":"mg","order":510},"taurine":{"label":"Taurin","group":"Rostlinné extrakty a další látky","unit":"mg","order":520},"caffeine":{"label":"Kofein","group":"Rostlinné extrakty a další látky","unit":"mg","order":530,"special":"caffeine"},"apple_cider_vinegar":{"label":"Jablečný ocet v prášku","group":"Rostlinné extrakty a další látky","unit":"mg","order":540,"special":"glucose"},"l_theanine":{"label":"L-theanin","group":"Rostlinné extrakty a další látky","unit":"mg","order":550},"ashwagandha":{"label":"Extrakt z ašvagandy 10:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":560,"special":"ashwagandha"},"rhodiola":{"label":"Extrakt z rozchodnice 6:1","group":"Rostlinné extrakty a další látky","unit":"mg","order":570,"special":"stimulant"},"bacillus_coagulans":{"label":"Bacillus coagulans MTCC 5856","group":"Mikroorganismy a vláknina","unit":"mld. CFU","order":610},"acacia_fiber":{"label":"Akáciová vláknina","group":"Mikroorganismy a vláknina","unit":"mg","order":620},"inositol":{"label":"Inositol","group":"Rostlinné extrakty a další látky","unit":"µg","order":580,"note":"Hodnota je převzata z aktuální deklarace produktu."},"spirulina":{"label":"Spirulina","group":"Zelené směsi","unit":"mg","order":710},"chlorella":{"label":"Chlorella","group":"Zelené směsi","unit":"mg","order":720},"green_barley":{"label":"Zelený ječmen","group":"Zelené směsi","unit":"mg","order":730},"moringa":{"label":"Moringa","group":"Zelené směsi","unit":"mg","order":740},"bovine_collagen":{"label":"Hovězí kolagenní peptidy","group":"Kolageny a kloubní látky","unit":"mg","order":810},"fish_collagen":{"label":"Rybí kolagenní peptidy","group":"Kolageny a kloubní látky","unit":"mg","order":820},"glucosamine":{"label":"Glukosamin sulfát","group":"Kolageny a kloubní látky","unit":"mg","order":830,"special":"anticoagulant"},"msm":{"label":"MSM","group":"Kolageny a kloubní látky","unit":"mg","order":840},"chondroitin":{"label":"Chondroitin sulfát","group":"Kolageny a kloubní látky","unit":"mg","order":850,"special":"anticoagulant"},"acerola_extract":{"label":"Extrakt z aceroly","group":"Rostlinné extrakty a další látky","unit":"mg","order":590},"boswellia":{"label":"Extrakt z boswellie 10:1","group":"Kolageny a kloubní látky","unit":"mg","order":860},"boswellic_acids":{"label":"Kyseliny boswellové","group":"Kolageny a kloubní látky","unit":"mg","order":870},"hyaluronic_acid":{"label":"Kyselina hyaluronová","group":"Kolageny a kloubní látky","unit":"mg","order":880},"turmeric":{"label":"Extrakt z kurkumy 4:1","group":"Kolageny a kloubní látky","unit":"mg","order":890,"special":"anticoagulant"},"bioperine":{"label":"BioPerine®","group":"Kolageny a kloubní látky","unit":"mg","order":900,"special":"medication"},"piperine":{"label":"Piperin","group":"Kolageny a kloubní látky","unit":"mg","order":910,"special":"medication"},"keratin":{"label":"Keratin","group":"Kolageny a kloubní látky","unit":"mg","order":920}});
  const PRODUCTS = Object.freeze([{"id":"sleep-gummies","name":"Gumoví medvídci Kvalitní spánek","url":"/p/gumovi-medvidci-kvalitni-spanek","category":"Gummies","form":"gummies","summary":"Bezcukrové gummies pro večerní rutinu bez melatoninu.","package":"60 medvídků","audience":"adult","doses":[{"id":"1","label":"1 medvídek","multiplier":1,"default":false},{"id":"2","label":"2 medvídci","multiplier":2,"default":true}],"amounts":{"griffonia":20,"zinc":5,"lemon_balm":15,"chamomile":15,"b6":0.35},"warnings":["Při užívání antidepresiv, léků ovlivňujících serotonin nebo sedativ konzultujte kombinaci s lékařem nebo lékárníkem."],"tags":["Vegan","Halal","Bez cukru","Bez lepku"]},{"id":"skin-30-gummies","name":"Gumoví medvídci Krásná a zdravá pleť 30+","url":"/p/gumovi-medvidci-krasna-a-zdrava-plet-30","category":"Gummies","form":"gummies","summary":"Antioxidační a vitaminová kombinace zaměřená na pleť.","package":"60 medvídků","audience":"adult","doses":[{"id":"1","label":"1 medvídek","multiplier":1,"default":false},{"id":"2","label":"2 medvídci","multiplier":2,"default":true}],"amounts":{"pine_bark":750,"grape_seed":650,"vitamin_c":40,"coq10":5,"b5":3,"selenium":27.5,"vitamin_d":5},"warnings":[],"tags":["Vegan","Bez lepku"]},{"id":"hsn-gummies","name":"Gumoví medvídci Zdravé vlasy, kůže a nehty","url":"/p/gumovi-medvidci-zdrave-vlasy-kuze-a-nehty","category":"Gummies","form":"gummies","summary":"Multivitaminové gummies se zinkem, selenem a biotinem.","package":"60 medvídků","audience":"adult","doses":[{"id":"1","label":"1 medvídek","multiplier":1,"default":false},{"id":"2","label":"2 medvídci","multiplier":2,"default":true}],"amounts":{"vitamin_c":40,"zinc":5,"selenium":27.5,"vitamin_e":6,"vitamin_d":2.5,"vitamin_a":400,"b6":0.7,"biotin":75},"warnings":[],"tags":["Vegan","Halal","Bez lepku"]},{"id":"kids-omega-multi","name":"Gumoví medvídci Omega 3 & Multivitamin pro děti","url":"/p/gumovi-medvidci-omega-3-multivitamin-pro-deti","category":"Gummies","form":"gummies","summary":"Dětská kombinace omega-3 z lněného oleje a vitaminů od 3 let.","package":"30 medvídků","audience":"child","doses":[{"id":"1","label":"1 medvídek","multiplier":1,"default":true},{"id":"2","label":"2 medvídci","multiplier":2,"default":false}],"amounts":{"omega3_plant":100,"vitamin_c":60,"niacin":8,"vitamin_e":6,"b5":6,"b12":2.5,"b6":1.4,"vitamin_a":400,"vitamin_d":2.5},"warnings":["Pro dítě vždy respektujte dávkování podle věku a další doplňky konzultujte s pediatrem."],"tags":["Bez lepku"]},{"id":"active-brain-gummies","name":"Gumoví medvídci Aktivní mozek","url":"/p/gumovi-medvidci-aktivni-mozek","category":"Gummies","form":"gummies","summary":"Gummies s vitaminy skupiny B, železem, houbami a zeleným čajem.","package":"60 medvídků","audience":"adult","doses":[{"id":"1","label":"1 medvídek","multiplier":1,"default":false},{"id":"2","label":"2 medvídci","multiplier":2,"default":true}],"amounts":{"b1":0.55,"b5":2.5,"b6":0.7,"b12":1.25,"iron":3,"lions_mane":125,"cordyceps":50,"ginseng":40,"green_tea":25},"warnings":["Obsahuje extrakt ze zeleného čaje a ženšen; při citlivosti na stimulanty nebo užívání léků zkontrolujte vhodnost kombinace."],"tags":["Vegan"]},{"id":"preworkout-gummies","name":"Gumoví medvídci Nakopávač – Pre-workout","url":"/p/gumovi-medvidci-nakopavac-preworkout","category":"Gummies","form":"gummies","summary":"Předtréninkové gummies s citrulinem, taurinem, zeleným čajem a kofeinem.","package":"60 medvídků","audience":"adult","doses":[{"id":"1","label":"1 medvídek","multiplier":1,"default":false},{"id":"2","label":"2 medvídci","multiplier":2,"default":false},{"id":"3","label":"3 medvídci","multiplier":3,"default":true}],"amounts":{"l_citrulline":200,"taurine":100,"green_tea":20,"caffeine":5,"niacin":0.75,"b6":0.35},"warnings":["Obsahuje kofein. Započítejte také kávu, energetické nápoje, čaj a další zdroje kofeinu."],"tags":["Bez lepku"]},{"id":"acv-gummies","name":"Gumoví medvídci Jablečný ocet + chrom + vitamín C","url":"/p/gumovi-medvidci-na-hubnuti-traveni-detox","category":"Gummies","form":"gummies","summary":"Gummies s jablečným octem, vitaminem C a chromem.","package":"60 medvídků","audience":"adult","doses":[{"id":"1","label":"1 medvídek","multiplier":1,"default":true}],"amounts":{"apple_cider_vinegar":500,"vitamin_c":20,"chromium":6},"warnings":["Při diabetu nebo užívání léků ovlivňujících glykemii konzultujte kombinaci s lékařem."],"tags":["Vegan","Halal","Bez lepku"]},{"id":"relax-gummies","name":"Gumoví medvídci Pohodička – Relax","url":"/p/gumovi-medvidci-pohodicka-relax","category":"Gummies","form":"gummies","summary":"Kombinace meduňky, L-theaninu, heřmánku, vitaminu E a B6.","package":"60 medvídků","audience":"adult","doses":[{"id":"1","label":"1 medvídek","multiplier":1,"default":false},{"id":"2","label":"2 medvídci","multiplier":2,"default":true}],"amounts":{"lemon_balm":22.5,"l_theanine":15,"vitamin_e":6,"chamomile":5,"b6":0.7},"warnings":["Při současném užívání sedativ nebo léků na spánek konzultujte kombinaci s odborníkem."],"tags":["Vegan","Halal","Bez lepku"]},{"id":"mood-gummies","name":"Gumoví medvídci Dobrá náladička","url":"/p/gumovi-medvidci-dobra-naladicka","category":"Gummies","form":"gummies","summary":"Adaptogenní kombinace L-theaninu, ašvagandy, rozchodnice a vitaminů B.","package":"60 medvídků","audience":"adult","doses":[{"id":"1","label":"1 medvídek","multiplier":1,"default":false},{"id":"2","label":"2 medvídci","multiplier":2,"default":true}],"amounts":{"l_theanine":44,"ashwagandha":50,"rhodiola":25,"niacin":4,"b6":0.43,"b2":0.37,"b1":0.3,"b12":0.3},"warnings":["Ašvagandu a rozchodnici konzultujte při onemocnění štítné žlázy, autoimunitním onemocnění, jaterních potížích, těhotenství, kojení nebo při užívání léků."],"tags":["Vegan","Halal","Bez lepku"]},{"id":"probiotic-gummies","name":"Gumoví medvídci Zdravá střevní mikroflóra","url":"/p/gumovi-medvidci-zdrava-strevni-mikroflora","category":"Gummies","form":"gummies","summary":"Probiotické gummies s Bacillus coagulans a vitaminem C.","package":"60 medvídků","audience":"adult","doses":[{"id":"1","label":"1 medvídek","multiplier":1,"default":true}],"amounts":{"bacillus_coagulans":1,"vitamin_c":40},"warnings":[],"tags":["Bez cukru","Bez lepku"]},{"id":"immunity-gummies","name":"Gumoví medvídci Silná imunita","url":"/p/gumovi-medvidci-silna-imunita","category":"Gummies","form":"gummies","summary":"Vitamin C, zinek, selen a vitamin B6 v gummies.","package":"60 medvídků","audience":"adult","doses":[{"id":"1","label":"1 medvídek","multiplier":1,"default":false},{"id":"2","label":"2 medvídci","multiplier":2,"default":true}],"amounts":{"vitamin_c":80,"zinc":2,"selenium":11,"b6":0.3},"warnings":[],"tags":["Vegan","Halal","Bez lepku"]},{"id":"multivitamin-gummies","name":"Gumoví medvídci Multivitamin","url":"/p/gumovi-medvidci-multivitamin","category":"Gummies","form":"gummies","summary":"Široká kombinace vitaminů s jódem a biotinem.","package":"60 medvídků","audience":"adult","doses":[{"id":"1","label":"1 medvídek","multiplier":1,"default":false},{"id":"2","label":"2 medvídci","multiplier":2,"default":true}],"amounts":{"vitamin_c":40,"vitamin_e":6.7,"b12":2,"b5":1.5,"b6":0.5,"vitamin_a":300,"folate":120,"biotin":30,"iodine":20,"inositol":10,"vitamin_d":5},"warnings":[],"tags":["Bez lepku"]},{"id":"biotin-gummies","name":"Gumoví medvídci Biotin 5 mg","url":"/p/gumovi-medvidci-biotin","category":"Gummies","form":"gummies","summary":"Vysokodávkový biotin ve formě gummies.","package":"60 medvídků","audience":"adult","doses":[{"id":"1","label":"1 medvídek","multiplier":1,"default":true}],"amounts":{"biotin":5000},"warnings":["Vysoké dávky biotinu mohou zkreslit některé laboratorní testy. Informujte lékaře a laboratoř před odběrem."],"tags":["Vegan","Halal","Bez lepku"]},{"id":"magnesium-bisglycinate","name":"Hořčík bisglycinát + vitamín B6 P5P","url":"/p/horcik-chelat-bisglycinat-vitamin-b6-p5p-doplnek-stravy","category":"Kapsle a softgely","form":"capsules","summary":"Hořčík v bisglycinátové formě s aktivní formou vitaminu B6.","package":"90 kapslí","audience":"adult","doses":[{"id":"2","label":"2 kapsle","multiplier":2,"default":true},{"id":"3","label":"3 kapsle","multiplier":3,"default":false}],"amounts":{"magnesium":100,"b6":1.4,"acacia_fiber":95},"warnings":[],"tags":["Vegan","Bez lepku","Bez přidaných glutamátů"]},{"id":"iron-c-b12-b9","name":"Vitamín C + železo + B12 + B9","url":"/p/vitamin-c-zelezo-b12-b9-kyselina-listova-doplnek-stravy","category":"Kapsle a softgely","form":"capsules","summary":"Koncentrovaná kapsle s železem, vitaminem C, B12 a folátem.","package":"60 kapslí","audience":"adult","doses":[{"id":"1","label":"1 kapsle","multiplier":1,"default":true}],"amounts":{"vitamin_c":100,"iron":20,"b12":50,"folate":200,"acacia_fiber":130},"warnings":["Železo neužívejte dlouhodobě bez znalosti potřeby nebo laboratorních hodnot. Při léčbě a v těhotenství konzultujte dávku s lékařem."],"tags":["Vegan","Bez lepku","Bez přidaných glutamátů"]},{"id":"zinc-bisglycinate","name":"Zinek chelát 25 mg","url":"/p/zinek-chelat-15-mg-bisglycinat-doplnek-stravy","category":"Kapsle a softgely","form":"capsules","summary":"Jedna kapsle obsahuje 25 mg zinku v chelátové formě.","package":"60 kapslí","audience":"adult","doses":[{"id":"1","label":"1 kapsle","multiplier":1,"default":true}],"amounts":{"zinc":25,"acacia_fiber":240},"warnings":["Při kombinování s dalšími zdroji zinku nebo při dlouhodobém užívání zkontrolujte celkový příjem s odborníkem."],"tags":["Vegan","Bez lepku","Bez přidaných glutamátů"]},{"id":"vitamin-d3-k2","name":"Vitamín D3 + K2 MK-7","url":"/p/vitamin-d3-2000-iu-doplnek-stravy","category":"Kapsle a softgely","form":"capsules","summary":"Vitamín D3 2000 IU a K2 MK-7 v jedné kapsli.","package":"60 kapslí","audience":"adult","doses":[{"id":"1","label":"1 kapsle","multiplier":1,"default":true}],"amounts":{"vitamin_d":50,"vitamin_k2":75,"acacia_fiber":260},"warnings":["Vitamín K může interagovat s warfarinem a dalšími antagonisty vitaminu K. Změnu příjmu konzultujte s ošetřujícím lékařem."],"tags":["Vegan","Bez lepku","Bez přidaných glutamátů"]},{"id":"green-mix","name":"Zelený mix 450 mg","url":"/p/zeleny-mix-450-mg-bio","category":"Kapsle a softgely","form":"capsules","summary":"Směs spiruliny, chlorelly, zeleného ječmene a moringy.","package":"90 kapslí","audience":"adult","doses":[{"id":"1","label":"1 kapsle","multiplier":1,"default":false},{"id":"2","label":"2 kapsle","multiplier":2,"default":true},{"id":"3","label":"3 kapsle","multiplier":3,"default":false}],"amounts":{"spirulina":112.5,"chlorella":112.5,"green_barley":112.5,"moringa":112.5,"acacia_fiber":150},"warnings":[],"tags":["Vegan","Bez lepku","Bez přidaných glutamátů"]},{"id":"omega3-softgels","name":"Omega 3 – EPA + DHA","url":"/p/omega-3-mastne-kyseliny-300-mg-epa-220-mg-dha-doplnek-stravy","category":"Kapsle a softgely","form":"softgels","summary":"Rybí olej se standardizovaným obsahem EPA a DHA.","package":"60 softgelů","audience":"adult","doses":[{"id":"1","label":"1 softgel","multiplier":1,"default":false},{"id":"2","label":"2 softgely","multiplier":2,"default":true}],"amounts":{"fish_oil":1000,"omega3":550,"epa":330,"dha":220},"warnings":["Při léčbě ovlivňující srážlivost krve, před operací nebo při poruše srážlivosti konzultujte omega-3 s lékařem."],"tags":["Bez lepku"]},{"id":"magnesium-malate-potassium","name":"Hořčík malát + draslík","url":"/p/horcik-malat-draslik","category":"Kapsle a softgely","form":"capsules","summary":"Kombinace hořčíku v malátové formě a draslíku.","package":"90 kapslí","audience":"adult","doses":[{"id":"2","label":"2 kapsle","multiplier":1,"default":true}],"amounts":{"magnesium":170,"potassium":200},"warnings":["Při onemocnění ledvin nebo při užívání léků zvyšujících draslík konzultujte kombinaci s lékařem."],"tags":["Vegan","Bez lepku","Bez přidaných glutamátů"]},{"id":"joint-collagen","name":"Kolagen na klouby","url":"/p/kolagen-na-klouby","category":"Kolageny","form":"powder","summary":"Komplexní kloubní výživa s kolagenem, glukosaminem, MSM, chondroitinem, D3 a K2.","package":"30 dávek","audience":"adult","doses":[{"id":"1","label":"1 denní dávka","multiplier":1,"default":true}],"amounts":{"bovine_collagen":8000,"glucosamine":1500,"msm":1500,"chondroitin":1000,"acerola_extract":589,"vitamin_c":100,"boswellia":300,"boswellic_acids":210,"hyaluronic_acid":100,"turmeric":50,"vitamin_k2":75,"vitamin_d":50,"manganese":1,"copper":500,"bioperine":1.06,"piperine":1},"warnings":["Obsahuje vitamin K2, glukosamin, chondroitin, kurkumu a piperin. Při užívání léků, zejména na srážlivost krve, konzultujte kombinaci s lékařem."],"tags":["Bez lepku","Bez přidaných glutamátů"]},{"id":"beauty-collagen","name":"Beauty kolagen","url":"/p/beauty-kolagen","category":"Kolageny","form":"powder","summary":"Rybí kolagen s MSM, vitaminem C, keratinem, kyselinou hyaluronovou a beauty mikronutrienty.","package":"30 dávek","audience":"adult","doses":[{"id":"1","label":"1 denní dávka","multiplier":1,"default":true}],"amounts":{"fish_collagen":5000,"msm":1000,"acerola_extract":589,"vitamin_c":100,"keratin":500,"hyaluronic_acid":200,"coq10":50,"zinc":10,"vitamin_e":12,"selenium":30,"biotin":150},"warnings":["Obsahuje rybí kolagen. Při alergii na ryby výrobek neužívejte."],"tags":["Bez lepku","Bez přidaných glutamátů"]}]);
  const PRESETS = Object.freeze([{"id":"bundle-sleep","name":"Balíček Kvalitní spánek","products":["magnesium-bisglycinate","sleep-gummies"]},{"id":"bundle-hsn","name":"Balíček Zdravé vlasy, nehty a pokožka – gummies","products":["hsn-gummies","biotin-gummies"]},{"id":"bundle-digestion","name":"Balíček Trávení & střevní mikroflóra","products":["acv-gummies","probiotic-gummies"]},{"id":"bundle-zinc-biotin","name":"Balíček Zinek + Biotin","products":["zinc-bisglycinate","biotin-gummies"]},{"id":"bundle-good-mood","name":"Balíček Dobrá náladička","products":["magnesium-bisglycinate","mood-gummies"]},{"id":"bundle-mental","name":"Balíček Mentální výkon 2.0","products":["active-brain-gummies","sleep-gummies","magnesium-bisglycinate"]},{"id":"bundle-sport","name":"Balíček Sport","products":["magnesium-bisglycinate","zinc-bisglycinate","omega3-softgels","preworkout-gummies"]},{"id":"bundle-immunity-capsules","name":"Balíček Imunita – kapsle","products":["vitamin-d3-k2","zinc-bisglycinate","magnesium-bisglycinate","omega3-softgels"]},{"id":"bundle-vitality","name":"Balíček Vitalita","products":["magnesium-bisglycinate","vitamin-d3-k2","omega3-softgels"]},{"id":"bundle-immunity-mixed","name":"Balíček Imunita – kapsle + gummies","products":["magnesium-bisglycinate","vitamin-d3-k2","omega3-softgels","immunity-gummies"]}]);
  const PRODUCT_MAP = new Map(PRODUCTS.map(function (p) { return [p.id, p]; }));
  const pageCache = new Map();
  let instanceNo = 0;

  const SPECIAL_WARNINGS = Object.freeze({
    vitamin_k: 'Vybraná kombinace obsahuje vitamin K2. Při užívání warfarinu nebo jiných antagonistů vitaminu K neměňte příjem bez domluvy s ošetřujícím lékařem.',
    biotin: 'Biotin, zejména ve vysokých dávkách, může zkreslit některé laboratorní testy. Před odběrem informujte lékaře a laboratoř o užívaných doplňcích.',
    potassium: 'Kombinace obsahuje draslík. Při onemocnění ledvin nebo užívání léků zvyšujících draslík je nutná konzultace s lékařem.',
    iron: 'Kombinace obsahuje železo. Dlouhodobé užívání koncentrovaného železa má vycházet ze skutečné potřeby a případně laboratorních hodnot.',
    zinc: 'Celková denní dávka zinku je nejméně 25 mg. Při dlouhodobém užívání nebo dalších zdrojích zinku zkontrolujte kombinaci s odborníkem.',
    omega3: 'Kombinace obsahuje rybí olej nebo omega-3. Při léčbě ovlivňující srážlivost krve, poruše srážlivosti nebo před operací konzultujte užívání s lékařem.',
    serotonin: 'Kombinace obsahuje griffonii jako zdroj 5-HTP. Nekombinujte ji bez odborné konzultace s antidepresivy nebo dalšími přípravky ovlivňujícími serotonin.',
    sedative: 'Kombinace obsahuje látky používané ve večerní nebo relaxační rutině. Při současném užívání sedativ či léků na spánek ověřte kombinaci s odborníkem.',
    stimulant: 'Kombinace obsahuje stimulující rostlinné extrakty. Zvažte také další zdroje stimulantů a užívané léky.',
    caffeine: 'Kombinace obsahuje kofein. Do celkového denního příjmu patří také káva, čaj, energetické nápoje a další zdroje.',
    glucose: 'Při diabetu nebo užívání léků ovlivňujících glykemii konzultujte přípravky s jablečným octem a chromem s lékařem.',
    ashwagandha: 'Ašvagandu konzultujte při onemocnění štítné žlázy, autoimunitním onemocnění, jaterních potížích, těhotenství, kojení nebo při užívání léků.',
    anticoagulant: 'Kombinace obsahuje látky, u kterých je vhodná zvýšená opatrnost při léčbě ovlivňující srážlivost krve.',
    medication: 'Kombinace obsahuje piperin/BioPerine®, který může ovlivňovat vstřebávání některých léčiv. Při pravidelné medikaci ověřte vhodnost s lékárníkem nebo lékařem.'
  });

  const CSS_TEXT = ":where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) {\n  --mbs-ink: #172820;\n  --mbs-green: #15362b;\n  --mbs-gold: #dbc442;\n  --mbs-gold-soft: #f9f6e8;\n  --mbs-paper: #fff;\n  --mbs-neutral: #f5f6f5;\n  --mbs-white: #fff;\n  --mbs-line: #dce2de;\n  --mbs-muted: #526158;\n  --mbs-cart: #2dbd69;\n  --mbs-cart-hover: #27ae60;\n  --mbs-cart-active: #229e56;\n  --mbs-gold-hover: #e5d05d;\n  --mbs-price: #145633;\n  --mbs-signal: #216747;\n  --mbs-signal-soft: #e8f2ea;\n  --mbs-danger: #9c362d;\n  --mbs-danger-soft: #fceeea;\n  --mbs-radius: 14px;\n  --mbs-control-radius: 8px;\n  --mbs-type: Arial, Helvetica, sans-serif;\n  --mbs-heading-lg: clamp(2.15rem, 4.1vw, 3.4rem);\n  --mbs-heading-md: clamp(1.6rem, 3vw, 2.45rem);\n  --mbs-price-size: clamp(1.18rem, 1.8vw, 1.55rem);\n  --mbs-safe-bottom: max(.45rem, env(safe-area-inset-bottom, 0px));\n}\n\nbody:has(.cookies.CA:not(.hidden):not([hidden]):not(.d-none):not([aria-hidden=\"true\"]), .cookies-modal.show)\n  :where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) {\n  --mbs-dock-position: static;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-icon {\n  width: 1.15em;\n  height: 1.15em;\n  flex: none;\n  display: inline-block;\n  vertical-align: middle;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter) {\n  min-height: 44px;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n  background: var(--mbs-white);\n  color: var(--mbs-ink);\n  padding: .6rem .88rem;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: .5rem;\n  font: 700 .935rem/1.2 var(--mbs-type);\n  text-decoration: none;\n  cursor: pointer;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary {\n  background: var(--mbs-gold);\n  border-color: var(--mbs-gold);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase {\n  background: var(--mbs-cart);\n  border-color: var(--mbs-cart);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter):hover { border-color: var(--mbs-signal); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary:hover:not(:disabled) { background: var(--mbs-gold-hover); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase:hover:not(:disabled) { background: var(--mbs-cart-hover); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--purchase:active:not(:disabled) { background: var(--mbs-cart-active); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button--primary:active:not(:disabled) { background: #d4bb35; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-button:not(.mbs-button--primary, .mbs-button--purchase):active:not(:disabled) { background: var(--mbs-neutral); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter):is(:disabled,[aria-disabled=\"true\"]) {\n  color: var(--mbs-muted);\n  background: var(--mbs-neutral);\n  border-color: var(--mbs-line);\n  cursor: default;\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-button, .mbs-tab, .mbs-filter, .mbs-choice, .mbs-input, .mbs-scroll):focus-visible {\n  outline: 2px solid var(--mbs-signal);\n  outline-offset: 3px;\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-tab[aria-selected=\"true\"], .mbs-filter[aria-pressed=\"true\"], .mbs-choice[aria-pressed=\"true\"]) {\n  border-color: var(--mbs-green);\n  background: var(--mbs-signal-soft);\n  color: var(--mbs-green);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-input {\n  width: 100%;\n  min-height: 44px;\n  padding: .65rem .82rem;\n  font: 1rem/1.3 var(--mbs-type);\n  color: var(--mbs-ink);\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) :is(.mbs-surface, .mbs-product, .mbs-choice) {\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n  color: var(--mbs-ink);\n}\n\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-choice { min-height: 64px; padding: .8rem 1rem; text-align: left; font: inherit; cursor: pointer; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-notice { padding: .84rem 1rem; color: var(--mbs-green); background: var(--mbs-signal-soft); border-radius: var(--mbs-control-radius); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-notice--error { color: var(--mbs-danger); background: var(--mbs-danger-soft); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-empty { padding: 1rem; background: var(--mbs-neutral); border: 1px dashed var(--mbs-line); border-radius: var(--mbs-radius); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-switch { display: inline-flex; gap: .6rem; min-height: 44px; align-items: center; cursor: pointer; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-switch input { accent-color: var(--mbs-signal); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-progress { display: block; width: 100%; height: .75rem; accent-color: var(--mbs-gold); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-price { color: var(--mbs-price); font-size: var(--mbs-price-size); font-weight: 750; font-variant-numeric: tabular-nums; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-mobile-panel {\n  padding: .6rem .7rem;\n  color: var(--mbs-ink);\n  background: var(--mbs-white);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-scroll { max-width: 100%; overflow: auto; overscroll-behavior-inline: contain; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table { width: 100%; border-collapse: separate; border-spacing: 0; color: var(--mbs-ink); background: var(--mbs-white); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table :is(th, td) { padding: .65rem .78rem; border-block-end: 1px solid var(--mbs-line); text-align: start; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-table thead th { background: var(--mbs-neutral); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-dialog { max-width: min(calc(100% - 2rem), 32rem); padding: 1.4rem; border: 1px solid var(--mbs-line); border-radius: var(--mbs-radius); color: var(--mbs-ink); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-dialog::backdrop { background: #18282073; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading { display: inline-flex; align-items: center; gap: .55rem; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading::before { content: \"\"; width: .9rem; height: .9rem; border: 2px solid var(--mbs-line); border-top-color: var(--mbs-signal); border-radius: 50%; animation: mbs-turn .85s linear infinite; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-chip {\n  display: inline-grid; place-items: center; flex: none; width: 3rem; height: 3rem;\n  border-radius: .65rem; background: var(--mbpg-icon-bg, var(--mbs-neutral));\n}\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon { display: block; width: 2rem; height: 2rem; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-fill { fill: var(--mbpg-icon-fill,#73a785); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-fill2 { fill: var(--mbpg-icon-fill2,#c8ddce); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent { fill: var(--mbpg-icon-accent,var(--mbs-gold)); stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 1.2; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent-fill { fill: var(--mbpg-icon-accent,var(--mbs-gold)); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-paper { fill: white; opacity: .92; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-line { fill: none; stroke: var(--mbpg-icon-line,#3c704d); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-line-fill { fill: var(--mbpg-icon-line,#3c704d); }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon :is(.mbpg__art-accent-line, .mbpg__art-danger-line, .mbpg__art-paper-line, .mbpg__art-success-line) { fill: none; stroke-linecap: round; stroke-linejoin: round; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-accent-line { stroke: var(--mbpg-icon-accent,var(--mbs-gold)); stroke-width: 3; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-danger-line { stroke: var(--mbpg-icon-danger,#c94f4f); stroke-width: 5; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-paper-line { stroke: white; stroke-width: 5; }\n:where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-theme-icon .mbpg__art-success-line { stroke: var(--mbs-signal); stroke-width: 4; }\n@keyframes mbs-turn { to { transform: rotate(1turn); } }\n@media (prefers-reduced-motion: reduce) {\n  :where(.mbpc, .mbpg, .mbs-tool, .mbs-demo) .mbs-loading::before { animation: none; }\n}\n\n.mbs-catalog-tool {\n  --mbpc-column: 11.5rem;\n  --mbpc-attribute: 10.25rem;\n  container: mbpc-frame / inline-size;\n  max-width: 76rem;\n  margin: clamp(1rem, 3vw, 2rem) auto 3rem;\n  color: var(--mbs-ink);\n  font: 400 1rem/1.53 var(--mbs-type);\n}\n\n.mbs-catalog-tool, .mbs-catalog-tool *, .mbs-catalog-tool *::before, .mbs-catalog-tool *::after { box-sizing: border-box; }\n.mbs-catalog-tool :is(h2,h3,h4,p) { font-family: var(--mbs-type) !important; text-align: start !important; }\n.mbs-catalog-tool :is(h3,h4) { color: var(--mbs-ink) !important; }\n.mbs-catalog-tool :is(button,input,select) { font-family: var(--mbs-type); }\n.mbs-catalog-tool :is(a,button,input,select,[tabindex]):focus-visible {\n  outline: 2px solid var(--mbs-signal) !important;\n  outline-offset: 3px;\n}\n.mbs-catalog-tool .mbs-catalog__hero :focus-visible { outline-color: var(--mbs-gold) !important; }\n\n.mbs-catalog-tool .mbs-catalog__shell {\n  background: var(--mbs-paper);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n}\n\n.mbs-catalog-tool .mbs-catalog__hero {\n  padding: clamp(1.2rem, 2.45vw, 2.3rem) clamp(1.1rem, 4.55vw, 3.8rem);\n  border-radius: calc(var(--mbs-radius) - 1px) calc(var(--mbs-radius) - 1px) 0 0;\n  background: var(--mbs-green);\n  color: #fff;\n}\n.mbs-catalog-tool .mbs-catalog__hero-layout {\n  display: grid;\n  grid-template-columns: minmax(0, 1.16fr) minmax(14rem, .84fr);\n  align-items: center;\n  gap: clamp(1.2rem, 4vw, 3.5rem);\n}\n.mbs-catalog-tool .mbs-catalog__hero-copy { min-width: 0; }\n.mbs-catalog-tool .mbs-catalog__title {\n  margin: 0;\n  color: #fff !important;\n  -webkit-text-fill-color: #fff;\n  font-size: clamp(2.35rem, 5vw, 3.55rem) !important;\n  font-weight: 750 !important;\n  line-height: 1.03 !important;\n  letter-spacing: -.045em;\n  text-wrap: balance;\n}\n.mbs-catalog-tool .mbs-catalog__lead {\n  max-width: 53ch;\n  margin: .72rem 0 1rem;\n  color: #e8eee8 !important;\n  font-size: clamp(1rem, 1.45vw, 1.14rem);\n}\n.mbs-catalog-tool .mbs-catalog__hero-actions { display: flex; align-items: center; gap: .55rem .85rem; flex-wrap: wrap; }\n.mbs-catalog-tool .mbs-catalog__privacy {\n  margin: 0;\n  color: #d3e2d7 !important;\n  font-size: .79rem;\n}\n.mbs-catalog-tool .mbs-catalog__hero-products {\n  min-width: 0;\n  display: grid;\n  grid-template-columns: repeat(3,minmax(0,1fr));\n  align-items: center;\n  gap: clamp(.1rem, .45vw, .4rem);\n  padding: clamp(.2rem, .65vw, .55rem) clamp(.28rem, .7vw, .62rem);\n  border-bottom: 3px solid var(--mbs-gold);\n  border-radius: .75rem;\n  background: #fff;\n  isolation: isolate;\n}\n.mbs-catalog-tool .mbs-catalog__hero-pack {\n  display: grid;\n  place-items: center;\n  aspect-ratio: 1;\n  min-width: 0;\n  padding: 0;\n}\n.mbs-catalog-tool .mbs-catalog__hero-pack:nth-child(2) { transform: translateY(-.12rem); }\n.mbs-catalog-tool .mbs-catalog__hero-pack img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  mix-blend-mode: multiply;\n}\n\n\n.mbs-catalog-tool .mbs-catalog__section-title {\n  margin: 0 0 .75rem;\n  line-height: 1.13 !important;\n  font-size: 1.25rem !important;\n  font-weight: 750 !important;\n  letter-spacing: -.023em;\n}\n.mbs-catalog-tool .mbs-catalog__section-title--catalog {\n  margin-top: 1.75rem;\n  font-size: clamp(1.65rem, 2.8vw, 2.45rem) !important;\n}\n.mbs-catalog-tool .mbs-catalog__section-note {\n  margin: -.25rem 0 1rem;\n  color: var(--mbs-muted);\n  font-size: .915rem;\n}\n.mbs-catalog-tool .mbs-catalog__presets { display: flex; flex-wrap: wrap; gap: .45rem; }\n.mbs-catalog-tool .mbs-catalog__preset {\n  min-height: 39px;\n  padding: .5rem .75rem;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-control-radius);\n  background: #fff;\n  color: var(--mbs-ink);\n  font-size: .8rem;\n  line-height: 1.2;\n  font-weight: 700;\n  cursor: pointer;\n}\n.mbs-catalog-tool .mbs-catalog__preset:hover { background: var(--mbs-gold-soft); border-color: var(--mbs-gold); }\n.mbs-catalog-tool .mbs-catalog__filters {\n  display: grid;\n  grid-template-columns: minmax(12rem, 1.35fr) repeat(3,minmax(0,1fr));\n  gap: .6rem;\n  padding: .9rem;\n  background: var(--mbs-neutral);\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n}\n.mbs-catalog-tool .mbs-catalog__field { min-width: 0; }\n.mbs-catalog-tool .mbs-catalog__field label { display: block; margin-bottom: .23rem; color: var(--mbs-ink); font-size: .75rem; font-weight: 700; }\n.mbs-catalog-tool .mbs-catalog__search-box { position: relative; }\n.mbs-catalog-tool .mbs-catalog__search-box .mbs-icon { position: absolute; inset: .82rem auto auto .68rem; color: var(--mbs-muted); pointer-events: none; }\n.mbs-catalog-tool :is(.mbs-catalog__input,.mbs-catalog__select) {\n  display: block;\n  width: 100%;\n  min-width: 0;\n  min-height: 44px;\n  padding: .55rem .65rem;\n  border: 1px solid #b9c3ba;\n  border-radius: var(--mbs-control-radius);\n  background: #fff;\n  color: var(--mbs-ink);\n  font-size: 1rem;\n}\n.mbs-catalog-tool .mbs-catalog__search-box .mbs-catalog__input { padding-inline-start: 2rem; }\n.mbs-catalog-tool .mbs-catalog__catalog-head {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: .55rem;\n  margin: .55rem 0 .35rem;\n  color: var(--mbs-muted);\n  font-size: .84rem;\n}\n.mbs-catalog-tool .mbs-catalog__clear-filters {\n  padding: .5rem .05rem;\n  border: 0;\n  background: transparent;\n  color: var(--mbs-green);\n  font-size: .84rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n\n.mbs-catalog-tool .mbs-catalog__grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%,12.25rem), 1fr));\n  gap: .75rem;\n}\n.mbs-catalog-tool .mbs-catalog__card {\n  display: grid;\n  grid-template-rows: auto 1fr;\n  min-width: 0;\n  padding: .55rem;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n  background: #fff;\n}\n.mbs-catalog-tool .mbs-catalog__card--selected { border-color: var(--mbs-signal); background: #f3f8f2; }\n.mbs-catalog-tool .mbs-catalog__card-media {\n  position: relative;\n  min-width: 0;\n  display: grid;\n  place-items: center;\n  min-height: 7rem;\n  padding: .2rem;\n  border-radius: .58rem;\n  background: #f8f5eb;\n}\n.mbs-catalog-tool .mbs-catalog__card-image {\n  display: block;\n  width: min(100%, 9rem);\n  height: auto;\n  aspect-ratio: 1;\n  max-height: 9rem;\n  object-fit: contain;\n  border-radius: .34rem;\n}\n.mbs-catalog-tool .mbs-catalog__selected-mark {\n  position: absolute;\n  top: .38rem;\n  right: .38rem;\n  display: inline-flex;\n  align-items: center;\n  gap: .2rem;\n  padding: .22rem .42rem;\n  border-radius: .35rem;\n  color: #fff;\n  background: var(--mbs-green);\n  font-size: .67rem;\n  font-weight: 700;\n}\n.mbs-catalog-tool .mbs-catalog__card-copy {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  padding: .58rem .25rem .25rem;\n}\n.mbs-catalog-tool .mbs-catalog__card-category { margin: 0 0 .23rem; color: var(--mbs-muted); font-size: .71rem; font-weight: 700; letter-spacing: .04em; }\n.mbs-catalog-tool .mbs-catalog__card-title { margin: 0; font-size: 1.03rem !important; line-height: 1.23 !important; font-weight: 750 !important; }\n.mbs-catalog-tool .mbs-catalog__card-summary { margin: .42rem 0 .55rem; color: var(--mbs-muted); font-size: .825rem; line-height: 1.45; }\n.mbs-catalog-tool .mbs-catalog__tags { display: flex; flex-wrap: wrap; gap: .26rem; margin: 0 0 .7rem; }\n.mbs-catalog-tool .mbs-catalog__tag {\n  padding: .15rem .37rem;\n  border-radius: .25rem;\n  background: var(--mbs-paper);\n  color: #4a544b;\n  font-size: .675rem;\n  line-height: 1.25;\n}\n.mbs-catalog-tool .mbs-catalog__tag--green { background: var(--mbs-signal-soft); color: var(--mbs-green); }\n.mbs-catalog-tool .mbs-catalog__offer {\n  display: flex;\n  gap: .35rem .65rem;\n  flex-wrap: wrap;\n  align-items: center;\n  min-height: 2.1rem;\n  margin-top: auto;\n  padding: .3rem 0;\n  border-top: 1px solid var(--mbs-line);\n  color: var(--mbs-muted);\n  font-size: .73rem;\n}\n.mbs-catalog-tool .mbs-catalog__offer strong { color: var(--mbs-price); font-size: var(--mbs-price-size); font-variant-numeric: tabular-nums; }\n.mbs-catalog-tool .mbs-catalog__availability { font-size: .72rem; color: var(--mbs-muted); }\n.mbs-catalog-tool .mbs-catalog__availability--in { color: var(--mbs-signal); font-weight: 700; }\n.mbs-catalog-tool .mbs-catalog__availability--out { color: var(--mbs-danger); font-weight: 700; }\n.mbs-catalog-tool .mbs-catalog__card-actions { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: .4rem; }\n.mbs-catalog-tool :is(.mbs-catalog__button,.mbs-catalog__select-product,.mbs-catalog__detail-link) {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: .36rem;\n  min-height: 43px;\n  padding: .5rem .75rem;\n  border: 1px solid #d9d4c6;\n  border-radius: var(--mbs-control-radius);\n  color: var(--mbs-green);\n  background: #fff;\n  font: 700 .86rem/1.2 var(--mbs-type);\n  text-align: center;\n  text-decoration: none;\n  cursor: pointer;\n}\n.mbs-catalog-tool :is(.mbs-catalog__button,.mbs-catalog__select-product,.mbs-catalog__detail-link):hover:not(:disabled) { border-color: var(--mbs-signal); }\n.mbs-catalog-tool .mbs-catalog__select-product { border-color: var(--mbs-green); }\n.mbs-catalog-tool .mbs-catalog__select-product--remove { background: var(--mbs-signal-soft); }\n.mbs-catalog-tool .mbs-catalog__detail-link { min-width: 42px; padding-inline: .5rem; }\n.mbs-catalog-tool :is(.mbs-catalog__button,.mbs-catalog__select-product):disabled { opacity: .48; cursor: default; }\n.mbs-catalog-tool .mbs-catalog__button--primary {\n  border-color: var(--mbs-gold);\n  background: var(--mbs-gold);\n  color: var(--mbs-ink);\n}\n.mbs-catalog-tool .mbs-catalog__button--primary:hover:not(:disabled) { background: #e6d15f; border-color: #e6d15f; }\n.mbs-catalog-tool .mbs-catalog__button--quiet { border-color: var(--mbs-line); background: #fff; }\n.mbs-catalog-tool .mbs-catalog__more { display: flex; justify-content: center; margin-top: 1rem; }\n.mbs-catalog-tool .mbs-catalog__empty { padding: 1.4rem; border: 1px dashed #c7cdbc; border-radius: var(--mbs-radius); background: #fff; color: var(--mbs-muted); }\n\n\n.mbs-catalog-tool .mbs-catalog__footnotes { margin-top: 1rem; padding: .85rem 1rem; border-left: 3px solid var(--mbs-gold); background: var(--mbs-neutral); color: var(--mbs-muted); font-size: .83rem; }\n.mbs-catalog-tool .mbs-catalog__footnotes p { margin: 0; }\n.mbs-catalog-tool .mbs-catalog__footnotes p + p { margin-top: .4rem; }\n\n\n.mbs-catalog-tool .mbs-catalog__hero-layout.is-text-only { grid-template-columns: minmax(0,1fr); }\n.mbs-catalog-tool :is(.mbs-catalog__content, .mbs-catalog__workspace) { min-width: 0; }\n.mbs-catalog-tool .mbs-catalog__content { padding: clamp(1rem, 3.4vw, 2.65rem); }\n.mbs-catalog-tool .mbs-catalog__workspace {\n  display: grid;\n  grid-template-columns: minmax(0,1fr) minmax(15rem, 19rem);\n  gap: clamp(1rem, 2.6vw, 2.25rem);\n  align-items: start;\n}\n.mbs-catalog-tool .mbs-catalog__workspace > * { min-width: 0; }\n.mbs-catalog-tool .mbs-catalog__profile {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: .75rem 1.4rem;\n  padding: .8rem 1rem;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n  background: var(--mbs-neutral);\n}\n.mbs-catalog-tool .mbs-catalog__profile small { display: block; color: var(--mbs-muted); font-size: .82rem; }\n.mbs-catalog-tool .mbs-catalog__segmented,\n.mbs-catalog-tool .mbs-catalog__tabs { display: flex; flex-wrap: wrap; gap: .45rem; }\n.mbs-catalog-tool .mbs-catalog__tabs { margin: .65rem 0 .85rem; }\n.mbs-catalog-tool .mbs-catalog__presets-section { margin: 1.65rem 0 1.25rem; }\n.mbs-catalog-tool .mbs-catalog__presets {\n  display: grid;\n  grid-template-columns: repeat(auto-fit,minmax(min(100%,13rem),1fr));\n  gap: .55rem;\n}\n.mbs-catalog-tool .mbs-catalog__preset {\n  display: grid;\n  grid-template-columns: auto minmax(0,1fr);\n  align-items: center;\n  justify-content: start;\n  gap: .55rem;\n  min-height: 60px;\n  padding: .53rem .65rem;\n  text-align: start;\n}\n.mbs-catalog-tool .mbs-catalog__preset .mbs-theme-chip { width: 2rem; height: 2rem; }\n.mbs-catalog-tool .mbs-catalog__preset .mbs-theme-icon { width: 1.55rem; height: 1.55rem; }\n.mbs-catalog-tool .mbs-catalog__preset small { display: block; padding-top: .16rem; color: var(--mbs-muted); font-weight: normal; font-size: .72rem; }\n.mbs-catalog-tool .mbs-catalog__section-title--catalog { margin-top: 0; }\n.mbs-catalog-tool .mbs-catalog__card-actions { margin-top: .24rem; }\n.mbs-catalog-tool .mbs-catalog__card-actions > * { min-width: 0; padding-inline: .5rem; }\n.mbs-catalog-tool :is(.mbs-catalog__card-title,.mbs-catalog__selected-name,.mbs-catalog__empty) { overflow-wrap: anywhere; }\n.mbs-catalog-tool .mbs-catalog__card-media { background-color: var(--mbs-neutral); }\n.mbs-catalog-tool .mbs-catalog__card-image { mix-blend-mode: multiply; }\n.mbs-catalog-tool .mbs-catalog__meta { color: var(--mbs-muted); font-size: .8rem; }\n.mbs-catalog-tool .mbs-catalog__summary {\n  position: sticky;\n  top: 1rem;\n  align-self: start;\n  scroll-margin-block: .7rem;\n}\n.mbs-catalog-tool .mbs-catalog__panel {\n  padding: 1rem;\n  border-top: 2px solid var(--mbs-gold);\n  background: var(--mbs-neutral);\n}\n.mbs-catalog-tool .mbs-catalog__selection-toggle { display: none; }\n.mbs-catalog-tool .mbs-catalog__selection-head { display: flex; align-items: flex-start; justify-content: space-between; gap: .45rem; margin-bottom: .65rem; }\n.mbs-catalog-tool .mbs-catalog__selection-head h2 { margin: 0; color: var(--mbs-green); font-size: 1.05rem !important; }\n.mbs-catalog-tool .mbs-catalog__selection-count { padding: .15rem .4rem; border-radius: .32rem; background: var(--mbs-white); color: var(--mbs-green); font-size: .82rem; font-weight: 750; white-space: nowrap; }\n.mbs-catalog-tool .mbs-catalog__selected-list { display: grid; gap: .4rem; }\n.mbs-catalog-tool .mbs-catalog__selected-item,\n.mbs-catalog-tool .mbs-catalog__selected-top {\n  display: grid;\n  grid-template-columns: 2.45rem minmax(0,1fr) auto;\n  gap: .45rem;\n  align-items: center;\n  min-width: 0;\n}\n.mbs-catalog-tool .mbs-catalog__selected-item { padding: .33rem .45rem; border: 1px solid var(--mbs-line); border-radius: var(--mbs-control-radius); background: var(--mbs-white); }\n.mbs-catalog-tool .mbs-catalog__selected-name { margin: 0; font-size: .84rem !important; line-height: 1.23 !important; }\n.mbs-catalog-tool .mbs-catalog__selected-image { display: block; width: 100%; aspect-ratio: 1; object-fit: contain; }\n.mbs-catalog-tool .mbs-catalog__remove { min-width: 44px; padding: 0; border-color: transparent; background: transparent; }\n.mbs-catalog-tool .mbs-catalog__panel-actions { display: grid; gap: .35rem; margin-top: .65rem; }\n.mbs-catalog-tool .mbs-catalog__panel-actions .mbs-button--purchase { font-size: 1rem; }\n.mbs-catalog-tool .mbs-catalog__notice { padding: .75rem .9rem; border-left: 3px solid var(--mbs-gold); border-radius: .38rem; background: var(--mbs-gold-soft); color: var(--mbs-ink); font-size: .9rem; }\n.mbs-catalog-tool .mbs-catalog__notice strong { display: block; }\n.mbs-catalog-tool .mbs-catalog__notice p { margin: 0; }\n.mbs-catalog-tool .mbs-catalog__notice a { color: var(--mbs-green); text-decoration: underline; }\n.mbs-catalog-tool .mbs-catalog__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n\n@container mbpc-frame (max-width: 62rem) {\n  .mbs-catalog-tool .mbs-catalog__filters { grid-template-columns: repeat(2,minmax(0,1fr)); }\n}\n@container mbpc-frame (max-width: 50rem) {\n  .mbs-catalog-tool .mbs-catalog__workspace { grid-template-columns: minmax(0,1fr); }\n  .mbs-catalog-tool .mbs-catalog__summary:not([data-expanded=\"true\"],[data-empty=\"true\"]) {\n    position: var(--mbs-dock-position,sticky);\n    top: auto;\n    bottom: var(--mbs-safe-bottom);\n    z-index: 4;\n  }\n  .mbs-catalog-tool .mbs-catalog__summary:is([data-expanded=\"true\"],[data-empty=\"true\"],[data-in-flow]) { position: static; }\n  .mbs-catalog-tool .mbs-catalog__panel { padding: .45rem; box-shadow: 0 -3px 14px #18282014; }\n  .mbs-catalog-tool .mbs-catalog__selection-toggle { display: flex; justify-content: space-between; width: 100%; }\n  .mbs-catalog-tool .mbs-catalog__selection-toggle .mbs-icon { transform: rotate(90deg); }\n  .mbs-catalog-tool .mbs-catalog__selection-toggle[aria-expanded=\"true\"] .mbs-icon { transform: rotate(-90deg); }\n  .mbs-catalog-tool .mbs-catalog__summary[data-expanded=\"false\"] .mbs-catalog__selection-body { display: none; }\n  .mbs-catalog-tool .mbs-catalog__selection-body { padding: .72rem .3rem .3rem; }\n  .mbs-catalog-tool .mbs-catalog__workspace :is(button,input,select,a) { scroll-margin-block-end: calc(4.5rem + var(--mbs-safe-bottom)); }\n}\n@container mbpc-frame (max-width: 37rem) {\n  .mbs-catalog-tool .mbs-catalog__hero-layout { grid-template-columns: minmax(0,1fr); gap: .85rem; }\n  .mbs-catalog-tool .mbs-catalog__title { font-size: clamp(2.05rem,8.6vw,2.8rem) !important; }\n  .mbs-catalog-tool .mbs-catalog__hero-products { max-width: 20rem; width: 100%; }\n  .mbs-catalog-tool .mbs-catalog__hero-pack img { max-height: 6rem; }\n}\n@container mbpc-frame (max-width: 32rem) {\n  .mbs-catalog-tool .mbs-catalog__content { padding: .8rem; }\n  .mbs-catalog-tool .mbs-catalog__filters { gap: .55rem; padding: .65rem; }\n  .mbs-catalog-tool .mbs-catalog__grid { grid-template-columns: minmax(0,1fr); }\n  .mbs-catalog-tool .mbs-catalog__card { grid-template-columns: minmax(4.65rem,.28fr) minmax(0,1fr); grid-template-rows: auto; gap: .45rem; }\n  .mbs-catalog-tool .mbs-catalog__card-media { align-self: start; min-height: 5.2rem; }\n  .mbs-catalog-tool .mbs-catalog__card-copy { padding-top: .2rem; }\n  .mbs-catalog-tool .mbs-catalog__selected-mark { top: .2rem; right: .2rem; font-size: .57rem; }\n}\n\n.mbs-catalog-tool .mboc__toolbar {\n  display: grid;\n  grid-template-columns: minmax(0,1fr) auto;\n  align-items: end;\n  gap: .55rem;\n  padding: .65rem;\n  border: 1px solid var(--mbs-line);\n  border-radius: var(--mbs-radius);\n  background: var(--mbs-neutral);\n}\n.mbs-catalog-tool .mboc__toolbar label { min-width: 0; }\n.mbs-catalog-tool .mboc__toolbar .mbs-catalog__search-box { display: block; }\n.mbs-catalog-tool .mboc__notice--warning { margin-top: .65rem; }\n.mbs-catalog-tool .mboc__selected { display: block; }\n.mbs-catalog-tool .mboc__selected-main { display: contents; }\n.mbs-catalog-tool .mboc__dose-label { display: block; margin: .45rem 0 .23rem; font-size: .79rem; font-weight: 750; }\n.mbs-catalog-tool .mboc__dose { font-size: .86rem; padding-inline: .5rem; }\n.mbs-catalog-tool .mboc__results { min-width: 0; margin-top: 1.65rem; padding-top: 1.4rem; border-top: 1px solid var(--mbs-line); scroll-margin-top: 1rem; }\n.mbs-catalog-tool .mboc__summary-cards { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,10rem),1fr)); gap: .6rem; }\n.mbs-catalog-tool .mboc__summary-card { display: grid; padding: .7rem .8rem; border: 1px solid var(--mbs-line); border-top: 2px solid var(--mbs-gold); border-radius: var(--mbs-control-radius); background: var(--mbs-neutral); color: var(--mbs-muted); font-size: .82rem; }\n.mbs-catalog-tool .mboc__summary-card strong { color: var(--mbs-green); font-size: 1.45rem; line-height: 1.15; font-variant-numeric: tabular-nums; }\n.mbs-catalog-tool .mboc__warnings { display: grid; gap: .45rem; margin-top: 1.25rem; }\n.mbs-catalog-tool .mboc__warnings h2 { margin-bottom: .15rem; }\n.mbs-catalog-tool .mboc__warning { padding: .65rem .82rem; border-inline-start: 3px solid var(--mbs-gold); border-radius: var(--mbs-control-radius); background: var(--mbs-gold-soft); color: var(--mbs-ink); font-size: .86rem; }\n.mbs-catalog-tool .mboc__warning.is-danger { border-inline-start-color: var(--mbs-danger); background: var(--mbs-danger-soft); }\n.mbs-catalog-tool .mboc__warning strong { display: flex; align-items: center; gap: .35rem; margin-bottom: .2rem; }\n.mbs-catalog-tool .mboc__group { margin-top: 1.25rem; }\n.mbs-catalog-tool .mboc__group h3 { margin: 0 0 .45rem; font-size: 1.24rem !important; }\n.mbs-catalog-tool .mboc__table-scroll { overflow: auto; border: 1px solid var(--mbs-line); border-radius: var(--mbs-control-radius); }\n.mbs-catalog-tool .mboc__table { min-width: 43rem; table-layout: auto; font-size: .86rem; }\n.mbs-catalog-tool .mboc__table thead th { background: var(--mbs-green); color: var(--mbs-white); }\n.mbs-catalog-tool .mboc__table :is(th,td) { vertical-align: top; }\n.mbs-catalog-tool .mboc__table tbody tr:nth-child(even) > * { background: var(--mbs-neutral); }\n.mbs-catalog-tool .mboc__table .mbs-catalog__meta { max-width: 41ch; margin-top: .14rem; font-weight: 400; line-height: 1.4; }\n.mbs-catalog-tool :is(.mboc__nrv,.mboc__amount) { font-variant-numeric: tabular-nums; }\n.mbs-catalog-tool .mboc__amount { font-size: 1rem; font-weight: 750; }\n.mbs-catalog-tool .mboc__sources summary { color: var(--mbs-green); cursor: pointer; text-decoration: underline; }\n.mbs-catalog-tool .mboc__sources ul { margin: .35rem 0; padding-inline-start: 1.05rem; }\n.mbs-catalog-tool .mboc__status { display: inline-block; padding: .19rem .38rem; border-radius: .28rem; background: var(--mbs-neutral); color: var(--mbs-ink); font-weight: 700; }\n.mbs-catalog-tool .mboc__status--danger { background: var(--mbs-danger-soft); color: var(--mbs-danger); }\n.mbs-catalog-tool :is(.mboc__status--warning,.mboc__status--overlap) { background: var(--mbs-gold-soft); }\n.mbs-catalog-tool .mboc__scroll-help { display: none; margin: .8rem 0 -.5rem; color: var(--mbs-muted); font-size: .8rem; }\n.mbs-catalog-tool .mboc__results-actions { display: flex; flex-wrap: wrap; gap: .42rem; margin-top: 1rem; }\n@container mbpc-frame (max-width: 45.5rem) {\n  .mbs-catalog-tool .mboc__scroll-help { display: block; }\n}\n@container mbpc-frame (max-width: 29rem) {\n  .mbs-catalog-tool .mboc__toolbar { grid-template-columns: minmax(0,1fr); }\n  .mbs-catalog-tool .mboc__toolbar button { justify-self: start; }\n  .mbs-catalog-tool .mboc__summary-cards { grid-template-columns: repeat(2,minmax(0,1fr)); }\n}\n@media print {\n  .mbs-catalog-tool .mboc__results { margin: 0; border: 0; }\n  .mbs-catalog-tool :is(.mboc__hero,.mboc__workspace,.mboc__profile,.mboc__presets,.mboc__results-actions,.mboc__scroll-help) { display: none !important; }\n  .mbs-catalog-tool .mboc__table-scroll { overflow: visible; }\n  .mbs-catalog-tool .mboc__table { min-width: 0; }\n  .mbs-catalog-tool .mboc__table thead th { background: white; color: black; }\n}\n";
  const PRODUCT_IMAGES = {"/p/beauty-kolagen":"https://mybears.s27.cdn-upgates.com/_cache/f/0/f077c98879dd7e219a77d4a48a79b114-beauty-collagen-na-vlasy-nehty-a-plet.jpg","/p/gumovi-medvidci-aktivni-mozek":"https://mybears.s27.cdn-upgates.com/_cache/d/9/d9a144efb9721ede7999ef7a809ce8be-gumovi-medvidci-aktivni-mozek.jpg","/p/gumovi-medvidci-biotin":"https://mybears.s27.cdn-upgates.com/_cache/4/0/40574cec37cad925578d2c757bd54d11-biotin-veganske-gumove-bonbony.jpg","/p/gumovi-medvidci-dobra-naladicka":"https://mybears.s27.cdn-upgates.com/_cache/b/3/b3ad236f912aca7d46efdb1292f3d93c-dobra-naladicka-veganske-gumove-bonbony.jpg","/p/gumovi-medvidci-krasna-a-zdrava-plet-30":"https://mybears.s27.cdn-upgates.com/_cache/c/3/c36105cdb0ca5fb743412a3c4370d5af-zdrava-a-krasna-plet-30-gumove-benbony.jpg","/p/gumovi-medvidci-kvalitni-spanek":"https://mybears.s27.cdn-upgates.com/_cache/e/c/ec698f60de3222f81faa0d7960dd6ca0-kvalitni-spanek-veganske-gumove-bonbony-bez-cukru.jpg","/p/gumovi-medvidci-multivitamin":"https://mybears.s27.cdn-upgates.com/_cache/a/2/a2716bc6d12ffff50c9fe70418d9d1bd-multivitamin-gumove-bonbony.jpg","/p/gumovi-medvidci-na-hubnuti-traveni-detox":"https://mybears.s27.cdn-upgates.com/_cache/f/a/fa1d023163139ef299917081ec40f2e1-hubnuti-traveni-detox-veganske-gumove-bonbony.jpg","/p/gumovi-medvidci-nakopavac-preworkout":"https://mybears.s27.cdn-upgates.com/_cache/8/3/8375fdce98a1ec69baf27447d6473874-nakopavac-gumove-bonbony.jpg","/p/gumovi-medvidci-omega-3-multivitamin-pro-deti":"https://mybears.s27.cdn-upgates.com/_cache/a/9/a9e404ffd054454b73eddc4b508abaf8-omega-3-a-multivitamin-pro-deti-od-3-let.jpg","/p/gumovi-medvidci-pohodicka-relax":"https://mybears.s27.cdn-upgates.com/_cache/7/b/7b0e3c86aa4d9b25a6efe9513fbabc53-pohodicka-relax-veganske-gumove-bonbony.jpg","/p/gumovi-medvidci-silna-imunita":"https://mybears.s27.cdn-upgates.com/_cache/5/a/5af4f6f3244abc4ff4a1ca5c167fd72b-silna-imunita-veganske-gumove-bonbony.jpg","/p/gumovi-medvidci-zdrava-strevni-mikroflora":"https://mybears.s27.cdn-upgates.com/_cache/5/1/5137f7e7363e968ad9835accc3ab9b45-zdrava-strevni-mikroflora-probiotika-gumove-bonbony-bez-cukru.jpg","/p/gumovi-medvidci-zdrave-vlasy-kuze-a-nehty":"https://mybears.s27.cdn-upgates.com/_cache/3/1/31895677197e15b4c0f5e8137e32b3e5-zdrave-vlasy-kuze-a-nehty-veganske-gumove-bonbony.jpg","/p/horcik-chelat-bisglycinat-vitamin-b6-p5p-doplnek-stravy":"https://mybears.s27.cdn-upgates.com/_cache/5/9/59691da0f713abd44dcd9c7af3ec0195-horcik-chelat-b6-p5p.jpg","/p/horcik-malat-draslik":"https://mybears.s27.cdn-upgates.com/_cache/d/d/dd660f2da2714214f21123063b413ced-horcik-malat-draslik.jpg","/p/kolagen-na-klouby":"https://mybears.s27.cdn-upgates.com/_cache/4/f/4f4be6d5a4c6362a4921f5a59dd9b087-kolagen-na-klouby.jpg","/p/omega-3-mastne-kyseliny-300-mg-epa-220-mg-dha-doplnek-stravy":"https://mybears.s27.cdn-upgates.com/_cache/b/f/bfcd90af56fe685a29f81132dc1a3e06-omega-3-mastne-kyseliny-300-mg-epa-220-mg-dha-softgelove-kapsle.jpg","/p/vitamin-c-zelezo-b12-b9-kyselina-listova-doplnek-stravy":"https://mybears.s27.cdn-upgates.com/_cache/6/2/620b22e76f162949fba2b14b6b453d9b-vitamin-c-zelezo-b12-b9.jpg","/p/vitamin-d3-2000-iu-doplnek-stravy":"https://mybears.s27.cdn-upgates.com/_cache/d/2/d21bed6de0e975e7781b8dc9a9ba5ce4-vitamin-d3-k2-mk-7.jpg","/p/vyhodny-balicek-detox-energie-veganske-kapsle":"https://mybears.s27.cdn-upgates.com/_cache/b/f/bfda7360d32bdc819a5814bea09393b6-5-balicek-detox-energie-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-zeleny-mix-45.jpg","/p/vyhodny-balicek-dobra-naladicka-veganske-kapsle-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/1/f/1f071bd088366446925871d9c75bd94e-10-balicek-dobra-naladicka-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-dobra-nala.jpg","/p/vyhodny-balicek-energii-veganske-kapsle":"https://mybears.s27.cdn-upgates.com/_cache/5/7/5772e3b03e1942aaa2c20529efa481d0-1-balicek-energie-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-a-zinek-chelat-25-m.jpg","/p/vyhodny-balicek-fyzicka-vykonnost-veganske-kapsle-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/d/6/d6dac3ba074a0b5c55c6df58d0b2d8dc-8-balicek-fyzicka-vykonnost-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-nakopavac.jpg","/p/vyhodny-balicek-harmonie-veganske-kapsle":"https://mybears.s27.cdn-upgates.com/_cache/a/b/ab148b668b4a42e6e5f81d70ff0642b7-14-balicek-harmonie-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-vitamin-d3-2000-i.jpg","/p/vyhodny-balicek-imunita-veganske-kapsle":"https://mybears.s27.cdn-upgates.com/_cache/c/7/c7dbe1cc827b90e46bc17a246e86be17-7-balicek-imunita-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-zinek-chelat-15-mg-.jpg","/p/vyhodny-balicek-imunita-veganske-kapsle-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/9/5/954fa4d1c3126c9b2c33d87bfa24fb4d-3-balicek-imunita-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-vitamin-d3-2000-iu-.jpg","/p/vyhodny-balicek-krasa-veganske-kapsle-a-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/9/0/90aa7c00757a2921658e77eb7660e2b8-16-balicek-krasa-biotin-vitamin-c-zelezo-b9-b12.jpg","/p/vyhodny-balicek-kvalitni-spanek-veganske-kapsle-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/9/6/968f5b3f9e2844d917fd58a9ba7dba05-9-balicek-kvalitni-spanek-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-kvalitni-sp.jpg","/p/vyhodny-balicek-silna-imunita-pro-celou-rodinu":"https://mybears.s27.cdn-upgates.com/_cache/2/2/2232d02a0fddaa192aaba32d3165b21b-15-balicek-imunita-pro-celou-rodinu-iminuta-gumovi-medvidci-omega-3-multivitamin-pro-deti.jpg","/p/vyhodny-balicek-sport-veganske-kapsle-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/e/a/ea8b204c92faa9f63fd575a83823e247-4-balicek-sport-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-zinek-chelat-15-mg-bi.jpg","/p/vyhodny-balicek-traveni-strevni-mikroflora-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/6/7/671b56f8ab3077739e4db280328bcc7f-13-balicek-traveni-strevni-mikroflora-hubnuti-traveni-detox-a-zdrava-strevni-mikroflora-probiotika.jpg","/p/vyhodny-balicek-uspesne-uceni-mentalni-vykon-pri-narocnem-povolani-2-0-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/b/e/beb1ce243d02a4ad579d878f58aeaf1b-balicek-uceni-2-0.jpg","/p/vyhodny-balicek-uspesne-uceni-mentalni-vykon-pri-narocnem-povolani-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/4/2/42343400b89bed20ccafb4b2df048de6-balicek-uceni.jpg","/p/vyhodny-balicek-vitalita-veganske-kapsle":"https://mybears.s27.cdn-upgates.com/_cache/8/6/861acb356e9f54084f07ef2fed451a7f-11-balicek-vitalita-horcik-chelat-100-mg-bisglycinat-b6-1-4-mg-p5p-veganske-kapsle-vitamin-d3-2000-i.jpg","/p/vyhodny-balicek-zdrave-vlasy-nehty-a-pokozka-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/8/4/84724b47514b8268844d17b5bcd84b79-2-balicek-zdrave-vlasy-nehty-a-pokozka-zdrave-vlasy-kuze-a-nehty-veganske-gumove-bonbony-bez-cukru-a.jpg","/p/vyhodny-balicek-zdrave-vlasy-nehty-a-pokozka-veganske-kapsle-gumovi-medvidci":"https://mybears.s27.cdn-upgates.com/_cache/f/5/f5e1b96071a203c692f6a3ef93e76e75-6-balicek-zdrave-vlasy-nehty-a-pokozka-zinek-chelat-25-mg-bisglycinat-zinecnaty-veganske-kapsle-biot.jpg","/p/zeleny-mix-450-mg-bio":"https://mybears.s27.cdn-upgates.com/_cache/9/9/991405bd9232cd8e7900d13e46f3902c-zeleny-mix-450-mg.jpg","/p/zinek-chelat-15-mg-bisglycinat-doplnek-stravy":"https://mybears.s27.cdn-upgates.com/_cache/8/1/81b0d11ef07ddb2a73fccdbe50e76966-zinek-chelat-25-mg.jpg"};
  const CATALOG_LABELS = {"title":"Zkontrolujte svou kombinaci doplňků","lead":"Vyberte produkty MyBears, které chcete užívat ve stejný den, a nastavte skutečnou denní dávku. Nástroj sečte deklarované účinné látky, ukáže jejich zdroje a upozorní na překryvy nebo vybrané kontrolní hranice.","privacy":"Výběr se neukládá ani neodesílá","browse":"Vybrat produkty","selection":"Výběr a dávky","selected":"Vybráno","add":"Přidat do kontroly","dose":"Nastavit dávku","swipe":"Další sloupce zobrazíte posunutím tabulky do strany.","priceLocale":"cs-CZ","currency":"CZK"};
  const CATALOG_ICONS = {"arrow":"<svg class=\"mbs-icon\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.5 12h14m-5-5 5 5-5 5\"/></svg>","basket":"<svg class=\"mbs-icon\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 9h18l-2 10H5L3 9Zm5 0 4-5 4 5m-6 3v4m4-4v4\"/></svg>","check":"<svg class=\"mbs-icon\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m5 12.5 4 4L19 7\"/></svg>","close":"<svg class=\"mbs-icon\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m6 6 12 12M18 6 6 18\"/></svg>","info":"<svg class=\"mbs-icon\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 11.5v4.2m0-7.4h.01\"/></svg>","plus":"<svg class=\"mbs-icon\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg>","search":"<svg class=\"mbs-icon\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"10.5\" cy=\"10.5\" r=\"5.6\"/><path d=\"m15 15 4.5 4.5\"/></svg>","bolt":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#FFF9E9;--mbpg-icon-line:#9F7300;--mbpg-icon-fill:#F0B91F;--mbpg-icon-fill2:#FFE18B;--mbpg-icon-accent:#2DC26B;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><circle class=\"mbpg__art-fill2\" cx=\"42\" cy=\"13\" r=\"7\"/><path class=\"mbpg__art-fill\" d=\"M28 22 40 31l10-1 2 7-14 2-8-5-5 10 11 6-4 7-16-9 7-17-9 6-4-6z\"/><path class=\"mbpg__art-accent-line\" d=\"M8 18h16M5 25h12M8 47h9\"/><path class=\"mbpg__art-line\" d=\"m29 21 11 10 10-1M23 32 14 37M30 34l-5 10 11 6\"/></svg></span>","brain":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#F1F5FB;--mbpg-icon-line:#3D65A6;--mbpg-icon-fill:#87A9D9;--mbpg-icon-fill2:#C9D8F0;--mbpg-icon-accent:#DBC442;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><path class=\"mbpg__art-fill2\" d=\"M27 10c-8-4-15 3-13 10-8 2-9 13-2 17-4 8 4 16 12 13 2 8 13 8 16 1V14c-2-5-8-7-13-4z\"/><path class=\"mbpg__art-fill\" d=\"M37 10c8-4 15 3 13 10 8 2 9 13 2 17 4 8-4 16-12 13-2 8-13 8-16 1V14c2-5 8-7 13-4z\"/><path class=\"mbpg__art-line\" d=\"M32 12v40M16 23c5-2 9 0 12 4M48 23c-5-2-9 0-12 4M17 39c4-3 8-3 11-1M47 39c-4-3-8-3-11-1\"/><circle class=\"mbpg__art-accent\" cx=\"22\" cy=\"31\" r=\"3\"/><circle class=\"mbpg__art-accent\" cx=\"43\" cy=\"31\" r=\"3\"/></svg></span>","digestion":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#F6F9ED;--mbpg-icon-line:#647D35;--mbpg-icon-fill:#A2BB6B;--mbpg-icon-fill2:#D6E2B3;--mbpg-icon-accent:#2DC26B;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><path class=\"mbpg__art-fill\" d=\"M24 7v14c0 6 3 10 9 10 4 0 7-3 7-7V14c0-5 4-8 9-8h3v25c0 16-10 27-25 27C12 58 5 47 8 35c2-7 7-12 13-14\"/><path class=\"mbpg__art-fill2\" d=\"M16 42c8-3 17-1 23 5-5 6-13 8-21 5z\"/><path class=\"mbpg__art-accent-line\" d=\"M18 46c7 0 13 2 18 6\"/><path class=\"mbpg__art-line\" d=\"M24 7v14c0 6 3 10 9 10 4 0 7-3 7-7\"/></svg></span>","dumbbell":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#fff4ea;--mbpg-icon-line:#894715;--mbpg-icon-fill:#dd9151;--mbpg-icon-fill2:#f4c299;--mbpg-icon-accent:#b35d27;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><rect class=\"mbpg__art-accent\" x=\"18\" y=\"27\" width=\"28\" height=\"10\" rx=\"5\"/><rect class=\"mbpg__art-fill\" x=\"9\" y=\"18\" width=\"11\" height=\"28\" rx=\"5\"/><rect class=\"mbpg__art-fill2\" x=\"44\" y=\"18\" width=\"11\" height=\"28\" rx=\"5\"/><rect class=\"mbpg__art-fill2\" x=\"4\" y=\"24\" width=\"7\" height=\"16\" rx=\"3\"/><rect class=\"mbpg__art-fill\" x=\"53\" y=\"24\" width=\"7\" height=\"16\" rx=\"3\"/><path class=\"mbpg__art-line\" d=\"M20 32h24\"/></svg></span>","moon":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#F7F3FD;--mbpg-icon-line:#6548A8;--mbpg-icon-fill:#876CC4;--mbpg-icon-fill2:#D8CCF1;--mbpg-icon-accent:#DBC442;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><path class=\"mbpg__art-fill\" d=\"M42 43c-17 3-29-11-23-27 2-5 6-9 11-11-2 15 10 27 25 23-2 7-7 12-13 15z\"/><ellipse class=\"mbpg__art-fill2\" cx=\"28\" cy=\"49\" rx=\"18\" ry=\"6\"/><path class=\"mbpg__art-accent-fill\" d=\"m49 11 2 5 5 2-5 2-2 5-2-5-5-2 5-2zM43 28l1 3 3 1-3 1-1 3-1-3-3-1 3-1z\"/><path class=\"mbpg__art-line\" d=\"M30 5c-2 15 10 27 25 23\"/></svg></span>","package":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#FFF9EC;--mbpg-icon-line:#8F6800;--mbpg-icon-fill:#D9B44B;--mbpg-icon-fill2:#F0D98A;--mbpg-icon-accent:#76A76D;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><path class=\"mbpg__art-fill\" d=\"m8 20 24-12 24 12-24 13z\"/><path class=\"mbpg__art-fill2\" d=\"M8 20v28l24 12V33z\"/><path class=\"mbpg__art-accent-fill\" d=\"M56 20v28L32 60V33z\"/><path class=\"mbpg__art-paper\" d=\"m27 11 8-4 8 4-8 4z\"/><path class=\"mbpg__art-line\" d=\"M32 33v27\"/></svg></span>","shield":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#F1F8F3;--mbpg-icon-line:#227C4C;--mbpg-icon-fill:#50A771;--mbpg-icon-fill2:#BDE0C8;--mbpg-icon-accent:#DBC442;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><path class=\"mbpg__art-fill\" d=\"M32 6 53 14v15c0 14-9 23-21 29C20 52 11 43 11 29V14z\"/><path class=\"mbpg__art-fill2\" d=\"M32 12v38c9-5 15-11 15-21V18z\"/><rect class=\"mbpg__art-paper\" x=\"28\" y=\"20\" width=\"8\" height=\"24\" rx=\"3\"/><rect class=\"mbpg__art-paper\" x=\"20\" y=\"28\" width=\"24\" height=\"8\" rx=\"3\"/><path class=\"mbpg__art-accent-fill\" d=\"m48 8 2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"/></svg></span>","sparkles":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#FFF3F7;--mbpg-icon-line:#A94E6F;--mbpg-icon-fill:#D77F9D;--mbpg-icon-fill2:#F2C6D5;--mbpg-icon-accent:#DBC442;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><circle class=\"mbpg__art-fill2\" cx=\"31\" cy=\"33\" r=\"17\"/><path class=\"mbpg__art-fill\" d=\"m28 8 4 11 11 4-11 4-4 11-4-11-11-4 11-4z\"/><path class=\"mbpg__art-accent-fill\" d=\"m48 31 3 8 8 3-8 3-3 8-3-8-8-3 8-3zM16 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"/></svg></span>","sun":"<span class=\"mbs-theme-chip\" aria-hidden=\"true\" style=\"--mbpg-icon-bg:#FFF9EA;--mbpg-icon-line:#A97300;--mbpg-icon-fill:#F0BE2F;--mbpg-icon-fill2:#FFE49A;--mbpg-icon-accent:#E89327;--mbpg-icon-danger:#c94f4f\"><svg class=\"mbs-theme-icon\" viewBox=\"0 0 64 64\" focusable=\"false\"><circle class=\"mbpg__art-fill\" cx=\"32\" cy=\"32\" r=\"15\"/><circle class=\"mbpg__art-accent\" cx=\"32\" cy=\"32\" r=\"7\"/><path class=\"mbpg__art-accent-line\" d=\"M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6\"/></svg></span>"};

  function savedPhoto(product) {
  if (!product) return '';
  const pathname = new URL(product.url, window.location.origin).pathname;
  const configured = CONFIG.productImages || {};
  return configured[product.id] || configured[pathname] || PRODUCT_IMAGES[product.id] || PRODUCT_IMAGES[pathname] || PRODUCT_IMAGES[product.url] || '';
}

  function originalPhoto(product, hydrated) {
  return (hydrated && hydrated.image) || savedPhoto(product) || makeProductMockup(product);
}

  function heroMarkup(title, lead, privacy, prefix) {
  const heroIds = ['magnesium-bisglycinate', 'sleep-gummies', 'beauty-collagen'];
  const featured = heroIds.map(id => PRODUCT_MAP.get(id)).filter(Boolean);
  for (const product of PRODUCTS) {
    if (featured.length >= 3) break;
    if (!featured.includes(product) && savedPhoto(product)) featured.push(product);
  }
  const photos = featured.map(function(product) {
    const src = savedPhoto(product);
    return src ? '<span class="mbs-catalog__hero-pack"><img src="' + escapeHtml(src) + '" alt="" width="140" height="140"></span>' : '';
  }).join('');
  return '<div class="mbs-catalog__shell ' + prefix + '__shell"><header class="mbs-catalog__hero ' + prefix + '__hero"><div class="mbs-catalog__hero-layout' +
    (photos ? '' : ' is-text-only') + '"><div class="mbs-catalog__hero-copy"><h2 class="mbs-catalog__title ' + prefix + '__title">' + escapeHtml(title) +
    '</h2><p class="mbs-catalog__lead ' + prefix + '__lead">' + escapeHtml(lead) + '</p><div class="mbs-catalog__hero-actions">' +
    '<button type="button" class="mbs-button mbs-button--primary" data-action="browse-catalog">' + escapeHtml(CATALOG_LABELS.browse) + CATALOG_ICONS.arrow + '</button>' +
    '<p class="mbs-catalog__privacy ' + prefix + '__privacy">' + escapeHtml(privacy) + '</p></div></div>' +
    (photos ? '<div class="mbs-catalog__hero-products" aria-hidden="true">' + photos + '</div>' : '') + '</div></header>' +
    '<div class="mbs-catalog__content ' + prefix + '__body" data-role="app"></div></div>';
}

  function selectedBadge(selected) {
  return selected ? '<span class="mbs-catalog__selected-mark">' + CATALOG_ICONS.check + escapeHtml(CATALOG_LABELS.selected) + '</span>' : '';
}

  function selectionBar(count, bodyId, amount) {
  const action = CATALOG_LABELS.selection;
  return '<button type="button" class="mbs-button mbs-catalog__selection-toggle" data-action="toggle-selection" ' +
    'aria-controls="' + bodyId + '" aria-expanded="false"><span>' + escapeHtml(action) + ' <strong>' + escapeHtml(count) + '</strong></span>' +
    (amount ? '<span class="mbs-price">' + escapeHtml(amount) + '</span>' : '') + CATALOG_ICONS.arrow + '</button>';
}

  function installPresentation(root) {
  let expanded = false;
  let dockFrame = 0;

  function checkDock() {
    if (dockFrame) return;
    dockFrame = window.requestAnimationFrame(function() {
      dockFrame = 0;
      const panel = root.querySelector('[data-mbs-selection]');
      if (!panel) return;
      const toggle = panel.querySelector('[data-action="toggle-selection"]');
      const catalog = panel.previousElementSibling;
      const mobile = toggle.getClientRects().length > 0;
      let covered = false;
      if (mobile && !expanded && panel.dataset.empty !== 'true' && catalog) {
        const viewport = window.visualViewport;
        const bottom = (viewport ? viewport.height + viewport.offsetTop : window.innerHeight) -
          (parseFloat(getComputedStyle(panel).bottom) || 0);
        const top = bottom - panel.getBoundingClientRect().height;
        if (catalog.getBoundingClientRect().bottom > top) {
          covered = Array.from(catalog.querySelectorAll('button:not([disabled]), input, select, a[href]')).some(function(control) {
            const rect = control.getBoundingClientRect();
            return rect.width && rect.height && rect.bottom > top && rect.top < bottom;
          });
        }
      }
      panel.toggleAttribute('data-in-flow', covered);
    });
  }

  window.addEventListener('scroll', checkDock, {passive:true});
  window.addEventListener('resize', checkDock, {passive:true});
  window.visualViewport?.addEventListener('resize', checkDock, {passive:true});
  root.addEventListener('focusin', checkDock);

  function setExpanded(value) {
    expanded = value;
    const panel = root.querySelector('[data-mbs-selection]');
    if (!panel) return;
    panel.dataset.expanded = String(expanded);
    panel.querySelector('[data-action="toggle-selection"]').setAttribute('aria-expanded', String(expanded));
    checkDock();
  }

  root.addEventListener('click', function(event) {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.getAttribute('data-action');
    if (action === 'toggle-selection') {
      setExpanded(!expanded);
      if (expanded) target.scrollIntoView({block:'nearest'});
    } else if (action === 'browse-catalog') {
      const field = root.querySelector('[data-action="search"]');
      if (!field) return;
      field.focus({preventScroll:true});
      field.scrollIntoView({block:'center',behavior:reducedMotion() ? 'auto' : 'smooth'});
    }
  });

  function reducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  root.addEventListener('error', function(event) {
    const item = event.target;
    if (!item.matches || !item.matches('img[data-product-image], img[data-selected-product-image], img[data-product-image-id]')) return;
    const id = item.getAttribute('data-product-image') || item.getAttribute('data-selected-product-image') || item.getAttribute('data-product-image-id');
    const product = PRODUCT_MAP.get(id);
    if (!product) return;
    const current = item.getAttribute('src');
    const original = savedPhoto(product);
    const fallback = makeProductMockup(product);
    if (current === fallback) return;
    item.src = original && current !== original ? original : fallback;
    item.classList.remove('is-live', 'is-hydrated');
  }, true);

  return { refresh: function() {
      const current = root.querySelector('[data-mbs-selection]');
      setExpanded(expanded && current?.dataset.empty !== 'true');
    }, expand: function() { setExpanded(true); }, reducedMotion: reducedMotion };
}

  function renderWithFocus(container, render) {
  const focused = container.contains(document.activeElement) ? document.activeElement : null;
  const attrs = ['data-action','data-id','data-product-id','data-preset-id','data-profile','data-category'];
  const identity = focused && attrs.map(key => focused.getAttribute(key));
  const range = focused && focused.selectionStart != null ? [focused.selectionStart, focused.selectionEnd] : null;
  render();
  if (!focused || focused.isConnected || !identity[0]) return;
  const matches = function(item) { return attrs.every((key, index) => item.getAttribute(key) === identity[index]); };
  const currentControls = Array.from(container.querySelectorAll('[data-action]'));
  const equivalent = currentControls.find(matches) || (identity[0] === 'toggle' && identity[2] ? currentControls.find(function(item) {
    return item.getAttribute('data-action') === 'scroll-selection' && item.getAttribute('data-product-id') === identity[2];
  }) : null);
  if (equivalent && !equivalent.disabled) {
    equivalent.focus({preventScroll:true});
    if (range && equivalent.setSelectionRange) equivalent.setSelectionRange(...range);
  } else if (identity[0] === 'remove' || identity[0] === 'reset') {
    const recovery = container.querySelector('[data-mbs-selection]:not([data-empty="true"]) [data-action="toggle-selection"]');
    if (recovery && recovery.getClientRects().length) recovery.focus({preventScroll:true});
    else container.querySelector('[data-action="search"]')?.focus({preventScroll:true});
  }
}

  function presetIcon(id) {
  const variants = {
    sleep: 'moon', 'bundle-sleep': 'moon',
    energy: 'bolt', 'bundle-vitality': 'bolt',
    immunity: 'shield', 'bundle-immunity-capsules': 'shield', 'bundle-immunity-mixed': 'shield',
    beauty: 'sparkles', 'bundle-hsn': 'sparkles', 'bundle-zinc-biotin': 'sparkles',
    sport: 'dumbbell', 'bundle-sport': 'dumbbell',
    digestion: 'digestion', 'bundle-digestion': 'digestion',
    'bundle-good-mood': 'sun', 'bundle-mental': 'brain',
  };
  return CATALOG_ICONS[variants[id] || 'package'];
}

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>'"]/g, function (char) {
      return ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'})[char];
    });
  }

  function cssEscape(value) {
    if (window.CSS && typeof window.CSS.escape === 'function') return window.CSS.escape(String(value));
    return String(value).replace(/[^a-zA-Z0-9_-]/g, '\\$&');
  }

  function formatNumber(value) {
    const abs = Math.abs(value);
    const digits = abs >= 100 ? 0 : abs >= 10 ? 1 : abs >= 1 ? 2 : 3;
    return new Intl.NumberFormat('cs-CZ', { maximumFractionDigits: digits }).format(value);
  }

  function absoluteUrl(path) {
    try { return new URL(path, CONFIG.siteOrigin || window.location.origin).href; }
    catch (e) { return path; }
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CSS_TEXT;
    document.head.appendChild(style);
  }

  function defaultDoseId(product) {
    const preferred = product.doses.find(function (d) { return d.default; });
    return (preferred || product.doses[0]).id;
  }

  function productIcon(product) {
    if (product.category === 'Gummies') return '●';
    if (product.category === 'Kolageny') return '✦';
    return '◆';
  }

  function mockupPalette(product) {
    if (product.category === 'Kolageny') return { top: '#DBC442', body: '#fff8dd', accent: '#f0d66b', text: '#000000' };
    if (product.category === 'Kapsle a softgely') return { top: '#DBC442', body: '#f5fbf6', accent: '#cfeeda', text: '#000000' };
    return { top: '#DBC442', body: '#fff9ea', accent: '#ffe9a7', text: '#000000' };
  }

  function shortProductTitle(product) {
    return String(product.name || '')
      .replace(/^Gumov[ií] medv[ií]dcis+/i, '')
      .replace(/^Vitam[ií]ns+/i, 'Vitamín ')
      .replace(/^Ho[rř][cč][ií]ks+/i, 'Hořčík ')
      .trim();
  }

  function wrapMockupText(text, maxLen, maxLines) {
    const words = String(text || '').split(/s+/).filter(Boolean);
    const lines = [];
    let current = '';
    words.forEach(function (word) {
      const next = current ? current + ' ' + word : word;
      if (next.length > maxLen && current) {
        lines.push(current);
        current = word;
      } else current = next;
    });
    if (current) lines.push(current);
    return lines.slice(0, maxLines || 3);
  }

  function makeProductMockup(product) {
    const palette = mockupPalette(product);
    const lines = wrapMockupText(shortProductTitle(product), 15, 3);
    const badge = product.category === 'Kolageny' ? 'Kolagen' : (product.category === 'Kapsle a softgely' ? 'Kapsle' : 'Gummies');
    const svg = [
      '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240" role="img" aria-label="Mockup produktu">',
      '<rect width="240" height="240" rx="28" fill="#ffffff"/>',
      '<rect x="18" y="16" width="204" height="208" rx="24" fill="' + palette.body + '" stroke="#d9e3da" stroke-width="2"/>',
      '<rect x="18" y="16" width="204" height="24" rx="24" fill="' + palette.top + '"/>',
      '<rect x="34" y="58" width="172" height="122" rx="18" fill="#ffffff" stroke="#d9e3da" stroke-width="2"/>',
      '<rect x="58" y="73" width="124" height="24" rx="12" fill="' + palette.accent + '"/>',
      '<text x="120" y="30" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="700" fill="#000000">MyBears</text>',
      '<text x="120" y="89" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="700" fill="#000000">' + escapeHtml(badge) + '</text>'
    ];
    lines.forEach(function (line, index) {
      svg.push('<text x="120" y="' + (122 + index * 20) + '" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700" fill="' + palette.text + '">' + escapeHtml(line) + '</text>');
    });
    svg.push('<text x="120" y="196" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="11" fill="#000000">' + escapeHtml(product.package || '') + '</text>');
    svg.push('</svg>');
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg.join(''));
  }

  function productImageSrc(product, hydrated) {
    return originalPhoto(product, hydrated);
  }

  function displayLivePrice(value) {
  const text = String(value).trim();
  if (!/^\d+(?:[.,]\d+)?$/.test(text)) return text;
  return new Intl.NumberFormat(CATALOG_LABELS.priceLocale, {
    style:'currency',
    currency:CATALOG_LABELS.currency,
    minimumFractionDigits:0,
  }).format(Number(text.replace(',', '.')));
}

  function updateHydratedProductUI(root, product, data) {
    if (!root || !product) return;
    if (data && data.price) {
      root.querySelectorAll('[data-role="live-price"][data-product-id="' + cssEscape(product.id) + '"]').forEach(function (node) {
        node.textContent = 'Aktuální cena: ' + displayLivePrice(data.price);
      });
    }
    if (data && data.image) {
      root.querySelectorAll('img[data-product-image-id="' + cssEscape(product.id) + '"]').forEach(function (img) {
        img.src = data.image;
        img.classList.add('is-hydrated');
      });
    }
  }

  function getDose(product, doseId) {
    return product.doses.find(function (d) { return d.id === doseId; }) || product.doses[0];
  }

  function calculateSelection(selected, profile) {
    const totals = new Map();
    selected.forEach(function (doseId, productId) {
      const product = PRODUCT_MAP.get(productId);
      if (!product) return;
      const doseDef = getDose(product, doseId);
      Object.keys(product.amounts).forEach(function (substanceId) {
        const def = SUBSTANCES[substanceId];
        if (!def) return;
        const amount = Number(product.amounts[substanceId]) * Number(doseDef.multiplier || 1);
        if (!totals.has(substanceId)) totals.set(substanceId, { id: substanceId, def: def, total: 0, sources: [] });
        const row = totals.get(substanceId);
        row.total += amount;
        row.sources.push({ productId: product.id, productName: product.name, amount: amount, doseLabel: doseDef.label });
      });
    });

    const rows = Array.from(totals.values()).map(function (row) {
      row.overlap = row.sources.length > 1;
      row.nrvPercent = profile === 'adult' && row.def.nrv ? (row.total / row.def.nrv) * 100 : null;
      row.limitPercent = profile === 'adult' && row.def.limit ? (row.total / row.def.limit) * 100 : null;
      row.status = 'ok';
      row.statusText = row.overlap ? 'Překryv ve ' + row.sources.length + ' produktech' : 'Jeden zdroj';
      if (row.overlap) row.status = 'overlap';
      if (row.limitPercent != null && row.limitPercent >= 100) {
        row.status = 'danger';
        row.statusText = 'Na / nad kontrolní hranicí';
      } else if (row.limitPercent != null && row.limitPercent >= 80) {
        row.status = 'warning';
        row.statusText = 'Blízko kontrolní hranice';
      }
      if (row.id === 'zinc' && row.total >= 25 && row.status !== 'danger') {
        row.status = 'warning';
        row.statusText = 'Koncentrovaný součet';
      }
      return row;
    }).sort(function (a, b) {
      const severity = { danger: 4, warning: 3, overlap: 2, ok: 1 };
      if (severity[b.status] !== severity[a.status]) return severity[b.status] - severity[a.status];
      return (a.def.order || 9999) - (b.def.order || 9999);
    });

    const warnings = [];
    const warningKeys = new Set();
    function addWarning(key, title, text, danger) {
      if (warningKeys.has(key)) return;
      warningKeys.add(key);
      warnings.push({ key: key, title: title, text: text, danger: !!danger });
    }

    rows.forEach(function (row) {
      if (row.status === 'danger') addWarning('limit-' + row.id, row.def.label + ': dosažena kontrolní hranice', 'Součet z vybraných doplňků je ' + formatNumber(row.total) + ' ' + row.def.unit + ', což odpovídá ' + formatNumber(row.limitPercent) + ' % hodnoty „' + row.def.limitType + '“ ' + formatNumber(row.def.limit) + ' ' + row.def.unit + '. Nástroj nezapočítává stravu ani jiné přípravky.', true);
      else if (row.status === 'warning' && row.limitPercent != null) addWarning('near-' + row.id, row.def.label + ': blízko kontrolní hranice', 'Vybrané doplňky poskytují ' + formatNumber(row.limitPercent) + ' % kontrolní hranice. Započítejte také další doplňky a stravu.', false);
      if (row.def.special && SPECIAL_WARNINGS[row.def.special]) {
        const shouldShow = row.def.special !== 'zinc' || row.total >= 25;
        if (shouldShow) addWarning('special-' + row.def.special, 'Důležité upozornění', SPECIAL_WARNINGS[row.def.special], false);
      }
    });

    selected.forEach(function (doseId, productId) {
      const product = PRODUCT_MAP.get(productId);
      if (!product) return;
      product.warnings.forEach(function (text, index) {
        addWarning('product-' + product.id + '-' + index, product.name, text, false);
      });
    });

    if (profile === 'child' && selected.size) addWarning('child-profile', 'Dětský režim', 'U dětí nástroj záměrně neporovnává součty s dospělými referenčními hodnotami ani horními hranicemi. Kombinaci více doplňků vždy ověřte s pediatrem.', false);

    return {
      rows: rows,
      warnings: warnings,
      overlapCount: rows.filter(function (r) { return r.overlap; }).length,
      nrvOverCount: rows.filter(function (r) { return r.nrvPercent != null && r.nrvPercent >= 100; }).length,
      limitWarningCount: rows.filter(function (r) { return r.status === 'warning' || r.status === 'danger'; }).length
    };
  }

  function emit(eventName, detail) {
    if (!CONFIG.analytics || !Array.isArray(window.dataLayer)) return;
    window.dataLayer.push(Object.assign({event:eventName,component:'mybears_overlap_checker'},detail||{}));
  }
  function createApp(root) {
    instanceNo += 1;
    const uid = 'mboc-' + instanceNo;
    const state = {
      profile: CONFIG.initialProfile === 'child' ? 'child' : 'adult',
      query: '',
      category: 'Vše',
      selected: new Map(),
      hydrated: new Map()
    };

    root.classList.add('mboc','mbs-tool','mbs-catalog-tool');
    root.setAttribute('data-mboc-version', VERSION);
    root.innerHTML = heroMarkup(CATALOG_LABELS.title, CATALOG_LABELS.lead, CATALOG_LABELS.privacy, 'mboc');
    const app = root.querySelector('[data-role="app"]');
    const presentation = installPresentation(root);

    function compatibleProducts() {
      return PRODUCTS.filter(function (p) { return p.audience === state.profile; });
    }

    function filteredProducts() {
      const q = state.query.trim().toLocaleLowerCase('cs-CZ');
      return compatibleProducts().filter(function (p) {
        if (state.category !== 'Vše' && p.category !== state.category) return false;
        if (!q) return true;
        const haystack = [p.name,p.summary,p.package,p.category,p.form].concat(p.tags || []).join(' ').toLocaleLowerCase('cs-CZ');
        return haystack.indexOf(q) !== -1;
      });
    }

    function setProfile(profile) {
      if (state.profile === profile) return;
      state.profile = profile;
      state.selected.clear();
      state.query = '';
      state.category = 'Vše';
      render();
    }

    let analyticsStarted = false;
    function startAnalytics(){if(analyticsStarted)return;analyticsStarted=true;emit('prekryvy_zahajeni');}
    function toggleProduct(id) {
      if (state.selected.has(id)) state.selected.delete(id);
      else {
        const product = PRODUCT_MAP.get(id);
        if (!product || product.audience !== state.profile) return;
        state.selected.set(id, defaultDoseId(product));
        hydrateProduct(product);
      }
      startAnalytics();
      emit('prekryvy_zmena_vyberu',{product_id:id,selected_count:state.selected.size});
      render();
    }

    function addPreset(id) {
      const preset = PRESETS.find(function (p) { return p.id === id; });
      if (!preset || state.profile !== 'adult') return;
      preset.products.forEach(function (pid) {
        const product = PRODUCT_MAP.get(pid);
        if (product) {
          state.selected.set(pid, defaultDoseId(product));
          hydrateProduct(product);
        }
      });
      startAnalytics();
      emit('prekryvy_vyber_kombinace',{preset_id:id,selected_count:state.selected.size});
      render();
      const panel = root.querySelector('.mboc__selection');
      if (panel) panel.scrollIntoView({ behavior: presentation.reducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
    }

    function setDose(productId, doseId) {
      if (!state.selected.has(productId)) return;
      state.selected.set(productId, doseId);
      emit('prekryvy_zmena_davky',{product_id:productId});
      renderResultsOnly();
    }

    function reset() {
      state.selected.clear();
      render();
    }

    async function hydrateProduct(product) {
      if (!CONFIG.enableLiveProductData || state.hydrated.has(product.id)) return;
      const url = absoluteUrl(product.url);
      try {
        let promise = pageCache.get(url);
        if (!promise) {
          promise = fetch(url, { credentials: 'same-origin' }).then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.text();
          }).then(function (html) {
            const doc = new DOMParser().parseFromString(html, 'text/html');
            const image = doc.querySelector('meta[property="og:image"]') || doc.querySelector('meta[name="twitter:image"]');
            const price = doc.querySelector('meta[property="product:price:amount"]') || doc.querySelector('[itemprop="price"]');
            return {
              image: image ? image.content : '',
              price: price ? (price.content || price.getAttribute('content') || price.textContent || '').trim() : ''
            };
          });
          pageCache.set(url, promise);
        }
        const data = await promise;
        state.hydrated.set(product.id, data);
        updateHydratedProductUI(root, product, data);
      } catch (error) {
        if (CONFIG.debug) console.warn('[MBOC] Live product data failed', product.id, error);
      }
    }

    function productCard(p) {
  const selected = state.selected.has(p.id);
  const hydrated = state.hydrated.get(p.id);
  return '<article class="mboc__product mbs-catalog__card' + (selected ? ' is-selected mbs-catalog__card--selected' : '') +
    '"><div class="mboc__product-media mbs-catalog__card-media"><img class="mboc__product-image mbs-catalog__card-image' +
    (hydrated && hydrated.image ? ' is-hydrated' : '') + '" src="' + escapeHtml(productImageSrc(p, hydrated)) + '" alt="' +
    escapeHtml(p.name) + '" loading="lazy" data-product-image-id="' + escapeHtml(p.id) + '">' + selectedBadge(selected) + '</div>' +
    '<div class="mbs-catalog__card-copy"><p class="mbs-catalog__card-category">' + escapeHtml(p.category) + ' · ' + escapeHtml(p.package) +
    '</p><h3 class="mboc__product-title mbs-catalog__card-title">' + escapeHtml(p.name) + '</h3><p class="mboc__product-summary mbs-catalog__card-summary">' +
    escapeHtml(p.summary) + '</p>' + (p.tags.length ? '<div class="mboc__tags mbs-catalog__tags">' + p.tags.map(function(tag) {
      return '<span class="mbs-catalog__tag">' + escapeHtml(tag) + '</span>';
    }).join('') + '</div>' : '') + '<div class="mboc__product-actions mbs-catalog__card-actions"><button type="button" class="mboc__button mbs-button ' +
    (selected ? 'mbs-catalog__select-product--remove' : '') + '" data-action="' + (selected ? 'scroll-selection' : 'toggle') +
    '" data-product-id="' + escapeHtml(p.id) + '"' + (selected ? '' : ' aria-pressed="false"') + '>' +
    (selected ? CATALOG_ICONS.check + escapeHtml(CATALOG_LABELS.dose) : CATALOG_ICONS.plus + escapeHtml(CATALOG_LABELS.add)) +
    '</button><a class="mboc__button mbs-button" href="' + escapeHtml(p.url) + '" target="_blank" rel="noopener">Detail</a></div></div></article>';
}

    function selectedCard(p) {
      const doseId = state.selected.get(p.id);
      const hydration = state.hydrated.get(p.id);
      const imageSrc = productImageSrc(p, hydration);
      return '<div class="mboc__selected mbs-catalog__selected-item" data-selected-id="' + escapeHtml(p.id) + '"><div class="mboc__selected-top mbs-catalog__selected-top"><div class="mboc__selected-main"><div class="mboc__selected-visual"><img class="mboc__selected-image mbs-catalog__selected-image' + (hydration && hydration.image ? ' is-hydrated' : '') + '" src="' + escapeHtml(imageSrc) + '" alt="' + escapeHtml(p.name) + '" loading="lazy" data-product-image-id="' + escapeHtml(p.id) + '"></div><div><h3 class="mboc__selected-name mbs-catalog__selected-name">' + escapeHtml(p.name) + '</h3><div class="mboc__product-meta mbs-catalog__meta" data-role="live-price" data-product-id="' + escapeHtml(p.id) + '">' + (hydration && hydration.price ? 'Aktuální cena: ' + escapeHtml(displayLivePrice(hydration.price)) : escapeHtml(p.package)) + '</div></div></div><button type="button" class="mboc__remove mbs-button mbs-catalog__remove" data-action="remove" data-product-id="' + escapeHtml(p.id) + '" aria-label="Odebrat ' + escapeHtml(p.name) + '">' + CATALOG_ICONS.close + '</button></div><label class="mboc__dose-label" for="' + uid + '-dose-' + escapeHtml(p.id) + '">Denní dávka</label><select class="mboc__dose mbs-input" id="' + uid + '-dose-' + escapeHtml(p.id) + '" data-action="dose" data-product-id="' + escapeHtml(p.id) + '">' + p.doses.map(function (d) { return '<option value="' + escapeHtml(d.id) + '"' + (d.id === doseId ? ' selected' : '') + '>' + escapeHtml(d.label) + '</option>'; }).join('') + '</select></div>';
    }

    function resultMarkup() {
      if (!state.selected.size) return '<section class="mboc__results" aria-live="polite" tabindex="-1"><div class="mboc__empty mbs-catalog__empty">Vyberte alespoň jeden produkt. Překryvy se zobrazí automaticky.</div></section>';
      const calc = calculateSelection(state.selected, state.profile);
      const groups = {};
      calc.rows.forEach(function (row) { (groups[row.def.group] || (groups[row.def.group] = [])).push(row); });
      const warnings = calc.warnings.length ? '<div class="mboc__warnings"><h2 class="mboc__section-title mbs-catalog__section-title">Důležitá upozornění</h2>' + calc.warnings.map(function (w) { return '<div class="mboc__warning' + (w.danger ? ' is-danger' : '') + '"><strong>' + CATALOG_ICONS.info + escapeHtml(w.title) + '</strong>' + escapeHtml(w.text) + '</div>'; }).join('') + '</div>' : '';
      const tables = Object.keys(groups).map(function (group) {
        const rows = groups[group].map(function (row) {
          const nrv = row.nrvPercent == null ? '—' : formatNumber(row.nrvPercent) + ' %';
          const limit = row.def.limit && state.profile === 'adult' ? '<div class="mboc__product-meta mbs-catalog__meta">' + escapeHtml(row.def.limitType) + ': ' + formatNumber(row.def.limit) + ' ' + escapeHtml(row.def.unit) + '</div>' : '';
          const sources = row.sources.map(function (s) { return '<li><strong>' + escapeHtml(s.productName) + ':</strong> ' + formatNumber(s.amount) + ' ' + escapeHtml(row.def.unit) + ' (' + escapeHtml(s.doseLabel) + ')</li>'; }).join('');
          const note = row.def.note ? '<div class="mboc__product-meta mbs-catalog__meta">' + escapeHtml(row.def.note) + '</div>' : '';
          return '<tr><th scope="row"><span class="mboc__substance">' + escapeHtml(row.def.label) + '</span>' + note + '</th><td><span class="mboc__amount">' + formatNumber(row.total) + ' ' + escapeHtml(row.def.unit) + '</span>' + limit + '</td><td class="mboc__nrv">' + nrv + '</td><td class="mboc__sources"><span>' + row.sources.length + ' ' + (row.sources.length === 1 ? 'produkt' : row.sources.length < 5 ? 'produkty' : 'produktů') + '</span><details><summary>Zobrazit zdroje</summary><ul>' + sources + '</ul></details></td><td><span class="mboc__status mboc__status--' + escapeHtml(row.status) + '">' + escapeHtml(row.statusText) + '</span></td></tr>';
        }).join('');
        return '<section class="mboc__group"><h3>' + escapeHtml(group) + '</h3><div class="mboc__table-scroll mbs-scroll" tabindex="0" role="region" aria-label="' + escapeHtml(group) + '"><table class="mboc__table mbs-table"><thead><tr><th scope="col">Látka</th><th scope="col">Součet z doplňků</th><th scope="col">% RHP</th><th scope="col">Zdroje</th><th scope="col">Vyhodnocení</th></tr></thead><tbody>' + rows + '</tbody></table></div></section>';
      }).join('');
      const summary = '<section class="mboc__post-table"><h2 class="mboc__section-title mbs-catalog__section-title">Souhrn výsledku</h2><p class="mboc__section-intro mbs-catalog__section-note">Součty odpovídají nastaveným denním dávkám vybraných produktů. Nejde o doporučení ke změně dávkování.</p><div class="mboc__summary-cards"><div class="mboc__summary-card"><strong>' + state.selected.size + '</strong><span>vybraných produktů</span></div><div class="mboc__summary-card"><strong>' + calc.overlapCount + '</strong><span>látek z více produktů</span></div><div class="mboc__summary-card"><strong>' + (state.profile === 'adult' ? calc.nrvOverCount : '—') + '</strong><span>látek na 100 % RHP a více</span></div><div class="mboc__summary-card"><strong>' + calc.limitWarningCount + '</strong><span>kontrolních upozornění</span></div></div>' + warnings + '</section>';
      return '<section class="mboc__results" aria-live="polite" tabindex="-1">' + summary + '<p class="mboc__scroll-help">' + escapeHtml(CATALOG_LABELS.swipe) + '</p>' + tables + '<div class="mboc__footnotes mbs-catalog__footnotes"><p><strong>Jak výsledek číst:</strong> RHP je referenční hodnota příjmu pro označování potravin, nikoli maximální bezpečná dávka. Hodnota UL nebo „bezpečná úroveň“ je kontrolní orientační hranice pro dlouhodobý celkový příjem; nástroj však sčítá pouze vybrané doplňky a nezahrnuje stravu, léky ani jiné přípravky.</p><p>Nástroj je určen pro orientační kontrolu deklarovaných látek u produktů MyBears. Nehodnotí diagnózu, laboratorní výsledky, interakce všech léčiv ani individuální potřebu. Těhotné a kojící ženy, děti a lidé s onemocněním nebo pravidelnou medikací mají kombinaci konzultovat s lékařem nebo lékárníkem.</p><p>Data produktů ověřena k ' + escapeHtml(DATA_VERIFIED_AT) + '. Před použitím vždy zkontrolujte aktuální etiketu konkrétního balení.</p></div><div class="mboc__results-actions"><button type="button" class="mboc__button mbs-button mboc__button--secondary" data-action="print">Vytisknout výsledek / uložit jako PDF</button><button type="button" class="mboc__button mbs-button mboc__button--ghost" data-action="reset">Vymazat výběr</button></div></section>';
    }

    function renderResultsOnly() {
      const old = app.querySelector('.mboc__results');
      if (old) old.outerHTML = resultMarkup();
      const count = app.querySelector('.mboc__selection-count');
      if (count) count.textContent = String(state.selected.size);
    }

    function render() {
      renderWithFocus(app, function () { renderMarkup(); presentation.refresh(); });
    }

    function renderMarkup() {
      const categories = ['Vše','Gummies','Kapsle a softgely','Kolageny'];
      const products = filteredProducts();
      const selectedProducts = Array.from(state.selected.keys()).map(function (id) { return PRODUCT_MAP.get(id); }).filter(Boolean);
      app.innerHTML = '<section class="mboc__profile mbs-catalog__profile"><div class="mboc__profile-copy"><strong>Pro koho součet kontrolujete?</strong><small>Referenční hodnoty a kontrolní hranice se u dětí a dospělých liší.</small></div><div class="mboc__segmented mbs-catalog__segmented" role="group" aria-label="Cílová skupina"><button type="button" data-action="profile" data-profile="adult" class="mbs-filter ' + (state.profile === 'adult' ? 'is-active' : '') + '" aria-pressed="' + String(state.profile === 'adult') + '">Dospělý</button><button type="button" data-action="profile" data-profile="child" class="mbs-filter ' + (state.profile === 'child' ? 'is-active' : '') + '" aria-pressed="' + String(state.profile === 'child') + '">Dítě od 3 let</button></div></section>' + (state.profile === 'child' ? '<div class="mboc__notice mbs-catalog__notice mboc__notice--warning"><p><strong>Dětský režim:</strong> nástroj zobrazí deklarované součty, ale nebude je porovnávat s dospělými RHP ani horními hranicemi. Kombinaci více doplňků ověřte s pediatrem.</p></div>' : '') + '<section class="mboc__presets mbs-catalog__presets-section"><h2 class="mboc__section-title mbs-catalog__section-title">Rychlé načtení balíčku</h2><p class="mboc__section-intro mbs-catalog__section-note">Balíček se rozloží na jednotlivé produkty, takže u každého můžete upravit skutečnou denní dávku.</p>' + (state.profile === 'adult' ? '<div class="mboc__preset-list mbs-catalog__presets">' + PRESETS.map(function (p) { return '<button type="button" class="mboc__preset mbs-catalog__preset mbs-choice" data-action="preset" data-preset-id="' + escapeHtml(p.id) + '">' + presetIcon(p.id) + '<span>' + escapeHtml(p.name) + '</span></button>'; }).join('') + '</div>' : '<div class="mboc__notice mbs-catalog__notice"><p>Pro dětskou kategorii nejsou v této verzi společné balíčky určené jednomu dítěti.</p></div>') + '</section><div class="mboc__workspace mbs-catalog__workspace"><section class="mboc__catalog"><h2 class="mboc__section-title mbs-catalog__section-title mbs-catalog__section-title--catalog">1. Vyberte produkty</h2><div class="mboc__toolbar"><label><span class="mboc__sr mbs-catalog__sr">Hledat produkt</span><span class="mbs-catalog__search-box">' + CATALOG_ICONS.search + '<input class="mboc__search mbs-catalog__input mbs-input" type="search" placeholder="Hledat podle názvu nebo složení…" value="' + escapeHtml(state.query) + '" data-action="search"></span></label><button type="button" class="mboc__button mbs-button mboc__button--ghost" data-action="clear-search">Vymazat hledání</button></div><div class="mboc__tabs mbs-catalog__tabs" role="group" aria-label="Kategorie produktů">' + categories.map(function (c) { return '<button type="button" class="mboc__tab mbs-filter' + (state.category === c ? ' is-active' : '') + '" data-action="category" data-category="' + escapeHtml(c) + '" aria-pressed="' + String(state.category === c) + '">' + escapeHtml(c) + '</button>'; }).join('') + '</div><div class="mboc__product-grid mbs-catalog__grid">' + (products.length ? products.map(productCard).join('') : '<div class="mboc__empty mbs-catalog__empty">Pro zadaný filtr nebyl nalezen žádný produkt.</div>') + '</div></section><aside class="mboc__selection mbs-catalog__summary" data-mbs-selection data-expanded="false" data-empty="' + String(!state.selected.size) + '"><div class="mboc__panel mbs-catalog__panel mbs-mobile-panel">' + selectionBar(String(state.selected.size), uid + '-selection') + '<div class="mbs-catalog__selection-body" id="' + uid + '-selection"><div class="mboc__selection-head mbs-catalog__selection-head"><div><h2 class="mboc__section-title mbs-catalog__section-title">2. Nastavte dávky</h2><div class="mboc__product-meta mbs-catalog__meta">Součet se přepočítává okamžitě.</div></div><div class="mboc__selection-count mbs-catalog__selection-count" role="status" aria-label="Počet vybraných produktů">' + state.selected.size + '</div></div><div class="mboc__selected-list mbs-catalog__selected-list">' + (selectedProducts.length ? selectedProducts.map(selectedCard).join('') : '<div class="mboc__empty mbs-catalog__empty">Zatím nemáte vybraný žádný produkt.</div>') + '</div><div class="mboc__selection-actions mbs-catalog__panel-actions"><button type="button" class="mboc__button mbs-button mboc__button--ghost" data-action="reset"' + (state.selected.size ? '' : ' disabled') + '>Vymazat vše</button><button type="button" class="mboc__button mbs-button mboc__button--primary mbs-button--primary" data-action="scroll-results"' + (state.selected.size ? '' : ' disabled') + '>Přejít na výsledek</button></div></div></div></aside></div>' + resultMarkup();
      products.forEach(function (product) { hydrateProduct(product); });
      selectedProducts.forEach(function (product) { hydrateProduct(product); });
    }

    app.addEventListener('click', function (event) {
      const control = event.target.closest('[data-action]');
      if (!control) return;
      const action = control.getAttribute('data-action');
      if (action === 'profile') setProfile(control.getAttribute('data-profile'));
      else if (action === 'toggle' || action === 'remove') toggleProduct(control.getAttribute('data-product-id'));
      else if (action === 'category') { state.category = control.getAttribute('data-category'); render(); }
      else if (action === 'clear-search') { state.query = ''; render(); }
      else if (action === 'preset') addPreset(control.getAttribute('data-preset-id'));
      else if (action === 'reset') reset();
      else if (action === 'print') window.print();
      else if (action === 'scroll-selection') {
        presentation.expand();
        const id = control.getAttribute('data-product-id');
        const dose = root.querySelector('#' + uid + '-dose-' + cssEscape(id));
        if (dose) {
          dose.focus({preventScroll:true});
          dose.scrollIntoView({behavior: presentation.reducedMotion() ? 'auto' : 'smooth', block:'center'});
        }
      }
      else if (action === 'scroll-results') {
        const results = root.querySelector('.mboc__results');
        if (results) {
          results.focus({preventScroll:true});
          results.scrollIntoView({behavior: presentation.reducedMotion() ? 'auto' : 'smooth', block:'start'});
        }
      }
    });

    app.addEventListener('input', function (event) {
      if (event.target.matches('[data-action="search"]')) {
        state.query = event.target.value;
        const grid = app.querySelector('.mboc__product-grid');
        if (grid) {
          const products = filteredProducts();
          grid.innerHTML = products.length ? products.map(productCard).join('') : '<div class="mboc__empty mbs-catalog__empty">Pro zadaný filtr nebyl nalezen žádný produkt.</div>';
        }
      }
    });

    app.addEventListener('change', function (event) {
      if (event.target.matches('[data-action="dose"]')) setDose(event.target.getAttribute('data-product-id'), event.target.value);
    });

    render();
    emit('prekryvy_otevreni');
    return { state: state, calculate: function () { return calculateSelection(state.selected, state.profile); }, reset: reset };
  }

  function mount(root) {
    if (!root || root.getAttribute('data-mboc-mounted') === 'true') return null;
    root.setAttribute('data-mboc-mounted', 'true');
    injectStyles();
    return createApp(root);
  }

  function autoMount() {
    document.querySelectorAll(ROOT_SELECTOR).forEach(mount);
  }

  window.MyBearsOverlapChecker = Object.freeze({
    version: VERSION,
    dataVerifiedAt: DATA_VERIFIED_AT,
    products: PRODUCTS,
    substances: SUBSTANCES,
    presets: PRESETS,
    calculate: function (selection, profile) {
      const map = selection instanceof Map ? selection : new Map(Object.entries(selection || {}));
      return calculateSelection(map, profile || 'adult');
    },
    mount: mount
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoMount, { once: true });
  else autoMount();
})();

