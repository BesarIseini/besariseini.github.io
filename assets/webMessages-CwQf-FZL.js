const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/katex-CGDMb_Zn.css"])))=>i.map(i=>d[i]);
import{_ as Je}from"./preload-helper-BXl3LOEh.js";import{a as Te,e as O}from"./htmlGuard-B_vtCQkX.js";import{f as H,t as E}from"./accountUi-l2R2Wnvw.js";import{Q as _}from"./QuestionType-DIEixh-K.js";import{h as jt}from"./fingerprint-nkW4V9ot.js";import{l as st,g as Ht,h as se}from"./Courses-F4jSPHSE.js";const lt={sin:{arity:1,f:Math.sin},cos:{arity:1,f:Math.cos},tan:{arity:1,f:Math.tan},asin:{arity:1,f:Math.asin},acos:{arity:1,f:Math.acos},atan:{arity:1,f:Math.atan},arcsin:{arity:1,f:Math.asin},arccos:{arity:1,f:Math.acos},arctan:{arity:1,f:Math.atan},sinh:{arity:1,f:Math.sinh},cosh:{arity:1,f:Math.cosh},tanh:{arity:1,f:Math.tanh},cot:{arity:1,f:e=>1/Math.tan(e)},sqrt:{arity:1,f:Math.sqrt},cbrt:{arity:1,f:Math.cbrt},abs:{arity:1,f:Math.abs},ln:{arity:1,f:Math.log},log:{arity:1,f:Math.log10},log2:{arity:1,f:Math.log2},exp:{arity:1,f:Math.exp},floor:{arity:1,f:Math.floor},ceil:{arity:1,f:Math.ceil},round:{arity:1,f:Math.round},sign:{arity:1,f:Math.sign},min:{arity:2,f:Math.min},max:{arity:2,f:Math.max}},et={pi:Math.PI,e:Math.E};class W extends Error{constructor(t,n){super(t),this.at=n}at}function Kt(e){const t=[];let n=0;for(;n<e.length;){const r=e[n];if(/\s/.test(r)){n++;continue}const a=/^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(e.slice(n));if(a){t.push({t:"num",v:Number(a[0]),at:n}),n+=a[0].length;continue}const i=/^[A-Za-z][A-Za-z0-9]*/.exec(e.slice(n));if(i){t.push({t:"id",v:i[0].toLowerCase(),at:n}),n+=i[0].length;continue}if("+-*/^(),".includes(r)){t.push({t:"op",v:r,at:n}),n++;continue}if(r==="·"||r==="×"){t.push({t:"op",v:"*",at:n}),n++;continue}throw new W(`unexpected "${r}"`,n)}return t}function ct(e){if(e.length>300)throw new W("too long (at most 300 characters)",300);const t=Kt(e);let n=0,r=0;const a=()=>t[n],i=()=>a()?.at??e.length,o=m=>a()?.t==="op"&&a().v===m,c=m=>{if(!o(m))throw new W(`expected "${m}"`,i());n++};function s(){let m=l();for(;o("+")||o("-");)m={k:"bin",op:t[n++].v,a:m,b:l()};return m}function l(){let m=f();for(;;)if(o("*")||o("/"))m={k:"bin",op:t[n++].v,a:m,b:f()};else if(a()&&(a().t==="num"||a().t==="id"||o("(")))m={k:"bin",op:"*",a:m,b:d()};else return m}function f(){return o("-")?(n++,{k:"neg",a:f()}):o("+")?(n++,f()):d()}function d(){const m=h();return o("^")?(n++,{k:"bin",op:"^",a:m,b:f()}):m}function h(){const m=a();if(!m)throw new W("unexpected end",e.length);if(++r>60)throw new W("too deeply nested",m.at);try{if(m.t==="num")return n++,{k:"num",v:m.v};if(m.t==="op"&&m.v==="("){n++;const w=s();return c(")"),w}if(m.t==="id"){if(n++,m.v==="x")return{k:"x"};if(m.v in et)return{k:"num",v:et[m.v]};const w=lt[m.v];if(!w)throw new W(`unknown name "${m.v}" (use x, pi, e or a function like sin, sqrt, ln)`,m.at);c("(");const p=[s()];for(;o(",");)n++,p.push(s());if(c(")"),p.length!==w.arity)throw new W(`${m.v} takes ${w.arity} argument${w.arity>1?"s":""}`,m.at);return{k:"fn",name:m.v,args:p}}throw new W(`unexpected "${m.v}"`,m.at)}finally{r--}}if(!t.length)throw new W("empty formula",0);const v=s();if(n<t.length)throw new W(`unexpected "${t[n].v}"`,t[n].at);return v}function X(e,t){switch(e.k){case"num":return e.v;case"x":return t;case"neg":return-X(e.a,t);case"fn":return lt[e.name].f(...e.args.map(n=>X(n,t)));case"bin":{const n=X(e.a,t),r=X(e.b,t);switch(e.op){case"+":return n+r;case"-":return n-r;case"*":return n*r;case"/":return n/r;case"^":return Math.pow(n,r)}}}}function sr(e){try{return ct(e),null}catch(t){return t instanceof W?`${t.message} (at character ${t.at+1})`:String(t)}}const Fe=1e-15,tt=[.9999999999998099,676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9984369578019572e-21,15056327351493116e-23];function T(e){if(e<.5)return Math.log(Math.PI/Math.abs(Math.sin(Math.PI*e)))-T(1-e);e-=1;let t=tt[0];const n=e+7.5;for(let r=1;r<9;r++)t+=tt[r]/(e+r);return .5*Math.log(2*Math.PI)+(e+.5)*Math.log(n)-n+Math.log(t)}function ut(e){if(Number.isInteger(e)&&e>0&&e<171){let n=1;for(let r=2;r<e;r++)n*=r;return n}return(e<0&&Math.floor(-e)%2===0?-1:1)*Math.exp(T(e))}const Z=(e,t)=>T(e+1)-T(t+1)-T(e-t+1);function Ut(e,t){if(t=Math.round(t),t<0)return 0;if(t===0)return 1;if(Number.isInteger(e)){if(e>=0&&t>e)return 0;if(e>=0&&e<1030){let r=1;const a=Math.min(t,e-t);for(let i=1;i<=a;i++)r=r*(e-a+i)/i;return Math.round(r)}}let n=1;for(let r=1;r<=t;r++)n*=(e-t+r)/r;return n}function Vt(e){return e<0?NaN:ut(e+1)}function ve(e,t){if(t<=0)return 0;if(!Number.isFinite(t))return 1;if(t<e+1){let n=1/e,r=n;for(let a=1;a<1e4&&(r*=t/(e+a),n+=r,!(Math.abs(r)<Math.abs(n)*Fe));a++);return Math.min(1,n*Math.exp(-t+e*Math.log(t)-T(e)))}return 1-dt(e,t)}function qe(e,t){return t<=0?1:Number.isFinite(t)?t<e+1?1-ve(e,t):dt(e,t):0}function dt(e,t){let r=t+1-e,a=1/1e-300,i=1/r,o=i;for(let c=1;c<1e4;c++){const s=-c*(c-e);r+=2,i=s*i+r,Math.abs(i)<1e-300&&(i=1e-300),a=r+s/a,Math.abs(a)<1e-300&&(a=1e-300),i=1/i;const l=i*a;if(o*=l,Math.abs(l-1)<Fe)break}return Math.exp(-t+e*Math.log(t)-T(e))*o}function nt(e,t,n){const a=e+t,i=e+1,o=e-1;let c=1,s=1-a*n/i;Math.abs(s)<1e-300&&(s=1e-300),s=1/s;let l=s;for(let f=1;f<1e4;f++){const d=2*f;let h=f*(t-f)*n/((o+d)*(e+d));s=1+h*s,Math.abs(s)<1e-300&&(s=1e-300),c=1+h/c,Math.abs(c)<1e-300&&(c=1e-300),s=1/s,l*=s*c,h=-(e+f)*(a+f)*n/((e+d)*(i+d)),s=1+h*s,Math.abs(s)<1e-300&&(s=1e-300),c=1+h/c,Math.abs(c)<1e-300&&(c=1e-300),s=1/s;const v=s*c;if(l*=v,Math.abs(v-1)<Fe)break}return l}function z(e,t,n){if(e<=0)return 0;if(e>=1)return 1;const r=Math.exp(T(t+n)-T(t)-T(n)+t*Math.log(e)+n*Math.log(1-e));return e<(t+1)/(t+n+2)?r*nt(t,n,e)/t:1-r*nt(n,t,1-e)/n}const Dt=(e,t,n)=>z(1-e,n,t);function ft(e){if(e===0)return .5;const t=.5*qe(.5,e*e/2);return e>0?1-t:t}const zt=e=>ft(-e);function pt(e){if(e<=0)return-1/0;if(e>=1)return 1/0;const t=e-.5;if(Math.abs(t)<=.425){const a=.180625-t*t;return t*(((((((a*2509.0809287301227+33430.57558358813)*a+67265.7709270087)*a+45921.95393154987)*a+13731.69376550946)*a+1971.5909503065513)*a+133.14166789178438)*a+3.3871328727963665)/(((((((a*5226.495278852546+28729.085735721943)*a+39307.89580009271)*a+21213.794301586597)*a+5394.196021424751)*a+687.1870074920579)*a+42.31333070160091)*a+1)}let n=t<0?e:1-e;n=Math.sqrt(-Math.log(n));let r;return n<=5?(n-=1.6,r=(((((((n*.0007745450142783414+.022723844989269184)*n+.2417807251774506)*n+1.2704582524523684)*n+3.6478483247632045)*n+5.769497221460691)*n+4.630337846156546)*n+1.4234371107496835)/(((((((n*10507500716444169e-25+.0005475938084995345)*n+.015198666563616457)*n+.14810397642748008)*n+.6897673349851)*n+1.6763848301838038)*n+2.053191626637759)*n+1)):(n-=5,r=(((((((n*20103343992922881e-23+27115555687434876e-21)*n+.0012426609473880784)*n+.026532189526576124)*n+.29656057182850487)*n+1.7848265399172913)*n+5.463784911164114)*n+6.657904643501103)/(((((((n*20442631033899397e-31+1421511758316446e-22)*n+18463183175100548e-21)*n+.0007868691311456133)*n+.014875361290850615)*n+.1369298809227358)*n+.599832206555888)*n+1)),t<0?-r:r}const L=(e,t,n)=>e?t:n??1-t;function We(e,t,n,r,a=!1){if(Number.isNaN(t)||t<0||t>1)return NaN;if(t===0)return a?0:-1/0;if(t===1)return 1/0;let i=0;for(;e(r)<t&&i++<2e3;)r=r*2+1;for(i=0;!a&&e(n)>t&&i++<2e3;)n=n*2-1;for(let o=0;o<200;o++){const c=(n+r)/2;if(e(c)<t?n=c:r=c,r-n<=1e-15*Math.max(1,Math.abs(c)))break}return(n+r)/2}function ae(e,t,n=1/0,r=0){if(Number.isNaN(t)||t<0||t>1)return NaN;if(t===1)return n;const a=t*(1-64*Number.EPSILON);let i=Math.max(0,Math.floor(r));for(;i>0&&e(i-1)>=a;)i--;for(;i<n&&e(i)<a;)i++;return i}const oe=e=>Math.abs(e-Math.round(e))<1e-7*Math.max(1,Math.abs(e)),R=(e,t)=>t?e:1-e,ht=(e,t=0,n=1)=>Math.exp(-.5*((e-t)/n)**2)/(n*Math.sqrt(2*Math.PI)),Be=(e,t=0,n=1,r=!0)=>{const a=(e-t)/n;return r?ft(a):zt(a)},mt=(e,t=0,n=1,r=!0)=>t+n*pt(R(e,r)),gt=(e,t=0,n=1)=>e<t||e>n?0:1/(n-t),vt=(e,t=0,n=1,r=!0)=>L(r,Math.min(1,Math.max(0,(e-t)/(n-t)))),bt=(e,t=0,n=1,r=!0)=>t+R(e,r)*(n-t),yt=(e,t=1)=>e<0?0:t*Math.exp(-t*e),xt=(e,t=1,n=!0)=>e<=0?L(n,0):L(n,-Math.expm1(-t*e),Math.exp(-t*e)),wt=(e,t=1,n=!0)=>-Math.log1p(-R(e,n))/t,Re=(e,t,n=1)=>e<0?0:e===0?t<1?1/0:t===1?n:0:Math.exp(t*Math.log(n)+(t-1)*Math.log(e)-n*e-T(t)),je=(e,t,n=1,r=!0)=>L(r,ve(t,e*n),qe(t,e*n)),de=(e,t,n=1,r=!0)=>We(a=>ve(t,a),R(e,r),0,Math.max(1,t*2),!0)/n,Mt=(e,t)=>Re(e,t/2,.5),kt=(e,t,n=!0)=>je(e,t/2,.5,n),Se=(e,t,n=!0)=>de(e,t/2,.5,n),Et=(e,t)=>Math.exp(T((t+1)/2)-T(t/2)-.5*Math.log(t*Math.PI)-(t+1)/2*Math.log1p(e*e/t)),He=(e,t,n=!0)=>{if(!Number.isFinite(t))return Be(e,0,1,n);const r=.5*z(t/(t+e*e),t/2,.5),a=e>0?1-r:r;return n?a:e>0?r:1-r},fe=(e,t,n=!0)=>{const r=R(e,n);return r===.5?0:r<.5?-fe(1-r,t):We(a=>He(a,t),r,0,4)},$t=(e,t,n)=>e<0?0:e===0?t<2?1/0:t===2?1:0:Math.exp(.5*t*Math.log(t)+.5*n*Math.log(n)+(.5*t-1)*Math.log(e)-.5*(t+n)*Math.log(n+t*e)-(T(t/2)+T(n/2)-T((t+n)/2))),Ke=(e,t,n,r=!0)=>{if(e<=0)return L(r,0);const a=t*e/(t*e+n);return L(r,z(a,t/2,n/2),Dt(a,t/2,n/2))},_e=(e,t,n,r=!0)=>We(a=>Ke(a,t,n),R(e,r),0,4,!0),Tt=(e,t,n)=>!oe(e)||e<0||e>t?0:(e=Math.round(e),n===0?e===0?1:0:n===1?e===t?1:0:Math.exp(Z(t,e)+e*Math.log(n)+(t-e)*Math.log1p(-n))),Ue=(e,t,n,r=!0)=>{const a=Math.floor(e+1e-7);return a<0?L(r,0):a>=t?L(r,1):L(r,z(1-n,t-a,a+1),z(n,a+1,t-a))},St=(e,t,n,r=!0)=>ae(a=>Ue(a,t,n),R(e,r),t,t*n),_t=(e,t)=>!oe(e)||e<0?0:(e=Math.round(e),t===0?e===0?1:0:Math.exp(e*Math.log(t)-t-T(e+1))),Ve=(e,t,n=!0)=>{const r=Math.floor(e+1e-7);return r<0?L(n,0):L(n,qe(r+1,t),ve(r+1,t))},De=(e,t,n=!0)=>ae(r=>Ve(r,t),R(e,n),1/0,t),Nt=(e,t)=>!oe(e)||e<0?0:t*Math.pow(1-t,Math.round(e)),ze=(e,t,n=!0)=>{const r=Math.floor(e+1e-7);if(r<0)return L(n,0);const a=Math.pow(1-t,r+1);return L(n,1-a,a)},Ne=(e,t,n=!0)=>ae(r=>ze(r,t),R(e,n)),Ot=(e,t,n)=>!oe(e)||e<0?0:Math.exp(Z(Math.round(e)+t-1,Math.round(e))+t*Math.log(n)+Math.round(e)*Math.log1p(-n)),Ye=(e,t,n,r=!0)=>{const a=Math.floor(e+1e-7);return a<0?L(r,0):L(r,z(n,t,a+1),z(1-n,a+1,t))},Oe=(e,t,n,r=!0)=>ae(a=>Ye(a,t,n),R(e,r),1/0,t*(1-n)/n),pe=(e,t,n,r)=>!oe(e)||(e=Math.round(e),e<Math.max(0,r-n)||e>Math.min(r,t))?0:Math.exp(Z(t,e)+Z(n,r-e)-Z(t+n,r)),Ge=(e,t,n,r,a=!0)=>{const i=Math.floor(e+1e-7);let o=0,c=0;for(let s=Math.max(0,r-n);s<=Math.min(r,t);s++)s<=i?o+=pe(s,t,n,r):c+=pe(s,t,n,r);return a?Math.min(1,o):Math.min(1,c)},Ae=(e,t,n,r,a=!0)=>ae(i=>Ge(i,t,n,r),R(e,a),Math.min(r,t),Math.max(0,r-n));function Yt(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Gt=(e,t=0,n=1)=>t+n*pt(Math.min(1-1e-16,Math.max(1e-16,e()))),Qt=(e,t=0,n=1)=>t+(n-t)*e(),Xt=(e,t=1)=>-Math.log1p(-e())/t,Zt=(e,t,n)=>{let r=0;for(let a=0;a<t;a++)e()<n&&r++;return r},Jt=(e,t)=>De(e(),t);class M extends Error{constructor(t,n=0){super(t),this.at=n}at}const en=["%/%","%%","<=",">=","==","!=","&&","||","**","<",">","+","-","*","/","^","(",")","[","]",",","=",":","!","&","|"];function tn(e){const t=[];let n=0;for(;n<e.length;){const r=e[n];if(/\s/.test(r)){n++;continue}const a=/^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?L?/.exec(e.slice(n));if(a){t.push({t:"num",v:a[0].replace(/L$/,""),at:n}),n+=a[0].length;continue}const i=/^[A-Za-z][A-Za-z0-9._]*|^\.[A-Za-z_][A-Za-z0-9._]*/.exec(e.slice(n));if(i){t.push({t:"name",v:i[0],at:n}),n+=i[0].length;continue}const o=en.find(c=>e.startsWith(c,n));if(o){t.push({t:"op",v:o==="**"?"^":o,at:n}),n+=o.length;continue}throw new M(`unexpected "${r}"`,n)}return t}const we=2e3;function nn(e){if(e.length>we)throw new M(`too long (at most ${we} characters)`,we);const t=tn(e);let n=0,r=0;const a=()=>t[n],i=(...y)=>a()?.t==="op"&&y.includes(a().v),o=()=>a()?.at??e.length,c=y=>{if(!i(y))throw new M(`expected "${y}"`,o());n++},s=y=>{if(++r>80)throw new M("too deeply nested",o());try{return y()}finally{r--}},l=(y,I)=>()=>{let N=y();for(;i(...I);){const F=t[n++];N={k:"bin",op:F.v==="|"?"||":F.v==="&"?"&&":F.v,a:N,b:y(),at:F.at}}return N},f=()=>l(d,["||","|"])(),d=()=>l(h,["&&","&"])(),h=()=>i("!")?(n++,{k:"un",op:"!",a:s(h)}):v(),v=()=>l(m,["==","!=","<","<=",">",">="])(),m=()=>l(w,["+","-"])(),w=()=>l(p,["*","/"])(),p=()=>l(u,["%%","%/%"])(),u=()=>l(g,[":"])(),g=()=>i("-")?(n++,{k:"un",op:"-",a:s(g)}):i("+")?(n++,s(g)):b(),b=()=>{const y=S();if(i("^")){const I=t[n++];return{k:"bin",op:"^",a:y,b:s(g),at:I.at}}return y},S=()=>{let y=K();for(;i("[");){const I=t[n++],N=s(f);c("]"),y={k:"index",a:y,i:N,at:I.at}}return y},K=()=>{const y=a();if(!y)throw new M("unexpected end",e.length);if(y.t==="num")return n++,{k:"num",v:Number(y.v)};if(y.t==="op"&&y.v==="("){n++;const I=s(f);return c(")"),I}if(y.t==="name"){if(n++,!i("("))return{k:"name",v:y.v,at:y.at};n++;const I=[];if(!i(")"))for(;;){let N;if(a()?.t==="name"&&t[n+1]?.t==="op"&&t[n+1].v==="="&&(N=a().v,n+=2),I.push({name:N,value:s(f)}),!i(","))break;n++}if(c(")"),!(y.v in Lt))throw new M(`unknown function "${y.v}"`,y.at);return{k:"call",name:y.v,args:I,at:y.at}}throw new M(`unexpected "${y.v}"`,y.at)};if(!t.length)throw new M("empty formula",0);const C=f();if(n<t.length)throw new M(`unexpected "${t[n].v}"`,t[n].at);return C}function D(e,t=new Set){switch(e.k){case"name":e.v in Le||t.add(e.v);break;case"un":D(e.a,t);break;case"bin":D(e.a,t),D(e.b,t);break;case"index":D(e.a,t),D(e.i,t);break;case"call":e.args.forEach(n=>D(n.value,t));break}return t}const Le={pi:Math.PI,TRUE:1,FALSE:0,T:1,F:0,Inf:1/0,NA:NaN},x=e=>typeof e=="number"?[e]:e,te=(e,t="a single number")=>{if(typeof e=="number")return e;if(e.length===1)return e[0];throw new M(`expected ${t}, got ${e.length} values`)},be=e=>e.length===1?e[0]:e;function Ce(e,t,n){const r=x(e),a=x(t);if(!r.length||!a.length)return[];const i=Math.max(r.length,a.length),o=new Array(i);for(let c=0;c<i;c++)o[c]=n(r[c%r.length],a[c%a.length]);return be(o)}const k=(e,t)=>be(x(e).map(t)),Y=e=>x(e).length>0&&x(e).every(t=>t!==0&&!Number.isNaN(t));function rn(e,t=0){const n=Math.pow(10,t),r=e*n,a=Math.round(r);return(Math.abs(r-Math.trunc(r))===.5&&a%2!==0?a-Math.sign(r):a)/n}const an=(e,t=6)=>e===0||!Number.isFinite(e)?e:Number(e.toPrecision(Math.max(1,Math.min(22,t)))),ye=e=>e.reduce((t,n)=>t+n,0),he=e=>ye(e)/e.length,le=e=>{const t=he(e);return ye(e.map(n=>(n-t)**2))/(e.length-1)},on=e=>{const t=[...e].sort((r,a)=>r-a),n=t.length;return n%2?t[(n-1)/2]:(t[n/2-1]+t[n/2])/2};function sn(e,t,n){const r=[...e].sort((c,s)=>c-s),a=r.length;if(n===2){const c=a*t,s=Math.floor(c+4*Number.EPSILON*a),l=c-s,f=r[Math.max(0,Math.min(a-1,s-1))],d=r[Math.max(0,Math.min(a-1,s))];return Math.abs(l)<4*Number.EPSILON*a?(f+d)/2:d}const i=(a-1)*t,o=Math.floor(i);return r[o]+(i-o)*((r[Math.min(a-1,o+1)]??r[o])-r[o])}const B=(e,t,n)=>{const r=e[t];if(r===void 0){if(n===void 0)throw new M(`missing argument "${t}"`);return n}return te(r,`one number for "${t}"`)},me=(e,t,n=!0)=>e[t]===void 0?n:Y(e[t]),At=e=>{if(!e.random)throw new M("random numbers can only be drawn in the question's variables");return e.random},Ie=(e,t="n")=>{const n=B(e,t);if(!Number.isInteger(n)||n<0||n>1e5)throw new M(`"${t}" must be a whole number from 0 to 100000`);return n};function q(e,t,n,r,a,i,o,c=()=>{}){const s=n.filter(d=>d===void 0).length,l=d=>(c(d),t.map((h,v)=>B(d,h,n[v]))),f=e==="gamma"?["scale"]:[];return{[`d${e}`]:{params:["x",...t,...f],required:1+s,f:d=>k(d.x,h=>r(h,...l(d)))},[`p${e}`]:{params:["q",...t,"lower.tail",...f],required:1+s,f:d=>k(d.q,h=>a(h,...l(d),me(d,"lower.tail")))},[`q${e}`]:{params:["p",...t,"lower.tail",...f],required:1+s,f:d=>k(d.p,h=>i(h,...l(d),me(d,"lower.tail")))},[`r${e}`]:{params:["n",...t,...f],required:1+s,random:!0,f:(d,h)=>{const v=Ie(d),m=l(d),w=At(h);return Array.from({length:v},()=>o(w,...m))}}}}const Lt={abs:{params:["x"],required:1,f:e=>k(e.x,Math.abs)},sqrt:{params:["x"],required:1,f:e=>k(e.x,Math.sqrt)},exp:{params:["x"],required:1,f:e=>k(e.x,Math.exp)},log:{params:["x","base"],required:1,f:e=>k(e.x,t=>e.base===void 0?Math.log(t):Math.log(t)/Math.log(B(e,"base")))},log10:{params:["x"],required:1,f:e=>k(e.x,Math.log10)},log2:{params:["x"],required:1,f:e=>k(e.x,Math.log2)},log1p:{params:["x"],required:1,f:e=>k(e.x,Math.log1p)},expm1:{params:["x"],required:1,f:e=>k(e.x,Math.expm1)},sin:{params:["x"],required:1,f:e=>k(e.x,Math.sin)},cos:{params:["x"],required:1,f:e=>k(e.x,Math.cos)},tan:{params:["x"],required:1,f:e=>k(e.x,Math.tan)},atan:{params:["x"],required:1,f:e=>k(e.x,Math.atan)},floor:{params:["x"],required:1,f:e=>k(e.x,Math.floor)},ceiling:{params:["x"],required:1,f:e=>k(e.x,Math.ceil)},trunc:{params:["x"],required:1,f:e=>k(e.x,Math.trunc)},round:{params:["x","digits"],required:1,f:e=>k(e.x,t=>rn(t,B(e,"digits",0)))},signif:{params:["x","digits"],required:1,f:e=>k(e.x,t=>an(t,B(e,"digits",6)))},choose:{params:["n","k"],required:2,f:e=>Ce(e.n,e.k,Ut)},factorial:{params:["x"],required:1,f:e=>k(e.x,Vt)},gamma:{params:["x"],required:1,f:e=>k(e.x,ut)},lgamma:{params:["x"],required:1,f:e=>k(e.x,T)},beta:{params:["a","b"],required:2,f:e=>Ce(e.a,e.b,(t,n)=>Math.exp(T(t)+T(n)-T(t+n)))},c:{params:["..."],required:0,f:(e,t,n)=>n.flatMap(x)},length:{params:["x"],required:1,f:e=>x(e.x).length},sum:{params:["..."],required:0,f:(e,t,n)=>ye(n.flatMap(x))},prod:{params:["..."],required:0,f:(e,t,n)=>n.flatMap(x).reduce((r,a)=>r*a,1)},min:{params:["..."],required:1,f:(e,t,n)=>Math.min(...n.flatMap(x))},max:{params:["..."],required:1,f:(e,t,n)=>Math.max(...n.flatMap(x))},mean:{params:["x"],required:1,f:e=>he(x(e.x))},median:{params:["x"],required:1,f:e=>on(x(e.x))},var:{params:["x","y"],required:1,f:e=>e.y===void 0?le(x(e.x)):Me(x(e.x),x(e.y))},sd:{params:["x"],required:1,f:e=>Math.sqrt(le(x(e.x)))},cov:{params:["x","y"],required:2,f:e=>Me(x(e.x),x(e.y))},cor:{params:["x","y"],required:2,f:e=>Me(x(e.x),x(e.y))/Math.sqrt(le(x(e.x))*le(x(e.y)))},quantile:{params:["x","probs","type"],required:2,f:e=>k(e.probs,t=>sn(x(e.x),t,B(e,"type",7)))},cumsum:{params:["x"],required:1,f:e=>{let t=0;return x(e.x).map(n=>t+=n)}},sort:{params:["x","decreasing"],required:1,f:e=>[...x(e.x)].sort((t,n)=>me(e,"decreasing",!1)?n-t:t-n)},rev:{params:["x"],required:1,f:e=>[...x(e.x)].reverse()},seq:{params:["from","to","by","length.out"],required:1,f:e=>{const t=B(e,"from"),n=B(e,"to",t);if(e["length.out"]!==void 0){const i=Ie(e,"length.out");return i===1?[t]:Array.from({length:i},(o,c)=>t+(n-t)*c/(i-1))}const r=B(e,"by",n>=t?1:-1);if(r===0||Math.sign(n-t)*Math.sign(r)<0)throw new M('wrong sign in "by"');const a=Math.floor((n-t)/r+1e-10)+1;if(a>1e5)throw new M("too many values");return Array.from({length:a},(i,o)=>t+o*r)}},rep:{params:["x","times","each"],required:1,f:e=>{const t=B(e,"each",1),n=B(e,"times",1),r=x(e.x).flatMap(a=>Array(t).fill(a));if(r.length*n>1e5)throw new M("too many values");return Array.from({length:n},()=>r).flat()}},ifelse:{params:["test","yes","no"],required:3,f:e=>{const t=x(e.test),n=x(e.yes),r=x(e.no);return be(t.map((a,i)=>a!==0?n[i%n.length]:r[i%r.length]))}},sample:{params:["x","size","replace"],required:1,random:!0,f:(e,t)=>{const n=At(t);let r=x(e.x);r.length===1&&r[0]>=1&&Number.isInteger(r[0])&&(r=Array.from({length:r[0]},(c,s)=>s+1));const a=e.size===void 0?r.length:Ie(e,"size"),i=me(e,"replace",!1);if(!i&&a>r.length)throw new M("cannot take a sample larger than the population without replace = TRUE");const o=[...r];return Array.from({length:a},()=>{const c=Math.floor(n()*o.length);return i?o[c]:o.splice(c,1)[0]})}},...q("norm",["mean","sd"],[0,1],ht,Be,mt,Gt),...q("unif",["min","max"],[0,1],gt,vt,bt,Qt),...q("exp",["rate"],[1],yt,xt,wt,Xt),...q("gamma",["shape","rate"],[void 0,1],Re,je,de,(e,t,n)=>de(e(),t,n),e=>{e.scale!==void 0&&(e.rate=1/te(e.scale))}),...q("chisq",["df"],[void 0],Mt,kt,Se,(e,t)=>Se(e(),t)),...q("t",["df"],[void 0],Et,He,fe,(e,t)=>fe(e(),t)),...q("f",["df1","df2"],[void 0,void 0],$t,Ke,_e,(e,t,n)=>_e(e(),t,n)),...q("binom",["size","prob"],[void 0,void 0],Tt,Ue,St,Zt),...q("pois",["lambda"],[void 0],_t,Ve,De,Jt),...q("geom",["prob"],[void 0],Nt,ze,Ne,(e,t)=>Ne(e(),t)),...q("nbinom",["size","prob"],[void 0,void 0],Ot,Ye,Oe,(e,t,n)=>Oe(e(),t,n)),...q("hyper",["m","n","k"],[void 0,void 0,void 0],pe,Ge,Ae,(e,t,n,r)=>Ae(e(),t,n,r))};function Me(e,t){if(e.length!==t.length)throw new M("x and y must have the same length");const n=he(e),r=he(t);return ye(e.map((a,i)=>(a-n)*(t[i]-r)))/(e.length-1)}const ln={"+":(e,t)=>e+t,"-":(e,t)=>e-t,"*":(e,t)=>e*t,"/":(e,t)=>e/t,"^":Math.pow,"%%":(e,t)=>e-t*Math.floor(e/t),"%/%":(e,t)=>Math.floor(e/t),"==":(e,t)=>+(e===t),"!=":(e,t)=>+(e!==t),"<":(e,t)=>+(e<t),"<=":(e,t)=>+(e<=t),">":(e,t)=>+(e>t),">=":(e,t)=>+(e>=t)};function A(e,t){switch(e.k){case"num":return e.v;case"name":{if(Object.prototype.hasOwnProperty.call(t.vars,e.v))return t.vars[e.v];if(e.v in Le)return Le[e.v];throw new M(`unknown name "${e.v}"`,e.at)}case"un":{const n=A(e.a,t);return e.op==="-"?k(n,r=>-r):k(n,r=>+(r===0))}case"bin":{if(e.op==="&&")return+(Y(A(e.a,t))&&Y(A(e.b,t)));if(e.op==="||")return+(Y(A(e.a,t))||Y(A(e.b,t)));const n=A(e.a,t),r=A(e.b,t);if(e.op===":"){const a=te(n),i=te(r),o=Math.floor(Math.abs(i-a)+1e-10)+1;if(o>1e5)throw new M("too many values",e.at);return Array.from({length:o},(c,s)=>a+(i>=a?s:-s))}return Ce(n,r,ln[e.op])}case"index":{const n=x(A(e.a,t)),r=x(A(e.i,t));return r.length===n.length&&r.every(a=>a===0||a===1)&&r.length>1?n.filter((a,i)=>r[i]===1):be(r.map(a=>{if(!Number.isInteger(a)||a<1||a>n.length)throw new M(`index ${a} is outside 1..${n.length}`,e.at);return n[a-1]}))}case"call":{const n=Lt[e.name],r={},a=[],i=n.params.filter(s=>s!=="...");let o=0;for(const s of e.args){const l=A(s.value,t);if(s.name!==void 0){if(!n.params.includes(s.name))throw new M(`${e.name}() has no argument "${s.name}"`,e.at);r[s.name]=l}else if(n.params[0]==="...")a.push(l);else{for(;o<i.length&&r[i[o]]!==void 0;)o++;if(o>=i.length)throw new M(`too many arguments for ${e.name}()`,e.at);r[i[o++]]=l}}if(i.filter(s=>r[s]!==void 0).length+a.length<n.required)throw new M(`${e.name}() needs at least ${n.required} argument${n.required>1?"s":""}`,e.at);try{return n.f(r,t,a)}catch(s){throw s instanceof M&&s.at===0?new M(`${e.name}(): ${s.message}`,e.at):s}}}}const Ct=Y;class P extends Error{constructor(t,n=""){super(t),this.path=n}path}const cn=/\{=([^{}#]+?)(?:#(\d{1,2}))?\}/g,un=/\{\?([^{}|]+)\|([^{}|]*)\|([^{}|]*)\}/g,dn=new Set(["answer","value","min","max","params","from","to","xMin","xMax"]),fn=new Set(["vars","where"]),Qe=e=>{const t=e;return!!t&&typeof t=="object"&&(t.vars!==void 0||t.where!==void 0||Array.isArray(t.questions)&&t.questions.some(Qe))};function pn(e,t){const n=r=>{if(Number.isNaN(r))return"/";if(!Number.isFinite(r))return r>0?"Inf":"-Inf";if(t!==void 0)return(Math.round(r*10**t)/10**t).toFixed(t);if(Number.isInteger(r))return String(r);const a=Number(r.toPrecision(6));return Math.abs(a)<1e-4?a.toPrecision(3):String(a)};return typeof e=="number"?n(e):e.map(n).join(", ")}const ce=new Map;function G(e){let t=ce.get(e);return t||(t=nn(e),ce.size>2e3&&ce.clear(),ce.set(e,t)),t}function hn(e,t){const n=new Map;for(const[o,c]of Object.entries(e)){if(typeof c!="string"){n.set(o,new Set);continue}let s;try{s=G(c)}catch(f){throw new P(`${o}: ${f instanceof M?f.message:String(f)}`,`vars.${o}`)}const l=D(s);for(const f of l)if(!(f in e)&&!t.has(f))throw new P(`${o}: unknown name "${f}"`,`vars.${o}`);n.set(o,new Set([...l].filter(f=>f in e)))}const r=[],a=new Map,i=(o,c)=>{if(a.get(o)!==2){if(a.get(o)===1)throw new P(`the variables depend on each other in a circle: ${[...c,o].join(" → ")}`,`vars.${o}`);a.set(o,1);for(const s of n.get(o))i(s,[...c,o]);a.set(o,2),r.push(o)}};for(const o of n.keys())i(o,[]);return r}function mn(e,t,n){if(typeof e=="string")return A(G(e),t);if("pick"in e)return e.pick[Math.floor(n()*e.pick.length)];const r=e.step??1,a=Math.floor((e.to-e.from)/r+1e-9)+1;if(a<1)throw new P(`from ${e.from} to ${e.to}: no values`);const i=Math.floor(n()*a),o=Math.min(12,(String(r).split(".")[1]??"").length+(String(e.from).split(".")[1]??"").length);return Number((e.from+i*r).toFixed(o))}function gn(e,t,n={},r=200){const a=e.vars??{},i=hn(a,new Set(Object.keys(n))),o=(e.where??[]).map(s=>{try{return{src:s,tree:G(s)}}catch(l){throw new P(`where "${s}": ${l instanceof M?l.message:String(l)}`,"where")}});let c="";for(let s=0;s<r;s++){const l={...n},f={vars:l,random:t};for(const h of i)try{l[h]=mn(a[h],f,t)}catch(v){throw new P(`${h}: ${v instanceof Error?v.message:String(v)}`,`vars.${h}`)}const d=o.find(h=>{try{return!Ct(A(h.tree,f))}catch(v){throw new P(`where "${h.src}": ${v instanceof Error?v.message:String(v)}`,"where")}});if(!d)return l;c=d.src}throw new P(`no numbers meet "${c}" (tried ${r} times)`,"where")}function ge(e,t,n,r){if(typeof e=="string"){if(dn.has(n)&&e.startsWith("="))try{const i=te(A(G(e.slice(1)),t),"one number");return n==="answer"&&Number.isNaN(i)?"/":i}catch(i){throw new P(`${e}: ${i instanceof Error?i.message:String(i)}`,r)}return!e.includes("{=")&&!e.includes("{?")?e:(e.includes("{?")?e.replace(un,(i,o,c,s)=>{try{return Ct(A(G(o.trim()),t))?c:s}catch(l){throw new P(`{?${o}|…}: ${l instanceof Error?l.message:String(l)}`,r)}}):e).replace(cn,(i,o,c)=>{try{return pn(A(G(o.trim()),t),c===void 0?void 0:Number(c))}catch(s){throw new P(`{=${o}}: ${s instanceof Error?s.message:String(s)}`,r)}})}if(Array.isArray(e))return e.map((a,i)=>ge(a,t,n==="params"?"params":String(i),`${r}.${i}`));if(e&&typeof e=="object"){const a={};for(const[i,o]of Object.entries(e))fn.has(i)||(a[i]=ge(o,t,i,r?`${r}.${i}`:i));return a}return e}function It(e,t,n={}){if(!Qe(e)&&!Object.keys(n).length)return e;const r=e,a=r.vars||r.where?gn(r,t,n):{...n},i={vars:a,random:t};if(Array.isArray(r.questions)){const{questions:o,...c}=r,s=ge(c,i,"","");return s.questions=o.map((l,f)=>{try{return It(l,t,a)}catch(d){throw d instanceof P?new P(d.message,`questions.${f}${d.path?"."+d.path:""}`):d}}),s}return ge(r,i,"","")}const vn=(e=Math.floor(Math.random()*2**32))=>Yt(e);function J(e){const t=[];let n="",r=0;const a=()=>{n&&t.push({math:!1,text:n}),n=""};for(;r<e.length;){const i=e[r];if(i==="\\"&&e[r+1]==="$"){n+="$",r+=2;continue}if(i==="$"&&e[r+1]==="$"){const o=e.indexOf("$$",r+2);if(o>r+2){a(),t.push({math:!0,tex:e.slice(r+2,o).trim(),display:!0}),r=o+2;continue}}if(i==="$"&&e[r+1]!==void 0&&!/\s|\$/.test(e[r+1])){let o=r+1,c=-1;for(;o<e.length;){if(e[o]==="\\"){o+=2;continue}if(e[o]===`
`)break;if(e[o]==="$"){!/\s/.test(e[o-1])&&!/\d/.test(e[o+1]??"")&&(c=o);break}o++}if(c>0){a(),t.push({math:!0,tex:e.slice(r+1,c),display:!1}),r=c+1;continue}}n+=i,r++}return a(),t}const bn={alpha:"α",beta:"β",gamma:"γ",delta:"δ",epsilon:"ε",varepsilon:"ε",zeta:"ζ",eta:"η",theta:"θ",vartheta:"ϑ",iota:"ι",kappa:"κ",lambda:"λ",mu:"μ",nu:"ν",xi:"ξ",pi:"π",rho:"ρ",sigma:"σ",tau:"τ",upsilon:"υ",phi:"φ",varphi:"φ",chi:"χ",psi:"ψ",omega:"ω",Gamma:"Γ",Delta:"Δ",Theta:"Θ",Lambda:"Λ",Xi:"Ξ",Pi:"Π",Sigma:"Σ",Phi:"Φ",Psi:"Ψ",Omega:"Ω",cdot:"·",times:"×",div:"÷",pm:"±",mp:"∓",le:"≤",leq:"≤",ge:"≥",geq:"≥",ne:"≠",neq:"≠",approx:"≈",equiv:"≡",sim:"∼",infty:"∞",to:"→",rightarrow:"→",leftarrow:"←",Rightarrow:"⇒",Leftrightarrow:"⇔",iff:"⇔",implies:"⇒",in:"∈",notin:"∉",subset:"⊂",subseteq:"⊆",cup:"∪",cap:"∩",emptyset:"∅",forall:"∀",exists:"∃",neg:"¬",land:"∧",lor:"∨",wedge:"∧",vee:"∨",sum:"Σ",prod:"Π",int:"∫",partial:"∂",nabla:"∇",cdots:"⋯",ldots:"…",dots:"…",circ:"∘",degree:"°",prime:"′",log:"log",ln:"ln",sin:"sin",cos:"cos",tan:"tan",lim:"lim",exp:"exp",max:"max",min:"min",mod:"mod",quad:" ",qquad:"  ",",":" ",";":" ","!":""},yn={0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹","+":"⁺","-":"⁻","=":"⁼","(":"⁽",")":"⁾",n:"ⁿ",i:"ⁱ",x:"ˣ",k:"ᵏ",T:"ᵀ"},xn={0:"₀",1:"₁",2:"₂",3:"₃",4:"₄",5:"₅",6:"₆",7:"₇",8:"₈",9:"₉","+":"₊","-":"₋","=":"₌","(":"₍",")":"₎",i:"ᵢ",j:"ⱼ",k:"ₖ",n:"ₙ",m:"ₘ",x:"ₓ"};function wn(e){let t=0;const n=()=>{for(;e[t]===" ";)t++;if(e[t]==="{"){t++;let o="";for(;t<e.length&&e[t]!=="}";)o+=a();return t++,o}return a()},r=(o,c)=>{const s=n(),l=[...s].map(f=>o[f]);return l.every(Boolean)?l.join(""):`${c}(${s})`},a=()=>{const o=e[t];if(o===void 0)return"";if(o==="\\"){const c=/^[A-Za-z]+|^./.exec(e.slice(t+1))?.[0]??"";switch(t+=1+c.length,c){case"frac":case"dfrac":case"tfrac":{const s=n(),l=n(),f=d=>/^[\w.²³]+$/.test(d)?d:`(${d})`;return`${f(s)}/${f(l)}`}case"sqrt":{let s="";if(e[t]==="["){const f=e.indexOf("]",t);s=e.slice(t+1,f),t=f+1}const l=n();return`${s==="3"?"∛":s==="4"?"∜":s?`${s}√`:"√"}${/^\w+$/.test(l)?l:`(${l})`}`}case"text":case"mathrm":case"mathbf":case"mathit":case"operatorname":case"mathbb":case"mathcal":case"boldsymbol":return n();case"left":case"right":case"big":case"Big":case"bigg":case"Bigg":case"displaystyle":return"";case"{":case"}":case"$":case"%":case"&":case"#":case"_":return c;default:return bn[c]??c}}return t++,o==="^"?r(yn,"^"):o==="_"?r(xn,"_"):o==="{"?(t--,n()):o==="}"?"":o==="~"?" ":o};let i="";for(;t<e.length;)i+=a();return i.replace(/\s+/g," ").trim()}function rt(e){return J(e).map(t=>t.math?wn(t.tex):t.text).join("")}let Mn=null;function Pt(){return Mn??=Promise.all([Je(()=>import("./katex-C-g2SbSj.js"),[]),Je(()=>Promise.resolve({}),__vite__mapDeps([0]))]).then(([e])=>e.default)}const kn={throwOnError:!1,strict:"ignore",trust:!1,maxSize:20,maxExpand:200,output:"htmlAndMathml"},En="input, textarea, pre, code, script, style, svg, .katex, [data-no-math], [contenteditable=true]";let Ft=!1;function Pe(e,t,n){return e.renderToString(t,{...kn,displayMode:n})}async function $n(e){const t=[...e.querySelectorAll("[data-tex]:not([data-tex-done])")],n=[];if(Ft){const i=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode:o=>{const c=o.parentElement;return!c||!o.nodeValue?.includes("$")||c.tagName!=="OPTION"&&c.closest(En)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});for(let o=i.nextNode();o;o=i.nextNode())n.push(o)}for(const i of n)i.nodeValue?.includes("\\$")&&!J(i.nodeValue).some(o=>o.math)&&(i.nodeValue=rt(i.nodeValue));const r=n.filter(i=>J(i.nodeValue??"").some(o=>o.math));if(!t.length&&!r.length)return;const a=await Pt();for(const i of t)i.isConnected&&(i.dataset.texDone="",Te(i,Pe(a,i.dataset.tex??"",i.dataset.display!=="inline")));for(const i of r){const o=i.parentElement;if(!i.isConnected||!o)continue;if(o.tagName==="OPTION"){i.nodeValue=rt(i.nodeValue??"");continue}const c=document.createDocumentFragment();for(const s of J(i.nodeValue??"")){if(!s.math){c.append(s.text);continue}const l=document.createElement(s.display?"div":"span");l.className=s.display?"sh-math my-2 overflow-x-auto":"sh-math",Te(l,Pe(a,s.tex,s.display)),c.append(l)}i.replaceWith(c)}}let ke=null,Ee=!1;function lr(e,t=document.body){Ft=e;const n=()=>{Ee=!1,$n(t)};n(),!ke&&(ke=new MutationObserver(()=>{Ee||(Ee=!0,requestAnimationFrame(n))}),ke.observe(t,{childList:!0,subtree:!0}))}let it=()=>!1;const at=new WeakSet;function cr(e,t){if(it=t,at.has(e))return;at.add(e);const n=async a=>{const i=a.hasAttribute("data-math-block"),o=a.nextElementSibling;let c=o instanceof HTMLElement&&o.dataset.mathPreview!==void 0?o:null;const s=i?[{math:!0,tex:a.value,display:!0}]:it()?J(a.value):[];if(!s.some(f=>f.math&&f.tex.trim()))return c?.remove();const l=await Pt();c||(c=document.createElement("div"),c.dataset.mathPreview="",c.className="mt-1 rounded-md border border-dashed border-border bg-muted px-3 py-2 text-sm text-foreground overflow-x-auto",a.after(c)),Te(c,s.map(f=>f.math?Pe(l,f.tex,f.display):Tn(f.text)).join(""))},r=a=>{const i=a.target;if((i instanceof HTMLInputElement||i instanceof HTMLTextAreaElement)&&!(i instanceof HTMLInputElement&&i.type!=="text")){if(!i.hasAttribute("data-math-block")&&!i.value.includes("$")){const o=i.nextElementSibling;o instanceof HTMLElement&&o.dataset.mathPreview!==void 0&&o.remove();return}n(i)}};e.addEventListener("input",r),e.addEventListener("focusin",r)}const Tn=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);class Sn{question;points;required=!1;warningMessage;overideAnswerShuffle=!1;id=0;dependsOn;fingerprint;origin;_score=0;_scoreMakeup=[0,0,0,0];content;markdown=!1;explain;constructor({question:t,points:n,required:r,warningMessage:a,answerOverride:i,dependsOn:o,content:c,markdown:s,explain:l},f=!1,d={},h={}){console.log(d,h),this.question=H(d,t,h),this.points=n,r&&(this.required=r),a&&(this.warningMessage=a,this.warningMessage.forEach(v=>{v.message=H(d,v.message,h)})),i&&(this.overideAnswerShuffle=i),f&&(this.overideAnswerShuffle=f),this.dependsOn=o??-1,this.markdown=s===!0,l&&(this.explain=l),this.content=[],c&&(this.content=c),this.content.forEach(v=>{if(v.type==="text"){const m=v.data;m.text=H(d,m.text,h)}else if(v.type==="image"){const m=v.data;m.alt=H(d,m.alt,h),m.src=H(d,m.src,h),m.caption=H(d,m.caption,h)}else if(v.type==="video"||v.type==="audio"){const m=v.data;m.src=H(d,m.src,h),m.caption=H(d,m.caption,h)}else if(v.type==="table"){const m=v.data;m.table=H(d,m.table,h)}})}}const _n=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Title</title>
    <style>
    </style>
    <script>
    <\/script>
</head>
<body>

</body>
</html>
`,Nn=e=>jt(`web
${e}`);class ur extends Sn{questionType=_.WEB;negativePoints=0;starter;solution;tests;rubric;fetch;constructor(t,n=!1,r={},a={}){const i=t.tests??[],o=t.rubric??[],c=Math.round((i.reduce((s,l)=>s+l.points,0)+o.reduce((s,l)=>s+l.points,0))*100)/100;super({...t,points:c},n,r,a),this.starter=t.starter??"",this.solution=t.solution??"",this.tests=i,this.rubric=o,this.fetch=t.fetch??[]}get startCode(){return this.starter.trim()?this.starter:_n}answerOf(t){const n=t.answer;(!n||Array.isArray(n)||typeof n!="object"||typeof n.code!="string")&&(t.answer={code:this.startCode,result:null,ticked:[]});const r=t.answer;return Array.isArray(r.ticked)||(r.ticked=[]),r.result===void 0&&(r.result=null),r}hasCode(t){return t.code.trim()!==""&&t.code!==this.startCode}isChecked(t){return t.result!==null&&t.result.hash===Nn(t.code)&&t.result.passed.length===this.tests.length}autoEarned(t){return!t||!this.isChecked(t)?0:this.tests.reduce((n,r,a)=>n+(t.result.passed[a]?r.points:0),0)}selfEarned(t){return!t||t.result===null?0:[...new Set(t.ticked)].reduce((n,r)=>n+(this.rubric[r]?.points??0),0)}get testsMax(){return this.tests.reduce((t,n)=>t+n.points,0)}earned(t){return Math.round((this.autoEarned(t)+this.selfEarned(t))*100)/100}displayAnswers(t){if(!t||typeof t!="object"||typeof t.code!="string")return O(E("QUIZ_NOT_ANSWERED"));if(!this.isChecked(t))return O(E("WEB_REVIEW_NOT_CHECKED"));const n=t.result.passed.filter(Boolean).length,r=[E("WEB_REVIEW_TESTS",{passed:n,total:this.tests.length})];return this.rubric.length&&r.push(E("WRITTEN_REVIEW_TICKED",{n:new Set(t.ticked).size,total:this.rubric.length})),r.map(O).join("<br>")}displayCorrect(){return O(E("WEB_REVIEW_ALL"))}returnCorrectState(){return""}checkAnswer(t,n,r){const a=this.answerOf(t),i=this.earned(a);return this._score=i,t.correct=i>=this.points&&this.points>0,t.correct?this._scoreMakeup[0]+=this.points:i>0?(this._scoreMakeup[1]+=i,this._scoreMakeup[2]+=this.points-i):this._scoreMakeup[2]+=this.points,n(i),r(0),i}}const On={single_choice:_.SINGLE_CHOICE,multiple_choice:_.MULTIPLE_CHOICE,true_false:_.TRUE_FALSE,short_text:_.SHORT_TEXT,long_text:_.LONG_TEXT,numeric:_.NUMERIC,fill_in_the_blanks:_.FILL_IN_THE_BLANKS_TEXT,ordering:_.ORDERING,matching:_.MATCHING,image_hotspot:_.IMAGE_HOTSPOT,group:_.GROUP,code_completion:_.CODE_COMPLETION,code:_.CODE,info:_.INFO,diagram:_.DIAGRAM,written:_.WRITTEN,web:_.WEB};function An(e,t,n){const r=o=>st(o,t,n),a=o=>o===void 0?void 0:r(o),i={xLabel:"xLabel"in e?a(e.xLabel):void 0,yLabel:"yLabel"in e?a(e.yLabel):void 0};switch(e.kind){case"bar":case"line":return $({kind:e.kind,labels:e.labels.map(r),series:e.series.map(o=>$({name:a(o.name),values:o.values})),...i});case"pie":return{kind:"pie",labels:e.labels.map(r),values:e.values};case"scatter":return $({kind:"scatter",series:e.series.map(o=>$({name:a(o.name),points:o.points})),...i});case"function":return $({kind:"function",functions:e.functions.map(o=>$({expr:o.expr,name:a(o.name)})),xMin:e.xMin,xMax:e.xMax,yMin:e.yMin,yMax:e.yMax,...i});case"distribution":return $({kind:"distribution",dist:e.dist,params:e.params.map(Number),show:e.show,shade:e.shade?.map(o=>$({from:o.from===void 0?void 0:Number(o.from),to:o.to===void 0?void 0:Number(o.to)})),xMin:e.xMin===void 0?void 0:Number(e.xMin),xMax:e.xMax===void 0?void 0:Number(e.xMax),...i})}}function Ln(e,t){if(!Qe(e))return e;try{return It(e,t)}catch(n){return console.error("[vars] could not draw the numbers of a question",n),e}}function dr(e,t,n=-1,r,a=vn()){const i=e.defaultLanguage??"en",o=p=>st(p,t,i),c=p=>(p??[]).map(u=>{switch(u.type){case"text":return{type:"text",data:{text:o(u.text)}};case"image":return{type:"image",data:$({src:o(u.src),alt:s(u.alt),caption:s(u.caption)})};case"video":case"audio":return{type:u.type,data:$({src:o(u.src),caption:s(u.caption)})};case"code":return{type:"code",data:{code:u.code,language:u.language}};case"table":return{type:"table",data:{table:o(u.table)}};case"math":return{type:"math",data:$({tex:u.tex,caption:s(u.caption)})};case"chart":return{type:"chart",data:$({chart:An(u.chart,t,i),caption:s(u.caption)})};case"drawio":return{type:"drawio",data:$({xml:u.xml,page:u.page,caption:s(u.caption)})}}}),s=p=>p===void 0?void 0:o(p),l=p=>(p??[]).map(u=>$({message:o(u.message),placement:u.placement,format:u.format,style:u.style})),f=p=>p.map(u=>$({type:u.type,tolerance:u.tolerance??u.mistakes,textBefore:o(u.textBefore),textAfter:o(u.textAfter),correct:typeof u.answer=="number"?u.answer:o(u.answer),options:u.choices?.map(g=>o(g))})),d=(p,u)=>(p??[]).filter(g=>typeof g.answer=="number"&&Number.isFinite(g.answer)).map(g=>$({target:u,value:g.answer,tolerance:g.tolerance,note:o(g.note)})),h=p=>{const u=[...p.type==="numeric"?d(p.traps,-1):[],...p.type==="fill_in_the_blanks"||p.type==="code_completion"?p.blanks.flatMap((b,S)=>d(b.traps,S)):[],...p.type==="written"?(p.answers??[]).flatMap((b,S)=>d(b.traps,S)):[]],g=s(p.explanation);return g||u.length?$({text:g||void 0,traps:u.length?u:void 0}):void 0},v=p=>{const u=$({markdown:e.markdown||void 0,id:p.id,dependsOn:p.dependsOn,question:o(p.question),content:c(p.content),points:p.points??0,negativePoints:p.negativePoints,required:p.required,answerOverride:p.fixedOrder?!0:void 0,warningMessage:l(p.warnings),explain:h(p)});switch(p.type){case"single_choice":case"multiple_choice":{const g=p.options.every(b=>"image"in b);u.renderType=g?"image":"text",u.options=p.options.map((b,S)=>$({text:o("image"in b?b.image:b.text),isCorrect:b.correct,id:S,why:s(b.why)||void 0}));break}case"true_false":u.correctAnswer=p.answer;break;case"short_text":u.correct=Ht(p.answers,t,i),p.mistakes!==void 0&&(u.tolerance=p.mistakes);break;case"long_text":u.correct=s(p.answer)??"";break;case"numeric":u.correct=p.answer,u.toleranceType=p.tolerance;break;case"fill_in_the_blanks":u.options=f(p.blanks),u.renderType=p.layout??"ordered",p.mix!==void 0&&(u.mix=p.mix),p.tableN!==void 0&&(u.tableN=p.tableN);break;case"ordering":u.options=p.items.map(g=>o(g)),u.correct=p.correctOrder.map(g=>o(g)),u.renderType=p.layout??"verticalNumbered";break;case"matching":u.options=p.slots.map(g=>({textBefore:o(g.textBefore),textAfter:o(g.textAfter),correct:o(g.answer)})),u.bank=p.bank.map(g=>o(g)),p.layout!==void 0&&(u.renderType=p.layout);break;case"image_hotspot":u.hotspotImage=o(p.image),u.hotspots=p.hotspots.map(g=>({x:g.x,y:g.y,correct:o(g.answer)})),u.bank=p.bank.map(g=>o(g));break;case"code_completion":u.language=p.language,u.codeTemplate=p.template,u.options=f(p.blanks);break;case"group":u.subQuestions=p.questions.map(v);break;case"info":u.points=0;break;case"written":{const g=p.answers??[];u.answers=g.map(b=>({label:o(b.label),answer:Number(b.answer),tolerance:b.tolerance,points:b.points})),u.solution=c(p.solution),u.rubric=p.rubric.map(b=>({text:o(b.text),points:b.points})),p.r&&(u.r={starter:p.r.starter??""}),u.points=Math.round((g.reduce((b,S)=>b+S.points,0)+p.rubric.reduce((b,S)=>b+S.points,0))*100)/100;break}case"web":u.starter=p.starter??"",u.solution=p.solution,u.tests=p.tests.map(g=>$({name:o(g.name),points:g.points,steps:g.steps,entries:g.entries})),u.rubric=(p.rubric??[]).map(g=>({text:o(g.text),points:g.points})),p.fetch?.length&&(u.fetch=p.fetch),u.points=Math.round((p.tests.reduce((g,b)=>g+b.points,0)+(p.rubric??[]).reduce((g,b)=>g+b.points,0))*100)/100;break;case"diagram":u.kind=p.kind,u.solution=$({xml:p.solution.xml,page:p.solution.page}),u.checklist=p.checklist.map(g=>$({text:o(g.text),points:g.points,check:g.check})),u.points=Math.round(p.checklist.reduce((g,b)=>g+b.points,0)*100)/100;break;case"code":u.problemKey=p.problem,u.prefill=p.prefill??!1,u.lang=t;break}return{type:On[p.type],obj:u}},m=e.languages??[i],w=$({key:e.key,shuffleQuestions:e.shuffleQuestions,title:o(e.title),courseId:e.courseId,duration:e.duration,date:`${e.date}T00:00:00.000Z`,description:o(e.description),id:n,type:e.category,quizVersion:e.revision,tags:e.tags,supportedLanguages:m,defaultLanguage:i,selectedLanguage:t,source:r,math:e.math||void 0});return{questions:e.questions.map(p=>v(Ln(p,a))),hasTimer:e.timed,timer:e.timed?e.duration:0,quizSettings:w}}function $(e){for(const t of Object.keys(e))e[t]===void 0&&delete e[t];return e}const Xe=640,ne=360,U=e=>`var(--c${e%6+1})`,j=e=>{if(e===0)return"0";const t=Math.abs(e);return t>=1e6||t<.001?e.toExponential(2).replace(/\.?0+e/,"e"):Number(e.toPrecision(4)).toString()};function V(e,t,n=5){e===t&&(e-=1,t+=1);const r=(t-e)/n,a=10**Math.floor(Math.log10(r)),i=[1,2,2.5,5,10].map(l=>l*a).find(l=>l>=r)??10*a,o=Math.floor(e/i)*i,c=Math.ceil(t/i)*i,s=[];for(let l=o;l<=c+i/2;l+=i)s.push(Math.abs(l)<i*1e-9?0:l);return{lo:o,hi:c,values:s}}function re(e,t,n){const r=n?64:48,a=Xe-12,i=12,o=ne-40;return{left:r,right:a,top:i,bottom:o,x:c=>r+(c-e.lo)/(e.hi-e.lo)*(a-r),y:c=>o-(c-t.lo)/(t.hi-t.lo)*(o-i)}}function ie(e,t,n,r,a){let i="";for(const s of t)i+=`<line class="grid" x1="${e.left}" x2="${e.right}" y1="${e.y(s)}" y2="${e.y(s)}"/><text x="${e.left-6}" y="${e.y(s)+4}" text-anchor="end">${j(s)}</text>`;if(n)for(const s of n)i+=`<line class="grid" y1="${e.top}" y2="${e.bottom}" x1="${e.x(s)}" x2="${e.x(s)}"/><text x="${e.x(s)}" y="${e.bottom+16}" text-anchor="middle">${j(s)}</text>`;const o=t[0]<=0&&t[t.length-1]>=0?e.y(0):e.bottom;i+=`<line class="axis" x1="${e.left}" x2="${e.right}" y1="${o}" y2="${o}"/>`;const c=n&&n[0]<=0&&n[n.length-1]>=0?e.x(0):e.left;return i+=`<line class="axis" x1="${c}" x2="${c}" y1="${e.top}" y2="${e.bottom}"/>`,r&&(i+=`<text class="axis-title" x="${(e.left+e.right)/2}" y="${ne-4}" text-anchor="middle">${O(r)}</text>`),a&&(i+=`<text class="axis-title" transform="translate(14 ${(e.top+e.bottom)/2}) rotate(-90)" text-anchor="middle">${O(a)}</text>`),i}function xe(e){return e.length<2&&!e[0]?"":`<div class="flex flex-wrap gap-x-4 gap-y-1 mb-2 text-xs text-foreground">${e.map((t,n)=>`<span class="inline-flex items-center gap-1.5"><span class="swatch" style="background:${U(n)}"></span>${O(t??`${n+1}`)}</span>`).join("")}</div>`}function Cn(e){const t=e.series.flatMap(s=>s.values),n=V(Math.min(0,...t),Math.max(0,...t)),r=e.labels.length,a=re({lo:0,hi:r},n,e.yLabel),i=(a.right-a.left)/r;let o=ie(a,n.values,null,e.xLabel,e.yLabel);const c=Math.ceil(r/Math.max(1,Math.floor((a.right-a.left)/56)));if(e.labels.forEach((s,l)=>{if(l%c)return;const f=s.length>14?s.slice(0,13)+"…":s;o+=`<text x="${a.left+i*(l+.5)}" y="${a.bottom+16}" text-anchor="middle">${O(f)}</text>`}),e.kind==="bar"){const s=i*.8,l=s/e.series.length;e.series.forEach((f,d)=>f.values.forEach((h,v)=>{const m=a.left+i*v+i*.1+l*d,w=a.y(Math.max(0,h)),p=a.y(Math.min(0,h));o+=`<rect class="mark" x="${m}" y="${w}" width="${Math.max(1,l-2)}" height="${Math.max(.5,p-w)}" rx="2" fill="${U(d)}"><title>${O(`${f.name?f.name+" · ":""}${e.labels[v]}: ${j(h)}`)}</title></rect>`}))}else e.series.forEach((s,l)=>{const f=s.values.map((d,h)=>[a.left+i*(h+.5),a.y(d)]);o+=`<polyline fill="none" stroke="${U(l)}" stroke-width="2.5" stroke-linejoin="round" points="${f.map(d=>d.join(",")).join(" ")}"/>`,f.forEach(([d,h],v)=>o+=`<circle class="mark" cx="${d}" cy="${h}" r="4" fill="${U(l)}"><title>${O(`${s.name?s.name+" · ":""}${e.labels[v]}: ${j(s.values[v])}`)}</title></circle>`)});return xe(e.series.map(s=>s.name))+Q(o)}function In(e){const t=e.values.reduce((c,s)=>c+s,0),n=Xe/2,r=ne/2,a=ne/2-16;let i=-Math.PI/2,o="";return e.values.forEach((c,s)=>{if(c<=0)return;const l=c/t,f=i+l*2*Math.PI,d=`<title>${O(`${e.labels[s]}: ${j(c)} (${j(l*100)}%)`)}</title>`;if(l>=.9999)o+=`<circle class="mark" cx="${n}" cy="${r}" r="${a}" fill="${U(s)}">${d}</circle>`;else{const h=v=>`${n+a*Math.cos(v)} ${r+a*Math.sin(v)}`;o+=`<path class="mark" d="M ${n} ${r} L ${h(i)} A ${a} ${a} 0 ${l>.5?1:0} 1 ${h(f)} Z" fill="${U(s)}" stroke="var(--card)" stroke-width="2">${d}</path>`}if(l>=.06){const h=(i+f)/2;o+=`<text x="${n+a*.62*Math.cos(h)}" y="${r+a*.62*Math.sin(h)+4}" text-anchor="middle" style="fill:#fff;font-weight:600">${Math.round(l*100)}%</text>`}i=f}),xe(e.labels)+Q(o)}function Pn(e){const t=e.series.flatMap(o=>o.points),n=V(Math.min(...t.map(o=>o[0])),Math.max(...t.map(o=>o[0]))),r=V(Math.min(...t.map(o=>o[1])),Math.max(...t.map(o=>o[1]))),a=re(n,r,e.yLabel);let i=ie(a,r.values,n.values,e.xLabel,e.yLabel);return e.series.forEach((o,c)=>o.points.forEach(([s,l])=>i+=`<circle class="mark" cx="${a.x(s)}" cy="${a.y(l)}" r="4.5" fill="${U(c)}" fill-opacity="0.85"><title>${O(`${o.name?o.name+" · ":""}(${j(s)}, ${j(l)})`)}</title></circle>`)),xe(e.series.map(o=>o.name))+Q(i)}function Fn(e){const n=e.functions.map(d=>{let h=null;try{h=ct(d.expr)}catch{}return Array.from({length:481},(v,m)=>{const w=e.xMin+(e.xMax-e.xMin)*m/480,p=h?X(h,w):NaN;return[w,p]})});let r=e.yMin,a=e.yMax;if(r===void 0||a===void 0){const d=n.flat().map(v=>v[1]).filter(Number.isFinite).sort((v,m)=>v-m);r=d.length?d[Math.floor(d.length*.02)]:-1,a=d.length?d[Math.ceil(d.length*.98)-1]:1;const h=(a-r)*.08||1;r-=h,a+=h}const i=V(e.xMin,e.xMax),o=V(r,a),c=re({lo:e.xMin,hi:e.xMax},o,e.yLabel);let s=ie(c,o.values,i.values.filter(d=>d>=e.xMin-1e-9&&d<=e.xMax+1e-9),e.xLabel,e.yLabel);const l=o.hi-o.lo;n.forEach((d,h)=>{let v="",m=!1,w=null;for(const[p,u]of d){if(!(Number.isFinite(u)&&u>o.lo-l*3&&u<o.hi+l*3&&!(w!==null&&Math.abs(u-w)>l*1.5))){m=!1,w=Number.isFinite(u)?u:null;continue}const b=Math.min(Math.max(c.y(u),c.top-40),c.bottom+40);v+=`${m?"L":"M"} ${c.x(p).toFixed(1)} ${b.toFixed(1)} `,m=!0,w=u}s+=`<path d="${v}" fill="none" stroke="${U(h)}" stroke-width="2.5" stroke-linejoin="round"><title>${O(e.functions[h].name??`y = ${e.functions[h].expr}`)}</title></path>`});const f=`<clipPath id="sh-clip-${$e}"><rect x="${c.left}" y="${c.top}" width="${c.right-c.left}" height="${c.bottom-c.top}"/></clipPath>`;return s=s.replace(/<path d=/g,`<path clip-path="url(#sh-clip-${$e})" d=`),$e++,xe(e.functions.map(d=>d.name??`y = ${d.expr}`))+Q(f+s)}let $e=0;function qn(e,t){const[n,r,a]=t;switch(e){case"norm":return{d:i=>ht(i,n,r),p:i=>Be(i,n,r),q:i=>mt(i,n,r),discrete:!1};case"t":return{d:i=>Et(i,n),p:i=>He(i,n),q:i=>fe(i,n),discrete:!1};case"chisq":return{d:i=>Mt(i,n),p:i=>kt(i,n),q:i=>Se(i,n),discrete:!1,lo:0};case"f":return{d:i=>$t(i,n,r),p:i=>Ke(i,n,r),q:i=>_e(i,n,r),discrete:!1,lo:0};case"exp":return{d:i=>yt(i,n),p:i=>xt(i,n),q:i=>wt(i,n),discrete:!1,lo:0};case"gamma":return{d:i=>Re(i,n,r),p:i=>je(i,n,r),q:i=>de(i,n,r),discrete:!1,lo:0};case"unif":{const i=(r-n)*.15;return{d:o=>gt(o,n,r),p:o=>vt(o,n,r),q:o=>bt(o,n,r),discrete:!1,lo:n-i,hi:r+i}}case"binom":return{d:i=>Tt(i,n,r),p:i=>Ue(i,n,r),q:i=>St(i,n,r),discrete:!0,lo:0,hi:n};case"pois":return{d:i=>_t(i,n),p:i=>Ve(i,n),q:i=>De(i,n),discrete:!0,lo:0};case"geom":return{d:i=>Nt(i,n),p:i=>ze(i,n),q:i=>Ne(i,n),discrete:!0,lo:0};case"nbinom":return{d:i=>Ot(i,n,r),p:i=>Ye(i,n,r),q:i=>Oe(i,n,r),discrete:!0,lo:0};case"hyper":return{d:i=>pe(i,n,r,a),p:i=>Ge(i,n,r,a),q:i=>Ae(i,n,r,a),discrete:!0,lo:Math.max(0,a-r),hi:Math.min(a,n)}}return null}const Wn=(e,t)=>!!t?.some(n=>(n.from===void 0||e>=n.from-1e-9)&&(n.to===void 0||e<=n.to+1e-9));function Bn(e){const t=qn(e.dist,e.params);if(!t||e.params.some(u=>!Number.isFinite(u)))throw new Error(`can't draw ${e.dist}(${e.params.join(", ")})`);const n=e.show==="cdf";let r=e.xMin??t.lo??t.q(.001),a=e.xMax??t.hi??t.q(t.discrete?.999:.995);if(e.xMin===void 0&&t.lo===void 0&&!t.discrete&&(r=t.q(.005)),e.dist==="t"&&e.xMin===void 0){const u=Math.max(4,Math.abs(t.q(.995)));r=-u,a=e.xMax??u}a>r||(a=r+1);let i="";if(t.discrete){const u=Math.ceil(r),g=Math.floor(a),b=Array.from({length:Math.min(200,g-u+1)},(N,F)=>u+F),S=b.map(N=>n?t.p(N):t.d(N)),K=V(0,Math.max(...S,n?1:0)*1.05),C=re({lo:u-.6,hi:g+.6},K,e.yLabel),y=Math.max(1,Math.ceil(b.length/12));i+=ie(C,K.values,b.filter((N,F)=>F%y===0),e.xLabel,e.yLabel);const I=Math.max(2,Math.min(40,(C.right-C.left)/b.length*.7));return b.forEach((N,F)=>{const Ze=Wn(N,e.shade);i+=`<rect class="mark" x="${(C.x(N)-I/2).toFixed(1)}" y="${C.y(S[F]).toFixed(1)}" width="${I.toFixed(1)}" height="${Math.max(0,C.bottom-C.y(S[F])).toFixed(1)}" fill="${Ze?"var(--c2)":"var(--c1)"}" fill-opacity="${Ze?.95:.75}"><title>${O(`${n?"F":"P"}(${N}) = ${j(S[F])}`)}</title></rect>`}),Q(i)}const o=400,c=Array.from({length:o+1},(u,g)=>r+(a-r)*g/o),s=c.map(u=>n?t.p(u):t.d(u)),l=s.filter(Number.isFinite),f=[...l].sort((u,g)=>u-g),d=n?1:Math.min(Math.max(...l),(f[Math.floor(f.length*.98)]??1)*1.6),h=V(0,d*1.05),v=re({lo:r,hi:a},h,e.yLabel),m=V(r,a);i+=ie(v,h.values,m.values.filter(u=>u>=r-1e-9&&u<=a+1e-9),e.xLabel,e.yLabel);const w=u=>Math.min(Math.max(v.y(Number.isFinite(u)?u:h.hi),v.top),v.bottom);if(!n)for(const u of e.shade??[]){const g=Math.max(r,u.from??r),b=Math.min(a,u.to??a);if(!(b>g))continue;const S=Array.from({length:121},(C,y)=>g+(b-g)*y/120);let K=`M ${v.x(g).toFixed(1)} ${v.bottom} `;for(const C of S)K+=`L ${v.x(C).toFixed(1)} ${w(t.d(C)).toFixed(1)} `;K+=`L ${v.x(b).toFixed(1)} ${v.bottom} Z`,i+=`<path d="${K}" fill="var(--c2)" fill-opacity="0.45" stroke="none"><title>${O(`P{${u.from??"−∞"} < X < ${u.to??"∞"}} = ${j(t.p(u.to??1/0)-t.p(u.from??-1/0))}`)}</title></path>`}let p="";return c.forEach((u,g)=>p+=`${g?"L":"M"} ${v.x(u).toFixed(1)} ${w(s[g]).toFixed(1)} `),i+=`<path d="${p}" fill="none" stroke="var(--c1)" stroke-width="2.5" stroke-linejoin="round"/>`,Q(i)}const Q=e=>`<svg viewBox="0 0 ${Xe} ${ne}" role="img" xmlns="http://www.w3.org/2000/svg">${e}</svg>`;function fr(e,t){let n;try{n=e.kind==="pie"?In(e):e.kind==="scatter"?Pn(e):e.kind==="function"?Fn(e):e.kind==="distribution"?Bn(e):Cn(e)}catch(r){console.error("[chart]",r),n='<p class="text-sm text-destructive">Chart could not be drawn.</p>'}return`<figure class="sh-chart my-4 rounded-lg border border-border bg-card p-4" data-chart="${e.kind}">${n}${t?`<figcaption class="mt-2 text-sm text-muted-foreground">${O(t)}</figcaption>`:""}</figure>`}const Rn=`// 6.2: the SeisHub harness. It is put at the top of the student's page, which runs in a sandboxed iframe
// (opaque origin: no access to SeisHub, its cookies or storage). It is plain JavaScript, imported as text
// (runner.ts) and configured by window.__SH_CONFIG, set just before it.
//
//   preview: alert/confirm/prompt show a small notice inside the page (sandboxed pages can't open dialogs);
//            errors are reported to SeisHub so they can be shown under the preview.
//   test:    waits for the page to load, receives the steps of one test from SeisHub, runs them, and answers
//            with the result. Elements are found by their visible text (labels, button texts), the way a
//            person reads the page; what an action added is found from the DOM changes it caused.
(function () {
    "use strict";
    var cfg = window.__SH_CONFIG || {};
    try { delete window.__SH_CONFIG; } catch (e) { window.__SH_CONFIG = undefined; }
    var NONCE = cfg.nonce;
    var TEST = cfg.mode === "test";
    // Test pages run in a frame the student does not see; browsers pause animation frames there,
    // so they are driven by a timer instead (animations still run and finish).
    if (TEST) {
        var frameTimers = {};
        var nextFrame = 1;
        window.requestAnimationFrame = function (cb) {
            var id = nextFrame++;
            frameTimers[id] = setTimeout(function () { delete frameTimers[id]; cb(performance.now()); }, 16);
            return id;
        };
        window.cancelAnimationFrame = function (id) { clearTimeout(frameTimers[id]); delete frameTimers[id]; };
    }
    var parentWindow = window.parent;
    var post = function (data) {
        data.nonce = NONCE;
        try { parentWindow.postMessage(data, "*"); } catch (e) { /* the page is gone */ }
    };

    // --- Loop guard (loopGuard.ts puts __shLoop(id) into every loop condition) ---------------------------
    var loops = {};
    var LOOP_LIMIT = cfg.loopMs || 2000;
    window.__shLoop = function (id) {
        var now = performance.now();
        var s = loops[id];
        if (!s || now - s.last > 100) s = loops[id] = {start: now, last: now};
        s.last = now;
        if (now - s.start > LOOP_LIMIT) {
            s.start = now;
            throw new Error(cfg.loopMessage || "Infinite loop stopped");
        }
        return true;
    };

    // --- Same random numbers on every run (tests must be repeatable) ---------------------------------------
    var randomQueue = [];
    if (typeof cfg.seed === "number") {
        var seed = cfg.seed >>> 0;
        Math.random = function () {
            if (randomQueue.length) return randomQueue.shift();
            seed = (seed + 0x6D2B79F5) >>> 0;
            var t = seed;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    // --- fetch(): answers from the task (6.2 Pt2) ---------------------------------------------------------
    var mocks = Array.isArray(cfg.fetch) ? cfg.fetch : [];
    var pendingFetches = 0;
    var realFetch = window.fetch ? window.fetch.bind(window) : null;
    if (mocks.length || cfg.mode === "test") {
        window.fetch = function (input, init) {
            var url = typeof input === "string" ? input : (input && input.url) || String(input);
            var mock = null;
            for (var i = 0; i < mocks.length && !mock; i++) {
                var urls = [].concat(mocks[i].url);
                if (urls.some(function (u) { return url.indexOf(u) >= 0; })) mock = mocks[i];
            }
            if (!mock) {
                if (cfg.mode !== "test" && realFetch) return realFetch(input, init);
                return Promise.reject(new TypeError("Failed to fetch (in the tests only the task's URLs answer): " + url));
            }
            pendingFetches++;
            var body = mock.text !== undefined ? mock.text : JSON.stringify(mock.json);
            return new Promise(function (resolve) {
                setTimeout(function () {
                    pendingFetches--;
                    resolve(new Response(body, {status: mock.status || 200, headers: {"Content-Type": mock.text !== undefined ? "text/plain" : "application/json"}}));
                }, 20);
            });
        };
    }

    // --- Animations: anime.js calls, element.animate(), CSS animations and transitions (6.2 Pt2) ---------
    var animations = 0;
    var wrapAnime = function (lib) {
        if (typeof lib !== "function" || lib.__shWrapped) return lib;
        var wrapped = function () { animations++; return lib.apply(this, arguments); };
        Object.keys(lib).forEach(function (k) { wrapped[k] = lib[k]; });
        if (typeof lib.timeline === "function") wrapped.timeline = function () { animations++; return lib.timeline.apply(lib, arguments); };
        wrapped.__shWrapped = true;
        return wrapped;
    };
    var animeLib;
    try {
        Object.defineProperty(window, "anime", {configurable: true, enumerable: true,
            get: function () { return animeLib; }, set: function (v) { animeLib = wrapAnime(v); }});
    } catch (e) { /* the page defines it differently: animations are still seen through CSS and animate() */ }
    if (Element.prototype.animate) {
        var nativeAnimate = Element.prototype.animate;
        Element.prototype.animate = function () { animations++; return nativeAnimate.apply(this, arguments); };
    }
    // Hand-made animations: the page keeps changing an element's look from a timer
    // (transform, opacity, size, position): three changes within two seconds count as one animation.
    var MOVING = /(^|;)\\s*(transform|opacity|scale|rotate|translate|width|height|left|top|right|bottom|margin[a-z-]*|font-size)\\s*:/i;
    var movingProps = function (css) {
        return String(css || "").split(";").filter(function (d) { return MOVING.test(d); }).map(function (d) { return d.replace(/\\s+/g, ""); }).sort().join(";");
    };
    var styleChanges = new WeakMap();
    var lastStyleMove = 0;
    new MutationObserver(function (records) {
        var now = Date.now();
        records.forEach(function (r) {
            var before = movingProps(r.oldValue);
            var after = movingProps(r.target.getAttribute("style"));
            if (before === after) return;
            var seen = (styleChanges.get(r.target) || []).filter(function (t) { return now - t < 2000; });
            seen.push(now);
            lastStyleMove = now;
            if (seen.length === 3) animations++;
            styleChanges.set(r.target, seen.length >= 3 ? [] : seen);
        });
    }).observe(document.documentElement, {attributes: true, attributeFilter: ["style"], attributeOldValue: true, subtree: true});
    ["animationstart", "transitionstart"].forEach(function (type) {
        document.addEventListener(type, function () { animations++; }, true);
    });

    // --- Dialogs and errors ---------------------------------------------------------------------------
    var alerts = [];
    var errors = [];
    var toastBox = null;
    var toast = function (text, kind) {
        if (TEST || !document.body) return;
        if (!toastBox) {
            toastBox = document.createElement("div");
            toastBox.setAttribute("data-seishub-toast", "");
            toastBox.style.cssText = "position:fixed;right:8px;bottom:8px;z-index:2147483647;display:flex;flex-direction:column;gap:6px;max-width:min(360px,90vw);font:13px/1.4 system-ui,sans-serif;pointer-events:none";
            document.body.appendChild(toastBox);
        }
        var note = document.createElement("div");
        note.style.cssText = "padding:8px 10px;border-radius:6px;box-shadow:0 2px 8px rgba(0,0,0,.25);white-space:pre-wrap;word-break:break-word;" +
            (kind === "error" ? "background:#fee2e2;color:#7f1d1d;border:1px solid #fca5a5" : "background:#1f2937;color:#fff");
        note.textContent = text;
        toastBox.appendChild(note);
        setTimeout(function () { note.remove(); }, kind === "error" ? 8000 : 4000);
    };
    window.alert = function (message) {
        var text = message === undefined ? "" : String(message);
        alerts.push(text);
        toast((cfg.alertLabel || "alert") + ": " + text);
    };
    window.confirm = function (message) {
        alerts.push(message === undefined ? "" : String(message));
        toast((cfg.confirmLabel || "confirm") + ": " + String(message));
        return true;
    };
    window.prompt = function (message, value) {
        alerts.push(message === undefined ? "" : String(message));
        return value === undefined ? "" : String(value);
    };
    window.print = function () {};
    window.open = function () { return null; };
    var describeError = function (message, line) {
        var text = String(message || "Error").replace(/^Uncaught\\s+/, "");
        return line ? text + " (line " + line + ")" : text;
    };
    window.addEventListener("error", function (event) {
        var text = describeError(event.message || (event.error && event.error.message), event.lineno);
        errors.push(text);
        if (!TEST) post({type: "preview-error", message: text});
    });
    window.addEventListener("unhandledrejection", function (event) {
        var reason = event.reason;
        var text = describeError(reason && reason.message ? reason.message : String(reason));
        errors.push(text);
        if (!TEST) post({type: "preview-error", message: text});
    });
    // Links and forms must not take the page away. A form's own submit handlers run first; this listener on the
    // window comes last and only stops the navigation.
    window.addEventListener("submit", function (event) { event.preventDefault(); });
    document.addEventListener("click", function (event) {
        var link = event.target && event.target.closest ? event.target.closest("a[href]") : null;
        if (link && !/^#/.test(link.getAttribute("href") || "") && !/^javascript:/i.test(link.getAttribute("href") || "")) event.preventDefault();
    }, true);

    if (!TEST) return;

    // --- Test mode -------------------------------------------------------------------------------------
    var sleep = function (ms) { return new Promise(function (resolve) { setTimeout(resolve, ms); }); };
    // Cyrillic and Latin letters that look the same compare as the same ("Eдрилица" typed with a Latin E).
    var SAME = {"а": "a", "е": "e", "о": "o", "р": "p", "с": "c", "у": "y", "х": "x", "і": "i", "ј": "j", "ѕ": "s", "к": "k", "м": "m", "т": "t", "в": "b", "н": "h"};
    var norm = function (s) {
        return String(s == null ? "" : s).replace(/[\\s\\u00a0]+/g, " ").trim().toLowerCase().replace(/[\\s:*.!?]+$/, "").trim()
            .replace(/[аеорсухіјѕкмтвн]/g, function (c) { return SAME[c]; });
    };
    var list = function (x) { return (Array.isArray(x) ? x : [x]).map(norm).filter(function (s) { return s !== ""; }); };
    var letters = function (s) { return String(s).replace(/[^\\p{L}]+/gu, "").toLowerCase(); };
    var visible = function (el) {
        if (!el || !el.isConnected) return false;
        if (el.getClientRects().length === 0) return false;
        var style = getComputedStyle(el);
        return style.visibility !== "hidden" && style.visibility !== "collapse" && Number(style.opacity) !== 0;
    };
    var docOrder = function (a, b) {
        if (a === b) return 0;
        return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    };
    var describe = function (target) {
        if (typeof target === "string") return target;
        if (Array.isArray(target)) return target[0];
        if (!target) return "?";
        if (target.text !== undefined) return Array.isArray(target.text) ? target.text[0] : target.text;
        if (target.selector) return target.selector;
        return "#" + ((target.index || 0) + 1);
    };
    var targetOf = function (t) { return typeof t === "string" || Array.isArray(t) ? {text: t} : (t || {}); };
    /** 3: same text, 2: starts with it, 1: contains it, 0: no. */
    var score = function (have, wants) {
        var h = norm(have);
        if (!h) return 0;
        var best = 0;
        for (var i = 0; i < wants.length; i++) {
            var w = wants[i];
            if (h === w) return 3;
            if (h.indexOf(w) === 0) best = Math.max(best, 2);
            else if (h.length <= w.length * 3 + 10 && h.indexOf(w) > 0) best = Math.max(best, 1);
        }
        return best;
    };

    // Entries: what actions add to the page (rows, list items, cards). Tracked from the DOM changes.
    var entries = [];
    var filled = [];
    var since = {alerts: 0, added: [], messages: [], animations: 0};
    var entrySelector = null;
    var pending = [];
    var observer = new MutationObserver(function (records) { pending.push.apply(pending, records); });
    observer.observe(document.documentElement, {childList: true, subtree: true, characterData: true, characterDataOldValue: true, attributes: true, attributeFilter: ["style", "class", "hidden"]});

    var entryOf = function (node) {
        for (var i = 0; i < entries.length; i++) if (!entries[i].removed && entries[i].node.contains(node)) return entries[i];
        return null;
    };
    var isEntryCandidate = function (el) {
        if (entrySelector) return el.matches(entrySelector);
        var tag = el.tagName;
        if (/^(SCRIPT|STYLE|BR|HR|LINK|META|TEMPLATE|OPTION|INPUT|SELECT|TEXTAREA|BUTTON)$/.test(tag)) return false;
        if (el.hasAttribute("data-seishub-toast")) return false;
        var text = norm(el.textContent);
        if (tag === "TR") return !!el.querySelector("td") || (!el.querySelector("th") && text !== "");
        if (tag === "LI") return true;
        if (!text && !el.querySelector("img,canvas,svg")) return false;
        // A filled value marks the new element as an entry, except short numbers ("30" could be anything).
        for (var i = 0; i < filled.length; i++) if (!/^\\d{1,2}$/.test(filled[i]) && text.indexOf(filled[i]) >= 0) return true;
        var parent = el.parentElement;
        if (parent) for (var j = 0; j < entries.length; j++) if (!entries[j].removed && entries[j].node.parentElement === parent) return true;
        return false;
    };
    var process = function () {
        var records = pending.concat(observer.takeRecords());
        pending = [];
        if (!records.length) return;
        var added = [];
        var removed = [];
        var touched = [];
        var oldText = new Map();
        var removedTexts = new Set();
        records.forEach(function (r) {
            if (r.type === "childList") {
                r.addedNodes.forEach(function (n) {
                    added.push(n);
                    if (n.nodeType === 3 && r.target.nodeType === 1) touched.push(r.target);
                });
                r.removedNodes.forEach(function (n) {
                    removed.push(n);
                    if (n.nodeType === 1) removedTexts.add(norm(n.textContent));
                    if (r.target.nodeType === 1) oldText.set(r.target, (oldText.get(r.target) || "") + (n.textContent || ""));
                });
            } else if (r.type === "characterData") {
                var holder = r.target.parentElement;
                if (holder) {
                    touched.push(holder);
                    if (!oldText.has(holder)) oldText.set(holder, (holder.textContent || "").replace(r.target.data, r.oldValue || ""));
                }
            } else if (r.type === "attributes" && r.target.nodeType === 1) {
                touched.push(r.target);
            }
        });
        // Entries that were taken off the page.
        var removedEntries = entries.filter(function (e) { return !e.removed && !e.node.isConnected; });
        // New top-level elements (not inside another new element or an existing entry).
        var addedSet = new Set(added.filter(function (n) { return n.nodeType === 1 && n.isConnected; }));
        var tops = [];
        addedSet.forEach(function (n) {
            for (var p = n.parentElement; p; p = p.parentElement) if (addedSet.has(p)) return;
            if (entryOf(n)) return;
            tops.push(n);
        });
        tops.sort(docOrder);
        tops.forEach(function (n) {
            if (!isEntryCandidate(n)) {
                touched.push(n);
                // An entry can be a wrapper's children: <tbody> rebuilt with rows, <div> with cards.
                var kids = Array.prototype.filter.call(n.children || [], function (c) { return c.tagName === "TR" || c.tagName === "LI"; });
                if (!kids.length) return;
                kids.forEach(function (c) { add(c); });
                return;
            }
            add(n);
        });
        function add(n) {
            var key = n.tagName + "|" + norm(n.textContent);
            for (var i = 0; i < removedEntries.length; i++) {
                var old = removedEntries[i];
                if (old.key === key) { // the page drew the same entry again (lists rebuilt on every change)
                    old.node = n;
                    removedEntries.splice(i, 1);
                    return;
                }
            }
            var entry = {node: n, key: key, removed: false};
            entries.push(entry);
            since.added.push(entry);
        }
        removedEntries.forEach(function (e) { if (!e.node.isConnected) e.removed = true; });
        entries.forEach(function (e) { if (!e.removed) e.key = e.node.tagName + "|" + norm(e.node.textContent); });
        // Messages: new text with letters outside the entries (a counter changing its digits isn't one).
        var seen = new Set();
        touched.forEach(function (el) {
            if (seen.has(el) || !el.isConnected) return;
            seen.add(el);
            // Table structure (a header row shown) and forms aren't messages.
            if (/^(SCRIPT|STYLE|HTML|BODY|HEAD|SELECT|OPTION|TEXTAREA|INPUT|TABLE|THEAD|TBODY|TFOOT|TR|TH|FORM|UL|OL)$/.test(el.tagName)) return;
            if (el.querySelector("input,select,textarea,button,table")) return;
            if (entryOf(el) || el.closest("[data-seishub-toast]")) return;
            if (entries.some(function (e) { return !e.removed && el.contains(e.node); })) return;
            var text = (el.innerText || el.textContent || "").trim();
            if (!text || !/\\p{L}/u.test(text) || text.length > 400 || !visible(el)) return;
            // The same element drawn again (a list rebuilt from scratch) isn't new.
            if (addedSet.has(el) && removedTexts.has(norm(el.textContent))) return;
            var before = oldText.has(el) ? oldText.get(el) : null;
            if (before !== null && before.trim() !== text && letters(before) === letters(text)) return;
            // A counter that appears with the first item ("Active items: 1") isn't a message either.
            if (since.added.length && /^[^\\d]{1,80}?-?\\d+(?:[.,]\\d+)?\\s*\\S{0,3}$/u.test(text)) return;
            since.messages.push(text);
        });
    };
    var entryAt = function (index) {
        var i = index < 0 ? entries.length + index : index;
        return entries[i] || null;
    };
    var CONTROL = "input,select,textarea";
    /** The page's shown text, without charts (their axis labels would repeat the data) and hidden parts. */
    var shownText = function () {
        var out = [];
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        var n;
        while ((n = walker.nextNode())) {
            var el = n.parentElement;
            if (!el || !n.data.trim()) continue;
            if (el.closest("svg,script,style,.js-plotly-plot,[data-seishub-toast],option,select,textarea")) continue;
            if (!visible(el)) continue;
            out.push(n.data);
        }
        return norm(out.join(" "));
    };
    var isField = function (el) { return el.matches(CONTROL) && !/^(hidden|button|submit|reset|image)$/i.test(el.type || ""); };
    var ownText = function (el) {
        if (!el.querySelector(CONTROL + ",button")) return el.textContent || "";
        var s = "";
        el.childNodes.forEach(function (c) { if (c.nodeType === 3) s += c.data; });
        return s;
    };
    var following = function (el, accept) {
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
        walker.currentNode = el;
        var n;
        while ((n = walker.nextNode())) {
            if (el.contains(n)) continue;
            if (accept(n)) return n;
        }
        return null;
    };
    var scopeOf = function (t) {
        if (t.entry === undefined) return {root: document.body};
        var e = entryAt(t.entry);
        if (!e || e.removed) return {missing: true};
        return {root: e.node};
    };
    var textBeside = function (node, forward) {
        var n = forward ? node.nextSibling : node.previousSibling;
        while (n && n.nodeType === 3 && !n.data.trim()) n = forward ? n.nextSibling : n.previousSibling;
        if (!n) return null;
        if (n.nodeType === 3) return n.data;
        if (n.nodeType === 1 && !n.matches(CONTROL) && !n.querySelector(CONTROL)) return n.textContent;
        return null;
    };
    /**
     * The text that names a radio button or checkbox: its <label for>, the label around it, or the text beside it.
     * Beside: after it ("○ Yes ○ No") when the last one of its row has text after it, otherwise before it ("Yes ○ No ○").
     */
    var choiceLabel = function (c) {
        if (c.id) {
            var forLabel = document.querySelector("label[for=\\"" + (window.CSS && CSS.escape ? CSS.escape(c.id) : c.id) + "\\"]");
            if (forLabel) return forLabel.textContent;
        }
        var around = c.closest("label");
        if (around) return around.textContent;
        var row = Array.prototype.filter.call(c.parentNode ? c.parentNode.children : [], function (x) { return x.matches && x.matches("input[type=radio],input[type=checkbox]"); });
        var last = row[row.length - 1];
        var after = last ? textBeside(last, true) !== null : true;
        return textBeside(c, after) || "";
    };
    var findField = function (target, kind) {
        var t = targetOf(target);
        var scope = scopeOf(t);
        if (scope.missing) return null;
        var root = scope.root;
        var fits = function (el) {
            if (!isField(el)) return false;
            if (kind === "check") return /^(radio|checkbox)$/i.test(el.type);
            if (kind === "select") return el.tagName === "SELECT";
            if (kind === "fill") return !/^(radio|checkbox)$/i.test(el.type);
            return true;
        };
        if (t.selector) {
            var found = root.querySelector(t.selector);
            return found && fits(found) ? found : null;
        }
        var controls = Array.prototype.filter.call(root.querySelectorAll(CONTROL), fits);
        if (t.text !== undefined) {
            var wants = list(t.text);
            var best = null;
            var bestScore = 0;
            var consider = function (el, s) {
                if (!el || !fits(el) || s <= 0) return;
                var bonus = visible(el) ? 0.5 : 0;
                if (s + bonus > bestScore) { best = el; bestScore = s + bonus; }
            };
            controls.forEach(function (c) {
                consider(c, Math.max(score(c.getAttribute("aria-label"), wants), score(c.getAttribute("placeholder"), wants)) - 0.1);
                if (/^(radio|checkbox)$/i.test(c.type)) {
                    consider(c, score(c.value, wants) - 0.2);
                    consider(c, score(choiceLabel(c), wants) + 0.2);
                }
            });
            var labels = root.querySelectorAll("label,span,div,p,td,th,b,strong,i,em,li,dt,font,h1,h2,h3,h4,h5,h6,legend");
            Array.prototype.forEach.call(labels, function (el) {
                if (entryOf(el) && t.entry === undefined) return;
                // A radio's or checkbox's own label is read next to it (choiceLabel), not as "the next field".
                if (kind === "check" && !(el.tagName === "LABEL" && (el.htmlFor || el.querySelector(CONTROL)))) return;
                var s = score(ownText(el), wants);
                if (!s) return;
                var control = null;
                if (el.tagName === "LABEL" && el.htmlFor) control = document.getElementById(el.htmlFor);
                if (!control) control = el.querySelector(CONTROL);
                if (!control || !fits(control)) control = following(el, function (n) { return n.matches(CONTROL) && fits(n); });
                if (control && root.contains(control)) consider(control, s);
            });
            if (best) return best;
        }
        if (t.index !== undefined) {
            var shown = controls.filter(visible);
            return shown[t.index] || null;
        }
        return null;
    };
    var BUTTON = "button,input[type=button],input[type=submit],input[type=reset],a,[onclick],[role=button]";
    var buttonText = function (el) { return el.tagName === "INPUT" ? el.value : (el.textContent || el.getAttribute("aria-label") || el.title || ""); };
    var findButton = function (target) {
        var t = targetOf(target);
        var scope = scopeOf(t);
        if (scope.missing) return null;
        var root = scope.root;
        if (t.selector) return root.querySelector(t.selector);
        var buttons = Array.prototype.slice.call(root.querySelectorAll(BUTTON));
        if (t.entry === undefined) buttons = buttons.filter(function (b) { return !entryOf(b); });
        if (t.text !== undefined) {
            var wants = list(t.text);
            var best = null;
            var bestScore = 0;
            buttons.forEach(function (b) {
                var s = score(buttonText(b), wants);
                if (s && visible(b)) s += 0.5;
                if (/^(BUTTON|INPUT)$/.test(b.tagName)) s += 0.25;
                if (s > bestScore) { best = b; bestScore = s; }
            });
            if (best && bestScore >= 1) return best;
        }
        if (t.index !== undefined) return buttons.filter(visible)[t.index] || null;
        return null;
    };
    /** What a click step clicks: a button, else (6.2 Pt2) any shown element with that text, or an entry itself. */
    var findClickable = function (target) {
        var button = findButton(target);
        if (button) return button;
        var t = targetOf(target);
        if (t.entry !== undefined && t.text === undefined && t.selector === undefined && t.index === undefined) {
            var e = entryAt(t.entry);
            return e && !e.removed ? e.node : null;
        }
        if (t.text === undefined) return null;
        var scope = scopeOf(t);
        if (scope.missing) return null;
        var wants = list(t.text);
        var best = null;
        var bestScore = 0;
        Array.prototype.forEach.call(scope.root.querySelectorAll("*"), function (el) {
            if (/^(SCRIPT|STYLE|OPTION|SELECT|HTML|BODY)$/.test(el.tagName) || el.closest("svg,.js-plotly-plot") || !visible(el)) return;
            var s = score(ownText(el) || el.getAttribute("alt") || el.getAttribute("title") || "", wants);
            if (s > bestScore) { best = el; bestScore = s; }
        });
        return bestScore >= 2 ? best : null;
    };
    var findAny = function (target) {
        var t = targetOf(target);
        var field = findField(target, "any");
        if (field) return field;
        var button = findButton(target);
        if (button) return button;
        if (t.text === undefined) return null;
        var wants = list(t.text);
        var best = null;
        var bestScore = 0;
        Array.prototype.forEach.call(document.body.querySelectorAll("*"), function (el) {
            if (/^(SCRIPT|STYLE|OPTION)$/.test(el.tagName)) return;
            var s = score(ownText(el), wants);
            if (s > bestScore) { best = el; bestScore = s; }
        });
        return best;
    };
    var fieldValue = function (el) {
        if (el.tagName === "SELECT") {
            var o = el.options[el.selectedIndex];
            return o ? [o.value, o.text] : [""];
        }
        return [el.value];
    };

    // Colors: compared by family (lightgreen and green are both "green"), as people name them.
    var parseColor = function (css) {
        var m = /rgba?\\(([^)]+)\\)/.exec(css || "");
        if (!m) return null;
        var p = m[1].split(/[\\s,/]+/).filter(Boolean).map(Number);
        if (p.length >= 4 && p[3] === 0) return null;
        return p.slice(0, 3);
    };
    var family = function (rgb) {
        if (!rgb) return "none";
        var r = rgb[0] / 255, g = rgb[1] / 255, b = rgb[2] / 255;
        var max = Math.max(r, g, b), min = Math.min(r, g, b);
        var l = (max + min) / 2;
        var d = max - min;
        var s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
        if (s < 0.15 || d < 0.08) return l > 0.9 ? "white" : l < 0.15 ? "black" : "gray";
        var h;
        if (max === r) h = ((g - b) / d) % 6;
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h = (h * 60 + 360) % 360;
        if (h >= 345 || h < 15) return l >= 0.8 ? "pink" : "red";
        if (h < 40) return "orange";
        if (h < 70) return "yellow";
        if (h < 170) return "green";
        if (h < 260) return "blue";
        if (h < 290) return "purple";
        return "pink";
    };
    var backgroundOf = function (el) {
        var own = parseColor(getComputedStyle(el).backgroundColor);
        if (own) return family(own);
        var counts = {};
        var best = "none";
        Array.prototype.forEach.call(el.children, function (c) {
            if (/^(BUTTON|INPUT|SELECT|TEXTAREA)$/.test(c.tagName)) return;
            var f = family(parseColor(getComputedStyle(c).backgroundColor));
            if (f === "none") return;
            counts[f] = (counts[f] || 0) + 1;
            if (best === "none" || counts[f] > counts[best]) best = f;
        });
        if (best !== "none") return best;
        // A card colored from its wrapper (the entry is the content of a colored box).
        var parent = el.parentElement;
        if (parent && parent.children.length === 1) {
            var pf = family(parseColor(getComputedStyle(parent).backgroundColor));
            if (pf !== "none" && pf !== "white") return pf;
        }
        return "none";
    };
    var hasBorder = function (el) {
        var bordered = function (n) {
            if (/^(BUTTON|INPUT|SELECT|TEXTAREA)$/.test(n.tagName)) return false;
            var st = getComputedStyle(n);
            return ["Top", "Right", "Bottom", "Left"].some(function (side) {
                return parseFloat(st["border" + side + "Width"]) > 0 && st["border" + side + "Style"] !== "none" && st["border" + side + "Style"] !== "hidden";
            }) || (st.outlineStyle !== "none" && parseFloat(st.outlineWidth) > 0);
        };
        if (bordered(el)) return true;
        var all = el.querySelectorAll("*");
        for (var i = 0; i < all.length; i++) {
            // A box inside the entry that holds most of it (e.g. <li><div style="border">...</div></li>).
            if (bordered(all[i]) && all[i].textContent.length >= el.textContent.length * 0.6) return true;
        }
        return false;
    };
    var headingBefore = function (el) {
        var table = el.closest("table");
        if (table && table.caption && norm(table.caption.textContent)) return table.caption.textContent;
        var box = table || el.parentElement;
        for (var node = box; node && node !== document.body; node = node.parentElement) {
            for (var prev = node.previousElementSibling; prev; prev = prev.previousElementSibling) {
                if (/^(SCRIPT|STYLE)$/.test(prev.tagName)) continue;
                if (prev.querySelector && prev.querySelector("table,ul,ol") && !/^H[1-6]$/.test(prev.tagName)) continue;
                var text = (prev.innerText || prev.textContent || "").trim();
                if (text) return text;
            }
        }
        return "";
    };
    var numberAfter = function (text, label) {
        var t = norm(text);
        var i = t.indexOf(label);
        if (i < 0) return null;
        var m = /-?\\d+(?:[.,]\\d+)?/.exec(t.slice(i + label.length));
        return m ? Number(m[0].replace(",", ".")) : null;
    };
    var findCounter = function (labelText) {
        var wants = list(labelText);
        var candidates = [];
        Array.prototype.forEach.call(document.body.querySelectorAll("*"), function (el) {
            if (/^(SCRIPT|STYLE|OPTION|SELECT|TEXTAREA)$/.test(el.tagName) || entryOf(el)) return;
            var text = norm(el.textContent);
            if (wants.some(function (w) { return text.indexOf(w) >= 0; })) candidates.push(el);
        });
        // The innermost element with the label; if the number isn't in it, it's in what follows it.
        candidates = candidates.filter(function (el) { return !candidates.some(function (o) { return o !== el && el.contains(o); }); });
        for (var i = 0; i < candidates.length; i++) {
            var el = candidates[i];
            for (var w = 0; w < wants.length; w++) {
                for (var node = el; node && node !== document.body; node = node.parentElement) {
                    var n = numberAfter(node.textContent, wants[w]);
                    if (n !== null) return n;
                    var next = node.nextElementSibling;
                    if (next) {
                        var m = /-?\\d+(?:[.,]\\d+)?/.exec(next.textContent || "");
                        if (m && norm(node.textContent).indexOf(wants[w]) >= 0) return Number(m[0].replace(",", "."));
                    }
                }
            }
        }
        return null;
    };

    var fire = function (el, type) {
        el.dispatchEvent(new Event(type, {bubbles: true}));
    };
    var fail = function (code, params) { return {ok: false, code: code, params: params || {}}; };
    var OK = {ok: true};
    // Busy: data still loading or something still moving (a person would wait for it).
    var busy = function () { return pendingFetches > 0 || busyAnimating(); };
    var busyAnimating = function () {
        if (animeLib && animeLib.running && animeLib.running.some(function (a) { return !a.paused && !a.completed && a.loop !== true && a.duration < 60000; })) return true;
        if (typeof document.getAnimations === "function") return document.getAnimations().some(function (a) {
            var timing = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : null;
            return a.playState === "running" && timing && isFinite(timing.endTime) && timing.endTime < 60000;
        });
        return false;
    };
    var settle = async function (maxWait) {
        await sleep(cfg.settleMs || 40);
        for (var waited = 0; busy() && waited < (maxWait || 2500); waited += 25) await sleep(25);
        if (waited) await sleep(60);
        process();
    };

    var actions = {
        fill: function (step) {
            var el = findField(step.fill, "fill");
            if (!el) {
                var sel = findField(step.fill, "select");
                if (sel) return actions.select({select: step.fill, value: step.value});
                return fail("not_found_field", {target: describe(step.fill)});
            }
            el.focus();
            el.value = step.value;
            fire(el, "input");
            fire(el, "change");
            if (norm(step.value).length >= 2) filled.push(norm(step.value));
            return OK;
        },
        select: function (step) {
            var el = findField(step.select, "select");
            if (!el) return fail("not_found_field", {target: describe(step.select)});
            var wants = Array.isArray(step.value) ? step.value.map(norm) : [norm(step.value)];
            var want = wants[0];
            var index = -1;
            for (var i = 0; i < el.options.length && index < 0; i++) {
                var o = el.options[i];
                if (wants.indexOf(norm(o.value)) >= 0 || wants.indexOf(norm(o.text)) >= 0) index = i;
            }
            if (index < 0) return fail("option_missing", {target: describe(step.select), value: Array.isArray(step.value) ? step.value[0] : step.value});
            el.selectedIndex = index;
            fire(el, "input");
            fire(el, "change");
            if (want.length >= 2) filled.push(want);
            return OK;
        },
        check: function (step) {
            var el = findField(step.check, "check");
            if (!el) return fail("not_found_field", {target: describe(step.check)});
            if (!el.checked) el.click();
            return OK;
        },
        click: function (step) {
            var el = findClickable(step.click);
            if (!el) return fail("not_found_button", {target: describe(step.click)});
            since = {alerts: alerts.length, added: [], messages: [], animations: animations};
            el.click();
            return OK;
        },
        wait: function () { return OK; },
        random: function (step) {
            randomQueue = step.random.slice();
            return OK;
        },
    };

    var expectations = function (e) {
        if (e.message !== undefined) {
            var shown = alerts.slice(since.alerts).concat(since.messages);
            if (e.message) {
                if (!shown.length) return fail("message_expected");
                if (e.text && !shown.some(function (m) { return norm(m).indexOf(norm(e.text)) >= 0; })) return fail("message_text", {text: e.text, got: shown[0]});
            } else if (shown.length) return fail("message_unexpected", {got: shown[0]});
            return OK;
        }
        if (e.added !== undefined) {
            var added = since.added.filter(function (x) { return !x.removed; }).length;
            var firstNew = since.added.filter(function (x) { return !x.removed; })[0];
            return added === e.added ? OK : fail("added", {expected: e.added, got: added, found: firstNew ? firstNew.node.tagName.toLowerCase() + ": " + norm(firstNew.node.textContent).slice(0, 60) : ""});
        }
        if (e.entries !== undefined) {
            var now = entries.filter(function (x) { return !x.removed; }).length;
            return now === e.entries ? OK : fail("entries", {expected: e.entries, got: now});
        }
        if (e.entry !== undefined) {
            var entry = entryAt(e.entry);
            var label = e.entry < 0 ? "last" : String(e.entry + 1);
            if (!entry) return fail("entry_missing", {entry: label});
            if (e.removed !== undefined) {
                if (e.removed !== entry.removed) return fail(e.removed ? "entry_not_removed" : "entry_removed", {entry: label});
                if (e.removed) return OK;
            } else if (entry.removed) return fail("entry_removed", {entry: label});
            var text = norm(entry.node.innerText || entry.node.textContent);
            var missing = (e.contains || []).filter(function (c) { return text.indexOf(norm(c)) < 0; });
            if (missing.length) return fail("entry_text", {entry: label, text: missing[0], got: text.slice(0, 120)});
            var unwanted = (e.notContains || []).filter(function (c) { return text.indexOf(norm(c)) >= 0; });
            if (unwanted.length) return fail("entry_text_unwanted", {entry: label, text: unwanted[0]});
            if (e.color !== undefined) {
                var got = backgroundOf(entry.node);
                var ok = (Array.isArray(e.color) ? e.color : [e.color]);
                if (ok.indexOf(got) < 0) return fail("entry_color", {entry: label, expected: ok.join("/"), got: got});
            }
            if (e.border !== undefined && hasBorder(entry.node) !== e.border) return fail(e.border ? "entry_border" : "entry_no_border", {entry: label});
            // The heading must start with the text ("Used items" isn't "Unused items").
            if (e.under !== undefined && score(headingBefore(entry.node), list(e.under)) < 2) return fail("entry_under", {entry: label, text: Array.isArray(e.under) ? e.under[0] : e.under});
            return OK;
        }
        if (e.button !== undefined) {
            var button = findButton(e.button);
            var present = !!button && visible(button);
            if (e.present !== undefined && present !== e.present) return fail(e.present ? "button_missing" : "button_present", {target: describe(e.button)});
            if (e.disabled !== undefined) {
                if (!button) return fail("button_missing", {target: describe(e.button)});
                var disabled = !!button.disabled || button.getAttribute("aria-disabled") === "true";
                if (disabled !== e.disabled) return fail(e.disabled ? "button_enabled" : "button_disabled", {target: describe(e.button)});
            }
            return OK;
        }
        if (e.field !== undefined) {
            var field = findField(e.field, "any");
            if (!field) return fail("not_found_field", {target: describe(e.field)});
            var values = fieldValue(field);
            if (!values.some(function (v) { return norm(v) === norm(e.value); })) return fail("field_value", {target: describe(e.field), expected: e.value, got: values[values.length - 1]});
            return OK;
        }
        if (e.counter !== undefined) {
            var n = findCounter(e.counter);
            if (n === null) return fail("counter_missing", {target: describe(e.counter)});
            return Math.abs(n - e.equals) < 1e-9 ? OK : fail("counter", {target: describe(e.counter), expected: e.equals, got: n});
        }
        if (e.text !== undefined) {
            var page = shownText();
            var has = list(e.text).some(function (w) { return page.indexOf(w) >= 0; });
            return has === (e.present !== false) ? OK : fail(has ? "text_present" : "text_missing", {text: Array.isArray(e.text) ? e.text[0] : e.text});
        }
        if (e.visible !== undefined) {
            var el = findAny(e.visible);
            var shownNow = !!el && visible(el);
            return shownNow === e.equals ? OK : fail(e.equals ? "hidden" : "shown", {target: describe(e.visible)});
        }
        if (e.order !== undefined) {
            var pageText = shownText();
            var from = 0;
            for (var k = 0; k < e.order.length; k++) {
                var options = list(e.order[k]);
                var at = -1;
                options.forEach(function (o) { var i = pageText.indexOf(o, from); if (i >= 0 && (at < 0 || i < at)) at = i; });
                if (at < 0) return fail("order", {text: Array.isArray(e.order[k]) ? e.order[k][0] : e.order[k], after: k ? (Array.isArray(e.order[k - 1]) ? e.order[k - 1][0] : e.order[k - 1]) : ""});
                from = at + 1;
            }
            return OK;
        }
        if (e.animation !== undefined) {
            if (e.animation === "running") {
                // Still moving right now (a pulse that lasts a few seconds), not just an animation that already ended.
                var running = Date.now() - lastStyleMove < 400 || busyAnimating();
                return running ? OK : fail("animation_stopped");
            }
            var moved = animations - since.animations > 0 || (typeof document.getAnimations === "function" && document.getAnimations().length > 0);
            return moved === e.animation ? OK : fail(e.animation ? "animation_missing" : "animation_unexpected");
        }
        if (e.chart !== undefined) {
            var found = chartMatch(e.chart);
            var wantChart = e.present !== false;
            if (found.ok === wantChart) return OK;
            return fail(wantChart ? (found.charts ? "chart_values" : "chart_missing") : "chart_present", {type: e.chart.type, got: found.got || ""});
        }
        return fail("bad_step");
    };

    // Plotly charts (6.2 Pt2): every graph div keeps its traces in gd.data.
    var kindOf = function (trace) {
        var type = trace.type || "scatter";
        if (type === "bar") return "bar";
        if (type === "pie") return "pie";
        if (type === "scatter" || type === "scattergl") {
            var mode = trace.mode || "lines+markers";
            if (mode.indexOf("lines") >= 0) return "line";
            if (trace.marker && Array.isArray(trace.marker.size)) return "bubble";
            return "scatter";
        }
        return type;
    };
    var arr = function (v) { return Array.isArray(v) ? v : v && typeof v.length === "number" ? Array.prototype.slice.call(v) : []; };
    var sameNumbers = function (a, b, tol) {
        if (a.length !== b.length) return false;
        for (var i = 0; i < a.length; i++) {
            var x = Number(a[i]), y = Number(b[i]);
            if (!(Math.abs(x - y) <= tol * Math.max(1, Math.abs(y)))) return false;
        }
        return true;
    };
    var chartMatch = function (want) {
        var graphs = Array.prototype.filter.call(document.querySelectorAll(".js-plotly-plot"), function (g) { return Array.isArray(g.data); });
        var tol = want.tolerance === undefined ? 0.001 : want.tolerance;
        var ordered = want.ordered !== false;
        var keysWanted = want.type === "pie" ? want.labels : want.x;
        var numsWanted = want.type === "pie" ? want.values : want.y;
        var got = "";
        var candidates = [];
        graphs.forEach(function (g) {
            var byKind = {};
            g.data.forEach(function (tr) {
                var kind = kindOf(tr);
                candidates.push({kind: kind, keys: arr(kind === "pie" ? tr.labels : tr.x), nums: arr(kind === "pie" ? tr.values : tr.y)});
                (byKind[kind] = byKind[kind] || {kind: kind, keys: [], nums: []});
                byKind[kind].keys = byKind[kind].keys.concat(arr(kind === "pie" ? tr.labels : tr.x));
                byKind[kind].nums = byKind[kind].nums.concat(arr(kind === "pie" ? tr.values : tr.y));
            });
            Object.keys(byKind).forEach(function (k) { if (g.data.filter(function (tr) { return kindOf(tr) === k; }).length > 1) candidates.push(byKind[k]); });
        });
        var typed = candidates.filter(function (c) { return want.type === "any" || c.kind === want.type; });
        var ok = typed.some(function (c) {
            if (!numsWanted && !keysWanted) return true;
            got = c.nums.slice(0, 8).map(function (v) { return Math.round(Number(v) * 1000) / 1000; }).join(", ");
            if (numsWanted && c.nums.length !== numsWanted.length) return false;
            if (keysWanted && c.keys.length !== keysWanted.length) return false;
            if (ordered) {
                if (keysWanted && !keysWanted.every(function (k, i) { return norm(k) === norm(c.keys[i]); })) return false;
                return !numsWanted || sameNumbers(c.nums, numsWanted, tol);
            }
            if (keysWanted && numsWanted) {
                return keysWanted.every(function (k, i) {
                    var j = c.keys.map(norm).indexOf(norm(k));
                    return j >= 0 && sameNumbers([c.nums[j]], [numsWanted[i]], tol);
                });
            }
            if (keysWanted) return keysWanted.map(norm).sort().join("|") === c.keys.map(norm).sort().join("|");
            var a = c.nums.map(Number).sort(function (p, q) { return p - q; });
            var b = numsWanted.slice().sort(function (p, q) { return p - q; });
            return sameNumbers(a, b, tol);
        });
        return {ok: ok, charts: typed.length > 0, got: got};
    };

    var runSteps = async function (steps) {
        await settle(8000);
        // Animations of the page's start count until the first click; alerts while loading don't.
        since = {alerts: alerts.length, added: [], messages: [], animations: 0};
        for (var i = 0; i < steps.length; i++) {
            var step = steps[i];
            var result;
            try {
                if (step.expect !== undefined) {
                    process();
                    result = expectations(step.expect);
                } else {
                    var kind = ["fill", "select", "check", "click", "wait", "random"].filter(function (k) { return step[k] !== undefined; })[0];
                    if (!kind) result = fail("bad_step");
                    else {
                        result = actions[kind](step);
                        if (kind === "wait") await sleep(Math.min(5000, Math.max(0, step.wait)));
                        await settle();
                    }
                }
            } catch (error) {
                result = fail("step_error", {message: String(error && error.message || error)});
            }
            if (!result.ok) return {passed: false, step: i, code: result.code, params: result.params};
        }
        return {passed: true};
    };

    window.addEventListener("message", function (event) {
        var data = event.data;
        if (event.source !== parentWindow || !data || data.nonce !== NONCE || data.type !== "run") return;
        entrySelector = typeof data.entries === "string" ? data.entries : null;
        runSteps(data.steps || []).then(function (result) {
            result.type = "result";
            result.errors = errors.slice(0, 5);
            post(result);
        });
    });
    var ready = function () { post({type: "ready"}); };
    if (document.readyState === "complete") setTimeout(ready, 0);
    else window.addEventListener("load", function () { setTimeout(ready, 0); });
})();
`,jn="__shLoop",Hn=new Set(["return","typeof","instanceof","in","of","new","delete","void","throw","case","do","else","yield","await"]);function Kn(e){const t=[];let n=0;const r=e.length,a=()=>t[t.length-1],i=()=>{const s=a();return s?s.kind==="num"||s.kind==="str"?!1:s.kind==="id"?Hn.has(s.text):!(s.text===")"||s.text==="]"||s.text==="}"):!0},o=s=>{let l=s;for(;l<r;){const f=e[l];if(f==="\\")l+=2;else{if(f==="`")return l+1;if(f==="$"&&e[l+1]==="{"){l+=2;let d=1;for(;l<r&&d>0;){const h=e[l];h==="'"||h==='"'?l=c(l+1,h):h==="`"?l=o(l+1):(h==="{"?d++:h==="}"&&d--,l++)}}else l++}}return r},c=(s,l)=>{let f=s;for(;f<r;){const d=e[f];if(d==="\\")f+=2;else{if(d===l)return f+1;if(d===`
`)return f;f++}}return r};for(;n<r;){const s=e[n];if(s===" "||s==="	"||s===`
`||s==="\r"||s==="\f"||s==="\v"||s===" "||s==="\uFEFF"){n++;continue}if(s==="/"&&e[n+1]==="/"){const l=e.indexOf(`
`,n);n=l<0?r:l;continue}if(s==="/"&&e[n+1]==="*"){const l=e.indexOf("*/",n+2);n=l<0?r:l+2;continue}if(s==="<"&&e.startsWith("<!--",n)){const l=e.indexOf(`
`,n);n=l<0?r:l;continue}if(s==="'"||s==='"'){const l=c(n+1,s);t.push({kind:"str",text:e.slice(n,l),start:n,end:l}),n=l;continue}if(s==="`"){const l=o(n+1);t.push({kind:"str",text:"`",start:n,end:l}),n=l;continue}if(s==="/"&&i()){let l=n+1,f=!1;for(;l<r;){const d=e[l];if(d==="\\")l+=2;else{if(d===`
`)break;if(f)d==="]"&&(f=!1),l++;else if(d==="[")f=!0,l++;else if(d==="/"){l++;break}else l++}}for(;l<r&&/[a-z]/i.test(e[l]);)l++;t.push({kind:"str",text:e.slice(n,l),start:n,end:l}),n=l;continue}if(/[A-Za-z_$\u0080-￿]/.test(s)){let l=n+1;for(;l<r&&/[\w$\u0080-￿]/.test(e[l]);)l++;t.push({kind:"id",text:e.slice(n,l),start:n,end:l}),n=l;continue}if(/[0-9]/.test(s)||s==="."&&/[0-9]/.test(e[n+1]??"")){let l=n+1;for(;l<r&&/[\w.]/.test(e[l]);)l++;t.push({kind:"num",text:e.slice(n,l),start:n,end:l}),n=l;continue}t.push({kind:"punct",text:s,start:n,end:n+1}),n++}return t}function Un(e,t=0){let n;try{n=Kn(e)}catch{return{code:e,loops:0}}const r=[];let a=t;const i=s=>{let l=0;for(let f=s;f<n.length;f++){const d=n[f].text;if(n[f].kind==="punct"){if(d==="("||d==="["||d==="{")l++;else if((d===")"||d==="]"||d==="}")&&(l--,l===0))return d===")"?f:-1}}return-1};for(let s=0;s<n.length;s++){const l=n[s];if(l.kind!=="id"||l.text!=="while"&&l.text!=="for")continue;const f=n[s-1];if(f&&f.kind==="punct"&&f.text===".")continue;const d=s+1;if(l.text==="for"&&n[d]?.kind==="id"&&n[d].text==="await"||n[d]?.text!=="(")continue;const h=i(d);if(h<0)continue;const v=`${jn}(${a})`;if(l.text==="while"){if(h===d+1)continue;r.push({at:n[d].end,insert:`${v} && (`},{at:n[h].start,insert:")"}),a++;continue}const m=[];let w=0;for(let g=d+1;g<h;g++){const b=n[g];b.kind==="punct"&&(b.text==="("||b.text==="["||b.text==="{"?w++:b.text===")"||b.text==="]"||b.text==="}"?w--:b.text===";"&&w===0&&m.push(g))}if(m.length!==2)continue;const[p,u]=m;u===p+1?r.push({at:n[p].end,insert:` ${v}`}):r.push({at:n[p].end,insert:` ${v} && (`},{at:n[u].start,insert:")"}),a++}if(!r.length)return{code:e,loops:0};r.sort((s,l)=>s.at-l.at);let o="",c=0;for(const s of r)o+=e.slice(c,s.at)+s.insert,c=s.at;return o+=e.slice(c),{code:o,loops:a-t}}const Vn=/(<script\b)([^>]*)(>)([\s\S]*?)(<\/script\s*>)/gi;function Dn(e){let t=0;return e.replace(Vn,(n,r,a,i,o,c)=>{if(/\bsrc\s*=/i.test(a))return n;const s=/\btype\s*=\s*["']?([^"'\s>]+)/i.exec(a)?.[1]?.toLowerCase();if(s&&!/^(text\/javascript|application\/javascript|module|text\/ecmascript)$/.test(s))return n;const l=Un(o,t);return t+=l.loops,`${r}${a}${i}${l.code}${c}`})}const qt="allow-scripts allow-forms",zn=6e4;let Yn=0;const Wt=()=>`${Date.now().toString(36)}-${(Yn++).toString(36)}-${Math.random().toString(36).slice(2)}`;function Bt(e,t){const n=`<script>window.__SH_CONFIG=${JSON.stringify(t).replace(/</g,"\\u003c")};<\/script><script>${Rn.replace(/<\/script/gi,"<\\/script")}<\/script>`,r=Dn(e);for(const a of[/<head\b[^>]*>/i,/<html\b[^>]*>/i,/<!doctype[^>]*>/i]){const i=a.exec(r);if(i)return r.slice(0,i.index+i[0].length)+n+r.slice(i.index+i[0].length)}return n+r}let ee={loop:"Infinite loop stopped",alert:"alert",confirm:"confirm"};function Gn(e){ee=e}const Qn=()=>{let e=document.getElementById("seishub-web-tests");return e||(e=document.createElement("div"),e.id="seishub-web-tests",e.setAttribute("aria-hidden","true"),e.style.cssText="position:fixed;left:-12000px;top:0;width:1024px;height:768px;overflow:hidden;opacity:0;pointer-events:none",document.body.appendChild(e)),e};function Xn(e,t,n,r=[]){return new Promise(a=>{const i=Wt(),o=document.createElement("iframe");o.setAttribute("sandbox",qt),o.style.cssText="width:1024px;height:768px;border:0";let c=!1;const s=d=>{c||(c=!0,clearTimeout(l),window.removeEventListener("message",f),o.remove(),a(d))},l=setTimeout(()=>s({passed:!1,code:"timeout"}),zn),f=d=>{if(d.source!==o.contentWindow)return;const h=d.data;!h||h.nonce!==i||(h.type==="ready"?o.contentWindow?.postMessage({type:"run",nonce:i,steps:t.steps,entries:t.entries},"*"):h.type==="result"&&s({passed:!!h.passed,step:h.step,code:h.code,params:h.params,errors:h.errors?.length?h.errors:void 0}))};window.addEventListener("message",f),o.srcdoc=Bt(e,{mode:"test",nonce:i,seed:n,loopMessage:ee.loop,fetch:r}),Qn().appendChild(o)})}async function pr(e,t,n,r=[]){const a=[];for(let i=0;i<t.length;i++)n?.(i,t.length),a.push(await Xn(e,t[i],1e3+i,r));return n?.(t.length,t.length),a}function Zn(e,t,n=[]){const r=Wt(),a=document.createElement("iframe");a.setAttribute("sandbox",qt),a.setAttribute("data-web-preview",""),a.title="Preview";const i=o=>{if(!a.isConnected)return void window.removeEventListener("message",i);if(o.source!==a.contentWindow)return;const c=o.data;c?.nonce===r&&c.type==="preview-error"&&c.message&&t(c.message)};return window.addEventListener("message",i),a.srcdoc=Bt(e,{mode:"preview",nonce:r,loopMessage:ee.loop,alertLabel:ee.alert,confirmLabel:ee.confirm,fetch:n}),a}const Jn=()=>Gn({loop:E("WEB_LOOP"),alert:E("WEB_ALERT"),confirm:E("WEB_CONFIRM")});function hr(e,t,n=[]){Jn();const r=se("ul",{class:"space-y-1 empty:hidden","data-web-errors":""}),a=Zn(e,c=>{r.children.length>=5||r.append(se("li",{class:"text-xs font-mono text-destructive break-words"},c))},n);a.className="block w-full bg-white",a.style.height="420px";const i=se("div",{class:"rounded-lg border border-border overflow-hidden",style:"resize: vertical; height: 422px; min-height: 160px",[t]:""},a);return new ResizeObserver(()=>a.style.height=`${i.clientHeight-2}px`).observe(i),se("div",{class:"space-y-2"},i,r)}const ue=e=>{if(typeof e=="string")return e;if(Array.isArray(e))return e[0];const t=e.text!==void 0?Array.isArray(e.text)?e.text[0]:e.text:e.selector??`#${(e.index??0)+1}`;return e.entry===void 0?t:`${t} (${Rt(e.entry)})`},Rt=e=>{if(e==="last"||e===-1)return E("WEB_ENTRY_LAST");const t=typeof e=="number"?e<0?e:e+1:Number(e);return t<0?E("WEB_ENTRY_FROM_END",{n:-t}):E("WEB_ENTRY",{n:t})},ot=e=>e.split("/").map(t=>E(`WEB_COLOR_${t.toUpperCase()}`)).join(" / ");function er(e){return"fill"in e?E("WEB_STEP_FILL",{target:ue(e.fill),value:e.value}):"select"in e?E("WEB_STEP_SELECT",{target:ue(e.select),value:Array.isArray(e.value)?e.value[0]:e.value}):"check"in e?E("WEB_STEP_CHECK",{target:ue(e.check)}):"click"in e?E("WEB_STEP_CLICK",{target:ue(e.click)}):"wait"in e?E("WEB_STEP_WAIT",{ms:e.wait}):"random"in e?E("WEB_STEP_RANDOM"):E("WEB_STEP_EXPECT")}function mr(e,t){const n={...e.params??{}};n.entry!==void 0&&(n.entry=Rt(n.entry)),typeof n.expected=="string"&&e.code==="entry_color"&&(n.expected=ot(n.expected)),typeof n.got=="string"&&e.code==="entry_color"&&(n.got=ot(n.got)),typeof n.type=="string"&&(n.type=E(`WEB_CHART_${n.type.toUpperCase()}`)),typeof n.got=="string"&&n.got.length>80&&(n.got=`${n.got.slice(0,80)}…`);const r=`WEB_FAIL_${(e.code??"bad_step").toUpperCase()}`,a=E(r,n),i=a===r?E("WEB_FAIL_BAD_STEP"):a;if(e.step===void 0||!t[e.step])return i.charAt(0).toUpperCase()+i.slice(1);const o=t[e.step];return`${"expect"in o?E("WEB_STEP_N",{n:e.step+1}):E("WEB_STEP_N_DOING",{n:e.step+1,step:er(o)})}: ${i}`}export{_n as E,Sn as Q,P as V,ur as W,vn as a,cr as b,Yt as c,Jn as d,mr as e,sr as f,gn as g,Qe as h,It as i,pn as j,fr as k,Pt as l,An as m,Be as n,mt as o,hr as p,fe as q,pr as r,J as s,Se as t,_e as u,lr as v,Nn as w,dr as x};
