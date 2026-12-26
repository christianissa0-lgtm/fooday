// Madlavning trin for trin: hvilket foto viser arbejdet i et trin, hvilke varer bruges, og hvor længe tager det.
// Reglerne læser den danske opskrift, også når siden vises på engelsk eller tysk.
(function(root){
// vare: sådan nævnes den i opskrifterne
const V={agurk:'agurk',tomat:'(?<!hakkede )tomat(?!puré)',peber:'peberfrugt',gulerod:'gulerød|gulerod',loeg:'(?<!hvid)løg',hvidloeg:'hvidløg',squash:'squash',broccoli:'broccoli',blomkaal:'blomkål',hvidkaal:'(?<!blom)kål',spinat:'spinat',salat:'(?<!agurke|kål)salat(?!ost)',champ:'champignon|svampe',kartoffel:'(?<!søde? )kartof',soed:'søde? kartof',aubergine:'aubergine',porre:'porre',selleri:'selleri',roedbede:'rødbede',aeble:'æble',banan:'banan',appelsin:'appelsin',citron:'citron',paere:'pære',persille:'persille',skyr:'skyr',hytte:'hytteost',aeg:'(?<![a-zæøå])æg(?!gekage)',feta:'salatost',mozz:'mozzarella|\\bost(en)?\\b',sojayog:'sojayoghurt',tofu:'tofu',vost:'vegansk ost|\\bosten\\b',paalaeg:'pålæg|kalkun',kylling:'kylling',kalkun:'kalkun|\\bkød',okse:'oksekød|\\bkød(et)?\\b|\\bbøf',lam:'lam|\\bkød',laks:'laks',torsk:'torsk|\\bfisk',rejer:'reje',baer:'\\bbær',aerter:'ært',wok:'wokgrønt|grøntsag',edamame:'edamame|bønner',ris:'\\bris',bulgur:'bulgur',pasta:'\\bpasta(?!vand)',linser:'linse',kikaert:'kikært',kidney:'bønne',dtomat:'tomat(?!puré)',kokos:'kokos',majs:'majs',bbeans:'bønne',tahin:'tahin',tun:'\\btun',makrel:'makrel',havre:'havre',mandel:'mand[el]',rug:'(?<!knæk)brød',wrap:'wrap|tortilla|brød',pita:'pita|brød',knaek:'knækbrød|brød',olie:'olie',soja:'\\bsoja(?!yog)',bouillon:'bouillon|suppe',pure:'tomatpuré',sennep:'sennep',karry:'karry',spids:'spidskommen|krydderi',kanel:'kanel|krydderi',timian:'timian|krydderi',paprika:'paprika|krydderi'};
const SOM={gbrod:'rug',gwrap:'wrap',ghavre:'havre',riskiks:'knaek',tamari:'soja'},RX={};
const rx=i=>RX[i]||(RX[i]=new RegExp((V[i]||'$^')+(SOM[i]=='wrap'||i=='gwrap'?'|pita':''),'i'));for(const k in SOM)V[k]=V[SOM[k]];
const har=(r,...l)=>r.i.some(([i])=>l.includes(i));
// foto: [kendetegn, betingelse]. Det arbejde, der nævnes først i trinnet, vinder.
const F=[['ris',/kog (imens )?risene/],['pasta',/kog (imens )?pasta|pastaen i,/],['kart',/kog (de )?(skrællede )?kartof|kog \S+ kartof|kom kartof/],['baer',/kog (de frosne )?bær/],
 ['form',/\bform(?!en)\S* |små boller/,r=>har(r,'okse','kalkun','lam')],['damp',/\bdamp (?!af)/],['blend',/\bblend/],['riv',/\briv /],['bag',/\bbag(es)? |ovnen/],
 ['brun',/\bbrun |steg (okse|lamme?)?kød/,r=>har(r,'okse','lam')],['steg',/\bbrun /,r=>!har(r,'okse','lam')],['svits',/svits/],['simr',/simr/,r=>har(r,'dtomat')],['suppe',/simr/,r=>!har(r,'dtomat')],
 ['pisk',/\bpisk|(\brør|bland) \S+( \S+){0,6} (sammen|med)\b/],['skaer2',/skær|snit /,r=>har(r,'peber')],['skaer',/skær|snit |\bhak /,r=>!har(r,'peber')],['wrap',/lun (wrap|tortilla)/,r=>har(r,'wrap')],['steg',/\bsteg\b/],['kog',/\bkog\b/]];
const foto=(r,n)=>{const t=(r.sda||r.st)[n].toLowerCase();let b=null,m=1e9;for(const[k,x,ok]of F){if(ok&&!ok(r))continue;const p=t.search(x);if(p>=0&&p<m){m=p;b=k}}return b};
const varer=(r,n)=>{const t=(r.sda||r.st)[n],groent=/grønt|rodfrug|rødder|begge dele/i,g=groent.test(t)&&r.sda.findIndex(s=>groent.test(s))==n;
 return r.i.map(x=>x[0]).filter(i=>rx(i).test(t)||g&&root.Core?.ING[i].aisle=='Frugt og grønt'&&!r.sda.some(s=>rx(i).test(s)))};
// minutter: alle tider i trinnet. Ved 12-14 minutter ringer uret efter 12, så man kan se efter maden.
const ure=(r,n)=>[...new Set([...(r.sda||r.st)[n].matchAll(/(\d+)(?:\s?-\s?\d+)? minut/g)].map(m=>+m[1]))];
const API={foto,varer,ure,FOTOS:F.map(f=>f[0])};if(typeof module!='undefined')module.exports=API;root.TRIN=API;
})(typeof window!='undefined'?window:globalThis);
