// Madplanens data og regler. Bruges både af siden (window.Core) og af Node (test).
(function(root){
// id | navn | kcal | protein | fedt (pr. 100 g) | pakke g | pakkenavn | holder dage efter åbning | afdeling | undgå-mærker | g pr. stk | farve | form
const ING={},add=(a,t)=>t.trim().split('\n').forEach(l=>{const p=l.split('|').map(x=>x.trim());ING[p[0]]={id:p[0],n:p[1],k:+p[2],p:+p[3],f:+p[4],pack:+p[5],pn:p[6],days:+p[7],aisle:a,tags:p[8]?p[8].split(' '):[],pc:+p[9]||0,col:p[10],sh:p[11]}});
add('Frugt og grønt',`
agurk|Agurk|12|0.7|0.1|350|stk|5||350|#a9d67a|r
tomat|Tomater|20|0.9|0.2|500|bakke|7||80|#e2412e|r
peber|Rød peberfrugt|31|1|0.3|150|stk|5||150|#d8232a|s
gulerod|Gulerødder|36|0.8|0.2|1000|pose|14||80|#f28a1e|s
loeg|Løg|40|1.1|0.1|1000|net|40||100|#ead9e6|s
hvidloeg|Hvidløg|140|6|0.5|50|hoved|40||5|#f6efdc|g
squash|Squash|17|1.2|0.3|300|stk|5||300|#8fbf4d|r
broccoli|Broccoli|34|2.8|0.4|400|stk|5||400|#3f8f3a|b
blomkaal|Blomkål|25|1.9|0.3|700|hoved|6||700|#f5efd9|b
hvidkaal|Hvidkål|25|1.3|0.1|1000|hoved|14||1000|#d5e8b0|s
spinat|Frisk spinat|23|2.9|0.4|200|pose|3|||#2f7d3b|l
salat|Romainesalat|17|1.2|0.3|200|pose|5|||#7dbb4a|l
champ|Champignoner|22|3.1|0.3|250|bakke|4||18|#d9c3a5|b
kartoffel|Kartofler|77|2|0.1|1000|pose|21||80|#f0cf6b|k
soed|Sød kartoffel|86|1.6|0.1|300|stk|14||300|#ee7b30|k
aubergine|Aubergine|25|1|0.2|300|stk|6||300|#5b2a6e|r
porre|Porre|31|1.5|0.3|200|stk|8||200|#a8cf7c|r
selleri|Knoldselleri|42|1.5|0.3|700|stk|14||700|#f3ead0|k
roedbede|Rødbeder|43|1.6|0.2|1000|pose|14||100|#8c1d4f|r
aeble|Æbler|52|0.3|0.2|750|pose|21||125|#d63a35|r
banan|Banan|89|1.1|0.3|120|stk|5||120|#fbe28a|r
appelsin|Appelsin|47|0.9|0.1|160|stk|14||160|#ff9d1f|r
citron|Citron|29|1.1|0.3|100|stk|14||100|#ffdc3a|r
paere|Pære|57|0.4|0.1|160|stk|6||160|#cdd96a|r
persille|Persille|36|3|0.8|30|bundt|5|||#3c8c36|l`);
add('Køl',`
skyr|Skyr naturel|62|11|0.2|1000|bæger|5|maelk||#ffffff|c
hytte|Hytteost, mager|75|12|1.5|250|bæger|4|maelk||#fffaf0|g
aeg|Æg|137|12.6|9.6|600|bakke med 10|21|aeg|60|#ffb81c|e
feta|Salatost, light|160|16|10|200|pakke|5|maelk||#ffffff|k
mozz|Mozzarella, light|160|20|9|125|pose|2|maelk||#fffdf4|r
sojayog|Sojayoghurt, usødet|55|4.5|2.5|750|bæger|5|soja||#ffffff|c
tofu|Tofu naturel|125|13|7.5|200|pakke|3|soja||#fff6e0|k
vost|Revet ost, vegansk|280|1|22|150|pose|7|||#f7e3a0|g
paalaeg|Kalkunpålæg|100|21|1.5|100|pakke|4|koed||#f0b9a6|r`);
add('Kød og fisk',`
kylling|Kyllingebryst|106|23|1.5|450|bakke|2|koed||#e9b872|s
kalkun|Hakket kalkun, max 7 % fedt|125|20|5|400|bakke|2|koed||#c98a5a|g
okse|Hakket oksekød, max 7 % fedt|135|21|6|400|bakke|2|koed okse||#8a4b32|g
lam|Lammekød i tern, magert|130|20|5.5|400|bakke|2|koed||#9c4a3c|k
laks|Laksefilet|200|20|13|250|pakke med 2|2|fisk||#ff9a76|f`);
add('Frost',`
torsk|Torskefilet, frost|75|17|0.6|400|pose|90|fisk||#fbf3e6|f
rejer|Rejer, frost|75|17|0.8|300|pose|90|fisk||#ff9b83|r
baer|Blandede bær, frost|45|1|0.4|500|pose|120|||#8c1d57|g
aerter|Ærter, frost|75|5|0.5|500|pose|120|||#6fb43f|g
wok|Wokgrønt, frost|35|2|0.3|600|pose|120|||#d99a2b|s
edamame|Edamamebønner, frost|125|11|5|400|pose|120|soja||#8cc651|g`);
add('Kolonial',`
ris|Brune ris|350|7.5|2.7|1000|pose|300|||#e6d3a8|g
bulgur|Bulgur|345|12|1.3|500|pose|300|gluten||#dcb56a|g
pasta|Fuldkornspasta|340|13|2.5|500|pose|300|gluten||#d0a163|s
linser|Røde linser|345|24|1.5|500|pose|300|||#ef8a4a|g
kikaert|Kikærter|120|7|2|240|dåse|3|||#e5c078|g
kidney|Kidneybønner|110|8|0.6|240|dåse|3|||#7d1f2b|g
dtomat|Hakkede tomater|22|1.2|0.2|400|dåse|3|||#d1331f|c
kokos|Kokosmælk, light|70|0.7|6.5|400|dåse|3|||#fbf6ea|c
majs|Majs|85|2.8|1.5|285|dåse|3|||#ffcf33|g
bbeans|Hvide bønner i tomat|80|4.8|0.4|400|dåse|3|||#e0713a|g
tahin|Tahin|600|20|54|300|glas|200|sesam||#e3cfa0|g
tun|Tun i vand|110|25|1|120|dåse|2|fisk||#e0b79d|k
makrel|Makrel i tomat|200|12|14|125|dåse|2|fisk||#d65a35|k
havre|Havregryn|370|13|7|1000|pose|300|gluten||#e8d5ae|g
mandel|Mandler|600|21|52|200|pose|200|noedder|1.2|#a8652f|g`);
add('Brød',`
rug|Rugbrød med kerner|215|6.5|3|800|pakke|7|gluten|45|#6b4226|k
wrap|Fuldkornswraps|290|8.5|6|370|pakke med 6|5|gluten|62|#e7c78f|w
pita|Fuldkornspita|245|9|2|360|pakke med 6|5|gluten|60|#dcb87c|w
knaek|Knækbrød|350|10|4|250|pakke|100|gluten|12|#c08a4a|k
gbrod|Glutenfrit kernebrød|240|5|6|500|pakke|5||40|#a9794a|k
gwrap|Glutenfri tortillas|280|4.5|6|160|pakke med 4|5||40|#ecd9a6|w
ghavre|Glutenfri havregryn|370|13|7|1000|pose|300|||#e8d5ae|g
riskiks|Riskiks med salt|385|8|3|100|pakke|60||8|#efe3c8|k`);
add('Tjek skabet',`
olie|Olivenolie|884|0|100|500|flaske|300|||#e8d36a|x
soja|Sojasauce|60|8|0|250|flaske|300|gluten soja||#3a1f14|x
tamari|Glutenfri sojasauce (tamari)|60|9|0|250|flaske|300|soja||#3a1f14|x
bouillon|Grøntsagsbouillon|10|0.5|0.2|100|pakke|300|||#d9a441|x
pure|Tomatpuré|80|4.5|0.5|140|tube|60|||#c62f1c|x
sennep|Dijonsennep|140|7|10|200|glas|200|||#e0ac2b|x
karry|Karry|325|13|14|30|glas|300|||#e0a51c|x
spids|Spidskommen|375|18|22|30|glas|300|||#a8763e|x
kanel|Kanel|250|4|1.2|30|glas|300|||#a5642e|x
timian|Tørret timian|280|9|7.4|15|glas|300|||#7a8a4a|x
paprika|Røget paprika|290|14|13|30|glas|300|||#b7351c|x`);
const PANTRY='Tjek skabet',AISLES=['Frugt og grønt','Kød og fisk','Køl','Brød','Kolonial','Frost',PANTRY];

// id | navn | type (b/l/d/s) | minutter | gruppe | X = god til madkasser | gram pr. basisportion | trin
const REC={};`
skyrbaer|Skyr med bær og havregryn|b|3|maelk||skyr:200 baer:80 havre:25 mandel:4|Kog de frosne bær i 1 minut, og lad dem køle lidt.|Kom skyr over, og drys med havregryn og hakkede mandler.
groed|Havregrød med æble og kanel|b|8|korn||havre:50 aeble:125 mandel:5|Kog havregryn med 2,5 dl vand og lidt salt i 4 minutter under omrøring.|Skær æblet i tern, og vend halvdelen i grøden med kanel.|Top med resten af æblet og mandlerne.
omelet|Omelet med spinat og tomat|b|10|aeg||aeg:120 spinat:50 tomat:100 olie:3 appelsin:80|Svits spinaten i olien, til den falder sammen.|Pisk æggene med salt og peber, og hæld dem over.|Lad omeletten stivne ved svag varme. Server med tomat og en halv appelsin.
rugaeg|Rugbrød med æg og tomat|b|9|aeg||rug:45 aeg:60 tomat:100 hytte:60|Kog ægget i 8 minutter, og køl det under koldt vand.|Smør hytteost på rugbrødet.|Læg skiver af æg og tomat på, og drys med peber.
overnight|Natgrød med skyr og bær|b|5|maelk||havre:35 skyr:150 baer:80 aeble:40|Kog de frosne bær i 1 minut, og køl dem af.|Rør havregryn, skyr og 1 dl vand sammen aftenen før. Læg bærrene øverst, og stil glasset i køleskabet.|Top med æble i tern om morgenen.
bananpande|Bananpandekager med bær|b|12|aeg||banan:100 aeg:90 baer:70 olie:2|Mos bananen, og pisk den med æggene.|Bag små pandekager i den smule olie, 2 minutter på hver side.|Kog bærrene i 1 minut, og hæld dem over.
frugtskaal|Frugtskål med mandler|b|5|frugt||aeble:125 appelsin:160 baer:60 mandel:12|Kog de frosne bær i 1 minut, og skær æble og appelsin i tern.|Vend frugten med bærrene, og drys med mandler.
tunsalat|Tunsalat med kikærter og citron|l|10|fisk||tun:80 kikaert:110 agurk:100 tomat:100 salat:40 citron:20 olie:4|Skyl kikærterne, og lad tunen dryppe af.|Skær agurk, tomat og salat groft.|Vend det hele med citronsaft, olie, salt og peber.
kylwrap|Kyllingewrap med sprød kål|l|12|kylling||wrap:62 kylling:100 hvidkaal:70 gulerod:50 skyr:40 olie:2|Skær kyllingen i strimler, og steg den 6 minutter i olien.|Snit kål og gulerod fint, og vend det med skyr, citron og peber.|Fyld wrappen, rul den stramt, og skær den over.
makrelmad|Rugbrød med makrel og agurk|l|5|fisk||rug:90 makrel:62 agurk:120 tomat:60|Fordel makrellen på rugbrødet.|Læg agurk på, og spis resten af grøntsagerne til.
kalkunmad|Rugbrød med kalkun og råkost|l|8|kylling||rug:90 paalaeg:50 hytte:60 gulerod:100 aeble:60 citron:10|Riv gulerod og æble, og vend det med citronsaft.|Smør hytteost på rugbrødet, og læg kalkun på.|Top med råkost.
linsesalat|Lun linsesalat med salatost|l|18|baelg||linser:55 tomat:120 agurk:100 spinat:40 feta:40 olie:3|Kog linserne 9 minutter, så de stadig har bid. Hæld vandet fra.|Skær tomat og agurk i tern.|Vend linser, grønt og spinat med olie. Smuldr salatost over.
kyllsalat|Kyllingesalat med appelsin|l|15|kylling||kylling:130 salat:60 appelsin:120 agurk:80 bulgur:35 olie:4|Kog bulguren efter pakkens anvisning.|Steg kyllingen 6-7 minutter på hver side, til den er gennemstegt.|Skær appelsin og grønt, og vend alt med olie, salt og peber.
blomsuppe|Blomkålssuppe med rugcroutoner|l|20|groent||blomkaal:250 kartoffel:100 loeg:50 skyr:50 rug:45 olie:4 bouillon:4|Kog blomkål, kartoffel og løg i 4 dl bouillon i 15 minutter.|Blend suppen, og rør skyr i. Den må ikke koge bagefter.|Rist rugbrødstern i olien, og drys dem over.
aegsalat|Æggesalat på rugbrød|l|12|aeg||aeg:90 skyr:50 rug:90 sennep:5 agurk:120 persille:5|Kog æggene i 9 minutter, og hak dem.|Rør æg med skyr, sennep, salt og peber.|Fordel på rugbrødet med agurk og persille.
rejeskaal|Rejeskål med ris og edamame|l|20|fisk||rejer:120 ris:40 edamame:50 agurk:90 gulerod:60 soja:8|Kog risene. Tø rejerne i koldt vand.|Kog edamame i 4 minutter.|Fordel det hele i skåle, og dryp med sojasauce.
bagtkart|Bagt kartoffel med tun og majs|l|15|fisk||kartoffel:240 tun:70 skyr:60 majs:40 salat:40|Prik kartoflerne, og giv dem 8-10 minutter i mikroovnen.|Rør tun, skyr og majs sammen med salt og peber.|Skær kartoflerne op, fyld dem, og server med salat.
kikwrap|Wrap med krydrede kikærter|l|10|baelg||wrap:62 kikaert:90 salat:40 tomat:80 skyr:50 spids:1 olie:3|Rist kikærterne i olie og spidskommen i 4 minutter.|Fyld wrappen med salat, tomat, kikærter og skyr.
kartkik|Kartoffelsalat med kikærter|l|18|baelg||kartoffel:200 kikaert:80 agurk:100 tomat:80 sennep:6 olie:5 persille:5|Kog kartoflerne møre på 15 minutter, og skær dem i skiver.|Rør sennep, olie og lidt eddike eller vand til en dressing.|Vend kartofler, kikærter og grønt i dressingen. Drys med persille.
kalkunsalat|Taco-salat med kalkun|l|15|kylling||kalkun:120 salat:60 tomat:100 majs:50 kidney:60 paprika:1 olie:2|Brun kalkunen i olie med paprika, salt og peber i 8 minutter.|Skær salat og tomat.|Fordel det grønne i skåle, og top med kød, majs og bønner.
torskkart|Bagt torsk med kartofler og ærter|d|30|fisk||torsk:200 kartoffel:220 aerter:80 citron:20 olie:5 persille:5|Bag kartoffelbåde med halvdelen af olien i 30 minutter ved 200 grader.|Læg torsken i et fad med citron, og bag den med de sidste 12-15 minutter.|Kog ærterne i 3 minutter. Server med persille.
laksbroc|Laks med broccoli og bulgur|d|22|fisk||laks:110 broccoli:200 bulgur:35 citron:20 skyr:40|Bag laksen 12-14 minutter ved 200 grader.|Kog bulguren, og damp broccolien i 4 minutter.|Rør skyr med citron, salt og peber, og server til.
kyllwok|Kyllingewok med ris|d|18|kylling||kylling:150 wok:250 ris:45 soja:10 hvidloeg:5 olie:4|Kog risene.|Steg kyllingestrimler i olie og hvidløg i 6 minutter.|Tilsæt wokgrønt og soja, og steg 5 minutter ved høj varme.
rejewok|Rejer med squash og fuldkornspasta|d|18|fisk||rejer:160 squash:150 pasta:55 tomat:120 hvidloeg:5 olie:4 persille:4|Kog pastaen, og gem lidt kogevand.|Svits hvidløg, squash og tomat i olien i 5 minutter.|Vend rejer og pasta i, og varm det igennem med lidt kogevand.
oksebolle|Oksefrikadeller med ovngrønt|d|35|okse||okse:130 gulerod:120 blomkaal:200 kartoffel:130 aeg:20 loeg:40 olie:4|Bag grøntsager i stykker med olien i 30 minutter ved 200 grader.|Rør kød med revet løg, æg, salt og peber, og form frikadeller.|Bag dem på bagepapir ved siden af i 18-20 minutter.
fyldpeber|Fyldte peberfrugter med kalkun|d|35|kylling||peber:300 kalkun:130 ris:30 dtomat:100 feta:25 loeg:40|Kog risene. Brun kalkun og løg uden fedtstof på en slip-let-pande.|Rør tomat og ris i, og smag til.|Fyld peberfrugterne, drys med salatost, og bag 20 minutter ved 200 grader.
torsktom|Torsk i tomat og spinat|d|25|fisk||torsk:200 dtomat:200 spinat:70 kikaert:100 loeg:50 hvidloeg:5 olie:5 paprika:1|Svits løg og hvidløg i olien. Tilsæt tomat og paprika, og lad det simre 8 minutter.|Kom kikærter og spinat i.|Læg torsken i saucen, og lad den trække under låg i 8-10 minutter.
kyllfad|Kylling i fad med rodfrugter|d|40|kylling||kylling:160 gulerod:120 kartoffel:160 loeg:60 citron:20 olie:5 persille:4|Skær grøntsagerne i små stykker, og bag dem med olien i 20 minutter ved 200 grader.|Læg kyllingen ovenpå med citron, salt og peber.|Bag 20 minutter mere, til kødsaften er klar.
omeletaft|Grøn æggekage med kartofler|d|25|aeg||aeg:150 kartoffel:150 broccoli:120 hytte:60 tomat:100 olie:3|Kog kartofler i små tern i 8 minutter, og broccoli de sidste 3.|Hæld piskede æg over grøntsagerne på en smurt pande.|Lad den stivne under låg. Top med hytteost og tomat.
blompizza|Wrap-pizza med champignoner|d|15|maelk||wrap:62 dtomat:80 mozz:62 champ:120 paalaeg:40 salat:50 peber:75|Fordel hakket tomat på wrappen, og krydr med oregano og salt.|Læg champignon, peberfrugt, kalkun og mozzarella på.|Bag 8-10 minutter ved 220 grader. Server med salat.
svampepasta|Pasta med champignon og spinat|d|18|groent||pasta:65 champ:180 spinat:80 hytte:80 hvidloeg:5 olie:4|Kog pastaen, og gem lidt kogevand.|Steg champignonerne gyldne i olien med hvidløg.|Vend spinat, hytteost og kogevand i til en cremet sauce.
kaalwok|Asiatisk kålpande med oksekød|d|20|okse||okse:130 hvidkaal:250 gulerod:100 ris:30 soja:10 hvidloeg:5|Kog risene.|Brun kødet ved høj varme med hvidløg.|Tilsæt snittet kål og gulerod, og steg 6 minutter. Smag til med soja.
chili|Chili con carne med ekstra grønt|d|40|okse|X|okse:100 kidney:80 dtomat:200 peber:75 gulerod:60 loeg:50 ris:35 spids:1 paprika:1 pure:8|Brun kødet i en stor gryde med løg og krydderier.|Tilsæt grønt i tern, tomat, tomatpuré og lidt vand. Simr 25 minutter.|Kom bønnerne i de sidste 5 minutter.|Kog risene, og fordel det hele i kasser.
dahl|Linsedahl med spinat|d|30|baelg|X|linser:70 kokos:70 dtomat:130 spinat:60 loeg:50 hvidloeg:5 ris:25 karry:3|Svits løg, hvidløg og karry i en stor gryde med lidt vand.|Tilsæt linser, tomat, kokosmælk og 2 dl vand pr. portion. Simr 18 minutter.|Vend spinaten i til sidst.|Kog risene, og fordel i kasser.
kyllkarry|Kylling i karry med blomkål|d|35|kylling|X|kylling:140 blomkaal:180 kokos:80 loeg:50 aerter:50 ris:40 karry:3|Svits karry, løg og kylling i en stor gryde i 5 minutter.|Tilsæt blomkål, kokosmælk og lidt vand. Simr 15 minutter.|Kom ærterne i til sidst.|Kog risene, og fordel i kasser.
bolognese|Kalkunbolognese med linser|d|40|kylling|X|kalkun:90 linser:20 dtomat:200 gulerod:70 squash:80 loeg:40 pasta:45 pure:8|Brun kalkun og løg i en stor gryde.|Tilsæt revet gulerod og squash, linser, tomat og lidt vand. Simr 25 minutter.|Kog pastaen, så den stadig har bid.|Fordel pasta og sauce i kasser.
kikgryde|Marokkansk kikærtegryde|d|35|baelg|X|kikaert:140 soed:120 dtomat:180 squash:100 loeg:50 bulgur:30 spids:2 paprika:1 olie:3|Svits løg og krydderier i olien.|Tilsæt sød kartoffel i tern, tomat og lidt vand. Simr 15 minutter.|Kom squash og kikærter i, og simr 8 minutter mere.|Kog bulguren, og fordel i kasser.
kyllbulgur|Kyllingekasser med bulgur og broccoli|d|30|kylling|X|kylling:150 bulgur:50 broccoli:180 gulerod:60 paprika:1 olie:4 skyr:40|Vend kyllingen i olie og paprika, og bag den 20 minutter ved 200 grader.|Kog bulguren, og damp broccolien i 3 minutter.|Skær kyllingen ud, og fordel alt i kasser. Kom skyrdressing i en lille beholder.
gullash|Mager gullash med kartofler|d|45|okse|X|okse:120 kartoffel:220 peber:100 loeg:70 dtomat:130 paprika:2 pure:8 bouillon:3|Brun kødet med løg og paprika i en stor gryde.|Tilsæt kartofler i tern, peberfrugt, tomat og bouillon, så det lige er dækket.|Simr 25 minutter, til kartoflerne er møre. Fordel i kasser.
kalkunkaal|Kålgryde med kalkun og karry|d|30|kylling|X|kalkun:130 hvidkaal:250 gulerod:80 loeg:50 ris:35 karry:3 bouillon:3|Brun kalkun, løg og karry i en stor gryde.|Tilsæt snittet kål, gulerod og 1 dl bouillon pr. portion. Simr 15 minutter.|Kog risene, og fordel i kasser.
bondegryde|Bønnegryde med røget paprika|d|35|baelg|X|kidney:120 kikaert:70 dtomat:200 peber:75 kartoffel:120 loeg:50 paprika:2 olie:3|Svits løg og paprika i olien i en stor gryde.|Tilsæt kartofler i små tern, tomat og lidt vand. Simr 15 minutter.|Kom peberfrugt og bønner i, og simr 8 minutter mere. Fordel i kasser.
gulsuppe|Gulerodssuppe med linser og kokos|d|30|baelg|X|gulerod:250 linser:65 kokos:80 loeg:60 kartoffel:80 karry:2 bouillon:4|Svits løg og karry i en stor gryde med lidt vand.|Tilsæt gulerod og kartoffel i stykker, linser, kokosmælk og 3 dl bouillon pr. portion. Kog 20 minutter.|Blend suppen glat, og smag til med salt og peber. Fordel i kasser.
kyllsuppe|Kyllingesuppe med rodfrugter|d|40|kylling|X|kylling:150 gulerod:130 kartoffel:180 loeg:60 hvidkaal:100 persille:5 bouillon:5 olie:4|Svits løg i olien i en stor gryde.|Tilsæt kylling, grønt i tern og 4 dl bouillon pr. portion. Simr 25 minutter.|Tag kyllingen op, træk den i strimler, og kom den tilbage. Drys med persille.
linsebol|Linsebolognese med squash|d|35|baelg|X|linser:55 dtomat:220 gulerod:80 squash:100 loeg:50 pasta:45 pure:10 olie:3|Svits løg, revet gulerod og squash i olien i en stor gryde.|Tilsæt linser, tomat, tomatpuré og 1,5 dl vand pr. portion. Simr 20 minutter.|Kog pastaen, så den stadig har bid, og fordel det hele i kasser.
kylltaco|Kyllingewraps med majs og salat|d|18|kylling||wrap:62 kylling:130 majs:50 salat:60 tomat:80 skyr:50 paprika:1 olie:2|Steg kylling i strimler med paprika i olien i 7 minutter, til den er gennemstegt.|Skær salat og tomat, og lun wrappen på en tør pande.|Fyld med kylling, majs og grønt, og top med skyr.
kyllspyd|Kyllingespyd med squash og kartofler|d|30|kylling||kylling:160 squash:150 peber:100 kartoffel:180 skyr:60 citron:20 olie:5|Kog kartoflerne møre på 15-18 minutter.|Sæt kylling, squash og peberfrugt på spyd, og pensl med olie, citron, salt og peber.|Grill eller steg spyddene 12 minutter, til kyllingen er gennemstegt. Server med skyr rørt med citron.
lakssalat|Laks med kartofler og sprød salat|d|25|fisk||laks:100 kartoffel:200 salat:70 agurk:100 aerter:50 citron:20 skyr:50|Kog kartoflerne møre. Kog ærterne med de sidste 3 minutter.|Bag eller grill laksen 12-14 minutter ved 200 grader.|Vend salat, agurk, ærter og kartofler med skyr og citron, og læg laksen på.
torskblom|Torsk med ovnbagt blomkål og gulerod|d|35|fisk||torsk:200 blomkaal:250 gulerod:130 bulgur:35 citron:20 olie:6 paprika:1|Bag blomkål og gulerod med olie og paprika i 30 minutter ved 200 grader.|Læg torsken ved med citron de sidste 12-15 minutter.|Kog bulguren, og server til.
okspeber|Oksewok med peberfrugt og broccoli|d|20|okse||okse:120 peber:120 broccoli:150 ris:40 soja:10 hvidloeg:5|Kog risene.|Brun kødet ved høj varme med hvidløg, til det er gennemstegt.|Tilsæt peberfrugt og broccoli i små stykker, og steg 6 minutter. Smag til med soja.
tomsuppe|Tomatsuppe med linser og skyr|l|22|baelg||dtomat:250 linser:45 gulerod:70 loeg:40 skyr:50 olie:4 bouillon:3|Svits løg og gulerod i olien.|Tilsæt linser, tomat og 2,5 dl bouillon, og kog 15 minutter.|Blend suppen, og top med skyr.
graesk|Græsk salat med kikærter|l|10|maelk||agurk:150 tomat:150 peber:75 kikaert:90 feta:45 citron:15 olie:5|Skær agurk, tomat og peberfrugt groft.|Skyl kikærterne, og vend dem med grønt, citron og olie.|Smuldr salatost over.
rejemad|Rugbrød med æg og rejer|l|12|fisk||rug:90 aeg:60 rejer:70 skyr:30 agurk:80 citron:10|Tø rejerne i køleskabet. Kog ægget i 9 minutter.|Læg æg i skiver og rejer på rugbrødet.|Rør skyr med citron, og kom det på. Spis agurk til.
vintersalat|Vintersalat med kylling og æble|l|15|kylling||kylling:120 hvidkaal:120 aeble:80 gulerod:60 mandel:8 skyr:50 sennep:5 olie:3|Steg kyllingen i olien 6-7 minutter på hver side, til den er gennemstegt.|Snit kålen fint, og skær æble og gulerod i tynde strimler.|Vend det med skyr og sennep, og top med kylling og hakkede mandler.
tunpasta|Pastasalat med tun og majs|l|15|fisk||pasta:45 tun:70 majs:40 tomat:100 agurk:80 skyr:50 sennep:4|Kog pastaen, og skyl den kold.|Rør skyr og sennep til en dressing med salt og peber.|Vend pasta, tun, majs og grønt i dressingen.
meaeg|Æg i tomat med salatost og pita|b|10|aeg||aeg:60 tomat:150 feta:25 pita:40 olie:2 paprika:1|Svits tomat i tern i olien med paprika i 4 minutter.|Slå ægget ud i tomaten, og steg under låg, til æg og blomme er stivnet.|Smuldr salatost over, og spis med lun pita.
ukbeans|Æg og bønner på ristet rugbrød|b|8|aeg||rug:45 aeg:60 bbeans:90 tomat:60|Varm bønnerne i en lille gryde.|Kog ægget i 9 minutter, og rist brødet.|Fordel bønner og æg på brødet, og server med tomat.
noknaek|Knækbrød med æg, hytteost og agurk|b|10|aeg||knaek:24 aeg:60 hytte:60 agurk:100 aeble:60|Kog ægget i 9 minutter.|Smør hytteost på knækbrødet, og læg æg og agurk på.|Spis æblet til.
kofta|Oksekofta med bulgursalat|d|28|okse||okse:120 bulgur:40 agurk:100 tomat:120 persille:8 loeg:40 skyr:60 citron:15 spids:2 olie:2|Rør kødet med revet løg, spidskommen, salt og peber, og form aflange kofta.|Steg eller grill dem 10-12 minutter, til de er gennemstegte.|Kog bulguren, og vend den med agurk, tomat, persille og citron. Server med skyr.
shakshuka|Shakshuka med salatost og pita|d|25|aeg||aeg:120 dtomat:200 peber:120 loeg:60 feta:20 pita:50 olie:3 spids:2 paprika:1|Svits løg og peberfrugt i olien med krydderierne i 6 minutter.|Tilsæt tomat, og lad det simre 8 minutter.|Slå æggene ud i saucen, og læg låg på, til de er stivnet. Server med salatost og pita.
shawarma|Kyllingeshawarma i pita med kålsalat|d|25|kylling||kylling:140 pita:70 hvidkaal:90 agurk:80 tomat:80 skyr:60 citron:10 olie:3 spids:2 paprika:1|Vend kylling i strimler med olie, spidskommen og paprika, og steg den 7 minutter, til den er gennemstegt.|Snit kålen fint, og vend den med citron og salt.|Fyld lune pitabrød med kylling, kål, agurk og tomat, og top med skyr.
tahintorsk|Bagt torsk med tahinsauce og ris|d|28|fisk||torsk:200 ris:40 tahin:12 spinat:80 tomat:100 citron:20 hvidloeg:5 olie:3|Kog risene. Bag torsken med tomat og olie 12-15 minutter ved 200 grader.|Rør tahin med citron, revet hvidløg og 2-3 spsk. vand.|Damp spinaten kort, og server med saucen over fisken.
linris|Linser og ris med gyldne løg|d|35|baelg|X|linser:60 ris:35 loeg:120 gulerod:80 skyr:50 olie:6 spids:2|Steg løg i tynde skiver gyldne i olien i en stor gryde på 12 minutter. Tag halvdelen fra.|Tilsæt ris, spidskommen og 3 dl vand pr. portion, og kog 15 minutter. Kom linser og revet gulerod i, og kog 10 minutter mere.|Fordel i kasser, og top med de gyldne løg. Kom skyr i en lille beholder.
aubgryde|Auberginegryde med kikærter|d|35|baelg|X|aubergine:200 kikaert:140 dtomat:200 loeg:60 hvidloeg:5 bulgur:35 olie:6 spids:2|Svits løg, hvidløg og aubergine i tern i olien i 8 minutter.|Tilsæt tomat, kikærter, spidskommen og lidt vand. Simr 20 minutter, til auberginen er helt mør.|Kog bulguren, og fordel i kasser.
lamgryde|Lammegryde med kanel og bulgur|d|75|lam|X|lam:120 dtomat:150 gulerod:100 loeg:70 kikaert:50 bulgur:35 spids:2 kanel:1 olie:2|Brun kødet i olien i en stor gryde med løg og krydderier.|Tilsæt tomat, gulerod og 1,5 dl vand pr. portion. Simr under låg i 55-60 minutter, til kødet er mørt.|Kom kikærterne i de sidste 10 minutter. Kog bulguren, og fordel i kasser.
kylcitron|Kylling med citron, kikærter og spinat|d|35|kylling|X|kylling:140 kikaert:80 spinat:80 loeg:60 citron:25 ris:35 olie:3 spids:2|Brun kylling i tern med løg og spidskommen i olien i en stor gryde.|Tilsæt kikærter, citronsaft og 1 dl vand pr. portion. Simr 15 minutter.|Vend spinaten i til sidst. Kog risene, og fordel i kasser.
tabbouleh|Tabbouleh med kylling|l|20|kylling||kylling:110 bulgur:35 tomat:120 agurk:100 persille:15 citron:20 olie:4|Kog bulguren, og køl den af.|Steg kyllingen 6-7 minutter på hver side, til den er gennemstegt.|Hak persille, tomat og agurk fint, og vend det med bulgur, citron og olie. Læg kyllingen på.
fattoush|Fattoush med salatost og sprød pita|l|12|maelk||pita:50 salat:60 tomat:120 agurk:120 peber:50 feta:45 citron:15 olie:5|Rist pitabrødet sprødt i ovnen, og bræk det i stykker.|Skær grøntsagerne groft, og vend dem med citron, olie og salt.|Top med salatost og pita lige før servering.
adas|Linsesuppe med citron|l|25|baelg||linser:65 gulerod:80 loeg:50 kartoffel:50 citron:20 olie:3 spids:2 bouillon:3|Svits løg, gulerod og spidskommen i olien.|Tilsæt linser, kartoffel og 4 dl bouillon, og kog 18 minutter.|Blend suppen, og smag til med citron.
falafel|Ovnbagte falafler i pita|l|30|baelg||kikaert:110 pita:55 persille:8 loeg:25 salat:40 tomat:60 skyr:40 spids:2 olie:3|Blend kikærter, løg, persille og spidskommen groft med salt.|Form små flade falafler, pensl med olie, og bag 20 minutter ved 200 grader.|Fyld pitabrødet med falafler, salat og tomat, og top med skyr.
hummus|Hummus med pita og grøntsagsstave|l|10|baelg||kikaert:110 tahin:10 citron:15 pita:45 gulerod:100 agurk:100 peber:50 spids:1|Blend kikærter, tahin, citron, spidskommen og lidt vand til en glat hummus.|Skær grøntsagerne i stave, og lun pitabrødet.|Server det hele sammen.
cottage|Cottage pie med blomkålsmos|d|50|okse|X|okse:120 blomkaal:220 kartoffel:120 gulerod:80 loeg:60 aerter:50 pure:10 timian:1 bouillon:3|Brun kødet med løg og gulerod. Tilsæt tomatpuré, timian og 1 dl bouillon pr. portion, og simr 15 minutter. Vend ærterne i.|Kog blomkål og kartoffel møre, og mos dem med lidt kogevand, salt og peber.|Kom kødet i et fad, læg mosen på, og bag 20 minutter ved 200 grader. Fordel i kasser.
fishchips|Ovnbagt fish and chips med ærtemos|d|40|fisk||torsk:200 kartoffel:230 aerter:120 havre:15 aeg:15 citron:15 olie:6|Skær kartoflerne i stave, vend dem med halvdelen af olien, og bag 35 minutter ved 210 grader.|Vend den optøede torsk i æg og derefter i fint hakkede havregryn, dryp med olie, og bag de sidste 15 minutter.|Kog ærterne, mos dem groft med citron og salt, og server til.
tikka|Let chicken tikka masala|d|35|kylling|X|kylling:140 dtomat:180 skyr:60 loeg:70 hvidloeg:5 ris:45 karry:4 paprika:1 olie:3|Svits løg, hvidløg, karry og paprika i olien i en stor gryde.|Tilsæt kylling i tern og tomat, og simr 15 minutter.|Tag gryden af varmen, og rør skyr i. Kog risene, og fordel i kasser.
irish|Irish stew med lam og rodfrugter|d|85|lam|X|lam:130 kartoffel:200 gulerod:120 loeg:80 porre:60 timian:1 bouillon:4|Brun kødet i en stor gryde uden fedtstof.|Tilsæt løg, gulerod, timian og 3 dl bouillon pr. portion. Simr under låg i 50 minutter.|Tilsæt kartofler og porre, og simr 25 minutter mere, til alt er mørt. Fordel i kasser.
roastkyl|Søndagskylling med ovngrønt og broccoli|d|45|kylling||kylling:160 kartoffel:180 gulerod:100 broccoli:120 olie:5 timian:1 bouillon:3|Bag kartoffel og gulerod i stykker med olie og timian i 40 minutter ved 200 grader.|Læg kyllingen ved, når der er 22 minutter tilbage, og bag den, til kødsaften er klar.|Damp broccolien i 4 minutter. Hæld lidt varm bouillon over som let sauce.
fishpie|Fiskepie med kartoffelmos|d|45|fisk||torsk:130 laks:40 kartoffel:220 porre:80 aerter:50 skyr:60 sennep:4|Kog kartoflerne møre, og mos dem med lidt kogevand, salt og peber.|Damp porren mør i lidt vand. Tag den af varmen, og rør skyr, sennep, ærter og fisk i tern i.|Kom fyldet i et fad, læg mosen på, og bag 25 minutter ved 200 grader.
jacket|Bagt kartoffel med bønner i tomat|l|15|baelg||kartoffel:250 bbeans:120 hytte:50 salat:40|Prik kartoflerne, og giv dem 8-10 minutter i mikroovnen.|Varm bønnerne.|Skær kartoflerne op, og fyld dem med bønner og hytteost. Server med salat.
porresuppe|Porre- og kartoffelsuppe|l|25|groent||porre:180 kartoffel:180 skyr:80 rug:30 olie:4 bouillon:4|Svits porren i olien uden at brune den.|Tilsæt kartofler og 4 dl bouillon, og kog 15 minutter.|Blend suppen, og rør skyr i. Server med ristet rugbrød.
coronation|Coronation chicken på rugbrød|l|15|kylling||kylling:90 rug:80 skyr:50 karry:2 aeble:50 salat:30|Kog eller steg kyllingen, til den er gennemstegt, og skær den i tern.|Rør skyr med karry, salt og æble i små tern, og vend kyllingen i.|Fordel på rugbrødet med salat.
faarikaal|Fårikål med magert lam|d|100|lam|X|lam:140 hvidkaal:280 kartoffel:200 bouillon:4|Læg kød og kål i store stykker lagvis i en stor gryde med salt og hel peber.|Tilsæt 2,5 dl bouillon pr. portion, og simr under låg i 80-90 minutter, til kødet er mørt.|Kog kartoflerne, og fordel det hele i kasser.
lapskaus|Lapskaus med oksekød og rodfrugter|d|45|okse|X|okse:110 kartoffel:210 gulerod:120 selleri:100 porre:60 bouillon:4 timian:1|Brun kødet i en stor gryde.|Tilsæt rodfrugter i små tern, timian og 2,5 dl bouillon pr. portion. Simr 25 minutter.|Kom porren i de sidste 8 minutter, og rør rundt, så gryden bliver tyk. Fordel i kasser.
betasuppe|Betasuppe med lam og rodfrugter|d|80|lam|X|lam:110 kartoffel:170 gulerod:120 selleri:100 porre:60 aerter:60 bouillon:5|Kom kødet i en stor gryde med 4 dl bouillon pr. portion, og simr 45 minutter.|Tilsæt kartoffel, gulerod og selleri i tern, og simr 20 minutter.|Kom porre og ærter i, og kog 5 minutter mere. Fordel i kasser.
fiskesuppe|Norsk fiskesuppe med laks og torsk|d|30|fisk||torsk:130 laks:50 kartoffel:170 gulerod:100 porre:80 skyr:60 bouillon:4 olie:3|Svits porre og gulerod i olien i en gryde.|Tilsæt kartofler i små tern og 4 dl bouillon pr. portion, og kog 12 minutter.|Læg fisken i, og lad den trække 6-8 minutter. Tag gryden af varmen, og rør skyr i.
kjoettkaker|Norske kødkager med kålstuvning|d|35|okse||okse:130 aeg:15 loeg:40 hvidkaal:180 kartoffel:180 skyr:50 olie:2|Rør kødet med revet løg, æg, salt og peber, og form flade kødkager.|Steg dem i olien ved middel varme, 6-7 minutter på hver side, til de er gennemstegte.|Kog kartoflerne. Damp kålen mør, tag den af varmen, og rør skyr i.
lakseagurk|Ovnbagt laks med agurkesalat|d|28|fisk||laks:115 kartoffel:200 agurk:180 skyr:50 citron:15|Kog kartoflerne møre. Bag laksen 12-14 minutter ved 200 grader.|Skær agurken i tynde skiver, og vend den med citron og salt.|Rør skyr med peber, og server til.
torskgul|Torsk med gulerodsmos og ærter|d|30|fisk||torsk:210 gulerod:200 kartoffel:140 aerter:80 olie:7 persille:4|Kog gulerod og kartoffel møre, og mos dem med halvdelen af olien, salt og peber.|Bag torsken med resten af olien 12-15 minutter ved 200 grader.|Kog ærterne i 3 minutter, og server med persille.
kylrod|Kylling med selleri- og kartoffelmos|d|35|kylling||kylling:170 selleri:180 kartoffel:120 broccoli:120 olie:6 timian:1|Kog selleri og kartoffel møre, og mos dem med lidt kogevand, salt og peber.|Steg kyllingen i olien med timian 7 minutter på hver side, til den er gennemstegt.|Damp broccolien i 4 minutter, og server til.
nomakrel|Knækbrød med makrel og æg|l|10|fisk||knaek:36 makrel:50 aeg:45 agurk:120 tomat:60|Kog ægget i 9 minutter.|Fordel makrel og æg i skiver på knækbrødet.|Læg agurk på, og spis tomaten til.
nolaks|Rugbrød med bagt laks og rødbede|l|20|fisk||rug:80 laks:60 roedbede:70 hytte:40 agurk:50|Bag laksen 12 minutter ved 200 grader, og køl den af.|Riv rødbeden fint.|Smør hytteost på rugbrødet, og læg laks, rødbede og agurk på.
norodsuppe|Rodfrugtsuppe med æg|l|30|groent||gulerod:150 selleri:120 kartoffel:120 aeg:60 olie:4 bouillon:4 persille:4|Kog grøntsager i tern i 4 dl bouillon i 18 minutter. Kog ægget i 9 minutter.|Blend suppen med olien.|Server med æg i både og persille.
nokylling|Lun kyllingesalat med rødbede|l|20|kylling||kylling:120 roedbede:120 kartoffel:120 salat:50 skyr:40 sennep:5|Kog kartofler og rødbeder i små tern møre, cirka 15 minutter.|Steg kyllingen 6-7 minutter på hver side på en slip-let-pande, til den er gennemstegt.|Rør skyr med sennep, og vend det hele med salat.
sn_aeble|Æble med mandler|s|1|frugt||aeble:125 mandel:6|Skær æblet i både, og spis mandlerne til.
sn_skyr|Lille skyr med bær|s|2|maelk||skyr:100 baer:60|Kog de frosne bær i 1 minut, køl dem af, og hæld skyr over.
sn_gulerod|Gulerodsstave med hytteost|s|4|groent||gulerod:120 hytte:60|Skær gulerødderne i stave, og dyp dem i hytteosten.
sn_appelsin|Appelsin|s|1|frugt||appelsin:160|Skræl appelsinen, og del den i både.
sn_paere|Pære|s|1|frugt||paere:160|Skyl pæren, og spis den med skræl.
sn_banan|Lille banan|s|1|frugt||banan:100|Spis den, som den er, eller frys den i skiver.
sn_knaek|Knækbrød med hytteost og tomat|s|3|korn||knaek:12 hytte:50 tomat:60|Smør hytteost på knækbrødet, og læg tomatskiver på.
chilisin|Chili sin carne med bønner og ris|d|35|baelg|X|kidney:120 linser:25 dtomat:200 majs:40 gulerod:80 loeg:60 ris:40 olie:4 spids:1 paprika:1|Svits løg og revet gulerod i olien i en stor gryde. Kom spidskommen og paprika i.|Tilsæt linser, tomat og 1 dl vand pr. portion, og simr 15 minutter.|Kog risene efter pakkens anvisning.|Kom bønner og majs i chilien, varm den igennem i 5 minutter, og server med ris.
friris|Stegte ris med æg og grønt|d|30|aeg||ris:65 aeg:90 aerter:60 gulerod:80 hvidkaal:80 loeg:40 olie:4 soja:10|Kog risene efter pakkens anvisning, og lad dem dampe af. Ris fra i går kan også bruges, hvis de har stået på køl.|Steg løg, gulerod og kål i olien i 5 minutter ved høj varme. Kom ærterne i.|Skub det til side, rør æggene på panden, til de er stivnet, og vend ris og soja i.
kartsuppe|Kartoffelsuppe med porre og rugbrød|d|30|groent|X|kartoffel:300 porre:80 gulerod:60 skyr:80 rug:45 olie:4 bouillon:5 timian:1|Svits porre i olien i en stor gryde. Kom kartoffel og gulerod i tern i med timian.|Kog i 3 dl bouillon pr. portion i 18 minutter.|Blend halvdelen af suppen, og hæld den tilbage. Rør skyr i, når gryden er taget af varmen.|Server med rugbrød.
pastasuppe|Italiensk pastasuppe med bønner|d|30|baelg|X|pasta:50 kidney:120 dtomat:130 gulerod:80 loeg:60 hvidkaal:60 hvidloeg:4 olie:5 bouillon:5 timian:1|Svits løg, hvidløg og gulerod i olien i en stor gryde.|Tilsæt tomat, kål, timian og 3 dl bouillon pr. portion, og kog 10 minutter.|Kom pastaen i, og kog den mør. Kom bønnerne i de sidste 3 minutter.
tortilla|Spansk kartoffelomelet med kålsalat|d|30|aeg||aeg:150 kartoffel:220 loeg:60 hvidkaal:80 gulerod:50 olie:6|Skær kartofler og løg i tynde skiver, og kog dem 6 minutter i vand. Hæld vandet fra.|Pisk æggene med salt og peber, og vend kartoflerne i.|Steg omeletten under låg i olien ved svag varme i 10 minutter, til ægget er helt stivnet.|Snit kål og gulerod fint, og server det til.
kikkarry|Blomkålskarry med kikærter og ris|d|35|baelg|X|blomkaal:150 kikaert:100 dtomat:150 loeg:60 ris:45 skyr:40 olie:4 karry:3 hvidloeg:4|Svits løg, hvidløg og karry i olien i en stor gryde.|Tilsæt blomkål i små buketter, tomat og 1 dl vand pr. portion, og simr 12 minutter.|Kog risene efter pakkens anvisning.|Kom kikærterne i, og varm retten igennem i 5 minutter. Server med ris og skyr.
tofuroer|Tofurøræg med spinat og rugbrød|b|10|baelg||tofu:110 spinat:50 loeg:30 rug:45 olie:3 karry:1|Svits løg og karry i olien.|Smuldr tofuen i, og steg den 4 minutter ved god varme.|Vend spinaten i, til den falder sammen. Smag til med salt og peber, og server med rugbrød.
hummusbrod|Rugbrød med hummus og tomat|b|8|baelg||rug:90 kikaert:60 tahin:6 citron:10 tomat:60 agurk:60|Mos kikærterne med tahin, citron og lidt vand og salt.|Smør hummus på rugbrødet, og læg tomat og agurk på.
tofuwok|Tofuwok med kål og ris|d|30|baelg||tofu:130 wok:150 hvidkaal:80 ris:50 soja:10 hvidloeg:4 olie:5|Kog risene efter pakkens anvisning.|Dup tofuen tør, skær den i tern, og steg den gylden i olien i 6 minutter. Tag den op.|Steg wokgrønt, kål og hvidløg i 5 minutter ved høj varme. Vend tofu og soja i, og server med ris.
tofukarry|Tofukarry med kokos og ris|d|30|baelg|X|tofu:110 kokos:80 peber:75 gulerod:80 loeg:50 ris:45 karry:3 olie:3|Kog risene efter pakkens anvisning.|Steg tofu i tern gylden i olien i en stor gryde. Kom løg og karry i.|Tilsæt gulerod, peberfrugt, kokosmælk og 1 dl vand pr. portion, og simr 12 minutter. Server med ris.
linseboef|Linsebøffer med kartofler og råkost|d|40|baelg|X|linser:55 havre:20 loeg:40 kartoffel:200 gulerod:70 hvidkaal:70 citron:10 olie:7 spids:1 pure:8|Kog linserne møre i 12 minutter, og hæld alt vandet fra. Kog kartoflerne imens.|Rør linser, havregryn, fintrevet løg, tomatpuré og spidskommen sammen med salt. Lad farsen hvile 10 minutter.|Form små bøffer, og steg dem 4 minutter på hver side i olien.|Riv gulerod og kål, og vend det med citron.
bowl|Skål med ris, bønner og peberfrugt|d|30|baelg|X|kidney:130 ris:50 majs:50 peber:75 tomat:80 salat:40 citron:15 olie:5 spids:1|Kog risene efter pakkens anvisning.|Varm bønnerne med spidskommen og lidt vand.|Skær peberfrugt, tomat og salat, og fordel det hele i skåle.|Dryp med citron og olie.
banangroed|Havregrød med banan og bær|b|8|korn||havre:50 banan:70 baer:50|Kog havregryn med 2,5 dl vand og lidt salt i 4 minutter under omrøring.|Kog de frosne bær i 1 minut. Top grøden med skiver af banan og bær.
soedpande|Søde kartofler på pande med bønner|b|20|baelg||soed:150 kidney:60 loeg:30 tomat:60 olie:4 paprika:1|Skær de søde kartofler i små tern, og steg dem med løg i olien under låg i 12 minutter.|Kom bønner, tomat i tern og paprika i, og steg 4 minutter mere uden låg.
kibbeh|Kibbeh i ovn med agurkesalat|d|45|okse|X|okse:100 bulgur:50 loeg:60 mandel:6 agurk:120 skyr:60 citron:10 olie:4 spids:1 kanel:1|Læg bulguren i kogende vand i 15 minutter, og pres vandet fra. Bland den med halvdelen af kødet, revet løg, spidskommen, kanel og salt.|Brun resten af kødet med løg og hakkede mandler.|Form bulgurfarsen til ovale boller med det brunede kød indeni. Pensl med olie, og bag dem gennemstegte 20-25 minutter ved 200 grader.|Vend agurk i tern med skyr og citron, og server til.
shakriyeh|Shakriyeh: kylling i yoghurtsauce med ris|d|35|kylling|X|kylling:120 skyr:120 loeg:80 ris:50 hvidloeg:4 olie:5 kanel:1 bouillon:3|Kog risene efter pakkens anvisning.|Steg kylling i tern med løg og kanel i olien i 6 minutter.|Tilsæt hvidløg og 1 dl bouillon pr. portion, og simr 10 minutter, til kyllingen er gennemstegt.|Tag gryden af varmen, og rør skyr i lidt ad gangen, så saucen ikke skiller. Server med ris.
fatteh|Fatteh med kikærter, sprødt brød og yoghurt|d|20|baelg||kikaert:130 pita:50 skyr:120 tahin:8 citron:15 hvidloeg:4 tomat:80 mandel:5 olie:4 spids:1 persille:5|Skær pitabrødet i stykker, vend det med olien, og bag det sprødt i 8 minutter ved 200 grader.|Varm kikærterne med spidskommen og lidt vand.|Rør skyr med tahin, citron og revet hvidløg.|Læg brød i en skål, og fordel kikærter, sauce, tomat, persille og ristede mandler over. Spis det med det samme.
mahshi|Mahshi: fyldt aubergine med ris og oksekød|d|50|okse||aubergine:250 okse:85 ris:35 dtomat:150 loeg:40 hvidloeg:4 olie:5 kanel:1 paprika:1|Kog risene næsten møre.|Halver auberginerne, pensl med olie, og bag dem 20 minutter ved 200 grader. Skrab lidt af kødet ud, og hak det.|Brun oksekød med løg, hvidløg, kanel og aubergine. Vend ris og halvdelen af tomaten i.|Fyld auberginerne, hæld resten af tomaten ved, og bag 15 minutter mere.
malfouf|Malfouf: kålruller med ris og oksekød|d|50|okse|X|hvidkaal:200 okse:90 ris:45 dtomat:150 hvidloeg:6 citron:15 olie:4 spids:1 bouillon:3|Kog hele kålblade bløde i 5 minutter. Kog risene halvt møre.|Bland ris, råt oksekød, spidskommen, halvdelen af hvidløget og salt.|Rul fyldet ind i kålbladene, og læg rullerne tæt i en gryde.|Hæld tomat, bouillon, citron, olie og resten af hvidløget over. Simr under låg i 30 minutter, til kødet er gennemstegt.
maqluba|Maqluba: ris med kylling og aubergine|d|50|kylling|X|kylling:110 aubergine:150 ris:55 gulerod:60 loeg:50 olie:7 kanel:1 spids:1 karry:1 bouillon:4|Skær aubergine i skiver, pensl med halvdelen af olien, og bag dem 20 minutter ved 210 grader.|Steg kylling og løg i resten af olien med krydderierne.|Læg aubergine, gulerod i skiver, kylling og ris i lag i en gryde. Hæld 1,5 dl bouillon pr. portion over.|Kog under låg i 25-30 minutter ved svag varme. Lad den hvile lidt, og vend den ud på et fad.
taouk|Shish taouk med krydrede kartofler|d|40|kylling||kylling:140 kartoffel:220 skyr:40 citron:15 hvidloeg:5 tomat:80 agurk:80 pure:8 paprika:1 olie:6 persille:4|Vend kylling i tern med skyr, citron, tomatpuré, paprika og halvdelen af hvidløget. Lad det trække i 15 minutter.|Skær kartofler i små tern, vend dem med olien, og bag 30 minutter ved 210 grader.|Sæt kyllingen på spyd, og bag eller grill den 12-15 minutter, til den er gennemstegt.|Vend kartoflerne med persille og resten af hvidløget. Server med tomat og agurk.
kofbatata|Kofta og kartofler i tomat med ris|d|45|okse|X|okse:95 kartoffel:130 ris:30 dtomat:180 loeg:60 persille:5 olie:4 spids:1 kanel:1 pure:8|Rør oksekød med halvdelen af løget, persille, spidskommen, kanel og salt, og form små boller.|Brun bollerne i olien i en stor gryde med resten af løget.|Tilsæt kartofler i tern, tomat, tomatpuré og 1 dl vand pr. portion. Simr under låg i 25 minutter.|Kog risene efter pakkens anvisning, og server til.
fasolia|Fasolia: bønnegryde med oksekød og ris|d|40|okse|X|kidney:120 okse:60 dtomat:180 loeg:60 ris:40 hvidloeg:5 olie:4 spids:1 pure:8|Brun oksekød med løg i olien i en stor gryde.|Tilsæt hvidløg, spidskommen, tomat og tomatpuré, og simr 20 minutter.|Kog risene efter pakkens anvisning.|Kom bønnerne i gryden de sidste 5 minutter, og server med ris.
batata|Syrisk kartoffelsalat med citron og æg|l|25|aeg||kartoffel:230 aeg:50 tomat:80 loeg:15 persille:8 citron:20 olie:6 spids:1|Kog kartofler i tern i 12 minutter, og køl dem lidt af.|Kog ægget i 8 minutter.|Vend kartoflerne med citron, olie, spidskommen, løg, tomat og persille, og læg ægget på.
muhammara|Muhammara med pita og agurk|l|15|groent||peber:150 mandel:15 pita:60 citron:10 pure:8 olie:3 spids:1 paprika:1 agurk:120|Bag peberfrugten 10 minutter ved 230 grader, eller brug den rå.|Blend den med mandler, tomatpuré, citron, olie og krydderier til en grov dip.|Server med lun pita og agurk.
balila|Balila: varme kikærter med citron|b|8|baelg||kikaert:130 tomat:80 citron:15 hvidloeg:2 olie:4 spids:1 persille:5 pita:25|Varm kikærterne med lidt vand, spidskommen og revet hvidløg i 5 minutter.|Mos nogle af dem, og vend citron, olie og persille i.|Server med tomat og et stykke pita.
mfarakeh|Mfarakeh: kartofler med æg|b|20|aeg||kartoffel:130 aeg:80 loeg:40 tomat:80 olie:4 spids:1|Steg kartofler i små tern og løg i olien under låg i 12 minutter.|Hæld piskede æg og spidskommen over, og rør, til æggene er stivnet.|Server med tomat.
labneh|Labneh med pita, agurk og tomat|b|5|maelk||skyr:150 pita:50 agurk:100 tomat:80 olie:4 timian:1|Smør skyr ud på en tallerken, og dryp med olie og timian.|Server med lun pita, agurk og tomat.
khyar|Khyar bi laban: agurk i yoghurt|s|5|maelk||skyr:110 agurk:120 hvidloeg:1|Skær agurken i små tern, og vend den med skyr, lidt revet hvidløg og salt.
kyllpasta|Cremet kyllingepasta med broccoli og tomat|d|25|kylling|X|kylling:110 pasta:50 broccoli:120 tomat:80 skyr:50 hvidloeg:4 olie:4 bouillon:3|Kog pastaen, og kom broccoli i små buketter i de sidste 3 minutter. Gem lidt af vandet.|Steg kylling i strimler med hvidløg i olien i 7 minutter, til den er gennemstegt.|Kom tomat, bouillon og lidt pastavand på panden, og lad det simre i 2 minutter.|Tag panden af varmen, rør skyr i, og vend pasta og broccoli i saucen.
rejekarry|Rejekarry med kokos og ris|d|25|fisk|X|rejer:140 kokos:80 peber:75 loeg:50 ris:50 karry:3 hvidloeg:4 citron:10 olie:4|Kog risene efter pakkens anvisning, og tø rejerne op.|Svits løg, hvidløg, karry og peberfrugt i olien i 5 minutter.|Hæld kokosmælk og lidt vand ved, og simr i 6 minutter.|Varm rejerne i saucen i 3 minutter, smag til med citron, og server med ris.
laksesoja|Sojabagt laks med broccoli og ris|d|30|fisk||laks:110 broccoli:150 gulerod:60 ris:45 soja:10 citron:10 hvidloeg:4|Kog risene efter pakkens anvisning. Tænd ovnen på 200 grader.|Rør soja, citron og revet hvidløg sammen, og pensl laksen med det.|Bag laksen i 12-14 minutter, til den let deler sig i flager.|Damp broccoli og gulerod i 5 minutter, og server med laks og ris.
kyllfajita|Kyllingefajitas med peberfrugt|d|25|kylling||kylling:120 wrap:62 peber:150 loeg:60 tomat:80 skyr:40 olie:5 spids:1 paprika:1|Skær kylling, peberfrugt og løg i strimler, og vend det med spidskommen og paprika.|Steg kyllingen i olien i 6 minutter. Kom peberfrugt og løg på, og steg 5 minutter mere, til kyllingen er gennemstegt.|Lun wrappen på en tør pande.|Fyld den med kylling, grønt, tomat i tern og skyr.
burrito|Burritoskål med oksekød og bønner|d|30|okse|X|okse:90 ris:45 kidney:60 majs:40 tomat:80 salat:40 skyr:30 olie:3 spids:1 paprika:1|Kog risene efter pakkens anvisning.|Brun oksekødet i olien med spidskommen og paprika, til det er gennemstegt.|Varm bønner og majs med i de sidste 3 minutter.|Fordel ris, kød, salat og tomat i skåle, og slut med en klat skyr.
burger|Burger i pitabrød med ovnkartofler|d|40|okse||okse:110 pita:60 kartoffel:130 tomat:50 salat:30 loeg:20 sennep:5 olie:4|Skær kartoflerne i både, vend dem med olien og lidt salt, og bag dem 30 minutter ved 210 grader.|Form kødet til flade bøffer, og steg dem 4 minutter på hver side, til de er gennemstegte.|Lun pitabrødet, og smør det med sennep.|Læg bøf, salat, tomat og løg i, og server med kartoflerne.
koedboller|Pasta med kødboller i tomatsauce|d|35|okse|X|okse:100 pasta:50 dtomat:180 gulerod:50 loeg:50 havre:8 hvidloeg:4 olie:4 timian:1|Rør oksekød med havregryn, halvdelen af løget, lidt vand og salt, og form små boller.|Brun bollerne i olien, og tag dem op.|Svits resten af løget med hvidløg, timian og revet gulerod. Kom tomat og boller i, og simr under låg i 15 minutter, til bollerne er gennemstegte.|Kog pastaen, og server med sauce og boller.
squashlasagne|Squashlasagne med oksekød|d|50|okse|X|okse:110 squash:220 dtomat:180 hytte:80 mozz:50 loeg:50 hvidloeg:4 olie:4 timian:1|Skær squash på langs i tynde skiver, drys med salt, og dup dem tørre efter 10 minutter.|Brun oksekød med løg og hvidløg i olien. Tilsæt tomat og timian, og simr 10 minutter.|Læg squash, kødsauce og hytteost i lag i et fad, og slut med mozzarella.|Bag 25 minutter ved 200 grader, og lad den hvile lidt, før I skærer den.
sennepskylling|Kylling i sennepssauce med champignon og kartofler|d|35|kylling|X|kylling:130 kartoffel:230 champ:100 skyr:50 sennep:10 loeg:30 olie:5 bouillon:3|Kog kartoflerne møre, cirka 20 minutter.|Steg kyllingen i halvdelen af olien i 6 minutter på hver side, og tag den op.|Steg champignon og løg gyldne i resten af olien. Hæld 1 dl bouillon pr. portion ved, og læg kyllingen i i 5 minutter, til den er gennemstegt.|Tag panden af varmen, og rør sennep og skyr i. Server med kartofler.
teriyaki|Kylling teriyaki med broccoli og ris|d|30|kylling|X|kylling:130 broccoli:150 ris:55 soja:15 appelsin:40 hvidloeg:4 olie:5|Kog risene efter pakkens anvisning.|Steg kylling i skiver i olien i 7 minutter, til den er gennemstegt.|Rør soja, saft af appelsin og revet hvidløg sammen. Hæld det over kyllingen, og kog det ind i 2 minutter.|Damp broccolien i 4 minutter, og server med kylling og ris.
soedkylling|Kokosgryde med kylling og sød kartoffel|d|35|kylling|X|kylling:110 soed:150 kokos:80 spinat:50 loeg:50 ris:25 karry:3 olie:3|Kog risene efter pakkens anvisning.|Brun kylling i tern med løg og karry i olien i en stor gryde.|Tilsæt sød kartoffel i tern, kokosmælk og 1 dl vand pr. portion. Simr under låg i 15 minutter, til kyllingen er gennemstegt.|Vend spinaten i, til den falder sammen, og server med ris.
chana|Chana masala med spinat og ris|d|30|baelg|X|kikaert:140 dtomat:180 spinat:60 loeg:60 ris:45 karry:3 spids:1 hvidloeg:4 olie:5|Kog risene efter pakkens anvisning.|Svits løg, hvidløg, karry og spidskommen i olien, til det dufter.|Tilsæt tomat og kikærter, og simr 12 minutter. Mos nogle af kikærterne, så saucen bliver tykkere.|Vend spinaten i, smag til med salt, og server med ris.
paella|Paella med rejer og kylling|d|45|fisk|X|ris:55 rejer:70 kylling:60 aerter:50 peber:75 dtomat:80 loeg:40 hvidloeg:4 citron:10 olie:5 paprika:2 bouillon:4|Brun kylling i tern i olien på en stor pande. Kom løg, hvidløg, peberfrugt og paprika i.|Vend risene i, og hæld tomat og 2 dl bouillon pr. portion ved. Simr under låg i 30 minutter, til risene er møre og kyllingen er gennemstegt.|Læg optøede rejer og ærter på, og varm dem med i 4 minutter.|Server med citron.
ratatouille|Ratatouille med kikærter og pita|d|40|baelg|X|aubergine:120 squash:120 peber:75 dtomat:150 kikaert:120 loeg:50 pita:40 hvidloeg:5 olie:7 timian:1|Skær aubergine, squash og peberfrugt i tern på cirka 2 cm.|Steg aubergine og løg i olien i 6 minutter i en stor gryde. Kom resten af grøntet, hvidløg og timian i.|Tilsæt tomat, og simr under låg i 15 minutter.|Varm kikærterne med i de sidste 5 minutter, og server med lun pita.
moussaka|Let moussaka med oksekød og aubergine|d|55|okse|X|okse:90 aubergine:180 kartoffel:130 dtomat:120 loeg:50 skyr:60 aeg:25 hvidloeg:4 olie:6 kanel:1|Skær aubergine og kartofler i tynde skiver, pensl med det meste af olien, og bag dem 20 minutter ved 210 grader.|Brun oksekød med løg, hvidløg og kanel i resten af olien. Tilsæt tomat, og simr 10 minutter.|Læg kartofler, kødsauce og aubergine i lag i et fad.|Pisk skyr og æg sammen med lidt salt, hæld det over, og bag 20 minutter, til toppen er gylden og stivnet.
fiskefrik|Fiskefrikadeller med kartofler og råkost|d|40|fisk|X|torsk:140 aeg:15 havre:15 loeg:25 kartoffel:180 gulerod:80 hvidkaal:50 skyr:30 citron:10 olie:8|Kog kartoflerne møre. Tø torsken op, og pres vandet ud.|Blend torsken groft med æg, havregryn, løg og salt, og lad farsen hvile 10 minutter.|Form frikadeller, og steg dem i olien i 5 minutter på hver side, til de er gennemstegte.|Riv gulerod og kål, vend det med citron, og server med kartofler og skyr.
laksepasta|Pasta med laks, rejer og tomat|d|25|fisk||laks:50 rejer:70 pasta:55 tomat:120 spinat:40 skyr:40 hvidloeg:3 citron:10 olie:3|Kog pastaen, og gem lidt af vandet.|Steg laks i tern i olien i 4 minutter. Kom hvidløg, tomat og optøede rejer i, og steg 3 minutter mere.|Vend spinat og pasta i med lidt pastavand.|Tag panden af varmen, og rør skyr og citron i.
fisketaco|Fisketacos med sprød kål|d|25|fisk||torsk:150 wrap:62 hvidkaal:80 majs:50 skyr:40 citron:15 olie:7 paprika:1 spids:1|Dup den optøede torsk tør, og vend den med paprika, spidskommen og salt.|Steg fisken i olien i 3-4 minutter på hver side, til den er gennemstegt.|Snit kålen fint, og vend den med halvdelen af citronen. Rør skyr med resten.|Lun wrappen, skær den i mindre stykker, og fyld dem med kål, majs, fisk og sauce.
pastafad|Pasta i fad med kylling og mozzarella|d|45|kylling|X|kylling:90 pasta:50 dtomat:180 squash:100 mozz:35 loeg:40 hvidloeg:4 olie:3 timian:1|Kog pastaen 3 minutter kortere, end der står på pakken.|Steg kylling i tern med løg og hvidløg i olien i 6 minutter. Tilsæt tomat, squash i tern og timian, og simr 5 minutter.|Bland pasta og sauce i et fad, og fordel mozzarella over.|Bag 15 minutter ved 210 grader, til osten er gylden og kyllingen er gennemstegt.
nasi|Nasi goreng med kylling og æg|d|30|kylling||kylling:90 ris:55 aeg:40 hvidkaal:80 gulerod:60 loeg:40 agurk:60 soja:12 hvidloeg:4 olie:5|Kog risene efter pakkens anvisning, og lad dem dampe af.|Steg kylling i små stykker med løg og hvidløg i olien i 6 minutter, til den er gennemstegt.|Kom kål og revet gulerod på, og steg 3 minutter ved høj varme. Vend ris og soja i.|Skub det til side, steg ægget ved siden af, til det er stivnet, og server med agurk.
larb|Larb med tofu i salatblade og ris|d|25|baelg||tofu:140 salat:80 ris:45 gulerod:60 agurk:80 loeg:30 citron:15 soja:8 hvidloeg:3 olie:4|Kog risene efter pakkens anvisning.|Skær tofuen i små tern, og steg den gylden i olien i 6 minutter. Kom hvidløg på det sidste minut.|Vend tofuen med soja, citron, fintsnittet løg og revet gulerod.|Fordel den i salatblade, og server med ris og agurk.
frittata|Frittata med broccoli, tomat og salatost|d|30|aeg|X|aeg:130 broccoli:120 kartoffel:130 tomat:80 feta:30 loeg:40 olie:4|Kog kartofler i små tern i 6 minutter, og kom broccoli i de sidste 2 minutter. Hæld vandet fra.|Svits løget i olien på en pande, der tåler ovn, og fordel kartofler, broccoli og tomat på den.|Hæld piskede æg over, og smuldr salatost på.|Bag 15 minutter ved 180 grader, til ægget er stivnet helt igennem.
parmigiana|Auberginefad med tomat og mozzarella|d|50|groent|X|aubergine:250 dtomat:200 mozz:70 hytte:60 loeg:50 pita:40 hvidloeg:4 olie:7 timian:1|Skær auberginerne i skiver, pensl med det meste af olien, og bag dem 20 minutter ved 210 grader.|Svits løg og hvidløg i resten af olien. Tilsæt tomat og timian, og simr 10 minutter.|Læg aubergine, tomatsauce og hytteost i lag i et fad, og slut med mozzarella.|Bag 15 minutter, til toppen er gylden, og server med lun pita.
farsbroed|Farsbrød med ovnkartofler og broccoli|d|55|okse|X|okse:110 havre:12 aeg:15 loeg:40 gulerod:50 kartoffel:200 broccoli:100 pure:8 olie:4 timian:1|Rør oksekød med havregryn, æg, revet løg, revet gulerod, timian og salt.|Form det til et brød i et fad, og smør tomatpuré på toppen.|Skær kartoflerne i både, og vend dem med olien. Bag kød og kartofler 40 minutter ved 200 grader, til kødet er gennemstegt.|Damp broccolien i 5 minutter, og server til.
biksemad|Let biksemad med æg og rødbeder|d|35|okse||okse:90 kartoffel:220 loeg:80 aeg:60 roedbede:70 olie:6|Kog kartofler og rødbeder møre hver for sig, og skær dem i tern.|Steg kartoflerne sprøde i det meste af olien, og tag dem op.|Brun oksekød og løg, til kødet er gennemstegt. Vend kartoflerne i, og smag til med salt og peber.|Steg æggene i resten af olien, til de er stivnet, og server med rødbeder.
bollerkarry|Boller i karry med kalkun og ris|d|40|kylling|X|kalkun:110 ris:45 porre:80 aeble:50 gulerod:50 loeg:40 skyr:50 havre:8 karry:3 olie:3 bouillon:4|Rør kalkun med havregryn, halvdelen af løget, lidt vand og salt, og form små boller.|Kog bollerne i 3 dl bouillon pr. portion i 8 minutter, til de er gennemkogte. Gem bouillonen. Kog risene imens.|Svits resten af løget med karry, porre, æble og gulerod i olien. Hæld 1 dl af bouillonen pr. portion ved, og simr 8 minutter.|Blend lidt af saucen, tag den af varmen, og rør skyr i. Læg bollerne i, og server med ris.
laksewrap|Wrap med laks og agurk|l|20|fisk|X|wrap:62 laks:60 skyr:30 agurk:80 salat:40 citron:5|Bag laksen i 12 minutter ved 200 grader, og køl den lidt af.|Rør skyr med citron, salt og peber, og smør det på wrappen.|Læg salat, agurk i tynde skiver og laks på, og rul stramt.
caesar|Let cæsarsalat med kylling|l|20|kylling||kylling:110 salat:120 rug:45 skyr:50 sennep:5 citron:10 hvidloeg:2 olie:5|Steg kyllingen i lidt af olien i 6 minutter på hver side, til den er gennemstegt.|Skær rugbrødet i tern, og rist dem sprøde i resten af olien.|Rør skyr med sennep, citron og revet hvidløg til en dressing.|Vend salaten i dressingen, og læg kylling i skiver og brødtern på.
aertesuppe|Grøn ærtesuppe med rugbrød|l|20|groent|X|aerter:200 kartoffel:60 loeg:40 skyr:40 rug:45 olie:3 bouillon:5|Svits løget i olien i en gryde. Kom kartoffel i små tern og 3 dl bouillon pr. portion i, og kog 10 minutter.|Kom ærterne i, og kog 4 minutter mere.|Blend suppen glat, tag den af varmen, og rør det meste af skyren i.|Server med resten af skyren på toppen og rugbrød til.
quesadilla|Quesadilla med bønner og mozzarella|l|15|baelg||wrap:62 kidney:60 mozz:40 peber:50 tomat:80 spids:1|Mos bønnerne groft med spidskommen og lidt salt.|Smør dem på den ene halvdel af wrappen, og læg peberfrugt i små tern og mozzarella på. Fold den sammen.|Steg den på en tør pande i 3 minutter på hver side, til osten er smeltet. Server med tomat.
gyros|Pita med kyllingegyros og tzatziki|l|20|kylling||pita:60 kylling:85 agurk:80 skyr:50 tomat:60 loeg:15 hvidloeg:1 olie:3 paprika:1 timian:1|Skær kyllingen i tynde strimler, og vend dem med paprika, timian og salt.|Steg dem i olien i 6 minutter, til de er gennemstegte.|Riv halvdelen af agurken, pres vandet ud, og rør den med skyr og hvidløg.|Lun pitabrødet, og fyld det med kylling, tomat, løg, resten af agurken og tzatziki.
nicoise|Nicoisesalat med tun og æg|l|25|fisk||tun:80 aeg:60 kartoffel:120 tomat:100 salat:50 loeg:10 sennep:5 citron:10 olie:3|Kog kartofler i tern i 12 minutter, og køl dem af.|Kog ægget i 8 minutter.|Rør citron, sennep og olie sammen med lidt vand, og vend kartofler, salat og tomat i.|Læg tun, æg i både og tynde løgringe på.
thaisuppe|Thaisuppe med rejer og kokos|l|20|fisk||rejer:120 kokos:110 champ:80 gulerod:60 ris:35 citron:10 karry:2 bouillon:4|Kog risene efter pakkens anvisning, og tø rejerne op.|Varm karry i en tør gryde i et halvt minut. Hæld kokosmælk og 2 dl bouillon pr. portion ved.|Kom champignon og gulerod i tynde skiver i, og simr 6 minutter.|Varm rejerne med i 3 minutter, smag til med citron, og server med ris.
tofusuppe|Kokossuppe med tofu og spinat|l|20|baelg|X|tofu:110 kokos:70 spinat:50 gulerod:80 ris:25 karry:2 bouillon:4 citron:5|Kog risene efter pakkens anvisning.|Kog gulerod i skiver med karry, kokosmælk og 2 dl bouillon pr. portion i 8 minutter.|Kom tofu i tern og spinat i, og varm suppen igennem i 3 minutter.|Smag til med citron, og kom ris i skålene.
aeggewrap|Morgenwrap med æg og spinat|b|10|aeg||wrap:62 aeg:60 spinat:40 tomat:60|Lad spinaten falde sammen på en slip-let-pande.|Hæld piskede æg med salt og peber over, og rør, til æggene er stivnet.|Lun wrappen, og fyld den med æg og tomat.
bananrug|Rugbrød med banan og kanel|b|4|korn||rug:70 banan:90 hytte:60 kanel:1|Rist rugbrødet, og smør hytteosten på.|Læg banan i skiver på, og drys med kanel.
sn_smoothie|Bærsmoothie med skyr|s|4|maelk||skyr:70 baer:70 banan:20|Kog de frosne bær i 1 minut, og køl dem af.|Blend bærrene med skyr, banan og lidt koldt vand.
sn_bagtpaere|Bagt pære med kanel|s|20|frugt||paere:160 kanel:1|Del pæren i både, fjern kernehuset, og drys med kanel.|Bag den 15 minutter ved 200 grader, til den er mør.
sn_kikaert|Ristede kikærter med paprika|s|25|baelg||kikaert:70 olie:1 paprika:1|Dup kikærterne helt tørre, og vend dem med olie, paprika og salt.|Bag dem 20 minutter ved 200 grader, og ryst dem en gang undervejs.
sn_aeg|Kogt æg og agurk|s|10|aeg||aeg:60 agurk:100|Kog ægget i 8 minutter. Spis det med agurk og et drys salt.
sn_edamame|Edamame med salt|s|5|baelg||edamame:75|Kog bønnerne 4 minutter, og drys med flagesalt.
sn_peber|Peberfrugt og æble|s|3|frugt||peber:100 aeble:125|Skær begge dele i både.`.trim().split('\n').forEach(l=>{const p=l.split('|'),r={id:p[0],n:p[1],t:p[2],min:+p[3],g:p[4],x:p[5]=='X',i:p[6].split(' ').map(q=>{const[a,b]=q.split(':');if(!ING[a])throw Error(p[0]+' '+a);return[a,+b]}),st:p.slice(7)};
 r.k=r.p=r.f=0;r.tags=new Set;r.i.forEach(([a,g])=>{const n=ING[a];r.k+=n.k*g/100;r.p+=n.p*g/100;r.f+=n.f*g/100;n.tags.forEach(t=>r.tags.add(t))});REC[r.id]=r});
// Årstid: v = vinterret, s = sommerret. Resten passer hele året.
'chili gullash dahl kalkunkaal gulsuppe kyllsuppe kyllfad oksebolle blomsuppe tomsuppe vintersalat torskblom bondegryde kartsuppe'.split(' ').forEach(i=>REC[i].se='v');
'kylltaco kyllspyd lakssalat graesk rejemad tunpasta kyllsalat tunsalat kalkunsalat rejewok kikwrap'.split(' ').forEach(i=>REC[i].se='s');
'cottage irish porresuppe faarikaal lapskaus betasuppe fiskesuppe adas norodsuppe lamgryde'.split(' ').forEach(i=>REC[i].se='v');
'shawarma tabbouleh fattoush kofta lakseagurk'.split(' ').forEach(i=>REC[i].se='s');
// Madkulturer. Morgenmad og snacks uden madkultur passer til alle.
const CULT={da:'Dansk',no:'Norsk',uk:'Britisk',me:'Mellemøstlig',sy:'Syrisk',it:'Italiensk og Middelhav',as:'Asiatisk',mx:'Mexicansk'};
const CSY='kibbeh shakriyeh fatteh mahshi malfouf maqluba taouk kofbatata fasolia batata muhammara balila mfarakeh labneh khyar';
Object.entries({sy:CSY,da:'sennepskylling fiskefrik burger farsbroed biksemad bollerkarry makrelmad kalkunmad blomsuppe aegsalat bagtkart kartkik rejemad vintersalat torskkart laksbroc oksebolle kyllfad omeletaft lakssalat torskblom gulsuppe kyllsuppe gullash kyllbulgur kalkunkaal kartsuppe',no:'noknaek faarikaal lapskaus betasuppe fiskesuppe kjoettkaker lakseagurk torskgul kylrod nomakrel nolaks norodsuppe nokylling',uk:'aertesuppe ukbeans cottage fishchips tikka irish roastkyl fishpie jacket porresuppe coronation',me:'meaeg kofta shakshuka shawarma tahintorsk linris aubgryde lamgryde kylcitron tabbouleh fattoush adas falafel hummus kikgryde kikwrap',it:'kyllpasta koedboller squashlasagne paella ratatouille moussaka laksepasta pastafad frittata parmigiana caesar gyros nicoise laksewrap tunsalat linsesalat kyllsalat tomsuppe graesk tunpasta rejewok fyldpeber torsktom blompizza svampepasta bolognese linsebol bondegryde kyllspyd pastasuppe tortilla linseboef',as:'rejekarry laksesoja teriyaki soedkylling chana nasi larb thaisuppe tofusuppe rejeskaal kyllwok kaalwok okspeber dahl kyllkarry friris kikkarry tofuwok tofukarry',mx:'kyllfajita burrito fisketaco quesadilla kylwrap kalkunsalat kylltaco chili chilisin bowl'}).forEach(([c,l])=>l.split(' ').forEach(i=>REC[i].cu=c));
// Retter, som hører til flere madkulturer: de syriske er også mellemøstlige, og en del af de mellemøstlige spises også i Syrien
CSY.split(' ').forEach(i=>REC[i].cu2='me');'adas linris fattoush tabbouleh hummus shawarma falafel aubgryde'.split(' ').forEach(i=>REC[i].cu2='sy');REC.moussaka.cu2='me';
const inC=(r,set)=>set.cult.includes(r.cu)||!!r.cu2&&set.cult.includes(r.cu2);
// Udgaver uden mælk (-m), uden gluten (-g) eller begge dele (-mg). Varerne byttes, og udgaven bruges kun, når den er nødvendig.
const SWAP={maelk:{skyr:'sojayog',hytte:'sojayog',feta:'tofu',mozz:'vost'},gluten:{rug:'gbrod',wrap:'gwrap',pita:'gwrap',havre:'ghavre',knaek:'riskiks',bulgur:'ris',soja:'tamari'}};
const sums=r=>{r.k=r.p=r.f=0;r.tags=new Set;r.i.forEach(([a,g])=>{const n=ING[a];r.k+=n.k*g/100;r.p+=n.p*g/100;r.f+=n.f*g/100;n.tags.forEach(t=>r.tags.add(t))})};
// Mælkens navne i opskrifterne på dansk, engelsk og tysk
const MW=[[[/hytteost|skyr/g,'sojayoghurt'],[/Hytteost|Skyr/g,'Sojayoghurt'],[/salatost/g,'tofu'],[/Salatost/g,'Tofu'],[/mozzarella/g,'vegansk ost']],
 [[/cottage cheese|skyr/g,'soya yoghurt'],[/Skyr/g,'Soya yoghurt'],[/salad cheese/g,'tofu'],[/mozzarella/g,'vegan mozz'],[/cheese/g,'tofu'],[/vegan mozz/g,'vegan cheese']],
 [[/Hüttenkäse|Skyr/g,'Sojajoghurt'],[/Salatkäse/g,'Tofu'],[/Mozzarella/g,'Vegankäse']]];
const GW=[[' (glutenfri)','Brug de glutenfri varer fra ingredienslisten, og tjek, at bouillon og krydderier også er uden gluten.',[[/bulguren/g,'risene'],[/bulgur/g,'ris']]],[' (gluten-free)','Use the gluten-free items from the ingredient list, and check that stock and spices are gluten-free too.',[[/bulgur( wheat)?/g,'rice']]],[' (glutenfrei)','Die glutenfreien Produkte aus der Zutatenliste verwenden und prüfen, dass auch Brühe und Gewürze glutenfrei sind.',[[/Bulgur/g,'Reis']]]];
const conv=(r,j,n,st)=>{if(r.sub.includes('maelk'))for(const[a,b]of MW[j]){n=n.replace(a,b);st=st.map(x=>x.replace(a,b))}if(r.sub.includes('gluten')){if(r.bul)for(const[a,b]of GW[j][2]){n=n.replace(a,b);st=st.map(x=>x.replace(a,b))}n+=GW[j][0];st=[GW[j][1],...st]}return[n,st]};
for(const o of Object.values(REC)){const N=['maelk','gluten'].filter(t=>o.tags.has(t));for(const sub of N.length>1?[['maelk'],['gluten'],N]:N.map(x=>[x])){const has=i=>o.i.some(([a])=>a==i);
 if(sub.includes('gluten')&&(has('pasta')||o.id=='kibbeh')||sub.includes('maelk')&&o.id=='labneh'||sub.includes('maelk')&&has('hytte')&&(has('rug')||has('knaek')))continue; // brød med yoghurt duer ikke, og butikken har ingen glutenfri pasta
 const m={};for(const[a,g]of o.i){let b=a;for(const t of sub)b=SWAP[t][b]||b;m[b]=(m[b]||0)+g}
 const v={...o,id:o.id+'-'+sub.map(x=>x[0]).join(''),base:o.id,sub,i:Object.entries(m),bul:has('bulgur')&&sub.includes('gluten')};if(v.bul)v.min=Math.max(v.min,30);sums(v);if(sub.some(t=>v.tags.has(t)))continue;[v.n,v.st]=conv(v,0,o.n,o.st);REC[v.id]=v}}
Object.values(REC).forEach(r=>{r.da=r.n;r.sda=r.st});Object.values(ING).forEach(n=>{n.da=n.n;n.pl=n.pn});
const season=d=>{const m=+d.slice(5,7);return m<4||m>9?'v':m>4&&m<9?'s':''};
const all=Object.values(REC),avg=t=>{const a=all.filter(r=>r.t==t&&!r.base);return a.reduce((s,r)=>s+r.k,0)/a.length};
const NOM={b:avg('b'),l:avg('l'),d:avg('d'),s:avg('s')};

// Datoer som YYYY-MM-DD, altid lokale
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const D=s=>{const[y,m,d]=s.split('-');return new Date(+y,m-1,+d,12)};
const plus=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return iso(d)};
const gap=(a,b)=>Math.round((D(b)-D(a))/864e5);
const wd=s=>(D(s).getDay()+6)%7; // 0 = mandag
const mon=s=>plus(s,-wd(s));
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>13;h=Math.imul(h,0x5bd1e995);return((h^h>>>15)>>>0)/4294967296};

