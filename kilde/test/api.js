// Kan man snyde sig til andres data? Kører direkte mod databasen, uden om siden.
// Mod en rigtig database: LIVE=<adresse> KEY=<offentlig nøgle> KODE=<startkode>. Slet testbrugerne (@...) bagefter.
const U=process.env.LIVE||'http://127.0.0.1:8099',KEY=process.env.KEY,{execSync:x}=require('child_process');let bad=0;const DOM=process.env.DOM||'example.com';
const ok=(n,v)=>{console.log(v?'ok  ':'FEJL',n);if(!v)bad++};
const f=async(p,b,t,m='POST')=>{const r=await fetch(U+p,{method:m,headers:{'content-type':'application/json',...(KEY?{apikey:KEY}:{}),...(t?{authorization:'Bearer '+t}:{})},body:m=='GET'?undefined:JSON.stringify(b||{})});const y=await r.text();let j;try{j=JSON.parse(y)}catch{j=y}return{s:r.status,j}};
const R=(n,b,t)=>f('/rest/v1/rpc/'+n,b,t),up=async m=>(await f('/auth/v1/signup',{email:m,password:'Prove-1234-x'})).j.access_token;
const sql=q=>KEY?(/makes_admin/.test(q)?process.env.KODE:'0'):x(`psql -h /tmp/mpdb -p 5499 -U postgres -Atc "${q}"`).toString().trim();
(async()=>{const s=Date.now(),kode=sql("select code from mp_invites where makes_admin and used_at is null");
 const A=await up(`a${s}@${DOM}`),B=await up(`b${s}@${DOM}`),C=await up(`c${s}@${DOM}`),X=await up(`x${s}@${DOM}`);
 ok('uden samtykke afvises',(await R('mp_redeem',{p_code:kode,p_name:'Ejer',p_consent:false},A)).s==400);
 if(!KEY)await R('mp_create',{p_name:'Ejer',p_consent:true},A);ok('startkode gør til admin, også med familie i forvejen',(await R('mp_redeem',{p_code:kode,p_name:'Ejer',p_consent:true},A)).s<300&&(await R('mp_status',{},A)).j.admin);
 ok('startkode virker kun én gang',(await R('mp_redeem',{p_code:kode,p_name:'X',p_consent:true},X)).j.message=='bad_code');
 const iv=(await R('mp_admin_invite',{p_labels:['Familien B','Familien Z']},A)).j;
 ok('ikke-admin kan ikke invitere',(await R('mp_admin_invite',{p_labels:['q']},X)).j.message=='not_admin');
 if(KEY)await R('mp_admin_open',{p_on:true},A);ok('åbent for alle: kan selv oprette',(await R('mp_open')).j===true);const Y=await up(`y${s}@${DOM}`),V=await up(`v${s}@${DOM}`);ok('opret uden samtykke afvises',(await R('mp_create',{p_name:'Y',p_consent:false},Y)).s==400);ok('opret uden kode',(await R('mp_create',{p_name:'Y',p_consent:true},Y)).s<300&&(await R('mp_status',{},Y)).j.admin===false);ok('kun én familie pr. login',(await R('mp_create',{p_name:'Y2',p_consent:true},Y)).j.message=='has_family');ok('familie kan ikke bruge almindelig kode til admin',(await R('mp_redeem',{p_code:iv[1].code,p_name:'',p_consent:true},Y)).j.message=='has_family');ok('ikke-admin kan ikke lukke',(await R('mp_admin_open',{p_on:false},Y)).j.message=='not_admin');await R('mp_admin_open',{p_on:false},A);ok('lukket: opret afvises',(await R('mp_create',{p_name:'V',p_consent:true},V)).j.message=='closed');await R('mp_admin_open',{p_on:true},A);
 // to samtidige på samme kode
 const two=await Promise.all([R('mp_redeem',{p_code:iv[0].code,p_name:'B',p_consent:true},B),R('mp_redeem',{p_code:iv[0].code,p_name:'B',p_consent:true},X)]);
 ok('samme kode samtidig: kun én slipper ind',two.filter(r=>r.s<300).length==1);const b=two[0].s<300?B:X,un=two[0].s<300?X:B;
 for(const n of['mp_changes','mp_admin','mp_family_invite'])ok('uden familie: '+n,(await R(n,{},un)).s==400);
 for(const[n,q]of[['mp_changes',{}],['mp_set',{p_col:'people',p_id:'p',p_data:{}}],['mp_status',{}],['mp_admin',{}],['mp_file_get',{p_id:'00000000-0000-0000-0000-000000000000'}]])ok('uden login: '+n,[401,403].includes((await R(n,q)).s));
 await R('mp_set',{p_col:'weights',p_id:'hemmelig',p_data:{kg:80}},A);await R('mp_set',{p_col:'weights',p_id:'hemmelig',p_data:{kg:60}},b);
 ok('samme id i to familier holdes adskilt',(await R('mp_changes',{},A)).j.docs[0][2].kg==80&&(await R('mp_changes',{},b)).j.docs.length==1&&(await R('mp_changes',{},b)).j.docs[0][2].kg==60);
 const pf=(await R('mp_file_put',{p_data:'data:image/png;base64,AAAA'},A)).j;ok('billede: egen ja, andres nej',(await R('mp_file_get',{p_id:pf},A)).j&&(await R('mp_file_get',{p_id:pf},b)).j===null);
 await R('mp_file_del',{p_id:pf},b);ok('andres billede kan ikke slettes',!!(await R('mp_file_get',{p_id:pf},A)).j);
 ok('svg/html som billede afvises',(await R('mp_file_put',{p_data:'data:image/svg+xml;base64,AAAA'},A)).s==400);
 for(const t of['families','members','invites','docs','files','resets','settings'])for(const[w,k]of[['anon',null],['bruger',b]]){const g=await f('/rest/v1/mp_'+t+'?select=*',null,k,'GET');ok(`tabel mp_${t} lukket for ${w}`,g.s>=400)}
 ok('kan ikke gøre sig selv til admin',(await f('/rest/v1/mp_members',{user_id:'x',admin:true},b)).s>=400);
 ok('hjælpefunktioner ikke åbne',(await R('need_admin',{},b)).s==404);
 ok('ukendt samling afvises',(await R('mp_set',{p_col:'../x',p_id:'a',p_data:{}},b)).s==400);
 const D=(await R('mp_admin',{},A)).j;ok('admin ser ikke helbredsdata',!/kg|people|weights/.test(JSON.stringify(D)));
 const mb=b==B?`b${s}@${DOM}`:`x${s}@${DOM}`,rc=(await R('mp_admin_reset',{p_email:mb},A)).j;
 ok('forkert nulstillingskode',(await R('mp_reset',{p_email:mb,p_code:'ABCDEFGHJKMN',p_password:'Ny-kode-12345'})).j===false);
 ok('rigtig nulstillingskode',(await R('mp_reset',{p_email:mb.toUpperCase(),p_code:rc.toLowerCase(),p_password:'Ny-kode-12345'})).j===true);
 ok('kode kan ikke genbruges',(await R('mp_reset',{p_email:mb,p_code:rc,p_password:'Ny-kode-99999'})).j===false);
 const l=await f('/auth/v1/token?grant_type=password',{email:mb,password:'Ny-kode-12345'});ok('login med ny adgangskode',l.s==200);
 ok('gammel adgangskode virker ikke',(await f('/auth/v1/token?grant_type=password',{email:mb,password:'Prove-1234-x'})).s==400);
 const r2=(await R('mp_admin_reset',{p_email:mb},A)).j;for(let i=0;i<10;i++)await R('mp_reset',{p_email:mb,p_code:'AAAABBBBCCCC',p_password:'Ny-kode-12345'});ok('10 forkerte forsøg spærrer koden',(await R('mp_reset',{p_email:mb,p_code:r2,p_password:'Ny-kode-77777'})).j===false);
 const fb=D.families.find(q=>q.members.includes(mb)).id;await R('mp_admin_active',{p_family:fb,p_on:false},A);ok('pause lukker for data',(await R('mp_changes',{},b)).j.message=='paused');
 ok('familie på pause kan stadig slette sig',(await R('mp_delete_me',{},b)).s<300&&sql(`select count(*) from mp_docs where family='${fb}'`)=='0'&&sql(`select count(*) from auth.users where email='${mb}'`)=='0');
 ok('sidste admin kan ikke slettes',(await R('mp_delete_me',{},A)).j.message=='last_admin');
 if(KEY)await R('mp_admin_open',{p_on:false},A);console.log(bad?bad+' FEJL':'alt ok')})();
