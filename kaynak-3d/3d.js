/* Bilkar 3D: açılış logosu + dönen altın yıl madalyası. Derleme: npm run build -> assets/js/bilkar-3d.js */
import {Scene,PerspectiveCamera,WebGLRenderer,Group,Mesh,ExtrudeGeometry,CircleGeometry,CylinderGeometry,LatheGeometry,BoxGeometry,PlaneGeometry,Vector2,Vector3,
  MeshStandardMaterial,MeshBasicMaterial,PMREMGenerator,CanvasTexture,SRGBColorSpace,ACESFilmicToneMapping,DirectionalLight,AmbientLight,NoToneMapping,Color,BackSide} from 'three';
import {SVGLoader} from 'three/examples/jsm/loaders/SVGLoader.js';

const LOGO='<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd"><path d="M28 26H205Q252 26 252 75Q252 114 230 127Q252 140 252 180Q252 228 205 228H28ZM72 72V182H194Q208 182 208 166T194 150H98V106H194Q208 106 208 89T194 72Z"/><path d="M280 26H323V57H280ZM280 62H323V228H280Z"/><path d="M353 26H397V184H488Q516 184 523 153H570Q560 228 494 228H353Z"/><path d="M588 26H632V106H692L757 26H806L747 107Q812 122 812 228H768Q768 151 724 151H632V228H588Z"/><path d="M838 228V112Q838 26 922 26H1064V228H1021V152H881V228ZM884 107H1021V72H930Q890 72 884 107Z"/><path d="M1103 228V26H1336V75Q1336 141 1278 150L1336 228H1283L1223 150H1166V106H1274Q1292 106 1292 72H1146V228Z"/></svg>';
const LW=1308,LH=202,LCX=682,LCY=127;
const kis=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),out=x=>1-Math.pow(1-kis(x),4),io=x=>{x=kis(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};

function webgl(){try{const c=document.createElement('canvas');return !!c.getContext('webgl2')}catch(e){return false}}
function cizici(canvas){const r=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.toneMapping=ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.setClearColor(0,0);return r}
/* Stüdyo: karanlık oda + uzun ışık panelleri; metalin üstünde kayan parlamayı bu verir */
function studyo(r,sicak){
  const s=new Scene();s.add(new Mesh(new BoxGeometry(20,20,20),new MeshBasicMaterial({color:sicak?0x2a2118:0x15171b,side:BackSide})));
  const p=(w,h,x,y,z,g,c=0xffffff)=>{const m=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({color:new Color(c).multiplyScalar(g),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
  p(12,2.2,0,8.5,3,9);p(2,11,-8.5,1,4,7);p(1.4,11,8.5,1,3,8,sicak?0xffe2b0:0xffffff);p(9,1,0,-2,9,2.2);p(3,3,4,5,-8,6);p(14,1.6,0,-8.5,2,1.4,sicak?0xffb868:0xff8a8a);
  const g=new PMREMGenerator(r),t=g.fromScene(s,.035).texture;g.dispose();return t}

/* ---------- AÇILIŞ ---------- */
function harfler(){
  const d=new SVGLoader().parse(LOGO),m=[new MeshBasicMaterial({color:0xd7262e}),new MeshStandardMaterial({color:0x9e161d,metalness:0,roughness:.7})];
  const l=d.paths.map(p=>{
    const g=new ExtrudeGeometry(p.toShapes(),{depth:20,bevelEnabled:false,curveSegments:20});
    g.computeBoundingBox();const cx=(g.boundingBox.min.x+g.boundingBox.max.x)/2;g.translate(-cx,-LCY,-20);g.scale(.01,-.01,.01);
    /* y ters çevrildiği için üçgen yönünü düzelt */
    if(g.index){const a=g.index.array;for(let i=0;i<a.length;i+=3){const t=a[i];a[i]=a[i+1];a[i+1]=t}}
    else for(const k in g.attributes){const a=g.attributes[k],n=a.itemSize,A=a.array;for(let i=0;i<A.length;i+=n*3)for(let j=0;j<n;j++){const t=A[i+j];A[i+j]=A[i+n+j];A[i+n+j]=t}}
    g.computeVertexNormals();const h=new Mesh(g,m);h.userData.x=(cx-LCX)*.01;h.position.x=h.userData.x;return h});
  return{l,m}}

function acilis(o){
  const kap=o.kap,canvas=kap.querySelector('canvas');let bitti=false,raf=0,r;
  const son=()=>{if(bitti)return;bitti=true;cancelAnimationFrame(raf);kap.remove();document.documentElement.classList.remove('acilista');if(r){r.dispose();r.forceContextLoss()}o.bitince&&o.bitince()};
  if(!webgl()){son();return}
  r=cizici(canvas);r.toneMapping=NoToneMapping;const s=new Scene();
  const kam=new PerspectiveCamera(30,1,.1,200),grup=new Group(),{l}=harfler();l.forEach(h=>grup.add(h));s.add(grup);
  s.add(new AmbientLight(0xffffff,1.9));const gun=new DirectionalLight(0xffffff,1.35);gun.position.set(1,2,8);s.add(gun);
  let W,H,uz;const boy=()=>{W=innerWidth;H=innerHeight;r.setSize(W,H,false);kam.aspect=W/H;const pay=W<700?1.45:2.3;uz=(LW*.01*pay)/(2*Math.tan(Math.PI/12)*kam.aspect);uz=Math.max(uz,9);kam.updateProjectionMatrix()};boy();addEventListener('resize',boy);
  let atla=0,t0=0,on=0,t=0;const gec=()=>{if(!atla&&t<1.95){atla=1}};kap.addEventListener('pointerdown',gec);addEventListener('keydown',gec,{once:true});addEventListener('wheel',gec,{once:true,passive:true});
  const ara=new Vector3();
  const kare=z=>{
    if(bitti)return;raf=requestAnimationFrame(kare);if(!on)on=z;const dt=Math.min(.05,(z-on)/1000);on=z;t+=dt;if(atla==1){t=Math.max(t,1.95);atla=2}
    const c=io((t-1.95)/.8);
    /* sade: logo tek parça, hafif yandan öne döner */
    const e=out(t/1.6);grup.rotation.y=(1-e)*-.75;grup.rotation.x=(1-e)*.12;
    kam.position.set(0,0,uz*(1+(1-e)*.12));kam.lookAt(0,0,0);kam.updateMatrixWorld();if(c<=0)canvas.style.opacity=kis(t/.45);
    if(c>0){ /* logo üst bardaki yerine uçar */
      const b=o.hedef&&o.hedef(),k=b&&b.width?b:null;
      if(k){const yk=2*Math.tan(Math.PI/12)*uz,px=yk/H,olc=k.width*px/(LW*.01);
        ara.set((k.left+k.width/2-W/2)*px,-(k.top+k.height/2-H/2)*px,0);
        grup.position.set(ara.x*c,ara.y*c,0);grup.scale.setScalar(1+(olc-1)*c)}
      else grup.scale.setScalar(1+c*.5);
      kap.style.setProperty('--perde',1-kis((c-.15)/.7));canvas.style.opacity=1-kis((c-.86)/.14)}
    kap.style.setProperty('--yazi',kis((t-.8)/.5)*(1-kis(c*4)));
    r.render(s,kam);if(!t0){t0=1;kap.classList.add('basladi')}
    if(c>=1)son()};
  raf=requestAnimationFrame(kare);
  setTimeout(son,9000)}

/* ---------- MADALYA ---------- */
const N=1024;
function yuz(cizim){
  const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#000';x.fillRect(0,0,N,N);x.translate(N/2,N/2);x.fillStyle=x.strokeStyle='#fff';x.textAlign='center';x.textBaseline='middle';cizim(x);
  const d=x.getImageData(0,0,N,N).data;let h=new Float32Array(N*N);for(let i=0;i<h.length;i++)h[i]=d[i*4]/255;
  const keskin=h.slice();
  const bul=(a,R)=>{const b=new Float32Array(a.length);for(let g=0;g<2;g++){const A=g?b:a,B=g?a:b,st=g?N:1,ln=g?1:N;for(let i=0;i<N;i++){let t=0;const o=i*ln;for(let j=-R;j<=R;j++)t+=A[o+kis(j,0,N-1)*st];for(let j=0;j<N;j++){B[o+j*st]=t/(2*R+1);t+=A[o+Math.min(N-1,j+R+1)*st]-A[o+Math.max(0,j-R)*st]}}}return a};
  bul(h,3);bul(h,3);const golge=bul(keskin.slice(),9);
  const yap=()=>{const k=document.createElement('canvas');k.width=k.height=N;return k};
  const nc=yap(),cc=yap(),rc=yap(),nx=nc.getContext('2d'),cx=cc.getContext('2d'),rx=rc.getContext('2d'),ni=nx.createImageData(N,N),ci=cx.createImageData(N,N),ri=rx.createImageData(N,N);
  for(let y=0;y<N;y++)for(let q=0;q<N;q++){const i=y*N+q,L=h[y*N+Math.max(0,q-1)],R=h[y*N+Math.min(N-1,q+1)],U=h[Math.max(0,y-1)*N+q],D=h[Math.min(N-1,y+1)*N+q];
    const a=(L-R)*5,b=(D-U)*5,z=1/Math.hypot(a,b,1),j=i*4,yk=keskin[i],oy=1-.68*kis(golge[i]*2.4)*(1-yk);
    ni.data[j]=127.5+127.5*a*z;ni.data[j+1]=127.5+127.5*b*z;ni.data[j+2]=127.5+127.5*z;ni.data[j+3]=255;
    const v=yk?1:.8*oy;ci.data[j]=255*v;ci.data[j+1]=(yk?224:186)*v;ci.data[j+2]=(yk?140:92)*v;ci.data[j+3]=255;
    const p=yk?92:128;ri.data[j]=0;ri.data[j+1]=p+(Math.random()*10|0);ri.data[j+2]=255;ri.data[j+3]=255}
  nx.putImageData(ni,0,0);cx.putImageData(ci,0,0);rx.putImageData(ri,0,0);return{nc,cc,rc}}
function yay(x,s,R,ort,aci,ust){ /* yazıyı daire üstüne dizer */
  const g=[...s],w=g.map(k=>x.measureText(k).width+aci),T=w.reduce((a,b)=>a+b,0);let p=-T/2;
  g.forEach((k,i)=>{const a=(p+w[i]/2)/R;p+=w[i];x.save();if(ust){x.rotate(a+ort);x.translate(0,-R)}else{x.rotate(-a+ort);x.translate(0,R)}x.fillText(k,0,0);x.restore()})}
function halka(x,R,k){x.lineWidth=k;x.beginPath();x.arc(0,0,R,0,7);x.stroke()}
function onYuz(yil,simdi){return x=>{ /* üst barda küçük durduğu için iri yazı, az ayrıntı */
  halka(x,490,12);halka(x,318,10);
  x.font='800 112px Manrope';yay(x,'HİZMET VE GÜVEN',402,0,2,true);yay(x,'1971 – '+simdi,404,0,3,false);
  x.font='800 300px Manrope';x.letterSpacing='-14px';x.fillText(yil+'.',14,-38);x.letterSpacing='4px';x.font='800 136px Manrope';x.fillText('YIL',2,152);x.letterSpacing='0px'}}
function arkaYuz(){return x=>{
  halka(x,490,12);halka(x,318,10);x.font='800 112px Manrope';yay(x,"1971'DEN BERİ",402,0,6,true);yay(x,'ANKARA',404,0,8,false);
  x.save();const o=556/LW;x.scale(o,o);x.translate(-LCX,-LCY);(LOGO.match(/ d="[^"]+"/g)).forEach(p=>x.fill(new Path2D(p.slice(4,-1)),'evenodd'));x.restore();
  x.fillRect(-230,-96,460,10);x.fillRect(-230,86,460,10)}}

async function madalya(kutu,ay){
  const yil=ay.yil,simdi=ay.simdi;
  try{await Promise.all(['800 62px Manrope'].map(f=>document.fonts.load(f,'0123456789HİZMETVÜYLK')))}catch(e){}
  const on=yuz(onYuz(yil,simdi)),canvas=document.createElement('canvas');
  if(!webgl()){on.cc.className='duz';kutu.appendChild(on.cc);kutu.classList.add('hazir');return}
  kutu.appendChild(canvas);const ar=yuz(arkaYuz()),r=cizici(canvas);r.toneMappingExposure=1.12;const s=new Scene();s.environment=studyo(r,true);
  const doku=(k,renk)=>{const t=new CanvasTexture(k);if(renk)t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t};
  const mat=y=>new MeshStandardMaterial({map:doku(y.cc,1),normalMap:doku(y.nc),roughnessMap:doku(y.rc),metalnessMap:doku(y.rc),metalness:1,roughness:1,normalScale:new Vector2(1.25,1.25)});
  const altin=new MeshStandardMaterial({color:0xf0bd57,metalness:1,roughness:.2}),g=new Group(),K=.13;
  const f=new Mesh(new CircleGeometry(1.62,96),mat(on));f.position.z=K;g.add(f);const b=new Mesh(new CircleGeometry(1.62,96),mat(ar));b.position.z=-K;b.rotation.y=Math.PI;g.add(b);
  /* kabartma çerçeve */
  const pr=[[1.6,.125],[1.63,.2],[1.7,.235],[1.78,.225],[1.835,.175],[1.8,.17],[1.8,-.17],[1.835,-.175],[1.78,-.225],[1.7,-.235],[1.63,-.2],[1.6,-.125]].map(p=>new Vector2(p[0],p[1]));
  const c=new Mesh(new LatheGeometry(pr,128),altin);altin.side=2;c.rotation.x=Math.PI/2;g.add(c);
  /* tırtıklı kenar */
  const tg=new CylinderGeometry(1.82,1.82,.36,260,1,true),P=tg.attributes.position;for(let i=0;i<P.count;i++){const a=Math.atan2(P.getZ(i),P.getX(i)),q=1.82+(i%2?.02:0);P.setX(i,Math.cos(a)*q);P.setZ(i,Math.sin(a)*q)}tg.computeVertexNormals();
  const tm=new MeshStandardMaterial({color:0xd49a35,metalness:1,roughness:.3,flatShading:true}),te=new Mesh(tg,tm);te.rotation.x=Math.PI/2;g.add(te);
  s.add(g);const l=new DirectionalLight(0xfff1d6,3.4);l.position.set(2,4,6);s.add(l);
  const kam=new PerspectiveCamera(24,1,.1,50);kam.position.set(0,.55,9.6);kam.lookAt(0,0,0);
  const boy=()=>{const w=kutu.clientWidth;w&&r.setSize(w,w,false)};boy();new ResizeObserver(()=>{boy();ciz()}).observe(kutu);
  let aci=-.35,hiz=.42,itis=0,gor=true,son=0,raf=0;const ciz=()=>{g.rotation.set(.06,aci,-.05);r.render(s,kam)};
  const sakin=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* yazılı yüzde biraz oyalanır, kenarda hızlanır */
  const kare=z=>{raf=0;if(!gor||document.hidden)return;raf=requestAnimationFrame(kare);if(z-son<30)return;const dt=Math.min(.06,(z-son)/1000);son=z;const yan=Math.abs(Math.sin(aci));aci+=(hiz*(.55+yan*1.5)+itis)*dt;itis*=Math.pow(.12,dt);ciz()};
  const bas=()=>{if(!sakin&&!raf&&gor&&!document.hidden)raf=requestAnimationFrame(kare)};
  ciz();kutu.classList.add('hazir');bas();
  new IntersectionObserver(e=>{gor=e[0].isIntersecting;bas()}).observe(kutu);document.addEventListener('visibilitychange',bas);
  kutu.addEventListener('pointerenter',()=>{itis=3});kutu.addEventListener('click',()=>{itis=7});
  kutu.__ayar=a=>{aci=a;gor=false;ciz()}}

window.Bilkar3D={acilis,madalya};
