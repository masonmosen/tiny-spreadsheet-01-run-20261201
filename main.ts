import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
const er=v=>v?.e,th=v=>{if(v?.e)throw v;return v;};
const VE={e:'#VALUE!'},NE={e:'#NUM!'},DE={e:'#DIV/0!'},FE={e:'#REF!'},AE={e:'#N/A'},UE={e:'#NAME?'},CE={e:'#CIRC!'},Z=-2209161600000,BL={number:0,string:'',boolean:false};
const K=(c,r)=>c*1e3+r;
function tn(v){
if(typeof v!='string')return v===null?0:er(v)?v:+v;
let s=v.trim(),p=s.endsWith('%'),n;
if(p)s=s.slice(0,-1);
if(!s||isNaN(n=+s))return VE;
return p?n/100:n;
}
function tt(v){return v===null?'':typeof v=='string'?v:typeof v=='number'?''+(+v.toPrecision(15)):(v?'TRUE':'FALSE');}
function tb(v){
if(typeof v!='string')return v===null?false:v!==0&&v!==false;
return{true:true,false:false}[v.toLowerCase()]??VE;
}
const R=v=>typeof v=='number'?[0,v]:typeof v=='string'?[1,v.toLowerCase()]:[2,+v];
function cp(a,b){
if(a===null)a=BL[typeof b];
if(b===null)b=BL[typeof a];
let x=R(a),y=R(b);
return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1]?1:0);
}
function tk(s){
let t=[],i=0,m,d,r;
while(i<s.length){
let c=s[i];
r=s.slice(i);
if(m=/^"((?:""|[^"])*)"/.exec(r)){t.push(['s',m[1].replace(/""/g,'"')]);i+=m[0].length;continue;}
if(m=/^\$?[A-Za-z][A-Za-z0-9$]*/.exec(r)){let w=m[0].replace(/\$/g,'');if(/^[A-Za-z]\d+$/.test(w))t.push(['r',w.toUpperCase().charCodeAt(0)-65,+w.slice(1)]);else t.push(['w',m[0]]);i+=m[0].length;continue;}
if(m=/^[\d.]+/.exec(r)){t.push(['n',+m[0]]);i+=m[0].length;continue;}
if('<><=>='.includes(d=r.slice(0,2))){t.push(['o',d]);i+=2;continue;}
if(c>' ')t.push(['o',c]);i++;
}
return t;
}
function ps(t){
let p=0;const pk=()=>t[p],nx=()=>t[p++],op=x=>pk()?.[0]=='o'&&pk()[1]==x;
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function pf(){
let k=nx(),z;
if('ns'.includes(k[0]))z=['v',k[1]];
else if(k[0]=='r'){
if(op(':')){nx();let q=nx();z=q?.[0]=='r'?['g',k[1],k[2],q[1],q[2]]:['n'];}
else z=['r',k[1],k[2]];
}
else if(k[0]=='w'){
let w=k[1].toUpperCase();
if(w=='TRUE'||w=='FALSE')z=['v',w=='TRUE'];
else if(op('(')){
nx();let a=[];
for(;!op(')');nx()){a.push(ex(0));if(!op(','))break;}
nx();z=['c',w,a];
}
else z=['n'];
}
else if(k[0]=='o'&&k[1]=='('){z=ex(0);nx();}
while(op('%')){nx();z=['u','%',z];}
return z;
}
function ex(b){
let k=pk(),l,o;
if(k?.[0]=='o'&&'-+'.includes(k[1])){nx();l=['u',k[1],pf()];}
else l=pf();
while((o=pk())&&o[0]=='o'&&(BP[o[1]]??0)>b){nx();l=['b',o[1],l,ex(BP[o[1]])];}
return l;
}
return ex(0);
}
function wk(n,f){
if(typeof n!='object')return;
if(n[0]=='r'){f(K(n[1],n[2]));return;}
if(n[0]=='g'){
let a=Math.min(n[1],n[3]),b=Math.max(n[1],n[3]),c=Math.min(n[2],n[4]),d=Math.max(n[2],n[4]);
for(let r=c;r<=d;r++)for(let q=a;q<=b;q++)f(K(q,r));
return;
}
for(let x of n)wk(x,f);
}
function lk(v,cs,ty,st=1){
let l=-1;
for(let i=0;i<cs.length;i+=st){
let c=cs[i];
if(c==null||er(c)||typeof c!=typeof v)continue;
let d=cp(c,v);
if(!ty){if(!d)return i;}
else{if(d*ty>0)break;l=i;}
}
return l;
}
function rb(text){
let cs=new Map(),od=[];
for(let ln of text.split('\n'))if(ln){
let[rf,ct]=ln.split('\t'),f=ct[0]=='=',k=K(rf.charCodeAt(0)-65,+rf.slice(1));
cs.set(k,{a:f?ps(tk(ct.slice(1))):null,v:f?undefined:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:ct==+ct&&ct?+ct:ct});
if(f)od.push([rf,k]);
}
let fk=[];for(let[k,c]of cs)if(c.a)fk.push(k);
let ix=new Map(fk.map((k,i)=>[k,i])),su=fk.map(()=>[]);
fk.forEach((k,i)=>wk(cs.get(k).a,r=>{let j=ix.get(r);if(j!==undefined)su[i].push(j);}));
let cc=new Set();
fk.forEach((k,i)=>{let s=new Set([i]),q=[...su[i]];while(q.length){let u=q.pop();if(u==i){cc.add(k);break;}s.has(u)||(s.add(u),q.push(...su[u]));}});
const ve=x=>th(ev(x)),nb=x=>th(tn(ve(x))),ni=x=>Math.trunc(nb(x));
function cv(k){
let c=cs.get(k);
if(!c)return null;
if(!c.a||c.v!==undefined)return c.v;
if(cc.has(k))return CE;
try{return c.v=ev(c.a);}catch(x){return c.v=x?.e?x:VE;}
}
function rc(n){
if(!'rg'.includes(n[0]))throw VE;
let a=n[1],b=n[1],c=n[2],d=n[2],o=[];
if(n[0]=='g'){a=Math.min(a,n[3]);b=Math.max(b,n[3]);c=Math.min(c,n[4]);d=Math.max(d,n[4]);}
for(let r=c;r<=d;r++)for(let q=a;q<=b;q++)o.push(cv(K(q,r)));
o.R=d-c+1;o.C=b-a+1;return o;
}
function ea(G,f){for(let a of G){if('rg'.includes(a[0]))for(let v of rc(a))f(v,1);else{let v;try{v=ev(a)}catch(x){v=x}f(v,0);}}}
function nums(G){let s2=[];ea(G,(v,r)=>{if(r)th(v);else v=th(tn(v));if(typeof v=='number')s2.push(v);});return s2;}
function ev(n){
let k=n[0];
if(k=='v')return n[1];
if(k=='n')return UE;
if(k=='r')return cv(K(n[1],n[2]));
if(k=='g')return VE;
if(k=='u'){let a=n[1]=='+'?ev(n[2]):nb(n[2]);return{'%':a/100,'-':-a||0,'+':a}[n[1]];}
return k=='b'?bn(n[1],n[2],n[3]):cl(n[1],n[2]);
}
function bn(o,a,b){
if(o=='&')return tt(ve(a))+tt(ve(b));
if(!'+-*/^'.includes(o)){
let c=cp(ve(a),ve(b));
return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];
}
let x=nb(a),y=nb(b);
if(o=='^'){
let p=x**y;
return x===0&&y<0?DE:x===0&&y===0||!isFinite(p)?NE:p;
}
let s={'+':x+y,'-':x-y,'*':x*y,'/':x/y}[o];
return o=='/'&&y===0?DE:isFinite(s)?s:NE;
}
function cl(f,G){
if(f=='IF'){
let c=th(tb(ve(G[0])));
return c?ev(G[1]):G.length==3?ev(G[2]):false;
}
if(/^(SUM|AVERAGE|MIN|MAX)$/.test(f)){
let s2=nums(G);
if(f=='MIN'||f=='MAX')return s2.length?Math[f=='MIN'?'min':'max'](...s2):0;
let s=0;for(let n of s2)if(!isFinite(s+=n))throw NE;
return f=='SUM'?s:s2.length?s/s2.length:DE;
}
if(f=='COUNT'){
let c=0;ea(G,(v,r)=>{if(er(v))return;if(typeof v=='number')c++;else if(!r&&(typeof v=='boolean'||typeof v=='string'&&!er(tn(v))))c++;});
return c;
}
if(f=='CONCAT'){
let s='';ea(G,v=>{th(v);s+=tt(v);});
return s;
}
if(f=='VLOOKUP'){
let v=ve(G[0]);if(v===null)throw AE;let T=rc(G[1]),col=ni(G[2]),ap=true;
if(G.length==4)ap=th(tb(ve(G[3])));
if(col<1)throw VE;
if(col>T.C)throw FE;
let i=lk(v,T,ap?1:0,T.C);
if(i<0)throw AE;
return T[i+col-1];
}
if(f=='INDEX'){
let T=rc(G[0]),row=ni(G[1]),col=G.length==3?ni(G[2]):1;
if(G.length<3&&T.R==1&&T.C>1){col=row;row=1;}
if(row<1||col<1)throw VE;
if(row>T.R||col>T.C)throw FE;
return T[(row-1)*T.C+col-1];
}
if(f=='MATCH'){
let v=ve(G[0]);if(v===null)throw AE;let T=rc(G[1]),ty=G.length==3?Math.sign(ni(G[2])):1;
if(T.R>1&&T.C>1)throw AE;
let i=lk(v,T,ty);
return i<0?AE:i+1;
}
if(f=='LEFT'||f=='RIGHT'){
let t=tt(ve(G[0])),n=G.length==2?ni(G[1]):1;
if(n<0)throw VE;
return f=='LEFT'?t.slice(0,n):n?t.slice(-n):'';
}
if(f=='LEN'){
return tt(ve(G[0])).length;
}
if(f=='DATE'){
let y=ni(G[0]),m=ni(G[1]),d=ni(G[2]);
if(y<1900||y>9999)throw NE;
let s=(Date.UTC(y,m-1,d)-Z)/864e5;
return s>=61&&s<=2958465?s:NE;
}
if(/^(YEAR|MONTH|DAY)$/.test(f)){
let s=Math.floor(nb(G[0]));
if(s<61||s>2958465)throw NE;
let d=new Date(Z+s*864e5);
return d['getUTC'+(f[0]=='Y'?'FullYear':f[0]=='M'?'Month':'Date')]()+ (f[0]=='M'?1:0);
}
return UE;
}
let out='';
for(let[rf,k]of od){let v=cv(k);out+=rf+'\t'+(v===null?'0':er(v)?v.e:+v===v?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v))+'\n';}
return out;
}
for(let id of b(I)){
a(O+'/'+id,{recursive:true});
d(O+'/'+id+'/values.txt',rb(c(I+'/'+id+'/workbook.txt','utf8')));
}
