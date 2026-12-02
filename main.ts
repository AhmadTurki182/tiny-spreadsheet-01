import*as f from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const K=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const P='<>=&+-*/^',Q='111233445';
let RF;
function parse(src){
RF=[];
const ts=[...src.matchAll(K)];let i=0;
function ex(b){
let t=ts[i++],a;
if(t[1])a=['l',+t[1]];
else if(t[2])a=['l',t[2].slice(1,-1).replaceAll('""','"')];
else if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),r=[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];RF.push(r);a=['g',r,p==q]}
else if(t[4]){
const w=t[4].toUpperCase();
if(ts[i]?.[5]=='('){i++;const g=[];while(ts[i]?.[5]!=')'){g.push(ex());if(ts[i]?.[5]==',')i++}i++;a=['f',w,g]}
else a=w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w];
}
else if(t[5]=='('){a=ex();i++}
else a=['n',t[5],ex(6)];
while(ts[i]){
const o=ts[i][5];
if(o=='%'){i++;a=['p',a];continue}
const p=+Q[P.indexOf(o[0])];if(!(p>0)||p<=b)break;
i++;a=['b',o,a,ex(p)];
}
return a;
}
return ex();
}
function wb(text){
const C={};
for(const[,rf,s]of text.matchAll(/([A-Z]\d+)\t(.*)/g)){
const c=rf.charCodeAt(0)-64,r=+rf.slice(1),x={c,r,f:rf};
if(s[0]=='='){x.a=parse(s.slice(1));x.rf=RF}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C[r*32+c]=x;
}
const X=c=>({e:c}),E=v=>v?.e!==undefined,fin=x=>isFinite(x)?x:X(5);
let m;
const N=v=>typeof v=='number'?v:v===null?0:E(v)?v:typeof v=='boolean'?(v?1:0):(m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?+m[1]/(m[2]?100:1):X(1);
const S=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const Bo=v=>typeof v=='boolean'?v:E(v)?v:v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:X(1);
const Rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Or=(a,b)=>{
if(a===null)a=[0,'',false][Rk(b)];
if(b===null)b=[0,'',false][Rk(a)];
const x=Rk(a),y=Rk(b);
if(x!==y)return x<y?-1:1;
if(x==1){a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
a=+a;b=+b;return a<b?-1:a>b?1:0;
};
const Lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||E(x)||E(v)||Rk(x)!=Rk(v))continue;const o=Or(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const W=v=>E(v)?v:Math.trunc(v);
const J=a=>W(N(ev(a)));
const Q=n=>n[0]=='g'?n[1]:null;
const G=(c,r)=>{const x=C[r*32+c];if(!x)return null;if(!x.a)return x.v;if(Ci.has(x))return X(6);if(x.v===undefined&&(x.v=ev(x.a))===null)x.v=0;return x.v};
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o};
const U=a=>{const o=[];for(const n of a){const q=Q(n);if(q){for(const v of A(q)){if(E(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(n));if(E(v))return v;o.push(v)}}return o};
const D=(a,l)=>{const t=S(ev(a[0]));if(E(t))return t;const n=a.length==2?J(a[1]):1;if(E(n))return n;if(n<0)return X(1);return l?t.slice(0,n):n==0?'':t.slice(-n)};
const Pt=(a,k)=>{let n=N(ev(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return X(5);const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const Ag=(a,k)=>{const x=U(a);if(E(x))return x;let s=0;for(const v of x)s+=v;if(k<2)return k?x.length?fin(s/x.length):X(0):fin(s);let m=x.length?x[0]:0;for(const v of x)if(k==2?v<m:v>m)m=v;return m};
const F={
SUM:a=>Ag(a,0),AVERAGE:a=>Ag(a,1),MIN:a=>Ag(a,2),MAX:a=>Ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of A(q))if(typeof v=='number')n++}else{const v=ev(x);n+=v===+v||typeof v=='boolean'||(typeof v=='string'&&!E(N(v)))?1:0}}return n},
IF:a=>{const c=Bo(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{const v=ev(a[0]);if(E(v))return v;if(v===null)return X(4);const q=Q(a[1]);if(!q)return X(1);const c=J(a[2]);if(E(c))return c;const p=a.length==4?Bo(ev(a[3])):true;if(E(p))return p;if(c<1)return X(1);if(c>q[2]-q[0]+1)return X(2);const k=Lk(v,A([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?X(4):G(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=Q(a[0]);if(!q)return X(1);let r=J(a[1]);if(E(r))return r;let c=1;if(a.length==3){c=J(a[2]);if(E(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return X(1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return X(2);return G(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(E(v))return v;if(v===null)return X(4);const q=Q(a[1]);if(!q)return X(1);let t=1;if(a.length==3){t=J(a[2]);if(E(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return X(4);const k=Lk(v,A(q),t);return k<0?X(4):k+1},
CONCAT:a=>{let s='';for(const n of a){const q=Q(n);for(const v of q?A(q):[ev(n)]){const t=S(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>D(a,1),RIGHT:a=>D(a,0),
LEN:a=>{const t=S(ev(a[0]));return E(t)?t:t.length},
DATE:a=>{const p=a.map(J);for(const x of p)if(E(x))return x;const[y,mo,d]=p;if(y<1900||y>9999)return X(5);const s=Date.UTC(y,mo-1,d)/864e5+25569;return s<61||s>2958465?X(5):s},
YEAR:a=>Pt(a,0),MONTH:a=>Pt(a,1),DAY:a=>Pt(a,2),
};
const FC={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
function ev(n){
const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[2]?G(n[1][0],n[1][1]):X(1);
if(k=='m')return X(3);
if(k=='n'){const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return E(x)?x:x==0?0:-x}
if(k=='p'){const x=N(ev(n[1]));return E(x)?x:x/100}
if(k=='f'){const fn=F[n[1]];if(typeof fn!='function')return X(3);const z=FC[n[1]];if(z&&(n[2].length<(z/10|0)||n[2].length>z%10))return X(1);return fn(n[2])}
return Bi(n[1],ev(n[2]),ev(n[3]));
}
function Bi(op,a,b){
if(E(a))return a;if(E(b))return b;
if(op=='&')return S(a)+S(b);
if('=<>'.includes(op[0])){const o=Or(a,b);return[o==0,o!=0,o<0,o>0,o<=0,o>=0][['=','<>','<','>','<=','>='].indexOf(op)]}
const x=N(a),y=N(b);if(E(x))return x;if(E(y))return y;
if(op=='/')return y==0?X(0):fin(x/y);
if(op=='^'){if(x==0&&y==0)return X(5);if(x==0&&y<0)return X(0);const p=x**y;return p!=p?X(5):fin(p)}
return fin({'+':x+y,'-':x-y,'*':x*y}[op]);
}
const Fs=Object.values(C).filter(x=>x.a);
for(const f of Fs){const o=new Set();for(const q of f.rf)for(const h of Fs)if(h.c>=q[0]&&h.c<=q[2]&&h.r>=q[1]&&h.r<=q[3])o.add(h);f.h=new Set(f.d=[...o])}
let ch=1;
while(ch){ch=0;for(const f of Fs)for(const d of f.d)for(const z of d.h)if(!f.h.has(z)){f.h.add(z);ch=1}}
const Ci=new Set(Fs.filter(f=>f.h.has(f)));
const EC=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'];
const fm=v=>E(v)?EC[v.e]:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(v==0?0:v);
return Fs.map(x=>x.f+'\t'+fm(G(x.c,x.r))+'\n').join('');
}
for(const id of f.readdirSync(I)){
f.mkdirSync(O+'/'+id,{recursive:true});
f.writeFileSync(O+'/'+id+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
