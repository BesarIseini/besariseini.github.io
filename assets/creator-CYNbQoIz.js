import{l as Qe,c as J,t,f as Ye,L as Xe,A as P,b as V,i as Ze,e as Je,s as et,a as tt,g as he}from"./accountUi-DezPO5D5.js";import{t as st}from"./analytics-92vduChu.js";import{c as fe}from"./courseNameById-DawsCXv3.js";import{A as ne,G as nt,H as at,J as ot,K as rt,M as ee,N as ae,O as it,P as lt,S as ct,C as dt,T as ut,U as Y,I as ge,V as pt,i as C,W as mt,X as ht,Y as ft,Z as gt,$ as bt,j as wt,a0 as yt,R as be,a as Et,a1 as Rt,a2 as xt}from"./problemEditor-Bbedlneo.js";import{h as e,m as $,c,f as B,n as vt,a as F,s as Q,e as Tt,d as _t,u as At}from"./Courses-BpvyCbuQ.js";import{c as Ot}from"./universities-DPIaCcD8.js";import{d as kt}from"./worked-YIjl17Bu.js";import{s as we}from"./status-DRLcbcCL.js";import"./rView-KcWE7cdq.js";import"./markdown-D-VPar6v.js";import"./htmlGuard-DBjZFlZO.js";import"./preload-helper-BXl3LOEh.js";import"./QuestionType-GMYEEhKN.js";import"./fingerprint-nkW4V9ot.js";const Ct=1200,It="seishub-preview-quiz",te=s=>Xe.find(n=>n.code===s)?.nativeLabel??s.toUpperCase();async function St(s,n){const r=await Qe(),a=n.quiz;let i=n;const g=J()?.isAdmin===!0,A=n.mine;a.languages=(a.languages??[a.defaultLanguage??"en"]).filter(o=>ne.includes(o)),a.languages.length||(a.languages=["en"]),a.languages.includes(a.defaultLanguage)||(a.defaultLanguage=a.languages[0]),a.questions??=[];let E=a.defaultLanguage;kt(s.root,()=>a.math===!0),nt();let y="settings",I="",w=null,h="saved",f,R=null,b=!1;const d=()=>!n.canEdit||i.status==="pending"&&!n.canFix,x=n.source==="repo",p=at({meta:()=>i,mine:A||x,canEdit:n.canEdit,notify:s.notify}),M=e("span",{class:"text-xs text-muted-foreground","data-save-state":"saved"}),v=()=>{M.dataset.saveState=h,M.textContent=t(`CREATOR_SAVE_${h.toUpperCase()}`),M.className=`text-xs ${h==="error"?"text-destructive font-medium":"text-muted-foreground"}`};async function S(){if(window.clearTimeout(f),R&&await R,h!=="dirty"&&h!=="error")return;h="saving",v();const o=JSON.stringify(a);R=C.save(i.id,JSON.parse(o)).then(l=>{const u=l.status!==i.status;i=l,h=JSON.stringify(a)===o?"saved":"dirty",h==="dirty"&&q(),u&&L()}).catch(l=>{h="error",l instanceof P&&l.code==="too_large"?s.notify(t("CREATOR_TOO_LARGE"),"error"):l instanceof P&&l.code==="pending"&&s.notify(t("CREATOR_LOCKED"),"error")}).finally(()=>{R=null,v()}),await R}function q(){window.clearTimeout(f),f=window.setTimeout(()=>{S()},Ct)}function m(){d()||(p.touched(),h="dirty",v(),q())}const G=o=>{p.untold&&o.preventDefault(),(h==="dirty"||h==="saving"||h==="error")&&(S(),o.preventDefault())};window.addEventListener("beforeunload",G);const le=()=>({lang:E,courseId:a.courseId,usedProblems:()=>a.questions.filter(o=>o.type==="code"&&o.problem).map(o=>o.problem),defaultLanguage:a.defaultLanguage,readOnly:d(),changed:m,rerender:()=>{m(),L()},notify:s.notify});function K(o,l=[]){w={errors:o,warnings:l};const u=o.map(ae).find(k=>k.question!==null);u&&u.question!==null&&(y=u.question),L(),document.getElementById("creator-issues")?.scrollIntoView({behavior:"smooth",block:"start"})}async function z(o){if(!b){b=!0,L();try{await o()}catch(l){l instanceof ge?K(l.issues):l instanceof P&&l.code==="too_many_pending"?s.notify(t("CREATOR_TOO_MANY_PENDING"),"error"):l instanceof P&&(l.status===401||l.status===403)?s.notify(t("ACCOUNT_SESSION_EXPIRED"),"error"):s.notify(t("CREATOR_ACTION_FAILED"),"error")}finally{b=!1,L()}}}const _e=()=>{const o=Y(a,x);return K(o.errors,o.warnings),o.errors.length||s.notify(t("CREATOR_CHECK_OK")),o};function Ae(){const o=Y(a,x);if(!o.canPreview){K(o.errors,o.warnings),s.notify(t("CREATOR_PREVIEW_BLOCKED"),"error");return}localStorage.setItem(It,JSON.stringify(a)),localStorage.setItem("parameters",JSON.stringify({quizKey:a.key,quizPath:"preview",quizRevision:1,quizId:-1,nrOfQuestions:a.questions.length,shuffleQuestions:!1,shuffleAnswers:!0,selectedMode:"exam",selectedLanguage:E})),localStorage.setItem("state","starting"),window.open("./index.html","_blank","noopener")}const Oe=o=>z(async()=>{const l=Y(a,x);if(l.errors.length)return K(l.errors,l.warnings);if(await S(),h==="error")throw new Error("save failed");i=await C.submit(i.id),o?(i=await C.approve(i.id),s.notify(t("CREATOR_PUBLISHED"))):s.notify(t("CREATOR_SUBMITTED")),w=null}),ke=()=>z(async()=>{i=await C.withdraw(i.id)}),Ce=()=>z(async()=>{await S(),i=await C.approve(i.id),s.notify(t("CREATOR_APPROVED")),w=null});function Ie(o){return z(async()=>{await S(),i=await C.reject(i.id,o),s.notify(t("CREATOR_SENT_BACK")),s.close()})}const Se=()=>ut({meta:i,current:()=>a,lang:E,canRestore:!d(),beforeRestore:S,onRestored:()=>s.reload(),notify:s.notify});function Ne(){const o=e("a",{href:URL.createObjectURL(new Blob([JSON.stringify(a,null,2)+`
`],{type:"application/json"})),download:`${a.key}.json`});o.click(),URL.revokeObjectURL(o.href)}function ce(o,l,u){const k=E===a.defaultLanguage?"":ee(a[l],a.defaultLanguage),N={class:u?c.textarea:c.input,value:ee(a[l],E),placeholder:k,disabled:d(),maxlength:l==="title"?120:500,"data-field":l,oninput:W=>{const T=W.target;/[<>]/.test(T.value)&&(T.value=T.value.replace(/[<>]/g,"")),pt(a,l,E,T.value,a.defaultLanguage),m()}};return B(o,u?e("textarea",{...N,rows:2}):e("input",{...N,type:"text"}))}function Le(){const o=d(),l=a.languages;return e("section",{class:`${c.card} p-6 space-y-4`},e("h2",{class:c.heading},t("CREATOR_DETAILS")),ce(t("CREATOR_TITLE"),"title",!1),ce(t("CREATOR_DESCRIPTION"),"description",!0),e("div",{class:"grid gap-4 sm:grid-cols-3"},B(t("CREATOR_COURSE"),Q(Ot(a.courseId),a.courseId,u=>{a.courseId=u,Tt.topics.get(u)?.has(a.topicId)||delete a.topicId,m(),L()},o)),B(t("CREATOR_TOPIC"),Q(ct(a.courseId,t("CREATOR_TOPIC_NONE")),a.topicId??"",u=>{u?a.topicId=u:delete a.topicId,m()},o)),B(t("CREATOR_CATEGORY"),Q(dt.map(u=>({value:u,label:Ye(r,`SELECTION_${u.toUpperCase()}`)})),a.category,u=>{a.category=u,m()},o))),$e(),e("div",{class:"grid gap-4 sm:grid-cols-2"},e("div",null,e("span",{class:c.label},t("CREATOR_LANGUAGES")),e("div",{class:"flex flex-wrap gap-4"},ne.map(u=>F(te(u),l.includes(u),k=>{k?a.languages=ne.filter(N=>N===u||l.includes(N)):l.length>1&&(a.languages=l.filter(N=>N!==u)),a.languages.includes(a.defaultLanguage)||(a.defaultLanguage=a.languages[0]),a.languages.includes(E)||(E=a.defaultLanguage),m(),L()},o))),e("p",{class:c.hint},t("CREATOR_LANGUAGES_HINT"))),l.length>1?B(t("CREATOR_DEFAULT_LANGUAGE"),Q(l.map(u=>({value:u,label:te(u)})),a.defaultLanguage,u=>{a.defaultLanguage=u,m(),L()},o),t("CREATOR_DEFAULT_LANGUAGE_HINT")):null),e("div",{class:"flex flex-wrap items-end gap-x-6 gap-y-3"},B(t("CREATOR_TIME_LIMIT"),vt(Math.round((a.duration??0)/60),u=>{a.duration=Math.max(0,Math.min(360,Math.round(u)))*60,m()},{min:0,max:360,step:1,disabled:o}),void 0,"w-40"),e("div",{class:"h-9 flex items-center"},F(t("CREATOR_TIMED"),a.timed===!0,u=>{a.timed=u,m()},o)),e("div",{class:"h-9 flex items-center"},F(t("CREATOR_SHUFFLE"),a.shuffleQuestions===!0,u=>{a.shuffleQuestions=u,m()},o)),e("div",{class:"h-9 flex items-center","data-quiz-math":""},F(t("CREATOR_MATH"),a.math===!0,u=>{u?a.math=!0:delete a.math,m()},o)),e("div",{class:"h-9 flex items-center","data-quiz-markdown":""},F(t("CREATOR_MARKDOWN"),a.markdown===!0,u=>{u?a.markdown=!0:delete a.markdown,m()},o))),A&&!x?lt(i):null,e("p",{class:c.hint},t("CREATOR_TIME_LIMIT_HINT")),e("p",{class:c.hint},t("CREATOR_MATH_HINT_QUIZ")),e("p",{class:c.hint},t("CREATOR_MARKDOWN_HINT")))}function $e(){const o=[{value:"",label:t("CREATOR_ACCESS_DEFAULT")},{value:"everyone",label:t("ACCESS_EVERYONE")},{value:"login",label:t("ACCESS_LOGIN")}],l=n.accessOverride,u=d();return e("div",{class:"space-y-1","data-quiz-access":""},B(t("CREATOR_ACCESS"),Q(o,a.access??"",k=>{k==="everyone"||k==="login"?a.access=k:delete a.access,m()},u),t("CREATOR_ACCESS_HINT"),"max-w-xs"),l?e("p",{class:"text-sm text-foreground","data-access-override":l},t("CREATOR_ACCESS_OVERRIDDEN",{access:t(l==="login"?"ACCESS_LOGIN":"ACCESS_EVERYONE")})):null)}function Me(){const o=a.languages;return o.length<2?null:e("div",{class:"flex flex-wrap items-center gap-3","data-language-switch":""},e("span",{class:"text-sm text-muted-foreground"},t("CREATOR_EDITING_LANGUAGE")),e("div",{class:"inline-flex rounded-md border border-border overflow-hidden"},o.map(l=>e("button",{type:"button","data-lang":l,class:`px-3 h-8 text-sm font-medium transition-colors ${l===E?"bg-primary text-primary-foreground":"bg-background text-foreground hover:bg-muted"}`,onclick:()=>{E=l,L()}},te(l)))),E!==a.defaultLanguage?e("span",{class:c.hint},t("CREATOR_TRANSLATING_HINT",{language:te(a.defaultLanguage)})):null)}function qe(){return new Set((w?.errors??[]).map(o=>ae(o).question).filter(o=>o!==null))}function j(o){y=o,L(),document.querySelector("[data-pane]")?.scrollIntoView({behavior:"smooth",block:"start"})}function Pe(){const o=a.questions,l=qe(),u=I.trim().toLowerCase(),k=(T,O,D,Ve,Ke)=>{const oe=y===T;return e("li",null,e("button",{type:"button",...Ke,"aria-current":oe?"true":null,class:`w-full flex items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${oe?"bg-primary/10 text-foreground shadow-[inset_3px_0_0_var(--primary)]":"text-foreground hover:bg-muted"}`,onclick:()=>j(T)},O,e("span",{class:`flex-1 min-w-0 truncate ${oe?"font-semibold":""}`},D),Ve))},N=(T,O,D)=>e("span",{class:`flex h-6 min-w-6 px-1 shrink-0 items-center justify-center rounded-md text-xs font-semibold ${D?"bg-primary text-primary-foreground":O?"bg-[color-mix(in_oklch,var(--destructive)_15%,transparent)] text-destructive":"bg-muted text-foreground"}`},T),W=o.map((T,O)=>({q:T,index:O,summary:ot(T,E,a.defaultLanguage)})).filter(({summary:T,index:O})=>!u||T.toLowerCase().includes(u)||String(O+1)===u);return e("nav",{"aria-label":t("CREATOR_OUTLINE"),class:`${c.card} p-2 flex flex-col gap-1 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)]`,"data-outline":""},e("ul",{class:"space-y-0.5"},k("settings",e("span",{class:"flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-muted text-xs","aria-hidden":"true"},"⚙︎"),t("CREATOR_SETTINGS"),null,{"data-outline-item":"settings"})),e("div",{class:"h-px bg-border my-1"}),o.length>8?e("input",{type:"search",class:`${c.input} h-8 text-[13px]`,value:I,placeholder:t("CREATOR_FIND_QUESTION"),"aria-label":t("CREATOR_FIND_QUESTION"),"data-outline-filter":"",oninput:T=>{I=T.target.value;const O=T.target.selectionStart;L();const D=document.querySelector("[data-outline-filter]");D?.focus(),O!==null&&D?.setSelectionRange(O,O)}}):null,e("ul",{class:"space-y-0.5 overflow-y-auto min-h-0 max-h-72 lg:max-h-none","data-outline-list":""},W.map(({q:T,index:O,summary:D})=>k(O,N(O+1,l.has(O),y===O),D||t("CREATOR_QUESTION_EMPTY"),e("span",{class:`text-[11px] shrink-0 ${l.has(O)?"text-destructive font-semibold":"text-muted-foreground"}`},t(`QTYPE_ABBR_${String(T.type).toUpperCase()}`)),{"data-outline-item":O,"data-toggle-question":O}))),u&&!W.length?e("p",{class:"px-2.5 py-2 text-xs text-muted-foreground"},t("CREATOR_FIND_NONE")):null,e("button",{type:"button",class:`${c.primary} mt-1`,disabled:d()||o.length>=200,"data-action":"add-question",onclick:()=>j("add")},`+ ${t("CREATOR_ADD_QUESTION")}`),e("p",{class:"px-2.5 pt-1 text-xs text-muted-foreground"},t("CREATOR_OUTLINE_TOTAL",{n:o.filter(T=>T.type!=="info").length,points:o.reduce((T,O)=>T+Nt(O),0)})))}function De(o){const l=a.questions,u=l[o],k=d(),N=W=>()=>{l.splice(W,0,l.splice(o,1)[0]),y=W,m(),L()};return e("div",{class:"space-y-4"},e("section",{class:`${c.card} overflow-hidden`,"data-question":o,"data-pane":""},e("div",{class:"flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-border"},e("h2",{class:c.heading},t("CREATOR_QUESTION_N_OF",{n:o+1,total:l.length})),e("div",{class:"flex items-center gap-1"},e("button",{type:"button",class:c.small,title:t("CREATOR_MOVE_UP"),"aria-label":t("CREATOR_MOVE_UP"),disabled:k||o===0,onclick:N(o-1)},"↑"),e("button",{type:"button",class:c.small,title:t("CREATOR_MOVE_DOWN"),"aria-label":t("CREATOR_MOVE_DOWN"),disabled:k||o===l.length-1,onclick:N(o+1)},"↓"),e("button",{type:"button",class:c.small,title:t("CREATOR_DUPLICATE"),"aria-label":t("CREATOR_DUPLICATE"),disabled:k||l.length>=200,onclick:()=>{l.splice(o+1,0,ft(u)),y=o+1,m(),L()}},"⧉"),e("button",{type:"button",class:c.small,title:t("CREATOR_REMOVE"),"aria-label":t("CREATOR_REMOVE"),"data-remove-question":o,disabled:k,onclick:()=>{window.confirm(t("CREATOR_REMOVE_QUESTION_CONFIRM"))&&(l.splice(o,1),y=l.length?Math.min(o,l.length-1):"settings",m(),L())}},"✕"))),e("div",{class:"px-5 py-5"},gt(le(),u))),e("div",{class:"flex justify-between gap-3"},o>0?e("button",{type:"button",class:c.button,"data-action":"previous-question",onclick:()=>j(o-1)},`← ${t("CREATOR_QUESTION_N",{n:o})}`):e("span"),o<l.length-1?e("button",{type:"button",class:c.button,"data-action":"next-question",onclick:()=>j(o+1)},`${t("CREATOR_QUESTION_N",{n:o+2})} →`):e("button",{type:"button",class:c.button,disabled:d()||l.length>=200,onclick:()=>j("add")},`+ ${t("CREATOR_ADD_QUESTION")}`)))}function Ue(){if(!w)return null;const o=(u,k)=>{const N=ae(u);return e("li",null,e("button",{type:"button",class:"text-left text-sm hover:underline",onclick:()=>{j(N.question===null?"settings":N.question)}},e("span",{class:`font-medium ${k?"text-warning":"text-destructive"}`},`${N.where}: `),e("span",{class:"text-foreground"},N.message)))};if(!w.errors.length&&!w.warnings.length)return e("section",{id:"creator-issues",class:"rounded-xl border border-success/40 bg-[color-mix(in_oklch,var(--success)_10%,transparent)] p-4 text-sm text-success font-medium"},t("CREATOR_CHECK_OK"));const l=w.warnings.slice(0,8);return e("section",{id:"creator-issues",class:`${c.card} p-4 space-y-3`},w.errors.length?[e("h3",{class:"text-sm font-semibold text-destructive"},t("CREATOR_ISSUES_TITLE",{n:w.errors.length})),e("ul",{class:"space-y-1.5 list-disc pl-5","data-issues":"errors"},w.errors.slice(0,50).map(u=>o(u,!1)))]:e("p",{class:"text-sm font-medium text-success"},t("CREATOR_CHECK_OK")),l.length?[e("h3",{class:"text-sm font-semibold text-warning"},t("CREATOR_WARNINGS_TITLE",{n:w.warnings.length})),e("ul",{class:"space-y-1.5 list-disc pl-5","data-issues":"warnings"},l.map(u=>o(u,!0)))]:null)}function je(){return i.status==="pending"&&A&&!n.canFix?e("div",{class:"rounded-xl border border-warning/40 bg-[color-mix(in_oklch,var(--warning)_10%,transparent)] p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"pending"},e("p",{class:"text-sm text-foreground"},t("CREATOR_BANNER_PENDING")),e("button",{type:"button",class:c.button,disabled:b,"data-action":"withdraw",onclick:ke},t("CREATOR_WITHDRAW"))):i.status==="rejected"&&i.reviewNote?e("div",{class:"rounded-xl border border-destructive/40 bg-[color-mix(in_oklch,var(--destructive)_8%,transparent)] p-4 space-y-1","data-banner":"rejected"},e("p",{class:"text-sm font-semibold text-destructive"},t("CREATOR_BANNER_REJECTED")),e("p",{class:"text-sm text-foreground whitespace-pre-wrap"},i.reviewNote)):i.live&&i.status!=="approved"?e("div",{class:"rounded-xl border border-border bg-muted/40 p-4 text-sm text-foreground","data-banner":"live"},t("CREATOR_BANNER_LIVE_EDIT")):null}const We=()=>z(async()=>{const o=Y(a,x);if(o.errors.length)return K(o.errors,o.warnings);if(await S(),h==="error")throw new Error("save failed");i=await C.publishRepo(i.id),w=null,s.notify(t("CREATOR_REPO_PUBLISHED"))}),Be=()=>z(async()=>{window.confirm(t("CREATOR_REPO_DISCARD_CONFIRM"))&&(await C.remove(i.id),s.notify(t("CREATOR_REPO_DISCARDED")),s.close())});function Ge(){return x?e("div",{class:"rounded-xl border border-primary/40 bg-[color-mix(in_oklch,var(--primary)_6%,transparent)] p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"repo"},e("div",{class:"space-y-1"},e("p",{class:"text-sm font-semibold text-foreground"},t("CREATOR_REPO_TITLE")),e("p",{class:"text-sm text-foreground"},t(i.live?"CREATOR_REPO_LIVE":"CREATOR_REPO_TEXT")," ",e("code",{class:c.mono},`public/${n.repoPath??""}`))),n.canFix||g?e("button",{type:"button",class:c.danger,disabled:b,"data-action":"discard-repo",onclick:()=>{Be()}},t("CREATOR_REPO_DISCARD")):null):null}function ze(){return!n.canReview||i.status!=="pending"||A&&!g?null:rt({meta:i,busy:b,hint:t("CREATOR_REVIEW_HINT"),collab:p,notify:s.notify,approve:()=>{Ce()},reject:o=>{Ie(o)}})}function Fe(){const o=A&&(i.status==="draft"||i.status==="rejected");return e("div",{class:"sticky top-0 z-30 -mx-4 px-4 py-3 bg-background/95 backdrop-blur border-b border-border flex flex-wrap items-center gap-3"},e("button",{type:"button",class:c.button,"data-action":"back",onclick:async()=>{p.confirmLeave()&&(await S(),s.close())}},`← ${t("CREATOR_BACK")}`),e("div",{class:"flex-1 min-w-[12rem] flex flex-wrap items-center gap-x-3 gap-y-1"},e("span",{class:"truncate font-semibold text-foreground"},ee(a.title,E)||ee(a.title,a.defaultLanguage)||t("CREATOR_UNTITLED")),we(i),M),e("div",{class:"flex flex-wrap items-center gap-2"},g?e("button",{type:"button",class:c.button,"data-action":"download",onclick:Ne},t("CREATOR_DOWNLOAD")):null,e("button",{type:"button",class:c.button,disabled:b,"data-action":"history",onclick:()=>{Se()}},t("HISTORY_BUTTON")),e("button",{type:"button",class:c.button,disabled:b,"data-action":"check",onclick:_e},t("CREATOR_CHECK")),e("button",{type:"button",class:c.button,disabled:b,"data-action":"preview",onclick:Ae},t("CREATOR_PREVIEW")),o?e("button",{type:"button",class:c.primary,disabled:b,"data-action":"submit",onclick:()=>{Oe(g)}},g?t("CREATOR_PUBLISH"):t("CREATOR_SUBMIT")):null,x&&n.canFix&&i.status!=="approved"?e("button",{type:"button",class:c.primary,disabled:b,"data-action":"publish-repo",onclick:()=>{We()}},t("CREATOR_REPO_PUBLISH")):null))}function He(){const o=a.questions,l=()=>it(le(),t("CREATOR_ADD_QUESTION_TITLE"),ht,u=>{o.push(mt(u,a.defaultLanguage)),y=o.length-1,I="",m(),L()});return y!=="settings"&&y!=="add"&&!o[y]&&(y="settings"),y==="add"?e("div",{"data-pane":"add"},l()):y==="settings"?e("div",{class:"space-y-4","data-pane":"settings"},Le(),o.length?e("div",{class:"flex justify-end"},e("button",{type:"button",class:c.button,onclick:()=>j(0)},`${t("CREATOR_QUESTION_N",{n:1})} →`)):d()?null:l()):De(y)}function L(){$(s.root,Fe(),e("div",{class:"space-y-6 pt-6"},p.banner(),Ge(),je(),ze(),Ue(),Me(),e("div",{class:"grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] items-start"},Pe(),e("div",{class:"min-w-0"},He())))),v()}return L(),async()=>{window.removeEventListener("beforeunload",G),await S()}}function Nt(s){return s.type==="info"?0:s.type==="diagram"?(s.checklist??[]).reduce((n,r)=>n+(Number(r.points)||0),0):s.type==="group"?(s.questions??[]).reduce((n,r)=>n+(Number(r.points)||0),0):s.type==="written"?[...s.answers??[],...s.rubric??[]].reduce((n,r)=>n+(Number(r.points)||0),0):s.type==="web"?[...s.tests??[],...s.rubric??[]].reduce((n,r)=>n+(Number(r.points)||0),0):Number(s.points)||0}const X=30,Lt={kind:"problem",ref:"sum-pairs",courseId:"APS",topicId:"sorting",difficulty:"easy",title:{en:"Pairs with a given sum"},statementFormat:"markdown",statement:{en:"Count the pairs of positions `i < j` with `a[i] + a[j] = k`.\n\n### Input\n- the first line: `n` and `k`\n- the second line: `n` integers\n\n### Output\nThe number of pairs."},languages:["en"],defaultLanguage:"en",allowed:["c","cpp","java","python"],timeLimitMs:1e3,memoryLimitMb:128,starter:{c:`#include <stdio.h>

int main() {
    
    return 0;
}
`},tests:[{input:`4 5
1 4 2 3
`,output:`2
`,hidden:!1},{input:`3 2
1 1 1
`,output:`3
`,hidden:!0},{input:`1 7
7
`,output:`0
`,hidden:!0},{input:`5 0
-1 1 0 0 2
`,output:`2
`,hidden:!0},{input:`6 10
5 5 5 1 9 0
`,output:`4
`,hidden:!0}],solution:{language:"python",code:`n, k = map(int, input().split())
a = list(map(int, input().split()))
print(sum(1 for i in range(n) for j in range(i + 1, n) if a[i] + a[j] == k))
`}},$t={kind:"quiz",courseId:"APS",topicId:"sorting",category:"Midterm",title:{en:"Sorting: midterm practice"},description:{en:"Running times, stability, tracing and one coding task."},languages:["en"],defaultLanguage:"en",duration:1800,timed:!0,shuffleQuestions:!1,math:!0,markdown:!0,tags:["sorting","complexity"],questions:[{type:"single_choice",question:{en:"What is the worst-case running time of quicksort?"},points:1,negativePoints:.25,explanation:{en:`**What's asked:** the worst case of quicksort.

**Idea:** the running time depends on how evenly the pivot splits the array.

**Steps:** when every pivot is the smallest or largest element, each partition removes only one element, so the levels cost $n + (n - 1) + \\dots + 1 = \\frac{n(n+1)}{2}$ comparisons.

**Answer:** $O(n^2)$.

**Watch out:** $O(n \\log n)$ is the average case, not the worst.`},options:[{text:{en:"$O(n^2)$"},correct:!0,why:{en:"Already sorted input with the first element as pivot does this."}},{text:{en:"$O(n \\log n)$"},correct:!1,why:{en:"That's the average case, with balanced partitions."}},{text:{en:"$O(n)$"},correct:!1,why:{en:"One partition pass alone is already linear; there are up to $n$ of them."}},{text:{en:"$O(\\log n)$"},correct:!1,why:{en:"That's the depth of a balanced recursion, not the total work."}}]},{type:"multiple_choice",question:{en:"Which of these sorts are stable?"},points:2,explanation:{en:`**What's asked:** which sorts keep equal elements in their original order.

**Answer:** insertion sort and merge sort.

**Watch out:** heapsort and selection sort swap elements over long distances, which can jump one equal element over another.`},options:[{text:{en:"Insertion sort"},correct:!0,why:{en:"It only moves an element past strictly bigger ones."}},{text:{en:"Merge sort"},correct:!0,why:{en:"Stable when the merge takes from the left half on ties."}},{text:{en:"Heapsort"},correct:!1,why:{en:"Building and emptying the heap reorders equal keys."}},{text:{en:"Selection sort"},correct:!1,why:{en:"The swap with the minimum can carry an element past an equal one."}}]},{type:"true_false",question:{en:"Counting sort compares elements with each other."},points:1,answer:!1,explanation:{en:`**What's asked:** whether counting sort compares elements.

**Answer:** false: it counts how often each key occurs and uses the counts as positions.

**Watch out:** that's how it beats the $\\Omega(n \\log n)$ bound for comparison sorts.`}},{type:"short_text",question:{en:"Which sort repeatedly swaps neighbouring elements that are out of order?"},points:1,answers:{en:["bubble sort","bubblesort"]},mistakes:1,explanation:{en:`**What's asked:** the sort that swaps neighbours.

**Answer:** bubble sort: big elements "bubble" to the end, one pass at a time.`}},{type:"numeric",question:{en:"Bubble sort without the early exit sorts {=n} elements. How many comparisons does it make?"},points:1,vars:{n:{from:5,to:12}},answer:"=n*(n-1)/2",tolerance:{type:"strict"},explanation:{en:`**What's asked:** the comparisons of bubble sort on $n = {=n}$ elements.

**Formula:** pass $i$ compares $n - i$ pairs, so the total is $(n-1) + (n-2) + \\dots + 1 = \\frac{n(n-1)}{2}$.

**Numbers:** $\\frac{{=n} \\cdot {=n-1}}{2}$.

**Answer:** \${=n*(n-1)/2}$, {?n*(n-1)/2 > 40|already more than|still at most} 40 comparisons.

**Watch out:** the passes get shorter: the last $i$ elements are already in place.`},traps:[{answer:"=(n-1)^2",note:{en:"That's $(n-1)^2$: every pass would compare all $n - 1$ pairs. The passes get shorter."}},{answer:"=n^2",note:{en:"$n^2$ is only the order of growth; count the pairs: $\\frac{n(n-1)}{2}$."}}]},{type:"numeric",question:{en:"Merge sort on $n = 1024$ elements: about how many levels of recursion are there?"},points:1,answer:10,tolerance:{type:"absolute",value:1},explanation:{en:`**What's asked:** the depth of merge sort's recursion.

**Formula:** each level halves the size: $\\log_2 n$ levels.

**Numbers:** $\\log_2 1024 = 10$.

**Answer:** 10.`}},{type:"fill_in_the_blanks",question:{en:"Complete the sentences."},points:3,layout:"ordered",blanks:[{type:"string",textBefore:{en:"Merge sort is a divide and"},textAfter:{en:"algorithm."},answer:{en:"conquer"},mistakes:1},{type:"number",textBefore:{en:"Insertion sort on an already sorted array of 6 elements makes"},textAfter:{en:"comparisons."},answer:5,tolerance:{type:"strict"},traps:[{answer:15,note:{en:"That's the worst case $\\frac{n(n-1)}{2}$; on sorted input each element needs one comparison."}}]},{type:"select",textBefore:{en:"Heapsort needs"},textAfter:{en:"extra memory."},answer:{en:"O(1)"},choices:[{en:"O(1)"},{en:"O(n)"},{en:"O(log n)"}]}],explanation:{en:"**Answer:** (1) conquer; (2) 5: on sorted input every new element is compared once with its left neighbour, $n - 1 = 5$; (3) $O(1)$: heapsort works inside the array."}},{type:"ordering",question:{en:"Put the steps of one insertion sort pass in order."},points:2,layout:"verticalNumbered",items:[{en:"Take the next element"},{en:"Shift bigger elements one place right"},{en:"Put the element in the gap"}],correctOrder:[{en:"Take the next element"},{en:"Shift bigger elements one place right"},{en:"Put the element in the gap"}],explanation:{en:"**Steps:** the element is saved first, so shifting can overwrite its place; the gap left after shifting is where it goes."}},{type:"matching",question:{en:"Match each algorithm with its average running time."},points:3,layout:"ordered",slots:[{textBefore:{en:"Merge sort:"},textAfter:{en:""},answer:{en:"O(n log n)"}},{textBefore:{en:"Insertion sort:"},textAfter:{en:""},answer:{en:"O(n²)"}},{textBefore:{en:"Counting sort:"},textAfter:{en:""},answer:{en:"O(n + k)"}}],bank:[{en:"O(n log n)"},{en:"O(n²)"},{en:"O(n + k)"},{en:"O(log n)"}],explanation:{en:`**Answer:** merge sort $O(n \\log n)$ ($\\log n$ levels of linear merging); insertion sort $O(n^2)$ (on average half the sorted part is shifted); counting sort $O(n + k)$ (one pass over the input, one over the $k$ counters).

**Watch out:** $O(\\log n)$ is a distractor: no sort can read $n$ elements in less than $O(n)$.`}},{type:"single_choice",question:{en:"What does this program print?"},points:1,content:[{type:"code",language:"c",code:`int a[] = {3, 1, 2};
int t = a[0]; a[0] = a[2]; a[2] = t;
printf("%d %d %d", a[0], a[1], a[2]);`}],explanation:{en:"**Steps:** `t = 3`, then `a[0] = a[2] = 2`, then `a[2] = t = 3`: the first and last elements swap.\n\n**Answer:** `2 1 3`."},options:[{text:{en:"2 1 3"},correct:!0},{text:{en:"3 1 2"},correct:!1,why:{en:"That's the array before the swap."}},{text:{en:"1 2 3"},correct:!1,why:{en:"The code swaps two elements; it doesn't sort."}}]},{type:"true_false",question:{en:"The table shows the array after the first pass of bubble sort."},points:1,answer:!0,content:[{type:"table",table:{en:"<table><tr><th>Before</th><td>5</td><td>1</td><td>4</td><td>2</td></tr><tr><th>After pass 1</th><td>1</td><td>4</td><td>2</td><td>5</td></tr></table>"}}],explanation:{en:`**Steps:** 5 > 1 swap → 1 5 4 2; 5 > 4 swap → 1 4 5 2; 5 > 2 swap → 1 4 2 5.

**Answer:** true: the largest element ends the pass in the last place.`}},{type:"code_completion",question:{en:"Complete insertion sort."},points:3,language:"c",template:`for (int i = 1; i < n; i++) {
    int x = a[i], j = i - 1;
    while (j >= 0 && a[j] [[0]] x) {
        a[j + 1] = a[j];
        j[[1]];
    }
    a[[[2]]] = x;
}`,blanks:[{type:"select",textBefore:"",textAfter:"",answer:">",choices:[">","<",">="]},{type:"string",textBefore:"",textAfter:"",answer:"--",mistakes:0},{type:"string",textBefore:"",textAfter:"",answer:"j + 1",mistakes:0}],explanation:{en:"**Answer:** shift while `a[j] > x` (strictly: `>=` would move equal elements and lose stability), step left with `j--`, and put `x` into the gap at `j + 1`."}},{type:"group",question:{en:"The array 8 3 5 1 is sorted with selection sort."},explanation:{en:`**Setting:** selection sort swaps the minimum of the unsorted part to its front, once per pass.

**Plan:** trace the passes: 8 3 5 1 → 1 3 5 8 (swap 8 and 1) → 3 is in place → 5 is in place.`},questions:[{type:"numeric",question:{en:"How many swaps are made?"},points:1,answer:1,tolerance:{type:"strict"},explanation:{en:`**Steps:** pass 1 swaps 8 and 1; in passes 2 and 3 the minimum is already in place.

**Answer:** 1.

**Watch out:** if the code always swaps (even an element with itself), it would count 3.`},traps:[{answer:3,note:{en:"That counts every pass; 3 and 5 are already in place, so they aren't swapped."}}]},{type:"short_text",question:{en:"Write the array after the first pass (numbers separated by spaces)."},points:1,answers:{en:["1 3 5 8"]},mistakes:0,explanation:{en:"**Answer:** the minimum 1 swaps with the first element 8: `1 3 5 8`."}}]},{type:"code",question:{en:"Solve the problem below; the points are the share of tests passed."},points:5,problem:"@sum-pairs"}]};function Mt(){const s=_t.filter(n=>n.semester>0).map(n=>{const r=(n.topics??[]).map(i=>i.id).join(", "),a=n.universities.join()==="finki"?"":`, taught at ${n.universities.map(i=>At.find(_=>_.id===i)?.name??i).join(" and ")}`;return`- ${n.id} (${n.name}${a})${r?`: topics ${r}`:""}`}).join(`
`);return`You are making study material for SeisHub, a quiz site for university students (mostly FINKI, the Faculty of
Computer Science and Engineering in Skopje), from the notes I give at the end. Your answer is imported by a program and checked by a strict
validator, so the format rules below are exact. Read everything before you start.

=== 1. OUTPUT ===
- Answer with ONE JSON object and nothing else: {"items": [ ... ]}. No text before or after it, no comments,
  no trailing commas, double quotes only. At most ${X} items.
- Each item is a quiz ("kind": "quiz") or a programming problem with tests ("kind": "problem").
- Inside JSON strings: write a newline as \\n, a quote as \\", and a backslash as \\\\ (so LaTeX \\frac is
  written "\\\\frac" in the JSON). The full sample at the end shows all of this working.
- If the notes are long, it is better to make fewer, complete, correct items than many sloppy ones.

=== 2. HOW TO WORK ===
1. Read the notes. List their topics, definitions, formulas, algorithms, typical exam tasks and typical mistakes.
2. Plan the items: usually one quiz per topic or per exam part (10–30 questions), plus a problem when the notes
   have a programming task. Pick the courseId and topicId from the list at the end.
3. Write every question, its answer, its explanation and its option notes. Compute every number yourself and
   check it twice; for randomised questions check the formula for several drawn values.
4. Run the CHECKLIST in section 15 on every item before you answer. Fix, then answer with the JSON.

=== 3. QUALITY ===
- Write like a real midterm or exam of the course: cover the important points of the notes, from easy to hard
  (about a third each of easy, medium and hard). Ask what the professor would ask.
- Every question has exactly one correct reading and one correct answer. State units, rounding ("3 decimals")
  and conventions (0- or 1-based indexes, which log base) in the question when they matter.
- Wrong options must be plausible: each one should come from a real mistake (a forgotten factor, the wrong
  tail, a swapped definition, an off-by-one), never from nonsense. Similar length and style as the right one.
  Don't give the answer away by wording ("always", "never") or by making the right option the longest.
- Mix question types and use the type that fits: numbers -> numeric, steps -> ordering, pairs -> matching,
  definitions -> short_text or fill_in_the_blanks, reading code -> a "code" content block, writing code ->
  code_completion or a problem, one scenario with several questions -> group, paper derivations -> written.
- Don't invent facts that aren't in the notes or standard course material. If the notes have an error, follow the
  standard material and say so in the explanation.
- Points: 1 for a quick question, 2–3 for multi-step ones, more for long tasks. negativePoints only for guessing-prone
  choice questions, and never more than the points.

=== 4. TEXTS AND LANGUAGES ===
- Every text is an object by language: {"en": "..."}, {"mk": "..."} or {"sq": "..."} (English, Macedonian, Albanian).
  A plain string also works but means "the same in every language"; use objects.
- Write in the language of the notes unless I ask otherwise. "languages" lists every language used; "defaultLanguage"
  is one of them. If you use two languages, EVERY text (questions, options, explanations, why, notes, blanks, slots)
  needs both, with the same meaning.
- Lists of accepted answers are by language too: {"en": ["bubble sort", "bubblesort"]}.
- Dropdown choices, bank words and ordering items are compared as whole texts: the answer must be written exactly
  like one of the choices (same language object).

=== 5. FORMATTING: MARKDOWN AND MATH ===
- "markdown": true (recommended) makes question texts, options, explanations and the description Markdown:
  **bold**, *italic*, \`code\`, lists, | tables |, fenced code blocks. Everything else is shown as typed, so
  "<div>" or "Map<K, V>" needs no escaping. Without markdown, texts are plain: write explanations as short lines
  separated by \\n and don't use ** or backticks.
- "math": true lets texts use LaTeX: $x^2$ inline, $$\\sum_i x_i$$ on its own line. Use it for every formula in a
  math or statistics quiz; write \\$ for a real dollar sign. Inside JSON the backslashes are doubled (see section 1).
- HTML is not allowed in texts. The only exception is a "table" content block, which may use plain
  <table> <tr> <th> <td> tags without attributes. Images, videos, audio and links can't be imported.

=== 6. QUIZ FIELDS ===
Required: kind ("quiz"), courseId, category, title, description, duration, timed, shuffleQuestions, questions.
- courseId: one of the courses at the end; topicId (optional): one of that course's topics. Wrong ids are rejected.
- category: Lecture, Laboratory, Midterm, Practical or Exam.
- title (at most 120 characters, no < or >) and description (at most 500 characters, one or two sentences).
- languages, defaultLanguage: see section 4.
- duration: seconds (realistic: about a minute per easy question, more for tasks); timed: true for a countdown
  (then duration ≥ 60); shuffleQuestions: false when questions build on each other or there are info items.
- math, markdown: see section 5. tags: a few short lowercase words.
- access (optional): "login" if only logged-in users may take it, "everyone" for anyone. Leave it out unless the
  author asked: the course decides then. Code and diagram questions need a login anyway.
- Don't add key, revision, date or formatVersion: the site adds them.

=== 7. QUESTION TYPES ===
Every question has "type", "question" (the text), and "points" (more than 0, at most 1000; groups, info, written
and diagram questions take their points from their parts). Optional on any question: "negativePoints",
"content" (up to 10 blocks under the text, section 9), "explanation" (section 8), "vars" and "where" (section 10).
- single_choice: "options": [{"text", "correct", "why"}], 2–40 options, EXACTLY one correct, all different.
- multiple_choice: the same, at least one correct (usually 2–3 of 4–6).
- true_false: "answer": true or false. Write a statement, not a question.
- short_text: "answers": every accepted spelling (case doesn't matter, at most 40), "mistakes": letters of typo
  allowed (0 for exact terms and numbers, 1–2 for longer words). Only for short, unambiguous answers.
- numeric: "answer" (a number, or with vars a formula "=…") and "tolerance": {"type": "strict"},
  {"type": "absolute", "value": 0.01}, {"type": "percentage", "value": 5} or {"type": "range", "min": 1, "max": 2}.
  Optional "traps" (section 8).
- fill_in_the_blanks: "blanks", each {"type", "textBefore", "textAfter", "answer"} plus, by type:
  "string" -> "mistakes"; "number" -> "tolerance" (and optional "traps"); "select" -> "choices" (2 or more, the
  answer among them). Never both mistakes and tolerance. "layout": "ordered".
- ordering: "items" (everything that can be dragged) and "correctOrder" (the same texts in the right order);
  "layout": "verticalNumbered" (steps) or "horizontal" (short words or numbers). Items all different.
- matching: "slots" [{"textBefore", "textAfter", "answer"}] and a "bank" with every slot answer plus one or two
  distractors; every answer must be in the bank, written the same. "layout": "ordered".
- code_completion: "language" (c, cpp, java, python, …), "template" with [[0]], [[1]], … for the gaps (each number
  used, none missing), and "blanks" in that order. Here texts in blanks are plain strings, not language objects.
- group: a shared scenario in "question" with sub-questions in "questions" (at most 20; any type above, no groups,
  code, info, written or diagram inside). No points on the group itself. The group's "explanation" is the shared
  setting and plan; each part has its own explanation.
- code: a programming task solved inside the quiz, graded by the tests: "problem": "@ref" of a problem in this same
  answer (give that problem "ref": "short-name"), or the key of a problem already on the site. Not inside groups,
  no vars. The question text is optional.
- info: text only, no points, nothing to answer (shown as "i" in the list): a case description, data or rules for
  the questions right after it. Not inside groups; set shuffleQuestions false.
- written: a task solved on paper (section 11). diagram: a UML drawing task (section 12).
- web: write a whole web page (HTML, CSS, JavaScript), checked by tests in the browser (section 13).

=== 8. EXPLANATIONS (required for every question and every group part) ===
Students learn from these: Learning mode shows them from the start, Practice after answering, Exam in the review.
- "explanation": a worked solution, not a restatement of the answer. Use these labelled parts, in this order, each
  as its own paragraph (with markdown: "**What's asked:** …\\n\\n**Formula:** …"; without markdown: "What's asked: …\\n
  Formula: …"). Leave out parts that don't apply.
    What's asked: the task in one line, with the given values.
    Idea (optional): the key insight or which method applies, and why.
    Formula: the definition or formula used, with symbols explained.
    Numbers: the formula with the actual numbers put in.
    Steps (optional, instead of or after Numbers): numbered steps for traces, proofs, multi-step tasks.
    Answer: the result, rounded as the question asks, with units.
    Watch out: the typical mistake for this question and how to avoid it.
  Short theory questions may use only What's asked, Answer and Watch out. A group's own explanation uses
  "Setting:" (what is given) and "Plan:" (how the parts connect). At most 4000 characters.
- "why" on EVERY option of single_choice and multiple_choice: one or two sentences. For a correct option, why it is
  right; for a wrong one, the misconception that makes it look right and why it fails ("That's the average case,
  not the worst."). At most 1000 characters.
- "traps" on numeric questions, number blanks and written answers: the 1–3 most likely wrong results with a note
  on what went wrong: [{"answer": 16, "note": {"en": "That's (n − 1)²: the passes get shorter."}}]. With vars the
  answer is a formula: {"answer": "=1 - pbinom(k, n, p)", "note": …}. A trap must never equal the right answer (also
  not within the tolerance, for any drawn numbers); optional own "tolerance". Notes at most 1000 characters.
- Explanations may use {=…} and {?…|…|…} like any other text of a randomised question, so they show the drawn numbers.

=== 9. CONTENT BLOCKS (under the question text) ===
- {"type": "text", "text": {...}} more text; {"type": "code", "language": "c", "code": "..."} code to read (never
  empty; language name letters/digits only); {"type": "table", "table": {"en": "<table>...</table>"}} a table
  (plain table tags only); {"type": "math", "tex": "..."} a big centred formula (no $ signs).
- {"type": "drawio", "xml": "<mxGraphModel>...</mxGraphModel>", "caption": {...}} a diagram to read.
- {"type": "chart", "chart": {"kind": "distribution", "dist": "norm", "params": [0, 1], "shade": [{"from": 1.96}]}}
  a density (dist: norm, t, chisq, f, exp, unif, gamma, binom, pois, geom, nbinom, hyper; params in R's order;
  "show": "cdf" for F(x); up to two shaded intervals, a missing end is ±∞).
- R code blocks ({"type": "code", "language": "r", "code": "..."}) get a Run button.

=== 10. RANDOMISED NUMBERS (math and statistics: use them for every computational task) ===
Each attempt draws new numbers, so students can't memorise answers.
- "vars" on a question or a group (the parts share the group's vars):
  {"n": {"from": 10, "to": 30}, "p": {"from": 0.1, "to": 0.9, "step": 0.1}, "pA": {"pick": [0.02, 0.03, 0.05]},
   "row": {"pick": [[1, 2, 3], [2, 4, 1]]}, "x": "round(rnorm(21, 70, 4))", "q": "1 - p"}.
  A string is a formula in R syntax of other vars; it may draw random data. Names: a letter, then letters, digits, _.
- Functions: + - * / ^, choose, factorial, sqrt, exp, log, abs, round(x, 2), ceiling, floor, sum, mean, sd, var,
  median, max, min, length, quantile(x, p, type = 2), c(), seq, rep, ifelse, d/p/q for binom, pois, geom, nbinom,
  hyper, norm, exp, unif, gamma, chisq, t, f (lower.tail = FALSE works), rnorm/runif/rexp/rbinom/rpois/sample.
  Vectors index from 1: x[1]. R's meanings: pbinom(k, …) is P{X ≤ k}; geom and nbinom count failures.
- "where": ["pB < 1", "n * p > 5"]: the numbers are drawn again until every condition holds. Use it to avoid
  division by zero, impossible probabilities or answers that are too easy.
- In any text: {=n} the value, {=pbinom(2, n, p)#3} a formula rounded to 3 decimals, {=x} a whole vector
  ("68, 65, 72"). Inside LaTeX subscripts and other braces, add an extra pair: $V_{{=n}}$, $\\frac{{=a}}{{=b}}$.
  A {=…} must not contain other braces.
- Words that depend on the numbers: {?abs(t) > tc|so H₀ is rejected|so H₀ is not rejected}. The two texts can't
  contain braces, "|" or {=…}; keep them to plain words (write "the absolute value of t", not |t|).
- Numeric answers, number blanks, tolerances and trap answers can be formulas: "answer": "=1 - pbinom(2, n, p)".
  A formula or {=…} anywhere needs "vars" on its question (an empty {} is fine).
- Tolerances must accept rounding by hand: absolute 0.001 when the task says 3 decimals; 0.002–0.005 when Φ is
  read from a table with z rounded to 2 decimals; a percentage for large numbers.
- The validator draws every randomised question many times; every draw must give finite numbers and valid answers.
- Course conventions (FINKI probability and statistics): F(x) = P{X < x} (strict); the sample variance S² divides
  by n − 1; critical values have α to their RIGHT (z_α, t_α,n, χ²_α,n); standardise with the standard deviation, not
  the variance.

=== 11. WRITTEN TASKS (derivations, tests done by hand: what is solved on paper at the exam) ===
- {"type": "written", "question": {...}, "answers": [{"label": {"en": "t ="}, "answer": "=t", "tolerance":
  {"type": "absolute", "value": 0.01}, "points": 1, "traps": [...]}], "solution": [content blocks, step by step],
  "rubric": [{"text": {"en": "States H₀: μ = 70 and H₁: μ ≠ 70"}, "points": 1}, ...], "explanation": {...}}.
- "answers" (final numbers, checked automatically, at most 12) are optional; "solution" (at least one block) and the
  "rubric" (ticked by the student, 1–30 items) are required. Worth answers + rubric. Not in groups.
- Usually with "vars", so the solution's numbers ({=t#3}) match the drawn task. The rubric lists what a full
  solution contains (hypotheses, the statistic, the critical value, the decision), each worth its points.
- Exam-style R task: add "r": {"starter": "x <- c({=x})"} for an R panel (the student writes and runs R in the
  question); "answers" hold the numbers R prints (t, p-value, X-squared, an estimate), and the solution has the
  model R code as {"type": "code", "language": "r", "code": "..."}.

=== 12. DIAGRAMS (OOAID, UML; only when the notes ask for diagrams) ===
- {"type": "diagram", "kind": "use_case" | "class" | "activity" | "state" | "sequence" | "collaboration" |
  "implementation", "question": {...}, "solution": {"xml": "..."}, "checklist": [...]}. The student draws in draw.io
  and self-checks against "solution" with the "checklist" (1–60 items). Worth the checklist's points. Not in groups.
- "solution": {"xml": "<mxGraphModel><root><mxCell id=\\"0\\"/><mxCell id=\\"1\\" parent=\\"0\\"/>...</root></mxGraphModel>"}
  (uncompressed draw.io XML; vertices with geometry, edges with source/target; draw.io's UML styles: shape=umlActor,
  ellipse for use cases, swimlane for classes, endArrow=block;endFill=0 for inheritance, endArrow=diamondThin;endFill=1
  for composition, dashed=1 plus a "<<include>>" label for include).
- "checklist": [{"text": {"en": "Actor: Client"}, "points": 1, "check": ...}] where the optional check is
  {"element": "actor", "names": ["Client", "Customer"]}, {"link": {"from": ["Order"], "to": ["Item"], "type":
  "composition", "fromMult": ["1"], "toMult": ["1..*"]}} or {"text": ["placeOrder"]}.
- Skip diagram questions if you can't write the XML reliably.

=== 13. WEB PAGES (client-side web exam tasks: one HTML file with CSS and JavaScript) ===
- {"type": "web", "question": {...the task; name the page's labels and buttons exactly; describe how it should look...},
  "solution": "<!DOCTYPE html>... a whole, correct page ...", "starter": "..." (optional), "tests": [...], "rubric": [{"text": {...}, "points": 15}]} (rubric: what tests can't judge, like the
  look; the student ticks it). Worth the tests plus the rubric. Not inside groups, no vars.
- Every test runs on a fresh copy of the student's page: {"name": {...}, "points": 5, "steps": [...]}. Steps:
  {"fill": TARGET, "value": "text"}, {"select": TARGET, "value": "option text" or ["Дрон", "Drone"]},
  {"check": TARGET} (a radio button or checkbox, by its label), {"click": TARGET}, {"wait": 500} and {"expect": {...}}.
- TARGET is the visible text of a field's label or of a button: "Email", or alternatives ["Email", "Е-пошта"]
  (students write their own pages: list the likely labels); {"text": "Hire", "entry": -1} for a button inside the last
  added item; {"index": 0} for the first field when it has no label; {"selector": "#id"} only as a last resort.
- Items are what the page adds after clicks (table rows, list items, cards), numbered 0, 1, ... in order; -1 is the
  last. Expectations: {"message": true or false, "text": "..."} (after the last click an alert or new text appeared),
  {"added": 1} (items the last click added), {"entries": 2} (items on the page now), {"entry": -1, "contains": [...],
  "notContains": [...], "color": "green", "border": true, "removed": true, "under": "Used items"} (colors are families:
  red, orange, yellow, green, blue, purple, pink, gray, white, black, none; lightgreen is green), {"button": TARGET,
  "present": false} or {"button": TARGET, "disabled": true}, {"field": TARGET, "value": ""} ("" = the field was reset),
  {"counter": "Available teachers", "equals": 2} (the number after that text), {"text": "perfect", "present": true},
  {"visible": TARGET, "equals": false}.
- Pages with data, charts and animations (anime.js, Plotly): give the data the page fetches in "fetch":
  [{"url": ["api.example.com/items", "data.json"], "json": ...}] (a call whose address contains one of the "url"
  parts gets that answer, in the preview and in the tests; other addresses fail in the tests). Keep the data small:
  only the fields and items the task needs. Scripts from cdn.jsdelivr.net, cdnjs, unpkg and cdn.plot.ly load.
  {"click": "Mars"} also clicks any visible text (a card, a badge, a planet), not only buttons.
  {"random": [0.15, 0.5]}: the next Math.random() calls return these values (each 0 ≤ v < 1); write the exact formula
  in the task (Math.floor(Math.random() * 31) + 1 gets k from (k - 0.5) / 31).
  More expectations: {"order": ["Mercury", "Mars", "Venus"]} (these texts appear on the page in this order),
  {"animation": true} (something was animated since the last click), {"animation": "running"} (still moving now, after a
  {"wait"}: for effects that last seconds), {"chart": {"type": "bar", "x": ["A", "B"], "y": [3, 5], "ordered": false}}
  (a Plotly chart with this data; type bar, line, scatter, bubble, pie or any; pie uses "labels" and "values";
  "ordered": false accepts any order of the points; "tolerance" for numbers, default 0.001; "present": false = no such
  chart). The tests wait for the fetched data and for running animations (up to 2.5 s per step); {"wait"} at most 5000.
- One test per graded item of the task, with its points: first set up the situation (fill every field, click), then
  expect. Cover the limits (exactly the limit, one over it) and every rule; the solution must pass every test.

=== 14. ALGORITHMS BY HAND (artificial intelligence: search, game trees, constraint problems) ===
- {"type": "algorithm", "question": {...}, "points": 6, "task": {...}, "explanation": {...}}. The student answers on a
  drawing. Give ONLY the task: the drawing, the right answers and the step-by-step solution are computed from it, and
  the rules for ties are shown automatically. Never write the answers yourself. Points are shared equally between "asks".
  Not in groups. "question" says what to do in one or two sentences ("Run A* from S to G.").
- Search: {"engine": "search", "algorithm": "bfs" | "dfs" | "dls" | "ids" | "ucs" | "greedy" | "astar", "nodes":
  [{"id": "S", "h": 7}, ...], "edges": [{"from": "S", "to": "A", "cost": 1}, {"from": "A", "to": "B", "cost": 2,
  "oneWay": true}], "start": "S", "goals": ["G"], "asks": [...]}. asks: "expanded" (the order in which nodes are taken
  out), "path", "cost", "overestimates" (nodes where h isn't admissible). h is needed for greedy, astar and
  overestimates; cost for ucs and astar. "limit" for dls. Optional: "ties": "listed" (default: alphabetical), "dfs":
  "last" (a stack filled in order; default: the first neighbour first), "goalTest": "generated" (bfs stops when a goal
  is reached; default: when it is taken out). "search": "tree"
  when nodes may repeat (FINKI's midterms say "tree search"; not for dls and ids; use "oneWay" edges so it can't go in
  circles). 5–10 nodes are enough. Leave out x and y.
- Game tree: {"engine": "game", "tree": [[3, 12, 8], [2, 4, 6], [14, 5, 2]], "root": "max", "asks": [...]}. asks:
  "value", "move" (best first move), "values" (every inner node), "pruned" (what alpha-beta, left to right, never looks
  at). Nested lists, numbers are leaves. "strict": true cuts only at α > β.
- Constraints: {"engine": "csp", "variables": [{"id": "A", "domain": ["red", "green", "blue"]}, ...], "constraints":
  ["A != B", "X < Y + 2", "|Q1 - Q2| != 1", "all_different(A, B, C)", "D = red"], "assigned": {"A": "red"}, "method":
  "unary" (only conditions on one variable) | "forward" | "ac3", "asks": [...]}. asks: "domains" (what is left after the method; it must remove something), "next"
  (the next variable by MRV, then degree), "order" (its values, least constraining first), "solution" (any that works).
  Optional "mrvTies": "alphabetical" (default: by degree). Values made of a name and a number ("X1" = runway X, slot 1):
  "number(A1) < number(A2)", "name(A4) = Z".
- With "vars", h, cost and the leaves can be formulas ("cost": "=a", [["=x", 3], [2, "=y"]]).

=== 15. PROBLEMS ===
- Required: kind ("problem"), courseId, title, statement, difficulty (easy, medium, hard), allowed (any of c, cpp,
  java, python, or bash alone), timeLimitMs (e.g. 1000), memoryLimitMb (e.g. 128), tests, solution {"language", "code"}.
  Optional: ref, topicId, statementFormat, starter (code per language), languages, defaultLanguage.
- Read from standard input, print to standard output. A clear statement with the input and output format.
- Write the statement in Markdown and set "statementFormat": "markdown": ### headings for sections (Classes, Input,
  Output), - bullet lists (e.g. one per method), \`inline code\` for names, signatures and messages, fenced code blocks
  for longer code, and | tables | when comparing things. No HTML: "<" is shown as typed (\`Map<String, Integer>\` is fine).
  Don't repeat the examples in the statement: the visible tests are shown under it as examples.
- At least 5 tests covering edge cases (smallest input, equal values, negatives, the largest size); mark all but one
  or two "hidden": true. Inputs and outputs end with a newline.
- "solution" must pass every test exactly (it is run before the problem can be sent for review).
- Shell script problems (operating systems courses, only when the notes use bash): "allowed": ["bash"]; the solution is
  a script (language "bash"). It starts in an empty folder as "../script.sh" with the test's files in it, has the usual
  tools (grep, sed, awk, sort, uniq, cut, tr, find, wc, bc, ps…), no network and no root. Its exit code only counts when
  a test has "exitCode". Don't rely on the date, process ids, or the order of find.
- AI and machine learning problems (search with searching_framework, CSP with python-constraint, scikit-learn, pygad):
  "allowed": ["python"] and "environment": "ml". It is Python 3.8 (no match, no int | None) with numpy 1.24, pandas 2.0
  and scikit-learn 1.3. Datasets go in "files" as CSV. Always set random_state, and print rounded numbers: the output
  must be the same on every run.
- Files and arguments (any language, only when the task needs them). The problem's "files": [{"name": "data.txt",
  "content": "..."}] are there in every test and shown to students. A test may also have: "args": "source 10" (shell
  quoting), "files" (only for this test; "mode": "640" sets permissions), "setup" (bash that runs first: mkdir, chmod…),
  "after" (bash that runs after the program; its output is added to the program's, e.g. "cat statistics.txt"),
  "exitCode": 1, "outputFiles": [{"name": "out.txt", "content": "..."}] (files the program must make). With an
  "exitCode" or "outputFiles", "output" may be "" (then what is printed isn't compared). Names are relative, with
  letters, digits, spaces and . _ - only. Students see all of this for visible tests and none of it for hidden ones.
- R problems with checks (statistics courses, only when the notes use R): "allowed": ["r"], no "tests"; instead
  "checks", run on the variables the student's R code made:
  {"same": "m", "message": {"en": "m is the mean of x"}} (same value as the solution's m; any R expression, e.g.
  "fit$p.value"; optional "tolerance", relative, default 1e-6), {"expect": "length(s) == 500", "message": {...}} (an R
  condition that must be TRUE; .ref$name is the solution's variable), {"plots": 1, "message": {...}} (draws a plot).
  Name every variable the checks use in the statement ("store the mean in \`m\`"). Give data in "starter"
  ({"r": "x <- c(...)"}) or in a hidden "setup". Random numbers are the same for the student and the solution
  ("seed", default 2026). The "solution" (language "r") must pass every check. Use base R, stats, stats4 (mle) and
  BSDA (z.test) only.

=== 16. CHECKLIST (go through it for every item before answering) ===
[ ] The whole answer is one valid JSON object {"items": [...]}; strings escaped as in section 1.
[ ] courseId and topicId are from the list below; category is one of the five.
[ ] Every text has every language in "languages"; defaultLanguage is in languages.
[ ] single_choice has exactly one correct option; options, items, bank words and choices are all different.
[ ] Every select answer is among its choices; every matching answer is in the bank; correctOrder uses the items.
[ ] Every [[n]] of a code_completion template has a blank and every blank has its [[n]].
[ ] Every numeric answer is correct (recompute it) and has a tolerance that accepts honest rounding.
[ ] Every question and group part has an explanation in the worked layout; every choice option has a "why";
    numeric answers have 1–3 traps, none equal to the right answer.
[ ] Every {=…}, {?…} and "=…" formula is in a question with "vars"; every name it uses is defined; extra braces
    around placeholders inside LaTeX braces; no braces or "|" inside {?…|…|…} texts.
[ ] No HTML outside table blocks (a web question's solution and starter are code, not text); no images or links;
    LaTeX only with "math": true.
[ ] Groups contain only simple question types; code, info, written, diagram and web questions are not in groups.
[ ] Problems: at least 5 tests, the solution passes all of them, the code question points at its "@ref".
[ ] Web questions: every test has at least one expect step; the solution passes every test; labels and button
    texts in the tests are the ones the task names; every address the solution fetches has a "fetch" answer.

Courses:
${s}

Example (one problem and one quiz that uses it; it passes every check):
${JSON.stringify({items:[Lt,$t]},null,1)}

My notes:
`}const qt=s=>{const n=s.title;if(typeof n=="string")return n;if(n&&typeof n=="object")return Object.values(n).find(r=>typeof r=="string"&&r)};function Pt(s){const n=s.replace(/^\uFEFF/,"").replace(/```(?:json)?/gi,"").trim();try{return JSON.parse(n)}catch{}const r=[n.indexOf("{"),n.indexOf("[")].filter(_=>_>=0);if(!r.length)return null;const a=Math.min(...r),i=Math.max(n.lastIndexOf("}"),n.lastIndexOf("]"));if(i<=a)return null;try{return JSON.parse(n.slice(a,i+1))}catch{return null}}function Dt(s,n){const r=s&&typeof s=="object"&&!Array.isArray(s)?s:null,a=Array.isArray(s)?s:r&&Array.isArray(r.items)?r.items:r&&Array.isArray(r.quizzes)?r.quizzes:r&&Array.isArray(r.problems)?r.problems:[s];return a.every(i=>i!==null&&typeof i=="object"&&!Array.isArray(i))?a.map(i=>({kind:i.kind??(Array.isArray(i.tests)||Array.isArray(i.checks)?"problem":Array.isArray(i.questions)?"quiz":n),...i})):null}const Ut=/^[a-z0-9]+(-[a-z0-9]+)*$/,ye=s=>`p-import-${s}`;function jt(s,n,r){const{kind:a,ref:i,..._}=s,g=a==="problem"?"problem":"quiz",A=g==="problem"&&typeof i=="string"?i:void 0,E=[];g==="problem"&&i!==void 0&&(typeof i!="string"||!Ut.test(i))&&E.push(t("CREATOR_IMPORT_BAD_REF")),g==="quiz"&&Array.isArray(_.questions)&&(_.questions=_.questions.map(w=>{if(w?.type!=="code"||typeof w.problem!="string"||!w.problem.startsWith("@"))return w;const h=w.problem.slice(1);return r.has(h)||E.push(t("CREATOR_IMPORT_MISSING_REF",{ref:h})),{...w,problem:ye(h)}}));const y=g==="quiz"?{formatVersion:1,key:"new",revision:1,date:new Date().toISOString().slice(0,10),..._}:{formatVersion:1,key:"p-new",revision:1,date:new Date().toISOString().slice(0,10),..._};let I;return a!=="quiz"&&a!=="problem"?I=[t("CREATOR_IMPORT_BAD_KIND")]:g==="quiz"?I=Y(y).errors.slice(0,6).map(w=>{const h=ae(w);return h.where?`${h.where}: ${h.message}`:h.message}):I=bt(y).errors.slice(0,6).map(wt),{kind:g,ref:A,draft:y,title:qt(y)||t("HOME_UNTITLED"),errors:[...E,...I],source:n}}function Wt(s,n){let r=[],a=!0,i=!1;const _=e("section",{class:`${c.card} p-4 space-y-3`,"data-section":"ai-import"}),g=e("input",{type:"file",accept:".json,application/json",multiple:!0,class:"hidden","data-input":"ai-import"}),A=e("div",{class:"space-y-1 text-sm","data-import":"report"}),E=e("textarea",{class:`${c.input} min-h-[7rem] font-mono text-xs`,rows:5,"data-input":"ai-paste",placeholder:t("CREATOR_AI_PASTE_PLACEHOLDER"),"aria-label":t("CREATOR_AI_PASTE")}),y=h=>{r=[];const f=[],R=[];for(const{name:d,text:x}of h){const p=Pt(x),M=p===null?null:Dt(p,s);M?R.push(...M.map(v=>({item:v,name:d}))):f.push(`${d}: ${t("CREATOR_IMPORT_BAD_FILE")}`)}const b=new Set(R.filter(({item:d})=>d.kind==="problem"&&typeof d.ref=="string").map(({item:d})=>d.ref));r=R.map(({item:d,name:x})=>jt(d,x,b)),r.length>X&&(f.push(t("CREATOR_IMPORT_TOO_MANY",{n:X})),r=r.slice(0,X)),$(A,f.map(d=>e("p",{class:"text-destructive"},d))),w()};g.addEventListener("change",async()=>{const h=await Promise.all(Array.from(g.files??[]).map(async f=>({name:f.name,text:await f.text()})));g.value="",y(h)});async function I(h){i=!0,w();const f=crypto.randomUUID(),R=[];let b=0;const d=r.filter(v=>!v.errors.length),x=[...d.filter(v=>v.kind==="problem"),...d.filter(v=>v.kind==="quiz")],p=new Map,M=[];for(const v of x){let S=v.draft;if(v.kind==="quiz"){if(S.questions.find(m=>m?.type==="code"&&typeof m.problem=="string"&&m.problem.startsWith("p-import-")&&!p.has(m.problem))){R.push(e("p",{class:"text-destructive","data-ok":"false"},`✗ ${v.title} — ${t("CREATOR_IMPORT_REF_FAILED")}`));continue}S={...S,questions:S.questions.map(m=>m?.type==="code"&&p.has(m.problem)?{...m,problem:p.get(m.problem)}:m)}}try{const q=await C.create(S,v.kind,{batch:f,anonymous:!a});v.ref&&p.set(ye(v.ref),q.key);const m=e("p",{"data-ok":"true"},`✓ ${v.title} — ${t("CREATOR_IMPORT_CREATED")}`);M.push({item:v,id:q.id,line:m}),R.push(m),b++}catch(q){const m=q instanceof P&&q.code==="too_many_quizzes"?t("CREATOR_IMPORT_LIMIT"):q instanceof P?`${t("CREATOR_ACTION_FAILED")} (${q.status} ${q.code})`:t("CREATOR_IMPORT_OFFLINE");R.push(e("p",{class:"text-destructive","data-ok":"false"},`✗ ${v.title} — ${m}`))}$(A,e("p",{class:"text-sm text-muted-foreground"},t("CREATOR_IMPORT_WORKING")),R)}if(h)for(const{item:v,id:S,line:q}of M){let m;try{await C.submit(S),m=t("CREATOR_IMPORT_SENT")}catch(G){m=G instanceof ge?t("CREATOR_IMPORT_NOT_SENT_INVALID"):G instanceof P&&G.code==="too_many_pending"?t("CREATOR_IMPORT_NOT_SENT_LIMIT"):t("CREATOR_IMPORT_NOT_SENT")}q.textContent=`✓ ${v.title} — ${m}`,$(A,e("p",{class:"text-sm text-muted-foreground"},t("CREATOR_IMPORT_WORKING")),R)}i=!1,r=[],$(A,e("p",{class:"font-semibold text-foreground"},t("CREATOR_AI_IMPORT_DONE",{ok:b,total:d.length})),R),w(),n()}function w(){const h=r.filter(f=>!f.errors.length).length;$(_,e("div",{class:"flex flex-wrap items-start justify-between gap-3"},e("div",{class:"min-w-0"},e("h2",{class:c.heading},t("CREATOR_AI_IMPORT")),e("p",{class:`${c.hint} mt-1`},t("CREATOR_AI_IMPORT_HINT",{n:X}))),e("div",{class:"flex flex-wrap gap-2"},e("button",{type:"button",class:c.button,"data-action":"copy-prompt",onclick:async()=>{try{await navigator.clipboard.writeText(Mt()),V(t("CREATOR_AI_PROMPT_COPIED"),"info")}catch{V(t("CREATOR_ACTION_FAILED"),"error")}}},t("CREATOR_AI_PROMPT")),e("button",{type:"button",class:c.button,disabled:i,"data-action":"choose-import",onclick:()=>g.click()},t("CREATOR_AI_CHOOSE")),g)),e("div",{class:"space-y-2"},E,e("button",{type:"button",class:c.button,disabled:i,"data-action":"check-paste",onclick:()=>{E.value.trim()&&y([{name:t("CREATOR_AI_PASTED"),text:E.value}])}},t("CREATOR_AI_CHECK"))),r.length?e("ul",{class:"divide-y divide-border rounded-lg border border-border","data-list":"import-preview"},r.map(f=>e("li",{class:"px-3 py-2 text-sm","data-import-item":f.kind,"data-valid":String(!f.errors.length)},e("div",{class:"flex flex-wrap items-center gap-2"},e("span",{class:"rounded-full border border-border px-2 py-0.5 text-xs font-semibold"},t(f.kind==="problem"?"HOME_KIND_PROBLEM":"HOME_KIND_QUIZ")),e("span",{class:"font-medium text-foreground"},f.title),e("span",{class:"text-xs text-muted-foreground"},f.source),e("span",{class:`ml-auto text-xs font-semibold ${f.errors.length?"text-destructive":"text-emerald-600 dark:text-emerald-400"}`},f.errors.length?t("CREATOR_IMPORT_HAS_ERRORS"):t("CREATOR_IMPORT_READY"))),f.errors.length?e("ul",{class:"list-disc pl-6 mt-1 text-muted-foreground"},f.errors.map(R=>e("li",null,R))):null))):null,r.length?e("div",{class:"flex flex-wrap items-center gap-3"},F(t("CREATOR_SHOW_NAME"),a,f=>a=f),e("button",{type:"button",class:c.button,disabled:i||!h,"data-action":"import-drafts",onclick:()=>{I(!1)}},t("CREATOR_IMPORT_AS_DRAFTS",{n:h})),e("button",{type:"button",class:c.primary,disabled:i||!h,"data-action":"import-send",onclick:()=>{I(!0)}},t("CREATOR_IMPORT_AND_SEND",{n:h}))):null,A)}return w(),_}const Z=document.getElementById("creator-root");let se=null;const Ee=["all","draft","pending","rejected","live"],Re={quiz:{scope:"mine",status:"all",q:"",offset:0},problem:{scope:"mine",status:"all",q:"",offset:0}};let H=null,U=0;const Bt=s=>new Date(s).toLocaleDateString(he(),{year:"numeric",month:"short",day:"numeric"}),Gt=s=>new Date(s).toLocaleString(he(),{dateStyle:"medium",timeStyle:"short"});function de(){const s=J();return s?.isAdmin===!0||(s?.roles??[]).some(n=>n.role==="course_editor")}const zt=()=>{const s=J();return s?.isAdmin===!0||(s?.roles??[]).some(n=>n.role==="course_editor"||n.role==="course_reviewer")};function re(s,n,...r){return e("div",{class:`${c.card} p-8 text-center space-y-3 max-w-xl mx-auto`},e("h2",{class:"text-xl font-semibold text-foreground"},s),e("p",{class:"text-sm text-muted-foreground"},n),r.length?e("div",{class:"flex justify-center gap-2 pt-2"},r):null)}function xe(){$(Z,re(t("CREATOR_LOGIN_TITLE"),t("CREATOR_LOGIN_TEXT"),e("button",{type:"button",class:c.primary,"data-action":"login",onclick:async()=>{await et()||V(t("ACCOUNT_UNAVAILABLE"),"error")}},t("ACCOUNT_LOGIN_DISCORD"))))}function Ft(s){if(s instanceof P&&s.status===401)return xe();const n=s instanceof P&&(s.status===404||s.status===403);$(Z,re(n?t("CREATOR_NOT_FOUND"):t("CREATOR_LOAD_FAILED"),n?t("CREATOR_NOT_FOUND_TEXT"):t("ACCOUNT_UNAVAILABLE"),e("a",{class:c.button,href:"#/"},t("CREATOR_MY_QUIZZES"))))}function Ht(s){let n=null;try{n=sessionStorage.getItem(be)}catch{}n?.startsWith("creator:#/")?location.hash=n.slice(8):n?.startsWith("#/")?location.href=`./admin.html${n}`:location.hash=s==="problem"?"#/problems":"#/"}function ve(){try{sessionStorage.setItem(be,`creator:${location.hash||"#/"}`)}catch{}}function Te(s,...n){const r=H??[],a=g=>r.filter(A=>A.kind===g).length,i=(g,A,E,y)=>e("li",{class:"shrink-0"},e("a",{href:A,"data-nav":g,"aria-current":g===s?"page":null,class:`flex items-center justify-between gap-3 rounded-md px-3 h-10 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${g===s?"bg-primary text-primary-foreground":"text-foreground hover:bg-muted"}`},E,y)),_=(g,A)=>e("span",{class:`text-xs ${A?"opacity-85":"text-muted-foreground"}`},String(g));$(Z,e("div",{class:"grid gap-6 md:grid-cols-[13rem_minmax(0,1fr)] items-start"},e("nav",{"aria-label":t("CREATOR_NAV"),class:"min-w-0 md:sticky md:top-4"},e("ul",{class:"flex md:flex-col gap-1 overflow-x-auto pb-2 md:pb-0 -mx-1 px-1"},i("quizzes","#/",t("CREATOR_NAV_QUIZZES"),_(a("quiz"),s==="quizzes")),i("problems","#/problems",t("CREATOR_NAV_PROBLEMS"),_(a("problem"),s==="problems")),i("messages","#/messages",t("CREATOR_NAV_MESSAGES"),U>0?e("span",{class:`${c.badge} ${s==="messages"?"border-primary-foreground/40":"border-primary/40 text-primary"}`,"data-unread":U},t("CREATOR_UNREAD",{n:U})):null),zt()?[e("li",{class:"hidden md:block h-px bg-border my-2","aria-hidden":"true"}),e("li",{class:"shrink-0"},e("a",{href:"./admin.html","data-tab":"admin",class:"flex items-center rounded-md px-3 h-10 text-sm font-medium whitespace-nowrap text-muted-foreground hover:bg-muted hover:text-foreground"},`${t("ADMIN_TITLE")} ↗`))]:null)),e("div",{class:"min-w-0 space-y-4","data-page":s},n)))}async function Vt(){try{U=(await C.messages()).unread}catch{U=0}}function ue(s,n,r){const a=t(s.kind==="problem"?"PROBLEM_UNTITLED":"CREATOR_UNTITLED"),i=!n&&s.status==="rejected"&&s.reviewNote?s.reviewNote:null;return e("li",{class:"flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3","data-quiz":s.id,"data-kind":s.kind},e("div",{class:"flex-1 min-w-[14rem]"},e("a",{href:`#/edit/${s.id}`,onclick:n?ve:void 0,class:`font-semibold hover:underline ${s.title?"text-foreground":"text-muted-foreground italic"}`},s.title||a),e("p",{class:"text-xs text-muted-foreground mt-0.5"},[s.courseId?`${s.courseId} · ${fe(s.courseId)}`:null,n&&s.author?t("SELECTION_BY_AUTHOR",{name:s.author}):null].filter(Boolean).join(" — ")),i?e("p",{class:"text-xs text-destructive mt-1 line-clamp-2 whitespace-pre-wrap"},`“${i}”`):null),we(s),e("span",{class:"text-xs text-muted-foreground w-28 shrink-0"},Bt(s.updatedAt)),e("div",{class:"flex items-center gap-2"},r))}function Kt(s,n,r){const a=Re[s];return e("div",{class:"flex flex-wrap gap-2",role:"group","aria-label":t("ADMIN_FILTER_STATUS")},Ee.map(i=>{const _=a.status===i,g=n?.[i];return e("button",{type:"button","data-status-filter":i,"aria-pressed":String(_),class:`inline-flex items-center gap-1.5 h-8 px-3 rounded-full border text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${_?"bg-foreground text-background border-transparent":"bg-background text-foreground border-border hover:bg-muted"}`,onclick:()=>r(i)},t(`CREATOR_FILTER_${i.toUpperCase()}`),g!==void 0?e("span",{class:_?"opacity-80":"text-muted-foreground"},`· ${g}`):null)}))}const pe=(s,n)=>n==="all"?!0:n==="live"?s.live:s.status===n;async function me(s){const n=Re[s];n.scope==="others"&&!de()&&(n.scope="mine"),H=await C.list(),await Vt();const r=e("div",{"data-list-box":""});let a=!1;const i=async b=>{if(!a){a=!0,b.currentTarget.disabled=!0;try{const d=tt(),x=ne.includes(d)?d:"en",p=await C.create(s==="problem"?Rt(x):xt(),s);location.hash=`#/edit/${p.id}`}catch(d){V(d instanceof P&&d.code==="too_many_quizzes"?t("CREATOR_TOO_MANY_QUIZZES"):t("CREATOR_ACTION_FAILED"),"error"),a=!1,b.currentTarget?.removeAttribute("disabled")}}},_=b=>async()=>{if(window.confirm(b.live?t("CREATOR_DELETE_LIVE_CONFIRM"):t("CREATOR_DELETE_CONFIRM")))try{await C.remove(b.id),H=await C.list(),w(),I()}catch{V(t("CREATOR_ACTION_FAILED"),"error")}},g=e("input",{type:"search",class:`${c.input} sm:max-w-xs`,value:n.q,placeholder:t(s==="problem"?"CREATOR_SEARCH_PROBLEMS":"CREATOR_SEARCH_QUIZZES"),"aria-label":t(s==="problem"?"CREATOR_SEARCH_PROBLEMS":"CREATOR_SEARCH_QUIZZES"),"data-search":""});let A;g.addEventListener("input",()=>{window.clearTimeout(A),A=window.setTimeout(()=>{n.q=g.value.trim(),n.offset=0,f()},n.scope==="mine"?0:300)});const E=e("div"),y=e("div",{class:"flex flex-wrap items-center justify-between gap-3"});function I(){const b=(H??[]).filter(p=>p.kind===s),d=(p,M)=>e("button",{type:"button",role:"tab","aria-selected":String(n.scope===p),"data-scope":p,class:`h-10 px-4 text-sm border-b-2 -mb-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${n.scope===p?"border-primary text-foreground font-semibold":"border-transparent text-muted-foreground hover:text-foreground font-medium"}`,onclick:()=>{n.scope=p,n.status="all",n.offset=0,I(),f()}},M);$(E,de()?e("div",{class:"flex gap-1 border-b border-border",role:"tablist","aria-label":t("CREATOR_WHOSE")},d("mine",t("CREATOR_SCOPE_MINE",{n:b.length})),d("others",t(J()?.isAdmin?"CREATOR_SCOPE_EVERYONE":"CREATOR_SCOPE_COURSES"))):null);const x=n.scope==="mine"?Object.fromEntries(Ee.map(p=>[p,b.filter(M=>pe(M,p)).length])):null;$(y,Kt(s,x,p=>{n.status=p,n.offset=0,I(),f()}),g)}function w(){const b=n.q.toLowerCase(),d=(H??[]).filter(p=>p.kind===s),x=d.filter(p=>pe(p,n.status)&&(!b||`${p.title} ${p.courseId} ${fe(p.courseId)}`.toLowerCase().includes(b)));$(r,d.length===0?re(t(s==="problem"?"CREATOR_PROBLEMS_EMPTY_TITLE":"CREATOR_EMPTY_TITLE"),t(s==="problem"?"CREATOR_PROBLEMS_EMPTY_TEXT":"CREATOR_EMPTY_TEXT")):x.length===0?e("p",{class:`${c.card} p-6 text-sm text-muted-foreground text-center`,"data-empty":""},t("ADMIN_CONTENT_NONE")):e("ul",{class:`${c.card} divide-y divide-border`,"data-list":"mine"},x.map(p=>ue(p,!1,[e("a",{class:c.button,href:`#/edit/${p.id}`},p.status==="pending"?t("CREATOR_VIEW"):t("CREATOR_EDIT")),e("button",{type:"button",class:c.danger,"aria-label":t("CREATOR_DELETE_NAMED",{title:p.title||"—"}),"data-action":"delete",onclick:_(p)},t("CREATOR_DELETE"))]))))}async function h(){$(r,e("p",{class:"text-sm text-muted-foreground py-6 text-center"},t("CREATOR_LOADING")));try{const b=n.status==="all"?void 0:n.status,d=await Et.content({others:"1",kind:s,status:b,q:n.q||void 0,offset:n.offset});$(r,d.items.length===0?e("p",{class:`${c.card} p-6 text-sm text-muted-foreground text-center`,"data-empty":""},t("ADMIN_CONTENT_NONE")):e("ul",{class:`${c.card} divide-y divide-border`,"data-list":"others"},d.items.map(x=>ue(x,!0,[e("a",{class:c.button,href:`#/edit/${x.id}`,onclick:ve},t("CREATOR_EDIT"))]))),d.total>d.pageSize?e("div",{class:"flex items-center justify-between gap-3 pt-3"},e("p",{class:"text-sm text-muted-foreground"},t("ADMIN_RANGE",{from:Math.min(d.total,d.offset+1),to:Math.min(d.total,d.offset+d.pageSize),total:d.total})),e("div",{class:"flex gap-2"},e("button",{type:"button",class:c.button,disabled:d.offset===0,onclick:()=>{n.offset=Math.max(0,d.offset-d.pageSize),f()}},t("ADMIN_PREVIOUS")),e("button",{type:"button",class:c.button,disabled:d.offset+d.pageSize>=d.total,onclick:()=>{n.offset=d.offset+d.pageSize,f()}},t("ADMIN_NEXT")))):null)}catch{$(r,e("p",{class:"text-sm text-destructive"},t("CREATOR_ACTION_FAILED")))}}const f=()=>n.scope==="mine"?Promise.resolve(w()):h(),R=e("div",{hidden:!0,"data-import-box":""});Te(s==="problem"?"problems":"quizzes",e("div",{class:"flex flex-wrap items-end justify-between gap-3"},e("div",null,e("h1",{class:"text-2xl font-bold text-foreground"},t(s==="problem"?"CREATOR_NAV_PROBLEMS":"CREATOR_NAV_QUIZZES")),e("p",{class:"text-sm text-muted-foreground mt-1"},t(s==="problem"?"CREATOR_PROBLEMS_HINT":"CREATOR_MY_QUIZZES_HINT"))),e("div",{class:"flex flex-wrap gap-2"},e("button",{type:"button",class:c.button,"data-action":"show-import","aria-expanded":"false",onclick:b=>{const d=R.hidden;R.hidden=!d,b.currentTarget.setAttribute("aria-expanded",String(d)),d&&!R.childElementCount&&R.append(Wt(s,()=>{f()}))}},t("CREATOR_AI_IMPORT")),s==="problem"?e("button",{type:"button",class:c.primary,"data-action":"new-problem",onclick:i},`+ ${t("CREATOR_NEW_PROBLEM")}`):e("button",{type:"button",class:c.primary,"data-action":"new-quiz",onclick:i},`+ ${t("CREATOR_NEW_QUIZ")}`))),R,E,y,r),I(),await f()}const Qt={edited:"text-foreground",rejected:"text-destructive",published:"text-success",unpublished:"text-destructive"};async function Yt(){H??=await C.list();const{messages:s,unread:n}=await C.messages();U=n,Te("messages",e("div",null,e("h1",{class:"text-2xl font-bold text-foreground"},t("CREATOR_NAV_MESSAGES")),e("p",{class:"text-sm text-muted-foreground mt-1"},t("CREATOR_MESSAGES_HINT"))),s.length===0?e("p",{class:`${c.card} p-6 text-sm text-muted-foreground text-center`,"data-empty":""},t("CREATOR_MESSAGES_NONE")):e("ul",{class:"space-y-3","data-list":"messages"},s.map(r=>{const a=t(r.quizKind==="problem"?"CREATOR_KIND_PROBLEM":"CREATOR_KIND_QUIZ").toLowerCase(),i=r.from??t("HISTORY_UNKNOWN_USER");return e("li",{class:`${c.card} p-4 space-y-2 ${r.read?"":"border-primary/50 shadow-[inset_3px_0_0_var(--primary)]"}`,"data-message":r.kind,"data-read":String(r.read)},e("div",{class:"flex flex-wrap items-start justify-between gap-2"},e("p",{class:`text-sm font-medium ${Qt[r.kind]}`},t(`CREATOR_MESSAGE_${r.kind.toUpperCase()}`,{name:i,what:a,title:r.quizTitle||t("CREATOR_UNTITLED"),n:r.publishedRevision??""})),e("span",{class:"text-xs text-muted-foreground"},Gt(r.createdAt))),r.note?e("blockquote",{class:"text-sm text-foreground border-l-2 border-border pl-3 whitespace-pre-wrap"},r.note):null,e("div",{class:"flex flex-wrap items-center gap-3"},r.quizId?e("a",{class:c.button,href:`#/edit/${r.quizId}`},t(r.kind==="edited"?"CREATOR_MESSAGE_SEE_CHANGES":"CREATOR_MESSAGE_OPEN")):null,r.kind==="published"?e("a",{class:c.link,href:r.quizKind==="problem"?`./code.html#/p/${r.quizKey}`:`./selection.html?quiz=${encodeURIComponent(r.quizKey)}`,target:"_blank",rel:"noopener"},t("ADMIN_OPEN_LIVE")):null,r.dm==="failed"?e("span",{class:"text-xs text-muted-foreground"},t("CREATOR_MESSAGE_DM_FAILED")):null))}))),U>0&&(await C.readMessages().catch(()=>{}),U=0,document.querySelector("[data-unread]")?.remove())}async function ie(){if(se){const n=se;se=null,await n()}if(!J())return xe();const s=location.hash.replace(/^#\/?/,"");$(Z,e("p",{class:"text-sm text-muted-foreground py-10 text-center"},t("CREATOR_LOADING")));try{const n=s.match(/^edit\/([0-9a-f-]{36})$/);if(n){const r=await C.get(n[1]),i={root:Z,notify:V,close:()=>{r.mine?location.hash=r.kind==="problem"?"#/problems":"#/":Ht(r.kind)},reload:()=>{ie()}};se=r.kind==="problem"?await yt(i,r):await St(i,r)}else s==="review"?location.replace("./admin.html#/review"):s==="problems"?await me("problem"):s==="messages"?await Yt():await me("quiz")}catch(n){Ft(n)}window.scrollTo(0,0)}await Ze;await Je();window.addEventListener("hashchange",()=>{ie()});ie();st("view",{page:"creator"});
