// 3D-figurer: en anatomisk model (body-data.js, MakeHuman, CC0) formes efter køn, alder, højde, vægt og mål og tegnes med WebGL.
(function(root){
const PI2=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
// Skønnede omkredse i cm. Talje: målt mål, hvis det findes, ellers et gennemsnit for BMI og køn.
function measures(p,kg){
 const m=p.sex!='k',H=+p.cm||170,B=cl(kg/(H/100)**2,15,55),s=H/(m?178:166),sl=m?2.6:2.35;
 let waist=(26+sl*B+.12*cl((+p.age||40)-40,-20,35))*s;
 const me=p.meas||{},dB=(kg-(+me.kg||kg))/(H/100)**2,own=(k,lo,hi,sl)=>+me[k]>=lo&&+me[k]<=hi?+me[k]+sl*s*dB:0;
 waist=own('waist',45,220,sl)||waist;
 waist=cl(waist,(m?64:56)*s,(m?190:185)*s);
 const u=B-(m?23:22),g=(a,b,lo)=>Math.max(lo,a+b*u)*s;
 return{m,H,B,age:+p.age||40,own:{arm:+me.arm>=15,thigh:+me.thigh>=30},waist,hip:m?g(97,1.7,84):g(97,2.05,82),chest:m?g(98,1.9,82):g(85,1.75,72),thigh:own('thigh',30,110,m?1.05:1.35)||(m?g(54,1.05,43):g(56,1.35,43)),sh:+me.sh>=30&&+me.sh<=70?+me.sh:0,calf:g(36.5,.6,31),arm:own('arm',15,70,m?.85:.95)||(m?g(31,.85,25):g(27.5,.95,22)),fore:m?g(27,.4,23):g(23.5,.4,20),neck:m?g(38,.55,34):g(32.5,.5,29)}}
// Modellen pakkes ud én gang
let MD=null;
function model(){if(MD)return MD;const d=root.BODY,by=x=>{const t=atob(x),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return u.buffer},q=new Uint16Array(by(d.q)),sh={},mo={};
 for(const k in d.sh){const a=new Int16Array(by(d.sh[k])),f=new Float32Array(a.length);for(let i=0;i<a.length;i++)f[i]=a[i]/d.s;sh[k]=f}
 for(const k in d.mo)mo[k]={i:new Uint16Array(by(d.mo[k][0])),d:new Int16Array(by(d.mo[k][1])),s:d.s2};
 // Finere net: hver firkant deles i fire (Catmull-Clark). Naboskaberne er ens for alle kroppe.
 const n=d.n,nq=q.length/4,em=new Map,ea=[],qe=new Uint32Array(nq*4);for(let f=0;f<nq;f++)for(let j=0;j<4;j++){const a=q[f*4+j],b=q[f*4+(j+1)%4],k=a<b?a*65536+b:b*65536+a;let e=em.get(k);if(e===undefined){e=ea.length;em.set(k,e);ea.push([a,b,f,-1])}else ea[e][3]=f;qe[f*4+j]=e}
 const ne=ea.length,T0=new Uint32Array(nq*6),T1=new Uint32Array(nq*24),val=new Uint8Array(n),rim=new Uint8Array(n);for(const e of ea){val[e[0]]++;val[e[1]]++;if(e[3]<0)rim[e[0]]=rim[e[1]]=1}
 for(let f=0;f<nq;f++){const o=f*4;T0.set([q[o],q[o+1],q[o+2],q[o],q[o+2],q[o+3]],f*6);for(let j=0;j<4;j++){const a=q[o+j],x=n+qe[o+j],c=n+ne+f,y=n+qe[o+(j+3)%4];T1.set([a,x,c,a,c,y],f*24+j*6)}}
 return MD={n,nb:d.nb,q,nq,ea,ne,sh,mo,T0,T1,val,rim,cuts:d.cuts}}
function fine(m,P){const{n,nq,ne,q,ea,val,rim}=m,O=new Float32Array((n+ne+nq)*3),F=n+ne;O.set(P);
 for(let f=0;f<nq;f++)for(let k=0;k<3;k++)O[(F+f)*3+k]=(P[q[f*4]*3+k]+P[q[f*4+1]*3+k]+P[q[f*4+2]*3+k]+P[q[f*4+3]*3+k])/4;
 const Af=new Float32Array(n*3),Ae=new Float32Array(n*3);
 for(let e=0;e<ne;e++){const[a,b,f,g]=ea[e];for(let k=0;k<3;k++){const mid=(P[a*3+k]+P[b*3+k])/2;O[(n+e)*3+k]=g<0?mid:(mid*2+O[(F+f)*3+k]+O[(F+g)*3+k])/4;Ae[a*3+k]+=mid;Ae[b*3+k]+=mid}}
 for(let f=0;f<nq;f++)for(let j=0;j<4;j++)for(let k=0;k<3;k++)Af[q[f*4+j]*3+k]+=O[(F+f)*3+k];
 for(let v=0;v<n;v++){const c=val[v];if(rim[v]||!c)continue;for(let k=0;k<3;k++){const i=v*3+k;O[i]=(Af[i]/c+2*Ae[i]/c+(c-3)*P[i])/c}}return O}
const line=(L,P)=>L.map(([a,b,t])=>[0,1,2].map(k=>P[a*3+k]+(P[b*3+k]-P[a*3+k])*t)),peri=L=>L.reduce((s,p,i)=>{const o=L[(i||L.length)-1];return s+Math.hypot(p[0]-o[0],p[1]-o[1],p[2]-o[2])},0);
// Kroppen i højden 1: vægten rammes på rumfanget, derefter rettes taljen (og arm og lår, hvis de er målt) til de rigtige mål
function pose(m,M){const g=M.m?'m':'k',ag=cl((M.age-28)/50,0,1),S=[0,1,2].map(i=>[m.sh[g+'y'+i],m.sh[g+'o'+i]]),N=m.n*3,A=S.map(([y,o])=>{const f=new Float32Array(N);for(let i=0;i<N;i++)f[i]=y[i]+(o[i]-y[i])*ag;return f}),P=new Float32Array(N),q=m.q;
 const vol=f=>{let v=0;for(let i=0;i<q.length;i+=4){const a=q[i]*3,b=q[i+1]*3,c=q[i+2]*3,d=q[i+3]*3;if(q[i]>=m.nb)continue;const tri=(a,b,c)=>f[a]*(f[b+1]*f[c+2]-f[b+2]*f[c+1])+f[a+1]*(f[b+2]*f[c]-f[b]*f[c+2])+f[a+2]*(f[b]*f[c+1]-f[b+1]*f[c]);v+=tri(a,b,c)+tri(a,c,d)}return Math.abs(v)/6};
 const mix=t=>{const lo=t<1,X=A[1],Y=lo?A[0]:A[2],k=lo?1-t:t-1;for(let i=0;i<N;i++)P[i]=X[i]+(Y[i]-X[i])*k},add=(k,c)=>{const o=m.mo[k];if(!o)return;const z=c/o.s;for(let i=0;i<o.i.length;i++)for(let j=0;j<3;j++)P[o.i[i]*3+j]+=o.d[i*3+j]*z};
 const L=M.H/100,want=M.B/(1010*L);let a=-.3,b=2.7;for(let i=0;i<13;i++){const t=(a+b)/2;mix(t);if(vol(P)<want)a=t;else b=t}mix((a+b)/2);
 const fit=(cut,key,cm,lim)=>{const c0=peri(line(m.cuts[cut],P))*M.H,k=key+(cm>c0?1:0);add(g+k,1);const c1=peri(line(m.cuts[cut],P))*M.H;add(g+k,cl((cm-c0)/((c1-c0)||1),0,lim)-1)};
 fit('w','w',M.waist,3);fit('w','w',M.waist,2);if(M.own.arm)fit('u','u',M.arm,2.5);if(M.own.thigh)fit('t','t',M.thigh,2.5);
 if(M.sh)add(g+'s'+(M.sh>(M.m?41:36.5)?1:0),cl(Math.abs(M.sh-(M.m?41:36.5))/5,0,1.5));return P}
function mesh(M,grov){const m=model(),B=pose(m,M),L=M.H/170,O=grov?B:fine(m,B),T=grov?m.T0:m.T1,n=O.length/3,N=new Float32Array(n*3),S=new Float32Array(n),av=new Float32Array(n*3),ct=new Float32Array(n),el=new Float32Array(n);
 for(let i=0;i<T.length;i+=3){const a=T[i]*3,b=T[i+1]*3,c=T[i+2]*3,ux=O[b]-O[a],uy=O[b+1]-O[a+1],uz=O[b+2]-O[a+2],vx=O[c]-O[a],vy=O[c+1]-O[a+1],vz=O[c+2]-O[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const p of[a,b,c]){N[p]+=x;N[p+1]+=y;N[p+2]+=z}
  for(const[p,r]of[[a,b],[b,c],[c,a]]){for(let k=0;k<3;k++){av[p+k]+=O[r+k];av[r+k]+=O[p+k]}ct[p/3]++;ct[r/3]++}}
 for(let i=0;i<n;i++){const j=i*3,l=Math.hypot(N[j],N[j+1],N[j+2])||1;N[j]/=l;N[j+1]/=l;N[j+2]/=l;const x=av[j]/ct[i]-O[j],y=av[j+1]/ct[i]-O[j+1],z=av[j+2]/ct[i]-O[j+2];el[i]=(x*N[j]+y*N[j+1]+z*N[j+2])}
 // Folder og fordybninger bliver lidt mørkere: krumningen glattes et par gange over naboerne
 for(let r=0;r<4;r++){const t=new Float32Array(n);for(let i=0;i<T.length;i+=3){const a=T[i],b=T[i+1],c=T[i+2];t[a]+=el[b]+el[c];t[b]+=el[a]+el[c];t[c]+=el[a]+el[b]}for(let i=0;i<n;i++)el[i]=(el[i]+t[i]/(ct[i]||1))/2}
 const ks=grov?260:900;for(let i=0;i<n;i++)S[i]=cl(el[i]*ks,-1,1);const P=new Float32Array(n*3);for(let i=0;i<n*3;i++)P[i]=O[i]*L;
 // Målebånd om taljen: et tyndt rør lige uden på huden, i taljens højde
 let W=line(m.cuts.w,B),cx=W.reduce((s,p)=>s+p[0],0)/W.length,cz=(Math.min(...W.map(p=>p[2]))+Math.max(...W.map(p=>p[2])))/2,yw=W.reduce((s,p)=>s+p[1],0)/W.length;
 const hs=W.map(p=>[p[0]-cx,p[2]-cz]),A=96,K=6,rp=[],rn=[],rs=[],rt=[];
 for(let i=0;i<=A;i++){const a=i/A*PI2,c=Math.sin(a),e=Math.cos(a);let r=0;for(let j=0;j<hs.length;j++){const p=hs[j],o=hs[(j+1)%hs.length],dx=o[0]-p[0],dz=o[1]-p[1],D=c*dz-e*dx;if(Math.abs(D)<1e-9)continue;const t=(p[0]*dz-p[1]*dx)/D,u=(p[0]*e-p[1]*c)/D;if(t>0&&u>=-.01&&u<=1.01)r=Math.max(r,t)}r=(r||.09)+.005;
  for(let j=0;j<=K;j++){const b=j/K*PI2,q=.0032;rp.push((cx+c*(r+q*Math.cos(b)))*L,(yw+q*Math.sin(b))*L,(cz+e*(r+q*Math.cos(b)))*L);rn.push(c,0,e);rs.push(i/A);if(i<A&&j<K){const k=i*(K+1)+j;rt.push(k,k+1,k+K+1,k+1,k+K+2,k+K+1)}}}
 return{P,N,S,T,ring:{P:new Float32Array(rp),N:new Float32Array(rn),S:new Float32Array(rs),T:new Uint32Array(rt)}}}
// Rund platform med lysende kant
function podium(){const mk=()=>({P:[],N:[],S:[],T:[]}),d=mk(),g=mk(),n=72,r=.285,h=.045;for(let i=0;i<=n;i++){const a=i/n*PI2,c=Math.sin(a),e=Math.cos(a);d.P.push(0,0,0,c*r,0,e*r,c*r,0,e*r,c*r*.97,-h,e*r*.97);d.N.push(0,1,0,0,1,0,c,0,e,c,0,e);d.S.push(0,0,0,0);g.P.push(c*(r-.004),.0015,e*(r-.004),c*(r+.002),.0015,e*(r+.002),c*(r+.002),-.004,e*(r+.002));g.N.push(0,1,0,0,1,0,0,1,0);g.S.push(0,0,0);if(i<n){const k=i*4,q=i*3;d.T.push(k,k+1,k+5,k+2,k+3,k+6,k+3,k+7,k+6);g.T.push(q,q+1,q+3,q+1,q+4,q+3,q+1,q+2,q+4,q+2,q+5,q+4)}}
 const f=o=>({P:new Float32Array(o.P),N:new Float32Array(o.N),S:new Float32Array(o.S),T:new Uint32Array(o.T)});return[f(d),f(g)]}

const VS=`attribute vec3 p,n;attribute float s;uniform float a,asp,zm,cy;varying vec3 N,V,O;varying float S;void main(){float c=cos(a),s0=sin(a);mat3 R=mat3(c,0.,-s0,0.,1.,0.,s0,0.,c);vec3 q=R*p;N=R*n;O=p;S=s;q.y-=cy;float t=.13;q=vec3(q.x,q.y*cos(t)-q.z*sin(t),q.y*sin(t)+q.z*cos(t));V=q;float d=4.2-q.z,f=min(6.5,12.4*asp)*zm;gl_Position=vec4(q.x*f/asp,q.y*f,(d-3.)*1.2-.6,d);}`;
// md: 0 krop, 1 platform, 2 lysende grøn, 3 grøn bag kroppen (stiplet), 4 skygge under fødderne
const FS=`precision highp float;varying vec3 N,V,O;varying float S;uniform vec3 col;uniform float md,H,skin;void main(){vec3 g=vec3(.56,.89,.42);if(md>3.5){float r=length(O.xz/vec2(.2,.15));gl_FragColor=vec4(0.,0.,0.,.75*smoothstep(1.,.1,r));return;}if(md>2.5){if(fract(S*36.)>.5)discard;gl_FragColor=vec4(g,.55);return;}if(md>1.5){gl_FragColor=vec4(g,1.);return;}
vec3 n=normalize(N),v=normalize(vec3(0.,.1,4.2)-V),l=normalize(vec3(-.5,.75,.6));float k=max(dot(n,l),0.),f=max(dot(n,normalize(vec3(.9,.1,.25))),0.),u=.5+.5*n.y,r=pow(1.-max(dot(n,v),0.),3.);
if(md>.5){gl_FragColor=vec4(vec3(.055,.06,.062)*(.6+.9*k)+vec3(.05)*f+vec3(.05,.1,.05)*r,1.);return;}
// Hud: blødt lys, der trænger lidt ind i overfladen, fin struktur, og mørkere folder
vec3 p=O*62.;float gr=fract(sin(dot(floor(p*9.),vec3(12.99,78.23,37.72)))*43758.5)-.5;float sk=skin;
float d=dot(n,l),w1=max((d+.28)/1.28,0.),w2=max((d+.08)/1.08,0.);vec3 dif=mix(vec3(w2),vec3(w1,w1*.62+w2*.38,w1*.35+w2*.65),sk);
float ao=1.-.55*max(S,0.)+.1*max(-S,0.);float fl=smoothstep(-.06,.2,O.y/H);
vec3 key=vec3(1.,.965,.92)*1.12,fil=vec3(.42,.5,.62)*.42,am=mix(vec3(.13,.115,.11),vec3(.27,.29,.32),u)*.95;
vec3 c=col*(dif*key+fil*max((dot(n,normalize(vec3(.95,.1,.35)))+.2)/1.2,0.)+am)*ao*mix(.72,1.,fl);
c+=col*vec3(.9,.28,.16)*sk*.1*smoothstep(-.35,.05,d)*(1.-smoothstep(.05,.45,d));
float sp1=pow(max(dot(n,normalize(l+v)),0.),mix(26.,16.,sk));c+=vec3(1.,.97,.93)*sp1*.085*ao*(1.+gr*.5*sk);
c+=vec3(.5,.62,.8)*r*.34*ao*(.35+.65*max(n.x,0.)+.25*max(-n.z,0.));c*=1.+gr*.018*sk;c=c/(1.+c*.22)*1.16;gl_FragColor=vec4(pow(max(c,0.),vec3(.4545)),1.);}`;
let gl,cv,pr,U,items=[],ang=0,zm=1,cy=.475,sp=0,col='blaa',ring=true,cache={},ro;
function init(){
 if(cv)return !!gl;cv=document.createElement('canvas');cv.id='figs3d';cv.tabIndex=0;cv.setAttribute('role','img');
 gl=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:false});if(!gl||!gl.getExtension('OES_element_index_uint')){gl=null;return false}
 setup();
 let x=null,y=0;cv.addEventListener('pointerdown',e=>{sp=0;x=e.clientX;y=e.clientY;cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(x===null)return;ang+=(e.clientX-x)*.011;x=e.clientX;if(zm>1){cy=cl(cy+(e.clientY-y)/cv.clientHeight*1.1/zm,.08,.96);y=e.clientY}later()});for(const t of['pointerup','pointercancel'])cv.addEventListener(t,()=>x=null);
 cv.addEventListener('keydown',e=>{const d={ArrowLeft:-.2,ArrowRight:.2}[e.key];if(d){e.preventDefault();sp=0;ang+=d;later()}});
 cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>{cache={};setup();items=items.map(i=>({...i,b:buf(i.M)}));draw()});
 ro=new ResizeObserver(()=>draw());ro.observe(cv);return true}