const DEF={store:'Rema 1000',breakfast:true,skip:[],own:false,budget:'',tmax:0,diet:'',avoid:[],cook:1,prep:[0],cult:[]};
const SL=['b','l','d','s1','s2'],type=s=>s[0];
// Måltider, der springes over: morgenmad i breakfast, frokost og snacks i skip. Aftensmad er altid med.
const off=(set,t)=>t=='b'?set.breakfast===false:t!='d'&&(set.skip||[]).includes(t);
const slots=set=>SL.filter(s=>!off(set,type(s)));
// own: portionerne holdes normale, og kalorierne til de andre måltider spises uden for planen. Er kun aftensmaden tilbage, gælder det altid.
const own=set=>!!set.own||off(set,'b')&&off(set,'l');
const rest=set=>own(set)?SL.reduce((k,s)=>k+(off(set,type(s))?NOM[type(s)]:0),0):0;
// Prisen på en basisportion. set.kr(id) er kr. pr. gram
const cost=(r,set)=>set.kr?r.i.reduce((n,[i,g])=>n+(set.kr(i)||0)*g,0):0;
// Student: kr. pr. basisportion, der er gratis at vælge, og hvor hårdt resten trækker ned
const CHEAP={b:[7,.8],l:[10,.8],d:[12,1.1],s:[4,1]};

