const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/katex-CGDMb_Zn.css"])))=>i.map(i=>d[i]);
import{_ as Mt}from"./preload-helper-BXl3LOEh.js";import{a as Ke,e as F}from"./htmlGuard-CRsq0c8Z.js";import{Q as G}from"./QuestionType-GMYEEhKN.js";import{h as Tn}from"./fingerprint-nkW4V9ot.js";import{f as Q,t as y}from"./accountUi-BCGUYXVc.js";import{l as Rt,g as Sn,h as _,c as Et}from"./Courses-BrxFYtpt.js";const Pt={sin:{arity:1,f:Math.sin},cos:{arity:1,f:Math.cos},tan:{arity:1,f:Math.tan},asin:{arity:1,f:Math.asin},acos:{arity:1,f:Math.acos},atan:{arity:1,f:Math.atan},arcsin:{arity:1,f:Math.asin},arccos:{arity:1,f:Math.acos},arctan:{arity:1,f:Math.atan},sinh:{arity:1,f:Math.sinh},cosh:{arity:1,f:Math.cosh},tanh:{arity:1,f:Math.tanh},cot:{arity:1,f:e=>1/Math.tan(e)},sqrt:{arity:1,f:Math.sqrt},cbrt:{arity:1,f:Math.cbrt},abs:{arity:1,f:Math.abs},ln:{arity:1,f:Math.log},log:{arity:1,f:Math.log10},log2:{arity:1,f:Math.log2},exp:{arity:1,f:Math.exp},floor:{arity:1,f:Math.floor},ceil:{arity:1,f:Math.ceil},round:{arity:1,f:Math.round},sign:{arity:1,f:Math.sign},min:{arity:2,f:Math.min},max:{arity:2,f:Math.max}},$t={pi:Math.PI,e:Math.E};class z extends Error{constructor(t,n){super(t),this.at=n}at}function Ln(e){const t=[];let n=0;for(;n<e.length;){const r=e[n];if(/\s/.test(r)){n++;continue}const s=/^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(e.slice(n));if(s){t.push({t:"num",v:Number(s[0]),at:n}),n+=s[0].length;continue}const o=/^[A-Za-z][A-Za-z0-9]*/.exec(e.slice(n));if(o){t.push({t:"id",v:o[0].toLowerCase(),at:n}),n+=o[0].length;continue}if("+-*/^(),".includes(r)){t.push({t:"op",v:r,at:n}),n++;continue}if(r==="·"||r==="×"){t.push({t:"op",v:"*",at:n}),n++;continue}throw new z(`unexpected "${r}"`,n)}return t}function Gt(e){if(e.length>300)throw new z("too long (at most 300 characters)",300);const t=Ln(e);let n=0,r=0;const s=()=>t[n],o=()=>s()?.at??e.length,i=v=>s()?.t==="op"&&s().v===v,l=v=>{if(!i(v))throw new z(`expected "${v}"`,o());n++};function a(){let v=c();for(;i("+")||i("-");)v={k:"bin",op:t[n++].v,a:v,b:c()};return v}function c(){let v=f();for(;;)if(i("*")||i("/"))v={k:"bin",op:t[n++].v,a:v,b:f()};else if(s()&&(s().t==="num"||s().t==="id"||i("(")))v={k:"bin",op:"*",a:v,b:u()};else return v}function f(){return i("-")?(n++,{k:"neg",a:f()}):i("+")?(n++,f()):u()}function u(){const v=m();return i("^")?(n++,{k:"bin",op:"^",a:v,b:f()}):v}function m(){const v=s();if(!v)throw new z("unexpected end",e.length);if(++r>60)throw new z("too deeply nested",v.at);try{if(v.t==="num")return n++,{k:"num",v:v.v};if(v.t==="op"&&v.v==="("){n++;const x=a();return l(")"),x}if(v.t==="id"){if(n++,v.v==="x")return{k:"x"};if(v.v in $t)return{k:"num",v:$t[v.v]};const x=Pt[v.v];if(!x)throw new z(`unknown name "${v.v}" (use x, pi, e or a function like sin, sqrt, ln)`,v.at);l("(");const h=[a()];for(;i(",");)n++,h.push(a());if(l(")"),h.length!==x.arity)throw new z(`${v.v} takes ${x.arity} argument${x.arity>1?"s":""}`,v.at);return{k:"fn",name:v.v,args:h}}throw new z(`unexpected "${v.v}"`,v.at)}finally{r--}}if(!t.length)throw new z("empty formula",0);const g=a();if(n<t.length)throw new z(`unexpected "${t[n].v}"`,t[n].at);return g}function ae(e,t){switch(e.k){case"num":return e.v;case"x":return t;case"neg":return-ae(e.a,t);case"fn":return Pt[e.name].f(...e.args.map(n=>ae(n,t)));case"bin":{const n=ae(e.a,t),r=ae(e.b,t);switch(e.op){case"+":return n+r;case"-":return n-r;case"*":return n*r;case"/":return n/r;case"^":return Math.pow(n,r)}}}}function ko(e){try{return Gt(e),null}catch(t){return t instanceof z?`${t.message} (at character ${t.at+1})`:String(t)}}const Ao=["bfs","dfs","dls","ids","ucs","greedy","astar"],Ae=200;class k extends Error{}const Ft=(e,t)=>e<t?-1:e>t?1:0;function jt(e,t){const n=[];for(const r of e.edges)r.from===t?n.push({id:r.to,cost:r.cost}):r.to===t&&!r.oneWay&&n.push({id:r.from,cost:r.cost});return e.ties==="listed"?n:n.sort((r,s)=>Ft(r.id,s.id))}function Nn(e){const t=new Map(e.nodes.map(r=>[r.id,r.h??0])),n=new Set(e.goals);return e.algorithm==="dls"||e.algorithm==="ids"?In(e,n):Cn(e,n,t)}function je(e,t,n,r){if(!n)return{expanded:t,path:null,cost:null,steps:e};const s=[n.id];for(let o=n.parent;o!=null;o=r.get(o)??null)s.unshift(o);return{expanded:t,path:s,cost:n.g,steps:e}}function Cn(e,t,n){const r=e.algorithm,s=(f,u)=>r==="ucs"?u:r==="greedy"?n.get(f):r==="astar"?u+n.get(f):0;let o=[{id:e.start,parent:null,g:0,f:s(e.start,0),depth:0}];const i=[],l=new Set,a=new Map,c=[];if(r==="bfs"&&e.goalTest==="generated"&&t.has(e.start))return{expanded:[e.start],path:[e.start],cost:0,steps:[{node:o[0],frontier:[],explored:[]}]};for(;o.length;){const f=o.shift();if(a.set(f.id,f.parent),t.has(f.id))return c.push({node:f,frontier:[...o],explored:[...i]}),je(c,[...i,f.id],f,a);i.push(f.id),l.add(f.id);const u=jt(e,f.id).filter(m=>!l.has(m.id)).map(m=>({id:m.id,parent:f.id,g:he(f.g+m.cost),f:he(s(m.id,f.g+m.cost)),depth:f.depth+1}));if(r==="bfs"){for(const m of u)if(!o.some(g=>g.id===m.id)&&(o.push(m),e.goalTest==="generated"&&t.has(m.id)))return c.push({node:f,frontier:[...o],explored:[...i]}),je(c,[...i,m.id],m,a)}else if(r==="dfs"){const m=u.filter((v,x)=>u.findIndex(h=>h.id===v.id)===x);o=[...e.dfs==="last"?[...m].reverse():m,...o.filter(v=>!m.some(x=>x.id===v.id))]}else{for(const m of u){const g=o.findIndex(v=>v.id===m.id);g>=0&&o[g].f<=m.f||(g>=0&&o.splice(g,1),o.push(m))}o.sort((m,g)=>m.f-g.f||(e.ties==="listed"?0:Ft(m.id,g.id)))}if(c.push({node:f,frontier:[...o],explored:[...i]}),c.length>Ae)throw new k(`the search takes more than ${Ae} steps`)}return je(c,i,null,a)}function In(e,t){const n=[],r=[];let s=!1;const o=(l,a,c,f,u)=>{const m=l[l.length-1];r.push(m);const g=l.length-1,v={id:m,parent:l[l.length-2]??null,g:a,f:0,depth:g};if(n.length>Ae)throw new k(`the search takes more than ${Ae} steps`);const x=t.has(m);let h=[];if(!x){const d=jt(e,m).filter(p=>!l.includes(p.id));g<c?h=d.map(p=>({id:p.id,parent:m,g:he(a+p.cost),f:0,depth:g+1})):d.length&&(s=!0),e.dfs==="last"&&h.reverse()}if(n.push({node:v,frontier:[...h,...u],explored:[...l],...f===void 0?{}:{round:f}}),x)return{path:l,g:a};for(let d=0;d<h.length;d++){const p=o([...l,h[d].id],h[d].g,c,f,[...h.slice(d+1),...u]);if(p)return p}return null},i=e.algorithm==="dls"?[e.limit??0]:Array.from({length:e.nodes.length},(l,a)=>a);for(const l of i){s=!1;const a=o([e.start],0,l,e.algorithm==="ids"?l:void 0,[]);if(a)return{expanded:r,path:a.path,cost:a.g,steps:n};if(!s)break}return{expanded:r,path:null,cost:null,steps:n}}function Wt(e){const t=new Map(e.nodes.map(n=>[n.id,e.goals.includes(n.id)?0:1/0]));for(let n=0;n<e.nodes.length;n++)for(const r of e.edges)t.set(r.from,Math.min(t.get(r.from),he(r.cost+t.get(r.to)))),r.oneWay||t.set(r.to,Math.min(t.get(r.to),he(r.cost+t.get(r.from))));return t}function Rn(e){const t=Wt(e);return e.nodes.filter(n=>(n.h??0)>t.get(n.id)+1e-9).map(n=>n.id)}const he=e=>Math.round(e*1e9)/1e9,we=/\s*(!=|<=|>=|==|≠|≤|≥|[=<>+\-|(),]|[\p{L}_][\p{L}\p{N}_]*|\d+(?:\.\d+)?)/uy;function Pn(e){const t=[];we.lastIndex=0;const n=e.trim();for(;we.lastIndex<n.length;){const r=we.lastIndex,s=we.exec(n);if(!s)throw new k(`"${e}": can't read it from "${n.slice(r,r+12)}"`);t.push(s[1])}return t}function Gn(e,t){const n=new Set(t.variables.map(h=>h.id)),r=new Set(t.variables.flatMap(h=>h.domain)),s=Pn(e);if(/^(all_?different|alldiff)$/i.test(s[0]??"")&&s[1]==="("&&s[s.length-1]===")"){const h=s.slice(2,-1).filter(d=>d!==",");for(const d of h)if(!n.has(d))throw new k(`"${e}": there is no variable ${d}`);if(h.length<2)throw new k(`"${e}": needs at least two variables`);return h.flatMap((d,p)=>h.slice(p+1).map(b=>({text:`${d} ≠ ${b}`,variables:[d,b],holds:w=>w[d]!==w[b]})))}let o=0;const i=h=>{const d=[];let p=1,b=!0;for(;!h(s[o]);){const w=s[o++];if(w===void 0)throw new k(`"${e}": something is missing at the end`);if(w==="+"||w==="-"){w==="-"&&(p=p===1?-1:1),b=!0;continue}if(!b)throw new k(`"${e}": "${w}" isn't expected there`);if(b=!1,w==="|"){const M=i($=>$==="|"||$===void 0);if(s[o++]!=="|")throw new k(`"${e}": a | isn't closed`);d.push({sign:p,abs:M})}else if(n.has(w))d.push({sign:p,variable:w});else if(/^\d/.test(w)||r.has(w))d.push({sign:p,value:w});else throw new k(`"${e}": ${w} is neither a variable nor a value`);p=1}if(!d.length||b)throw new k(`"${e}": something is missing`);return d},l=new Set(["!=","≠","=","==","<",">","<=","≤",">=","≥"]),a=i(h=>h===void 0||l.has(h)),c=s[o++];if(c===void 0)throw new k(`"${e}": needs one of = != < > <= >=`);const f=i(h=>h===void 0),u=new Set,m=h=>h.forEach(d=>"variable"in d?u.add(d.variable):"abs"in d?m(d.abs):void 0);if(m(a),m(f),!u.size)throw new k(`"${e}": has no variable`);const g=(h,d)=>h.reduce((p,b)=>p+b.sign*("abs"in b?Math.abs(g(b.abs,d)):Number("variable"in b?d[b.variable]:b.value)),0),v=(h,d)=>h.length===1&&h[0].sign===1&&!("abs"in h[0])?"variable"in h[0]?d[h[0].variable]:h[0].value:null,x=h=>{const d=v(a,h),p=v(f,h),b=d!==null&&p!==null&&(d===p||Number.isFinite(Number(d))&&Number(d)===Number(p)),w=g(a,h),M=g(f,h);switch(c){case"=":case"==":return d!==null&&p!==null?b:Math.abs(w-M)<1e-9;case"!=":case"≠":return d!==null&&p!==null?!b:!(Math.abs(w-M)<1e-9);case"<":return w<M;case">":return w>M;case"<=":case"≤":return w<=M;default:return w>=M}};return[{text:e.trim().replace("!=","≠").replace("<=","≤").replace(">=","≥").replace("==","="),variables:[...u],holds:x}]}const Fn={search:3e5};function jn(e){const t=e.constraints.flatMap(c=>Gn(c,e)),n=e.assigned??{},r=Object.fromEntries(e.variables.map(c=>[c.id,n[c.id]!==void 0?[n[c.id]]:[...c.domain]])),s=structuredClone(r),o=[];if(e.method==="none")return{constraints:t,before:s,domains:r,events:o};const i=(c,f,u,m)=>{const g=r[c].filter(f);return g.length===r[c].length?!1:(o.push({variable:c,removed:r[c].filter(v=>!g.includes(v)),because:u,constraint:m,left:g}),r[c]=g,!0)};for(const c of t)c.variables.length===1&&i(c.variables[0],f=>c.holds({[c.variables[0]]:f}),null,c.text);if(e.method==="forward"){for(const c of t){const f=c.variables.filter(u=>n[u]===void 0);c.variables.length<2||f.length!==1||i(f[0],u=>c.holds({...n,[f[0]]:u}),c.variables.filter(u=>u!==f[0]).join(", "),c.text)}return{constraints:t,before:s,domains:r,events:o}}const l=t.flatMap(c=>c.variables.length===2?[{x:c.variables[0],y:c.variables[1],c},{x:c.variables[1],y:c.variables[0],c}]:[]),a=[...l];for(;a.length;){const{x:c,y:f,c:u}=a.shift();if(i(c,m=>r[f].some(g=>u.holds({[c]:m,[f]:g})),f,u.text))for(const m of l)m.y===c&&!(m.x===f&&m.c===u)&&!a.includes(m)&&a.push(m)}return{constraints:t,before:s,domains:r,events:o}}const Wn=(e,t,n)=>e.some(r=>r.variables.includes(t)&&r.variables.includes(n));function Bn(e,t){const n=e.variables.map(o=>o.id).filter(o=>e.assigned?.[o]===void 0);if(!n.length)return null;const r=n.map(o=>({id:o,values:t.domains[o].length,degree:n.filter(i=>i!==o&&Wn(t.constraints,o,i)).length})),s=[...r].sort((o,i)=>o.values-i.values||i.degree-o.degree)[0];return{id:s.id,table:r,accepted:r.filter(o=>o.values===s.values&&o.degree===s.degree).map(o=>o.id)}}function Un(e,t,n){const r=e.variables.map(s=>s.id).filter(s=>s!==n&&e.assigned?.[s]===void 0);return t.domains[n].map(s=>({value:s,ruledOut:r.reduce((o,i)=>o+t.domains[i].filter(l=>t.constraints.some(a=>a.variables.length===2&&a.variables.includes(n)&&a.variables.includes(i)&&!a.holds({[n]:s,[i]:l}))).length,0)})).sort((s,o)=>s.ruledOut-o.ruledOut)}const qn=(e,t,n)=>e.variables.every(r=>r.domain.includes(n[r.id])&&(e.assigned?.[r.id]===void 0||e.assigned[r.id]===n[r.id]))&&t.every(r=>r.holds(n));function Hn(e,t){const n=e.variables,r={};let s=0,o=0,i=null;const l=a=>{if(a===n.length){s++,i??={...r};return}const{id:c,domain:f}=n[a];for(const u of e.assigned?.[c]!==void 0?[e.assigned[c]]:f){if(++o>Fn.search)throw new k("too many combinations to count the solutions");r[c]=u,t.every(m=>!m.variables.includes(c)||m.variables.some(g=>r[g]===void 0)||m.holds(r))&&l(a+1),delete r[c]}};return l(0),{count:s,first:i}}const _t="ABCDEFGHIJKLMNOPQRSTUVWXYZ",Bt=e=>e<26?_t[e]:Bt(Math.floor(e/26)-1)+_t[e%26],Ot=120;function Dn(e,t="max",n=!1){if(typeof e=="number")throw new k("the tree needs at least one move");const r=[];let s=[{tree:e,id:"",depth:0}],o=0;for(;s.length;){const g=[];for(const v of s){const x=typeof v.tree=="number";if(!x&&!v.tree.length)throw new k("a node without children needs a value");const h=x?[]:v.tree.map((d,p)=>{const b=v.id===""?String(p):`${v.id}.${p}`;return g.push({tree:d,id:b,depth:v.depth+1}),b});if(r.push({id:v.id,label:x?"":Bt(o++),depth:v.depth,children:h,value:x?v.tree:NaN,player:x?null:v.depth%2===0==(t==="max")?"max":"min"}),r.length>Ot)throw new k(`the tree has more than ${Ot} nodes`)}s=g}const i=new Map(r.map(g=>[g.id,g]));for(const g of[...r].reverse()){if(!g.player)continue;const v=g.children.map(x=>i.get(x).value);g.value=g.player==="max"?Math.max(...v):Math.min(...v)}const l=[],a=[],c=[],f=(g,v,x)=>{const h=i.get(g);if(!h.player)return c.push(g),h.value;let d=v,p=x,b=h.player==="max"?-1/0:1/0,w;return h.children.forEach((M,$)=>{if(w!==void 0)return void a.push(M);const E=f(M,d,p);h.player==="max"?(b=Math.max(b,E),d=Math.max(d,b)):(b=Math.min(b,E),p=Math.min(p,b)),(n?d>p:d>=p)&&$<h.children.length-1&&(w=M)}),l.push({id:g,alpha:v,beta:x,value:b,...w===void 0?{}:{cutAfter:w}}),b};f("",-1/0,1/0);const u=i.get(""),m=u.children.filter(g=>i.get(g).value===u.value);return{nodes:r,byId:i,value:u.value,move:m[0],moves:m,visits:l,pruned:a,evaluatedLeaves:c}}function kt(e,t){const n=new Set,r=s=>{const o=e.byId.get(s);o&&(o.player?o.children.forEach(r):n.add(s))};return t.forEach(r),n}const To=["expanded","path","cost","overestimates"],So=["value","move","values","pruned"],Lo=["domains","next","order","solution"];function Kn(e){const t=e;return t.engine!=="csp"?t:{...t,variables:t.variables.map(n=>({...n,domain:n.domain.map(String)})),...t.assigned?{assigned:Object.fromEntries(Object.entries(t.assigned).map(([n,r])=>[n,String(r)]))}:{}}}const zn=e=>e.edges.some(t=>t.cost!==void 0),Vn=e=>e.nodes.some(t=>t.h!==void 0);function Ut(e){if(e.engine==="search"){const l=new Set(e.nodes.map(f=>f.id));if(l.size!==e.nodes.length)throw new k("two nodes have the same name");for(const f of[e.start,...e.goals])if(!l.has(f))throw new k(`there is no node ${f}`);for(const f of e.edges){for(const u of[f.from,f.to])if(!l.has(u))throw new k(`the edge ${f.from}–${f.to} goes to ${u}, which isn't a node`);if(f.from===f.to)throw new k(`the edge ${f.from}–${f.to} is a loop`)}if(e.algorithm==="dls"&&e.limit===void 0)throw new k("depth-limited search needs a limit");if((e.algorithm==="greedy"||e.algorithm==="astar"||e.asks.includes("overestimates"))&&e.nodes.some(f=>f.h===void 0))throw new k("every node needs a heuristic value h");if(["ucs","astar"].includes(e.algorithm)&&e.edges.some(f=>f.cost===void 0))throw new k("every edge needs a cost");const a={...e,nodes:e.nodes,edges:e.edges.map(f=>({...f,cost:f.cost??1}))},c=Nn(a);if(!c.path&&(e.asks.includes("path")||e.asks.includes("cost")))throw new k(`${e.algorithm} finds no path to a goal, so the path and its cost can't be asked`);return{engine:"search",graph:a,result:c,trueCosts:Wt(a),overestimates:Rn(a)}}if(e.engine==="game")return{engine:"game",result:Dn(e.tree,e.root??"max",e.strict??!1)};const t=e.variables.map(l=>l.id);if(new Set(t).size!==t.length)throw new k("two variables have the same name");for(const l of e.variables)if(new Set(l.domain).size!==l.domain.length)throw new k(`${l.id} has a value twice in its domain`);for(const[l,a]of Object.entries(e.assigned??{})){const c=e.variables.find(f=>f.id===l);if(!c)throw new k(`there is no variable ${l}`);if(!c.domain.includes(a))throw new k(`${a} isn't in the domain of ${l}`)}const n={variables:e.variables,constraints:e.constraints,assigned:e.assigned,method:e.method??"none"},r=jn(n),s=Bn(n,r);if((e.asks.includes("next")||e.asks.includes("order"))&&!s)throw new k("every variable already has a value, so there is no next one");if(e.asks.includes("domains")&&n.method==="none")throw new k("asking for the domains needs a method: forward or ac3");if(e.asks.includes("domains")&&!r.events.length)throw new k(`${n.method==="ac3"?"AC-3":"forward checking"} removes nothing here, so there is nothing to answer`);const o=s?Un(n,r,s.id):[];if(e.asks.includes("order")&&o.length<2)throw new k(`${s.id} has fewer than two values left, so there is nothing to order`);const i=e.asks.includes("solution")?Hn(n,r.constraints):null;if(i&&!i.first)throw new k("the constraints have no solution");return{engine:"csp",csp:n,result:r,next:s,order:o,solution:i?.first??null,count:i?.count??null}}const At=(e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),Me=(e,t)=>{const n=new Set(e),r=new Set(t);return n.size===r.size&&[...n].every(s=>r.has(s))};function Yn(e){const t=(e??"").trim().replace(/−/g,"-").replace(",","."),n=/^(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/.exec(t);return n?Number(n[2])===0?null:Number(n[1])/Number(n[2]):/^-?(\d+(\.\d*)?|\.\d+)$/.test(t)?Number(t):null}const We=(e,t)=>{const n=Yn(e);return n!==null&&Math.abs(n-t)<.005},Xn=e=>Object.keys(e.domains).filter(t=>e.domains[t].length!==e.before[t].length);function qt(e,t,n){if(e.engine==="search"){const{result:s}=e;if(t==="expanded"){const o=s.expanded,i=n.expanded??[];if(At(o,i))return 1;let l=0;for(;l<o.length&&o[l]===i[l];)l++;return o.length<2?0:Math.max(0,l-1)/(Math.max(o.length,i.length)-1)}return t==="path"?At(s.path??[],n.path??[])?1:0:t==="cost"?We(n.cost,s.cost)?1:0:n.overestimates&&Me(n.overestimates,e.overestimates)?1:0}if(e.engine==="game"){const{result:s}=e;if(t==="value")return We(n.value,s.value)?1:0;if(t==="move")return s.moves.includes(n.move??"")?1:0;if(t==="values"){const o=s.nodes.filter(i=>i.player);return o.filter(i=>We(n.values?.[i.id],i.value)).length/o.length}return n.pruned&&Me(kt(s,n.pruned),kt(s,s.pruned))?1:0}const{result:r}=e;if(t==="domains"){if(!n.domains)return 0;const s=l=>Me(n.domains[l]??r.before[l],r.domains[l]),o=Xn(r),i=Object.keys(r.domains).filter(l=>!o.includes(l)&&!s(l)).length;return o.length?Math.max(0,o.filter(s).length-i)/o.length:i?0:1}if(t==="next")return e.next.accepted.includes(n.next??"")?1:0;if(t==="order"){const s=n.order??[],o=new Map(e.order.map(i=>[i.value,i.ruledOut]));return Me(s,o.keys())&&s.length===o.size&&s.every((i,l)=>l===0||o.get(s[l-1])<=o.get(i))?1:0}return n.solution&&qn(e.csp,r.constraints,n.solution)?1:0}function ze(e,t){const n=t[e];return n==null?!1:typeof n=="string"?n.trim()!=="":e==="overestimates"||e==="pruned"?!0:Array.isArray(n)?n.length>0:e==="domains"||Object.values(n).some(r=>String(r).trim()!=="")}function Ht(e){if(e.engine==="search")return{expanded:e.result.expanded,path:e.result.path??[],cost:String(e.result.cost??""),overestimates:e.overestimates};if(e.engine==="game"){const{result:t}=e;return{value:String(t.value),move:t.move,pruned:t.pruned,values:Object.fromEntries(t.nodes.filter(n=>n.player).map(n=>[n.id,String(n.value)]))}}return{domains:e.result.domains,next:e.next?.id,order:e.order.map(t=>t.value),solution:e.solution??void 0}}function le(e,t){const n=e.byId.get(t);if(!n)return"?";if(n.player)return n.label;const r=t.includes(".")?t.slice(0,t.lastIndexOf(".")):"";return`${n.value} (${e.byId.get(r).label})`}function Qn(e,t,n){if(!ze(t,n))return"";const r="∅";switch(t){case"expanded":case"path":return n[t].join(" → ");case"order":return n.order.join(", ");case"cost":case"value":case"next":return n[t];case"overestimates":return n.overestimates.join(", ")||r;case"domains":{const s=e.engine==="csp"?e.result.before:{};return Object.keys(s).map(o=>`${o} {${(n.domains[o]??s[o]).join(", ")}}`).join("; ")}case"solution":return Object.entries(n.solution).map(([s,o])=>`${s} = ${o||"?"}`).join(", ")}return e.engine!=="game"?"":t==="move"?le(e.result,n.move):t==="pruned"?n.pruned.map(s=>le(e.result,s)).join(", ")||r:e.result.nodes.filter(s=>n.values[s.id]?.trim()).map(s=>`${s.label} = ${n.values[s.id]}`).join(", ")}function No(e){try{const t=Ut(e),n=Ht(t),r=e.asks.find(s=>qt(t,s,n)!==1);return r?[`the answer to "${r}" can't be worked out`]:[]}catch(t){if(t instanceof k)return[t.message];throw t}}const rt=1e-15,Tt=[.9999999999998099,676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9984369578019572e-21,15056327351493116e-23];function P(e){if(e<.5)return Math.log(Math.PI/Math.abs(Math.sin(Math.PI*e)))-P(1-e);e-=1;let t=Tt[0];const n=e+7.5;for(let r=1;r<9;r++)t+=Tt[r]/(e+r);return .5*Math.log(2*Math.PI)+(e+.5)*Math.log(n)-n+Math.log(t)}function Dt(e){if(Number.isInteger(e)&&e>0&&e<171){let n=1;for(let r=2;r<e;r++)n*=r;return n}return(e<0&&Math.floor(-e)%2===0?-1:1)*Math.exp(P(e))}const ce=(e,t)=>P(e+1)-P(t+1)-P(e-t+1);function Zn(e,t){if(t=Math.round(t),t<0)return 0;if(t===0)return 1;if(Number.isInteger(e)){if(e>=0&&t>e)return 0;if(e>=0&&e<1030){let r=1;const s=Math.min(t,e-t);for(let o=1;o<=s;o++)r=r*(e-s+o)/o;return Math.round(r)}}let n=1;for(let r=1;r<=t;r++)n*=(e-t+r)/r;return n}function Jn(e){return e<0?NaN:Dt(e+1)}function Re(e,t){if(t<=0)return 0;if(!Number.isFinite(t))return 1;if(t<e+1){let n=1/e,r=n;for(let s=1;s<1e4&&(r*=t/(e+s),n+=r,!(Math.abs(r)<Math.abs(n)*rt));s++);return Math.min(1,n*Math.exp(-t+e*Math.log(t)-P(e)))}return 1-Kt(e,t)}function ot(e,t){return t<=0?1:Number.isFinite(t)?t<e+1?1-Re(e,t):Kt(e,t):0}function Kt(e,t){let r=t+1-e,s=1/1e-300,o=1/r,i=o;for(let l=1;l<1e4;l++){const a=-l*(l-e);r+=2,o=a*o+r,Math.abs(o)<1e-300&&(o=1e-300),s=r+a/s,Math.abs(s)<1e-300&&(s=1e-300),o=1/o;const c=o*s;if(i*=c,Math.abs(c-1)<rt)break}return Math.exp(-t+e*Math.log(t)-P(e))*i}function St(e,t,n){const s=e+t,o=e+1,i=e-1;let l=1,a=1-s*n/o;Math.abs(a)<1e-300&&(a=1e-300),a=1/a;let c=a;for(let f=1;f<1e4;f++){const u=2*f;let m=f*(t-f)*n/((i+u)*(e+u));a=1+m*a,Math.abs(a)<1e-300&&(a=1e-300),l=1+m/l,Math.abs(l)<1e-300&&(l=1e-300),a=1/a,c*=a*l,m=-(e+f)*(s+f)*n/((e+u)*(o+u)),a=1+m*a,Math.abs(a)<1e-300&&(a=1e-300),l=1+m/l,Math.abs(l)<1e-300&&(l=1e-300),a=1/a;const g=a*l;if(c*=g,Math.abs(g-1)<rt)break}return c}function ne(e,t,n){if(e<=0)return 0;if(e>=1)return 1;const r=Math.exp(P(t+n)-P(t)-P(n)+t*Math.log(e)+n*Math.log(1-e));return e<(t+1)/(t+n+2)?r*St(t,n,e)/t:1-r*St(n,t,1-e)/n}const er=(e,t,n)=>ne(1-e,n,t);function zt(e){if(e===0)return .5;const t=.5*ot(.5,e*e/2);return e>0?1-t:t}const tr=e=>zt(-e);function Vt(e){if(e<=0)return-1/0;if(e>=1)return 1/0;const t=e-.5;if(Math.abs(t)<=.425){const s=.180625-t*t;return t*(((((((s*2509.0809287301227+33430.57558358813)*s+67265.7709270087)*s+45921.95393154987)*s+13731.69376550946)*s+1971.5909503065513)*s+133.14166789178438)*s+3.3871328727963665)/(((((((s*5226.495278852546+28729.085735721943)*s+39307.89580009271)*s+21213.794301586597)*s+5394.196021424751)*s+687.1870074920579)*s+42.31333070160091)*s+1)}let n=t<0?e:1-e;n=Math.sqrt(-Math.log(n));let r;return n<=5?(n-=1.6,r=(((((((n*.0007745450142783414+.022723844989269184)*n+.2417807251774506)*n+1.2704582524523684)*n+3.6478483247632045)*n+5.769497221460691)*n+4.630337846156546)*n+1.4234371107496835)/(((((((n*10507500716444169e-25+.0005475938084995345)*n+.015198666563616457)*n+.14810397642748008)*n+.6897673349851)*n+1.6763848301838038)*n+2.053191626637759)*n+1)):(n-=5,r=(((((((n*20103343992922881e-23+27115555687434876e-21)*n+.0012426609473880784)*n+.026532189526576124)*n+.29656057182850487)*n+1.7848265399172913)*n+5.463784911164114)*n+6.657904643501103)/(((((((n*20442631033899397e-31+1421511758316446e-22)*n+18463183175100548e-21)*n+.0007868691311456133)*n+.014875361290850615)*n+.1369298809227358)*n+.599832206555888)*n+1)),t<0?-r:r}const B=(e,t,n)=>e?t:n??1-t;function st(e,t,n,r,s=!1){if(Number.isNaN(t)||t<0||t>1)return NaN;if(t===0)return s?0:-1/0;if(t===1)return 1/0;let o=0;for(;e(r)<t&&o++<2e3;)r=r*2+1;for(o=0;!s&&e(n)>t&&o++<2e3;)n=n*2-1;for(let i=0;i<200;i++){const l=(n+r)/2;if(e(l)<t?n=l:r=l,r-n<=1e-15*Math.max(1,Math.abs(l)))break}return(n+r)/2}function be(e,t,n=1/0,r=0){if(Number.isNaN(t)||t<0||t>1)return NaN;if(t===1)return n;const s=t*(1-64*Number.EPSILON);let o=Math.max(0,Math.floor(r));for(;o>0&&e(o-1)>=s;)o--;for(;o<n&&e(o)<s;)o++;return o}const ye=e=>Math.abs(e-Math.round(e))<1e-7*Math.max(1,Math.abs(e)),Y=(e,t)=>t?e:1-e,Yt=(e,t=0,n=1)=>Math.exp(-.5*((e-t)/n)**2)/(n*Math.sqrt(2*Math.PI)),it=(e,t=0,n=1,r=!0)=>{const s=(e-t)/n;return r?zt(s):tr(s)},Xt=(e,t=0,n=1,r=!0)=>t+n*Vt(Y(e,r)),Qt=(e,t=0,n=1)=>e<t||e>n?0:1/(n-t),Zt=(e,t=0,n=1,r=!0)=>B(r,Math.min(1,Math.max(0,(e-t)/(n-t)))),Jt=(e,t=0,n=1,r=!0)=>t+Y(e,r)*(n-t),en=(e,t=1)=>e<0?0:t*Math.exp(-t*e),tn=(e,t=1,n=!0)=>e<=0?B(n,0):B(n,-Math.expm1(-t*e),Math.exp(-t*e)),nn=(e,t=1,n=!0)=>-Math.log1p(-Y(e,n))/t,at=(e,t,n=1)=>e<0?0:e===0?t<1?1/0:t===1?n:0:Math.exp(t*Math.log(n)+(t-1)*Math.log(e)-n*e-P(t)),lt=(e,t,n=1,r=!0)=>B(r,Re(t,e*n),ot(t,e*n)),Te=(e,t,n=1,r=!0)=>st(s=>Re(t,s),Y(e,r),0,Math.max(1,t*2),!0)/n,rn=(e,t)=>at(e,t/2,.5),on=(e,t,n=!0)=>lt(e,t/2,.5,n),Ve=(e,t,n=!0)=>Te(e,t/2,.5,n),sn=(e,t)=>Math.exp(P((t+1)/2)-P(t/2)-.5*Math.log(t*Math.PI)-(t+1)/2*Math.log1p(e*e/t)),ct=(e,t,n=!0)=>{if(!Number.isFinite(t))return it(e,0,1,n);const r=.5*ne(t/(t+e*e),t/2,.5),s=e>0?1-r:r;return n?s:e>0?r:1-r},Se=(e,t,n=!0)=>{const r=Y(e,n);return r===.5?0:r<.5?-Se(1-r,t):st(s=>ct(s,t),r,0,4)},an=(e,t,n)=>e<0?0:e===0?t<2?1/0:t===2?1:0:Math.exp(.5*t*Math.log(t)+.5*n*Math.log(n)+(.5*t-1)*Math.log(e)-.5*(t+n)*Math.log(n+t*e)-(P(t/2)+P(n/2)-P((t+n)/2))),ut=(e,t,n,r=!0)=>{if(e<=0)return B(r,0);const s=t*e/(t*e+n);return B(r,ne(s,t/2,n/2),er(s,t/2,n/2))},Ye=(e,t,n,r=!0)=>st(s=>ut(s,t,n),Y(e,r),0,4,!0),ln=(e,t,n)=>!ye(e)||e<0||e>t?0:(e=Math.round(e),n===0?e===0?1:0:n===1?e===t?1:0:Math.exp(ce(t,e)+e*Math.log(n)+(t-e)*Math.log1p(-n))),dt=(e,t,n,r=!0)=>{const s=Math.floor(e+1e-7);return s<0?B(r,0):s>=t?B(r,1):B(r,ne(1-n,t-s,s+1),ne(n,s+1,t-s))},cn=(e,t,n,r=!0)=>be(s=>dt(s,t,n),Y(e,r),t,t*n),un=(e,t)=>!ye(e)||e<0?0:(e=Math.round(e),t===0?e===0?1:0:Math.exp(e*Math.log(t)-t-P(e+1))),ft=(e,t,n=!0)=>{const r=Math.floor(e+1e-7);return r<0?B(n,0):B(n,ot(r+1,t),Re(r+1,t))},ht=(e,t,n=!0)=>be(r=>ft(r,t),Y(e,n),1/0,t),dn=(e,t)=>!ye(e)||e<0?0:t*Math.pow(1-t,Math.round(e)),mt=(e,t,n=!0)=>{const r=Math.floor(e+1e-7);if(r<0)return B(n,0);const s=Math.pow(1-t,r+1);return B(n,1-s,s)},Xe=(e,t,n=!0)=>be(r=>mt(r,t),Y(e,n)),fn=(e,t,n)=>!ye(e)||e<0?0:Math.exp(ce(Math.round(e)+t-1,Math.round(e))+t*Math.log(n)+Math.round(e)*Math.log1p(-n)),pt=(e,t,n,r=!0)=>{const s=Math.floor(e+1e-7);return s<0?B(r,0):B(r,ne(n,t,s+1),ne(1-n,s+1,t))},Qe=(e,t,n,r=!0)=>be(s=>pt(s,t,n),Y(e,r),1/0,t*(1-n)/n),Le=(e,t,n,r)=>!ye(e)||(e=Math.round(e),e<Math.max(0,r-n)||e>Math.min(r,t))?0:Math.exp(ce(t,e)+ce(n,r-e)-ce(t+n,r)),gt=(e,t,n,r,s=!0)=>{const o=Math.floor(e+1e-7);let i=0,l=0;for(let a=Math.max(0,r-n);a<=Math.min(r,t);a++)a<=o?i+=Le(a,t,n,r):l+=Le(a,t,n,r);return s?Math.min(1,i):Math.min(1,l)},Ze=(e,t,n,r,s=!0)=>be(o=>gt(o,t,n,r),Y(e,s),Math.min(r,t),Math.max(0,r-n));function hn(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const nr=(e,t=0,n=1)=>t+n*Vt(Math.min(1-1e-16,Math.max(1e-16,e()))),rr=(e,t=0,n=1)=>t+(n-t)*e(),or=(e,t=1)=>-Math.log1p(-e())/t,sr=(e,t,n)=>{let r=0;for(let s=0;s<t;s++)e()<n&&r++;return r},ir=(e,t)=>ht(e(),t);class L extends Error{constructor(t,n=0){super(t),this.at=n}at}const ar=["%/%","%%","<=",">=","==","!=","&&","||","**","<",">","+","-","*","/","^","(",")","[","]",",","=",":","!","&","|"];function lr(e){const t=[];let n=0;for(;n<e.length;){const r=e[n];if(/\s/.test(r)){n++;continue}const s=/^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?L?/.exec(e.slice(n));if(s){t.push({t:"num",v:s[0].replace(/L$/,""),at:n}),n+=s[0].length;continue}const o=/^[A-Za-z][A-Za-z0-9._]*|^\.[A-Za-z_][A-Za-z0-9._]*/.exec(e.slice(n));if(o){t.push({t:"name",v:o[0],at:n}),n+=o[0].length;continue}const i=ar.find(l=>e.startsWith(l,n));if(i){t.push({t:"op",v:i==="**"?"^":i,at:n}),n+=i.length;continue}throw new L(`unexpected "${r}"`,n)}return t}const Be=2e3;function cr(e){if(e.length>Be)throw new L(`too long (at most ${Be} characters)`,Be);const t=lr(e);let n=0,r=0;const s=()=>t[n],o=(...E)=>s()?.t==="op"&&E.includes(s().v),i=()=>s()?.at??e.length,l=E=>{if(!o(E))throw new L(`expected "${E}"`,i());n++},a=E=>{if(++r>80)throw new L("too deeply nested",i());try{return E()}finally{r--}},c=(E,A)=>()=>{let T=E();for(;o(...A);){const S=t[n++];T={k:"bin",op:S.v==="|"?"||":S.v==="&"?"&&":S.v,a:T,b:E(),at:S.at}}return T},f=()=>c(u,["||","|"])(),u=()=>c(m,["&&","&"])(),m=()=>o("!")?(n++,{k:"un",op:"!",a:a(m)}):g(),g=()=>c(v,["==","!=","<","<=",">",">="])(),v=()=>c(x,["+","-"])(),x=()=>c(h,["*","/"])(),h=()=>c(d,["%%","%/%"])(),d=()=>c(p,[":"])(),p=()=>o("-")?(n++,{k:"un",op:"-",a:a(p)}):o("+")?(n++,a(p)):b(),b=()=>{const E=w();if(o("^")){const A=t[n++];return{k:"bin",op:"^",a:E,b:a(p),at:A.at}}return E},w=()=>{let E=M();for(;o("[");){const A=t[n++],T=a(f);l("]"),E={k:"index",a:E,i:T,at:A.at}}return E},M=()=>{const E=s();if(!E)throw new L("unexpected end",e.length);if(E.t==="num")return n++,{k:"num",v:Number(E.v)};if(E.t==="op"&&E.v==="("){n++;const A=a(f);return l(")"),A}if(E.t==="name"){if(n++,!o("("))return{k:"name",v:E.v,at:E.at};n++;const A=[];if(!o(")"))for(;;){let T;if(s()?.t==="name"&&t[n+1]?.t==="op"&&t[n+1].v==="="&&(T=s().v,n+=2),A.push({name:T,value:a(f)}),!o(","))break;n++}if(l(")"),!(E.v in pn))throw new L(`unknown function "${E.v}"`,E.at);return{k:"call",name:E.v,args:A,at:E.at}}throw new L(`unexpected "${E.v}"`,E.at)};if(!t.length)throw new L("empty formula",0);const $=f();if(n<t.length)throw new L(`unexpected "${t[n].v}"`,t[n].at);return $}function te(e,t=new Set){switch(e.k){case"name":e.v in Je||t.add(e.v);break;case"un":te(e.a,t);break;case"bin":te(e.a,t),te(e.b,t);break;case"index":te(e.a,t),te(e.i,t);break;case"call":e.args.forEach(n=>te(n.value,t));break}return t}const Je={pi:Math.PI,TRUE:1,FALSE:0,T:1,F:0,Inf:1/0,NA:NaN},O=e=>typeof e=="number"?[e]:e,me=(e,t="a single number")=>{if(typeof e=="number")return e;if(e.length===1)return e[0];throw new L(`expected ${t}, got ${e.length} values`)},Pe=e=>e.length===1?e[0]:e;function et(e,t,n){const r=O(e),s=O(t);if(!r.length||!s.length)return[];const o=Math.max(r.length,s.length),i=new Array(o);for(let l=0;l<o;l++)i[l]=n(r[l%r.length],s[l%s.length]);return Pe(i)}const N=(e,t)=>Pe(O(e).map(t)),re=e=>O(e).length>0&&O(e).every(t=>t!==0&&!Number.isNaN(t));function ur(e,t=0){const n=Math.pow(10,t),r=e*n,s=Math.round(r);return(Math.abs(r-Math.trunc(r))===.5&&s%2!==0?s-Math.sign(r):s)/n}const dr=(e,t=6)=>e===0||!Number.isFinite(e)?e:Number(e.toPrecision(Math.max(1,Math.min(22,t)))),Ge=e=>e.reduce((t,n)=>t+n,0),Ne=e=>Ge(e)/e.length,Ee=e=>{const t=Ne(e);return Ge(e.map(n=>(n-t)**2))/(e.length-1)},fr=e=>{const t=[...e].sort((r,s)=>r-s),n=t.length;return n%2?t[(n-1)/2]:(t[n/2-1]+t[n/2])/2};function hr(e,t,n){const r=[...e].sort((l,a)=>l-a),s=r.length;if(n===2){const l=s*t,a=Math.floor(l+4*Number.EPSILON*s),c=l-a,f=r[Math.max(0,Math.min(s-1,a-1))],u=r[Math.max(0,Math.min(s-1,a))];return Math.abs(c)<4*Number.EPSILON*s?(f+u)/2:u}const o=(s-1)*t,i=Math.floor(o);return r[i]+(o-i)*((r[Math.min(s-1,i+1)]??r[i])-r[i])}const V=(e,t,n)=>{const r=e[t];if(r===void 0){if(n===void 0)throw new L(`missing argument "${t}"`);return n}return me(r,`one number for "${t}"`)},Ce=(e,t,n=!0)=>e[t]===void 0?n:re(e[t]),mn=e=>{if(!e.random)throw new L("random numbers can only be drawn in the question's variables");return e.random},tt=(e,t="n")=>{const n=V(e,t);if(!Number.isInteger(n)||n<0||n>1e5)throw new L(`"${t}" must be a whole number from 0 to 100000`);return n};function H(e,t,n,r,s,o,i,l=()=>{}){const a=n.filter(u=>u===void 0).length,c=u=>(l(u),t.map((m,g)=>V(u,m,n[g]))),f=e==="gamma"?["scale"]:[];return{[`d${e}`]:{params:["x",...t,...f],required:1+a,f:u=>N(u.x,m=>r(m,...c(u)))},[`p${e}`]:{params:["q",...t,"lower.tail",...f],required:1+a,f:u=>N(u.q,m=>s(m,...c(u),Ce(u,"lower.tail")))},[`q${e}`]:{params:["p",...t,"lower.tail",...f],required:1+a,f:u=>N(u.p,m=>o(m,...c(u),Ce(u,"lower.tail")))},[`r${e}`]:{params:["n",...t,...f],required:1+a,random:!0,f:(u,m)=>{const g=tt(u),v=c(u),x=mn(m);return Array.from({length:g},()=>i(x,...v))}}}}const pn={abs:{params:["x"],required:1,f:e=>N(e.x,Math.abs)},sqrt:{params:["x"],required:1,f:e=>N(e.x,Math.sqrt)},exp:{params:["x"],required:1,f:e=>N(e.x,Math.exp)},log:{params:["x","base"],required:1,f:e=>N(e.x,t=>e.base===void 0?Math.log(t):Math.log(t)/Math.log(V(e,"base")))},log10:{params:["x"],required:1,f:e=>N(e.x,Math.log10)},log2:{params:["x"],required:1,f:e=>N(e.x,Math.log2)},log1p:{params:["x"],required:1,f:e=>N(e.x,Math.log1p)},expm1:{params:["x"],required:1,f:e=>N(e.x,Math.expm1)},sin:{params:["x"],required:1,f:e=>N(e.x,Math.sin)},cos:{params:["x"],required:1,f:e=>N(e.x,Math.cos)},tan:{params:["x"],required:1,f:e=>N(e.x,Math.tan)},atan:{params:["x"],required:1,f:e=>N(e.x,Math.atan)},floor:{params:["x"],required:1,f:e=>N(e.x,Math.floor)},ceiling:{params:["x"],required:1,f:e=>N(e.x,Math.ceil)},trunc:{params:["x"],required:1,f:e=>N(e.x,Math.trunc)},round:{params:["x","digits"],required:1,f:e=>N(e.x,t=>ur(t,V(e,"digits",0)))},signif:{params:["x","digits"],required:1,f:e=>N(e.x,t=>dr(t,V(e,"digits",6)))},choose:{params:["n","k"],required:2,f:e=>et(e.n,e.k,Zn)},factorial:{params:["x"],required:1,f:e=>N(e.x,Jn)},gamma:{params:["x"],required:1,f:e=>N(e.x,Dt)},lgamma:{params:["x"],required:1,f:e=>N(e.x,P)},beta:{params:["a","b"],required:2,f:e=>et(e.a,e.b,(t,n)=>Math.exp(P(t)+P(n)-P(t+n)))},c:{params:["..."],required:0,f:(e,t,n)=>n.flatMap(O)},length:{params:["x"],required:1,f:e=>O(e.x).length},sum:{params:["..."],required:0,f:(e,t,n)=>Ge(n.flatMap(O))},prod:{params:["..."],required:0,f:(e,t,n)=>n.flatMap(O).reduce((r,s)=>r*s,1)},min:{params:["..."],required:1,f:(e,t,n)=>Math.min(...n.flatMap(O))},max:{params:["..."],required:1,f:(e,t,n)=>Math.max(...n.flatMap(O))},mean:{params:["x"],required:1,f:e=>Ne(O(e.x))},median:{params:["x"],required:1,f:e=>fr(O(e.x))},var:{params:["x","y"],required:1,f:e=>e.y===void 0?Ee(O(e.x)):Ue(O(e.x),O(e.y))},sd:{params:["x"],required:1,f:e=>Math.sqrt(Ee(O(e.x)))},cov:{params:["x","y"],required:2,f:e=>Ue(O(e.x),O(e.y))},cor:{params:["x","y"],required:2,f:e=>Ue(O(e.x),O(e.y))/Math.sqrt(Ee(O(e.x))*Ee(O(e.y)))},quantile:{params:["x","probs","type"],required:2,f:e=>N(e.probs,t=>hr(O(e.x),t,V(e,"type",7)))},cumsum:{params:["x"],required:1,f:e=>{let t=0;return O(e.x).map(n=>t+=n)}},sort:{params:["x","decreasing"],required:1,f:e=>[...O(e.x)].sort((t,n)=>Ce(e,"decreasing",!1)?n-t:t-n)},rev:{params:["x"],required:1,f:e=>[...O(e.x)].reverse()},seq:{params:["from","to","by","length.out"],required:1,f:e=>{const t=V(e,"from"),n=V(e,"to",t);if(e["length.out"]!==void 0){const o=tt(e,"length.out");return o===1?[t]:Array.from({length:o},(i,l)=>t+(n-t)*l/(o-1))}const r=V(e,"by",n>=t?1:-1);if(r===0||Math.sign(n-t)*Math.sign(r)<0)throw new L('wrong sign in "by"');const s=Math.floor((n-t)/r+1e-10)+1;if(s>1e5)throw new L("too many values");return Array.from({length:s},(o,i)=>t+i*r)}},rep:{params:["x","times","each"],required:1,f:e=>{const t=V(e,"each",1),n=V(e,"times",1),r=O(e.x).flatMap(s=>Array(t).fill(s));if(r.length*n>1e5)throw new L("too many values");return Array.from({length:n},()=>r).flat()}},ifelse:{params:["test","yes","no"],required:3,f:e=>{const t=O(e.test),n=O(e.yes),r=O(e.no);return Pe(t.map((s,o)=>s!==0?n[o%n.length]:r[o%r.length]))}},sample:{params:["x","size","replace"],required:1,random:!0,f:(e,t)=>{const n=mn(t);let r=O(e.x);r.length===1&&r[0]>=1&&Number.isInteger(r[0])&&(r=Array.from({length:r[0]},(l,a)=>a+1));const s=e.size===void 0?r.length:tt(e,"size"),o=Ce(e,"replace",!1);if(!o&&s>r.length)throw new L("cannot take a sample larger than the population without replace = TRUE");const i=[...r];return Array.from({length:s},()=>{const l=Math.floor(n()*i.length);return o?i[l]:i.splice(l,1)[0]})}},...H("norm",["mean","sd"],[0,1],Yt,it,Xt,nr),...H("unif",["min","max"],[0,1],Qt,Zt,Jt,rr),...H("exp",["rate"],[1],en,tn,nn,or),...H("gamma",["shape","rate"],[void 0,1],at,lt,Te,(e,t,n)=>Te(e(),t,n),e=>{e.scale!==void 0&&(e.rate=1/me(e.scale))}),...H("chisq",["df"],[void 0],rn,on,Ve,(e,t)=>Ve(e(),t)),...H("t",["df"],[void 0],sn,ct,Se,(e,t)=>Se(e(),t)),...H("f",["df1","df2"],[void 0,void 0],an,ut,Ye,(e,t,n)=>Ye(e(),t,n)),...H("binom",["size","prob"],[void 0,void 0],ln,dt,cn,sr),...H("pois",["lambda"],[void 0],un,ft,ht,ir),...H("geom",["prob"],[void 0],dn,mt,Xe,(e,t)=>Xe(e(),t)),...H("nbinom",["size","prob"],[void 0,void 0],fn,pt,Qe,(e,t,n)=>Qe(e(),t,n)),...H("hyper",["m","n","k"],[void 0,void 0,void 0],Le,gt,Ze,(e,t,n,r)=>Ze(e(),t,n,r))};function Ue(e,t){if(e.length!==t.length)throw new L("x and y must have the same length");const n=Ne(e),r=Ne(t);return Ge(e.map((s,o)=>(s-n)*(t[o]-r)))/(e.length-1)}const mr={"+":(e,t)=>e+t,"-":(e,t)=>e-t,"*":(e,t)=>e*t,"/":(e,t)=>e/t,"^":Math.pow,"%%":(e,t)=>e-t*Math.floor(e/t),"%/%":(e,t)=>Math.floor(e/t),"==":(e,t)=>+(e===t),"!=":(e,t)=>+(e!==t),"<":(e,t)=>+(e<t),"<=":(e,t)=>+(e<=t),">":(e,t)=>+(e>t),">=":(e,t)=>+(e>=t)};function W(e,t){switch(e.k){case"num":return e.v;case"name":{if(Object.prototype.hasOwnProperty.call(t.vars,e.v))return t.vars[e.v];if(e.v in Je)return Je[e.v];throw new L(`unknown name "${e.v}"`,e.at)}case"un":{const n=W(e.a,t);return e.op==="-"?N(n,r=>-r):N(n,r=>+(r===0))}case"bin":{if(e.op==="&&")return+(re(W(e.a,t))&&re(W(e.b,t)));if(e.op==="||")return+(re(W(e.a,t))||re(W(e.b,t)));const n=W(e.a,t),r=W(e.b,t);if(e.op===":"){const s=me(n),o=me(r),i=Math.floor(Math.abs(o-s)+1e-10)+1;if(i>1e5)throw new L("too many values",e.at);return Array.from({length:i},(l,a)=>s+(o>=s?a:-a))}return et(n,r,mr[e.op])}case"index":{const n=O(W(e.a,t)),r=O(W(e.i,t));return r.length===n.length&&r.every(s=>s===0||s===1)&&r.length>1?n.filter((s,o)=>r[o]===1):Pe(r.map(s=>{if(!Number.isInteger(s)||s<1||s>n.length)throw new L(`index ${s} is outside 1..${n.length}`,e.at);return n[s-1]}))}case"call":{const n=pn[e.name],r={},s=[],o=n.params.filter(a=>a!=="...");let i=0;for(const a of e.args){const c=W(a.value,t);if(a.name!==void 0){if(!n.params.includes(a.name))throw new L(`${e.name}() has no argument "${a.name}"`,e.at);r[a.name]=c}else if(n.params[0]==="...")s.push(c);else{for(;i<o.length&&r[o[i]]!==void 0;)i++;if(i>=o.length)throw new L(`too many arguments for ${e.name}()`,e.at);r[o[i++]]=c}}if(o.filter(a=>r[a]!==void 0).length+s.length<n.required)throw new L(`${e.name}() needs at least ${n.required} argument${n.required>1?"s":""}`,e.at);try{return n.f(r,t,s)}catch(a){throw a instanceof L&&a.at===0?new L(`${e.name}(): ${a.message}`,e.at):a}}}}const gn=re;class q extends Error{constructor(t,n=""){super(t),this.path=n}path}const pr=/\{=([^{}#]+?)(?:#(\d{1,2}))?\}/g,gr=/\{\?([^{}|]+)\|([^{}|]*)\|([^{}|]*)\}/g,vr=new Set(["answer","value","min","max","params","from","to","xMin","xMax","h","cost","tree"]),br=new Set(["vars","where"]),vt=e=>{const t=e;return!!t&&typeof t=="object"&&(t.vars!==void 0||t.where!==void 0||Array.isArray(t.questions)&&t.questions.some(vt))};function yr(e,t){const n=r=>{if(Number.isNaN(r))return"/";if(!Number.isFinite(r))return r>0?"Inf":"-Inf";if(t!==void 0)return(Math.round(r*10**t)/10**t).toFixed(t);if(Number.isInteger(r))return String(r);const s=Number(r.toPrecision(6));return Math.abs(s)<1e-4?s.toPrecision(3):String(s)};return typeof e=="number"?n(e):e.map(n).join(", ")}const $e=new Map;function oe(e){let t=$e.get(e);return t||(t=cr(e),$e.size>2e3&&$e.clear(),$e.set(e,t)),t}function xr(e,t){const n=new Map;for(const[i,l]of Object.entries(e)){if(typeof l!="string"){n.set(i,new Set);continue}let a;try{a=oe(l)}catch(f){throw new q(`${i}: ${f instanceof L?f.message:String(f)}`,`vars.${i}`)}const c=te(a);for(const f of c)if(!(f in e)&&!t.has(f))throw new q(`${i}: unknown name "${f}"`,`vars.${i}`);n.set(i,new Set([...c].filter(f=>f in e)))}const r=[],s=new Map,o=(i,l)=>{if(s.get(i)!==2){if(s.get(i)===1)throw new q(`the variables depend on each other in a circle: ${[...l,i].join(" → ")}`,`vars.${i}`);s.set(i,1);for(const a of n.get(i))o(a,[...l,i]);s.set(i,2),r.push(i)}};for(const i of n.keys())o(i,[]);return r}function wr(e,t,n){if(typeof e=="string")return W(oe(e),t);if("pick"in e)return e.pick[Math.floor(n()*e.pick.length)];const r=e.step??1,s=Math.floor((e.to-e.from)/r+1e-9)+1;if(s<1)throw new q(`from ${e.from} to ${e.to}: no values`);const o=Math.floor(n()*s),i=Math.min(12,(String(r).split(".")[1]??"").length+(String(e.from).split(".")[1]??"").length);return Number((e.from+o*r).toFixed(i))}function Mr(e,t,n={},r=200){const s=e.vars??{},o=xr(s,new Set(Object.keys(n))),i=(e.where??[]).map(a=>{try{return{src:a,tree:oe(a)}}catch(c){throw new q(`where "${a}": ${c instanceof L?c.message:String(c)}`,"where")}});let l="";for(let a=0;a<r;a++){const c={...n},f={vars:c,random:t};for(const m of o)try{c[m]=wr(s[m],f,t)}catch(g){throw new q(`${m}: ${g instanceof Error?g.message:String(g)}`,`vars.${m}`)}const u=i.find(m=>{try{return!gn(W(m.tree,f))}catch(g){throw new q(`where "${m.src}": ${g instanceof Error?g.message:String(g)}`,"where")}});if(!u)return c;l=u.src}throw new q(`no numbers meet "${l}" (tried ${r} times)`,"where")}function Ie(e,t,n,r){if(typeof e=="string"){if(vr.has(n)&&e.startsWith("="))try{const o=me(W(oe(e.slice(1)),t),"one number");return n==="answer"&&Number.isNaN(o)?"/":o}catch(o){throw new q(`${e}: ${o instanceof Error?o.message:String(o)}`,r)}return!e.includes("{=")&&!e.includes("{?")?e:(e.includes("{?")?e.replace(gr,(o,i,l,a)=>{try{return gn(W(oe(i.trim()),t))?l:a}catch(c){throw new q(`{?${i}|…}: ${c instanceof Error?c.message:String(c)}`,r)}}):e).replace(pr,(o,i,l)=>{try{return yr(W(oe(i.trim()),t),l===void 0?void 0:Number(l))}catch(a){throw new q(`{=${i}}: ${a instanceof Error?a.message:String(a)}`,r)}})}if(Array.isArray(e))return e.map((s,o)=>Ie(s,t,n==="params"||n==="tree"?n:String(o),`${r}.${o}`));if(e&&typeof e=="object"){const s={};for(const[o,i]of Object.entries(e))br.has(o)||(s[o]=Ie(i,t,o,r?`${r}.${o}`:o));return s}return e}function vn(e,t,n={}){if(!vt(e)&&!Object.keys(n).length)return e;const r=e,s=r.vars||r.where?Mr(r,t,n):{...n},o={vars:s,random:t};if(Array.isArray(r.questions)){const{questions:i,...l}=r,a=Ie(l,o,"","");return a.questions=i.map((c,f)=>{try{return vn(c,t,s)}catch(u){throw u instanceof q?new q(u.message,`questions.${f}${u.path?"."+u.path:""}`):u}}),a}return Ie(r,o,"","")}const Er=(e=Math.floor(Math.random()*2**32))=>hn(e);function ue(e){const t=[];let n="",r=0;const s=()=>{n&&t.push({math:!1,text:n}),n=""};for(;r<e.length;){const o=e[r];if(o==="\\"&&e[r+1]==="$"){n+="$",r+=2;continue}if(o==="$"&&e[r+1]==="$"){const i=e.indexOf("$$",r+2);if(i>r+2){s(),t.push({math:!0,tex:e.slice(r+2,i).trim(),display:!0}),r=i+2;continue}}if(o==="$"&&e[r+1]!==void 0&&!/\s|\$/.test(e[r+1])){let i=r+1,l=-1;for(;i<e.length;){if(e[i]==="\\"){i+=2;continue}if(e[i]===`
`)break;if(e[i]==="$"){!/\s/.test(e[i-1])&&!/\d/.test(e[i+1]??"")&&(l=i);break}i++}if(l>0){s(),t.push({math:!0,tex:e.slice(r+1,l),display:!1}),r=l+1;continue}}n+=o,r++}return s(),t}const $r={alpha:"α",beta:"β",gamma:"γ",delta:"δ",epsilon:"ε",varepsilon:"ε",zeta:"ζ",eta:"η",theta:"θ",vartheta:"ϑ",iota:"ι",kappa:"κ",lambda:"λ",mu:"μ",nu:"ν",xi:"ξ",pi:"π",rho:"ρ",sigma:"σ",tau:"τ",upsilon:"υ",phi:"φ",varphi:"φ",chi:"χ",psi:"ψ",omega:"ω",Gamma:"Γ",Delta:"Δ",Theta:"Θ",Lambda:"Λ",Xi:"Ξ",Pi:"Π",Sigma:"Σ",Phi:"Φ",Psi:"Ψ",Omega:"Ω",cdot:"·",times:"×",div:"÷",pm:"±",mp:"∓",le:"≤",leq:"≤",ge:"≥",geq:"≥",ne:"≠",neq:"≠",approx:"≈",equiv:"≡",sim:"∼",infty:"∞",to:"→",rightarrow:"→",leftarrow:"←",Rightarrow:"⇒",Leftrightarrow:"⇔",iff:"⇔",implies:"⇒",in:"∈",notin:"∉",subset:"⊂",subseteq:"⊆",cup:"∪",cap:"∩",emptyset:"∅",forall:"∀",exists:"∃",neg:"¬",land:"∧",lor:"∨",wedge:"∧",vee:"∨",sum:"Σ",prod:"Π",int:"∫",partial:"∂",nabla:"∇",cdots:"⋯",ldots:"…",dots:"…",circ:"∘",degree:"°",prime:"′",log:"log",ln:"ln",sin:"sin",cos:"cos",tan:"tan",lim:"lim",exp:"exp",max:"max",min:"min",mod:"mod",quad:" ",qquad:"  ",",":" ",";":" ","!":""},_r={0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹","+":"⁺","-":"⁻","=":"⁼","(":"⁽",")":"⁾",n:"ⁿ",i:"ⁱ",x:"ˣ",k:"ᵏ",T:"ᵀ"},Or={0:"₀",1:"₁",2:"₂",3:"₃",4:"₄",5:"₅",6:"₆",7:"₇",8:"₈",9:"₉","+":"₊","-":"₋","=":"₌","(":"₍",")":"₎",i:"ᵢ",j:"ⱼ",k:"ₖ",n:"ₙ",m:"ₘ",x:"ₓ"};function kr(e){let t=0;const n=()=>{for(;e[t]===" ";)t++;if(e[t]==="{"){t++;let i="";for(;t<e.length&&e[t]!=="}";)i+=s();return t++,i}return s()},r=(i,l)=>{const a=n(),c=[...a].map(f=>i[f]);return c.every(Boolean)?c.join(""):`${l}(${a})`},s=()=>{const i=e[t];if(i===void 0)return"";if(i==="\\"){const l=/^[A-Za-z]+|^./.exec(e.slice(t+1))?.[0]??"";switch(t+=1+l.length,l){case"frac":case"dfrac":case"tfrac":{const a=n(),c=n(),f=u=>/^[\w.²³]+$/.test(u)?u:`(${u})`;return`${f(a)}/${f(c)}`}case"sqrt":{let a="";if(e[t]==="["){const f=e.indexOf("]",t);a=e.slice(t+1,f),t=f+1}const c=n();return`${a==="3"?"∛":a==="4"?"∜":a?`${a}√`:"√"}${/^\w+$/.test(c)?c:`(${c})`}`}case"text":case"mathrm":case"mathbf":case"mathit":case"operatorname":case"mathbb":case"mathcal":case"boldsymbol":return n();case"left":case"right":case"big":case"Big":case"bigg":case"Bigg":case"displaystyle":return"";case"{":case"}":case"$":case"%":case"&":case"#":case"_":return l;default:return $r[l]??l}}return t++,i==="^"?r(_r,"^"):i==="_"?r(Or,"_"):i==="{"?(t--,n()):i==="}"?"":i==="~"?" ":i};let o="";for(;t<e.length;)o+=s();return o.replace(/\s+/g," ").trim()}function Lt(e){return ue(e).map(t=>t.math?kr(t.tex):t.text).join("")}let Ar=null;function bn(){return Ar??=Promise.all([Mt(()=>import("./katex-C-g2SbSj.js"),[]),Mt(()=>Promise.resolve({}),__vite__mapDeps([0]))]).then(([e])=>e.default)}const Tr={throwOnError:!1,strict:"ignore",trust:!1,maxSize:20,maxExpand:200,output:"htmlAndMathml"},Sr="input, textarea, pre, code, script, style, svg, .katex, [data-no-math], [contenteditable=true]";let yn=!1;function nt(e,t,n){return e.renderToString(t,{...Tr,displayMode:n})}async function Lr(e){const t=[...e.querySelectorAll("[data-tex]:not([data-tex-done])")],n=[];if(yn){const o=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode:i=>{const l=i.parentElement;return!l||!i.nodeValue?.includes("$")||l.tagName!=="OPTION"&&l.closest(Sr)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});for(let i=o.nextNode();i;i=o.nextNode())n.push(i)}for(const o of n)o.nodeValue?.includes("\\$")&&!ue(o.nodeValue).some(i=>i.math)&&(o.nodeValue=Lt(o.nodeValue));const r=n.filter(o=>ue(o.nodeValue??"").some(i=>i.math));if(!t.length&&!r.length)return;const s=await bn();for(const o of t)o.isConnected&&(o.dataset.texDone="",Ke(o,nt(s,o.dataset.tex??"",o.dataset.display!=="inline")));for(const o of r){const i=o.parentElement;if(!o.isConnected||!i)continue;if(i.tagName==="OPTION"){o.nodeValue=Lt(o.nodeValue??"");continue}const l=document.createDocumentFragment();for(const a of ue(o.nodeValue??"")){if(!a.math){l.append(a.text);continue}const c=document.createElement(a.display?"div":"span");c.className=a.display?"sh-math my-2 overflow-x-auto":"sh-math",Ke(c,nt(s,a.tex,a.display)),l.append(c)}o.replaceWith(l)}}let qe=null,He=!1;function Co(e,t=document.body){yn=e;const n=()=>{He=!1,Lr(t)};n(),!qe&&(qe=new MutationObserver(()=>{He||(He=!0,requestAnimationFrame(n))}),qe.observe(t,{childList:!0,subtree:!0}))}let Nt=()=>!1;const Ct=new WeakSet;function Io(e,t){if(Nt=t,Ct.has(e))return;Ct.add(e);const n=async s=>{const o=s.hasAttribute("data-math-block"),i=s.nextElementSibling;let l=i instanceof HTMLElement&&i.dataset.mathPreview!==void 0?i:null;const a=o?[{math:!0,tex:s.value,display:!0}]:Nt()?ue(s.value):[];if(!a.some(f=>f.math&&f.tex.trim()))return l?.remove();const c=await bn();l||(l=document.createElement("div"),l.dataset.mathPreview="",l.className="mt-1 rounded-md border border-dashed border-border bg-muted px-3 py-2 text-sm text-foreground overflow-x-auto",s.after(l)),Ke(l,a.map(f=>f.math?nt(c,f.tex,f.display):Nr(f.text)).join(""))},r=s=>{const o=s.target;if((o instanceof HTMLInputElement||o instanceof HTMLTextAreaElement)&&!(o instanceof HTMLInputElement&&o.type!=="text")){if(!o.hasAttribute("data-math-block")&&!o.value.includes("$")){const i=o.nextElementSibling;i instanceof HTMLElement&&i.dataset.mathPreview!==void 0&&i.remove();return}n(o)}};e.addEventListener("input",r),e.addEventListener("focusin",r)}const Nr=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);class xn{question;points;required=!1;warningMessage;overideAnswerShuffle=!1;id=0;dependsOn;fingerprint;origin;_score=0;_scoreMakeup=[0,0,0,0];content;markdown=!1;explain;constructor({question:t,points:n,required:r,warningMessage:s,answerOverride:o,dependsOn:i,content:l,markdown:a,explain:c},f=!1,u={},m={}){console.log(u,m),this.question=Q(u,t,m),this.points=n,r&&(this.required=r),s&&(this.warningMessage=s,this.warningMessage.forEach(g=>{g.message=Q(u,g.message,m)})),o&&(this.overideAnswerShuffle=o),f&&(this.overideAnswerShuffle=f),this.dependsOn=i??-1,this.markdown=a===!0,c&&(this.explain=c),this.content=[],l&&(this.content=l),this.content.forEach(g=>{if(g.type==="text"){const v=g.data;v.text=Q(u,v.text,m)}else if(g.type==="image"){const v=g.data;v.alt=Q(u,v.alt,m),v.src=Q(u,v.src,m),v.caption=Q(u,v.caption,m)}else if(g.type==="video"||g.type==="audio"){const v=g.data;v.src=Q(u,v.src,m),v.caption=Q(u,v.caption,m)}else if(g.type==="table"){const v=g.data;v.table=Q(u,v.table,m)}})}}const Cr=`<!DOCTYPE html>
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
`,Ir=e=>Tn(`web
${e}`);class Ro extends xn{questionType=G.WEB;negativePoints=0;starter;solution;tests;rubric;fetch;constructor(t,n=!1,r={},s={}){const o=t.tests??[],i=t.rubric??[],l=Math.round((o.reduce((a,c)=>a+c.points,0)+i.reduce((a,c)=>a+c.points,0))*100)/100;super({...t,points:l},n,r,s),this.starter=t.starter??"",this.solution=t.solution??"",this.tests=o,this.rubric=i,this.fetch=t.fetch??[]}get startCode(){return this.starter.trim()?this.starter:Cr}answerOf(t){const n=t.answer;(!n||Array.isArray(n)||typeof n!="object"||typeof n.code!="string")&&(t.answer={code:this.startCode,result:null,ticked:[]});const r=t.answer;return Array.isArray(r.ticked)||(r.ticked=[]),r.result===void 0&&(r.result=null),r}hasCode(t){return t.code.trim()!==""&&t.code!==this.startCode}isChecked(t){return t.result!==null&&t.result.hash===Ir(t.code)&&t.result.passed.length===this.tests.length}autoEarned(t){return!t||!this.isChecked(t)?0:this.tests.reduce((n,r,s)=>n+(t.result.passed[s]?r.points:0),0)}selfEarned(t){return!t||t.result===null?0:[...new Set(t.ticked)].reduce((n,r)=>n+(this.rubric[r]?.points??0),0)}get testsMax(){return this.tests.reduce((t,n)=>t+n.points,0)}earned(t){return Math.round((this.autoEarned(t)+this.selfEarned(t))*100)/100}displayAnswers(t){if(!t||typeof t!="object"||typeof t.code!="string")return F(y("QUIZ_NOT_ANSWERED"));if(!this.isChecked(t))return F(y("WEB_REVIEW_NOT_CHECKED"));const n=t.result.passed.filter(Boolean).length,r=[y("WEB_REVIEW_TESTS",{passed:n,total:this.tests.length})];return this.rubric.length&&r.push(y("WRITTEN_REVIEW_TICKED",{n:new Set(t.ticked).size,total:this.rubric.length})),r.map(F).join("<br>")}displayCorrect(){return F(y("WEB_REVIEW_ALL"))}returnCorrectState(){return""}checkAnswer(t,n,r){const s=this.answerOf(t),o=this.earned(s);return this._score=o,t.correct=o>=this.points&&this.points>0,t.correct?this._scoreMakeup[0]+=this.points:o>0?(this._scoreMakeup[1]+=o,this._scoreMakeup[2]+=this.points-o):this._scoreMakeup[2]+=this.points,n(o),r(0),o}}const Rr={single_choice:G.SINGLE_CHOICE,multiple_choice:G.MULTIPLE_CHOICE,true_false:G.TRUE_FALSE,short_text:G.SHORT_TEXT,long_text:G.LONG_TEXT,numeric:G.NUMERIC,fill_in_the_blanks:G.FILL_IN_THE_BLANKS_TEXT,ordering:G.ORDERING,matching:G.MATCHING,image_hotspot:G.IMAGE_HOTSPOT,group:G.GROUP,code_completion:G.CODE_COMPLETION,code:G.CODE,info:G.INFO,diagram:G.DIAGRAM,written:G.WRITTEN,web:G.WEB,algorithm:G.ALGORITHM};function Pr(e,t,n){const r=i=>Rt(i,t,n),s=i=>i===void 0?void 0:r(i),o={xLabel:"xLabel"in e?s(e.xLabel):void 0,yLabel:"yLabel"in e?s(e.yLabel):void 0};switch(e.kind){case"bar":case"line":return C({kind:e.kind,labels:e.labels.map(r),series:e.series.map(i=>C({name:s(i.name),values:i.values})),...o});case"pie":return{kind:"pie",labels:e.labels.map(r),values:e.values};case"scatter":return C({kind:"scatter",series:e.series.map(i=>C({name:s(i.name),points:i.points})),...o});case"function":return C({kind:"function",functions:e.functions.map(i=>C({expr:i.expr,name:s(i.name)})),xMin:e.xMin,xMax:e.xMax,yMin:e.yMin,yMax:e.yMax,...o});case"distribution":return C({kind:"distribution",dist:e.dist,params:e.params.map(Number),show:e.show,shade:e.shade?.map(i=>C({from:i.from===void 0?void 0:Number(i.from),to:i.to===void 0?void 0:Number(i.to)})),xMin:e.xMin===void 0?void 0:Number(e.xMin),xMax:e.xMax===void 0?void 0:Number(e.xMax),...o})}}function Gr(e,t){if(!vt(e))return e;try{return vn(e,t)}catch(n){return console.error("[vars] could not draw the numbers of a question",n),e}}function Po(e,t,n=-1,r,s=Er()){const o=e.defaultLanguage??"en",i=h=>Rt(h,t,o),l=h=>(h??[]).map(d=>{switch(d.type){case"text":return{type:"text",data:{text:i(d.text)}};case"image":return{type:"image",data:C({src:i(d.src),alt:a(d.alt),caption:a(d.caption)})};case"video":case"audio":return{type:d.type,data:C({src:i(d.src),caption:a(d.caption)})};case"code":return{type:"code",data:{code:d.code,language:d.language}};case"table":return{type:"table",data:{table:i(d.table)}};case"math":return{type:"math",data:C({tex:d.tex,caption:a(d.caption)})};case"chart":return{type:"chart",data:C({chart:Pr(d.chart,t,o),caption:a(d.caption)})};case"drawio":return{type:"drawio",data:C({xml:d.xml,page:d.page,caption:a(d.caption)})}}}),a=h=>h===void 0?void 0:i(h),c=h=>(h??[]).map(d=>C({message:i(d.message),placement:d.placement,format:d.format,style:d.style})),f=h=>h.map(d=>C({type:d.type,tolerance:d.tolerance??d.mistakes,textBefore:i(d.textBefore),textAfter:i(d.textAfter),correct:typeof d.answer=="number"?d.answer:i(d.answer),options:d.choices?.map(p=>i(p))})),u=(h,d)=>(h??[]).filter(p=>typeof p.answer=="number"&&Number.isFinite(p.answer)).map(p=>C({target:d,value:p.answer,tolerance:p.tolerance,note:i(p.note)})),m=h=>{const d=[...h.type==="numeric"?u(h.traps,-1):[],...h.type==="fill_in_the_blanks"||h.type==="code_completion"?h.blanks.flatMap((b,w)=>u(b.traps,w)):[],...h.type==="written"?(h.answers??[]).flatMap((b,w)=>u(b.traps,w)):[]],p=a(h.explanation);return p||d.length?C({text:p||void 0,traps:d.length?d:void 0}):void 0},g=h=>{const d=C({markdown:e.markdown||void 0,id:h.id,dependsOn:h.dependsOn,question:i(h.question),content:l(h.content),points:h.points??0,negativePoints:h.negativePoints,required:h.required,answerOverride:h.fixedOrder?!0:void 0,warningMessage:c(h.warnings),explain:m(h)});switch(h.type){case"single_choice":case"multiple_choice":{const p=h.options.every(b=>"image"in b);d.renderType=p?"image":"text",d.options=h.options.map((b,w)=>C({text:i("image"in b?b.image:b.text),isCorrect:b.correct,id:w,why:a(b.why)||void 0}));break}case"true_false":d.correctAnswer=h.answer;break;case"short_text":d.correct=Sn(h.answers,t,o),h.mistakes!==void 0&&(d.tolerance=h.mistakes);break;case"long_text":d.correct=a(h.answer)??"";break;case"numeric":d.correct=h.answer,d.toleranceType=h.tolerance;break;case"fill_in_the_blanks":d.options=f(h.blanks),d.renderType=h.layout??"ordered",h.mix!==void 0&&(d.mix=h.mix),h.tableN!==void 0&&(d.tableN=h.tableN);break;case"ordering":d.options=h.items.map(p=>i(p)),d.correct=h.correctOrder.map(p=>i(p)),d.renderType=h.layout??"verticalNumbered";break;case"matching":d.options=h.slots.map(p=>({textBefore:i(p.textBefore),textAfter:i(p.textAfter),correct:i(p.answer)})),d.bank=h.bank.map(p=>i(p)),h.layout!==void 0&&(d.renderType=h.layout);break;case"image_hotspot":d.hotspotImage=i(h.image),d.hotspots=h.hotspots.map(p=>({x:p.x,y:p.y,correct:i(p.answer)})),d.bank=h.bank.map(p=>i(p));break;case"code_completion":d.language=h.language,d.codeTemplate=h.template,d.options=f(h.blanks);break;case"group":d.subQuestions=h.questions.map(g);break;case"info":d.points=0;break;case"written":{const p=h.answers??[];d.answers=p.map(b=>({label:i(b.label),answer:Number(b.answer),tolerance:b.tolerance,points:b.points})),d.solution=l(h.solution),d.rubric=h.rubric.map(b=>({text:i(b.text),points:b.points})),h.r&&(d.r={starter:h.r.starter??""}),d.points=Math.round((p.reduce((b,w)=>b+w.points,0)+h.rubric.reduce((b,w)=>b+w.points,0))*100)/100;break}case"web":d.starter=h.starter??"",d.solution=h.solution,d.tests=h.tests.map(p=>C({name:i(p.name),points:p.points,steps:p.steps,entries:p.entries})),d.rubric=(h.rubric??[]).map(p=>({text:i(p.text),points:p.points})),h.fetch?.length&&(d.fetch=h.fetch),d.points=Math.round((h.tests.reduce((p,b)=>p+b.points,0)+(h.rubric??[]).reduce((p,b)=>p+b.points,0))*100)/100;break;case"algorithm":d.task=Kn(h.task);break;case"diagram":d.kind=h.kind,d.solution=C({xml:h.solution.xml,page:h.solution.page}),d.checklist=h.checklist.map(p=>C({text:i(p.text),points:p.points,check:p.check})),d.points=Math.round(h.checklist.reduce((p,b)=>p+b.points,0)*100)/100;break;case"code":d.problemKey=h.problem,d.prefill=h.prefill??!1,d.lang=t;break}return{type:Rr[h.type],obj:d}},v=e.languages??[o],x=C({key:e.key,shuffleQuestions:e.shuffleQuestions,title:i(e.title),courseId:e.courseId,duration:e.duration,date:`${e.date}T00:00:00.000Z`,description:i(e.description),id:n,type:e.category,quizVersion:e.revision,tags:e.tags,supportedLanguages:v,defaultLanguage:o,selectedLanguage:t,source:r,math:e.math||void 0});return{questions:e.questions.map(h=>g(Gr(h,s))),hasTimer:e.timed,timer:e.timed?e.duration:0,quizSettings:x}}function C(e){for(const t of Object.keys(e))e[t]===void 0&&delete e[t];return e}const bt=640,pe=360,J=e=>`var(--c${e%6+1})`,X=e=>{if(e===0)return"0";const t=Math.abs(e);return t>=1e6||t<.001?e.toExponential(2).replace(/\.?0+e/,"e"):Number(e.toPrecision(4)).toString()};function ee(e,t,n=5){e===t&&(e-=1,t+=1);const r=(t-e)/n,s=10**Math.floor(Math.log10(r)),o=[1,2,2.5,5,10].map(c=>c*s).find(c=>c>=r)??10*s,i=Math.floor(e/o)*o,l=Math.ceil(t/o)*o,a=[];for(let c=i;c<=l+o/2;c+=o)a.push(Math.abs(c)<o*1e-9?0:c);return{lo:i,hi:l,values:a}}function ge(e,t,n){const r=n?64:48,s=bt-12,o=12,i=pe-40;return{left:r,right:s,top:o,bottom:i,x:l=>r+(l-e.lo)/(e.hi-e.lo)*(s-r),y:l=>i-(l-t.lo)/(t.hi-t.lo)*(i-o)}}function ve(e,t,n,r,s){let o="";for(const a of t)o+=`<line class="grid" x1="${e.left}" x2="${e.right}" y1="${e.y(a)}" y2="${e.y(a)}"/><text x="${e.left-6}" y="${e.y(a)+4}" text-anchor="end">${X(a)}</text>`;if(n)for(const a of n)o+=`<line class="grid" y1="${e.top}" y2="${e.bottom}" x1="${e.x(a)}" x2="${e.x(a)}"/><text x="${e.x(a)}" y="${e.bottom+16}" text-anchor="middle">${X(a)}</text>`;const i=t[0]<=0&&t[t.length-1]>=0?e.y(0):e.bottom;o+=`<line class="axis" x1="${e.left}" x2="${e.right}" y1="${i}" y2="${i}"/>`;const l=n&&n[0]<=0&&n[n.length-1]>=0?e.x(0):e.left;return o+=`<line class="axis" x1="${l}" x2="${l}" y1="${e.top}" y2="${e.bottom}"/>`,r&&(o+=`<text class="axis-title" x="${(e.left+e.right)/2}" y="${pe-4}" text-anchor="middle">${F(r)}</text>`),s&&(o+=`<text class="axis-title" transform="translate(14 ${(e.top+e.bottom)/2}) rotate(-90)" text-anchor="middle">${F(s)}</text>`),o}function Fe(e){return e.length<2&&!e[0]?"":`<div class="flex flex-wrap gap-x-4 gap-y-1 mb-2 text-xs text-foreground">${e.map((t,n)=>`<span class="inline-flex items-center gap-1.5"><span class="swatch" style="background:${J(n)}"></span>${F(t??`${n+1}`)}</span>`).join("")}</div>`}function Fr(e){const t=e.series.flatMap(a=>a.values),n=ee(Math.min(0,...t),Math.max(0,...t)),r=e.labels.length,s=ge({lo:0,hi:r},n,e.yLabel),o=(s.right-s.left)/r;let i=ve(s,n.values,null,e.xLabel,e.yLabel);const l=Math.ceil(r/Math.max(1,Math.floor((s.right-s.left)/56)));if(e.labels.forEach((a,c)=>{if(c%l)return;const f=a.length>14?a.slice(0,13)+"…":a;i+=`<text x="${s.left+o*(c+.5)}" y="${s.bottom+16}" text-anchor="middle">${F(f)}</text>`}),e.kind==="bar"){const a=o*.8,c=a/e.series.length;e.series.forEach((f,u)=>f.values.forEach((m,g)=>{const v=s.left+o*g+o*.1+c*u,x=s.y(Math.max(0,m)),h=s.y(Math.min(0,m));i+=`<rect class="mark" x="${v}" y="${x}" width="${Math.max(1,c-2)}" height="${Math.max(.5,h-x)}" rx="2" fill="${J(u)}"><title>${F(`${f.name?f.name+" · ":""}${e.labels[g]}: ${X(m)}`)}</title></rect>`}))}else e.series.forEach((a,c)=>{const f=a.values.map((u,m)=>[s.left+o*(m+.5),s.y(u)]);i+=`<polyline fill="none" stroke="${J(c)}" stroke-width="2.5" stroke-linejoin="round" points="${f.map(u=>u.join(",")).join(" ")}"/>`,f.forEach(([u,m],g)=>i+=`<circle class="mark" cx="${u}" cy="${m}" r="4" fill="${J(c)}"><title>${F(`${a.name?a.name+" · ":""}${e.labels[g]}: ${X(a.values[g])}`)}</title></circle>`)});return Fe(e.series.map(a=>a.name))+ie(i)}function jr(e){const t=e.values.reduce((l,a)=>l+a,0),n=bt/2,r=pe/2,s=pe/2-16;let o=-Math.PI/2,i="";return e.values.forEach((l,a)=>{if(l<=0)return;const c=l/t,f=o+c*2*Math.PI,u=`<title>${F(`${e.labels[a]}: ${X(l)} (${X(c*100)}%)`)}</title>`;if(c>=.9999)i+=`<circle class="mark" cx="${n}" cy="${r}" r="${s}" fill="${J(a)}">${u}</circle>`;else{const m=g=>`${n+s*Math.cos(g)} ${r+s*Math.sin(g)}`;i+=`<path class="mark" d="M ${n} ${r} L ${m(o)} A ${s} ${s} 0 ${c>.5?1:0} 1 ${m(f)} Z" fill="${J(a)}" stroke="var(--card)" stroke-width="2">${u}</path>`}if(c>=.06){const m=(o+f)/2;i+=`<text x="${n+s*.62*Math.cos(m)}" y="${r+s*.62*Math.sin(m)+4}" text-anchor="middle" style="fill:#fff;font-weight:600">${Math.round(c*100)}%</text>`}o=f}),Fe(e.labels)+ie(i)}function Wr(e){const t=e.series.flatMap(i=>i.points),n=ee(Math.min(...t.map(i=>i[0])),Math.max(...t.map(i=>i[0]))),r=ee(Math.min(...t.map(i=>i[1])),Math.max(...t.map(i=>i[1]))),s=ge(n,r,e.yLabel);let o=ve(s,r.values,n.values,e.xLabel,e.yLabel);return e.series.forEach((i,l)=>i.points.forEach(([a,c])=>o+=`<circle class="mark" cx="${s.x(a)}" cy="${s.y(c)}" r="4.5" fill="${J(l)}" fill-opacity="0.85"><title>${F(`${i.name?i.name+" · ":""}(${X(a)}, ${X(c)})`)}</title></circle>`)),Fe(e.series.map(i=>i.name))+ie(o)}function Br(e){const n=e.functions.map(u=>{let m=null;try{m=Gt(u.expr)}catch{}return Array.from({length:481},(g,v)=>{const x=e.xMin+(e.xMax-e.xMin)*v/480,h=m?ae(m,x):NaN;return[x,h]})});let r=e.yMin,s=e.yMax;if(r===void 0||s===void 0){const u=n.flat().map(g=>g[1]).filter(Number.isFinite).sort((g,v)=>g-v);r=u.length?u[Math.floor(u.length*.02)]:-1,s=u.length?u[Math.ceil(u.length*.98)-1]:1;const m=(s-r)*.08||1;r-=m,s+=m}const o=ee(e.xMin,e.xMax),i=ee(r,s),l=ge({lo:e.xMin,hi:e.xMax},i,e.yLabel);let a=ve(l,i.values,o.values.filter(u=>u>=e.xMin-1e-9&&u<=e.xMax+1e-9),e.xLabel,e.yLabel);const c=i.hi-i.lo;n.forEach((u,m)=>{let g="",v=!1,x=null;for(const[h,d]of u){if(!(Number.isFinite(d)&&d>i.lo-c*3&&d<i.hi+c*3&&!(x!==null&&Math.abs(d-x)>c*1.5))){v=!1,x=Number.isFinite(d)?d:null;continue}const b=Math.min(Math.max(l.y(d),l.top-40),l.bottom+40);g+=`${v?"L":"M"} ${l.x(h).toFixed(1)} ${b.toFixed(1)} `,v=!0,x=d}a+=`<path d="${g}" fill="none" stroke="${J(m)}" stroke-width="2.5" stroke-linejoin="round"><title>${F(e.functions[m].name??`y = ${e.functions[m].expr}`)}</title></path>`});const f=`<clipPath id="sh-clip-${De}"><rect x="${l.left}" y="${l.top}" width="${l.right-l.left}" height="${l.bottom-l.top}"/></clipPath>`;return a=a.replace(/<path d=/g,`<path clip-path="url(#sh-clip-${De})" d=`),De++,Fe(e.functions.map(u=>u.name??`y = ${u.expr}`))+ie(f+a)}let De=0;function Ur(e,t){const[n,r,s]=t;switch(e){case"norm":return{d:o=>Yt(o,n,r),p:o=>it(o,n,r),q:o=>Xt(o,n,r),discrete:!1};case"t":return{d:o=>sn(o,n),p:o=>ct(o,n),q:o=>Se(o,n),discrete:!1};case"chisq":return{d:o=>rn(o,n),p:o=>on(o,n),q:o=>Ve(o,n),discrete:!1,lo:0};case"f":return{d:o=>an(o,n,r),p:o=>ut(o,n,r),q:o=>Ye(o,n,r),discrete:!1,lo:0};case"exp":return{d:o=>en(o,n),p:o=>tn(o,n),q:o=>nn(o,n),discrete:!1,lo:0};case"gamma":return{d:o=>at(o,n,r),p:o=>lt(o,n,r),q:o=>Te(o,n,r),discrete:!1,lo:0};case"unif":{const o=(r-n)*.15;return{d:i=>Qt(i,n,r),p:i=>Zt(i,n,r),q:i=>Jt(i,n,r),discrete:!1,lo:n-o,hi:r+o}}case"binom":return{d:o=>ln(o,n,r),p:o=>dt(o,n,r),q:o=>cn(o,n,r),discrete:!0,lo:0,hi:n};case"pois":return{d:o=>un(o,n),p:o=>ft(o,n),q:o=>ht(o,n),discrete:!0,lo:0};case"geom":return{d:o=>dn(o,n),p:o=>mt(o,n),q:o=>Xe(o,n),discrete:!0,lo:0};case"nbinom":return{d:o=>fn(o,n,r),p:o=>pt(o,n,r),q:o=>Qe(o,n,r),discrete:!0,lo:0};case"hyper":return{d:o=>Le(o,n,r,s),p:o=>gt(o,n,r,s),q:o=>Ze(o,n,r,s),discrete:!0,lo:Math.max(0,s-r),hi:Math.min(s,n)}}return null}const qr=(e,t)=>!!t?.some(n=>(n.from===void 0||e>=n.from-1e-9)&&(n.to===void 0||e<=n.to+1e-9));function Hr(e){const t=Ur(e.dist,e.params);if(!t||e.params.some(d=>!Number.isFinite(d)))throw new Error(`can't draw ${e.dist}(${e.params.join(", ")})`);const n=e.show==="cdf";let r=e.xMin??t.lo??t.q(.001),s=e.xMax??t.hi??t.q(t.discrete?.999:.995);if(e.xMin===void 0&&t.lo===void 0&&!t.discrete&&(r=t.q(.005)),e.dist==="t"&&e.xMin===void 0){const d=Math.max(4,Math.abs(t.q(.995)));r=-d,s=e.xMax??d}s>r||(s=r+1);let o="";if(t.discrete){const d=Math.ceil(r),p=Math.floor(s),b=Array.from({length:Math.min(200,p-d+1)},(T,S)=>d+S),w=b.map(T=>n?t.p(T):t.d(T)),M=ee(0,Math.max(...w,n?1:0)*1.05),$=ge({lo:d-.6,hi:p+.6},M,e.yLabel),E=Math.max(1,Math.ceil(b.length/12));o+=ve($,M.values,b.filter((T,S)=>S%E===0),e.xLabel,e.yLabel);const A=Math.max(2,Math.min(40,($.right-$.left)/b.length*.7));return b.forEach((T,S)=>{const U=qr(T,e.shade);o+=`<rect class="mark" x="${($.x(T)-A/2).toFixed(1)}" y="${$.y(w[S]).toFixed(1)}" width="${A.toFixed(1)}" height="${Math.max(0,$.bottom-$.y(w[S])).toFixed(1)}" fill="${U?"var(--c2)":"var(--c1)"}" fill-opacity="${U?.95:.75}"><title>${F(`${n?"F":"P"}(${T}) = ${X(w[S])}`)}</title></rect>`}),ie(o)}const i=400,l=Array.from({length:i+1},(d,p)=>r+(s-r)*p/i),a=l.map(d=>n?t.p(d):t.d(d)),c=a.filter(Number.isFinite),f=[...c].sort((d,p)=>d-p),u=n?1:Math.min(Math.max(...c),(f[Math.floor(f.length*.98)]??1)*1.6),m=ee(0,u*1.05),g=ge({lo:r,hi:s},m,e.yLabel),v=ee(r,s);o+=ve(g,m.values,v.values.filter(d=>d>=r-1e-9&&d<=s+1e-9),e.xLabel,e.yLabel);const x=d=>Math.min(Math.max(g.y(Number.isFinite(d)?d:m.hi),g.top),g.bottom);if(!n)for(const d of e.shade??[]){const p=Math.max(r,d.from??r),b=Math.min(s,d.to??s);if(!(b>p))continue;const w=Array.from({length:121},($,E)=>p+(b-p)*E/120);let M=`M ${g.x(p).toFixed(1)} ${g.bottom} `;for(const $ of w)M+=`L ${g.x($).toFixed(1)} ${x(t.d($)).toFixed(1)} `;M+=`L ${g.x(b).toFixed(1)} ${g.bottom} Z`,o+=`<path d="${M}" fill="var(--c2)" fill-opacity="0.45" stroke="none"><title>${F(`P{${d.from??"−∞"} < X < ${d.to??"∞"}} = ${X(t.p(d.to??1/0)-t.p(d.from??-1/0))}`)}</title></path>`}let h="";return l.forEach((d,p)=>h+=`${p?"L":"M"} ${g.x(d).toFixed(1)} ${x(a[p]).toFixed(1)} `),o+=`<path d="${h}" fill="none" stroke="var(--c1)" stroke-width="2.5" stroke-linejoin="round"/>`,ie(o)}const ie=e=>`<svg viewBox="0 0 ${bt} ${pe}" role="img" xmlns="http://www.w3.org/2000/svg">${e}</svg>`;function Go(e,t){let n;try{n=e.kind==="pie"?jr(e):e.kind==="scatter"?Wr(e):e.kind==="function"?Br(e):e.kind==="distribution"?Hr(e):Fr(e)}catch(r){console.error("[chart]",r),n='<p class="text-sm text-destructive">Chart could not be drawn.</p>'}return`<figure class="sh-chart my-4 rounded-lg border border-border bg-card p-4" data-chart="${e.kind}">${n}${t?`<figcaption class="mt-2 text-sm text-muted-foreground">${F(t)}</figcaption>`:""}</figure>`}const Dr=`// 6.2: the SeisHub harness. It is put at the top of the student's page, which runs in a sandboxed iframe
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
`,Kr="__shLoop",zr=new Set(["return","typeof","instanceof","in","of","new","delete","void","throw","case","do","else","yield","await"]);function Vr(e){const t=[];let n=0;const r=e.length,s=()=>t[t.length-1],o=()=>{const a=s();return a?a.kind==="num"||a.kind==="str"?!1:a.kind==="id"?zr.has(a.text):!(a.text===")"||a.text==="]"||a.text==="}"):!0},i=a=>{let c=a;for(;c<r;){const f=e[c];if(f==="\\")c+=2;else{if(f==="`")return c+1;if(f==="$"&&e[c+1]==="{"){c+=2;let u=1;for(;c<r&&u>0;){const m=e[c];m==="'"||m==='"'?c=l(c+1,m):m==="`"?c=i(c+1):(m==="{"?u++:m==="}"&&u--,c++)}}else c++}}return r},l=(a,c)=>{let f=a;for(;f<r;){const u=e[f];if(u==="\\")f+=2;else{if(u===c)return f+1;if(u===`
`)return f;f++}}return r};for(;n<r;){const a=e[n];if(a===" "||a==="	"||a===`
`||a==="\r"||a==="\f"||a==="\v"||a===" "||a==="\uFEFF"){n++;continue}if(a==="/"&&e[n+1]==="/"){const c=e.indexOf(`
`,n);n=c<0?r:c;continue}if(a==="/"&&e[n+1]==="*"){const c=e.indexOf("*/",n+2);n=c<0?r:c+2;continue}if(a==="<"&&e.startsWith("<!--",n)){const c=e.indexOf(`
`,n);n=c<0?r:c;continue}if(a==="'"||a==='"'){const c=l(n+1,a);t.push({kind:"str",text:e.slice(n,c),start:n,end:c}),n=c;continue}if(a==="`"){const c=i(n+1);t.push({kind:"str",text:"`",start:n,end:c}),n=c;continue}if(a==="/"&&o()){let c=n+1,f=!1;for(;c<r;){const u=e[c];if(u==="\\")c+=2;else{if(u===`
`)break;if(f)u==="]"&&(f=!1),c++;else if(u==="[")f=!0,c++;else if(u==="/"){c++;break}else c++}}for(;c<r&&/[a-z]/i.test(e[c]);)c++;t.push({kind:"str",text:e.slice(n,c),start:n,end:c}),n=c;continue}if(/[A-Za-z_$\u0080-￿]/.test(a)){let c=n+1;for(;c<r&&/[\w$\u0080-￿]/.test(e[c]);)c++;t.push({kind:"id",text:e.slice(n,c),start:n,end:c}),n=c;continue}if(/[0-9]/.test(a)||a==="."&&/[0-9]/.test(e[n+1]??"")){let c=n+1;for(;c<r&&/[\w.]/.test(e[c]);)c++;t.push({kind:"num",text:e.slice(n,c),start:n,end:c}),n=c;continue}t.push({kind:"punct",text:a,start:n,end:n+1}),n++}return t}function Yr(e,t=0){let n;try{n=Vr(e)}catch{return{code:e,loops:0}}const r=[];let s=t;const o=a=>{let c=0;for(let f=a;f<n.length;f++){const u=n[f].text;if(n[f].kind==="punct"){if(u==="("||u==="["||u==="{")c++;else if((u===")"||u==="]"||u==="}")&&(c--,c===0))return u===")"?f:-1}}return-1};for(let a=0;a<n.length;a++){const c=n[a];if(c.kind!=="id"||c.text!=="while"&&c.text!=="for")continue;const f=n[a-1];if(f&&f.kind==="punct"&&f.text===".")continue;const u=a+1;if(c.text==="for"&&n[u]?.kind==="id"&&n[u].text==="await"||n[u]?.text!=="(")continue;const m=o(u);if(m<0)continue;const g=`${Kr}(${s})`;if(c.text==="while"){if(m===u+1)continue;r.push({at:n[u].end,insert:`${g} && (`},{at:n[m].start,insert:")"}),s++;continue}const v=[];let x=0;for(let p=u+1;p<m;p++){const b=n[p];b.kind==="punct"&&(b.text==="("||b.text==="["||b.text==="{"?x++:b.text===")"||b.text==="]"||b.text==="}"?x--:b.text===";"&&x===0&&v.push(p))}if(v.length!==2)continue;const[h,d]=v;d===h+1?r.push({at:n[h].end,insert:` ${g}`}):r.push({at:n[h].end,insert:` ${g} && (`},{at:n[d].start,insert:")"}),s++}if(!r.length)return{code:e,loops:0};r.sort((a,c)=>a.at-c.at);let i="",l=0;for(const a of r)i+=e.slice(l,a.at)+a.insert,l=a.at;return i+=e.slice(l),{code:i,loops:s-t}}const Xr=/(<script\b)([^>]*)(>)([\s\S]*?)(<\/script\s*>)/gi;function Qr(e){let t=0;return e.replace(Xr,(n,r,s,o,i,l)=>{if(/\bsrc\s*=/i.test(s))return n;const a=/\btype\s*=\s*["']?([^"'\s>]+)/i.exec(s)?.[1]?.toLowerCase();if(a&&!/^(text\/javascript|application\/javascript|module|text\/ecmascript)$/.test(a))return n;const c=Yr(i,t);return t+=c.loops,`${r}${s}${o}${c.code}${l}`})}const wn="allow-scripts allow-forms",Zr=6e4;let Jr=0;const Mn=()=>`${Date.now().toString(36)}-${(Jr++).toString(36)}-${Math.random().toString(36).slice(2)}`;function En(e,t){const n=`<script>window.__SH_CONFIG=${JSON.stringify(t).replace(/</g,"\\u003c")};<\/script><script>${Dr.replace(/<\/script/gi,"<\\/script")}<\/script>`,r=Qr(e);for(const s of[/<head\b[^>]*>/i,/<html\b[^>]*>/i,/<!doctype[^>]*>/i]){const o=s.exec(r);if(o)return r.slice(0,o.index+o[0].length)+n+r.slice(o.index+o[0].length)}return n+r}let de={loop:"Infinite loop stopped",alert:"alert",confirm:"confirm"};function eo(e){de=e}const to=()=>{let e=document.getElementById("seishub-web-tests");return e||(e=document.createElement("div"),e.id="seishub-web-tests",e.setAttribute("aria-hidden","true"),e.style.cssText="position:fixed;left:-12000px;top:0;width:1024px;height:768px;overflow:hidden;opacity:0;pointer-events:none",document.body.appendChild(e)),e};function no(e,t,n,r=[]){return new Promise(s=>{const o=Mn(),i=document.createElement("iframe");i.setAttribute("sandbox",wn),i.style.cssText="width:1024px;height:768px;border:0";let l=!1;const a=u=>{l||(l=!0,clearTimeout(c),window.removeEventListener("message",f),i.remove(),s(u))},c=setTimeout(()=>a({passed:!1,code:"timeout"}),Zr),f=u=>{if(u.source!==i.contentWindow)return;const m=u.data;!m||m.nonce!==o||(m.type==="ready"?i.contentWindow?.postMessage({type:"run",nonce:o,steps:t.steps,entries:t.entries},"*"):m.type==="result"&&a({passed:!!m.passed,step:m.step,code:m.code,params:m.params,errors:m.errors?.length?m.errors:void 0}))};window.addEventListener("message",f),i.srcdoc=En(e,{mode:"test",nonce:o,seed:n,loopMessage:de.loop,fetch:r}),to().appendChild(i)})}async function Fo(e,t,n,r=[]){const s=[];for(let o=0;o<t.length;o++)n?.(o,t.length),s.push(await no(e,t[o],1e3+o,r));return n?.(t.length,t.length),s}function ro(e,t,n=[]){const r=Mn(),s=document.createElement("iframe");s.setAttribute("sandbox",wn),s.setAttribute("data-web-preview",""),s.title="Preview";const o=i=>{if(!s.isConnected)return void window.removeEventListener("message",o);if(i.source!==s.contentWindow)return;const l=i.data;l?.nonce===r&&l.type==="preview-error"&&l.message&&t(l.message)};return window.addEventListener("message",o),s.srcdoc=En(e,{mode:"preview",nonce:r,loopMessage:de.loop,alertLabel:de.alert,confirmLabel:de.confirm,fetch:n}),s}const oo=()=>eo({loop:y("WEB_LOOP"),alert:y("WEB_ALERT"),confirm:y("WEB_CONFIRM")});function jo(e,t,n=[]){oo();const r=_("ul",{class:"space-y-1 empty:hidden","data-web-errors":""}),s=ro(e,l=>{r.children.length>=5||r.append(_("li",{class:"text-xs font-mono text-destructive break-words"},l))},n);s.className="block w-full bg-white",s.style.height="420px";const o=_("div",{class:"rounded-lg border border-border overflow-hidden",style:"resize: vertical; height: 422px; min-height: 160px",[t]:""},s);return new ResizeObserver(()=>s.style.height=`${o.clientHeight-2}px`).observe(o),_("div",{class:"space-y-2"},o,r)}const _e=e=>{if(typeof e=="string")return e;if(Array.isArray(e))return e[0];const t=e.text!==void 0?Array.isArray(e.text)?e.text[0]:e.text:e.selector??`#${(e.index??0)+1}`;return e.entry===void 0?t:`${t} (${$n(e.entry)})`},$n=e=>{if(e==="last"||e===-1)return y("WEB_ENTRY_LAST");const t=typeof e=="number"?e<0?e:e+1:Number(e);return t<0?y("WEB_ENTRY_FROM_END",{n:-t}):y("WEB_ENTRY",{n:t})},It=e=>e.split("/").map(t=>y(`WEB_COLOR_${t.toUpperCase()}`)).join(" / ");function so(e){return"fill"in e?y("WEB_STEP_FILL",{target:_e(e.fill),value:e.value}):"select"in e?y("WEB_STEP_SELECT",{target:_e(e.select),value:Array.isArray(e.value)?e.value[0]:e.value}):"check"in e?y("WEB_STEP_CHECK",{target:_e(e.check)}):"click"in e?y("WEB_STEP_CLICK",{target:_e(e.click)}):"wait"in e?y("WEB_STEP_WAIT",{ms:e.wait}):"random"in e?y("WEB_STEP_RANDOM"):y("WEB_STEP_EXPECT")}function Wo(e,t){const n={...e.params??{}};n.entry!==void 0&&(n.entry=$n(n.entry)),typeof n.expected=="string"&&e.code==="entry_color"&&(n.expected=It(n.expected)),typeof n.got=="string"&&e.code==="entry_color"&&(n.got=It(n.got)),typeof n.type=="string"&&(n.type=y(`WEB_CHART_${n.type.toUpperCase()}`)),typeof n.got=="string"&&n.got.length>80&&(n.got=`${n.got.slice(0,80)}…`);const r=`WEB_FAIL_${(e.code??"bad_step").toUpperCase()}`,s=y(r,n),o=s===r?y("WEB_FAIL_BAD_STEP"):s;if(e.step===void 0||!t[e.step])return o.charAt(0).toUpperCase()+o.slice(1);const i=t[e.step];return`${"expect"in i?y("WEB_STEP_N",{n:e.step+1}):y("WEB_STEP_N_DOING",{n:e.step+1,step:so(i)})}: ${o}`}const io=e=>Math.round(e*100)/100,ao=(e,t)=>y(`ALGO_ASK_${e.engine.toUpperCase()}_${t.toUpperCase()}`);class Bo extends xn{questionType=G.ALGORITHM;negativePoints=0;task;#e;constructor(t,n=!1,r={},s={}){super(t,n,r,s),this.task=t.task}get solved(){if(this.#e===void 0)try{this.#e=Ut(this.task)}catch(t){console.error("[algorithm] the task can't be worked out",t),this.#e=null}return this.#e}get right(){return this.solved?Ht(this.solved):{}}answerOf(t){const n=t.answer;return(!n||Array.isArray(n)||typeof n!="object")&&(t.answer={}),t.answer}isGiven(t){return this.task.asks.some(n=>ze(n,t))}share(t,n){return this.solved&&ze(t,n)?qt(this.solved,t,n):0}earned(t){const n=this.task.asks;return io(this.points*n.reduce((r,s)=>r+this.share(s,t),0)/n.length)}lines(t,n){const r=this.solved;return r?this.task.asks.map(s=>{const o=Qn(r,s,t)||y("QUIZ_NOT_ANSWERED"),i=n?this.share(s,t)===1?"✓ ":"✗ ":"";return F(`${i}${ao(this.task,s)}: ${o}`)}).join("<br>"):F(y("ALGO_BROKEN"))}displayAnswers(t){return!t||typeof t!="object"||Array.isArray(t)||!this.isGiven(t)?F(y("QUIZ_NOT_ANSWERED")):this.lines(t,!0)}displayCorrect(){return this.lines(this.right,!1)}returnCorrectState(){return""}checkAnswer(t,n=()=>{},r=()=>{}){const s=this.answerOf(t),o=this.earned(s);return this._score=o,t.correct=this.points>0&&o>=this.points,t.correct?this._scoreMakeup[0]+=this.points:o>0?(this._scoreMakeup[1]+=o,this._scoreMakeup[2]+=this.points-o):this._scoreMakeup[this.isGiven(s)?2:3]+=this.points,n(o),r(0),o}}const lo="http://www.w3.org/2000/svg";function j(e,t,...n){const r=document.createElementNS(lo,e);for(const[s,o]of Object.entries(t))o!==void 0&&r.setAttribute(s,String(o));for(const s of n)s!==null&&r.append(s);return r}const Z=(e,t,n,r={})=>j("text",{x:e,y:t,"text-anchor":"middle","dominant-baseline":"central",fill:"var(--foreground)","font-size":14,...r},n);function _n(e,t,n,r){const s=document.createElement("div");s.className="overflow-x-auto rounded-lg border border-border bg-card";const o=j("svg",{viewBox:`0 0 ${e} ${t}`,role:"group","aria-label":n,style:`display:block;margin:auto;width:100%;min-width:${Math.min(e,480)*.75}px;max-width:${e}px;height:auto`},...r);return s.append(o),s}function On(e,t,n){n&&(e.setAttribute("tabindex","0"),e.setAttribute("role","button"),e.setAttribute("aria-label",t),e.setAttribute("style","cursor:pointer"),e.setAttribute("class","focus-visible:outline-none focus-visible:[filter:drop-shadow(0_0_4px_var(--primary))]"),e.addEventListener("click",n),e.addEventListener("keydown",r=>{const s=r.key;s!=="Enter"&&s!==" "||(r.preventDefault(),n())}))}const D=19,fe=e=>Math.max(D,Math.max(e.id.length*8.5,(e.note?.length??0)*6)/2+9),kn=(e,t,n)=>{const r=n.x-t.x,s=n.y-t.y,o=Math.max(0,Math.min(1,((e.x-t.x)*r+(e.y-t.y)*s)/(r*r+s*s||1)));return Math.hypot(e.x-t.x-o*r,e.y-t.y-o*s)},Oe=(e,t,n)=>Math.sign((t.x-e.x)*(n.y-e.y)-(t.y-e.y)*(n.x-e.x)),co=(e,t,n,r)=>Oe(e,t,n)*Oe(e,t,r)<0&&Oe(n,r,e)*Oe(n,r,t)<0,ke=new Map;function uo(e){const{nodes:t,edges:n,start:r}=e;if(t.every(l=>l.x!==void 0&&l.y!==void 0))return{width:640,height:380,at:new Map(t.map(f=>[f.id,{x:46+f.x/100*548,y:46+f.y/100*288}]))};const s=JSON.stringify([r,t.map(l=>[l.id,l.note?.length]),n.map(l=>[l.from,l.to])]),o=ke.get(s);if(o)return o;let i;if(r===void 0){const l=Math.max(80,t.length*17),a=2*l+110;i={width:a,height:a-30,at:new Map(t.map((c,f)=>{const u=-Math.PI/2+2*Math.PI*f/t.length;return[c.id,{x:a/2+l*Math.cos(u),y:(a-30)/2+l*Math.sin(u)}]}))}}else{const l=new Map([[r,0]]),a=[r];for(;a.length;){const M=a.shift();for(const $ of n)for(const[E,A]of[[$.from,$.to],[$.to,$.from]])E!==M||l.has(A)||(l.set(A,l.get(M)+1),a.push(A))}const c=Math.max(...l.values());for(const M of t)l.has(M.id)||l.set(M.id,c+1);const f=Array.from({length:Math.max(...l.values())+1},()=>[]);for(const M of t)f[l.get(M.id)].push(M.id);const u=Math.max(...f.map(M=>M.length)),m=Math.max(125,2*Math.max(...t.map(fe))+60),g=Math.max(360,(f.length-1)*m+130),v=Math.max(230,u*88+50),x=hn(740),h=new Map(t.map(M=>[M.id,fe(M)]));let d=1/0,p=new Map;for(let M=0;M<600&&d>0;M++){const $=new Map;f.forEach((A,T)=>{const S=[...A];if(M)for(let R=S.length-1;R>0;R--){const K=Math.floor(x()*(R+1));[S[R],S[K]]=[S[K],S[R]]}const U=v/(S.length+1);S.forEach((R,K)=>$.set(R,{x:(g-(f.length-1)*m)/2+T*m+(M?(x()-.5)*34:K%2?14:0),y:Math.max(40,Math.min(v-40,U*(K+1)+(M?(x()-.5)*Math.min(50,U*.5):0)))}))});let E=0;n.forEach((A,T)=>{const S=$.get(A.from),U=$.get(A.to);for(const R of t)R.id!==A.from&&R.id!==A.to&&kn($.get(R.id),S,U)<h.get(R.id)+5&&(E+=60);for(const R of n.slice(T+1))co(S,U,$.get(R.from),$.get(R.to))&&(E+=10)}),t.forEach((A,T)=>t.slice(T+1).forEach(S=>{const U=$.get(A.id),R=$.get(S.id);Math.abs(U.x-R.x)<h.get(A.id)+h.get(S.id)+8&&Math.abs(U.y-R.y)<2*D+14&&(E+=80)})),E<d&&(d=E,p=$)}const b=[...p.values()].map(M=>M.y),w=Math.min(...b)-46;for(const M of p.values())M.y-=w;i={width:g,height:Math.max(...b)-w+40,at:p}}return ke.size>200&&ke.clear(),ke.set(s,i),i}let fo=0;function ho(e){const{at:t,width:n,height:r}=uo(e),s=`algo-arrow-${++fo}`,o=[],i=[],l=[],a=e.edges.map(u=>{const m=t.get(u.from),g=t.get(u.to),v=Math.hypot(g.x-m.x,g.y-m.y)||1,x=(g.x-m.x)/v,h=(g.y-m.y)/v,d=b=>{const w=fe(e.nodes.find(M=>M.id===b));return Math.min(Math.abs(x)>1e-6?w/Math.abs(x):1/0,Math.abs(h)>1e-6?D/Math.abs(h):1/0)+2},p=u.arrow&&e.edges.some(b=>b!==u&&b.arrow&&b.from===u.to&&b.to===u.from)?6:0;return[{x:m.x+x*d(u.from)-h*p,y:m.y+h*d(u.from)+x*p},{x:g.x-x*(d(u.to)+(u.arrow?3:0))-h*p,y:g.y-h*(d(u.to)+(u.arrow?3:0))+x*p}]});e.edges.forEach((u,m)=>{const[g,v]=a[m],x=e.way?.has(`${u.from}
${u.to}`)||!u.arrow&&e.way?.has(`${u.to}
${u.from}`);if(o.push(j("line",{x1:g.x,y1:g.y,x2:v.x,y2:v.y,stroke:x?"var(--primary)":"var(--muted-foreground)","stroke-width":x?3.5:1.5,"marker-end":u.arrow?`url(#${s})`:void 0,"data-edge":`${u.from}-${u.to}`})),u.label===void 0)return;const h=u.label.length*7.5+8;let d={x:0,y:0,cost:1/0};for(const p of[.5,.4,.6,.32,.68,.25,.75]){const b={x:g.x+(v.x-g.x)*p,y:g.y+(v.y-g.y)*p};let w=0;for(const M of l)Math.abs(M.x-b.x)<(M.w+h)/2+2&&Math.abs(M.y-b.y)<18&&(w+=100);for(const M of e.nodes)Math.abs(t.get(M.id).x-b.x)<fe(M)+h/2&&Math.abs(t.get(M.id).y-b.y)<D+9&&(w+=100);a.forEach(([M,$],E)=>{E!==m&&kn(b,M,$)<11&&(w+=10)}),w<d.cost&&(d={...b,cost:w})}l.push({...d,w:h}),i.push(j("rect",{x:d.x-h/2,y:d.y-9,width:h,height:18,rx:4,fill:"var(--card)"}),Z(d.x,d.y,u.label,{"font-size":13,"font-weight":600,"data-cost":`${u.from}-${u.to}`}))});const c=e.nodes.map(u=>{const{x:m,y:g}=t.get(u.id),v=e.marks?.get(u.id)??[],x=fe(u),h=v.includes("wrong")?"var(--destructive)":v.includes("right")?"var(--success)":v.includes("chosen")?"var(--primary)":null,d=e.badges?.get(u.id),p=d?Math.max(18,d.length*6.5+8):0,b=j("g",{"data-node":u.id,"data-marks":v.join(" ")||void 0},v.includes("goal")?j("rect",{x:m-x-4,y:g-D-4,width:2*x+8,height:2*D+8,rx:D+4,fill:"none",stroke:"var(--foreground)","stroke-width":1.5}):null,j("rect",{x:m-x,y:g-D,width:2*x,height:2*D,rx:D,fill:h?`color-mix(in srgb, ${h} 18%, var(--card))`:"var(--card)",stroke:h??"var(--foreground)","stroke-width":h?2.5:1.5}),Z(m,u.note?g-5:g,u.id,{"font-weight":700}),u.note?Z(m,g+9,u.note,{"font-size":10.5,fill:"var(--muted-foreground)"}):null,v.includes("start")?j("path",{d:`M${m-x-26},${g} h16 m-5,-5 l5,5 l-5,5`,fill:"none",stroke:"var(--foreground)","stroke-width":2}):null,d?j("rect",{x:m+x*.7-p/2+4,y:g-D-11,width:p,height:17,rx:8.5,fill:"var(--primary)"}):null,d?Z(m+x*.7+4,g-D-2.5,d,{"font-size":11,"font-weight":700,fill:"var(--primary-foreground)"}):null);return On(b,u.id,e.onNode&&(()=>e.onNode(u.id))),b}),f=j("defs",{},j("marker",{id:s,viewBox:"0 0 10 10",refX:9,refY:5,markerWidth:9,markerHeight:9,markerUnits:"userSpaceOnUse",orient:"auto-start-reverse"},j("path",{d:"M0,0 L10,5 L0,10 z",fill:"var(--muted-foreground)"})));return _n(n,r,e.label,[f,...o,...i,...c])}function mo(e){const{result:t}=e,n=46,r=e.notes?96:84,s=40,o=new Map;let i=0;const l=p=>{const b=t.byId.get(p),w=b.children.map(l),M=w.length?(w[0]+w[w.length-1])/2:i++*n;return o.set(p,{x:M,y:s+b.depth*r}),M};l("");const a=Math.max(...t.nodes.map(p=>p.depth)),c=(i-1)*n,f=Math.max(380,c+150),u=s+a*r+34,m=(f-c)/2+24;for(const p of o.values())p.x+=m;const g=new Set,v=p=>{g.add(p),t.byId.get(p).children.forEach(v)};for(const p of e.cut??[])t.byId.has(p)&&v(p);const x=[],h=[];for(const p of t.nodes){const{x:b,y:w}=o.get(p.id);for(const K of p.children){const xe=o.get(K),yt=g.has(K);if(x.push(j("line",{x1:b,y1:w+17,x2:xe.x,y2:xe.y-(t.byId.get(K).player?21:15),stroke:yt?"var(--destructive)":"var(--muted-foreground)","stroke-width":1.5,"stroke-dasharray":yt?"4 4":void 0})),e.cut?.has(K)){const xt=(b+xe.x)/2,wt=(w+xe.y)/2;x.push(j("path",{d:`M${xt-7},${wt-3} l14,-4 M${xt-7},${wt+4} l14,-4`,stroke:"var(--destructive)","stroke-width":2.5,"data-cut":K}))}}const M=e.marks?.get(p.id),$=M==="wrong"?"var(--destructive)":M==="right"?"var(--success)":M==="chosen"?"var(--primary)":null,E=$?`color-mix(in srgb, ${$} 20%, var(--card))`:"var(--card)",A=$??"var(--foreground)",T=e.values?.[p.id],S=p.id.includes(".")?p.id.slice(0,p.id.lastIndexOf(".")):"",U=p.player?p.label:`${p.value} (${t.byId.get(S).label})`,R=j("g",{"data-node":p.id===""?"root":p.id,"data-cut-node":g.has(p.id)?"":void 0,"data-mark":M,opacity:g.has(p.id)?.55:void 0},p.player?j("path",{d:p.player==="max"?`M${b},${w-23} L${b+25},${w+17} H${b-25} Z`:`M${b},${w+21} L${b+25},${w-19} H${b-25} Z`,fill:E,stroke:A,"stroke-width":$?2.5:1.5,"stroke-linejoin":"round"}):j("rect",{x:b-17,y:w-14,width:34,height:28,rx:5,fill:E,stroke:A,"stroke-width":$?2.5:1.5}),p.player?Z(b,p.player==="max"?w+6:w-8,T?.trim()?T:p.label,{"font-weight":700,"font-size":(T?.trim().length??1)>3?11:14}):Z(b,w,String(p.value),{"font-weight":600}),p.player&&T?.trim()?Z(b-27,w-10,p.label,{"font-size":11,"font-weight":600,fill:"var(--muted-foreground)"}):null,e.notes?.has(p.id)?Z(b,w+(p.player==="max"?28:31),e.notes.get(p.id),{"font-size":10.5,fill:"var(--muted-foreground)",stroke:"var(--card)","stroke-width":4,"paint-order":"stroke"}):null);On(R,U,e.onNode&&(e.canClick?.(p.id)??!0)?()=>e.onNode(p.id):void 0),h.push(R)}const d=Array.from({length:a+1},(p,b)=>{const w=t.nodes.find(M=>M.depth===b&&M.player)?.player;return w?Z(26,s+b*r,w.toUpperCase(),{"font-size":12,"font-weight":700,fill:"var(--muted-foreground)"}):null});return _n(f,u,e.label,[...d,...x,...h])}const I=e=>e===1/0?"∞":e===-1/0?"−∞":String(Math.round(e*1e3)/1e3).replace("-","−"),An=e=>e.length?`{${e.join(", ")}}`:"{ }",po=e=>e.engine==="search"?y(`ALGO_NAME_${e.algorithm.toUpperCase()}`,{limit:e.limit??0}):e.engine==="game"?y("ALGO_NAME_GAME"):y(`ALGO_NAME_CSP_${(e.method??"none").toUpperCase()}`);function go(e){if(e.engine==="search"){const t=[y(e.ties==="listed"?"ALGO_RULE_TIES_LISTED":"ALGO_RULE_TIES_ALPHABETICAL")];return["dfs","dls","ids"].includes(e.algorithm)&&t.push(y(e.dfs==="last"?"ALGO_RULE_DFS_LAST":"ALGO_RULE_DFS_FIRST")),t.push(y(e.algorithm==="bfs"&&e.goalTest==="generated"?"ALGO_RULE_GOAL_GENERATED":"ALGO_RULE_GOAL_EXPANDED")),t.push(y(e.algorithm==="dls"||e.algorithm==="ids"?"ALGO_RULE_OWN_PATH":"ALGO_RULE_ONCE")),e.algorithm==="ids"&&t.push(y("ALGO_RULE_IDS")),e.algorithm==="dls"&&t.push(y("ALGO_RULE_DLS")),t}return e.engine==="game"?[y("ALGO_RULE_GAME_TURNS",{player:(e.root??"max").toUpperCase()}),...e.asks.includes("pruned")?[y(e.strict?"ALGO_RULE_CUT_STRICT":"ALGO_RULE_CUT")]:[]]:[...e.method==="forward"?[y("ALGO_RULE_FORWARD")]:e.method==="ac3"?[y("ALGO_RULE_AC3")]:[],...e.asks.includes("next")||e.asks.includes("order")?[y("ALGO_RULE_MRV")]:[],...e.asks.includes("order")?[y("ALGO_RULE_LCV")]:[]]}const Uo=e=>{const t=new Map([[e.start,["start"]]]);for(const n of e.goals)t.set(n,[...t.get(n)??[],"goal"]);return t},qo=e=>e.nodes.map(t=>({id:t.id,x:t.x,y:t.y,note:Vn(e)&&t.h!==void 0?`h = ${I(t.h)}`:void 0})),Ho=e=>e.edges.map(t=>({from:t.from,to:t.to,arrow:t.oneWay,label:zn(e)&&t.cost!==void 0?I(t.cost):void 0})),Do=e=>new Set(e.slice(1).map((t,n)=>`${e[n]}
${t}`));function Ko(e,t,n){const r=new Set,s=e.result.constraints.flatMap(o=>{if(o.variables.length!==2)return[];const i=[...o.variables].sort().join(`
`);return r.has(i)?[]:(r.add(i),[{from:o.variables[0],to:o.variables[1]}])});return s.length?ho({label:y("ALGO_PICTURE_CSP"),edges:s,marks:t,onNode:n,nodes:e.csp.variables.map(o=>({id:o.id,x:o.x,y:o.y,note:e.csp.assigned?.[o.id]!==void 0?`= ${e.csp.assigned[o.id]}`:void 0}))}):null}const vo="border-t border-border px-3 py-1.5 align-top";function se(e,t,n){return _("div",{class:"overflow-x-auto rounded-lg border border-border"},_("table",{class:"w-full text-sm text-foreground",[n]:""},_("thead",{class:"bg-muted text-left"},_("tr",null,e.map(r=>_("th",{class:"px-3 py-1.5 font-semibold whitespace-nowrap"},r)))),_("tbody",null,t.map(r=>_("tr",null,r.map(s=>_("td",{class:`${vo} tabular-nums`},s)))))))}function bo(e,t){const{result:n}=t,r=e.algorithm,s=new Map(e.nodes.map(a=>[a.id,a.h??0])),o=a=>r==="ucs"?`${a.id} (${I(a.g)})`:r==="greedy"?`${a.id} (${I(a.f)})`:r==="astar"?`${a.id} (${I(a.f)})`:a.id,i=a=>r==="astar"?`${a.id}: ${I(a.g)} + ${I(s.get(a.id))} = ${I(a.f)}`:r==="ucs"?`${a.id}: ${I(a.g)}`:r==="greedy"?`${a.id}: ${I(a.f)}`:a.id,l=r==="dls"||r==="ids";return[se(["#",...r==="ids"?[y("ALGO_COL_LIMIT")]:[],r==="astar"?y("ALGO_COL_TAKEN_ASTAR"):r==="ucs"?y("ALGO_COL_TAKEN_UCS"):r==="greedy"?y("ALGO_COL_TAKEN_GREEDY"):y("ALGO_COL_TAKEN"),y("ALGO_COL_FRONTIER"),l?y("ALGO_COL_PATH"):y("ALGO_COL_EXPLORED")],n.steps.map((a,c)=>[c+1,...r==="ids"?[a.round??""]:[],_("strong",null,i(a.node)),a.frontier.map(o).join(", ")||"∅",a.explored.join(l?" → ":", ")||"∅"]),"data-algo-steps"),_("p",{class:"text-sm text-foreground"},n.path?y("ALGO_FOUND",{path:n.path.join(" → "),cost:I(n.cost)}):y("ALGO_NOT_FOUND")),n.path&&n.cost>t.trueCosts.get(e.start)+1e-9?_("p",{class:"text-sm text-muted-foreground","data-algo-not-cheapest":""},y("ALGO_NOT_CHEAPEST",{cost:I(t.trueCosts.get(e.start))})):null,e.asks.includes("overestimates")?[_("p",{class:"text-sm text-foreground"},y(t.overestimates.length?"ALGO_ADMISSIBLE_NO":"ALGO_ADMISSIBLE_YES",{nodes:t.overestimates.join(", ")})),se([y("ALGO_COL_NODE"),"h",y("ALGO_COL_TRUE_COST")],e.nodes.map(a=>[a.id,`${I(a.h??0)}${t.overestimates.includes(a.id)?" ✗":""}`,I(t.trueCosts.get(a.id))]),"data-algo-heuristic")]:null]}function yo(e,t){const{result:n}=e,r=t.engine==="game"&&t.asks.includes("pruned"),s=Object.fromEntries(n.nodes.filter(i=>i.player).map(i=>[i.id,I(i.value)]));return[mo({result:n,label:y("ALGO_PICTURE_GAME"),values:s,marks:new Map(n.moves.map(i=>[i,"right"])),cut:r?new Set(n.pruned):void 0}),_("p",{class:"text-sm text-foreground"},y("ALGO_GAME_BEST",{value:I(n.value),move:n.moves.map(i=>le(n,i)).join(", ")})),r?[_("p",{class:"text-sm text-foreground"},n.pruned.length?y("ALGO_GAME_PRUNED",{nodes:n.pruned.map(i=>le(n,i)).join(", ")}):y("ALGO_GAME_NONE_PRUNED")),se([y("ALGO_COL_NODE"),y("ALGO_COL_GOT"),y("ALGO_COL_RETURNS"),y("ALGO_COL_CUT")],n.visits.map(i=>{const l=n.byId.get(i.id);return[`${l.label} (${l.player.toUpperCase()})`,`α = ${I(i.alpha)}, β = ${I(i.beta)}`,I(i.value),i.cutAfter===void 0?"":y("ALGO_CUT_AFTER",{node:le(n,i.cutAfter),why:l.player==="max"?`α = ${I(Math.max(i.alpha,i.value))} ${t.strict?">":"≥"} β = ${I(i.beta)}`:`α = ${I(i.alpha)} ${t.strict?">":"≥"} β = ${I(Math.min(i.beta,i.value))}`})]}),"data-algo-visits")]:null]}function xo(e,t){const{result:n,csp:r,next:s}=e,o=i=>t.asks.includes(i);return[r.method==="none"?null:n.events.length?se(["#",y("ALGO_COL_VARIABLE"),y("ALGO_COL_REMOVED"),y("ALGO_COL_BECAUSE"),y("ALGO_COL_LEFT")],n.events.map((i,l)=>[l+1,_("strong",null,i.variable),i.removed.join(", "),i.constraint,An(i.left)]),"data-algo-events"):_("p",{class:"text-sm text-foreground"},y("ALGO_NOTHING_REMOVED")),Object.values(n.domains).some(i=>!i.length)?_("p",{class:"text-sm font-medium text-destructive"},y("ALGO_EMPTY_DOMAIN")):null,s&&(o("next")||o("order"))?[se([y("ALGO_COL_VARIABLE"),y("ALGO_COL_VALUES_LEFT"),y("ALGO_COL_DEGREE")],s.table.map(i=>[`${i.id}${s.accepted.includes(i.id)?" ✓":""}`,i.values,i.degree]),"data-algo-mrv"),_("p",{class:"text-sm text-foreground"},y(s.accepted.length>1?"ALGO_NEXT_TIE":"ALGO_NEXT",{variable:s.accepted.join(", ")}))]:null,o("order")?se([y("ALGO_VALUE_OF",{variable:s.id}),y("ALGO_COL_RULED_OUT")],e.order.map(i=>[i.value,i.ruledOut]),"data-algo-lcv"):null,e.solution?_("p",{class:"text-sm text-foreground"},y(e.count===1?"ALGO_SOLUTION_ONE":"ALGO_SOLUTION_MANY",{solution:Object.entries(e.solution).map(([i,l])=>`${i} = ${l}`).join(", "),n:e.count??0})):null]}function zo(e,t,n){const r=t.engine==="search"?bo(e,t):t.engine==="game"?yo(t,e):xo(t,e);return _("details",{class:"rounded-lg border border-border p-3","data-algo-solution":"",open:n},_("summary",{class:"cursor-pointer text-sm font-semibold text-foreground"},y("ALGO_SOLUTION")),_("div",{class:"mt-3 space-y-3"},r))}const Vo=e=>_("div",{class:"rounded-lg border border-l-4 border-primary bg-muted/40 p-3 text-sm text-foreground",role:"note","data-algo-rules":""},_("p",{class:"font-semibold"},po(e)),_("ul",{class:"mt-1 list-disc space-y-0.5 pl-5 text-muted-foreground"},go(e).map(t=>_("li",null,t))));function Yo(e){return _("div",{class:"grid gap-3 text-sm text-foreground sm:grid-cols-2","data-algo-given":""},_("div",null,_("p",{class:Et.label},y("ALGO_DOMAINS")),_("ul",{class:"space-y-0.5"},e.csp.variables.map(t=>_("li",null,_("strong",null,t.id),` ∈ ${An(t.domain)}`,e.csp.assigned?.[t.id]!==void 0?` · ${y("ALGO_GIVEN",{value:e.csp.assigned[t.id]})}`:null)))),_("div",null,_("p",{class:Et.label},y("ALGO_CONSTRAINTS")),_("ul",{class:"space-y-0.5"},e.csp.constraints.map(t=>_("li",null,t.replace(/!=/g,"≠").replace(/<=/g,"≤").replace(/>=/g,"≥"))))))}export{zo as A,To as B,Gn as C,Lo as D,Cr as E,Mr as F,So as G,yr as H,Go as I,Pr as J,it as K,Se as L,Xt as M,Ve as N,Ye as O,Ir as P,xn as Q,Do as R,Ao as S,le as T,Co as U,q as V,Po as W,Bo as X,Ro as Y,Er as a,Ht as b,Qn as c,Io as d,ue as e,ko as f,hn as g,vt as h,vn as i,oo as j,Fo as k,bn as l,Wo as m,Vo as n,Yo as o,jo as p,ho as q,Kn as r,Ut as s,No as t,Uo as u,Ho as v,qo as w,mo as x,Ko as y,ao as z};