function setup(){pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(pr,o)}gl.bindAttribLocation(pr,0,'p');gl.bindAttribLocation(pr,1,'n');gl.bindAttribLocation(pr,2,'s');gl.linkProgram(pr);gl.useProgram(pr);U=n=>gl.getUniformLocation(pr,n);
 cache.floor=up({P:new Float32Array([-.4,.004,-.4,.4,.004,-.4,.4,.004,.4,-.4,.004,.4]),N:new Float32Array(12),S:new Float32Array(4),T:new Uint32Array([0,1,2,0,2,3])});[cache.pod,cache.rim]=podium().map(up)}
function up(m){const mk=(t,d)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};return{p:mk(gl.ARRAY_BUFFER,m.P),n:mk(gl.ARRAY_BUFFER,m.N),s:mk(gl.ARRAY_BUFFER,m.S),r:m.ring&&up(m.ring),t:mk(gl.ELEMENT_ARRAY_BUFFER,m.T),c:m.T.length}}
const FIX=['floor','pod','rim'],kill=b=>{for(const k of'pnst')gl.deleteBuffer(b[k]);if(b.r)kill(b.r)};
// grov: hurtigt net, mens man trækker i en skyder
function buf(M,grov){const k=[M.m,M.H,M.age,M.B.toFixed(2),M.waist.toFixed(1),M.arm.toFixed(1),M.thigh.toFixed(1),M.sh].join();if(cache[k])return cache[k];if(grov)return up(mesh(M,1));const o=Object.keys(cache).filter(x=>!FIX.includes(x)&&!items.some(i=>i.b==cache[x]));if(o.length>5){kill(cache[o[0]]);delete cache[o[0]]}return cache[k]=up(mesh(M))}
let q=0;const later=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;draw()})};
function part(b){gl.bindBuffer(gl.ARRAY_BUFFER,b.p);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,b.n);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,b.s);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,1,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.t);gl.drawElements(gl.TRIANGLES,b.c,gl.UNSIGNED_INT,0)}
function draw(){if(!gl||!cv.isConnected||!items.length)return;const r=Math.min(2,devicePixelRatio||1),w=Math.round(cv.clientWidth*r),h=Math.round(cv.clientHeight*r);if(!w||!h)return;if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const n=items.length,W=w/n;gl.uniform1f(U('a'),ang);gl.uniform1f(U('zm'),zm);gl.uniform1f(U('cy'),cy);gl.uniform1f(U('asp'),W/h);gl.uniform1f(U('skin'),0);gl.uniform3fv(U('col'),{graa:[.27,.265,.26],hvid:[.74,.73,.72],sort:[.028,.028,.031]}[col]||[.2,.38,.78]);const md=x=>gl.uniform1f(U('md'),x);
 items.forEach((it,i)=>{gl.viewport(Math.round(i*W),0,Math.round(W),h);gl.uniform1f(U('H'),it.M.H/170);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.BLEND);md(1);part(cache.pod);md(2);part(cache.rim);
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);md(4);part(cache.floor);gl.depthMask(true);
  gl.disable(gl.BLEND);md(0);part(it.b);if(ring&&it.b.r){gl.enable(gl.BLEND);gl.depthFunc(gl.GREATER);gl.depthMask(false);md(3);part(it.b.r);gl.depthMask(true);gl.depthFunc(gl.LEQUAL);gl.disable(gl.BLEND);md(2);part(it.b.r)}})}