// Dagligt mål: Mifflin-St Jeor x aktivitet, minus et moderat underskud, aldrig under et sikkert minimum
function target(p){
 const std={a:1800,b:1500}[p.id]||1650,preg=p.st=='gravid',lact=p.st=='ammer';
 if(!(p.kg>30&&p.cm>120&&p.age>0&&p.sex))return{kcal:preg||lact?2200:std,std:true,preg,hold:preg||lact||p.st=='syg',loss:0,why:''};
 const bmr=10*p.kg+6.25*p.cm-5*p.age+(p.sex=='m'?5:-161),tdee=bmr*(+p.act||1.4)+(preg?[100,330,540][(+p.tri||1)-1]:lact?500:0),m2=(p.cm/100)**2,bmi=p.kg/m2;
 const goal=Math.max(p.goal||p.kg,18.5*m2),floor=p.sex=='m'?1600:1400;let why='',def=+p.pace||500;
 if(p.age<18)def=0,why='Under 18 år lægger programmet ikke et underskud ind.';
 else if(preg)def=0,why='Vægttab er sat på pause under graviditeten. Målet dækker dig og barnet.';
 else if(lact)def=0,why='Vægttab er sat på pause, mens du ammer.';
 else if(p.st=='syg')def=0,why='Programmet holder vægten stabil, til du har talt med lægen om vægttab.';
 else if(p.kg<=goal)def=0,why='Målet er nået. Nu gælder det om at holde vægten.';
 const kcal=Math.round((def?Math.max(Math.min(floor,tdee),tdee-def):tdee)/10)*10,loss=def?Math.max(0,(tdee-kcal)*7/7700):0;
 if(def&&kcal>tdee-def+20)why='Målet stopper ved '+kcal+' kcal. Lavere kræver lægens hjælp.';
 if(def&&p.goal&&p.goal<18.5*m2)why='Vægtmålet ligger under normalvægt. Programmet regner med '+Math.ceil(goal)+' kg i stedet.';
 return{kcal,tdee,bmi,goal,loss,why,preg,hold:!def};
}
// Hvem spiser med? day.pers[slot] er et antal, eller id'et på den ene, der spiser alene. Mangler det, er det hele husstanden.
const GUEST=2000; // kcal om dagen, som en gæsts portion regnes ud fra
function eaters(day,s,set){const P=set.P||[],v=day&&day.pers?day.pers[s]:null;if(v==null||!P.length)return{L:P,g:0,n:P.length||1};
 const one=P.find(p=>p.id===v);if(one)return{L:[one],g:0,n:1};const n=+v;if(!(n>0))return{L:P,g:0,n:P.length};return{L:P.slice(0,n),g:Math.max(0,n-P.length),n}}
