const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/katex-CGDMb_Zn.css"])))=>i.map(i=>d[i]);
import{_ as _t}from"./preload-helper-BXl3LOEh.js";import{a as Ye,e as W}from"./htmlGuard-BD0mA0P4.js";import{Q as j}from"./QuestionType-GMYEEhKN.js";import{h as Ln}from"./fingerprint-nkW4V9ot.js";import{f as Z,t as y}from"./accountUi-C0dDpcQ5.js";import{l as Ft,g as Sn,h as A,c as Ot}from"./Courses-CcysB5xl.js";const jt={sin:{arity:1,f:Math.sin},cos:{arity:1,f:Math.cos},tan:{arity:1,f:Math.tan},asin:{arity:1,f:Math.asin},acos:{arity:1,f:Math.acos},atan:{arity:1,f:Math.atan},arcsin:{arity:1,f:Math.asin},arccos:{arity:1,f:Math.acos},arctan:{arity:1,f:Math.atan},sinh:{arity:1,f:Math.sinh},cosh:{arity:1,f:Math.cosh},tanh:{arity:1,f:Math.tanh},cot:{arity:1,f:e=>1/Math.tan(e)},sqrt:{arity:1,f:Math.sqrt},cbrt:{arity:1,f:Math.cbrt},abs:{arity:1,f:Math.abs},ln:{arity:1,f:Math.log},log:{arity:1,f:Math.log10},log2:{arity:1,f:Math.log2},exp:{arity:1,f:Math.exp},floor:{arity:1,f:Math.floor},ceil:{arity:1,f:Math.ceil},round:{arity:1,f:Math.round},sign:{arity:1,f:Math.sign},min:{arity:2,f:Math.min},max:{arity:2,f:Math.max}},At={pi:Math.PI,e:Math.E};class V extends Error{constructor(t,n){super(t),this.at=n}at}function Nn(e){const t=[];let n=0;for(;n<e.length;){const r=e[n];if(/\s/.test(r)){n++;continue}const s=/^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(e.slice(n));if(s){t.push({t:"num",v:Number(s[0]),at:n}),n+=s[0].length;continue}const o=/^[A-Za-z][A-Za-z0-9]*/.exec(e.slice(n));if(o){t.push({t:"id",v:o[0].toLowerCase(),at:n}),n+=o[0].length;continue}if("+-*/^(),".includes(r)){t.push({t:"op",v:r,at:n}),n++;continue}if(r==="·"||r==="×"){t.push({t:"op",v:"*",at:n}),n++;continue}throw new V(`unexpected "${r}"`,n)}return t}function Wt(e){if(e.length>300)throw new V("too long (at most 300 characters)",300);const t=Nn(e);let n=0,r=0;const s=()=>t[n],o=()=>s()?.at??e.length,i=b=>s()?.t==="op"&&s().v===b,c=b=>{if(!i(b))throw new V(`expected "${b}"`,o());n++};function a(){let b=l();for(;i("+")||i("-");)b={k:"bin",op:t[n++].v,a:b,b:l()};return b}function l(){let b=d();for(;;)if(i("*")||i("/"))b={k:"bin",op:t[n++].v,a:b,b:d()};else if(s()&&(s().t==="num"||s().t==="id"||i("(")))b={k:"bin",op:"*",a:b,b:u()};else return b}function d(){return i("-")?(n++,{k:"neg",a:d()}):i("+")?(n++,d()):u()}function u(){const b=h();return i("^")?(n++,{k:"bin",op:"^",a:b,b:d()}):b}function h(){const b=s();if(!b)throw new V("unexpected end",e.length);if(++r>60)throw new V("too deeply nested",b.at);try{if(b.t==="num")return n++,{k:"num",v:b.v};if(b.t==="op"&&b.v==="("){n++;const x=a();return c(")"),x}if(b.t==="id"){if(n++,b.v==="x")return{k:"x"};if(b.v in At)return{k:"num",v:At[b.v]};const x=jt[b.v];if(!x)throw new V(`unknown name "${b.v}" (use x, pi, e or a function like sin, sqrt, ln)`,b.at);c("(");const g=[a()];for(;i(",");)n++,g.push(a());if(c(")"),g.length!==x.arity)throw new V(`${b.v} takes ${x.arity} argument${x.arity>1?"s":""}`,b.at);return{k:"fn",name:b.v,args:g}}throw new V(`unexpected "${b.v}"`,b.at)}finally{r--}}if(!t.length)throw new V("empty formula",0);const p=a();if(n<t.length)throw new V(`unexpected "${t[n].v}"`,t[n].at);return p}function fe(e,t){switch(e.k){case"num":return e.v;case"x":return t;case"neg":return-fe(e.a,t);case"fn":return jt[e.name].f(...e.args.map(n=>fe(n,t)));case"bin":{const n=fe(e.a,t),r=fe(e.b,t);switch(e.op){case"+":return n+r;case"-":return n-r;case"*":return n*r;case"/":return n/r;case"^":return Math.pow(n,r)}}}}function To(e){try{return Wt(e),null}catch(t){return t instanceof V?`${t.message} (at character ${t.at+1})`:String(t)}}const Lo=["bfs","dfs","dls","ids","ucs","greedy","astar"],ue=200;class k extends Error{}const it=(e,t)=>e<t?-1:e>t?1:0;function at(e,t){const n=[];for(const r of e.edges)r.from===t?n.push({id:r.to,cost:r.cost}):r.to===t&&!r.oneWay&&n.push({id:r.from,cost:r.cost});return e.ties==="listed"?n:n.sort((r,s)=>it(r.id,s.id))}function Cn(e){const t=new Map(e.nodes.map(r=>[r.id,r.h??0])),n=new Set(e.goals);return e.algorithm==="dls"||e.algorithm==="ids"?Pn(e,n):e.search==="tree"?Rn(e,n,t):In(e,n,t)}function Ue(e,t,n,r){if(!n)return{expanded:t,path:null,cost:null,steps:e};const s=[n.id];for(let o=n.parent;o!=null;o=r.get(o)??null)s.unshift(o);return{expanded:t,path:s,cost:n.g,steps:e}}function In(e,t,n){const r=e.algorithm,s=(d,u)=>r==="ucs"?u:r==="greedy"?n.get(d):r==="astar"?u+n.get(d):0;let o=[{id:e.start,parent:null,g:0,f:s(e.start,0),depth:0}];const i=[],c=new Set,a=new Map,l=[];if(r==="bfs"&&e.goalTest==="generated"&&t.has(e.start))return{expanded:[e.start],path:[e.start],cost:0,steps:[{node:o[0],frontier:[],explored:[]}]};for(;o.length;){const d=o.shift();if(a.set(d.id,d.parent),t.has(d.id))return l.push({node:d,frontier:[...o],explored:[...i]}),Ue(l,[...i,d.id],d,a);i.push(d.id),c.add(d.id);const u=at(e,d.id).filter(h=>!c.has(h.id)).map(h=>({id:h.id,parent:d.id,g:se(d.g+h.cost),f:se(s(h.id,d.g+h.cost)),depth:d.depth+1}));if(r==="bfs"){for(const h of u)if(!o.some(p=>p.id===h.id)&&(o.push(h),e.goalTest==="generated"&&t.has(h.id)))return l.push({node:d,frontier:[...o],explored:[...i]}),Ue(l,[...i,h.id],h,a)}else if(r==="dfs"){const h=u.filter((b,x)=>u.findIndex(g=>g.id===b.id)===x);o=[...e.dfs==="last"?[...h].reverse():h,...o.filter(b=>!h.some(x=>x.id===b.id))]}else{for(const h of u){const p=o.findIndex(b=>b.id===h.id);p>=0&&o[p].f<=h.f||(p>=0&&o.splice(p,1),o.push(h))}o.sort((h,p)=>h.f-p.f||(e.ties==="listed"?0:it(h.id,p.id)))}if(l.push({node:d,frontier:[...o],explored:[...i]}),l.length>ue)throw new k(`the search takes more than ${ue} steps`)}return Ue(l,i,null,a)}function Rn(e,t,n){const r=e.algorithm,s=(d,u)=>r==="ucs"?u:r==="greedy"?n.get(d):r==="astar"?se(u+n.get(d)):0;let o=[{id:e.start,parent:null,g:0,f:s(e.start,0),depth:0,path:[e.start]}];const i=[],c=[],a=d=>({expanded:[...i,d.id],path:d.path,cost:d.g,steps:c}),l=r==="bfs"&&e.goalTest==="generated";for(;o.length;){const d=o.shift();if(t.has(d.id))return c.push({node:d,frontier:[...o],explored:d.path}),a(d);i.push(d.id);const u=at(e,d.id).map(p=>{const b=se(d.g+p.cost);return{id:p.id,parent:d.id,g:b,f:s(p.id,b),depth:d.depth+1,path:[...d.path,p.id]}}),h=l?u.findIndex(p=>t.has(p.id)):-1;if(r==="dfs"?o=[...e.dfs==="last"?[...u].reverse():u,...o]:o.push(...h<0?u:u.slice(0,h+1)),r!=="bfs"&&r!=="dfs"&&o.sort((p,b)=>p.f-b.f||(e.ties==="listed"?0:it(p.id,b.id))),c.push({node:d,frontier:[...o],explored:d.path}),h>=0)return a(u[h]);if(c.length>ue)throw new k(`the search takes more than ${ue} steps (tree search can go in circles: use one-way edges)`)}return{expanded:i,path:null,cost:null,steps:c}}function Pn(e,t){const n=[],r=[];let s=!1;const o=(c,a,l,d,u)=>{const h=c[c.length-1];r.push(h);const p=c.length-1,b={id:h,parent:c[c.length-2]??null,g:a,f:0,depth:p};if(n.length>ue)throw new k(`the search takes more than ${ue} steps`);const x=t.has(h);let g=[];if(!x){const m=at(e,h).filter(f=>!c.includes(f.id));p<l?g=m.map(f=>({id:f.id,parent:h,g:se(a+f.cost),f:0,depth:p+1})):m.length&&(s=!0),e.dfs==="last"&&g.reverse()}if(n.push({node:b,frontier:[...g,...u],explored:[...c],...d===void 0?{}:{round:d}}),x)return{path:c,g:a};for(let m=0;m<g.length;m++){const f=o([...c,g[m].id],g[m].g,l,d,[...g.slice(m+1),...u]);if(f)return f}return null},i=e.algorithm==="dls"?[e.limit??0]:Array.from({length:e.nodes.length},(c,a)=>a);for(const c of i){s=!1;const a=o([e.start],0,c,e.algorithm==="ids"?c:void 0,[]);if(a)return{expanded:r,path:a.path,cost:a.g,steps:n};if(!s)break}return{expanded:r,path:null,cost:null,steps:n}}function Ut(e){const t=new Map(e.nodes.map(n=>[n.id,e.goals.includes(n.id)?0:1/0]));for(let n=0;n<e.nodes.length;n++)for(const r of e.edges)t.set(r.from,Math.min(t.get(r.from),se(r.cost+t.get(r.to)))),r.oneWay||t.set(r.to,Math.min(t.get(r.to),se(r.cost+t.get(r.from))));return t}function Gn(e){const t=Ut(e);return e.nodes.filter(n=>(n.h??0)>t.get(n.id)+1e-9).map(n=>n.id)}const se=e=>Math.round(e*1e9)/1e9,$e=/\s*(!=|<=|>=|==|≠|≤|≥|[=<>+\-|(),]|[\p{L}_][\p{L}\p{N}_]*|\d+(?:\.\d+)?)/uy;function Fn(e){const t=[];$e.lastIndex=0;const n=e.trim();for(;$e.lastIndex<n.length;){const r=$e.lastIndex,s=$e.exec(n);if(!s)throw new k(`"${e}": can't read it from "${n.slice(r,r+12)}"`);t.push(s[1])}return t}function Be(e,t){const n=/^(.*?)(\d+)$/.exec(e);return t==="number"?n?.[2]??"":n?n[1]:e}function jn(e,t){const n=new Set(t.variables.map(f=>f.id)),r=new Set(t.variables.flatMap(f=>f.domain)),s=new Set([...r].map(f=>Be(f,"name")).filter(Boolean)),o=Fn(e);if(/^(all_?different|alldiff)$/i.test(o[0]??"")&&o[1]==="("&&o[o.length-1]===")"){const f=o.slice(2,-1).filter(v=>v!==",");for(const v of f)if(!n.has(v))throw new k(`"${e}": there is no variable ${v}`);if(f.length<2)throw new k(`"${e}": needs at least two variables`);return f.flatMap((v,w)=>f.slice(w+1).map($=>({text:`${v} ≠ ${$}`,variables:[v,$],holds:_=>_[v]!==_[$]})))}let i=0;const c=f=>{const v=[];let w=1,$=!0;for(;!f(o[i]);){const _=o[i++];if(_===void 0)throw new k(`"${e}": something is missing at the end`);if(_==="+"||_==="-"){_==="-"&&(w=w===1?-1:1),$=!0;continue}if(!$)throw new k(`"${e}": "${_}" isn't expected there`);if($=!1,_==="|"){const E=c(M=>M==="|"||M===void 0);if(o[i++]!=="|")throw new k(`"${e}": a | isn't closed`);v.push({sign:w,abs:E})}else if(/^(number|name)$/i.test(_)&&o[i]==="("&&n.has(o[i+1])&&o[i+2]===")"&&!n.has(_)){const E=o[i+1],M=_.toLowerCase(),O=t.variables.find(T=>T.id===E).domain.find(T=>Be(T,M)==="");if(O!==void 0)throw new k(`"${e}": the value ${O} of ${E} has no ${M}`);v.push({sign:w,variable:E,part:M}),i+=3}else if(n.has(_))v.push({sign:w,variable:_});else if(/^\d/.test(_)||r.has(_)||s.has(_))v.push({sign:w,value:_});else throw new k(`"${e}": ${_} is neither a variable nor a value`);w=1}if(!v.length||$)throw new k(`"${e}": something is missing`);return v},a=new Set(["!=","≠","=","==","<",">","<=","≤",">=","≥"]),l=c(f=>f===void 0||a.has(f)),d=o[i++];if(d===void 0)throw new k(`"${e}": needs one of = != < > <= >=`);const u=c(f=>f===void 0),h=new Set,p=f=>f.forEach(v=>"variable"in v?h.add(v.variable):"abs"in v?p(v.abs):void 0);if(p(l),p(u),!h.size)throw new k(`"${e}": has no variable`);const b=(f,v)=>f.part?Be(v[f.variable],f.part):v[f.variable],x=(f,v)=>f.reduce((w,$)=>w+$.sign*("abs"in $?Math.abs(x($.abs,v)):Number("variable"in $?b($,v):$.value)),0),g=(f,v)=>f.length===1&&f[0].sign===1&&!("abs"in f[0])?"variable"in f[0]?b(f[0],v):f[0].value:null,m=f=>{const v=g(l,f),w=g(u,f),$=v!==null&&w!==null&&(v===w||Number.isFinite(Number(v))&&Number(v)===Number(w)),_=x(l,f),E=x(u,f);switch(d){case"=":case"==":return v!==null&&w!==null?$:Math.abs(_-E)<1e-9;case"!=":case"≠":return v!==null&&w!==null?!$:!(Math.abs(_-E)<1e-9);case"<":return _<E;case">":return _>E;case"<=":case"≤":return _<=E;default:return _>=E}};return[{text:e.trim().replace("!=","≠").replace("<=","≤").replace(">=","≥").replace("==","="),variables:[...h],holds:m}]}const Wn={search:3e5};function Un(e){const t=e.constraints.flatMap(l=>jn(l,e)),n=e.assigned??{},r=Object.fromEntries(e.variables.map(l=>[l.id,n[l.id]!==void 0?[n[l.id]]:[...l.domain]])),s=structuredClone(r),o=[];if(e.method==="none")return{constraints:t,before:s,domains:r,events:o};const i=(l,d,u,h)=>{const p=r[l].filter(d);return p.length===r[l].length?!1:(o.push({variable:l,removed:r[l].filter(b=>!p.includes(b)),because:u,constraint:h,left:p}),r[l]=p,!0)};for(const l of t)l.variables.length===1&&i(l.variables[0],d=>l.holds({[l.variables[0]]:d}),null,l.text);if(e.method==="unary")return{constraints:t,before:s,domains:r,events:o};if(e.method==="forward"){for(const l of t){const d=l.variables.filter(u=>n[u]===void 0);l.variables.length<2||d.length!==1||i(d[0],u=>l.holds({...n,[d[0]]:u}),l.variables.filter(u=>u!==d[0]).join(", "),l.text)}return{constraints:t,before:s,domains:r,events:o}}const c=t.flatMap(l=>l.variables.length===2?[{x:l.variables[0],y:l.variables[1],c:l},{x:l.variables[1],y:l.variables[0],c:l}]:[]),a=[...c];for(;a.length;){const{x:l,y:d,c:u}=a.shift();if(i(l,h=>r[d].some(p=>u.holds({[l]:h,[d]:p})),d,u.text))for(const h of c)h.y===l&&!(h.x===d&&h.c===u)&&!a.includes(h)&&a.push(h)}return{constraints:t,before:s,domains:r,events:o}}const Bn=(e,t,n)=>e.some(r=>r.variables.includes(t)&&r.variables.includes(n));function qn(e,t){const n=e.variables.map(o=>o.id).filter(o=>e.assigned?.[o]===void 0);if(!n.length)return null;const r=n.map(o=>({id:o,values:t.domains[o].length,degree:n.filter(i=>i!==o&&Bn(t.constraints,o,i)).length}));if(e.mrvTies==="alphabetical"){const o=Math.min(...r.map(c=>c.values)),i=r.filter(c=>c.values===o).map(c=>c.id).sort()[0];return{id:i,table:r,accepted:[i]}}const s=[...r].sort((o,i)=>o.values-i.values||i.degree-o.degree)[0];return{id:s.id,table:r,accepted:r.filter(o=>o.values===s.values&&o.degree===s.degree).map(o=>o.id)}}function Hn(e,t,n){const r=e.variables.map(s=>s.id).filter(s=>s!==n&&e.assigned?.[s]===void 0);return t.domains[n].map(s=>({value:s,ruledOut:r.reduce((o,i)=>o+t.domains[i].filter(c=>t.constraints.some(a=>a.variables.length===2&&a.variables.includes(n)&&a.variables.includes(i)&&!a.holds({[n]:s,[i]:c}))).length,0)})).sort((s,o)=>s.ruledOut-o.ruledOut)}const Dn=(e,t,n)=>e.variables.every(r=>r.domain.includes(n[r.id])&&(e.assigned?.[r.id]===void 0||e.assigned[r.id]===n[r.id]))&&t.every(r=>r.holds(n));function Kn(e,t){const n=e.variables,r={};let s=0,o=0,i=null;const c=a=>{if(a===n.length){s++,i??={...r};return}const{id:l,domain:d}=n[a];for(const u of e.assigned?.[l]!==void 0?[e.assigned[l]]:d){if(++o>Wn.search)throw new k("too many combinations to count the solutions");r[l]=u,t.every(h=>!h.variables.includes(l)||h.variables.some(p=>r[p]===void 0)||h.holds(r))&&c(a+1),delete r[l]}};return c(0),{count:s,first:i}}const kt="ABCDEFGHIJKLMNOPQRSTUVWXYZ",Bt=e=>e<26?kt[e]:Bt(Math.floor(e/26)-1)+kt[e%26],Tt=120;function zn(e,t="max",n=!1){if(typeof e=="number")throw new k("the tree needs at least one move");const r=[];let s=[{tree:e,id:"",depth:0}],o=0;for(;s.length;){const p=[];for(const b of s){const x=typeof b.tree=="number";if(!x&&!b.tree.length)throw new k("a node without children needs a value");const g=x?[]:b.tree.map((m,f)=>{const v=b.id===""?String(f):`${b.id}.${f}`;return p.push({tree:m,id:v,depth:b.depth+1}),v});if(r.push({id:b.id,label:x?"":Bt(o++),depth:b.depth,children:g,value:x?b.tree:NaN,player:x?null:b.depth%2===0==(t==="max")?"max":"min"}),r.length>Tt)throw new k(`the tree has more than ${Tt} nodes`)}s=p}const i=new Map(r.map(p=>[p.id,p]));for(const p of[...r].reverse()){if(!p.player)continue;const b=p.children.map(x=>i.get(x).value);p.value=p.player==="max"?Math.max(...b):Math.min(...b)}const c=[],a=[],l=[],d=(p,b,x)=>{const g=i.get(p);if(!g.player)return l.push(p),g.value;let m=b,f=x,v=g.player==="max"?-1/0:1/0,w;return g.children.forEach(($,_)=>{if(w!==void 0)return void a.push($);const E=d($,m,f);g.player==="max"?(v=Math.max(v,E),m=Math.max(m,v)):(v=Math.min(v,E),f=Math.min(f,v)),(n?m>f:m>=f)&&_<g.children.length-1&&(w=$)}),c.push({id:p,alpha:b,beta:x,value:v,...w===void 0?{}:{cutAfter:w}}),v};d("",-1/0,1/0);const u=i.get(""),h=u.children.filter(p=>i.get(p).value===u.value);return{nodes:r,byId:i,value:u.value,move:h[0],moves:h,visits:c,pruned:a,evaluatedLeaves:l}}function Lt(e,t){const n=new Set,r=s=>{const o=e.byId.get(s);o&&(o.player?o.children.forEach(r):n.add(s))};return t.forEach(r),n}const So=["expanded","path","cost","overestimates"],No=["value","move","values","pruned"],Co=["domains","next","order","solution"];function Vn(e){const t=e;return t.engine!=="csp"?t:{...t,variables:t.variables.map(n=>({...n,domain:n.domain.map(String)})),...t.assigned?{assigned:Object.fromEntries(Object.entries(t.assigned).map(([n,r])=>[n,String(r)]))}:{}}}const Yn=e=>e.edges.some(t=>t.cost!==void 0),Xn=e=>e.nodes.some(t=>t.h!==void 0);function qt(e){if(e.engine==="search"){const c=new Set(e.nodes.map(d=>d.id));if(c.size!==e.nodes.length)throw new k("two nodes have the same name");for(const d of[e.start,...e.goals])if(!c.has(d))throw new k(`there is no node ${d}`);for(const d of e.edges){for(const u of[d.from,d.to])if(!c.has(u))throw new k(`the edge ${d.from}–${d.to} goes to ${u}, which isn't a node`);if(d.from===d.to)throw new k(`the edge ${d.from}–${d.to} is a loop`)}if(e.search==="tree"&&(e.algorithm==="dls"||e.algorithm==="ids"))throw new k("tree search is for bfs, dfs, ucs, greedy and astar");if(e.algorithm==="dls"&&e.limit===void 0)throw new k("depth-limited search needs a limit");if((e.algorithm==="greedy"||e.algorithm==="astar"||e.asks.includes("overestimates"))&&e.nodes.some(d=>d.h===void 0))throw new k("every node needs a heuristic value h");if(["ucs","astar"].includes(e.algorithm)&&e.edges.some(d=>d.cost===void 0))throw new k("every edge needs a cost");const a={...e,nodes:e.nodes,edges:e.edges.map(d=>({...d,cost:d.cost??1}))},l=Cn(a);if(!l.path&&(e.asks.includes("path")||e.asks.includes("cost")))throw new k(`${e.algorithm} finds no path to a goal, so the path and its cost can't be asked`);return{engine:"search",graph:a,result:l,trueCosts:Ut(a),overestimates:Gn(a)}}if(e.engine==="game")return{engine:"game",result:zn(e.tree,e.root??"max",e.strict??!1)};const t=e.variables.map(c=>c.id);if(new Set(t).size!==t.length)throw new k("two variables have the same name");for(const c of e.variables)if(new Set(c.domain).size!==c.domain.length)throw new k(`${c.id} has a value twice in its domain`);for(const[c,a]of Object.entries(e.assigned??{})){const l=e.variables.find(d=>d.id===c);if(!l)throw new k(`there is no variable ${c}`);if(!l.domain.includes(a))throw new k(`${a} isn't in the domain of ${c}`)}const n={variables:e.variables,constraints:e.constraints,assigned:e.assigned,method:e.method??"none",mrvTies:e.mrvTies},r=Un(n),s=qn(n,r);if((e.asks.includes("next")||e.asks.includes("order"))&&!s)throw new k("every variable already has a value, so there is no next one");if(e.asks.includes("domains")&&n.method==="none")throw new k("asking for the domains needs a method: unary, forward or ac3");if(e.asks.includes("domains")&&!r.events.length)throw new k(`${n.method==="ac3"?"AC-3":n.method==="unary"?"the conditions on one variable":"forward checking"} removes nothing here, so there is nothing to answer`);const o=s?Hn(n,r,s.id):[];if(e.asks.includes("order")&&!o.length)throw new k(`${s.id} has no values left, so there is nothing to order`);const i=e.asks.includes("solution")?Kn(n,r.constraints):null;if(i&&!i.first)throw new k("the constraints have no solution");return{engine:"csp",csp:n,result:r,next:s,order:o,solution:i?.first??null,count:i?.count??null}}const St=(e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),_e=(e,t)=>{const n=new Set(e),r=new Set(t);return n.size===r.size&&[...n].every(s=>r.has(s))};function Qn(e){const t=(e??"").trim().replace(/−/g,"-").replace(",","."),n=/^(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/.exec(t);return n?Number(n[2])===0?null:Number(n[1])/Number(n[2]):/^-?(\d+(\.\d*)?|\.\d+)$/.test(t)?Number(t):null}const qe=(e,t)=>{const n=Qn(e);return n!==null&&Math.abs(n-t)<.005},Zn=e=>Object.keys(e.domains).filter(t=>e.domains[t].length!==e.before[t].length);function Ht(e,t,n){if(e.engine==="search"){const{result:s}=e;if(t==="expanded"){const o=s.expanded,i=n.expanded??[];if(St(o,i))return 1;let c=0;for(;c<o.length&&o[c]===i[c];)c++;return o.length<2?0:Math.max(0,c-1)/(Math.max(o.length,i.length)-1)}return t==="path"?St(s.path??[],n.path??[])?1:0:t==="cost"?qe(n.cost,s.cost)?1:0:n.overestimates&&_e(n.overestimates,e.overestimates)?1:0}if(e.engine==="game"){const{result:s}=e;if(t==="value")return qe(n.value,s.value)?1:0;if(t==="move")return s.moves.includes(n.move??"")?1:0;if(t==="values"){const o=s.nodes.filter(i=>i.player);return o.filter(i=>qe(n.values?.[i.id],i.value)).length/o.length}return n.pruned&&_e(Lt(s,n.pruned),Lt(s,s.pruned))?1:0}const{result:r}=e;if(t==="domains"){if(!n.domains)return 0;const s=c=>_e(n.domains[c]??r.before[c],r.domains[c]),o=Zn(r),i=Object.keys(r.domains).filter(c=>!o.includes(c)&&!s(c)).length;return o.length?Math.max(0,o.filter(s).length-i)/o.length:i?0:1}if(t==="next")return e.next.accepted.includes(n.next??"")?1:0;if(t==="order"){const s=n.order??[],o=new Map(e.order.map(i=>[i.value,i.ruledOut]));return _e(s,o.keys())&&s.length===o.size&&s.every((i,c)=>c===0||o.get(s[c-1])<=o.get(i))?1:0}return n.solution&&Dn(e.csp,r.constraints,n.solution)?1:0}function Xe(e,t){const n=t[e];return n==null?!1:typeof n=="string"?n.trim()!=="":e==="overestimates"||e==="pruned"?!0:Array.isArray(n)?n.length>0:e==="domains"||Object.values(n).some(r=>String(r).trim()!=="")}function Dt(e){if(e.engine==="search")return{expanded:e.result.expanded,path:e.result.path??[],cost:String(e.result.cost??""),overestimates:e.overestimates};if(e.engine==="game"){const{result:t}=e;return{value:String(t.value),move:t.move,pruned:t.pruned,values:Object.fromEntries(t.nodes.filter(n=>n.player).map(n=>[n.id,String(n.value)]))}}return{domains:e.result.domains,next:e.next?.id,order:e.order.map(t=>t.value),solution:e.solution??void 0}}function he(e,t){const n=e.byId.get(t);if(!n)return"?";if(n.player)return n.label;const r=t.includes(".")?t.slice(0,t.lastIndexOf(".")):"";return`${n.value} (${e.byId.get(r).label})`}function Jn(e,t,n){if(!Xe(t,n))return"";const r="∅";switch(t){case"expanded":case"path":return n[t].join(" → ");case"order":return n.order.join(", ");case"cost":case"value":case"next":return n[t];case"overestimates":return n.overestimates.join(", ")||r;case"domains":{const s=e.engine==="csp"?e.result.before:{};return Object.keys(s).map(o=>`${o} {${(n.domains[o]??s[o]).join(", ")}}`).join("; ")}case"solution":return Object.entries(n.solution).map(([s,o])=>`${s} = ${o||"?"}`).join(", ")}return e.engine!=="game"?"":t==="move"?he(e.result,n.move):t==="pruned"?n.pruned.map(s=>he(e.result,s)).join(", ")||r:e.result.nodes.filter(s=>n.values[s.id]?.trim()).map(s=>`${s.label} = ${n.values[s.id]}`).join(", ")}function Io(e){try{const t=qt(e),n=Dt(t),r=e.asks.find(s=>Ht(t,s,n)!==1);return r?[`the answer to "${r}" can't be worked out`]:[]}catch(t){if(t instanceof k)return[t.message];throw t}}const lt=1e-15,Nt=[.9999999999998099,676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9984369578019572e-21,15056327351493116e-23];function F(e){if(e<.5)return Math.log(Math.PI/Math.abs(Math.sin(Math.PI*e)))-F(1-e);e-=1;let t=Nt[0];const n=e+7.5;for(let r=1;r<9;r++)t+=Nt[r]/(e+r);return .5*Math.log(2*Math.PI)+(e+.5)*Math.log(n)-n+Math.log(t)}function Kt(e){if(Number.isInteger(e)&&e>0&&e<171){let n=1;for(let r=2;r<e;r++)n*=r;return n}return(e<0&&Math.floor(-e)%2===0?-1:1)*Math.exp(F(e))}const me=(e,t)=>F(e+1)-F(t+1)-F(e-t+1);function er(e,t){if(t=Math.round(t),t<0)return 0;if(t===0)return 1;if(Number.isInteger(e)){if(e>=0&&t>e)return 0;if(e>=0&&e<1030){let r=1;const s=Math.min(t,e-t);for(let o=1;o<=s;o++)r=r*(e-s+o)/o;return Math.round(r)}}let n=1;for(let r=1;r<=t;r++)n*=(e-t+r)/r;return n}function tr(e){return e<0?NaN:Kt(e+1)}function Ge(e,t){if(t<=0)return 0;if(!Number.isFinite(t))return 1;if(t<e+1){let n=1/e,r=n;for(let s=1;s<1e4&&(r*=t/(e+s),n+=r,!(Math.abs(r)<Math.abs(n)*lt));s++);return Math.min(1,n*Math.exp(-t+e*Math.log(t)-F(e)))}return 1-zt(e,t)}function ct(e,t){return t<=0?1:Number.isFinite(t)?t<e+1?1-Ge(e,t):zt(e,t):0}function zt(e,t){let r=t+1-e,s=1/1e-300,o=1/r,i=o;for(let c=1;c<1e4;c++){const a=-c*(c-e);r+=2,o=a*o+r,Math.abs(o)<1e-300&&(o=1e-300),s=r+a/s,Math.abs(s)<1e-300&&(s=1e-300),o=1/o;const l=o*s;if(i*=l,Math.abs(l-1)<lt)break}return Math.exp(-t+e*Math.log(t)-F(e))*i}function Ct(e,t,n){const s=e+t,o=e+1,i=e-1;let c=1,a=1-s*n/o;Math.abs(a)<1e-300&&(a=1e-300),a=1/a;let l=a;for(let d=1;d<1e4;d++){const u=2*d;let h=d*(t-d)*n/((i+u)*(e+u));a=1+h*a,Math.abs(a)<1e-300&&(a=1e-300),c=1+h/c,Math.abs(c)<1e-300&&(c=1e-300),a=1/a,l*=a*c,h=-(e+d)*(s+d)*n/((e+u)*(o+u)),a=1+h*a,Math.abs(a)<1e-300&&(a=1e-300),c=1+h/c,Math.abs(c)<1e-300&&(c=1e-300),a=1/a;const p=a*c;if(l*=p,Math.abs(p-1)<lt)break}return l}function ie(e,t,n){if(e<=0)return 0;if(e>=1)return 1;const r=Math.exp(F(t+n)-F(t)-F(n)+t*Math.log(e)+n*Math.log(1-e));return e<(t+1)/(t+n+2)?r*Ct(t,n,e)/t:1-r*Ct(n,t,1-e)/n}const nr=(e,t,n)=>ie(1-e,n,t);function Vt(e){if(e===0)return .5;const t=.5*ct(.5,e*e/2);return e>0?1-t:t}const rr=e=>Vt(-e);function Yt(e){if(e<=0)return-1/0;if(e>=1)return 1/0;const t=e-.5;if(Math.abs(t)<=.425){const s=.180625-t*t;return t*(((((((s*2509.0809287301227+33430.57558358813)*s+67265.7709270087)*s+45921.95393154987)*s+13731.69376550946)*s+1971.5909503065513)*s+133.14166789178438)*s+3.3871328727963665)/(((((((s*5226.495278852546+28729.085735721943)*s+39307.89580009271)*s+21213.794301586597)*s+5394.196021424751)*s+687.1870074920579)*s+42.31333070160091)*s+1)}let n=t<0?e:1-e;n=Math.sqrt(-Math.log(n));let r;return n<=5?(n-=1.6,r=(((((((n*.0007745450142783414+.022723844989269184)*n+.2417807251774506)*n+1.2704582524523684)*n+3.6478483247632045)*n+5.769497221460691)*n+4.630337846156546)*n+1.4234371107496835)/(((((((n*10507500716444169e-25+.0005475938084995345)*n+.015198666563616457)*n+.14810397642748008)*n+.6897673349851)*n+1.6763848301838038)*n+2.053191626637759)*n+1)):(n-=5,r=(((((((n*20103343992922881e-23+27115555687434876e-21)*n+.0012426609473880784)*n+.026532189526576124)*n+.29656057182850487)*n+1.7848265399172913)*n+5.463784911164114)*n+6.657904643501103)/(((((((n*20442631033899397e-31+1421511758316446e-22)*n+18463183175100548e-21)*n+.0007868691311456133)*n+.014875361290850615)*n+.1369298809227358)*n+.599832206555888)*n+1)),t<0?-r:r}const H=(e,t,n)=>e?t:n??1-t;function ut(e,t,n,r,s=!1){if(Number.isNaN(t)||t<0||t>1)return NaN;if(t===0)return s?0:-1/0;if(t===1)return 1/0;let o=0;for(;e(r)<t&&o++<2e3;)r=r*2+1;for(o=0;!s&&e(n)>t&&o++<2e3;)n=n*2-1;for(let i=0;i<200;i++){const c=(n+r)/2;if(e(c)<t?n=c:r=c,r-n<=1e-15*Math.max(1,Math.abs(c)))break}return(n+r)/2}function Me(e,t,n=1/0,r=0){if(Number.isNaN(t)||t<0||t>1)return NaN;if(t===1)return n;const s=t*(1-64*Number.EPSILON);let o=Math.max(0,Math.floor(r));for(;o>0&&e(o-1)>=s;)o--;for(;o<n&&e(o)<s;)o++;return o}const Ee=e=>Math.abs(e-Math.round(e))<1e-7*Math.max(1,Math.abs(e)),X=(e,t)=>t?e:1-e,Xt=(e,t=0,n=1)=>Math.exp(-.5*((e-t)/n)**2)/(n*Math.sqrt(2*Math.PI)),dt=(e,t=0,n=1,r=!0)=>{const s=(e-t)/n;return r?Vt(s):rr(s)},Qt=(e,t=0,n=1,r=!0)=>t+n*Yt(X(e,r)),Zt=(e,t=0,n=1)=>e<t||e>n?0:1/(n-t),Jt=(e,t=0,n=1,r=!0)=>H(r,Math.min(1,Math.max(0,(e-t)/(n-t)))),en=(e,t=0,n=1,r=!0)=>t+X(e,r)*(n-t),tn=(e,t=1)=>e<0?0:t*Math.exp(-t*e),nn=(e,t=1,n=!0)=>e<=0?H(n,0):H(n,-Math.expm1(-t*e),Math.exp(-t*e)),rn=(e,t=1,n=!0)=>-Math.log1p(-X(e,n))/t,ft=(e,t,n=1)=>e<0?0:e===0?t<1?1/0:t===1?n:0:Math.exp(t*Math.log(n)+(t-1)*Math.log(e)-n*e-F(t)),ht=(e,t,n=1,r=!0)=>H(r,Ge(t,e*n),ct(t,e*n)),Se=(e,t,n=1,r=!0)=>ut(s=>Ge(t,s),X(e,r),0,Math.max(1,t*2),!0)/n,on=(e,t)=>ft(e,t/2,.5),sn=(e,t,n=!0)=>ht(e,t/2,.5,n),Qe=(e,t,n=!0)=>Se(e,t/2,.5,n),an=(e,t)=>Math.exp(F((t+1)/2)-F(t/2)-.5*Math.log(t*Math.PI)-(t+1)/2*Math.log1p(e*e/t)),mt=(e,t,n=!0)=>{if(!Number.isFinite(t))return dt(e,0,1,n);const r=.5*ie(t/(t+e*e),t/2,.5),s=e>0?1-r:r;return n?s:e>0?r:1-r},Ne=(e,t,n=!0)=>{const r=X(e,n);return r===.5?0:r<.5?-Ne(1-r,t):ut(s=>mt(s,t),r,0,4)},ln=(e,t,n)=>e<0?0:e===0?t<2?1/0:t===2?1:0:Math.exp(.5*t*Math.log(t)+.5*n*Math.log(n)+(.5*t-1)*Math.log(e)-.5*(t+n)*Math.log(n+t*e)-(F(t/2)+F(n/2)-F((t+n)/2))),pt=(e,t,n,r=!0)=>{if(e<=0)return H(r,0);const s=t*e/(t*e+n);return H(r,ie(s,t/2,n/2),nr(s,t/2,n/2))},Ze=(e,t,n,r=!0)=>ut(s=>pt(s,t,n),X(e,r),0,4,!0),cn=(e,t,n)=>!Ee(e)||e<0||e>t?0:(e=Math.round(e),n===0?e===0?1:0:n===1?e===t?1:0:Math.exp(me(t,e)+e*Math.log(n)+(t-e)*Math.log1p(-n))),gt=(e,t,n,r=!0)=>{const s=Math.floor(e+1e-7);return s<0?H(r,0):s>=t?H(r,1):H(r,ie(1-n,t-s,s+1),ie(n,s+1,t-s))},un=(e,t,n,r=!0)=>Me(s=>gt(s,t,n),X(e,r),t,t*n),dn=(e,t)=>!Ee(e)||e<0?0:(e=Math.round(e),t===0?e===0?1:0:Math.exp(e*Math.log(t)-t-F(e+1))),vt=(e,t,n=!0)=>{const r=Math.floor(e+1e-7);return r<0?H(n,0):H(n,ct(r+1,t),Ge(r+1,t))},bt=(e,t,n=!0)=>Me(r=>vt(r,t),X(e,n),1/0,t),fn=(e,t)=>!Ee(e)||e<0?0:t*Math.pow(1-t,Math.round(e)),yt=(e,t,n=!0)=>{const r=Math.floor(e+1e-7);if(r<0)return H(n,0);const s=Math.pow(1-t,r+1);return H(n,1-s,s)},Je=(e,t,n=!0)=>Me(r=>yt(r,t),X(e,n)),hn=(e,t,n)=>!Ee(e)||e<0?0:Math.exp(me(Math.round(e)+t-1,Math.round(e))+t*Math.log(n)+Math.round(e)*Math.log1p(-n)),xt=(e,t,n,r=!0)=>{const s=Math.floor(e+1e-7);return s<0?H(r,0):H(r,ie(n,t,s+1),ie(1-n,s+1,t))},et=(e,t,n,r=!0)=>Me(s=>xt(s,t,n),X(e,r),1/0,t*(1-n)/n),Ce=(e,t,n,r)=>!Ee(e)||(e=Math.round(e),e<Math.max(0,r-n)||e>Math.min(r,t))?0:Math.exp(me(t,e)+me(n,r-e)-me(t+n,r)),wt=(e,t,n,r,s=!0)=>{const o=Math.floor(e+1e-7);let i=0,c=0;for(let a=Math.max(0,r-n);a<=Math.min(r,t);a++)a<=o?i+=Ce(a,t,n,r):c+=Ce(a,t,n,r);return s?Math.min(1,i):Math.min(1,c)},tt=(e,t,n,r,s=!0)=>Me(o=>wt(o,t,n,r),X(e,s),Math.min(r,t),Math.max(0,r-n));function mn(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const or=(e,t=0,n=1)=>t+n*Yt(Math.min(1-1e-16,Math.max(1e-16,e()))),sr=(e,t=0,n=1)=>t+(n-t)*e(),ir=(e,t=1)=>-Math.log1p(-e())/t,ar=(e,t,n)=>{let r=0;for(let s=0;s<t;s++)e()<n&&r++;return r},lr=(e,t)=>bt(e(),t);class S extends Error{constructor(t,n=0){super(t),this.at=n}at}const cr=["%/%","%%","<=",">=","==","!=","&&","||","**","<",">","+","-","*","/","^","(",")","[","]",",","=",":","!","&","|"];function ur(e){const t=[];let n=0;for(;n<e.length;){const r=e[n];if(/\s/.test(r)){n++;continue}const s=/^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?L?/.exec(e.slice(n));if(s){t.push({t:"num",v:s[0].replace(/L$/,""),at:n}),n+=s[0].length;continue}const o=/^[A-Za-z][A-Za-z0-9._]*|^\.[A-Za-z_][A-Za-z0-9._]*/.exec(e.slice(n));if(o){t.push({t:"name",v:o[0],at:n}),n+=o[0].length;continue}const i=cr.find(c=>e.startsWith(c,n));if(i){t.push({t:"op",v:i==="**"?"^":i,at:n}),n+=i.length;continue}throw new S(`unexpected "${r}"`,n)}return t}const He=2e3;function dr(e){if(e.length>He)throw new S(`too long (at most ${He} characters)`,He);const t=ur(e);let n=0,r=0;const s=()=>t[n],o=(...E)=>s()?.t==="op"&&E.includes(s().v),i=()=>s()?.at??e.length,c=E=>{if(!o(E))throw new S(`expected "${E}"`,i());n++},a=E=>{if(++r>80)throw new S("too deeply nested",i());try{return E()}finally{r--}},l=(E,M)=>()=>{let O=E();for(;o(...M);){const T=t[n++];O={k:"bin",op:T.v==="|"?"||":T.v==="&"?"&&":T.v,a:O,b:E(),at:T.at}}return O},d=()=>l(u,["||","|"])(),u=()=>l(h,["&&","&"])(),h=()=>o("!")?(n++,{k:"un",op:"!",a:a(h)}):p(),p=()=>l(b,["==","!=","<","<=",">",">="])(),b=()=>l(x,["+","-"])(),x=()=>l(g,["*","/"])(),g=()=>l(m,["%%","%/%"])(),m=()=>l(f,[":"])(),f=()=>o("-")?(n++,{k:"un",op:"-",a:a(f)}):o("+")?(n++,a(f)):v(),v=()=>{const E=w();if(o("^")){const M=t[n++];return{k:"bin",op:"^",a:E,b:a(f),at:M.at}}return E},w=()=>{let E=$();for(;o("[");){const M=t[n++],O=a(d);c("]"),E={k:"index",a:E,i:O,at:M.at}}return E},$=()=>{const E=s();if(!E)throw new S("unexpected end",e.length);if(E.t==="num")return n++,{k:"num",v:Number(E.v)};if(E.t==="op"&&E.v==="("){n++;const M=a(d);return c(")"),M}if(E.t==="name"){if(n++,!o("("))return{k:"name",v:E.v,at:E.at};n++;const M=[];if(!o(")"))for(;;){let O;if(s()?.t==="name"&&t[n+1]?.t==="op"&&t[n+1].v==="="&&(O=s().v,n+=2),M.push({name:O,value:a(d)}),!o(","))break;n++}if(c(")"),!(E.v in gn))throw new S(`unknown function "${E.v}"`,E.at);return{k:"call",name:E.v,args:M,at:E.at}}throw new S(`unexpected "${E.v}"`,E.at)};if(!t.length)throw new S("empty formula",0);const _=d();if(n<t.length)throw new S(`unexpected "${t[n].v}"`,t[n].at);return _}function oe(e,t=new Set){switch(e.k){case"name":e.v in nt||t.add(e.v);break;case"un":oe(e.a,t);break;case"bin":oe(e.a,t),oe(e.b,t);break;case"index":oe(e.a,t),oe(e.i,t);break;case"call":e.args.forEach(n=>oe(n.value,t));break}return t}const nt={pi:Math.PI,TRUE:1,FALSE:0,T:1,F:0,Inf:1/0,NA:NaN},L=e=>typeof e=="number"?[e]:e,be=(e,t="a single number")=>{if(typeof e=="number")return e;if(e.length===1)return e[0];throw new S(`expected ${t}, got ${e.length} values`)},Fe=e=>e.length===1?e[0]:e;function rt(e,t,n){const r=L(e),s=L(t);if(!r.length||!s.length)return[];const o=Math.max(r.length,s.length),i=new Array(o);for(let c=0;c<o;c++)i[c]=n(r[c%r.length],s[c%s.length]);return Fe(i)}const C=(e,t)=>Fe(L(e).map(t)),ae=e=>L(e).length>0&&L(e).every(t=>t!==0&&!Number.isNaN(t));function fr(e,t=0){const n=Math.pow(10,t),r=e*n,s=Math.round(r);return(Math.abs(r-Math.trunc(r))===.5&&s%2!==0?s-Math.sign(r):s)/n}const hr=(e,t=6)=>e===0||!Number.isFinite(e)?e:Number(e.toPrecision(Math.max(1,Math.min(22,t)))),je=e=>e.reduce((t,n)=>t+n,0),Ie=e=>je(e)/e.length,Oe=e=>{const t=Ie(e);return je(e.map(n=>(n-t)**2))/(e.length-1)},mr=e=>{const t=[...e].sort((r,s)=>r-s),n=t.length;return n%2?t[(n-1)/2]:(t[n/2-1]+t[n/2])/2};function pr(e,t,n){const r=[...e].sort((c,a)=>c-a),s=r.length;if(n===2){const c=s*t,a=Math.floor(c+4*Number.EPSILON*s),l=c-a,d=r[Math.max(0,Math.min(s-1,a-1))],u=r[Math.max(0,Math.min(s-1,a))];return Math.abs(l)<4*Number.EPSILON*s?(d+u)/2:u}const o=(s-1)*t,i=Math.floor(o);return r[i]+(o-i)*((r[Math.min(s-1,i+1)]??r[i])-r[i])}const Y=(e,t,n)=>{const r=e[t];if(r===void 0){if(n===void 0)throw new S(`missing argument "${t}"`);return n}return be(r,`one number for "${t}"`)},Re=(e,t,n=!0)=>e[t]===void 0?n:ae(e[t]),pn=e=>{if(!e.random)throw new S("random numbers can only be drawn in the question's variables");return e.random},ot=(e,t="n")=>{const n=Y(e,t);if(!Number.isInteger(n)||n<0||n>1e5)throw new S(`"${t}" must be a whole number from 0 to 100000`);return n};function K(e,t,n,r,s,o,i,c=()=>{}){const a=n.filter(u=>u===void 0).length,l=u=>(c(u),t.map((h,p)=>Y(u,h,n[p]))),d=e==="gamma"?["scale"]:[];return{[`d${e}`]:{params:["x",...t,...d],required:1+a,f:u=>C(u.x,h=>r(h,...l(u)))},[`p${e}`]:{params:["q",...t,"lower.tail",...d],required:1+a,f:u=>C(u.q,h=>s(h,...l(u),Re(u,"lower.tail")))},[`q${e}`]:{params:["p",...t,"lower.tail",...d],required:1+a,f:u=>C(u.p,h=>o(h,...l(u),Re(u,"lower.tail")))},[`r${e}`]:{params:["n",...t,...d],required:1+a,random:!0,f:(u,h)=>{const p=ot(u),b=l(u),x=pn(h);return Array.from({length:p},()=>i(x,...b))}}}}const gn={abs:{params:["x"],required:1,f:e=>C(e.x,Math.abs)},sqrt:{params:["x"],required:1,f:e=>C(e.x,Math.sqrt)},exp:{params:["x"],required:1,f:e=>C(e.x,Math.exp)},log:{params:["x","base"],required:1,f:e=>C(e.x,t=>e.base===void 0?Math.log(t):Math.log(t)/Math.log(Y(e,"base")))},log10:{params:["x"],required:1,f:e=>C(e.x,Math.log10)},log2:{params:["x"],required:1,f:e=>C(e.x,Math.log2)},log1p:{params:["x"],required:1,f:e=>C(e.x,Math.log1p)},expm1:{params:["x"],required:1,f:e=>C(e.x,Math.expm1)},sin:{params:["x"],required:1,f:e=>C(e.x,Math.sin)},cos:{params:["x"],required:1,f:e=>C(e.x,Math.cos)},tan:{params:["x"],required:1,f:e=>C(e.x,Math.tan)},atan:{params:["x"],required:1,f:e=>C(e.x,Math.atan)},floor:{params:["x"],required:1,f:e=>C(e.x,Math.floor)},ceiling:{params:["x"],required:1,f:e=>C(e.x,Math.ceil)},trunc:{params:["x"],required:1,f:e=>C(e.x,Math.trunc)},round:{params:["x","digits"],required:1,f:e=>C(e.x,t=>fr(t,Y(e,"digits",0)))},signif:{params:["x","digits"],required:1,f:e=>C(e.x,t=>hr(t,Y(e,"digits",6)))},choose:{params:["n","k"],required:2,f:e=>rt(e.n,e.k,er)},factorial:{params:["x"],required:1,f:e=>C(e.x,tr)},gamma:{params:["x"],required:1,f:e=>C(e.x,Kt)},lgamma:{params:["x"],required:1,f:e=>C(e.x,F)},beta:{params:["a","b"],required:2,f:e=>rt(e.a,e.b,(t,n)=>Math.exp(F(t)+F(n)-F(t+n)))},c:{params:["..."],required:0,f:(e,t,n)=>n.flatMap(L)},length:{params:["x"],required:1,f:e=>L(e.x).length},sum:{params:["..."],required:0,f:(e,t,n)=>je(n.flatMap(L))},prod:{params:["..."],required:0,f:(e,t,n)=>n.flatMap(L).reduce((r,s)=>r*s,1)},min:{params:["..."],required:1,f:(e,t,n)=>Math.min(...n.flatMap(L))},max:{params:["..."],required:1,f:(e,t,n)=>Math.max(...n.flatMap(L))},mean:{params:["x"],required:1,f:e=>Ie(L(e.x))},median:{params:["x"],required:1,f:e=>mr(L(e.x))},var:{params:["x","y"],required:1,f:e=>e.y===void 0?Oe(L(e.x)):De(L(e.x),L(e.y))},sd:{params:["x"],required:1,f:e=>Math.sqrt(Oe(L(e.x)))},cov:{params:["x","y"],required:2,f:e=>De(L(e.x),L(e.y))},cor:{params:["x","y"],required:2,f:e=>De(L(e.x),L(e.y))/Math.sqrt(Oe(L(e.x))*Oe(L(e.y)))},quantile:{params:["x","probs","type"],required:2,f:e=>C(e.probs,t=>pr(L(e.x),t,Y(e,"type",7)))},cumsum:{params:["x"],required:1,f:e=>{let t=0;return L(e.x).map(n=>t+=n)}},sort:{params:["x","decreasing"],required:1,f:e=>[...L(e.x)].sort((t,n)=>Re(e,"decreasing",!1)?n-t:t-n)},rev:{params:["x"],required:1,f:e=>[...L(e.x)].reverse()},seq:{params:["from","to","by","length.out"],required:1,f:e=>{const t=Y(e,"from"),n=Y(e,"to",t);if(e["length.out"]!==void 0){const o=ot(e,"length.out");return o===1?[t]:Array.from({length:o},(i,c)=>t+(n-t)*c/(o-1))}const r=Y(e,"by",n>=t?1:-1);if(r===0||Math.sign(n-t)*Math.sign(r)<0)throw new S('wrong sign in "by"');const s=Math.floor((n-t)/r+1e-10)+1;if(s>1e5)throw new S("too many values");return Array.from({length:s},(o,i)=>t+i*r)}},rep:{params:["x","times","each"],required:1,f:e=>{const t=Y(e,"each",1),n=Y(e,"times",1),r=L(e.x).flatMap(s=>Array(t).fill(s));if(r.length*n>1e5)throw new S("too many values");return Array.from({length:n},()=>r).flat()}},ifelse:{params:["test","yes","no"],required:3,f:e=>{const t=L(e.test),n=L(e.yes),r=L(e.no);return Fe(t.map((s,o)=>s!==0?n[o%n.length]:r[o%r.length]))}},sample:{params:["x","size","replace"],required:1,random:!0,f:(e,t)=>{const n=pn(t);let r=L(e.x);r.length===1&&r[0]>=1&&Number.isInteger(r[0])&&(r=Array.from({length:r[0]},(c,a)=>a+1));const s=e.size===void 0?r.length:ot(e,"size"),o=Re(e,"replace",!1);if(!o&&s>r.length)throw new S("cannot take a sample larger than the population without replace = TRUE");const i=[...r];return Array.from({length:s},()=>{const c=Math.floor(n()*i.length);return o?i[c]:i.splice(c,1)[0]})}},...K("norm",["mean","sd"],[0,1],Xt,dt,Qt,or),...K("unif",["min","max"],[0,1],Zt,Jt,en,sr),...K("exp",["rate"],[1],tn,nn,rn,ir),...K("gamma",["shape","rate"],[void 0,1],ft,ht,Se,(e,t,n)=>Se(e(),t,n),e=>{e.scale!==void 0&&(e.rate=1/be(e.scale))}),...K("chisq",["df"],[void 0],on,sn,Qe,(e,t)=>Qe(e(),t)),...K("t",["df"],[void 0],an,mt,Ne,(e,t)=>Ne(e(),t)),...K("f",["df1","df2"],[void 0,void 0],ln,pt,Ze,(e,t,n)=>Ze(e(),t,n)),...K("binom",["size","prob"],[void 0,void 0],cn,gt,un,ar),...K("pois",["lambda"],[void 0],dn,vt,bt,lr),...K("geom",["prob"],[void 0],fn,yt,Je,(e,t)=>Je(e(),t)),...K("nbinom",["size","prob"],[void 0,void 0],hn,xt,et,(e,t,n)=>et(e(),t,n)),...K("hyper",["m","n","k"],[void 0,void 0,void 0],Ce,wt,tt,(e,t,n,r)=>tt(e(),t,n,r))};function De(e,t){if(e.length!==t.length)throw new S("x and y must have the same length");const n=Ie(e),r=Ie(t);return je(e.map((s,o)=>(s-n)*(t[o]-r)))/(e.length-1)}const gr={"+":(e,t)=>e+t,"-":(e,t)=>e-t,"*":(e,t)=>e*t,"/":(e,t)=>e/t,"^":Math.pow,"%%":(e,t)=>e-t*Math.floor(e/t),"%/%":(e,t)=>Math.floor(e/t),"==":(e,t)=>+(e===t),"!=":(e,t)=>+(e!==t),"<":(e,t)=>+(e<t),"<=":(e,t)=>+(e<=t),">":(e,t)=>+(e>t),">=":(e,t)=>+(e>=t)};function q(e,t){switch(e.k){case"num":return e.v;case"name":{if(Object.prototype.hasOwnProperty.call(t.vars,e.v))return t.vars[e.v];if(e.v in nt)return nt[e.v];throw new S(`unknown name "${e.v}"`,e.at)}case"un":{const n=q(e.a,t);return e.op==="-"?C(n,r=>-r):C(n,r=>+(r===0))}case"bin":{if(e.op==="&&")return+(ae(q(e.a,t))&&ae(q(e.b,t)));if(e.op==="||")return+(ae(q(e.a,t))||ae(q(e.b,t)));const n=q(e.a,t),r=q(e.b,t);if(e.op===":"){const s=be(n),o=be(r),i=Math.floor(Math.abs(o-s)+1e-10)+1;if(i>1e5)throw new S("too many values",e.at);return Array.from({length:i},(c,a)=>s+(o>=s?a:-a))}return rt(n,r,gr[e.op])}case"index":{const n=L(q(e.a,t)),r=L(q(e.i,t));return r.length===n.length&&r.every(s=>s===0||s===1)&&r.length>1?n.filter((s,o)=>r[o]===1):Fe(r.map(s=>{if(!Number.isInteger(s)||s<1||s>n.length)throw new S(`index ${s} is outside 1..${n.length}`,e.at);return n[s-1]}))}case"call":{const n=gn[e.name],r={},s=[],o=n.params.filter(a=>a!=="...");let i=0;for(const a of e.args){const l=q(a.value,t);if(a.name!==void 0){if(!n.params.includes(a.name))throw new S(`${e.name}() has no argument "${a.name}"`,e.at);r[a.name]=l}else if(n.params[0]==="...")s.push(l);else{for(;i<o.length&&r[o[i]]!==void 0;)i++;if(i>=o.length)throw new S(`too many arguments for ${e.name}()`,e.at);r[o[i++]]=l}}if(o.filter(a=>r[a]!==void 0).length+s.length<n.required)throw new S(`${e.name}() needs at least ${n.required} argument${n.required>1?"s":""}`,e.at);try{return n.f(r,t,s)}catch(a){throw a instanceof S&&a.at===0?new S(`${e.name}(): ${a.message}`,e.at):a}}}}const vn=ae;class D extends Error{constructor(t,n=""){super(t),this.path=n}path}const vr=/\{=([^{}#]+?)(?:#(\d{1,2}))?\}/g,br=/\{\?([^{}|]+)\|([^{}|]*)\|([^{}|]*)\}/g,yr=new Set(["answer","value","min","max","params","from","to","xMin","xMax","h","cost","tree"]),xr=new Set(["vars","where"]),Mt=e=>{const t=e;return!!t&&typeof t=="object"&&(t.vars!==void 0||t.where!==void 0||Array.isArray(t.questions)&&t.questions.some(Mt))};function wr(e,t){const n=r=>{if(Number.isNaN(r))return"/";if(!Number.isFinite(r))return r>0?"Inf":"-Inf";if(t!==void 0)return(Math.round(r*10**t)/10**t).toFixed(t);if(Number.isInteger(r))return String(r);const s=Number(r.toPrecision(6));return Math.abs(s)<1e-4?s.toPrecision(3):String(s)};return typeof e=="number"?n(e):e.map(n).join(", ")}const Ae=new Map;function le(e){let t=Ae.get(e);return t||(t=dr(e),Ae.size>2e3&&Ae.clear(),Ae.set(e,t)),t}function Mr(e,t){const n=new Map;for(const[i,c]of Object.entries(e)){if(typeof c!="string"){n.set(i,new Set);continue}let a;try{a=le(c)}catch(d){throw new D(`${i}: ${d instanceof S?d.message:String(d)}`,`vars.${i}`)}const l=oe(a);for(const d of l)if(!(d in e)&&!t.has(d))throw new D(`${i}: unknown name "${d}"`,`vars.${i}`);n.set(i,new Set([...l].filter(d=>d in e)))}const r=[],s=new Map,o=(i,c)=>{if(s.get(i)!==2){if(s.get(i)===1)throw new D(`the variables depend on each other in a circle: ${[...c,i].join(" → ")}`,`vars.${i}`);s.set(i,1);for(const a of n.get(i))o(a,[...c,i]);s.set(i,2),r.push(i)}};for(const i of n.keys())o(i,[]);return r}function Er(e,t,n){if(typeof e=="string")return q(le(e),t);if("pick"in e)return e.pick[Math.floor(n()*e.pick.length)];const r=e.step??1,s=Math.floor((e.to-e.from)/r+1e-9)+1;if(s<1)throw new D(`from ${e.from} to ${e.to}: no values`);const o=Math.floor(n()*s),i=Math.min(12,(String(r).split(".")[1]??"").length+(String(e.from).split(".")[1]??"").length);return Number((e.from+o*r).toFixed(i))}function $r(e,t,n={},r=200){const s=e.vars??{},o=Mr(s,new Set(Object.keys(n))),i=(e.where??[]).map(a=>{try{return{src:a,tree:le(a)}}catch(l){throw new D(`where "${a}": ${l instanceof S?l.message:String(l)}`,"where")}});let c="";for(let a=0;a<r;a++){const l={...n},d={vars:l,random:t};for(const h of o)try{l[h]=Er(s[h],d,t)}catch(p){throw new D(`${h}: ${p instanceof Error?p.message:String(p)}`,`vars.${h}`)}const u=i.find(h=>{try{return!vn(q(h.tree,d))}catch(p){throw new D(`where "${h.src}": ${p instanceof Error?p.message:String(p)}`,"where")}});if(!u)return l;c=u.src}throw new D(`no numbers meet "${c}" (tried ${r} times)`,"where")}function Pe(e,t,n,r){if(typeof e=="string"){if(yr.has(n)&&e.startsWith("="))try{const o=be(q(le(e.slice(1)),t),"one number");return n==="answer"&&Number.isNaN(o)?"/":o}catch(o){throw new D(`${e}: ${o instanceof Error?o.message:String(o)}`,r)}return!e.includes("{=")&&!e.includes("{?")?e:(e.includes("{?")?e.replace(br,(o,i,c,a)=>{try{return vn(q(le(i.trim()),t))?c:a}catch(l){throw new D(`{?${i}|…}: ${l instanceof Error?l.message:String(l)}`,r)}}):e).replace(vr,(o,i,c)=>{try{return wr(q(le(i.trim()),t),c===void 0?void 0:Number(c))}catch(a){throw new D(`{=${i}}: ${a instanceof Error?a.message:String(a)}`,r)}})}if(Array.isArray(e))return e.map((s,o)=>Pe(s,t,n==="params"||n==="tree"?n:String(o),`${r}.${o}`));if(e&&typeof e=="object"){const s={};for(const[o,i]of Object.entries(e))xr.has(o)||(s[o]=Pe(i,t,o,r?`${r}.${o}`:o));return s}return e}function bn(e,t,n={}){if(!Mt(e)&&!Object.keys(n).length)return e;const r=e,s=r.vars||r.where?$r(r,t,n):{...n},o={vars:s,random:t};if(Array.isArray(r.questions)){const{questions:i,...c}=r,a=Pe(c,o,"","");return a.questions=i.map((l,d)=>{try{return bn(l,t,s)}catch(u){throw u instanceof D?new D(u.message,`questions.${d}${u.path?"."+u.path:""}`):u}}),a}return Pe(r,o,"","")}const _r=(e=Math.floor(Math.random()*2**32))=>mn(e);function pe(e){const t=[];let n="",r=0;const s=()=>{n&&t.push({math:!1,text:n}),n=""};for(;r<e.length;){const o=e[r];if(o==="\\"&&e[r+1]==="$"){n+="$",r+=2;continue}if(o==="$"&&e[r+1]==="$"){const i=e.indexOf("$$",r+2);if(i>r+2){s(),t.push({math:!0,tex:e.slice(r+2,i).trim(),display:!0}),r=i+2;continue}}if(o==="$"&&e[r+1]!==void 0&&!/\s|\$/.test(e[r+1])){let i=r+1,c=-1;for(;i<e.length;){if(e[i]==="\\"){i+=2;continue}if(e[i]===`
`)break;if(e[i]==="$"){!/\s/.test(e[i-1])&&!/\d/.test(e[i+1]??"")&&(c=i);break}i++}if(c>0){s(),t.push({math:!0,tex:e.slice(r+1,c),display:!1}),r=c+1;continue}}n+=o,r++}return s(),t}const Or={alpha:"α",beta:"β",gamma:"γ",delta:"δ",epsilon:"ε",varepsilon:"ε",zeta:"ζ",eta:"η",theta:"θ",vartheta:"ϑ",iota:"ι",kappa:"κ",lambda:"λ",mu:"μ",nu:"ν",xi:"ξ",pi:"π",rho:"ρ",sigma:"σ",tau:"τ",upsilon:"υ",phi:"φ",varphi:"φ",chi:"χ",psi:"ψ",omega:"ω",Gamma:"Γ",Delta:"Δ",Theta:"Θ",Lambda:"Λ",Xi:"Ξ",Pi:"Π",Sigma:"Σ",Phi:"Φ",Psi:"Ψ",Omega:"Ω",cdot:"·",times:"×",div:"÷",pm:"±",mp:"∓",le:"≤",leq:"≤",ge:"≥",geq:"≥",ne:"≠",neq:"≠",approx:"≈",equiv:"≡",sim:"∼",infty:"∞",to:"→",rightarrow:"→",leftarrow:"←",Rightarrow:"⇒",Leftrightarrow:"⇔",iff:"⇔",implies:"⇒",in:"∈",notin:"∉",subset:"⊂",subseteq:"⊆",cup:"∪",cap:"∩",emptyset:"∅",forall:"∀",exists:"∃",neg:"¬",land:"∧",lor:"∨",wedge:"∧",vee:"∨",sum:"Σ",prod:"Π",int:"∫",partial:"∂",nabla:"∇",cdots:"⋯",ldots:"…",dots:"…",circ:"∘",degree:"°",prime:"′",log:"log",ln:"ln",sin:"sin",cos:"cos",tan:"tan",lim:"lim",exp:"exp",max:"max",min:"min",mod:"mod",quad:" ",qquad:"  ",",":" ",";":" ","!":""},Ar={0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹","+":"⁺","-":"⁻","=":"⁼","(":"⁽",")":"⁾",n:"ⁿ",i:"ⁱ",x:"ˣ",k:"ᵏ",T:"ᵀ"},kr={0:"₀",1:"₁",2:"₂",3:"₃",4:"₄",5:"₅",6:"₆",7:"₇",8:"₈",9:"₉","+":"₊","-":"₋","=":"₌","(":"₍",")":"₎",i:"ᵢ",j:"ⱼ",k:"ₖ",n:"ₙ",m:"ₘ",x:"ₓ"};function Tr(e){let t=0;const n=()=>{for(;e[t]===" ";)t++;if(e[t]==="{"){t++;let i="";for(;t<e.length&&e[t]!=="}";)i+=s();return t++,i}return s()},r=(i,c)=>{const a=n(),l=[...a].map(d=>i[d]);return l.every(Boolean)?l.join(""):`${c}(${a})`},s=()=>{const i=e[t];if(i===void 0)return"";if(i==="\\"){const c=/^[A-Za-z]+|^./.exec(e.slice(t+1))?.[0]??"";switch(t+=1+c.length,c){case"frac":case"dfrac":case"tfrac":{const a=n(),l=n(),d=u=>/^[\w.²³]+$/.test(u)?u:`(${u})`;return`${d(a)}/${d(l)}`}case"sqrt":{let a="";if(e[t]==="["){const d=e.indexOf("]",t);a=e.slice(t+1,d),t=d+1}const l=n();return`${a==="3"?"∛":a==="4"?"∜":a?`${a}√`:"√"}${/^\w+$/.test(l)?l:`(${l})`}`}case"text":case"mathrm":case"mathbf":case"mathit":case"operatorname":case"mathbb":case"mathcal":case"boldsymbol":return n();case"left":case"right":case"big":case"Big":case"bigg":case"Bigg":case"displaystyle":return"";case"{":case"}":case"$":case"%":case"&":case"#":case"_":return c;default:return Or[c]??c}}return t++,i==="^"?r(Ar,"^"):i==="_"?r(kr,"_"):i==="{"?(t--,n()):i==="}"?"":i==="~"?" ":i};let o="";for(;t<e.length;)o+=s();return o.replace(/\s+/g," ").trim()}function It(e){return pe(e).map(t=>t.math?Tr(t.tex):t.text).join("")}let Lr=null;function yn(){return Lr??=Promise.all([_t(()=>import("./katex-C-g2SbSj.js"),[]),_t(()=>Promise.resolve({}),__vite__mapDeps([0]))]).then(([e])=>e.default)}const Sr={throwOnError:!1,strict:"ignore",trust:!1,maxSize:20,maxExpand:200,output:"htmlAndMathml"},Nr="input, textarea, pre, code, script, style, svg, .katex, [data-no-math], [contenteditable=true]";let xn=!1;function st(e,t,n){return e.renderToString(t,{...Sr,displayMode:n})}async function Cr(e){const t=[...e.querySelectorAll("[data-tex]:not([data-tex-done])")],n=[];if(xn){const o=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode:i=>{const c=i.parentElement;return!c||!i.nodeValue?.includes("$")||c.tagName!=="OPTION"&&c.closest(Nr)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});for(let i=o.nextNode();i;i=o.nextNode())n.push(i)}for(const o of n)o.nodeValue?.includes("\\$")&&!pe(o.nodeValue).some(i=>i.math)&&(o.nodeValue=It(o.nodeValue));const r=n.filter(o=>pe(o.nodeValue??"").some(i=>i.math));if(!t.length&&!r.length)return;const s=await yn();for(const o of t)o.isConnected&&(o.dataset.texDone="",Ye(o,st(s,o.dataset.tex??"",o.dataset.display!=="inline")));for(const o of r){const i=o.parentElement;if(!o.isConnected||!i)continue;if(i.tagName==="OPTION"){o.nodeValue=It(o.nodeValue??"");continue}const c=document.createDocumentFragment();for(const a of pe(o.nodeValue??"")){if(!a.math){c.append(a.text);continue}const l=document.createElement(a.display?"div":"span");l.className=a.display?"sh-math my-2 overflow-x-auto":"sh-math",Ye(l,st(s,a.tex,a.display)),c.append(l)}o.replaceWith(c)}}let Ke=null,ze=!1;function Ro(e,t=document.body){xn=e;const n=()=>{ze=!1,Cr(t)};n(),!Ke&&(Ke=new MutationObserver(()=>{ze||(ze=!0,requestAnimationFrame(n))}),Ke.observe(t,{childList:!0,subtree:!0}))}let Rt=()=>!1;const Pt=new WeakSet;function Po(e,t){if(Rt=t,Pt.has(e))return;Pt.add(e);const n=async s=>{const o=s.hasAttribute("data-math-block"),i=s.nextElementSibling;let c=i instanceof HTMLElement&&i.dataset.mathPreview!==void 0?i:null;const a=o?[{math:!0,tex:s.value,display:!0}]:Rt()?pe(s.value):[];if(!a.some(d=>d.math&&d.tex.trim()))return c?.remove();const l=await yn();c||(c=document.createElement("div"),c.dataset.mathPreview="",c.className="mt-1 rounded-md border border-dashed border-border bg-muted px-3 py-2 text-sm text-foreground overflow-x-auto",s.after(c)),Ye(c,a.map(d=>d.math?st(l,d.tex,d.display):Ir(d.text)).join(""))},r=s=>{const o=s.target;if((o instanceof HTMLInputElement||o instanceof HTMLTextAreaElement)&&!(o instanceof HTMLInputElement&&o.type!=="text")){if(!o.hasAttribute("data-math-block")&&!o.value.includes("$")){const i=o.nextElementSibling;i instanceof HTMLElement&&i.dataset.mathPreview!==void 0&&i.remove();return}n(o)}};e.addEventListener("input",r),e.addEventListener("focusin",r)}const Ir=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);class wn{question;points;required=!1;warningMessage;overideAnswerShuffle=!1;id=0;dependsOn;fingerprint;origin;_score=0;_scoreMakeup=[0,0,0,0];content;markdown=!1;explain;constructor({question:t,points:n,required:r,warningMessage:s,answerOverride:o,dependsOn:i,content:c,markdown:a,explain:l},d=!1,u={},h={}){console.log(u,h),this.question=Z(u,t,h),this.points=n,r&&(this.required=r),s&&(this.warningMessage=s,this.warningMessage.forEach(p=>{p.message=Z(u,p.message,h)})),o&&(this.overideAnswerShuffle=o),d&&(this.overideAnswerShuffle=d),this.dependsOn=i??-1,this.markdown=a===!0,l&&(this.explain=l),this.content=[],c&&(this.content=c),this.content.forEach(p=>{if(p.type==="text"){const b=p.data;b.text=Z(u,b.text,h)}else if(p.type==="image"){const b=p.data;b.alt=Z(u,b.alt,h),b.src=Z(u,b.src,h),b.caption=Z(u,b.caption,h)}else if(p.type==="video"||p.type==="audio"){const b=p.data;b.src=Z(u,b.src,h),b.caption=Z(u,b.caption,h)}else if(p.type==="table"){const b=p.data;b.table=Z(u,b.table,h)}})}}const Rr=`<!DOCTYPE html>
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
`,Pr=e=>Ln(`web
${e}`);class Go extends wn{questionType=j.WEB;negativePoints=0;starter;solution;tests;rubric;fetch;constructor(t,n=!1,r={},s={}){const o=t.tests??[],i=t.rubric??[],c=Math.round((o.reduce((a,l)=>a+l.points,0)+i.reduce((a,l)=>a+l.points,0))*100)/100;super({...t,points:c},n,r,s),this.starter=t.starter??"",this.solution=t.solution??"",this.tests=o,this.rubric=i,this.fetch=t.fetch??[]}get startCode(){return this.starter.trim()?this.starter:Rr}answerOf(t){const n=t.answer;(!n||Array.isArray(n)||typeof n!="object"||typeof n.code!="string")&&(t.answer={code:this.startCode,result:null,ticked:[]});const r=t.answer;return Array.isArray(r.ticked)||(r.ticked=[]),r.result===void 0&&(r.result=null),r}hasCode(t){return t.code.trim()!==""&&t.code!==this.startCode}isChecked(t){return t.result!==null&&t.result.hash===Pr(t.code)&&t.result.passed.length===this.tests.length}autoEarned(t){return!t||!this.isChecked(t)?0:this.tests.reduce((n,r,s)=>n+(t.result.passed[s]?r.points:0),0)}selfEarned(t){return!t||t.result===null?0:[...new Set(t.ticked)].reduce((n,r)=>n+(this.rubric[r]?.points??0),0)}get testsMax(){return this.tests.reduce((t,n)=>t+n.points,0)}earned(t){return Math.round((this.autoEarned(t)+this.selfEarned(t))*100)/100}displayAnswers(t){if(!t||typeof t!="object"||typeof t.code!="string")return W(y("QUIZ_NOT_ANSWERED"));if(!this.isChecked(t))return W(y("WEB_REVIEW_NOT_CHECKED"));const n=t.result.passed.filter(Boolean).length,r=[y("WEB_REVIEW_TESTS",{passed:n,total:this.tests.length})];return this.rubric.length&&r.push(y("WRITTEN_REVIEW_TICKED",{n:new Set(t.ticked).size,total:this.rubric.length})),r.map(W).join("<br>")}displayCorrect(){return W(y("WEB_REVIEW_ALL"))}returnCorrectState(){return""}checkAnswer(t,n,r){const s=this.answerOf(t),o=this.earned(s);return this._score=o,t.correct=o>=this.points&&this.points>0,t.correct?this._scoreMakeup[0]+=this.points:o>0?(this._scoreMakeup[1]+=o,this._scoreMakeup[2]+=this.points-o):this._scoreMakeup[2]+=this.points,n(o),r(0),o}}const Gr={single_choice:j.SINGLE_CHOICE,multiple_choice:j.MULTIPLE_CHOICE,true_false:j.TRUE_FALSE,short_text:j.SHORT_TEXT,long_text:j.LONG_TEXT,numeric:j.NUMERIC,fill_in_the_blanks:j.FILL_IN_THE_BLANKS_TEXT,ordering:j.ORDERING,matching:j.MATCHING,image_hotspot:j.IMAGE_HOTSPOT,group:j.GROUP,code_completion:j.CODE_COMPLETION,code:j.CODE,info:j.INFO,diagram:j.DIAGRAM,written:j.WRITTEN,web:j.WEB,algorithm:j.ALGORITHM};function Fr(e,t,n){const r=i=>Ft(i,t,n),s=i=>i===void 0?void 0:r(i),o={xLabel:"xLabel"in e?s(e.xLabel):void 0,yLabel:"yLabel"in e?s(e.yLabel):void 0};switch(e.kind){case"bar":case"line":return I({kind:e.kind,labels:e.labels.map(r),series:e.series.map(i=>I({name:s(i.name),values:i.values})),...o});case"pie":return{kind:"pie",labels:e.labels.map(r),values:e.values};case"scatter":return I({kind:"scatter",series:e.series.map(i=>I({name:s(i.name),points:i.points})),...o});case"function":return I({kind:"function",functions:e.functions.map(i=>I({expr:i.expr,name:s(i.name)})),xMin:e.xMin,xMax:e.xMax,yMin:e.yMin,yMax:e.yMax,...o});case"distribution":return I({kind:"distribution",dist:e.dist,params:e.params.map(Number),show:e.show,shade:e.shade?.map(i=>I({from:i.from===void 0?void 0:Number(i.from),to:i.to===void 0?void 0:Number(i.to)})),xMin:e.xMin===void 0?void 0:Number(e.xMin),xMax:e.xMax===void 0?void 0:Number(e.xMax),...o})}}function jr(e,t){if(!Mt(e))return e;try{return bn(e,t)}catch(n){return console.error("[vars] could not draw the numbers of a question",n),e}}function Fo(e,t,n=-1,r,s=_r()){const o=e.defaultLanguage??"en",i=g=>Ft(g,t,o),c=g=>(g??[]).map(m=>{switch(m.type){case"text":return{type:"text",data:{text:i(m.text)}};case"image":return{type:"image",data:I({src:i(m.src),alt:a(m.alt),caption:a(m.caption)})};case"video":case"audio":return{type:m.type,data:I({src:i(m.src),caption:a(m.caption)})};case"code":return{type:"code",data:{code:m.code,language:m.language}};case"table":return{type:"table",data:{table:i(m.table)}};case"math":return{type:"math",data:I({tex:m.tex,caption:a(m.caption)})};case"chart":return{type:"chart",data:I({chart:Fr(m.chart,t,o),caption:a(m.caption)})};case"drawio":return{type:"drawio",data:I({xml:m.xml,page:m.page,caption:a(m.caption)})}}}),a=g=>g===void 0?void 0:i(g),l=g=>(g??[]).map(m=>I({message:i(m.message),placement:m.placement,format:m.format,style:m.style})),d=g=>g.map(m=>I({type:m.type,tolerance:m.tolerance??m.mistakes,textBefore:i(m.textBefore),textAfter:i(m.textAfter),correct:typeof m.answer=="number"?m.answer:i(m.answer),options:m.choices?.map(f=>i(f))})),u=(g,m)=>(g??[]).filter(f=>typeof f.answer=="number"&&Number.isFinite(f.answer)).map(f=>I({target:m,value:f.answer,tolerance:f.tolerance,note:i(f.note)})),h=g=>{const m=[...g.type==="numeric"?u(g.traps,-1):[],...g.type==="fill_in_the_blanks"||g.type==="code_completion"?g.blanks.flatMap((v,w)=>u(v.traps,w)):[],...g.type==="written"?(g.answers??[]).flatMap((v,w)=>u(v.traps,w)):[]],f=a(g.explanation);return f||m.length?I({text:f||void 0,traps:m.length?m:void 0}):void 0},p=g=>{const m=I({markdown:e.markdown||void 0,id:g.id,dependsOn:g.dependsOn,question:i(g.question),content:c(g.content),points:g.points??0,negativePoints:g.negativePoints,required:g.required,answerOverride:g.fixedOrder?!0:void 0,warningMessage:l(g.warnings),explain:h(g)});switch(g.type){case"single_choice":case"multiple_choice":{const f=g.options.every(v=>"image"in v);m.renderType=f?"image":"text",m.options=g.options.map((v,w)=>I({text:i("image"in v?v.image:v.text),isCorrect:v.correct,id:w,why:a(v.why)||void 0}));break}case"true_false":m.correctAnswer=g.answer;break;case"short_text":m.correct=Sn(g.answers,t,o),g.mistakes!==void 0&&(m.tolerance=g.mistakes);break;case"long_text":m.correct=a(g.answer)??"";break;case"numeric":m.correct=g.answer,m.toleranceType=g.tolerance;break;case"fill_in_the_blanks":m.options=d(g.blanks),m.renderType=g.layout??"ordered",g.mix!==void 0&&(m.mix=g.mix),g.tableN!==void 0&&(m.tableN=g.tableN);break;case"ordering":m.options=g.items.map(f=>i(f)),m.correct=g.correctOrder.map(f=>i(f)),m.renderType=g.layout??"verticalNumbered";break;case"matching":m.options=g.slots.map(f=>({textBefore:i(f.textBefore),textAfter:i(f.textAfter),correct:i(f.answer)})),m.bank=g.bank.map(f=>i(f)),g.layout!==void 0&&(m.renderType=g.layout);break;case"image_hotspot":m.hotspotImage=i(g.image),m.hotspots=g.hotspots.map(f=>({x:f.x,y:f.y,correct:i(f.answer)})),m.bank=g.bank.map(f=>i(f));break;case"code_completion":m.language=g.language,m.codeTemplate=g.template,m.options=d(g.blanks);break;case"group":m.subQuestions=g.questions.map(p);break;case"info":m.points=0;break;case"written":{const f=g.answers??[];m.answers=f.map(v=>({label:i(v.label),answer:Number(v.answer),tolerance:v.tolerance,points:v.points})),m.solution=c(g.solution),m.rubric=g.rubric.map(v=>({text:i(v.text),points:v.points})),g.r&&(m.r={starter:g.r.starter??""}),m.points=Math.round((f.reduce((v,w)=>v+w.points,0)+g.rubric.reduce((v,w)=>v+w.points,0))*100)/100;break}case"web":m.starter=g.starter??"",m.solution=g.solution,m.tests=g.tests.map(f=>I({name:i(f.name),points:f.points,steps:f.steps,entries:f.entries})),m.rubric=(g.rubric??[]).map(f=>({text:i(f.text),points:f.points})),g.fetch?.length&&(m.fetch=g.fetch),m.points=Math.round((g.tests.reduce((f,v)=>f+v.points,0)+(g.rubric??[]).reduce((f,v)=>f+v.points,0))*100)/100;break;case"algorithm":m.task=Vn(g.task);break;case"diagram":m.kind=g.kind,m.solution=I({xml:g.solution.xml,page:g.solution.page}),m.checklist=g.checklist.map(f=>I({text:i(f.text),points:f.points,check:f.check})),m.points=Math.round(g.checklist.reduce((f,v)=>f+v.points,0)*100)/100;break;case"code":m.problemKey=g.problem,m.prefill=g.prefill??!1,m.lang=t;break}return{type:Gr[g.type],obj:m}},b=e.languages??[o],x=I({key:e.key,shuffleQuestions:e.shuffleQuestions,title:i(e.title),courseId:e.courseId,duration:e.duration,date:`${e.date}T00:00:00.000Z`,description:i(e.description),id:n,type:e.category,quizVersion:e.revision,tags:e.tags,supportedLanguages:b,defaultLanguage:o,selectedLanguage:t,source:r,math:e.math||void 0});return{questions:e.questions.map(g=>p(jr(g,s))),hasTimer:e.timed,timer:e.timed?e.duration:0,quizSettings:x}}function I(e){for(const t of Object.keys(e))e[t]===void 0&&delete e[t];return e}const Et=640,ye=360,ne=e=>`var(--c${e%6+1})`,Q=e=>{if(e===0)return"0";const t=Math.abs(e);return t>=1e6||t<.001?e.toExponential(2).replace(/\.?0+e/,"e"):Number(e.toPrecision(4)).toString()};function re(e,t,n=5){e===t&&(e-=1,t+=1);const r=(t-e)/n,s=10**Math.floor(Math.log10(r)),o=[1,2,2.5,5,10].map(l=>l*s).find(l=>l>=r)??10*s,i=Math.floor(e/o)*o,c=Math.ceil(t/o)*o,a=[];for(let l=i;l<=c+o/2;l+=o)a.push(Math.abs(l)<o*1e-9?0:l);return{lo:i,hi:c,values:a}}function xe(e,t,n){const r=n?64:48,s=Et-12,o=12,i=ye-40;return{left:r,right:s,top:o,bottom:i,x:c=>r+(c-e.lo)/(e.hi-e.lo)*(s-r),y:c=>i-(c-t.lo)/(t.hi-t.lo)*(i-o)}}function we(e,t,n,r,s){let o="";for(const a of t)o+=`<line class="grid" x1="${e.left}" x2="${e.right}" y1="${e.y(a)}" y2="${e.y(a)}"/><text x="${e.left-6}" y="${e.y(a)+4}" text-anchor="end">${Q(a)}</text>`;if(n)for(const a of n)o+=`<line class="grid" y1="${e.top}" y2="${e.bottom}" x1="${e.x(a)}" x2="${e.x(a)}"/><text x="${e.x(a)}" y="${e.bottom+16}" text-anchor="middle">${Q(a)}</text>`;const i=t[0]<=0&&t[t.length-1]>=0?e.y(0):e.bottom;o+=`<line class="axis" x1="${e.left}" x2="${e.right}" y1="${i}" y2="${i}"/>`;const c=n&&n[0]<=0&&n[n.length-1]>=0?e.x(0):e.left;return o+=`<line class="axis" x1="${c}" x2="${c}" y1="${e.top}" y2="${e.bottom}"/>`,r&&(o+=`<text class="axis-title" x="${(e.left+e.right)/2}" y="${ye-4}" text-anchor="middle">${W(r)}</text>`),s&&(o+=`<text class="axis-title" transform="translate(14 ${(e.top+e.bottom)/2}) rotate(-90)" text-anchor="middle">${W(s)}</text>`),o}function We(e){return e.length<2&&!e[0]?"":`<div class="flex flex-wrap gap-x-4 gap-y-1 mb-2 text-xs text-foreground">${e.map((t,n)=>`<span class="inline-flex items-center gap-1.5"><span class="swatch" style="background:${ne(n)}"></span>${W(t??`${n+1}`)}</span>`).join("")}</div>`}function Wr(e){const t=e.series.flatMap(a=>a.values),n=re(Math.min(0,...t),Math.max(0,...t)),r=e.labels.length,s=xe({lo:0,hi:r},n,e.yLabel),o=(s.right-s.left)/r;let i=we(s,n.values,null,e.xLabel,e.yLabel);const c=Math.ceil(r/Math.max(1,Math.floor((s.right-s.left)/56)));if(e.labels.forEach((a,l)=>{if(l%c)return;const d=a.length>14?a.slice(0,13)+"…":a;i+=`<text x="${s.left+o*(l+.5)}" y="${s.bottom+16}" text-anchor="middle">${W(d)}</text>`}),e.kind==="bar"){const a=o*.8,l=a/e.series.length;e.series.forEach((d,u)=>d.values.forEach((h,p)=>{const b=s.left+o*p+o*.1+l*u,x=s.y(Math.max(0,h)),g=s.y(Math.min(0,h));i+=`<rect class="mark" x="${b}" y="${x}" width="${Math.max(1,l-2)}" height="${Math.max(.5,g-x)}" rx="2" fill="${ne(u)}"><title>${W(`${d.name?d.name+" · ":""}${e.labels[p]}: ${Q(h)}`)}</title></rect>`}))}else e.series.forEach((a,l)=>{const d=a.values.map((u,h)=>[s.left+o*(h+.5),s.y(u)]);i+=`<polyline fill="none" stroke="${ne(l)}" stroke-width="2.5" stroke-linejoin="round" points="${d.map(u=>u.join(",")).join(" ")}"/>`,d.forEach(([u,h],p)=>i+=`<circle class="mark" cx="${u}" cy="${h}" r="4" fill="${ne(l)}"><title>${W(`${a.name?a.name+" · ":""}${e.labels[p]}: ${Q(a.values[p])}`)}</title></circle>`)});return We(e.series.map(a=>a.name))+de(i)}function Ur(e){const t=e.values.reduce((c,a)=>c+a,0),n=Et/2,r=ye/2,s=ye/2-16;let o=-Math.PI/2,i="";return e.values.forEach((c,a)=>{if(c<=0)return;const l=c/t,d=o+l*2*Math.PI,u=`<title>${W(`${e.labels[a]}: ${Q(c)} (${Q(l*100)}%)`)}</title>`;if(l>=.9999)i+=`<circle class="mark" cx="${n}" cy="${r}" r="${s}" fill="${ne(a)}">${u}</circle>`;else{const h=p=>`${n+s*Math.cos(p)} ${r+s*Math.sin(p)}`;i+=`<path class="mark" d="M ${n} ${r} L ${h(o)} A ${s} ${s} 0 ${l>.5?1:0} 1 ${h(d)} Z" fill="${ne(a)}" stroke="var(--card)" stroke-width="2">${u}</path>`}if(l>=.06){const h=(o+d)/2;i+=`<text x="${n+s*.62*Math.cos(h)}" y="${r+s*.62*Math.sin(h)+4}" text-anchor="middle" style="fill:#fff;font-weight:600">${Math.round(l*100)}%</text>`}o=d}),We(e.labels)+de(i)}function Br(e){const t=e.series.flatMap(i=>i.points),n=re(Math.min(...t.map(i=>i[0])),Math.max(...t.map(i=>i[0]))),r=re(Math.min(...t.map(i=>i[1])),Math.max(...t.map(i=>i[1]))),s=xe(n,r,e.yLabel);let o=we(s,r.values,n.values,e.xLabel,e.yLabel);return e.series.forEach((i,c)=>i.points.forEach(([a,l])=>o+=`<circle class="mark" cx="${s.x(a)}" cy="${s.y(l)}" r="4.5" fill="${ne(c)}" fill-opacity="0.85"><title>${W(`${i.name?i.name+" · ":""}(${Q(a)}, ${Q(l)})`)}</title></circle>`)),We(e.series.map(i=>i.name))+de(o)}function qr(e){const n=e.functions.map(u=>{let h=null;try{h=Wt(u.expr)}catch{}return Array.from({length:481},(p,b)=>{const x=e.xMin+(e.xMax-e.xMin)*b/480,g=h?fe(h,x):NaN;return[x,g]})});let r=e.yMin,s=e.yMax;if(r===void 0||s===void 0){const u=n.flat().map(p=>p[1]).filter(Number.isFinite).sort((p,b)=>p-b);r=u.length?u[Math.floor(u.length*.02)]:-1,s=u.length?u[Math.ceil(u.length*.98)-1]:1;const h=(s-r)*.08||1;r-=h,s+=h}const o=re(e.xMin,e.xMax),i=re(r,s),c=xe({lo:e.xMin,hi:e.xMax},i,e.yLabel);let a=we(c,i.values,o.values.filter(u=>u>=e.xMin-1e-9&&u<=e.xMax+1e-9),e.xLabel,e.yLabel);const l=i.hi-i.lo;n.forEach((u,h)=>{let p="",b=!1,x=null;for(const[g,m]of u){if(!(Number.isFinite(m)&&m>i.lo-l*3&&m<i.hi+l*3&&!(x!==null&&Math.abs(m-x)>l*1.5))){b=!1,x=Number.isFinite(m)?m:null;continue}const v=Math.min(Math.max(c.y(m),c.top-40),c.bottom+40);p+=`${b?"L":"M"} ${c.x(g).toFixed(1)} ${v.toFixed(1)} `,b=!0,x=m}a+=`<path d="${p}" fill="none" stroke="${ne(h)}" stroke-width="2.5" stroke-linejoin="round"><title>${W(e.functions[h].name??`y = ${e.functions[h].expr}`)}</title></path>`});const d=`<clipPath id="sh-clip-${Ve}"><rect x="${c.left}" y="${c.top}" width="${c.right-c.left}" height="${c.bottom-c.top}"/></clipPath>`;return a=a.replace(/<path d=/g,`<path clip-path="url(#sh-clip-${Ve})" d=`),Ve++,We(e.functions.map(u=>u.name??`y = ${u.expr}`))+de(d+a)}let Ve=0;function Hr(e,t){const[n,r,s]=t;switch(e){case"norm":return{d:o=>Xt(o,n,r),p:o=>dt(o,n,r),q:o=>Qt(o,n,r),discrete:!1};case"t":return{d:o=>an(o,n),p:o=>mt(o,n),q:o=>Ne(o,n),discrete:!1};case"chisq":return{d:o=>on(o,n),p:o=>sn(o,n),q:o=>Qe(o,n),discrete:!1,lo:0};case"f":return{d:o=>ln(o,n,r),p:o=>pt(o,n,r),q:o=>Ze(o,n,r),discrete:!1,lo:0};case"exp":return{d:o=>tn(o,n),p:o=>nn(o,n),q:o=>rn(o,n),discrete:!1,lo:0};case"gamma":return{d:o=>ft(o,n,r),p:o=>ht(o,n,r),q:o=>Se(o,n,r),discrete:!1,lo:0};case"unif":{const o=(r-n)*.15;return{d:i=>Zt(i,n,r),p:i=>Jt(i,n,r),q:i=>en(i,n,r),discrete:!1,lo:n-o,hi:r+o}}case"binom":return{d:o=>cn(o,n,r),p:o=>gt(o,n,r),q:o=>un(o,n,r),discrete:!0,lo:0,hi:n};case"pois":return{d:o=>dn(o,n),p:o=>vt(o,n),q:o=>bt(o,n),discrete:!0,lo:0};case"geom":return{d:o=>fn(o,n),p:o=>yt(o,n),q:o=>Je(o,n),discrete:!0,lo:0};case"nbinom":return{d:o=>hn(o,n,r),p:o=>xt(o,n,r),q:o=>et(o,n,r),discrete:!0,lo:0};case"hyper":return{d:o=>Ce(o,n,r,s),p:o=>wt(o,n,r,s),q:o=>tt(o,n,r,s),discrete:!0,lo:Math.max(0,s-r),hi:Math.min(s,n)}}return null}const Dr=(e,t)=>!!t?.some(n=>(n.from===void 0||e>=n.from-1e-9)&&(n.to===void 0||e<=n.to+1e-9));function Kr(e){const t=Hr(e.dist,e.params);if(!t||e.params.some(m=>!Number.isFinite(m)))throw new Error(`can't draw ${e.dist}(${e.params.join(", ")})`);const n=e.show==="cdf";let r=e.xMin??t.lo??t.q(.001),s=e.xMax??t.hi??t.q(t.discrete?.999:.995);if(e.xMin===void 0&&t.lo===void 0&&!t.discrete&&(r=t.q(.005)),e.dist==="t"&&e.xMin===void 0){const m=Math.max(4,Math.abs(t.q(.995)));r=-m,s=e.xMax??m}s>r||(s=r+1);let o="";if(t.discrete){const m=Math.ceil(r),f=Math.floor(s),v=Array.from({length:Math.min(200,f-m+1)},(O,T)=>m+T),w=v.map(O=>n?t.p(O):t.d(O)),$=re(0,Math.max(...w,n?1:0)*1.05),_=xe({lo:m-.6,hi:f+.6},$,e.yLabel),E=Math.max(1,Math.ceil(v.length/12));o+=we(_,$.values,v.filter((O,T)=>T%E===0),e.xLabel,e.yLabel);const M=Math.max(2,Math.min(40,(_.right-_.left)/v.length*.7));return v.forEach((O,T)=>{const N=Dr(O,e.shade);o+=`<rect class="mark" x="${(_.x(O)-M/2).toFixed(1)}" y="${_.y(w[T]).toFixed(1)}" width="${M.toFixed(1)}" height="${Math.max(0,_.bottom-_.y(w[T])).toFixed(1)}" fill="${N?"var(--c2)":"var(--c1)"}" fill-opacity="${N?.95:.75}"><title>${W(`${n?"F":"P"}(${O}) = ${Q(w[T])}`)}</title></rect>`}),de(o)}const i=400,c=Array.from({length:i+1},(m,f)=>r+(s-r)*f/i),a=c.map(m=>n?t.p(m):t.d(m)),l=a.filter(Number.isFinite),d=[...l].sort((m,f)=>m-f),u=n?1:Math.min(Math.max(...l),(d[Math.floor(d.length*.98)]??1)*1.6),h=re(0,u*1.05),p=xe({lo:r,hi:s},h,e.yLabel),b=re(r,s);o+=we(p,h.values,b.values.filter(m=>m>=r-1e-9&&m<=s+1e-9),e.xLabel,e.yLabel);const x=m=>Math.min(Math.max(p.y(Number.isFinite(m)?m:h.hi),p.top),p.bottom);if(!n)for(const m of e.shade??[]){const f=Math.max(r,m.from??r),v=Math.min(s,m.to??s);if(!(v>f))continue;const w=Array.from({length:121},(_,E)=>f+(v-f)*E/120);let $=`M ${p.x(f).toFixed(1)} ${p.bottom} `;for(const _ of w)$+=`L ${p.x(_).toFixed(1)} ${x(t.d(_)).toFixed(1)} `;$+=`L ${p.x(v).toFixed(1)} ${p.bottom} Z`,o+=`<path d="${$}" fill="var(--c2)" fill-opacity="0.45" stroke="none"><title>${W(`P{${m.from??"−∞"} < X < ${m.to??"∞"}} = ${Q(t.p(m.to??1/0)-t.p(m.from??-1/0))}`)}</title></path>`}let g="";return c.forEach((m,f)=>g+=`${f?"L":"M"} ${p.x(m).toFixed(1)} ${x(a[f]).toFixed(1)} `),o+=`<path d="${g}" fill="none" stroke="var(--c1)" stroke-width="2.5" stroke-linejoin="round"/>`,de(o)}const de=e=>`<svg viewBox="0 0 ${Et} ${ye}" role="img" xmlns="http://www.w3.org/2000/svg">${e}</svg>`;function jo(e,t){let n;try{n=e.kind==="pie"?Ur(e):e.kind==="scatter"?Br(e):e.kind==="function"?qr(e):e.kind==="distribution"?Kr(e):Wr(e)}catch(r){console.error("[chart]",r),n='<p class="text-sm text-destructive">Chart could not be drawn.</p>'}return`<figure class="sh-chart my-4 rounded-lg border border-border bg-card p-4" data-chart="${e.kind}">${n}${t?`<figcaption class="mt-2 text-sm text-muted-foreground">${W(t)}</figcaption>`:""}</figure>`}const zr=`// 6.2: the SeisHub harness. It is put at the top of the student's page, which runs in a sandboxed iframe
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
`,Vr="__shLoop",Yr=new Set(["return","typeof","instanceof","in","of","new","delete","void","throw","case","do","else","yield","await"]);function Xr(e){const t=[];let n=0;const r=e.length,s=()=>t[t.length-1],o=()=>{const a=s();return a?a.kind==="num"||a.kind==="str"?!1:a.kind==="id"?Yr.has(a.text):!(a.text===")"||a.text==="]"||a.text==="}"):!0},i=a=>{let l=a;for(;l<r;){const d=e[l];if(d==="\\")l+=2;else{if(d==="`")return l+1;if(d==="$"&&e[l+1]==="{"){l+=2;let u=1;for(;l<r&&u>0;){const h=e[l];h==="'"||h==='"'?l=c(l+1,h):h==="`"?l=i(l+1):(h==="{"?u++:h==="}"&&u--,l++)}}else l++}}return r},c=(a,l)=>{let d=a;for(;d<r;){const u=e[d];if(u==="\\")d+=2;else{if(u===l)return d+1;if(u===`
`)return d;d++}}return r};for(;n<r;){const a=e[n];if(a===" "||a==="	"||a===`
`||a==="\r"||a==="\f"||a==="\v"||a===" "||a==="\uFEFF"){n++;continue}if(a==="/"&&e[n+1]==="/"){const l=e.indexOf(`
`,n);n=l<0?r:l;continue}if(a==="/"&&e[n+1]==="*"){const l=e.indexOf("*/",n+2);n=l<0?r:l+2;continue}if(a==="<"&&e.startsWith("<!--",n)){const l=e.indexOf(`
`,n);n=l<0?r:l;continue}if(a==="'"||a==='"'){const l=c(n+1,a);t.push({kind:"str",text:e.slice(n,l),start:n,end:l}),n=l;continue}if(a==="`"){const l=i(n+1);t.push({kind:"str",text:"`",start:n,end:l}),n=l;continue}if(a==="/"&&o()){let l=n+1,d=!1;for(;l<r;){const u=e[l];if(u==="\\")l+=2;else{if(u===`
`)break;if(d)u==="]"&&(d=!1),l++;else if(u==="[")d=!0,l++;else if(u==="/"){l++;break}else l++}}for(;l<r&&/[a-z]/i.test(e[l]);)l++;t.push({kind:"str",text:e.slice(n,l),start:n,end:l}),n=l;continue}if(/[A-Za-z_$\u0080-￿]/.test(a)){let l=n+1;for(;l<r&&/[\w$\u0080-￿]/.test(e[l]);)l++;t.push({kind:"id",text:e.slice(n,l),start:n,end:l}),n=l;continue}if(/[0-9]/.test(a)||a==="."&&/[0-9]/.test(e[n+1]??"")){let l=n+1;for(;l<r&&/[\w.]/.test(e[l]);)l++;t.push({kind:"num",text:e.slice(n,l),start:n,end:l}),n=l;continue}t.push({kind:"punct",text:a,start:n,end:n+1}),n++}return t}function Qr(e,t=0){let n;try{n=Xr(e)}catch{return{code:e,loops:0}}const r=[];let s=t;const o=a=>{let l=0;for(let d=a;d<n.length;d++){const u=n[d].text;if(n[d].kind==="punct"){if(u==="("||u==="["||u==="{")l++;else if((u===")"||u==="]"||u==="}")&&(l--,l===0))return u===")"?d:-1}}return-1};for(let a=0;a<n.length;a++){const l=n[a];if(l.kind!=="id"||l.text!=="while"&&l.text!=="for")continue;const d=n[a-1];if(d&&d.kind==="punct"&&d.text===".")continue;const u=a+1;if(l.text==="for"&&n[u]?.kind==="id"&&n[u].text==="await"||n[u]?.text!=="(")continue;const h=o(u);if(h<0)continue;const p=`${Vr}(${s})`;if(l.text==="while"){if(h===u+1)continue;r.push({at:n[u].end,insert:`${p} && (`},{at:n[h].start,insert:")"}),s++;continue}const b=[];let x=0;for(let f=u+1;f<h;f++){const v=n[f];v.kind==="punct"&&(v.text==="("||v.text==="["||v.text==="{"?x++:v.text===")"||v.text==="]"||v.text==="}"?x--:v.text===";"&&x===0&&b.push(f))}if(b.length!==2)continue;const[g,m]=b;m===g+1?r.push({at:n[g].end,insert:` ${p}`}):r.push({at:n[g].end,insert:` ${p} && (`},{at:n[m].start,insert:")"}),s++}if(!r.length)return{code:e,loops:0};r.sort((a,l)=>a.at-l.at);let i="",c=0;for(const a of r)i+=e.slice(c,a.at)+a.insert,c=a.at;return i+=e.slice(c),{code:i,loops:s-t}}const Zr=/(<script\b)([^>]*)(>)([\s\S]*?)(<\/script\s*>)/gi;function Jr(e){let t=0;return e.replace(Zr,(n,r,s,o,i,c)=>{if(/\bsrc\s*=/i.test(s))return n;const a=/\btype\s*=\s*["']?([^"'\s>]+)/i.exec(s)?.[1]?.toLowerCase();if(a&&!/^(text\/javascript|application\/javascript|module|text\/ecmascript)$/.test(a))return n;const l=Qr(i,t);return t+=l.loops,`${r}${s}${o}${l.code}${c}`})}const Mn="allow-scripts allow-forms",eo=6e4;let to=0;const En=()=>`${Date.now().toString(36)}-${(to++).toString(36)}-${Math.random().toString(36).slice(2)}`;function $n(e,t){const n=`<script>window.__SH_CONFIG=${JSON.stringify(t).replace(/</g,"\\u003c")};<\/script><script>${zr.replace(/<\/script/gi,"<\\/script")}<\/script>`,r=Jr(e);for(const s of[/<head\b[^>]*>/i,/<html\b[^>]*>/i,/<!doctype[^>]*>/i]){const o=s.exec(r);if(o)return r.slice(0,o.index+o[0].length)+n+r.slice(o.index+o[0].length)}return n+r}let ge={loop:"Infinite loop stopped",alert:"alert",confirm:"confirm"};function no(e){ge=e}const ro=()=>{let e=document.getElementById("seishub-web-tests");return e||(e=document.createElement("div"),e.id="seishub-web-tests",e.setAttribute("aria-hidden","true"),e.style.cssText="position:fixed;left:-12000px;top:0;width:1024px;height:768px;overflow:hidden;opacity:0;pointer-events:none",document.body.appendChild(e)),e};function oo(e,t,n,r=[]){return new Promise(s=>{const o=En(),i=document.createElement("iframe");i.setAttribute("sandbox",Mn),i.style.cssText="width:1024px;height:768px;border:0";let c=!1;const a=u=>{c||(c=!0,clearTimeout(l),window.removeEventListener("message",d),i.remove(),s(u))},l=setTimeout(()=>a({passed:!1,code:"timeout"}),eo),d=u=>{if(u.source!==i.contentWindow)return;const h=u.data;!h||h.nonce!==o||(h.type==="ready"?i.contentWindow?.postMessage({type:"run",nonce:o,steps:t.steps,entries:t.entries},"*"):h.type==="result"&&a({passed:!!h.passed,step:h.step,code:h.code,params:h.params,errors:h.errors?.length?h.errors:void 0}))};window.addEventListener("message",d),i.srcdoc=$n(e,{mode:"test",nonce:o,seed:n,loopMessage:ge.loop,fetch:r}),ro().appendChild(i)})}async function Wo(e,t,n,r=[]){const s=[];for(let o=0;o<t.length;o++)n?.(o,t.length),s.push(await oo(e,t[o],1e3+o,r));return n?.(t.length,t.length),s}function so(e,t,n=[]){const r=En(),s=document.createElement("iframe");s.setAttribute("sandbox",Mn),s.setAttribute("data-web-preview",""),s.title="Preview";const o=i=>{if(!s.isConnected)return void window.removeEventListener("message",o);if(i.source!==s.contentWindow)return;const c=i.data;c?.nonce===r&&c.type==="preview-error"&&c.message&&t(c.message)};return window.addEventListener("message",o),s.srcdoc=$n(e,{mode:"preview",nonce:r,loopMessage:ge.loop,alertLabel:ge.alert,confirmLabel:ge.confirm,fetch:n}),s}const io=()=>no({loop:y("WEB_LOOP"),alert:y("WEB_ALERT"),confirm:y("WEB_CONFIRM")});function Uo(e,t,n=[]){io();const r=A("ul",{class:"space-y-1 empty:hidden","data-web-errors":""}),s=so(e,c=>{r.children.length>=5||r.append(A("li",{class:"text-xs font-mono text-destructive break-words"},c))},n);s.className="block w-full bg-white",s.style.height="420px";const o=A("div",{class:"rounded-lg border border-border overflow-hidden",style:"resize: vertical; height: 422px; min-height: 160px",[t]:""},s);return new ResizeObserver(()=>s.style.height=`${o.clientHeight-2}px`).observe(o),A("div",{class:"space-y-2"},o,r)}const ke=e=>{if(typeof e=="string")return e;if(Array.isArray(e))return e[0];const t=e.text!==void 0?Array.isArray(e.text)?e.text[0]:e.text:e.selector??`#${(e.index??0)+1}`;return e.entry===void 0?t:`${t} (${_n(e.entry)})`},_n=e=>{if(e==="last"||e===-1)return y("WEB_ENTRY_LAST");const t=typeof e=="number"?e<0?e:e+1:Number(e);return t<0?y("WEB_ENTRY_FROM_END",{n:-t}):y("WEB_ENTRY",{n:t})},Gt=e=>e.split("/").map(t=>y(`WEB_COLOR_${t.toUpperCase()}`)).join(" / ");function ao(e){return"fill"in e?y("WEB_STEP_FILL",{target:ke(e.fill),value:e.value}):"select"in e?y("WEB_STEP_SELECT",{target:ke(e.select),value:Array.isArray(e.value)?e.value[0]:e.value}):"check"in e?y("WEB_STEP_CHECK",{target:ke(e.check)}):"click"in e?y("WEB_STEP_CLICK",{target:ke(e.click)}):"wait"in e?y("WEB_STEP_WAIT",{ms:e.wait}):"random"in e?y("WEB_STEP_RANDOM"):y("WEB_STEP_EXPECT")}function Bo(e,t){const n={...e.params??{}};n.entry!==void 0&&(n.entry=_n(n.entry)),typeof n.expected=="string"&&e.code==="entry_color"&&(n.expected=Gt(n.expected)),typeof n.got=="string"&&e.code==="entry_color"&&(n.got=Gt(n.got)),typeof n.type=="string"&&(n.type=y(`WEB_CHART_${n.type.toUpperCase()}`)),typeof n.got=="string"&&n.got.length>80&&(n.got=`${n.got.slice(0,80)}…`);const r=`WEB_FAIL_${(e.code??"bad_step").toUpperCase()}`,s=y(r,n),o=s===r?y("WEB_FAIL_BAD_STEP"):s;if(e.step===void 0||!t[e.step])return o.charAt(0).toUpperCase()+o.slice(1);const i=t[e.step];return`${"expect"in i?y("WEB_STEP_N",{n:e.step+1}):y("WEB_STEP_N_DOING",{n:e.step+1,step:ao(i)})}: ${o}`}const lo=e=>Math.round(e*100)/100,co=(e,t)=>y(`ALGO_ASK_${e.engine.toUpperCase()}_${t.toUpperCase()}`);class qo extends wn{questionType=j.ALGORITHM;negativePoints=0;task;#e;constructor(t,n=!1,r={},s={}){super(t,n,r,s),this.task=t.task}get solved(){if(this.#e===void 0)try{this.#e=qt(this.task)}catch(t){console.error("[algorithm] the task can't be worked out",t),this.#e=null}return this.#e}get right(){return this.solved?Dt(this.solved):{}}answerOf(t){const n=t.answer;return(!n||Array.isArray(n)||typeof n!="object")&&(t.answer={}),t.answer}isGiven(t){return this.task.asks.some(n=>Xe(n,t))}share(t,n){return this.solved&&Xe(t,n)?Ht(this.solved,t,n):0}earned(t){const n=this.task.asks;return lo(this.points*n.reduce((r,s)=>r+this.share(s,t),0)/n.length)}lines(t,n){const r=this.solved;return r?this.task.asks.map(s=>{const o=Jn(r,s,t)||y("QUIZ_NOT_ANSWERED"),i=n?this.share(s,t)===1?"✓ ":"✗ ":"";return W(`${i}${co(this.task,s)}: ${o}`)}).join("<br>"):W(y("ALGO_BROKEN"))}displayAnswers(t){return!t||typeof t!="object"||Array.isArray(t)||!this.isGiven(t)?W(y("QUIZ_NOT_ANSWERED")):this.lines(t,!0)}displayCorrect(){return this.lines(this.right,!1)}returnCorrectState(){return""}checkAnswer(t,n=()=>{},r=()=>{}){const s=this.answerOf(t),o=this.earned(s);return this._score=o,t.correct=this.points>0&&o>=this.points,t.correct?this._scoreMakeup[0]+=this.points:o>0?(this._scoreMakeup[1]+=o,this._scoreMakeup[2]+=this.points-o):this._scoreMakeup[this.isGiven(s)?2:3]+=this.points,n(o),r(0),o}}const uo="http://www.w3.org/2000/svg";function U(e,t,...n){const r=document.createElementNS(uo,e);for(const[s,o]of Object.entries(t))o!==void 0&&r.setAttribute(s,String(o));for(const s of n)s!==null&&r.append(s);return r}const J=(e,t,n,r={})=>U("text",{x:e,y:t,"text-anchor":"middle","dominant-baseline":"central",fill:"var(--foreground)","font-size":14,...r},n);function On(e,t,n,r){const s=document.createElement("div");s.className="overflow-x-auto rounded-lg border border-border bg-card";const o=U("svg",{viewBox:`0 0 ${e} ${t}`,role:"group","aria-label":n,style:`display:block;margin:auto;width:100%;min-width:${Math.min(e,480)*.75}px;max-width:${e}px;height:auto`},...r);return s.append(o),s}function An(e,t,n){n&&(e.setAttribute("tabindex","0"),e.setAttribute("role","button"),e.setAttribute("aria-label",t),e.setAttribute("style","cursor:pointer"),e.setAttribute("class","focus-visible:outline-none focus-visible:[filter:drop-shadow(0_0_4px_var(--primary))]"),e.addEventListener("click",n),e.addEventListener("keydown",r=>{const s=r.key;s!=="Enter"&&s!==" "||(r.preventDefault(),n())}))}const z=19,ve=e=>Math.max(z,Math.max(e.id.length*8.5,(e.note?.length??0)*6)/2+9),kn=(e,t,n)=>{const r=n.x-t.x,s=n.y-t.y,o=Math.max(0,Math.min(1,((e.x-t.x)*r+(e.y-t.y)*s)/(r*r+s*s||1)));return Math.hypot(e.x-t.x-o*r,e.y-t.y-o*s)},Te=(e,t,n)=>Math.sign((t.x-e.x)*(n.y-e.y)-(t.y-e.y)*(n.x-e.x)),fo=(e,t,n,r)=>Te(e,t,n)*Te(e,t,r)<0&&Te(n,r,e)*Te(n,r,t)<0,Le=new Map;function ho(e){const{nodes:t,edges:n,start:r,goals:s=[]}=e;if(t.every(a=>a.x!==void 0&&a.y!==void 0))return{width:640,height:380,at:new Map(t.map(u=>[u.id,{x:46+u.x/100*548,y:46+u.y/100*288}]))};const o=JSON.stringify([r,s,t.map(a=>[a.id,a.note?.length]),n.map(a=>[a.from,a.to,a.arrow])]),i=Le.get(o);if(i)return i;let c;if(r===void 0){const a=Math.max(80,t.length*17),l=2*a+110;c={width:l,height:l-30,at:new Map(t.map((d,u)=>{const h=-Math.PI/2+2*Math.PI*u/t.length;return[d.id,{x:l/2+a*Math.cos(h),y:(l-30)/2+a*Math.sin(h)}]}))}}else{const a=new Map([[r,0]]),l=[r];for(;l.length;){const M=l.shift();for(const O of n)for(const[T,N]of[[O.from,O.to],[O.to,O.from]])T!==M||a.has(N)||(a.set(N,a.get(M)+1),l.push(N))}const d=Math.max(...a.values());for(const M of t)a.has(M.id)||a.set(M.id,d+1);if(n.every(M=>M.arrow)){const M=new Map(t.map(T=>[T.id,0]));let O=!0;for(let T=0;O&&T<=t.length;T++){O=!1;for(const N of n)M.get(N.to)<M.get(N.from)+1&&(M.set(N.to,M.get(N.from)+1),O=!0)}if(!O)for(const[T,N]of M)a.set(T,N)}const u=Math.max(...a.values());if(!([...a.values()].filter(M=>M===u).length===s.filter(M=>a.get(M)===u).length))for(const M of s)a.get(M)===u&&a.set(M,u+1);const p=Array.from({length:Math.max(...a.values())+1},()=>[]);for(const M of t)p[a.get(M.id)].push(M.id);const b=Math.max(...p.map(M=>M.length)),x=Math.max(125,2*Math.max(...t.map(ve))+60),g=Math.max(360,(p.length-1)*x+130),m=Math.max(230,b*88+50),f=mn(740),v=new Map(t.map(M=>[M.id,ve(M)]));let w=1/0,$=new Map;for(let M=0;M<600&&w>0;M++){const O=new Map;p.forEach((N,ee)=>{const P=[...N];if(M)for(let G=P.length-1;G>0;G--){const te=Math.floor(f()*(G+1));[P[G],P[te]]=[P[te],P[G]]}const B=m/(P.length+1);P.forEach((G,te)=>O.set(G,{x:(g-(p.length-1)*x)/2+ee*x+(M?(f()-.5)*34:te%2?14:0),y:Math.max(40,Math.min(m-40,B*(te+1)+(M?(f()-.5)*Math.min(50,B*.5):0)))}))});let T=0;n.forEach((N,ee)=>{const P=O.get(N.from),B=O.get(N.to);Math.hypot(P.x-B.x,P.y-B.y)<v.get(N.from)+v.get(N.to)+48&&(T+=15);for(const G of t)G.id!==N.from&&G.id!==N.to&&kn(O.get(G.id),P,B)<v.get(G.id)+5&&(T+=60);for(const G of n.slice(ee+1))fo(P,B,O.get(G.from),O.get(G.to))&&(T+=10)}),t.forEach((N,ee)=>t.slice(ee+1).forEach(P=>{const B=O.get(N.id),G=O.get(P.id);Math.abs(B.x-G.x)<v.get(N.id)+v.get(P.id)+8&&Math.abs(B.y-G.y)<2*z+14&&(T+=80)})),T<w&&(w=T,$=O)}const _=[...$.values()].map(M=>M.y),E=Math.min(..._)-46;for(const M of $.values())M.y-=E;c={width:g,height:Math.max(..._)-E+40,at:$}}return Le.size>200&&Le.clear(),Le.set(o,c),c}let mo=0;function po(e){const{at:t,width:n,height:r}=ho(e),s=`algo-arrow-${++mo}`,o=[],i=[],c=[],a=e.edges.map(u=>{const h=t.get(u.from),p=t.get(u.to),b=Math.hypot(p.x-h.x,p.y-h.y)||1,x=(p.x-h.x)/b,g=(p.y-h.y)/b,m=v=>{const w=ve(e.nodes.find($=>$.id===v));return Math.min(Math.abs(x)>1e-6?w/Math.abs(x):1/0,Math.abs(g)>1e-6?z/Math.abs(g):1/0)+2},f=u.arrow&&e.edges.some(v=>v!==u&&v.arrow&&v.from===u.to&&v.to===u.from)?6:0;return[{x:h.x+x*m(u.from)-g*f,y:h.y+g*m(u.from)+x*f},{x:p.x-x*(m(u.to)+(u.arrow?3:0))-g*f,y:p.y-g*(m(u.to)+(u.arrow?3:0))+x*f}]});e.edges.forEach((u,h)=>{const[p,b]=a[h],x=e.way?.has(`${u.from}
${u.to}`)||!u.arrow&&e.way?.has(`${u.to}
${u.from}`);if(o.push(U("line",{x1:p.x,y1:p.y,x2:b.x,y2:b.y,stroke:x?"var(--primary)":"var(--muted-foreground)","stroke-width":x?3.5:1.5,"marker-end":u.arrow?`url(#${s})`:void 0,"data-edge":`${u.from}-${u.to}`})),u.label===void 0)return;const g=u.label.length*7.5+8;let m={x:0,y:0,cost:1/0};for(const f of[.5,.4,.6,.32,.68,.25,.75]){const v={x:p.x+(b.x-p.x)*f,y:p.y+(b.y-p.y)*f};let w=0;for(const $ of c)Math.abs($.x-v.x)<($.w+g)/2+2&&Math.abs($.y-v.y)<18&&(w+=100);for(const $ of e.nodes)Math.abs(t.get($.id).x-v.x)<ve($)+g/2&&Math.abs(t.get($.id).y-v.y)<z+9&&(w+=100);a.forEach(([$,_],E)=>{E!==h&&kn(v,$,_)<11&&(w+=10)}),w<m.cost&&(m={...v,cost:w})}c.push({...m,w:g}),i.push(U("rect",{x:m.x-g/2,y:m.y-9,width:g,height:18,rx:4,fill:"var(--card)"}),J(m.x,m.y,u.label,{"font-size":13,"font-weight":600,"data-cost":`${u.from}-${u.to}`}))});const l=e.nodes.map(u=>{const{x:h,y:p}=t.get(u.id),b=e.marks?.get(u.id)??[],x=ve(u),g=b.includes("wrong")?"var(--destructive)":b.includes("right")?"var(--success)":b.includes("chosen")?"var(--primary)":null,m=e.badges?.get(u.id),f=m?Math.max(18,m.length*6.5+8):0,v=U("g",{"data-node":u.id,"data-marks":b.join(" ")||void 0},b.includes("goal")?U("rect",{x:h-x-4,y:p-z-4,width:2*x+8,height:2*z+8,rx:z+4,fill:"none",stroke:"var(--foreground)","stroke-width":1.5}):null,U("rect",{x:h-x,y:p-z,width:2*x,height:2*z,rx:z,fill:g?`color-mix(in srgb, ${g} 18%, var(--card))`:"var(--card)",stroke:g??"var(--foreground)","stroke-width":g?2.5:1.5}),J(h,u.note?p-5:p,u.id,{"font-weight":700}),u.note?J(h,p+9,u.note,{"font-size":10.5,fill:"var(--muted-foreground)"}):null,b.includes("start")?U("path",{d:`M${h-x-26},${p} h16 m-5,-5 l5,5 l-5,5`,fill:"none",stroke:"var(--foreground)","stroke-width":2}):null,m?U("rect",{x:h+x*.7-f/2+4,y:p-z-11,width:f,height:17,rx:8.5,fill:"var(--primary)"}):null,m?J(h+x*.7+4,p-z-2.5,m,{"font-size":11,"font-weight":700,fill:"var(--primary-foreground)"}):null);return An(v,u.id,e.onNode&&(()=>e.onNode(u.id))),v}),d=U("defs",{},U("marker",{id:s,viewBox:"0 0 10 10",refX:9,refY:5,markerWidth:9,markerHeight:9,markerUnits:"userSpaceOnUse",orient:"auto-start-reverse"},U("path",{d:"M0,0 L10,5 L0,10 z",fill:"var(--muted-foreground)"})));return On(n,r,e.label,[d,...o,...i,...l])}function go(e){const{result:t}=e,n=46,r=e.notes?96:84,s=40,o=new Map;let i=0;const c=f=>{const v=t.byId.get(f),w=v.children.map(c),$=w.length?(w[0]+w[w.length-1])/2:i++*n;return o.set(f,{x:$,y:s+v.depth*r}),$};c("");const a=Math.max(...t.nodes.map(f=>f.depth)),l=(i-1)*n,d=Math.max(380,l+150),u=s+a*r+34,h=(d-l)/2+24;for(const f of o.values())f.x+=h;const p=new Set,b=f=>{p.add(f),t.byId.get(f).children.forEach(b)};for(const f of e.cut??[])t.byId.has(f)&&b(f);const x=[],g=[];for(const f of t.nodes){const{x:v,y:w}=o.get(f.id);for(const P of f.children){const B=o.get(P),G=p.has(P);if(x.push(U("line",{x1:v,y1:w+17,x2:B.x,y2:B.y-(t.byId.get(P).player?21:15),stroke:G?"var(--destructive)":"var(--muted-foreground)","stroke-width":1.5,"stroke-dasharray":G?"4 4":void 0})),e.cut?.has(P)){const te=(v+B.x)/2,$t=(w+B.y)/2;x.push(U("path",{d:`M${te-7},${$t-3} l14,-4 M${te-7},${$t+4} l14,-4`,stroke:"var(--destructive)","stroke-width":2.5,"data-cut":P}))}}const $=e.marks?.get(f.id),_=$==="wrong"?"var(--destructive)":$==="right"?"var(--success)":$==="chosen"?"var(--primary)":null,E=_?`color-mix(in srgb, ${_} 20%, var(--card))`:"var(--card)",M=_??"var(--foreground)",O=e.values?.[f.id],T=f.id.includes(".")?f.id.slice(0,f.id.lastIndexOf(".")):"",N=f.player?f.label:`${f.value} (${t.byId.get(T).label})`,ee=U("g",{"data-node":f.id===""?"root":f.id,"data-cut-node":p.has(f.id)?"":void 0,"data-mark":$,opacity:p.has(f.id)?.55:void 0},f.player?U("path",{d:f.player==="max"?`M${v},${w-23} L${v+25},${w+17} H${v-25} Z`:`M${v},${w+21} L${v+25},${w-19} H${v-25} Z`,fill:E,stroke:M,"stroke-width":_?2.5:1.5,"stroke-linejoin":"round"}):U("rect",{x:v-17,y:w-14,width:34,height:28,rx:5,fill:E,stroke:M,"stroke-width":_?2.5:1.5}),f.player?J(v,f.player==="max"?w+6:w-8,O?.trim()?O:f.label,{"font-weight":700,"font-size":(O?.trim().length??1)>3?11:14}):J(v,w,String(f.value),{"font-weight":600}),f.player&&O?.trim()?J(v-27,w-10,f.label,{"font-size":11,"font-weight":600,fill:"var(--muted-foreground)"}):null,e.notes?.has(f.id)?J(v,w+(f.player==="max"?28:31),e.notes.get(f.id),{"font-size":10.5,fill:"var(--muted-foreground)",stroke:"var(--card)","stroke-width":4,"paint-order":"stroke"}):null);An(ee,N,e.onNode&&(e.canClick?.(f.id)??!0)?()=>e.onNode(f.id):void 0),g.push(ee)}const m=Array.from({length:a+1},(f,v)=>{const w=t.nodes.find($=>$.depth===v&&$.player)?.player;return w?J(26,s+v*r,w.toUpperCase(),{"font-size":12,"font-weight":700,fill:"var(--muted-foreground)"}):null});return On(d,u,e.label,[...m,...x,...g])}const R=e=>e===1/0?"∞":e===-1/0?"−∞":String(Math.round(e*1e3)/1e3).replace("-","−"),Tn=e=>e.length?`{${e.join(", ")}}`:"{ }",vo=e=>e.engine==="search"?y(`ALGO_NAME_${e.algorithm.toUpperCase()}`,{limit:e.limit??0}):e.engine==="game"?y("ALGO_NAME_GAME"):y(`ALGO_NAME_CSP_${(e.method??"none").toUpperCase()}`);function bo(e){if(e.engine==="search"){const t=[y(e.ties==="listed"?"ALGO_RULE_TIES_LISTED":"ALGO_RULE_TIES_ALPHABETICAL")];return["dfs","dls","ids"].includes(e.algorithm)&&t.push(y(e.dfs==="last"?"ALGO_RULE_DFS_LAST":"ALGO_RULE_DFS_FIRST")),t.push(y(e.algorithm==="bfs"&&e.goalTest==="generated"?"ALGO_RULE_GOAL_GENERATED":"ALGO_RULE_GOAL_EXPANDED")),t.push(y(e.algorithm==="dls"||e.algorithm==="ids"?"ALGO_RULE_OWN_PATH":e.search==="tree"?"ALGO_RULE_TREE":"ALGO_RULE_ONCE")),e.algorithm==="ids"&&t.push(y("ALGO_RULE_IDS")),e.algorithm==="dls"&&t.push(y("ALGO_RULE_DLS")),t}return e.engine==="game"?[y("ALGO_RULE_GAME_TURNS",{player:(e.root??"max").toUpperCase()}),...e.asks.includes("pruned")?[y(e.strict?"ALGO_RULE_CUT_STRICT":"ALGO_RULE_CUT")]:[]]:[...e.method==="forward"?[y("ALGO_RULE_FORWARD")]:e.method==="unary"?[y("ALGO_RULE_UNARY")]:e.method==="ac3"?[y("ALGO_RULE_AC3")]:[],...e.asks.includes("next")||e.asks.includes("order")?[y(e.mrvTies==="alphabetical"?"ALGO_RULE_MRV_ALPHABETICAL":"ALGO_RULE_MRV")]:[],...e.asks.includes("order")?[y("ALGO_RULE_LCV")]:[]]}const Ho=e=>{const t=new Map([[e.start,["start"]]]);for(const n of e.goals)t.set(n,[...t.get(n)??[],"goal"]);return t},Do=e=>e.nodes.map(t=>({id:t.id,x:t.x,y:t.y,note:Xn(e)&&t.h!==void 0?`h = ${R(t.h)}`:void 0})),Ko=e=>e.edges.map(t=>({from:t.from,to:t.to,arrow:t.oneWay,label:Yn(e)&&t.cost!==void 0?R(t.cost):void 0})),zo=e=>new Set(e.slice(1).map((t,n)=>`${e[n]}
${t}`));function Vo(e,t,n){const r=new Set,s=e.result.constraints.flatMap(o=>{if(o.variables.length!==2)return[];const i=[...o.variables].sort().join(`
`);return r.has(i)?[]:(r.add(i),[{from:o.variables[0],to:o.variables[1]}])});return s.length?po({label:y("ALGO_PICTURE_CSP"),edges:s,marks:t,onNode:n,nodes:e.csp.variables.map(o=>({id:o.id,x:o.x,y:o.y,note:e.csp.assigned?.[o.id]!==void 0?`= ${e.csp.assigned[o.id]}`:void 0}))}):null}const yo="border-t border-border px-3 py-1.5 align-top";function ce(e,t,n){return A("div",{class:"overflow-x-auto rounded-lg border border-border"},A("table",{class:"w-full text-sm text-foreground",[n]:""},A("thead",{class:"bg-muted text-left"},A("tr",null,e.map(r=>A("th",{class:"px-3 py-1.5 font-semibold whitespace-nowrap"},r)))),A("tbody",null,t.map(r=>A("tr",null,r.map(s=>A("td",{class:`${yo} tabular-nums`},s)))))))}function xo(e,t){const{result:n}=t,r=e.algorithm,s=new Map(e.nodes.map(a=>[a.id,a.h??0])),o=a=>r==="ucs"?`${a.id} (${R(a.g)})`:r==="greedy"?`${a.id} (${R(a.f)})`:r==="astar"?`${a.id} (${R(a.f)})`:a.id,i=a=>r==="astar"?`${a.id}: ${R(a.g)} + ${R(s.get(a.id))} = ${R(a.f)}`:r==="ucs"?`${a.id}: ${R(a.g)}`:r==="greedy"?`${a.id}: ${R(a.f)}`:a.id,c=r==="dls"||r==="ids"||e.search==="tree";return[ce(["#",...r==="ids"?[y("ALGO_COL_LIMIT")]:[],r==="astar"?y("ALGO_COL_TAKEN_ASTAR"):r==="ucs"?y("ALGO_COL_TAKEN_UCS"):r==="greedy"?y("ALGO_COL_TAKEN_GREEDY"):y("ALGO_COL_TAKEN"),y("ALGO_COL_FRONTIER"),c?y("ALGO_COL_PATH"):y("ALGO_COL_EXPLORED")],n.steps.map((a,l)=>[l+1,...r==="ids"?[a.round??""]:[],A("strong",null,i(a.node)),a.frontier.map(o).join(", ")||"∅",a.explored.join(c?" → ":", ")||"∅"]),"data-algo-steps"),A("p",{class:"text-sm text-foreground"},n.path?y("ALGO_FOUND",{path:n.path.join(" → "),cost:R(n.cost)}):y("ALGO_NOT_FOUND")),n.path&&n.cost>t.trueCosts.get(e.start)+1e-9?A("p",{class:"text-sm text-muted-foreground","data-algo-not-cheapest":""},y("ALGO_NOT_CHEAPEST",{cost:R(t.trueCosts.get(e.start))})):null,e.asks.includes("overestimates")?[A("p",{class:"text-sm text-foreground"},y(t.overestimates.length?"ALGO_ADMISSIBLE_NO":"ALGO_ADMISSIBLE_YES",{nodes:t.overestimates.join(", ")})),ce([y("ALGO_COL_NODE"),"h",y("ALGO_COL_TRUE_COST")],e.nodes.map(a=>[a.id,`${R(a.h??0)}${t.overestimates.includes(a.id)?" ✗":""}`,R(t.trueCosts.get(a.id))]),"data-algo-heuristic")]:null]}function wo(e,t){const{result:n}=e,r=t.engine==="game"&&t.asks.includes("pruned"),s=Object.fromEntries(n.nodes.filter(i=>i.player).map(i=>[i.id,R(i.value)]));return[go({result:n,label:y("ALGO_PICTURE_GAME"),values:s,marks:new Map(n.moves.map(i=>[i,"right"])),cut:r?new Set(n.pruned):void 0}),A("p",{class:"text-sm text-foreground"},y("ALGO_GAME_BEST",{value:R(n.value),move:n.moves.map(i=>he(n,i)).join(", ")})),r?[A("p",{class:"text-sm text-foreground"},n.pruned.length?y("ALGO_GAME_PRUNED",{nodes:n.pruned.map(i=>he(n,i)).join(", ")}):y("ALGO_GAME_NONE_PRUNED")),ce([y("ALGO_COL_NODE"),y("ALGO_COL_GOT"),y("ALGO_COL_RETURNS"),y("ALGO_COL_CUT")],n.visits.map(i=>{const c=n.byId.get(i.id);return[`${c.label} (${c.player.toUpperCase()})`,`α = ${R(i.alpha)}, β = ${R(i.beta)}`,R(i.value),i.cutAfter===void 0?"":y("ALGO_CUT_AFTER",{node:he(n,i.cutAfter),why:c.player==="max"?`α = ${R(Math.max(i.alpha,i.value))} ${t.strict?">":"≥"} β = ${R(i.beta)}`:`α = ${R(i.alpha)} ${t.strict?">":"≥"} β = ${R(Math.min(i.beta,i.value))}`})]}),"data-algo-visits")]:null]}function Mo(e,t){const{result:n,csp:r,next:s}=e,o=i=>t.asks.includes(i);return[r.method==="none"?null:n.events.length?ce(["#",y("ALGO_COL_VARIABLE"),y("ALGO_COL_REMOVED"),y("ALGO_COL_BECAUSE"),y("ALGO_COL_LEFT")],n.events.map((i,c)=>[c+1,A("strong",null,i.variable),i.removed.join(", "),i.constraint,Tn(i.left)]),"data-algo-events"):A("p",{class:"text-sm text-foreground"},y("ALGO_NOTHING_REMOVED")),Object.values(n.domains).some(i=>!i.length)?A("p",{class:"text-sm font-medium text-destructive"},y("ALGO_EMPTY_DOMAIN")):null,s&&(o("next")||o("order"))?[ce([y("ALGO_COL_VARIABLE"),y("ALGO_COL_VALUES_LEFT"),y("ALGO_COL_DEGREE")],s.table.map(i=>[`${i.id}${s.accepted.includes(i.id)?" ✓":""}`,i.values,i.degree]),"data-algo-mrv"),A("p",{class:"text-sm text-foreground"},y(s.accepted.length>1?"ALGO_NEXT_TIE":"ALGO_NEXT",{variable:s.accepted.join(", ")}))]:null,o("order")?ce([y("ALGO_VALUE_OF",{variable:s.id}),y("ALGO_COL_RULED_OUT")],e.order.map(i=>[i.value,i.ruledOut]),"data-algo-lcv"):null,e.solution?A("p",{class:"text-sm text-foreground"},y(e.count===1?"ALGO_SOLUTION_ONE":"ALGO_SOLUTION_MANY",{solution:Object.entries(e.solution).map(([i,c])=>`${i} = ${c}`).join(", "),n:e.count??0})):null]}function Yo(e,t,n){const r=t.engine==="search"?xo(e,t):t.engine==="game"?wo(t,e):Mo(t,e);return A("details",{class:"rounded-lg border border-border p-3","data-algo-solution":"",open:n},A("summary",{class:"cursor-pointer text-sm font-semibold text-foreground"},y("ALGO_SOLUTION")),A("div",{class:"mt-3 space-y-3"},r))}const Xo=e=>A("div",{class:"rounded-lg border border-l-4 border-primary bg-muted/40 p-3 text-sm text-foreground",role:"note","data-algo-rules":""},A("p",{class:"font-semibold"},vo(e)),A("ul",{class:"mt-1 list-disc space-y-0.5 pl-5 text-muted-foreground"},bo(e).map(t=>A("li",null,t))));function Qo(e){return A("div",{class:"grid gap-3 text-sm text-foreground sm:grid-cols-2","data-algo-given":""},A("div",null,A("p",{class:Ot.label},y("ALGO_DOMAINS")),A("ul",{class:"space-y-0.5"},e.csp.variables.map(t=>A("li",null,A("strong",null,t.id),` ∈ ${Tn(t.domain)}`,e.csp.assigned?.[t.id]!==void 0?` · ${y("ALGO_GIVEN",{value:e.csp.assigned[t.id]})}`:null)))),A("div",null,A("p",{class:Ot.label},y("ALGO_CONSTRAINTS")),A("ul",{class:"space-y-0.5"},e.csp.constraints.map(t=>A("li",null,t.replace(/!=/g,"≠").replace(/<=/g,"≤").replace(/>=/g,"≥"))))))}export{Yo as A,So as B,jn as C,Co as D,Rr as E,$r as F,No as G,wr as H,jo as I,Fr as J,dt as K,Ne as L,Qt as M,Qe as N,Ze as O,Pr as P,wn as Q,zo as R,Lo as S,he as T,Ro as U,D as V,Fo as W,qo as X,Go as Y,_r as a,Dt as b,Jn as c,Po as d,pe as e,To as f,mn as g,Mt as h,bn as i,io as j,Wo as k,yn as l,Bo as m,Xo as n,Qo as o,Uo as p,po as q,Vn as r,qt as s,Io as t,Ho as u,Ko as v,Do as w,go as x,Vo as y,co as z};