function show(host,list,color,label,grov){if(!init()){host.textContent='Din browser kan ikke vise 3D-figurer.';return}col=color;if(cv.parentNode!=host)host.prepend(cv);cv.setAttribute('aria-label',label);const old=items;items=list.map(M=>({M,b:buf(M,grov)}));for(const o of old)if(!Object.values(cache).includes(o.b)&&!items.some(i=>i.b==o.b))kill(o.b);draw()}
root.Body={measures,mesh,show,turn:a=>{sp=0;ang=a;draw()},angle:()=>ang,canvas:()=>{draw();return cv},
 // En hel omgang på 9 sekunder. Stopper, når man selv tager fat.
 spin:()=>{if(sp){sp=0;return}const id=sp=performance.now(),a=ang;const f=t=>{if(sp!=id||!cv.isConnected)return;const k=Math.min(1,Math.max(0,t-id)/9000);ang=a+k*PI2;draw();if(k<1)requestAnimationFrame(f);else sp=0};requestAnimationFrame(f)},
 zoom:d=>{zm=cl(zm*(d>0?1.4:1/1.4),1,3.9);if(zm<1.05){zm=1;cy=.475}else if(d>0&&cy==.475)cy=.62;if(cv)cv.style.touchAction=zm>1?'none':'pan-y';draw();return zm}};
if(typeof module!='undefined')module.exports=root.Body;
})(typeof window!='undefined'?window:globalThis);
