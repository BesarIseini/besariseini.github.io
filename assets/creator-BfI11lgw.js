import{n as Xe,e as Z,h as e,m as L,t,c as d,f as W,o as Je,d as F,s as Q,p as Ze,L as et,A as P,b as V,j as tt,k as nt,l as at,a as st,g as ge}from"./accountUi-DHv38K7U.js";import{t as ot}from"./analytics-7759yr1P.js";import{c as be}from"./courseNameById-MKdKM48-.js";import{A as ae,G as rt,H as it,J as lt,K as dt,M as ee,N as se,O as ct,P as ut,S as ht,C as pt,T as mt,U as Y,I as ye,V as ft,i as C,W as gt,X as bt,Y as yt,Z as wt,$ as xt,j as vt,a0 as Et,R as we,a as Rt,a1 as At,a2 as Tt}from"./problemEditor-DjiHfeym.js";import{c as _t,b as Ot,u as kt}from"./Courses-9J25TPr0.js";import{c as Ct}from"./universities-B8MTWXua.js";import{d as It}from"./worked-oRtc3u3H.js";import{s as xe}from"./status-CbyFhHJe.js";import"./rView-Cze4eKrI.js";import"./markdown-D-VPar6v.js";import"./htmlGuard-D4kNHmgS.js";import"./QuestionType-GMYEEhKN.js";import"./fingerprint-nkW4V9ot.js";const St=1200,Nt="seishub-preview-quiz",te=n=>et.find(a=>a.code===n)?.nativeLabel??n.toUpperCase();async function $t(n,a){const i=await Xe(),s=a.quiz;let r=a;const h=Z()?.isAdmin===!0,E=a.mine;s.languages=(s.languages??[s.defaultLanguage??"en"]).filter(o=>ae.includes(o)),s.languages.length||(s.languages=["en"]),s.languages.includes(s.defaultLanguage)||(s.defaultLanguage=s.languages[0]),s.questions??=[];let v=s.defaultLanguage;It(n.root,()=>s.math===!0),rt();let x="settings",I="",w=null,f="saved",g,R=null,y=!1;const c=()=>!a.canEdit||r.status==="pending"&&!a.canFix,A=a.source==="repo",p=it({meta:()=>r,mine:E||A,canEdit:a.canEdit,notify:n.notify}),M=e("span",{class:"text-xs text-muted-foreground","data-save-state":"saved"}),T=()=>{M.dataset.saveState=f,M.textContent=t(`CREATOR_SAVE_${f.toUpperCase()}`),M.className=`text-xs ${f==="error"?"text-destructive font-medium":"text-muted-foreground"}`};async function S(){if(window.clearTimeout(g),R&&await R,f!=="dirty"&&f!=="error")return;f="saving",T();const o=JSON.stringify(s);R=C.save(r.id,JSON.parse(o)).then(l=>{const u=l.status!==r.status;r=l,f=JSON.stringify(s)===o?"saved":"dirty",f==="dirty"&&q(),u&&$()}).catch(l=>{f="error",l instanceof P&&l.code==="too_large"?n.notify(t("CREATOR_TOO_LARGE"),"error"):l instanceof P&&l.code==="pending"&&n.notify(t("CREATOR_LOCKED"),"error")}).finally(()=>{R=null,T()}),await R}function q(){window.clearTimeout(g),g=window.setTimeout(()=>{S()},St)}function m(){c()||(p.touched(),f="dirty",T(),q())}const G=o=>{p.untold&&o.preventDefault(),(f==="dirty"||f==="saving"||f==="error")&&(S(),o.preventDefault())};window.addEventListener("beforeunload",G);const ce=()=>({lang:v,courseId:s.courseId,usedProblems:()=>s.questions.filter(o=>o.type==="code"&&o.problem).map(o=>o.problem),defaultLanguage:s.defaultLanguage,readOnly:c(),changed:m,rerender:()=>{m(),$()},notify:n.notify});function K(o,l=[]){w={errors:o,warnings:l};const u=o.map(se).find(k=>k.question!==null);u&&u.question!==null&&(x=u.question),$(),document.getElementById("creator-issues")?.scrollIntoView({behavior:"smooth",block:"start"})}async function z(o){if(!y){y=!0,$();try{await o()}catch(l){l instanceof ye?K(l.issues):l instanceof P&&l.code==="too_many_pending"?n.notify(t("CREATOR_TOO_MANY_PENDING"),"error"):l instanceof P&&(l.status===401||l.status===403)?n.notify(t("ACCOUNT_SESSION_EXPIRED"),"error"):n.notify(t("CREATOR_ACTION_FAILED"),"error")}finally{y=!1,$()}}}const Oe=()=>{const o=Y(s,A);return K(o.errors,o.warnings),o.errors.length||n.notify(t("CREATOR_CHECK_OK")),o};function ke(){const o=Y(s,A);if(!o.canPreview){K(o.errors,o.warnings),n.notify(t("CREATOR_PREVIEW_BLOCKED"),"error");return}localStorage.setItem(Nt,JSON.stringify(s)),localStorage.setItem("parameters",JSON.stringify({quizKey:s.key,quizPath:"preview",quizRevision:1,quizId:-1,nrOfQuestions:s.questions.length,shuffleQuestions:!1,shuffleAnswers:!0,selectedMode:"exam",selectedLanguage:v})),localStorage.setItem("state","starting"),window.open("./index.html","_blank","noopener")}const Ce=o=>z(async()=>{const l=Y(s,A);if(l.errors.length)return K(l.errors,l.warnings);if(await S(),f==="error")throw new Error("save failed");r=await C.submit(r.id),o?(r=await C.approve(r.id),n.notify(t("CREATOR_PUBLISHED"))):n.notify(t("CREATOR_SUBMITTED")),w=null}),Ie=()=>z(async()=>{r=await C.withdraw(r.id)}),Se=()=>z(async()=>{await S(),r=await C.approve(r.id),n.notify(t("CREATOR_APPROVED")),w=null});function Ne(o){return z(async()=>{await S(),r=await C.reject(r.id,o),n.notify(t("CREATOR_SENT_BACK")),n.close()})}const $e=()=>mt({meta:r,current:()=>s,lang:v,canRestore:!c(),beforeRestore:S,onRestored:()=>n.reload(),notify:n.notify});function Le(){const o=e("a",{href:URL.createObjectURL(new Blob([JSON.stringify(s,null,2)+`
`],{type:"application/json"})),download:`${s.key}.json`});o.click(),URL.revokeObjectURL(o.href)}function ue(o,l,u){const k=v===s.defaultLanguage?"":ee(s[l],s.defaultLanguage),N={class:u?d.textarea:d.input,value:ee(s[l],v),placeholder:k,disabled:c(),maxlength:l==="title"?120:500,"data-field":l,oninput:j=>{const _=j.target;/[<>]/.test(_.value)&&(_.value=_.value.replace(/[<>]/g,"")),ft(s,l,v,_.value,s.defaultLanguage),m()}};return W(o,u?e("textarea",{...N,rows:2}):e("input",{...N,type:"text"}))}function Me(){const o=c(),l=s.languages;return e("section",{class:`${d.card} p-6 space-y-4`},e("h2",{class:d.heading},t("CREATOR_DETAILS")),ue(t("CREATOR_TITLE"),"title",!1),ue(t("CREATOR_DESCRIPTION"),"description",!0),e("div",{class:"grid gap-4 sm:grid-cols-3"},W(t("CREATOR_COURSE"),Q(Ct(s.courseId),s.courseId,u=>{s.courseId=u,_t.topics.get(u)?.has(s.topicId)||delete s.topicId,m(),$()},o)),W(t("CREATOR_TOPIC"),Q(ht(s.courseId,t("CREATOR_TOPIC_NONE")),s.topicId??"",u=>{u?s.topicId=u:delete s.topicId,m()},o)),W(t("CREATOR_CATEGORY"),Q(pt.map(u=>({value:u,label:Ze(i,`SELECTION_${u.toUpperCase()}`)})),s.category,u=>{s.category=u,m()},o))),qe(),e("div",{class:"grid gap-4 sm:grid-cols-2"},e("div",null,e("span",{class:d.label},t("CREATOR_LANGUAGES")),e("div",{class:"flex flex-wrap gap-4"},ae.map(u=>F(te(u),l.includes(u),k=>{k?s.languages=ae.filter(N=>N===u||l.includes(N)):l.length>1&&(s.languages=l.filter(N=>N!==u)),s.languages.includes(s.defaultLanguage)||(s.defaultLanguage=s.languages[0]),s.languages.includes(v)||(v=s.defaultLanguage),m(),$()},o))),e("p",{class:d.hint},t("CREATOR_LANGUAGES_HINT"))),l.length>1?W(t("CREATOR_DEFAULT_LANGUAGE"),Q(l.map(u=>({value:u,label:te(u)})),s.defaultLanguage,u=>{s.defaultLanguage=u,m(),$()},o),t("CREATOR_DEFAULT_LANGUAGE_HINT")):null),e("div",{class:"flex flex-wrap items-end gap-x-6 gap-y-3"},W(t("CREATOR_TIME_LIMIT"),Je(Math.round((s.duration??0)/60),u=>{s.duration=Math.max(0,Math.min(360,Math.round(u)))*60,m()},{min:0,max:360,step:1,disabled:o}),void 0,"w-40"),e("div",{class:"h-9 flex items-center"},F(t("CREATOR_TIMED"),s.timed===!0,u=>{s.timed=u,m()},o)),e("div",{class:"h-9 flex items-center"},F(t("CREATOR_SHUFFLE"),s.shuffleQuestions===!0,u=>{s.shuffleQuestions=u,m()},o)),e("div",{class:"h-9 flex items-center","data-quiz-math":""},F(t("CREATOR_MATH"),s.math===!0,u=>{u?s.math=!0:delete s.math,m()},o)),e("div",{class:"h-9 flex items-center","data-quiz-markdown":""},F(t("CREATOR_MARKDOWN"),s.markdown===!0,u=>{u?s.markdown=!0:delete s.markdown,m()},o))),E&&!A?ut(r):null,e("p",{class:d.hint},t("CREATOR_TIME_LIMIT_HINT")),e("p",{class:d.hint},t("CREATOR_MATH_HINT_QUIZ")),e("p",{class:d.hint},t("CREATOR_MARKDOWN_HINT")))}function qe(){const o=[{value:"",label:t("CREATOR_ACCESS_DEFAULT")},{value:"everyone",label:t("ACCESS_EVERYONE")},{value:"login",label:t("ACCESS_LOGIN")}],l=a.accessOverride,u=c();return e("div",{class:"space-y-1","data-quiz-access":""},W(t("CREATOR_ACCESS"),Q(o,s.access??"",k=>{k==="everyone"||k==="login"?s.access=k:delete s.access,m()},u),t("CREATOR_ACCESS_HINT"),"max-w-xs"),l?e("p",{class:"text-sm text-foreground","data-access-override":l},t("CREATOR_ACCESS_OVERRIDDEN",{access:t(l==="login"?"ACCESS_LOGIN":"ACCESS_EVERYONE")})):null)}function Pe(){const o=s.languages;return o.length<2?null:e("div",{class:"flex flex-wrap items-center gap-3","data-language-switch":""},e("span",{class:"text-sm text-muted-foreground"},t("CREATOR_EDITING_LANGUAGE")),e("div",{class:"inline-flex rounded-md border border-border overflow-hidden"},o.map(l=>e("button",{type:"button","data-lang":l,class:`px-3 h-8 text-sm font-medium transition-colors ${l===v?"bg-primary text-primary-foreground":"bg-background text-foreground hover:bg-muted"}`,onclick:()=>{v=l,$()}},te(l)))),v!==s.defaultLanguage?e("span",{class:d.hint},t("CREATOR_TRANSLATING_HINT",{language:te(s.defaultLanguage)})):null)}function De(){return new Set((w?.errors??[]).map(o=>se(o).question).filter(o=>o!==null))}function B(o){x=o,$(),document.querySelector("[data-pane]")?.scrollIntoView({behavior:"smooth",block:"start"})}function Ue(){const o=s.questions,l=De(),u=I.trim().toLowerCase(),k=(_,O,D,Qe,Ye)=>{const oe=x===_;return e("li",null,e("button",{type:"button",...Ye,"aria-current":oe?"true":null,class:`w-full flex items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${oe?"bg-primary/10 text-foreground shadow-[inset_3px_0_0_var(--primary)]":"text-foreground hover:bg-muted"}`,onclick:()=>B(_)},O,e("span",{class:`flex-1 min-w-0 truncate ${oe?"font-semibold":""}`},D),Qe))},N=(_,O,D)=>e("span",{class:`flex h-6 min-w-6 px-1 shrink-0 items-center justify-center rounded-md text-xs font-semibold ${D?"bg-primary text-primary-foreground":O?"bg-[color-mix(in_oklch,var(--destructive)_15%,transparent)] text-destructive":"bg-muted text-foreground"}`},_),j=o.map((_,O)=>({q:_,index:O,summary:lt(_,v,s.defaultLanguage)})).filter(({summary:_,index:O})=>!u||_.toLowerCase().includes(u)||String(O+1)===u);return e("nav",{"aria-label":t("CREATOR_OUTLINE"),class:`${d.card} p-2 flex flex-col gap-1 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)]`,"data-outline":""},e("ul",{class:"space-y-0.5"},k("settings",e("span",{class:"flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-muted text-xs","aria-hidden":"true"},"⚙︎"),t("CREATOR_SETTINGS"),null,{"data-outline-item":"settings"})),e("div",{class:"h-px bg-border my-1"}),o.length>8?e("input",{type:"search",class:`${d.input} h-8 text-[13px]`,value:I,placeholder:t("CREATOR_FIND_QUESTION"),"aria-label":t("CREATOR_FIND_QUESTION"),"data-outline-filter":"",oninput:_=>{I=_.target.value;const O=_.target.selectionStart;$();const D=document.querySelector("[data-outline-filter]");D?.focus(),O!==null&&D?.setSelectionRange(O,O)}}):null,e("ul",{class:"space-y-0.5 overflow-y-auto min-h-0 max-h-72 lg:max-h-none","data-outline-list":""},j.map(({q:_,index:O,summary:D})=>k(O,N(O+1,l.has(O),x===O),D||t("CREATOR_QUESTION_EMPTY"),e("span",{class:`text-[11px] shrink-0 ${l.has(O)?"text-destructive font-semibold":"text-muted-foreground"}`},t(`QTYPE_ABBR_${String(_.type).toUpperCase()}`)),{"data-outline-item":O,"data-toggle-question":O}))),u&&!j.length?e("p",{class:"px-2.5 py-2 text-xs text-muted-foreground"},t("CREATOR_FIND_NONE")):null,e("button",{type:"button",class:`${d.primary} mt-1`,disabled:c()||o.length>=200,"data-action":"add-question",onclick:()=>B("add")},`+ ${t("CREATOR_ADD_QUESTION")}`),e("p",{class:"px-2.5 pt-1 text-xs text-muted-foreground"},t("CREATOR_OUTLINE_TOTAL",{n:o.filter(_=>_.type!=="info").length,points:o.reduce((_,O)=>_+Lt(O),0)})))}function Be(o){const l=s.questions,u=l[o],k=c(),N=j=>()=>{l.splice(j,0,l.splice(o,1)[0]),x=j,m(),$()};return e("div",{class:"space-y-4"},e("section",{class:`${d.card} overflow-hidden`,"data-question":o,"data-pane":""},e("div",{class:"flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-border"},e("h2",{class:d.heading},t("CREATOR_QUESTION_N_OF",{n:o+1,total:l.length})),e("div",{class:"flex items-center gap-1"},e("button",{type:"button",class:d.small,title:t("CREATOR_MOVE_UP"),"aria-label":t("CREATOR_MOVE_UP"),disabled:k||o===0,onclick:N(o-1)},"↑"),e("button",{type:"button",class:d.small,title:t("CREATOR_MOVE_DOWN"),"aria-label":t("CREATOR_MOVE_DOWN"),disabled:k||o===l.length-1,onclick:N(o+1)},"↓"),e("button",{type:"button",class:d.small,title:t("CREATOR_DUPLICATE"),"aria-label":t("CREATOR_DUPLICATE"),disabled:k||l.length>=200,onclick:()=>{l.splice(o+1,0,yt(u)),x=o+1,m(),$()}},"⧉"),e("button",{type:"button",class:d.small,title:t("CREATOR_REMOVE"),"aria-label":t("CREATOR_REMOVE"),"data-remove-question":o,disabled:k,onclick:()=>{window.confirm(t("CREATOR_REMOVE_QUESTION_CONFIRM"))&&(l.splice(o,1),x=l.length?Math.min(o,l.length-1):"settings",m(),$())}},"✕"))),e("div",{class:"px-5 py-5"},wt(ce(),u))),e("div",{class:"flex justify-between gap-3"},o>0?e("button",{type:"button",class:d.button,"data-action":"previous-question",onclick:()=>B(o-1)},`← ${t("CREATOR_QUESTION_N",{n:o})}`):e("span"),o<l.length-1?e("button",{type:"button",class:d.button,"data-action":"next-question",onclick:()=>B(o+1)},`${t("CREATOR_QUESTION_N",{n:o+2})} →`):e("button",{type:"button",class:d.button,disabled:c()||l.length>=200,onclick:()=>B("add")},`+ ${t("CREATOR_ADD_QUESTION")}`)))}function je(){if(!w)return null;const o=(u,k)=>{const N=se(u);return e("li",null,e("button",{type:"button",class:"text-left text-sm hover:underline",onclick:()=>{B(N.question===null?"settings":N.question)}},e("span",{class:`font-medium ${k?"text-warning":"text-destructive"}`},`${N.where}: `),e("span",{class:"text-foreground"},N.message)))};if(!w.errors.length&&!w.warnings.length)return e("section",{id:"creator-issues",class:"rounded-xl border border-success/40 bg-[color-mix(in_oklch,var(--success)_10%,transparent)] p-4 text-sm text-success font-medium"},t("CREATOR_CHECK_OK"));const l=w.warnings.slice(0,8);return e("section",{id:"creator-issues",class:`${d.card} p-4 space-y-3`},w.errors.length?[e("h3",{class:"text-sm font-semibold text-destructive"},t("CREATOR_ISSUES_TITLE",{n:w.errors.length})),e("ul",{class:"space-y-1.5 list-disc pl-5","data-issues":"errors"},w.errors.slice(0,50).map(u=>o(u,!1)))]:e("p",{class:"text-sm font-medium text-success"},t("CREATOR_CHECK_OK")),l.length?[e("h3",{class:"text-sm font-semibold text-warning"},t("CREATOR_WARNINGS_TITLE",{n:w.warnings.length})),e("ul",{class:"space-y-1.5 list-disc pl-5","data-issues":"warnings"},l.map(u=>o(u,!0)))]:null)}function We(){return r.status==="pending"&&E&&!a.canFix?e("div",{class:"rounded-xl border border-warning/40 bg-[color-mix(in_oklch,var(--warning)_10%,transparent)] p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"pending"},e("p",{class:"text-sm text-foreground"},t("CREATOR_BANNER_PENDING")),e("button",{type:"button",class:d.button,disabled:y,"data-action":"withdraw",onclick:Ie},t("CREATOR_WITHDRAW"))):r.status==="rejected"&&r.reviewNote?e("div",{class:"rounded-xl border border-destructive/40 bg-[color-mix(in_oklch,var(--destructive)_8%,transparent)] p-4 space-y-1","data-banner":"rejected"},e("p",{class:"text-sm font-semibold text-destructive"},t("CREATOR_BANNER_REJECTED")),e("p",{class:"text-sm text-foreground whitespace-pre-wrap"},r.reviewNote)):r.live&&r.status!=="approved"?e("div",{class:"rounded-xl border border-border bg-muted/40 p-4 text-sm text-foreground","data-banner":"live"},t("CREATOR_BANNER_LIVE_EDIT")):null}const Ge=()=>z(async()=>{const o=Y(s,A);if(o.errors.length)return K(o.errors,o.warnings);if(await S(),f==="error")throw new Error("save failed");r=await C.publishRepo(r.id),w=null,n.notify(t("CREATOR_REPO_PUBLISHED"))}),ze=()=>z(async()=>{window.confirm(t("CREATOR_REPO_DISCARD_CONFIRM"))&&(await C.remove(r.id),n.notify(t("CREATOR_REPO_DISCARDED")),n.close())});function Fe(){return A?e("div",{class:"rounded-xl border border-primary/40 bg-[color-mix(in_oklch,var(--primary)_6%,transparent)] p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"repo"},e("div",{class:"space-y-1"},e("p",{class:"text-sm font-semibold text-foreground"},t("CREATOR_REPO_TITLE")),e("p",{class:"text-sm text-foreground"},t(r.live?"CREATOR_REPO_LIVE":"CREATOR_REPO_TEXT")," ",e("code",{class:d.mono},`public/${a.repoPath??""}`))),a.canFix||h?e("button",{type:"button",class:d.danger,disabled:y,"data-action":"discard-repo",onclick:()=>{ze()}},t("CREATOR_REPO_DISCARD")):null):null}function He(){return!a.canReview||r.status!=="pending"||E&&!h?null:dt({meta:r,busy:y,hint:t("CREATOR_REVIEW_HINT"),collab:p,notify:n.notify,approve:()=>{Se()},reject:o=>{Ne(o)}})}function Ve(){const o=E&&(r.status==="draft"||r.status==="rejected");return e("div",{class:"sticky top-0 z-30 -mx-4 px-4 py-3 bg-background/95 backdrop-blur border-b border-border flex flex-wrap items-center gap-3"},e("button",{type:"button",class:d.button,"data-action":"back",onclick:async()=>{p.confirmLeave()&&(await S(),n.close())}},`← ${t("CREATOR_BACK")}`),e("div",{class:"flex-1 min-w-[12rem] flex flex-wrap items-center gap-x-3 gap-y-1"},e("span",{class:"truncate font-semibold text-foreground"},ee(s.title,v)||ee(s.title,s.defaultLanguage)||t("CREATOR_UNTITLED")),xe(r),M),e("div",{class:"flex flex-wrap items-center gap-2"},h?e("button",{type:"button",class:d.button,"data-action":"download",onclick:Le},t("CREATOR_DOWNLOAD")):null,e("button",{type:"button",class:d.button,disabled:y,"data-action":"history",onclick:()=>{$e()}},t("HISTORY_BUTTON")),e("button",{type:"button",class:d.button,disabled:y,"data-action":"check",onclick:Oe},t("CREATOR_CHECK")),e("button",{type:"button",class:d.button,disabled:y,"data-action":"preview",onclick:ke},t("CREATOR_PREVIEW")),o?e("button",{type:"button",class:d.primary,disabled:y,"data-action":"submit",onclick:()=>{Ce(h)}},h?t("CREATOR_PUBLISH"):t("CREATOR_SUBMIT")):null,A&&a.canFix&&r.status!=="approved"?e("button",{type:"button",class:d.primary,disabled:y,"data-action":"publish-repo",onclick:()=>{Ge()}},t("CREATOR_REPO_PUBLISH")):null))}function Ke(){const o=s.questions,l=()=>ct(ce(),t("CREATOR_ADD_QUESTION_TITLE"),bt,u=>{o.push(gt(u,s.defaultLanguage)),x=o.length-1,I="",m(),$()});return x!=="settings"&&x!=="add"&&!o[x]&&(x="settings"),x==="add"?e("div",{"data-pane":"add"},l()):x==="settings"?e("div",{class:"space-y-4","data-pane":"settings"},Me(),o.length?e("div",{class:"flex justify-end"},e("button",{type:"button",class:d.button,onclick:()=>B(0)},`${t("CREATOR_QUESTION_N",{n:1})} →`)):c()?null:l()):Be(x)}function $(){L(n.root,Ve(),e("div",{class:"space-y-6 pt-6"},p.banner(),Fe(),We(),He(),je(),Pe(),e("div",{class:"grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] items-start"},Ue(),e("div",{class:"min-w-0"},Ke())))),T()}return $(),async()=>{window.removeEventListener("beforeunload",G),await S()}}function Lt(n){return n.type==="info"?0:n.type==="diagram"?(n.checklist??[]).reduce((a,i)=>a+(Number(i.points)||0),0):n.type==="group"?(n.questions??[]).reduce((a,i)=>a+(Number(i.points)||0),0):n.type==="written"?[...n.answers??[],...n.rubric??[]].reduce((a,i)=>a+(Number(i.points)||0),0):n.type==="web"?[...n.tests??[],...n.rubric??[]].reduce((a,i)=>a+(Number(i.points)||0),0):Number(n.points)||0}const Mt={kind:"problem",ref:"sum-pairs",courseId:"APS",topicId:"sorting",difficulty:"easy",title:{en:"Pairs with a given sum"},statementFormat:"markdown",statement:{en:"Count the pairs of positions `i < j` with `a[i] + a[j] = k`.\n\n### Input\n- the first line: `n` and `k`\n- the second line: `n` integers\n\n### Output\nThe number of pairs."},languages:["en"],defaultLanguage:"en",allowed:["c","cpp","java","python"],timeLimitMs:1e3,memoryLimitMb:128,starter:{c:`#include <stdio.h>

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
`}},qt={kind:"quiz",courseId:"APS",topicId:"sorting",category:"Midterm",title:{en:"Sorting: midterm practice"},description:{en:"Running times, stability, tracing and one coding task."},languages:["en"],defaultLanguage:"en",duration:1800,timed:!0,shuffleQuestions:!1,math:!0,markdown:!0,tags:["sorting","complexity"],questions:[{type:"single_choice",question:{en:"What is the worst-case running time of quicksort?"},points:1,negativePoints:.25,explanation:{en:`**What's asked:** the worst case of quicksort.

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

**Watch out:** if the code always swaps (even an element with itself), it would count 3.`},traps:[{answer:3,note:{en:"That counts every pass; 3 and 5 are already in place, so they aren't swapped."}}]},{type:"short_text",question:{en:"Write the array after the first pass (numbers separated by spaces)."},points:1,answers:{en:["1 3 5 8"]},mistakes:0,explanation:{en:"**Answer:** the minimum 1 swaps with the first element 8: `1 3 5 8`."}}]},{type:"code",question:{en:"Solve the problem below; the points are the share of tests passed."},points:5,problem:"@sum-pairs"}]},Pt=`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>li.urgent { background: lightgreen; }</style>
</head>
<body>
<label for="task">Task</label> <input id="task">
<label><input type="checkbox" id="urgent"> Urgent</label>
<button id="add">Add</button>
<p>Tasks: <span id="count">0</span></p>
<ul id="list"></ul>
<script>
document.getElementById("add").addEventListener("click", function () {
    const field = document.getElementById("task");
    if (field.value.trim() === "") { alert("Enter a task"); return; }
    const item = document.createElement("li");
    item.textContent = field.value;
    if (document.getElementById("urgent").checked) item.className = "urgent";
    document.getElementById("list").appendChild(item);
    document.getElementById("count").textContent = document.querySelectorAll("#list li").length;
    field.value = "";
    document.getElementById("urgent").checked = false;
});
<\/script>
</body>
</html>
`,Dt='<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><mxCell id="c1" value="Customer" style="swimlane;fontStyle=1;startSize=26;html=1;" vertex="1" parent="1"><mxGeometry x="40" y="40" width="140" height="60" as="geometry"/></mxCell><mxCell id="c2" value="Order" style="swimlane;fontStyle=1;startSize=26;html=1;" vertex="1" parent="1"><mxGeometry x="300" y="40" width="140" height="60" as="geometry"/></mxCell><mxCell id="c3" value="Item" style="swimlane;fontStyle=1;startSize=26;html=1;" vertex="1" parent="1"><mxGeometry x="300" y="200" width="140" height="60" as="geometry"/></mxCell><mxCell id="e1" style="endArrow=none;html=1;" edge="1" parent="1" source="c1" target="c2"><mxGeometry relative="1" as="geometry"/></mxCell><mxCell id="e1a" value="1" style="edgeLabel;html=1;" vertex="1" connectable="0" parent="e1"><mxGeometry x="-0.8" y="10" relative="1" as="geometry"/></mxCell><mxCell id="e1b" value="0..*" style="edgeLabel;html=1;" vertex="1" connectable="0" parent="e1"><mxGeometry x="0.8" y="10" relative="1" as="geometry"/></mxCell><mxCell id="e2" style="startArrow=diamondThin;startFill=1;startSize=14;endArrow=none;html=1;" edge="1" parent="1" source="c2" target="c3"><mxGeometry relative="1" as="geometry"/></mxCell></root></mxGraphModel>',re={textBefore:"",textAfter:""},Ut={kind:"quiz",courseId:"APS",category:"Exam",title:{en:"The other question types"},description:{en:"One short example of each."},languages:["en"],defaultLanguage:"en",duration:5400,timed:!1,shuffleQuestions:!1,math:!0,markdown:!0,tags:["example"],questions:[{type:"info",question:{en:"The next question is about a machine that breaks down on a working day with probability 0.2, independently of the other days."}},{type:"fill_in_the_blanks",question:{en:"$X$ is the number of breakdowns in two days. Fill in its distribution law (2 decimals or a fraction)."},points:3,fixedOrder:!0,layout:"tableN|0,1,2|P",tableN:{rows:1,columns:3},blanks:[{type:"number",...re,answer:.64,tolerance:{type:"absolute",value:.001}},{type:"number",...re,answer:.32,tolerance:{type:"absolute",value:.001},traps:[{answer:.16,note:{en:"That's only one order: the breakdown can be on the first or on the second day, so multiply by 2."}}]},{type:"number",...re,answer:.04,tolerance:{type:"absolute",value:.001}}],explanation:{en:`**What's asked:** the law of $X \\sim B(2, 0.2)$.

**Formula:** $P\\{X = k\\} = \\binom{2}{k} 0.2^k \\cdot 0.8^{2-k}$.

**Numbers:** $0.8^2 = 0.64$; $2 \\cdot 0.2 \\cdot 0.8 = 0.32$; $0.2^2 = 0.04$.

**Watch out:** the three probabilities must add up to 1.`}},{type:"fill_in_the_blanks",question:{en:"What is the worst-case time of each operation? ($n$ elements)"},points:2,layout:"tableVoneEnd-Operation,Time",blanks:[{type:"select",textBefore:{en:"Insert into a binary heap"},textAfter:"",answer:{en:"O(log n)"},choices:[{en:"O(1)"},{en:"O(log n)"},{en:"O(n)"}]},{type:"select",textBefore:{en:"Search in an unsorted array"},textAfter:"",answer:{en:"O(n)"},choices:[{en:"O(1)"},{en:"O(log n)"},{en:"O(n)"}]}],explanation:{en:"**Answer:** the heap moves an element up at most one level per step, and it has about $\\log_2 n$ levels; an unsorted array has to be read to the end when the element isn't there."}},{type:"single_choice",question:{en:"The chart shows $f$. What is $\\lim_{x \\to \\infty} f(x)$?"},points:1,content:[{type:"chart",chart:{kind:"function",functions:[{expr:"2 + 3/x",name:"f"}],xMin:1,xMax:20,yMin:0,yMax:6,xLabel:"x"}}],explanation:{en:`**Idea:** read where the curve settles for large $x$.

**Answer:** 2.

**Watch out:** the curve never reaches 2; the limit only says what it gets close to.`},options:[{text:{en:"2"},correct:!0,why:{en:"The curve gets as close to 2 as we like."}},{text:{en:"0"},correct:!1,why:{en:"That's the limit of the part $3/x$ alone."}},{text:{en:"5"},correct:!1,why:{en:"That's $f(1)$, the left end of the chart."}}]},{type:"written",question:{en:"A sample of 16 measurements has mean {=m} and standard deviation {=s}. Test $H_0: \\mu = 70$ against $H_1: \\mu \\ne 70$ at $\\alpha = 0.05$."},vars:{m:{from:71,to:76,step:.5},s:{from:3,to:6,step:.5},t:"(m - 70)/(s/4)",tc:"qt(0.975, 15)"},answers:[{label:{en:"t ="},answer:"=t",tolerance:{type:"absolute",value:.01},points:2,traps:[{answer:"=(m - 70)/s",note:{en:"Divide by $s/\\sqrt{n}$, not by $s$."}}]}],solution:[{type:"text",text:{en:"$\\sigma$ isn't known, so the statistic is $t = \\frac{\\bar x - \\mu_0}{s/\\sqrt n}$ with $n - 1 = 15$ degrees of freedom."}},{type:"math",tex:"t = \\frac{{=m} - 70}{{=s}/\\sqrt{16}} = {=t#3}"},{type:"chart",chart:{kind:"distribution",dist:"t",params:[15],shade:[{to:"=-tc"},{from:"=tc"}],xMin:-6,xMax:6},caption:{en:"The critical region"}},{type:"text",text:{en:"$t_{0.025, 15} = {=tc#3}$, and {?abs(t) > tc|the statistic is in the critical region, so the null hypothesis is rejected|the statistic is not in the critical region, so the null hypothesis is not rejected}."}}],rubric:[{text:{en:"States both hypotheses"},points:1},{text:{en:"Uses the t distribution with 15 degrees of freedom"},points:1},{text:{en:"Compares with the critical value and concludes in words"},points:2}],explanation:{en:`**What's asked:** a two-sided test of a mean with unknown $\\sigma$.

**Watch out:** two-sided means $\\alpha/2$ on each side.`}},{type:"algorithm",question:{en:"Run A* from S to G."},points:4,task:{engine:"search",algorithm:"astar",nodes:[{id:"S",h:5},{id:"A",h:4},{id:"B",h:2},{id:"G",h:0}],edges:[{from:"S",to:"A",cost:1},{from:"S",to:"B",cost:4},{from:"A",to:"B",cost:2},{from:"B",to:"G",cost:2}],start:"S",goals:["G"],asks:["expanded","path","cost"]},explanation:{en:`**Idea:** always take out the node with the smallest $f = g + h$.

**Watch out:** B is reached twice: 4 directly, but only 3 through A.`}},{type:"diagram",kind:"class",question:{en:"Draw the class diagram: a customer places any number of orders, every order belongs to one customer, and an order is made of items that don't exist without it."},solution:{xml:Dt},checklist:[{text:{en:"Class Customer"},points:1,check:{element:"class",names:["Customer"]}},{text:{en:"Class Order"},points:1,check:{element:"class",names:["Order"]}},{text:{en:"Class Item"},points:1,check:{element:"class",names:["Item","OrderItem"]}},{text:{en:"Customer 1 to 0..* Order"},points:1,check:{link:{from:["Customer"],to:["Order"],fromMult:["1"],toMult:["0..*","*"]}}},{text:{en:"Composition from Order to Item"},points:2,check:{link:{from:["Order"],to:["Item","OrderItem"],type:"composition"}}}],explanation:{en:`**Idea:** "don't exist without it" means composition: a filled diamond at Order.

**Watch out:** aggregation (an empty diamond) would let items live on their own.`}},{type:"web",question:{en:`Make a to-do page with a text field **Task**, a checkbox **Urgent** and a button **Add**.

- **Add** puts the task at the end of a list, empties the field and unticks the checkbox.
- Urgent tasks have a green background.
- With an empty field nothing is added and a message is shown.
- The page always shows **Tasks: n**, the number of tasks.`},solution:Pt,tests:[{name:{en:"Adds a task and empties the field"},points:3,steps:[{fill:"Task",value:"Learn sorting"},{click:"Add"},{expect:{added:1}},{expect:{entry:-1,contains:["Learn sorting"]}},{expect:{field:"Task",value:""}}]},{name:{en:"Urgent tasks are green"},points:2,steps:[{fill:"Task",value:"Submit the lab"},{check:"Urgent"},{click:"Add"},{expect:{entry:-1,color:"green"}}]},{name:{en:"An empty task isn't added"},points:2,steps:[{click:"Add"},{expect:{message:!0}},{expect:{entries:0}}]},{name:{en:"Counts the tasks"},points:1,steps:[{fill:"Task",value:"One"},{click:"Add"},{fill:"Task",value:"Two"},{click:"Add"},{expect:{counter:"Tasks:",equals:2}}]}],rubric:[{text:{en:"The page is clear and easy to read"},points:2}],explanation:{en:"**Steps:** read the field in the button's click handler; stop if it is empty; otherwise make an `li`, add it to the list, update the counter and empty the field.\n\n**Watch out:** `trim()` the text, or a few spaces count as a task."}}]},Bt=[{kind:"problem",courseId:"APS",topicId:"sorting",difficulty:"medium",title:{en:"Closest pair of numbers"},statementFormat:"markdown",statement:{en:`Find the smallest difference between two of the given numbers.

### Input
- the first line: \`n\` (2 ≤ n ≤ 100 000)
- the second line: \`n\` integers between -10^9 and 10^9

### Output
The smallest \`|a[i] - a[j]|\` for \`i ≠ j\`.

Comparing every pair is too slow for the largest tests.`},languages:["en"],defaultLanguage:"en",allowed:["c","cpp","java","python"],timeLimitMs:1e3,memoryLimitMb:128,generators:[{language:"python",code:`import random
n, seed = map(int, input().split())
random.seed(seed)
print(n)
print(*random.sample(range(-10**9, 10**9), n))
`}],tests:[{input:`4
10 3 7 20
`,output:`3
`,hidden:!1},{input:`2
-5 5
`,output:`10
`,hidden:!0},{input:`3
4 9 4
`,output:`0
`,hidden:!0},{input:`3
-1000000000 0 1000000000
`,output:`1000000000
`,hidden:!0},{generator:0,args:"100000 7"}],solution:{language:"python",code:`n = int(input())
a = sorted(map(int, input().split()))
print(min(a[i + 1] - a[i] for i in range(n - 1)))
`}},{kind:"problem",courseId:"APS",difficulty:"easy",title:{en:"Students who passed"},statementFormat:"markdown",statement:{en:"The file `students.txt` has a student per line: index, name and points, separated by a space. The script gets one argument, the points needed to pass.\n\nPrint the names of the students who passed, sorted alphabetically. Without an argument, print `No limit given` and end with exit code 1."},languages:["en"],defaultLanguage:"en",allowed:["bash"],timeLimitMs:1e3,memoryLimitMb:64,files:[{name:"students.txt",content:`211001 Marko 80
211002 Ana 45
211003 Bojana 50
`}],tests:[{input:"",args:"50",output:`Bojana
Marko
`,hidden:!1},{input:"",args:"46",output:`Bojana
Marko
`,hidden:!0},{input:"",args:"80",output:`Marko
`,hidden:!0},{input:"",args:"30",files:[{name:"students.txt",content:`1 Zoran 30
2 Elena 29
3 Arta 31
`}],output:`Arta
Zoran
`,hidden:!0},{input:"",output:`No limit given
`,exitCode:1,hidden:!0}],solution:{language:"bash",code:`if [ $# -lt 1 ]; then
    echo "No limit given"
    exit 1
fi
awk -v limit="$1" '$3 >= limit {print $2}' students.txt | sort
`}},{kind:"problem",courseId:"M3",topicId:"working-with-r",difficulty:"easy",title:{en:"Mean and a simulated sample"},statementFormat:"markdown",statement:{en:"The vector `x` is given.\n\n1. Store its mean in `m` and its standard deviation in `s`.\n2. Store 500 random values from the normal distribution with that mean and standard deviation in `y`.\n3. Draw a histogram of `y`."},languages:["en"],defaultLanguage:"en",allowed:["r"],timeLimitMs:2e3,memoryLimitMb:256,starter:{r:`x <- c(68, 71, 74, 70, 77)
`},checks:[{same:"m",message:{en:"m is the mean of x"}},{same:"s",message:{en:"s is the standard deviation of x"}},{expect:"length(y) == 500 && abs(mean(y) - .ref$m) < 1",message:{en:"y has 500 values from that distribution"}},{plots:1,message:{en:"draws a histogram"}}],solution:{language:"r",code:`x <- c(68, 71, 74, 70, 77)
m <- mean(x)
s <- sd(x)
y <- rnorm(500, m, s)
hist(y)
`}}];function jt(n){const a=n.taughtAt.length?`, taught at ${n.taughtAt.join(" and ")}`:"",i=r=>r.toLowerCase().replace(/[^a-z0-9]+/g,""),s=n.topics.map(r=>i(r.id)===i(r.title)?r.id:`${r.id} (${r.title})`);return`- ${n.id} (${n.name}${a})${s.length?`: ${s.join(", ")}`:": no topics, leave topicId out"}`}function ie(n){const a=["questions","tests","checks","files","generators"],i=s=>`{${Object.entries(s).map(([r,b])=>a.includes(r)&&Array.isArray(b)?`"${r}": [
  ${b.map(h=>JSON.stringify(h)).join(`,
  `)}
 ]`:`"${r}": ${JSON.stringify(b)}`).join(`,
 `)}}`;return`{"items": [
${n.map(i).join(`,
`)}
]}`}function Wt(n,a){return`You are making study material for SeisHub, a quiz site for university students (mostly FINKI, the Faculty of
Computer Science and Engineering in Skopje), from the notes I give at the end (or in the files I attach). Your answer
is imported by a program and checked by a strict validator, so the format rules below are exact: a field that isn't
described here is an error. Read everything before you start, then my wishes and notes at the very end.

=== 1. OUTPUT ===
- Answer with ONE JSON object and nothing else: {"items": [ ... ]}, inside ONE \`\`\`json code block (outside a code
  block, chats swallow backslashes, * and $, and the import fails). If you can create files, a .json file is even
  better. No explanations around it, no comments, no trailing commas, nothing left out with "...", straight double
  quotes only (never “ ”). At most ${a} items.
- Each item is a quiz ("kind": "quiz") or a programming problem with tests ("kind": "problem").
- Inside JSON strings: write a newline as \\n (never a real line break), a quote as \\", and EVERY backslash twice.
  This is the most common mistake: \\frac, \\times, \\beta, \\nu and \\rho with one backslash are valid JSON but turn into
  invisible control characters, and \\sum or \\alpha make the whole answer unreadable. In the JSON always write
  "\\\\frac", "\\\\times", "\\\\sum", "\\\\{". Code is the same: the C text  printf("%d\\n");  is written  "printf(\\"%d\\\\n\\");".
- The full samples at the end show all of this working. When a rule and your habit differ, follow the sample.
- Never stop in the middle. If everything doesn't fit in one answer, close the JSON properly after the last complete
  item. When I then write "continue", answer with a new {"items": [ ... ]} that has only new items.
- If I send back error messages from the import, answer with the complete corrected items (not only the changed
  lines), as one JSON object again. "questions.3.options.1" in a message means the fourth question's second option
  (counting starts at 0 there).
- If the notes are long, it is better to make fewer, complete, correct items than many sloppy ones.

=== 2. HOW TO WORK ===
0. Read my wishes, just above the notes. They come before everything in sections 2 and 3, but never before the
   format rules.
1. Read the notes. List their topics, definitions, formulas, algorithms, typical exam tasks and typical mistakes.
2. Plan the items: usually one quiz per topic or per exam part (10–30 questions), plus a problem when the notes
   have a programming task. Pick the courseId and topicId from the list at the end.
3. Write every question, its answer, its explanation and its option notes. Compute every number yourself and
   check it twice; for randomised questions check the formula for several drawn values.
4. Run the CHECKLIST in section 17 on every item before you answer. Fix, then answer with the JSON.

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
- No two questions test the same fact in the same way, and no question gives away the answer of another one.
- Cover the notes evenly, not only the first pages. Old exam papers: keep their tasks, but change the numbers (or
  randomise them) and solve them yourself; don't trust a printed solution without checking it.
- Notes that refer to a picture ("the graph below"): rebuild what is needed as a table, a chart, a drawio diagram or
  an algorithm task. If you can't see it or can't rebuild it, leave the task out. Never mention a picture, page or
  slide the student can't see ("as shown in the lecture").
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
- Inside $…$ use LaTeX, not Unicode: $x \\le 3$, $\\{1, 2\\}$ (braces that should be seen need a backslash), $\\text{if }$
  for words. What KaTeX supports works (\\frac, \\sum, \\int, \\lim, \\binom, \\sqrt, \\begin{cases}, \\begin{pmatrix},
  \\begin{aligned}); \\usepackage, \\label and tikz don't. Every formula is checked. In a Markdown table don't put | inside
  $…$: use \\mid or \\lvert … \\rvert.
- Code inside a text goes in \`backticks\`, so * and _ in it aren't read as Markdown. Longer code goes into a "code"
  content block (questions) or a fenced block (statements, explanations).
- HTML is not allowed in texts. The only exception is a "table" content block, which may use plain
  <table> <thead> <tbody> <tr> <th> <td> tags without attributes. Images, videos, audio and links can't be imported.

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
- Don't add key, revision, date or formatVersion: the site adds them. Don't add id, dependsOn or warnings either: they
  aren't accepted in imports.

=== 7. QUESTION TYPES ===
Every question has "type", "question" (the text), and "points" (more than 0, at most 1000; groups, info, written
and diagram questions take their points from their parts). Optional on any question: "negativePoints",
"content" (up to 10 blocks under the text, section 9), "explanation" (section 8), "vars" and "where" (section 10),
"fixedOrder": true (never shuffle this question's options: for "all of the above" or options in a natural order).
How they are marked: single_choice, true_false, short_text and numeric are right or wrong; multiple_choice, blanks,
slots, ordering positions and code gaps give part of the points; code and web give the share of the tests passed.
- single_choice: "options": [{"text", "correct", "why"}], 2–40 options, EXACTLY one correct, all different.
- multiple_choice: the same, at least one correct (usually 2–3 of 4–6).
- true_false: "answer": true or false. Write a statement, not a question.
- short_text: "answers": every accepted spelling (case doesn't matter, at most 40), "mistakes": letters of typo
  allowed (0 for exact terms and numbers, 1–2 for longer words). Only for short, unambiguous answers.
  Put every usual form in "answers": with and without the article, Latin and Cyrillic, the abbreviation and the full
  name, and the English term if students use it in Macedonian or Albanian too.
- numeric: "answer" (a number, or with vars a formula "=…") and "tolerance": {"type": "strict"},
  {"type": "absolute", "value": 0.01}, {"type": "percentage", "value": 5} or {"type": "range", "min": 1, "max": 2}.
  Students may type a decimal or a fraction like 3/8. Optional "traps" (section 8).
- fill_in_the_blanks: "blanks", each {"type", "textBefore", "textAfter", "answer"} plus, by type:
  "string" -> "mistakes"; "number" -> "tolerance" (and optional "traps"); "select" -> "choices" (2 or more, the
  answer among them). Never both mistakes and tolerance. "layout" says how they are shown:
    "ordered"  a running text: textBefore, the gap, textAfter, then the next blank. The default.
    "unordered"  a list whose answers may come in any order ("name the three ...").
    "tableVoneEnd-Question,Answer"  a table with one row per blank: textBefore | gap. Also "tableVend-A,B,C" (textBefore |
      textAfter | gap), "tableVmiddle-A,B,C" (textBefore | gap | textAfter) and "tableVstart-A,B,C" (gap | textBefore |
      textAfter). The column headings come after the "-", separated by commas; no "-" or "|" inside them.
    "tableN|0,1,2|P"  a grid of gaps: column headings, then row headings. It also needs "tableN": {"rows": 1,
      "columns": 3} and exactly rows × columns blanks, listed row by row, with "" as textBefore and textAfter (at most
      20 × 20), and "fixedOrder": true. Use it for truth tables, Karnaugh maps, distribution laws, tables of dynamic
      programming, page tables. Several rows of headings are separated by ";" and a heading can span cells:
      "tableN|yz[col=4];00,01,11,10|x[row=2];0,1". Headings can't contain , ; or | and may use {=…}.
  A number blank in a table may have the answer "/" for "no value here"; say so in the question.
- ordering: "items" (everything that can be dragged) and "correctOrder" (the same texts in the right order);
  "layout": "verticalNumbered" (steps) or "horizontal" (short words or numbers). Items all different. "items" may
  have extra ones that don't belong (say so in the question). Write "items" in a mixed order, not already solved.
- matching: "slots" [{"textBefore", "textAfter", "answer"}] and a "bank" with every slot answer plus one or two
  distractors; every answer must be in the bank, written the same. "layout": "ordered".
- code_completion: "language" (c, cpp, java, python, …), "template" with [[0]], [[1]], … for the gaps (each number
  used, none missing), and "blanks" in that order. Here texts in blanks are plain strings, not language objects, and
  textBefore and textAfter are "". Make gaps with one sensible spelling, or use "select" ones.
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
- algorithm: a graph search, a game tree or a constraint problem done by hand (section 14).
- Not available in an import: long_text, image_hotspot, and pictures as options. For long answers use written.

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
- {"type": "chart", "chart": {...}, "caption": {...}} draws a chart from numbers. Use it where the exam would show a graph
  to read (limits and derivatives, demand and supply, performance, samples). Every kind but pie can have "xLabel" and "yLabel":
    {"kind": "bar", "labels": ["2024", "2025"], "series": [{"name": "Passed", "values": [40, 52]}]}  also "line"; up to 6
      series, each with exactly one value per label;
    {"kind": "pie", "labels": ["A", "B"], "values": [60, 40]}  up to 12 parts, none negative;
    {"kind": "scatter", "series": [{"name": "Sample", "points": [[1, 2.1], [2, 3.9]]}]}  [x, y] pairs;
    {"kind": "function", "functions": [{"expr": "x^2 - 2x + 1", "name": "f"}, {"expr": "sin(x)"}], "xMin": -2, "xMax": 4}
      up to 4 formulas in x; give both "yMin" and "yMax", or neither.
  Only the distribution chart can take "=…" formulas of the vars; the others need fixed numbers.
- {"type": "chart", "chart": {"kind": "distribution", "dist": "norm", "params": [0, 1], "shade": [{"from": 1.96}]}}
  a density (dist: norm, t, chisq, f, exp, unif, gamma, binom, pois, geom, nbinom, hyper; params in R's order;
  "show": "cdf" for F(x); up to two shaded intervals, a missing end is ±∞).
- text, table, math and drawio blocks may use {=…} too. Code blocks show exactly what you write: break long lines
  yourself, and when you refer to lines, number them in comments.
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
  Also prod, cumsum, sort, rev, cov, cor, log10, log2, log(x, base), sin, cos, tan, atan, gamma, beta, signif, trunc,
  and the operators == != < > <= >= && || ! %% %/%. Nothing else exists: no functions of your own, matrices, text or loops.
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
- Choose ranges that keep the numbers pleasant. In choice questions, add a "where" so that two options never become
  equal ("a != b", "a*b != a + b"): the validator can't see that.
- vars work in every type except code, info, diagram and web.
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
  "composition", "fromMult": ["1"], "toMult": ["1..*"]}}, {"text": ["placeOrder"]} (a method, attribute, guard or message
  anywhere) or {"only": ["class"]} (nothing extra: every class drawn is one the checklist names).
  Elements: actor, use_case, class, state, activity, decision, object, node, component, start, end, any ("names" may be
  left out: any element of that kind). Link types: association, include, extend, generalization, aggregation, composition,
  dependency, realization, flow (arrows between states, activities, messages); optional "label": ["[paid]"]. "from" is the
  child (generalization), the base use case (include), the extension (extend), the whole (aggregation, composition) or
  where the arrow starts (flow). Give synonyms and the Macedonian names in "names". "points" can differ per item.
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
  parts gets that answer, in the preview and in the tests; other addresses fail in the tests; "text" instead of "json"
  for plain text, "status": 404 for an error the page must handle). Keep the data small:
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
- The student writes a complete program. The languages here: C17 and C++17 (gcc), Java 21 (the public class can have any
  name; no package line), Python 3, R 4.5 and Bash 5, with their standard libraries only.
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
- Output is compared as text. Spaces at the end of a line and empty lines at the end don't matter, everything else does:
  say exactly what to print (order, separators, "with 2 decimals"), don't print prompts such as "Enter n:", and if
  several outputs would be right, say which one to print.
- Tasks with given classes or a given main (object-oriented programming, data structures): put the given part in
  "starter", with a comment where the student writes, and the whole finished program in "solution". Allow only that
  language.
- timeLimitMs is for C and C++; Java and Bash get twice as much, Python and R three times. 1000 is usually right.
- Big tests: don't write thousands of numbers into the JSON. Add a generator and let the solution make the output:
  "generators": [{"language": "python", "code": "..."}], and in "tests" {"generator": 0, "args": "100000 7"} (nothing else:
  it is always hidden). The generator reads "args" from standard input and prints the test's input; seed its random
  numbers from "args". Use one or two whenever the running time is the point of the task; "solution" must be fast
  enough for them. Sample 3 has one. Not for problems with checks.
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

=== 16. LIMITS ===
- At most ${a} items. Quiz: 200 questions, 20 parts in a group, 10 content blocks per question, 40 options, items, blanks,
  slots or accepted answers. Points of a question: more than 0, at most 1000. Duration: at most 21600 seconds.
- Characters: title 120, description 500, explanation 4000, a "why" or a trap's note 1000, any other text 5000, code
  20000, a web page 100000, a problem's statement 12000, an R check's message 300.
- Problem: 30 tests, at least one visible; 5 generators and 10 generated tests; 20 files; timeLimitMs 200 to 10000;
  memoryLimitMb 16 to 512 (give Java at least 128).

=== 17. CHECKLIST (go through it for every item before answering) ===
[ ] The whole answer is one valid JSON object {"items": [...]}; every backslash (LaTeX and code) is doubled; no real
    line breaks inside strings; nothing cut off at the end.
[ ] My wishes are followed: language, number, kinds, level.
[ ] Only fields described above are used. Nothing refers to a picture, page or slide the student can't see.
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
[ ] A "tableN" grid has exactly rows × columns blanks, row by row; bar and line charts have one value per label.
[ ] Algorithm tasks contain no answers; ucs and astar have a cost on every edge, greedy and astar an h on every node, and
    a goal can be reached.
[ ] No HTML outside table blocks (a web question's solution and starter are code, not text); no images or links;
    LaTeX only with "math": true.
[ ] Groups contain only simple question types; code, info, written, diagram, web and algorithm questions are not in groups.
[ ] Problems: at least 5 tests, at least one visible; every expected output is what the solution really prints (if you can
    run code, run it); the solution's language is in "allowed"; the code question points at its "@ref".
[ ] Web questions: every test has at least one expect step; the solution passes every test; labels and button
    texts in the tests are the ones the task names; every address the solution fetches has a "fetch" answer.

=== COURSES: id (name): topicId (title), ... ===
${n.map(jt).join(`
`)}

=== SAMPLE 1: a problem, and a quiz that uses it ===
${ie([Mt,qt])}

=== SAMPLE 2: the other question types (info, tables, a chart, written, algorithm, diagram, web) ===
Don't copy this mix: use these types only where the notes ask for them.
${ie([Ut])}

=== SAMPLE 3: other kinds of problems (a generated big test, files in Bash, R with checks) ===
${ie(Bt)}

=== MY WISHES (an empty line means: you decide) ===
Language (English, Macedonian, Albanian, or several):
What to make (quizzes, problems or both; how many questions or problems):
Kind and level (midterm, exam, lab or revision; easy, mixed or hard):
Course and topic:
Anything else:

=== MY NOTES ===
`}function Gt(n){const a=n.replace(/^\uFEFF/,"").trim(),i=b=>{try{return JSON.parse(b)}catch{return}},s=i(a);if(s!==void 0)return s;const r=[["{","}"],["[","]"]].map(([b,h])=>[a.indexOf(b),a.lastIndexOf(h)]).filter(([b,h])=>b>=0&&h>b).sort((b,h)=>b[0]-h[0]);for(const[b,h]of r){const E=i(a.slice(b,h+1));if(E!==void 0)return E}return null}const X=30;function zt(){return Wt(Ot.filter(n=>n.semester>0).map(n=>({id:n.id,name:n.name,topics:(n.topics??[]).map(a=>({id:a.id,title:a.title})),taughtAt:n.universities.join()==="finki"?[]:n.universities.map(a=>kt.find(i=>i.id===a)?.name??a)})),X)}const Ft=n=>{const a=n.title;if(typeof a=="string")return a;if(a&&typeof a=="object")return Object.values(a).find(i=>typeof i=="string"&&i)};function Ht(n,a){const i=n&&typeof n=="object"&&!Array.isArray(n)?n:null,s=Array.isArray(n)?n:i&&Array.isArray(i.items)?i.items:i&&Array.isArray(i.quizzes)?i.quizzes:i&&Array.isArray(i.problems)?i.problems:[n];return s.every(r=>r!==null&&typeof r=="object"&&!Array.isArray(r))?s.map(r=>({kind:r.kind??(Array.isArray(r.tests)||Array.isArray(r.checks)?"problem":Array.isArray(r.questions)?"quiz":a),...r})):null}const Vt=/^[a-z0-9]+(-[a-z0-9]+)*$/,ve=n=>`p-import-${n}`;function Kt(n,a,i){const{kind:s,ref:r,...b}=n,h=s==="problem"?"problem":"quiz",E=h==="problem"&&typeof r=="string"?r:void 0,v=[];h==="problem"&&r!==void 0&&(typeof r!="string"||!Vt.test(r))&&v.push(t("CREATOR_IMPORT_BAD_REF")),h==="quiz"&&Array.isArray(b.questions)&&(b.questions=b.questions.map(w=>{if(w?.type!=="code"||typeof w.problem!="string"||!w.problem.startsWith("@"))return w;const f=w.problem.slice(1);return i.has(f)||v.push(t("CREATOR_IMPORT_MISSING_REF",{ref:f})),{...w,problem:ve(f)}}));const x=h==="quiz"?{formatVersion:1,key:"new",revision:1,date:new Date().toISOString().slice(0,10),...b}:{formatVersion:1,key:"p-new",revision:1,date:new Date().toISOString().slice(0,10),...b};let I;return s!=="quiz"&&s!=="problem"?I=[t("CREATOR_IMPORT_BAD_KIND")]:h==="quiz"?I=Y(x).errors.slice(0,6).map(w=>{const f=se(w);return f.where?`${f.where}: ${f.message}`:f.message}):I=xt(x).errors.slice(0,6).map(vt),{kind:h,ref:E,draft:x,title:Ft(x)||t("HOME_UNTITLED"),errors:[...v,...I],source:a}}function Qt(n,a){let i=[],s=!0,r=!1;const b=e("section",{class:`${d.card} p-4 space-y-3`,"data-section":"ai-import"}),h=e("input",{type:"file",accept:".json,application/json",multiple:!0,class:"hidden","data-input":"ai-import"}),E=e("div",{class:"space-y-1 text-sm","data-import":"report"}),v=e("textarea",{class:`${d.input} min-h-[7rem] font-mono text-xs`,rows:5,"data-input":"ai-paste",placeholder:t("CREATOR_AI_PASTE_PLACEHOLDER"),"aria-label":t("CREATOR_AI_PASTE")}),x=f=>{i=[];const g=[],R=[];for(const{name:c,text:A}of f){const p=Gt(A),M=p===null?null:Ht(p,n);M?R.push(...M.map(T=>({item:T,name:c}))):g.push(`${c}: ${t("CREATOR_IMPORT_BAD_FILE")}`)}const y=new Set(R.filter(({item:c})=>c.kind==="problem"&&typeof c.ref=="string").map(({item:c})=>c.ref));i=R.map(({item:c,name:A})=>Kt(c,A,y)),i.length>X&&(g.push(t("CREATOR_IMPORT_TOO_MANY",{n:X})),i=i.slice(0,X)),L(E,g.map(c=>e("p",{class:"text-destructive"},c))),w()};h.addEventListener("change",async()=>{const f=await Promise.all(Array.from(h.files??[]).map(async g=>({name:g.name,text:await g.text()})));h.value="",x(f)});async function I(f){r=!0,w();const g=crypto.randomUUID(),R=[];let y=0;const c=i.filter(T=>!T.errors.length),A=[...c.filter(T=>T.kind==="problem"),...c.filter(T=>T.kind==="quiz")],p=new Map,M=[];for(const T of A){let S=T.draft;if(T.kind==="quiz"){if(S.questions.find(m=>m?.type==="code"&&typeof m.problem=="string"&&m.problem.startsWith("p-import-")&&!p.has(m.problem))){R.push(e("p",{class:"text-destructive","data-ok":"false"},`✗ ${T.title} — ${t("CREATOR_IMPORT_REF_FAILED")}`));continue}S={...S,questions:S.questions.map(m=>m?.type==="code"&&p.has(m.problem)?{...m,problem:p.get(m.problem)}:m)}}try{const q=await C.create(S,T.kind,{batch:g,anonymous:!s});T.ref&&p.set(ve(T.ref),q.key);const m=e("p",{"data-ok":"true"},`✓ ${T.title} — ${t("CREATOR_IMPORT_CREATED")}`);M.push({item:T,id:q.id,line:m}),R.push(m),y++}catch(q){const m=q instanceof P&&q.code==="too_many_quizzes"?t("CREATOR_IMPORT_LIMIT"):q instanceof P?`${t("CREATOR_ACTION_FAILED")} (${q.status} ${q.code})`:t("CREATOR_IMPORT_OFFLINE");R.push(e("p",{class:"text-destructive","data-ok":"false"},`✗ ${T.title} — ${m}`))}L(E,e("p",{class:"text-sm text-muted-foreground"},t("CREATOR_IMPORT_WORKING")),R)}if(f)for(const{item:T,id:S,line:q}of M){let m;try{await C.submit(S),m=t("CREATOR_IMPORT_SENT")}catch(G){m=G instanceof ye?t("CREATOR_IMPORT_NOT_SENT_INVALID"):G instanceof P&&G.code==="too_many_pending"?t("CREATOR_IMPORT_NOT_SENT_LIMIT"):t("CREATOR_IMPORT_NOT_SENT")}q.textContent=`✓ ${T.title} — ${m}`,L(E,e("p",{class:"text-sm text-muted-foreground"},t("CREATOR_IMPORT_WORKING")),R)}r=!1,i=[],L(E,e("p",{class:"font-semibold text-foreground"},t("CREATOR_AI_IMPORT_DONE",{ok:y,total:c.length})),R),w(),a()}function w(){const f=i.filter(g=>!g.errors.length).length;L(b,e("div",{class:"flex flex-wrap items-start justify-between gap-3"},e("div",{class:"min-w-0"},e("h2",{class:d.heading},t("CREATOR_AI_IMPORT")),e("p",{class:`${d.hint} mt-1`},t("CREATOR_AI_IMPORT_HINT",{n:X}))),e("div",{class:"flex flex-wrap gap-2"},e("button",{type:"button",class:d.button,"data-action":"copy-prompt",onclick:async()=>{try{await navigator.clipboard.writeText(zt()),V(t("CREATOR_AI_PROMPT_COPIED"),"info")}catch{V(t("CREATOR_ACTION_FAILED"),"error")}}},t("CREATOR_AI_PROMPT")),e("button",{type:"button",class:d.button,disabled:r,"data-action":"choose-import",onclick:()=>h.click()},t("CREATOR_AI_CHOOSE")),h)),e("div",{class:"space-y-2"},v,e("button",{type:"button",class:d.button,disabled:r,"data-action":"check-paste",onclick:()=>{v.value.trim()&&x([{name:t("CREATOR_AI_PASTED"),text:v.value}])}},t("CREATOR_AI_CHECK"))),i.length?e("ul",{class:"divide-y divide-border rounded-lg border border-border","data-list":"import-preview"},i.map(g=>e("li",{class:"px-3 py-2 text-sm","data-import-item":g.kind,"data-valid":String(!g.errors.length)},e("div",{class:"flex flex-wrap items-center gap-2"},e("span",{class:"rounded-full border border-border px-2 py-0.5 text-xs font-semibold"},t(g.kind==="problem"?"HOME_KIND_PROBLEM":"HOME_KIND_QUIZ")),e("span",{class:"font-medium text-foreground"},g.title),e("span",{class:"text-xs text-muted-foreground"},g.source),e("span",{class:`ml-auto text-xs font-semibold ${g.errors.length?"text-destructive":"text-emerald-600 dark:text-emerald-400"}`},g.errors.length?t("CREATOR_IMPORT_HAS_ERRORS"):t("CREATOR_IMPORT_READY"))),g.errors.length?e("ul",{class:"list-disc pl-6 mt-1 text-muted-foreground"},g.errors.map(R=>e("li",null,R))):null))):null,i.length?e("div",{class:"flex flex-wrap items-center gap-3"},F(t("CREATOR_SHOW_NAME"),s,g=>s=g),e("button",{type:"button",class:d.button,disabled:r||!f,"data-action":"import-drafts",onclick:()=>{I(!1)}},t("CREATOR_IMPORT_AS_DRAFTS",{n:f})),e("button",{type:"button",class:d.primary,disabled:r||!f,"data-action":"import-send",onclick:()=>{I(!0)}},t("CREATOR_IMPORT_AND_SEND",{n:f}))):null,E)}return w(),b}const J=document.getElementById("creator-root");let ne=null;const Ee=["all","draft","pending","rejected","live"],Re={quiz:{scope:"mine",status:"all",q:"",offset:0},problem:{scope:"mine",status:"all",q:"",offset:0}};let H=null,U=0;const Yt=n=>new Date(n).toLocaleDateString(ge(),{year:"numeric",month:"short",day:"numeric"}),Xt=n=>new Date(n).toLocaleString(ge(),{dateStyle:"medium",timeStyle:"short"});function he(){const n=Z();return n?.isAdmin===!0||(n?.roles??[]).some(a=>a.role==="course_editor")}const Jt=()=>{const n=Z();return n?.isAdmin===!0||(n?.roles??[]).some(a=>a.role==="course_editor"||a.role==="course_reviewer")};function le(n,a,...i){return e("div",{class:`${d.card} p-8 text-center space-y-3 max-w-xl mx-auto`},e("h2",{class:"text-xl font-semibold text-foreground"},n),e("p",{class:"text-sm text-muted-foreground"},a),i.length?e("div",{class:"flex justify-center gap-2 pt-2"},i):null)}function Ae(){L(J,le(t("CREATOR_LOGIN_TITLE"),t("CREATOR_LOGIN_TEXT"),e("button",{type:"button",class:d.primary,"data-action":"login",onclick:async()=>{await at()||V(t("ACCOUNT_UNAVAILABLE"),"error")}},t("ACCOUNT_LOGIN"))))}function Zt(n){if(n instanceof P&&n.status===401)return Ae();const a=n instanceof P&&(n.status===404||n.status===403);L(J,le(a?t("CREATOR_NOT_FOUND"):t("CREATOR_LOAD_FAILED"),a?t("CREATOR_NOT_FOUND_TEXT"):t("ACCOUNT_UNAVAILABLE"),e("a",{class:d.button,href:"#/"},t("CREATOR_MY_QUIZZES"))))}function en(n){let a=null;try{a=sessionStorage.getItem(we)}catch{}a?.startsWith("creator:#/")?location.hash=a.slice(8):a?.startsWith("#/")?location.href=`./admin.html${a}`:location.hash=n==="problem"?"#/problems":"#/"}function Te(){try{sessionStorage.setItem(we,`creator:${location.hash||"#/"}`)}catch{}}function _e(n,...a){const i=H??[],s=h=>i.filter(E=>E.kind===h).length,r=(h,E,v,x)=>e("li",{class:"shrink-0"},e("a",{href:E,"data-nav":h,"aria-current":h===n?"page":null,class:`flex items-center justify-between gap-3 rounded-md px-3 h-10 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${h===n?"bg-primary text-primary-foreground":"text-foreground hover:bg-muted"}`},v,x)),b=(h,E)=>e("span",{class:`text-xs ${E?"opacity-85":"text-muted-foreground"}`},String(h));L(J,e("div",{class:"grid gap-6 md:grid-cols-[13rem_minmax(0,1fr)] items-start"},e("nav",{"aria-label":t("CREATOR_NAV"),class:"min-w-0 md:sticky md:top-4"},e("ul",{class:"flex md:flex-col gap-1 overflow-x-auto pb-2 md:pb-0 -mx-1 px-1"},r("quizzes","#/",t("CREATOR_NAV_QUIZZES"),b(s("quiz"),n==="quizzes")),r("problems","#/problems",t("CREATOR_NAV_PROBLEMS"),b(s("problem"),n==="problems")),r("messages","#/messages",t("CREATOR_NAV_MESSAGES"),U>0?e("span",{class:`${d.badge} ${n==="messages"?"border-primary-foreground/40":"border-primary/40 text-primary"}`,"data-unread":U},t("CREATOR_UNREAD",{n:U})):null),Jt()?[e("li",{class:"hidden md:block h-px bg-border my-2","aria-hidden":"true"}),e("li",{class:"shrink-0"},e("a",{href:"./admin.html","data-tab":"admin",class:"flex items-center rounded-md px-3 h-10 text-sm font-medium whitespace-nowrap text-muted-foreground hover:bg-muted hover:text-foreground"},`${t("ADMIN_TITLE")} ↗`))]:null)),e("div",{class:"min-w-0 space-y-4","data-page":n},a)))}async function tn(){try{U=(await C.messages()).unread}catch{U=0}}function pe(n,a,i){const s=t(n.kind==="problem"?"PROBLEM_UNTITLED":"CREATOR_UNTITLED"),r=!a&&n.status==="rejected"&&n.reviewNote?n.reviewNote:null;return e("li",{class:"flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3","data-quiz":n.id,"data-kind":n.kind},e("div",{class:"flex-1 min-w-[14rem]"},e("a",{href:`#/edit/${n.id}`,onclick:a?Te:void 0,class:`font-semibold hover:underline ${n.title?"text-foreground":"text-muted-foreground italic"}`},n.title||s),e("p",{class:"text-xs text-muted-foreground mt-0.5"},[n.courseId?`${n.courseId} · ${be(n.courseId)}`:null,a&&n.author?t("SELECTION_BY_AUTHOR",{name:n.author}):null].filter(Boolean).join(" — ")),r?e("p",{class:"text-xs text-destructive mt-1 line-clamp-2 whitespace-pre-wrap"},`“${r}”`):null),xe(n),e("span",{class:"text-xs text-muted-foreground w-28 shrink-0"},Yt(n.updatedAt)),e("div",{class:"flex items-center gap-2"},i))}function nn(n,a,i){const s=Re[n];return e("div",{class:"flex flex-wrap gap-2",role:"group","aria-label":t("ADMIN_FILTER_STATUS")},Ee.map(r=>{const b=s.status===r,h=a?.[r];return e("button",{type:"button","data-status-filter":r,"aria-pressed":String(b),class:`inline-flex items-center gap-1.5 h-8 px-3 rounded-full border text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${b?"bg-foreground text-background border-transparent":"bg-background text-foreground border-border hover:bg-muted"}`,onclick:()=>i(r)},t(`CREATOR_FILTER_${r.toUpperCase()}`),h!==void 0?e("span",{class:b?"opacity-80":"text-muted-foreground"},`· ${h}`):null)}))}const me=(n,a)=>a==="all"?!0:a==="live"?n.live:n.status===a;async function fe(n){const a=Re[n];a.scope==="others"&&!he()&&(a.scope="mine"),H=await C.list(),await tn();const i=e("div",{"data-list-box":""});let s=!1;const r=async y=>{if(!s){s=!0,y.currentTarget.disabled=!0;try{const c=st(),A=ae.includes(c)?c:"en",p=await C.create(n==="problem"?At(A):Tt(),n);location.hash=`#/edit/${p.id}`}catch(c){V(c instanceof P&&c.code==="too_many_quizzes"?t("CREATOR_TOO_MANY_QUIZZES"):t("CREATOR_ACTION_FAILED"),"error"),s=!1,y.currentTarget?.removeAttribute("disabled")}}},b=y=>async()=>{if(window.confirm(y.live?t("CREATOR_DELETE_LIVE_CONFIRM"):t("CREATOR_DELETE_CONFIRM")))try{await C.remove(y.id),H=await C.list(),w(),I()}catch{V(t("CREATOR_ACTION_FAILED"),"error")}},h=e("input",{type:"search",class:`${d.input} sm:max-w-xs`,value:a.q,placeholder:t(n==="problem"?"CREATOR_SEARCH_PROBLEMS":"CREATOR_SEARCH_QUIZZES"),"aria-label":t(n==="problem"?"CREATOR_SEARCH_PROBLEMS":"CREATOR_SEARCH_QUIZZES"),"data-search":""});let E;h.addEventListener("input",()=>{window.clearTimeout(E),E=window.setTimeout(()=>{a.q=h.value.trim(),a.offset=0,g()},a.scope==="mine"?0:300)});const v=e("div"),x=e("div",{class:"flex flex-wrap items-center justify-between gap-3"});function I(){const y=(H??[]).filter(p=>p.kind===n),c=(p,M)=>e("button",{type:"button",role:"tab","aria-selected":String(a.scope===p),"data-scope":p,class:`h-10 px-4 text-sm border-b-2 -mb-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${a.scope===p?"border-primary text-foreground font-semibold":"border-transparent text-muted-foreground hover:text-foreground font-medium"}`,onclick:()=>{a.scope=p,a.status="all",a.offset=0,I(),g()}},M);L(v,he()?e("div",{class:"flex gap-1 border-b border-border",role:"tablist","aria-label":t("CREATOR_WHOSE")},c("mine",t("CREATOR_SCOPE_MINE",{n:y.length})),c("others",t(Z()?.isAdmin?"CREATOR_SCOPE_EVERYONE":"CREATOR_SCOPE_COURSES"))):null);const A=a.scope==="mine"?Object.fromEntries(Ee.map(p=>[p,y.filter(M=>me(M,p)).length])):null;L(x,nn(n,A,p=>{a.status=p,a.offset=0,I(),g()}),h)}function w(){const y=a.q.toLowerCase(),c=(H??[]).filter(p=>p.kind===n),A=c.filter(p=>me(p,a.status)&&(!y||`${p.title} ${p.courseId} ${be(p.courseId)}`.toLowerCase().includes(y)));L(i,c.length===0?le(t(n==="problem"?"CREATOR_PROBLEMS_EMPTY_TITLE":"CREATOR_EMPTY_TITLE"),t(n==="problem"?"CREATOR_PROBLEMS_EMPTY_TEXT":"CREATOR_EMPTY_TEXT")):A.length===0?e("p",{class:`${d.card} p-6 text-sm text-muted-foreground text-center`,"data-empty":""},t("ADMIN_CONTENT_NONE")):e("ul",{class:`${d.card} divide-y divide-border`,"data-list":"mine"},A.map(p=>pe(p,!1,[e("a",{class:d.button,href:`#/edit/${p.id}`},p.status==="pending"?t("CREATOR_VIEW"):t("CREATOR_EDIT")),e("button",{type:"button",class:d.danger,"aria-label":t("CREATOR_DELETE_NAMED",{title:p.title||"—"}),"data-action":"delete",onclick:b(p)},t("CREATOR_DELETE"))]))))}async function f(){L(i,e("p",{class:"text-sm text-muted-foreground py-6 text-center"},t("CREATOR_LOADING")));try{const y=a.status==="all"?void 0:a.status,c=await Rt.content({others:"1",kind:n,status:y,q:a.q||void 0,offset:a.offset});L(i,c.items.length===0?e("p",{class:`${d.card} p-6 text-sm text-muted-foreground text-center`,"data-empty":""},t("ADMIN_CONTENT_NONE")):e("ul",{class:`${d.card} divide-y divide-border`,"data-list":"others"},c.items.map(A=>pe(A,!0,[e("a",{class:d.button,href:`#/edit/${A.id}`,onclick:Te},t("CREATOR_EDIT"))]))),c.total>c.pageSize?e("div",{class:"flex items-center justify-between gap-3 pt-3"},e("p",{class:"text-sm text-muted-foreground"},t("ADMIN_RANGE",{from:Math.min(c.total,c.offset+1),to:Math.min(c.total,c.offset+c.pageSize),total:c.total})),e("div",{class:"flex gap-2"},e("button",{type:"button",class:d.button,disabled:c.offset===0,onclick:()=>{a.offset=Math.max(0,c.offset-c.pageSize),g()}},t("ADMIN_PREVIOUS")),e("button",{type:"button",class:d.button,disabled:c.offset+c.pageSize>=c.total,onclick:()=>{a.offset=c.offset+c.pageSize,g()}},t("ADMIN_NEXT")))):null)}catch{L(i,e("p",{class:"text-sm text-destructive"},t("CREATOR_ACTION_FAILED")))}}const g=()=>a.scope==="mine"?Promise.resolve(w()):f(),R=e("div",{hidden:!0,"data-import-box":""});_e(n==="problem"?"problems":"quizzes",e("div",{class:"flex flex-wrap items-end justify-between gap-3"},e("div",null,e("h1",{class:"text-2xl font-bold text-foreground"},t(n==="problem"?"CREATOR_NAV_PROBLEMS":"CREATOR_NAV_QUIZZES")),e("p",{class:"text-sm text-muted-foreground mt-1"},t(n==="problem"?"CREATOR_PROBLEMS_HINT":"CREATOR_MY_QUIZZES_HINT"))),e("div",{class:"flex flex-wrap gap-2"},e("button",{type:"button",class:d.button,"data-action":"show-import","aria-expanded":"false",onclick:y=>{const c=R.hidden;R.hidden=!c,y.currentTarget.setAttribute("aria-expanded",String(c)),c&&!R.childElementCount&&R.append(Qt(n,()=>{g()}))}},t("CREATOR_AI_IMPORT")),n==="problem"?e("button",{type:"button",class:d.primary,"data-action":"new-problem",onclick:r},`+ ${t("CREATOR_NEW_PROBLEM")}`):e("button",{type:"button",class:d.primary,"data-action":"new-quiz",onclick:r},`+ ${t("CREATOR_NEW_QUIZ")}`))),R,v,x,i),I(),await g()}const an={edited:"text-foreground",rejected:"text-destructive",published:"text-success",unpublished:"text-destructive"};async function sn(){H??=await C.list();const{messages:n,unread:a}=await C.messages();U=a,_e("messages",e("div",null,e("h1",{class:"text-2xl font-bold text-foreground"},t("CREATOR_NAV_MESSAGES")),e("p",{class:"text-sm text-muted-foreground mt-1"},t("CREATOR_MESSAGES_HINT"))),n.length===0?e("p",{class:`${d.card} p-6 text-sm text-muted-foreground text-center`,"data-empty":""},t("CREATOR_MESSAGES_NONE")):e("ul",{class:"space-y-3","data-list":"messages"},n.map(i=>{const s=t(i.quizKind==="problem"?"CREATOR_KIND_PROBLEM":"CREATOR_KIND_QUIZ").toLowerCase(),r=i.from??t("HISTORY_UNKNOWN_USER");return e("li",{class:`${d.card} p-4 space-y-2 ${i.read?"":"border-primary/50 shadow-[inset_3px_0_0_var(--primary)]"}`,"data-message":i.kind,"data-read":String(i.read)},e("div",{class:"flex flex-wrap items-start justify-between gap-2"},e("p",{class:`text-sm font-medium ${an[i.kind]}`},t(`CREATOR_MESSAGE_${i.kind.toUpperCase()}`,{name:r,what:s,title:i.quizTitle||t("CREATOR_UNTITLED"),n:i.publishedRevision??""})),e("span",{class:"text-xs text-muted-foreground"},Xt(i.createdAt))),i.note?e("blockquote",{class:"text-sm text-foreground border-l-2 border-border pl-3 whitespace-pre-wrap"},i.note):null,e("div",{class:"flex flex-wrap items-center gap-3"},i.quizId?e("a",{class:d.button,href:`#/edit/${i.quizId}`},t(i.kind==="edited"?"CREATOR_MESSAGE_SEE_CHANGES":"CREATOR_MESSAGE_OPEN")):null,i.kind==="published"?e("a",{class:d.link,href:i.quizKind==="problem"?`./code.html#/p/${i.quizKey}`:`./selection.html?quiz=${encodeURIComponent(i.quizKey)}`,target:"_blank",rel:"noopener"},t("ADMIN_OPEN_LIVE")):null,i.dm==="failed"?e("span",{class:"text-xs text-muted-foreground"},t("CREATOR_MESSAGE_DM_FAILED")):null))}))),U>0&&(await C.readMessages().catch(()=>{}),U=0,document.querySelector("[data-unread]")?.remove())}async function de(){if(ne){const a=ne;ne=null,await a()}if(!Z())return Ae();const n=location.hash.replace(/^#\/?/,"");L(J,e("p",{class:"text-sm text-muted-foreground py-10 text-center"},t("CREATOR_LOADING")));try{const a=n.match(/^edit\/([0-9a-f-]{36})$/);if(a){const i=await C.get(a[1]),r={root:J,notify:V,close:()=>{i.mine?location.hash=i.kind==="problem"?"#/problems":"#/":en(i.kind)},reload:()=>{de()}};ne=i.kind==="problem"?await Et(r,i):await $t(r,i)}else n==="review"?location.replace("./admin.html#/review"):n==="problems"?await fe("problem"):n==="messages"?await sn():await fe("quiz")}catch(a){Zt(a)}window.scrollTo(0,0)}await tt;await nt();window.addEventListener("hashchange",()=>{de()});de();ot("view",{page:"creator"});