const eatK=(day,s,T,set)=>{if(!day||!day.pers||day.pers[s]==null||!(set.P||[]).length)return T;const e=eaters(day,s,set);return e.L.reduce((k,p)=>k+p.kcal,0)+e.g*GUEST};
const packOf=(id,w,set)=>set.pack&&set.pack(id,w)||ING[id].pack;
const nominal=set=>slots(set).reduce((k,s)=>k+NOM[type(s)],rest(set));
// En dags retter i basisportioner. Alle portioner den dag skaleres, så summen rammer personens mål præcist.
const base=(day,set)=>slots(set).reduce((k,s)=>{const x=day.slots[s];return k+(x&&REC[x.r]?REC[x.r].k:NOM[type(s)])},rest(set));
const portion=(p,day,set)=>target(p).kcal/base(day,set);

const servings=(days,r,c)=>{const a=[];for(let i=0;i<7;i++){const q=plus(c,i),d=days[q];if(d)for(const s of SL){const x=d.slots[s];if(x&&x.r==r&&x.c==c)a.push({d:q,s})}}return a};
// Antal basisportioner, der skal laves, når husstanden tilsammen skal have T kcal om dagen
const amount=(days,r,c,T,set)=>servings(days,r,c).reduce((n,x)=>n+eatK(days[x.d],x.s,T,set)/base(days[x.d],set),0);
const cooks=(days,c)=>{const a=[];for(let i=0;i<7;i++){const d=days[plus(c,i)];if(d)for(const s of SL){const x=d.slots[s];if(x&&x.c==c&&REC[x.r]&&!a.includes(x.r))a.push(x.r)}}return a};
// Gennemspiller planen dag for dag: hvad købes, hvad bliver tilovers, og hvornår bruges resten
function sim(days,T,set,upto){
 let lots=[];const buys={},uses=[],left={};
 for(const d of Object.keys(days).sort()){
  if(upto&&d>upto)break;
  lots=lots.filter(l=>l.exp>=d&&l.g>4);
  for(const r of cooks(days,d)){const x={r},n=amount(days,r,d,T,set);
   for(const[id,g]of REC[r].i){let need=g*n;const N=ING[id],w=mon(d),PK=packOf(id,w,set);
    for(const l of lots.filter(l=>l.id==id).sort((a,b)=>a.exp<b.exp?-1:1)){if(need<=0)break;const t=Math.min(l.g,need);if(t<1)continue;l.g-=t;need-=t;uses.push({d,r:x.r,id,g:t,from:l.d,fr:l.r})}
    if(need>(uses.some(u=>u.id==id&&u.d==d&&u.r==r)?.03*PK:1)){const pk=Math.max(1,Math.ceil(need/PK-.03)),b=(buys[w]=buys[w]||{})[id]=(buys[w]||{})[id]||{packs:0,need:0,first:d,for:[]};b.packs+=pk;b.need+=need;b.for.push({d,r:x.r,pk});
     const rest=pk*PK-need;if(rest>4)lots.push({id,g:rest,d,r:x.r,exp:plus(d,N.days)})}
   }}
  left[d]=lots.filter(l=>l.g>4).map(l=>({...l}));
 }
 return{buys,uses,left,lots};
}
const DIET={veg:['koed','fisk'],vegan:['koed','fisk','aeg','maelk']};
const ban=set=>[...new Set([...(set.avoid||[]),...(DIET[set.diet]||[])])];
const ok=(r,set,N=ban(set))=>!N.some(a=>r.tags.has(a))&&(!r.sub||r.sub.every(x=>N.includes(x)));
// Vægte for rester: udløber nu, udløber snart, andel af pakken der bruges, ny rest fra et indkøb
const URG=[3,2,2,1.5];
function rank(all0,d,slot,set,T,o={}){
 const days={};for(let i=-17;i<=17;i++){const q=plus(d,i);if(all0[q])days[q]=all0[q]}const sea=season(d); // kun dagene omkring betyder noget
 const K=eatK(days[d],slot,T,set)/nominal(set),lots=sim(days,T,set,d).lots.filter(l=>l.exp>=d),n=o.n||1,tp=type(slot),same=Object.values(days[d]?.slots||{}).map(x=>x&&x.r);
 const near=[];for(let i=-16;i<=16;i++){const q=days[plus(d,i)];if(q)for(const s of SL)if(q.slots[s]&&type(s)==tp||q&&q.slots[s]&&tp!='b'&&tp!='s')near.push([Math.abs(i),q.slots[s].r])}
 const yg=[plus(d,-1),d].flatMap(q=>['l','d'].map(s=>REC[days[q]?.slots[s]?.r]?.g));
 const used={};for(let i=-60;i<=60;i++){const D0=plus(d,i),q=all0[D0];if(q)for(const s of['l','d']){const x=q.slots[s];if(x&&(x.c==D0||s=='d'))used[x.r]=(used[x.r]||0)+1}} // sjældne retter kommer oftere til
 let fish=0;for(let i=1;i<7;i++)for(const s of['l','d'])if(REC[days[plus(d,-i)]?.slots[s]?.r]?.g=='fisk')fish++;
 const N=ban(set);return all.filter(r=>r.t==tp&&ok(r,set,N)&&(!o.box||r.x)&&(!o.rest||!NOREST.has(r.base||r.id))).map(r=>{
  let v=hash(d+slot+r.id+(o.seed||''))*2+(r.se&&sea?(r.se==sea?1:-3):0)+(set.cult&&set.cult.length&&r.cu?inC(r,set)?tp=='b'||tp=='s'?3:0:-16:0),use=[];const w=tp=='b'||tp=='s'?.45:1;
  for(const[id,g]of r.i){const N=ING[id];if(N.days>14||N.aisle==PANTRY)continue;const have=lots.filter(l=>l.id==id).reduce((s,l)=>s+l.g,0),need=g*K*n;
   const PK=packOf(id,mon(d),set),old=lots.filter(l=>l.id==id).reduce((m,l)=>Math.min(m,gap(d,l.exp)),99);
   if(have>need*.3){v+=(1.6*Math.min(1,have/need)+(N.days<6?.8:0))*(old<=1?URG[0]:old<=3?URG[1]:1)+URG[2]*Math.min(have,need)/PK;use.push(id)}
   if(have<need){const buy=Math.ceil((need-have)/PK-.03)*PK;v-=URG[3]*Math.max(0,buy-need+have)/PK*(N.days<6?1:.3)}}
  for(const[g,id]of near)if(id==r.id)v-=(g<=2?14:g<7?10:g<14?5:1.5)*w;if(w==1)v-=1.3*(used[r.id]||0);
  if(tp=='l'||tp=='d'){if(yg.includes(r.g))v-=1.6;if(r.g=='fisk'&&fish<2)v+=1.5}
  if(same.includes(r.id))v-=30;if(set.no&&r.i.some(([i])=>set.no.includes(i)))v-=45; // butikken har ikke varen
  if((o.not||[]).includes(r.id))v-=60;
  if(set.budget=='student'){const[a,b]=CHEAP[tp];v-=Math.max(0,cost(r,set)-a)*b}
  if(set.tmax&&(tp=='l'||tp=='d')&&r.min>set.tmax)v-=30;
  if(tp=='d'&&!o.box&&r.x)v-=.8;
  return{r,v,use}}).sort((a,b)=>b.v-a.v);
}
// Retter, der er bedst nylavede. De bliver ikke foreslået, når resten skal være frokost dagen efter.
const NOREST=new Set(['fishchips','shakshuka','rejewok','omeletaft','burger','fisketaco']);
const MAXD=5,cookN=y=>!y||y.mode!='prep'?1:Math.max(2,+y.n||3); // hvor mange dage dagens madlavning rækker til
const left1=(days,q,set)=>{if(off(set,'l'))return null;const x=days[plus(q,-1)]?.slots?.d,r=x&&REC[x.r];return r&&!NOREST.has(r.base||r.id)&&ok(r,set)?{r:x.r,c:x.c}:null}; // frokosten er resten af aftensmaden i går
// Udfylder de dage, der mangler. force: {dato: antal dage, der laves mad til}
function fill(old,list,set,T,force={},seed=''){
 const days={...old},todo=[...new Set(list)].sort(),out=[];
 const guests=d=>old[d]&&old[d].pers?{pers:old[d].pers}:{};todo.forEach(d=>delete days[d]);
 for(let i=0;i<todo.length;i++){const d=todo[i];
  const day=days[d]||(days[d]={date:d,mode:'fresh',slots:{},...guests(d)}),free=k=>{const q=plus(d,k);return todo.includes(q)||!old[q]};
  const pick=(s,o={})=>{const b=rank(days,d,s,set,T,{seed,...o})[0];return b?{r:b.r.id,c:d}:null};
  // Blev der ikke planlagt rester i går (gammel plan), laves frokosten frisk
  if(!day.slots.l){const ol=old[d]&&old[d].slots&&old[d].slots.l;if(todo.includes(plus(d,-1))||!ol||ol.c<d){const x=left1(days,d,set);if(x)day.slots.l=x}}
  if(day.mode!='box'){let n=Math.min(MAXD,+force[d]||Math.max(+set.cook||1,(set.prep||[]).includes(wd(d))?3:1)),k=1;while(k<n&&free(k))k++;n=k;
   if(n>1){const R=[],m=n<4?2:3;for(let j=0;j<m;j++){const x=pick('d',{box:true,n:(off(set,'l')?1:2)*Math.ceil((n-j)/m),not:R.map(z=>z.r)});if(x)R.push(x)}
    if(R.length){day.mode='prep';day.n=n;day.slots.d=R[0];
     for(let j=1;j<n;j++){const q=plus(d,j);if(!todo.includes(q)){todo.push(q);todo.sort()}days[q]={date:q,mode:'box',slots:{...(off(set,'l')?{}:{l:{...R[(j-1)%R.length]}}),d:{...R[j%R.length]}},...guests(q)}}}}
   if(!day.slots.d)day.slots.d=off(set,'l')?pick('d'):pick('d',{rest:true,n:2})||pick('d')}
  for(const s of slots(set))if(!day.slots[s])day.slots[s]=pick(s);
  out.push(d);
 }
 // Dagen efter en ændret dag får resterne af den nye ret
 for(const d of todo){const q=plus(d,1),y=days[q],x=y&&y.slots.l;if(todo.includes(q)||!x||x.c>=q)continue;const z=left1(days,q,set);if(z&&(z.r!=x.r||z.c!=x.c)){days[q]={...y,slots:{...y.slots,l:z}};out.push(q)}}
 return{days,changed:[...new Set(out)]};
}
// Vælg, hvor mange dage der laves mad til fra dag d. Dage, der levede af en ændret madlavning, planlægges om.
function setMode(days,d,n,set,T,seed){
 const cl=new Set;for(let i=0;i<n;i++)cl.add(plus(d,i));
 for(let i=1;i<2*MAXD+2;i++){const q=plus(d,i),x=days[q]?.slots?.d;if(x&&x.c<q&&cl.has(x.c))cl.add(q)}
 return fill(days,[...cl],set,T,{[d]:n},seed||'n'+n);
}
function swap(days,d,slot,id){
 const x=days[d].slots[slot],ch=[],out={...days};
 const put=(q,s)=>{out[q]={...out[q],slots:{...out[q].slots,[s]:{r:id,c:x?x.c:d}}};if(!ch.includes(q))ch.push(q)};
 if(x&&slot=='l'&&x.c<d){out[d]={...out[d],slots:{...out[d].slots,l:{r:id,c:d}}};ch.push(d)} // frisk frokost i stedet for rester
 else if(!x||type(slot)=='b'||type(slot)=='s')put(d,slot);
 else for(let i=0;i<7;i++){const q=plus(x.c,i);if(days[q])for(const s of['l','d']){const y=days[q].slots[s];if(y&&y.r==x.r&&y.c==x.c)put(q,s)}}
 return{days:out,changed:ch};
}
function text(day){
 if(!day)return'';const n=s=>day.slots[s]?REC[day.slots[s].r].da+(day.slots[s].c<day.date?' (rester fra '+(gap(day.slots[s].c,day.date)>2?'fryseren':gap(day.slots[s].c,day.date)==1?'i går':'køleskabet')+')':''):null,t=[];
 if(n('b'))t.push('Morgenmad: '+n('b'));if(n('l'))t.push('Frokost: '+n('l'));if(n('d'))t.push('Aftensmad: '+n('d')+(day.pers&&+day.pers.d>0?' (til '+day.pers.d+(day.pers.d==1?' person)':' personer)'):''));
 const s=[n('s1'),n('s2')].filter(Boolean);if(s.length)t.push('Snack: '+s.join(' og '));
 if(day.mode=='prep')t.push('I dag laves der mad til '+cookN(day)+' dage');return t.join('. ')+'.';
}
// Træning. id | navn | MET (Compendium, afrundet) | slags | ok for gravide | MET for gravide
const ACT={};`gang|Rask gang|4.3|kondi|1|3.8
loeb|Løb|8.3|kondi|0|0
cykel|Cykling|6.8|kondi|1|4
svoem|Svømning|5.8|kondi|1|4.5
hjemme|Styrke hjemme|3.8|styrke|1|3
center|Styrke i fitnesscenter|5|styrke|1|3
yoga|Yoga og smidighed|2.8|ro|1|2.5
interval|Intervaller|8|kondi|0|0
dans|Dans|5|kondi|1|4`.split('\n').forEach(l=>{const p=l.split('|');ACT[p[0]]={id:p[0],n:p[1],met:+p[2],kind:p[3],preg:p[4]=='1',pm:+p[5]}});
const EX={};`squat|Squat til stol|Stå i hoftebredde, sæt dig ned til stolen rører, og pres op gennem hælene.
armb|Armbøjning mod bord|Hænderne på en bordkant, kroppen lige. Sænk brystet mod kanten, og pres væk.
bro|Hofteløft|Lig på ryggen med bøjede knæ. Løft hoften, til krop og lår er på linje, og sænk roligt.
plank|Planke på knæ eller tæer|Albuerne under skuldrene. Spænd mave og baller, og træk vejret roligt.
udfald|Baglæns udfald|Træd et skridt tilbage, sænk knæet mod gulvet, og skub tilbage. Skift ben.
rygst|Rygstrækker på alle fire|Stå på alle fire. Stræk modsat arm og ben, hold 2 sekunder, og skift side.
traekel|Træk med elastik|Fastgør elastikken i en dør. Træk albuerne bagud langs kroppen, og slip langsomt.
taa|Tåhævninger|Stå ved en væg. Løft hælene helt op, og sænk roligt.
benpres|Benpres|Fødder i skulderbredde. Sænk til cirka 90 grader i knæene, og pres op uden at låse knæene.
brystp|Brystpres i maskine|Skuldrene nede og tilbage. Pres frem, og før langsomt tilbage.
nedtr|Træk til bryst|Træk stangen ned til øverste del af brystet, og slip langsomt op.
siddero|Siddende kabeltræk|Ret ryg. Træk håndtaget mod navlen, og saml skulderbladene.
doed|Dødløft med håndvægte|Skub hoften bagud med ret ryg, til vægtene er under knæene. Rejs dig igen.
skulder|Skulderpres med håndvægte|Sid med støtte i ryggen. Pres vægtene op over hovedet, og sænk roligt.
vaegarm|Armbøjning mod væg|Hænderne på væggen i skulderhøjde. Bøj armene, og pres væk. Ånd ud, når du presser.
sidelig|Sideliggende benløft|Lig på siden med støtte under maven. Løft øverste ben roligt, og sænk det igen.
katko|Kat og ko på alle fire|Rund ryggen, og find tilbage til neutral. Følg dit åndedræt.
knib|Knibeøvelse|Knib som om du holder på luft og vand. Hold 5-10 sekunder, og slip helt. Træk vejret hele tiden.`.split('\n').forEach(l=>{const p=l.split('|');EX[p[0]]={id:p[0],n:p[1],how:p[2]}});
const PROG={hjemme:[['squat','armb','bro','traekel','plank'],['udfald','armb','rygst','bro','taa']],center:[['benpres','brystp','siddero','plank'],['doed','nedtr','skulder','rygst']],
 preg:[['squat','vaegarm','traekel','sidelig','knib'],['katko','rygst','squat','taa','knib']]};
