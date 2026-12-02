import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const TR=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const D='#DIV/0!',V='#VALUE!',R='#REF!',N='#NAME?',A='#N/A',U='#NUM!',C='#CIRC!';
const Er=e=>({e});
const isE=v=>v&&v.e!==undefined;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function toN(v){if(typeof v=='number')return v;if(v==null)return 0;if(isE(v))return v;if(typeof v=='boolean')return +v;let m=/^\s*(-?\d+\.?\d*)\s*(%?)\s*$/.exec(v);return m?+m[1]/(m[2]?100:1):Er(V)}
const nt=n=>n==0?'0':''+Number(n.toPrecision(15));
const toB=v=>typeof v=='boolean'?v:isE(v)?v:v==null?false:typeof v=='number'?!!v:v=='TRUE'?true:v=='FALSE'?false:Er(V);
const toS=v=>typeof v=='string'?v:v==null?'':isE(v)?v:v===true?'TRUE':v===false?'FALSE':nt(v);
const RK={number:0,string:1,boolean:2};
const order=(a,b)=>{if(a==null)a=0;if(b==null)b=0;let x=RK[typeof a],y=RK[typeof b];if(x!=y)return x-y;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const D0=Date.UTC(1899,11,30);
const ts=(y,m,d)=>Math.round((Date.UTC(y,m-1,d)-D0)/864e5);
const fd=n=>new Date(D0+n*864e5).toISOString().slice(0,10).split('-').map(Number);
function parse(src){
 let ts=[],m,i=0;
 TR.lastIndex=0;
 while(TR.lastIndex<src.length){m=TR.exec(src);if(!m)throw 0;if(!m[0].trim())break;ts.push(m)}
 const is=v=>ts[i]&&ts[i][5]==v;
 const bn=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a};
 const pr=()=>{let t=ts[i++];if(!t)throw 0;
  if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1)];
  if(t[3]){let p=t[3].replaceAll('$','').split(':'),x=cc(p[0]);if(p.length<2)return['f',x[0],x[1]];let y=cc(p[1]);return['g',x[0],x[1],y[0],y[1]]}
  if(t[4]){let w=t[4].toUpperCase();if(is('(')){i++;let g=[];while(!is(')')){g.push(cm());if(!is(','))break;i++}if(!is(')'))throw 0;i++;return['c',w,g]}return['l',w=='TRUE'?true:w=='FALSE'?false:Er(N)]}
  if(t[5]=='('){let e=cm();if(!is(')'))throw 0;i++;return e}throw 0};
 const un=()=>{let a;if(is('-')){i++;a=['u',un()]}else a=pr();while(is('%')){i++;a=['p',a]}return a};
 const cm=bn(bn(bn(bn(bn(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
 let e=cm();
 if(ts[i])throw 0;
 return e;
}
function book(text){
 let at=[];
 for(let ln of text.split('\n')){
  if(!ln)continue;
  let b=ln.indexOf('\t'),ref=ln.slice(0,b),s=ln.slice(b+1),x={ref,c:ref.charCodeAt(0)-64,r:+ref.slice(1)};
  if(s[0]=='='){try{x.a=parse(s.slice(1))}catch{x.a=['l',Er(N)]}}
  else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s&&!isNaN(s)?+s:s;
  at[x.r*32+x.c]=x;
 }
 const val=(c,r)=>{let x=at[r*32+c];if(!x)return null;if(x.v!==undefined)return x.v;if(x.busy)return Er(C);x.busy=1;return x.v=ev(x.a)??0,x.busy=0,x.v};
 const rg=n=>n[0]=='g'?n.slice(1):n[0]=='f'?[n[1],n[2],n[1],n[2]]:null;
 const all=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o};
 const wn=v=>(v=toN(v),isE(v)?v:Math.trunc(v));
 const numbers=a=>{let o=[],v;for(let n of a){let q=rg(n);if(q){for(v of all(q)){if(isE(v))return v;if(typeof v=='number')o.push(v)}}else if(!isE(v=toN(ev(n))))o.push(v)}return o};
 const lk=(v,l,t)=>{if(v==null)return -1;let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||isE(x))continue;let o=order(x,v);if(o==0&&!t)return k;if(t&&(t>0?o<=0:o>=0))f=k;else if(t)break}return f};
 const side=(a,l)=>{let t=toS(ev(a[0]));if(isE(t))return t;let n=a[1]?wn(ev(a[1])):1;if(isE(n))return n;if(n<0)return Er(V);return l?t.slice(0,n):n==0?'':t.slice(-n)};
 const part=(a,k)=>{let n=toN(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return Er(U);return fd(n)[k]};
 const G=f=>a=>{let x=numbers(a);return isE(x)?x:f(x)};
 const F={
  SUM:G(x=>x.reduce((s,y)=>s+y,0)),
  AVERAGE:G(x=>x.length?x.reduce((s,y)=>s+y,0)/x.length:Er(D)),
  MIN:G(x=>x.length?Math.min(...x):0),
  MAX:G(x=>x.length?Math.max(...x):0),
  COUNT:a=>{let n=0;for(let x of a){let q=rg(x);if(q){for(let v of all(q))if(typeof v=='number')n++}else{let v=ev(x);if(v!=null&&!isE(toN(v)))n++}}return n},
  IF:a=>{let c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
  VLOOKUP:a=>{let v=ev(a[0]);if(isE(v))return v;let q=rg(a[1]),c=wn(ev(a[2]));if(isE(c))return c;let p=a[3]?toB(ev(a[3])):true;if(isE(p))return p;if(c>q[2]-q[0]+1)return Er(R);let k=lk(v,all([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?Er(A):val(q[0]+c-1,q[1]+k)},
  INDEX:a=>{let q=rg(a[0]),r=wn(ev(a[1]));if(isE(r))return r;let c=1;if(a[2]){c=wn(ev(a[2]));if(isE(c))return c}if(r<1||c<1)return Er(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return Er(R);return val(q[0]+c-1,q[1]+r-1)},
  MATCH:a=>{let v=ev(a[0]);if(isE(v))return v;let q=rg(a[1]),t=1;if(a[2]){t=wn(ev(a[2]));if(isE(t))return t;t=Math.sign(t)}let k=lk(v,all(q),t);return k<0?Er(A):k+1},
  CONCAT:a=>{let s='';for(let n of a){let q=rg(n),vs=q?all(q):[ev(n)];for(let v of vs){let t=toS(v);if(isE(t))return t;s+=t}}return s},
  LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
  LEN:a=>{let t=toS(ev(a[0]));return isE(t)?t:t.length},
  DATE:a=>{let p=a.map(n=>wn(ev(n)));if(p.some(isE))return p.find(isE);if(p[0]<1900||p[0]>9999)return Er(U);let t=p[0]*12+p[1]-1,y=Math.floor(t/12),s=ts(y,t-y*12+1,1)+p[2]-1;return s<61||s>2958465?Er(U):s},
  YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)
 };
 function binary(o,a,b){
  if(o=='&'){let s=toS(a);if(isE(s))return s;let t=toS(b);return isE(t)?t:s+t}
  if(!'+-*/^&'.includes(o)){if(isE(a))return a;if(isE(b))return b;let c=order(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
  let x=toN(a);if(isE(x))return x;let y=toN(b);if(isE(y))return y;
  if(o=='+')return x+y;if(o=='-')return x-y;if(o=='*')return x*y;
  if(o=='/')return y==0?Er(D):x/y;
  if(x==0&&y==0)return Er(U);if(x==0&&y<0)return Er(D);
  let p=Math.pow(x,y);return p!=p?Er(U):p;
 }
 function ev(n){
  let k=n[0];
  if(k=='l')return n[1];
  if(k=='f')return val(n[1],n[2]);
  if(k=='g')return Er(V);
  if(k=='u'||k=='p'){let v=toN(ev(n[1]));return isE(v)?v:k=='u'?(v==0?0:-v):v/100}
  if(k=='b')return binary(n[1],ev(n[2]),ev(n[3]));
  return F[n[1]]?F[n[1]](n[2]):Er(N);
 }
 const fmt=v=>typeof v=='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':isE(v)?v.e:''+v;
 return at.filter(x=>x&&x.a).map(x=>x.ref+'\t'+fmt(val(x.c,x.r))+'\n').join('');
}
for(let id of fs.readdirSync(I).sort())fs.writeFileSync((fs.mkdirSync(O+'/'+id),O+'/'+id+'/values.txt'),book(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