const burn=(p,a,min)=>{const A=ACT[a];return Math.round(((p.st=='gravid'?A.pm:A.met)-1)*(p.kg||70)*min/60)}; // kun det ekstra i forhold til hvile
const mins=(t,p)=>t.reduce((s,x)=>s+x[0],0);
// Dagens træning for en person, eller null på hviledage
function session(p,d){
 const days=(p.tdays||[0,2,5]).slice().sort(),ix=days.indexOf(wd(d));if(ix<0)return null;
 const preg=p.st=='gravid',soft=preg||p.st=='ammer'||p.st=='syg';
 let acts=(p.acts&&p.acts.length?p.acts:['gang','hjemme']).filter(a=>ACT[a]&&(!soft||ACT[a].preg));if(!acts.length)acts=['gang','hjemme'];
 const wk=Math.floor(gap('2026-01-05',mon(d))/7),no=wk*days.length+ix,A=ACT[acts[((no%acts.length)+acts.length)%acts.length]];
 const lv=soft?Math.min(+p.level||1,2):+p.level||1,step=soft?0:((wk%4)+4)%4,easy=step==3; // tre uger op, en rolig uge
 let min=(+p.tmin||30);if(preg&&+p.tri==3)min=Math.min(min,30);const main=Math.max(10,min-10);let parts=[],ex=[];
 if(A.kind=='styrke'){const set=easy?2:lv==1?2:3,rep=preg?10:lv==1?10:lv==2?12:10,extra=soft?0:Math.min(step,2),list=(preg?PROG.preg:PROG[A.id]||PROG.hjemme)[Math.floor(no/acts.length)&1];
  parts=[[5,'Varm op','Gå på stedet, rul skuldrene, og lav rolige knæbøjninger.'],[main,'Styrke','Hold cirka 1 minuts pause mellem sættene.'],[5,'Stræk ud','Hold hver stilling i 20-30 sekunder.']];
  const per=main<18?3:main<25?4:list.length;let L=list.slice(0,per);if(preg&&!L.includes('knib'))L[L.length-1]='knib';
  ex=L.map(e=>({...EX[e],dose:e=='plank'?set+' x '+(20+lv*10+extra*5)+' sek.':e=='knib'?'10 knib a 5-10 sek.':set+' x '+(rep+extra)}))}
 else if(A.kind=='ro')parts=[[5,'Find roen','Sid behageligt, og træk vejret dybt ned i maven.'],[main,'Rolige stillinger',preg?'Kat og ko, barnets stilling med brede knæ, hofteåbner på siden. Undgå at ligge længe på ryggen og at vride maven.':'Kat og ko, nedadvendt hund, kriger, hofteåbner og rolig rygrotation. 5 åndedrag i hver.'],[5,'Afslut',preg?'Lig på venstre side med en pude mellem knæene.':'Lig på ryggen, og slip spændingerne.']];
 else{const on=A.id=='interval'?(lv==1?30:lv==2?45:60):0;parts=[[5,'Varm op','Start roligt, og sæt tempoet op lidt efter lidt.'],[main,A.id=='interval'?'Intervaller':'Hoveddel',soft?'Moderat tempo. Du skal kunne tale i hele sætninger hele vejen.':on?on+' sekunder hårdt og '+(lv==3?60:90)+' sekunder roligt. Gentag til tiden er gået.':A.id=='loeb'&&lv==1?'Skift mellem '+(1+Math.min(step,2))+' minutters løb og 2 minutters gang.':easy?'Rolig uge: hold et tempo, hvor du taler ubesværet.':lv==3?'Raskt tempo, med 1 minut hurtigere for hvert 5. minut.':'Et tempo, hvor du bliver varm og forpustet, men stadig kan tale.'],[5,'Rul af','Sæt farten ned, og stræk læg, lår og hofte.']]}
 return{a:A.id,n:preg&&A.kind=='styrke'?'Gravidstyrke':preg&&A.kind=='ro'?'Gravidyoga':A.n,min:mins(parts),parts,ex,easy,kcal:burn(p,A.id,mins(parts)),preg,soft};
}

// Faste aktiviteter i kalenderen. Værdi i km eller minutter; kcal er kun det ekstra i forhold til hvile.
const TASK={gang:{n:'Gåtur',u:'km',c:.52,did:'gået'},loeb:{n:'Løb',u:'km',c:.98,did:'løbet'},spin:{n:'Spinning',u:'min.',met:7,did:'lavet'},cykel:{n:'Cykling',u:'min.',met:6.8,did:'cyklet'},svoem:{n:'Svømning',u:'min.',met:5.8,did:'svømmet'},styrke:{n:'Styrketræning',u:'min.',met:4.5,did:'trænet'},andet:{n:'Andet',u:'min.',met:4,did:'lavet'}};
const due=(t,d)=>d>=t.from&&gap(t.from,d)%Math.max(1,+t.every||1)==0;
const taskKcal=(p,t)=>{const k=TASK[t.t]||TASK.andet,kg=+p.kg||70,v=+t.v||0;return Math.round(k.c?k.c*kg*v:((p.st=='gravid'?Math.min(4,k.met):k.met)-1)*kg*v/60)};
const burned=l=>l?(l.tr?l.tr.kcal:0)+Object.values(l.tk||{}).reduce((s,x)=>s+(x.s?x.k:0),0):0;
// Dage i træk, hvor alt er bekræftet. En dag med "kan ikke" tæller ikke med, men bryder heller ikke rækken.
function streak(tasks,log,d){let n=0;for(let i=0;i<400;i++){const q=plus(d,-i),L=tasks.filter(t=>due(t,q));if(!tasks.some(t=>t.from<=q))break;if(!L.length)continue;const k=(log(q)||{}).tk||{};if(L.some(t=>!k[t.id])){if(i)break;continue}if(L.some(t=>k[t.id].s))n++}return n}
// Det, der skal købes for at kunne lave dagens retter. have = antal pakker, der er sat flueben ved i den uge (true = alle).
function missing(S,d,shop){const w=mon(d),b=S.buys[w]||{},c=(shop[w]||{}).c||{},out=[];
 for(const id in b){const v=c[id];if(v===true)continue;const cum=b[id].for.reduce((n,x)=>n+(x.d<=d?x.pk:0),0),day=b[id].for.reduce((n,x)=>n+(x.d==d?x.pk:0),0),n=Math.min(day,cum-(+v||0));if(n>0)out.push({id,n,cum,w})}
 return out.sort((a,b)=>AISLES.indexOf(ING[a.id].aisle)-AISLES.indexOf(ING[b.id].aisle))}
const buyLabel=(x,set,short)=>{const N=ING[x.id];const M=short?N.da:N.n,pl=short?N.pn:N.pl;return M+(N.aisle==PANTRY?'':N.pn=='stk'?' ('+x.n+' '+(short?'stk.':WD.stk)+')':' ('+x.n+(x.n>1?' x ':' ')+pl+(short||/ med /.test(N.pn)?'':', '+packOf(x.id,x.w,set)+' g')+')')};
// Et indkøb dækker hele madlavningen: dagen selv og de dage, der spiser af den
const span=(days,d)=>{const a=[d];if(days[d]&&days[d].mode=='prep')for(let i=1;i<cookN(days[d]);i++){const q=plus(d,i);if(days[q]&&days[q].mode=='box')a.push(q);else break}return a};
function need(S,days,d,shop){const m={};for(const q of span(days,d))for(const x of missing(S,q,shop)){const k=x.w+x.id,o=m[k];if(o){o.n+=x.n;o.cum=Math.max(o.cum,x.cum)}else m[k]={...x}}return Object.values(m).sort((a,b)=>AISLES.indexOf(ING[a.id].aisle)-AISLES.indexOf(ING[b.id].aisle))}
function buyText(S,days,d,shop,set){const L=need(S,days,d,shop),n=span(days,d).length,a=L.filter(x=>ING[x.id].aisle!=PANTRY).map(x=>buyLabel(x,set,1)).join(', '),p=[...new Set(L.filter(x=>ING[x.id].aisle==PANTRY).map(x=>ING[x.id].da))].join(', '),l=days[plus(d,1)]?.slots?.l;
 return(a?' HUSK AT KØBE'+(n>1?' til '+n+' dage':' til i dag')+': '+a+'.':' Der skal ikke købes noget i dag.')+(l&&l.c<=d&&REC[l.r]?' Frokost i morgen er rester af '+REC[l.r].da+'.':'')+(p?' Tjek skabet for: '+p+'.':'')}
const WD={stk:'stk.'};
// Skifter navne og trin til et andet sprog. Danske navne bliver i .da, så gemte tekster altid er ens.
function setLang(l,L){WD.stk=l=='en'?'pcs':l=='de'?'Stk.':'stk.';const j=l=='de'?1:0;
 for(const n of Object.values(ING)){const t=l!='da'&&L.ing[n.id];n.n=t?t[j]:n.da;n.pl=l!='da'&&L.pack[n.pn]?L.pack[n.pn][j]:n.pn}
 for(const r of Object.values(REC)){const t=l!='da'&&L.rec[r.base||r.id];r.n=t?t[j].n:r.da;r.st=t?t[j].s:r.sda;if(t&&r.base)[r.n,r.st]=conv(r,j+1,r.n,r.st)}}
root.Core={CULT,inC,setLang,season,missing,buyLabel,buyText,TASK,due,taskKcal,burned,streak,ING,REC,all,AISLES,PANTRY,NOM,DEF,SL,slots,off,own,cost,ban,DIET,type,iso,D,plus,gap,wd,mon,hash,target,portion,base,nominal,servings,amount,cooks,eaters,eatK,packOf,GUEST,URG,sim,rank,fill,setMode,cookN,NOREST,need,span,swap,text,ok,ACT,EX,session,burn};
if(typeof module!='undefined')module.exports=root.Core;
})(typeof window!='undefined'?window:globalThis);
