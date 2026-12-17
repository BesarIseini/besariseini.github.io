import{t as k,b as Ii,d as Ra}from"./accountUi-FHuVURHO.js";import{h as b,c as we,m as Nt}from"./Courses-DlmiCwLS.js";import{p as Xt,b as as,e as Ca}from"./rView-CL_7dyqX.js";const nn="    ",Pa=new WeakMap;function Nl(e){return Pa.get(e)??e}function Ln(e,t,n,s,i){e.setSelectionRange(t,n);let a=!1;try{a=document.execCommand?.("insertText",!1,s)??!1}catch{a=!1}(!a||e.value.slice(t,t+s.length)!==s)&&(e.setRangeText(s,t,n,"end"),e.dispatchEvent(new Event("input"))),i&&e.setSelectionRange(i[0],i[1])}const ms=(e,t)=>e.lastIndexOf(`
`,t-1)+1;function $l(e,t,n="min-h-[26rem]"){let s=!1;const i=b("textarea",{class:`${we.textarea} ${we.mono} ${n} code-editor rounded-t-none border-0 focus-visible:ring-inset`,spellcheck:"false",autocapitalize:"off",autocomplete:"off",wrap:"off","data-editor":"","aria-label":k("CODE_EDITOR"),value:e,oninput:()=>{t(i.value),u()},onkeydown:x=>{if(x.key==="Escape")return void(s=!0);const v=s;if(s=!1,i.readOnly||x.ctrlKey||x.altKey||x.metaKey||x.isComposing)return;const m=i.value,y=i.selectionStart,T=i.selectionEnd;if(x.key==="Tab"&&!v){x.preventDefault();const w=ms(m,y),L=T>y&&m[T-1]===`
`?T-1:T,P=m.slice(w,L).includes(`
`);if(!P&&!x.shiftKey)return Ln(i,y,T,nn);const Y=m.indexOf(`
`,L)===-1?m.length:m.indexOf(`
`,L),ce=m.slice(w,Y).split(`
`);let oe=0;const _e=ce.map((ge,Ie)=>{if(!x.shiftKey)return Ie===0&&(oe=ge.trim()||!P?nn.length:0),ge.trim()||!P?nn+ge:ge;const Ee=ge.match(/^( {1,4}|\t)/)?.[0].length??0;return Ie===0&&(oe=-Ee),ge.slice(Ee)}).join(`
`),he=Math.max(w,y+oe);Ln(i,w,Y,_e,P?[w,w+_e.length]:[he,he+(T-y)]);return}if(x.key==="Enter"&&!x.shiftKey){x.preventDefault();const w=ms(m,y),L=m.slice(w,y),P=L.match(/^[ \t]*/)[0],Y=/[{([]\s*$/.test(L)||/:\s*(#.*)?$/.test(L),ce=/^\s*[})\]]/.test(m.slice(T,m.indexOf(`
`,T)===-1?m.length:m.indexOf(`
`,T)));if(Y&&ce&&/[{([]\s*$/.test(L)){const oe=`
${P}${nn}`;return Ln(i,y,T,`${oe}
${P}`,[y+oe.length,y+oe.length])}return Ln(i,y,T,`
${P}${Y?nn:""}`)}if(x.key==="Backspace"&&y===T&&y>0){const w=ms(m,y),L=m.slice(w,y);if(L.length>0&&/^ +$/.test(L)){x.preventDefault();const P=L.length%nn.length||nn.length;Ln(i,y-P,y,"")}}}}),a=b("div",{class:"code-gutter-numbers"}),o=b("div",{class:`${we.mono} code-gutter`,"aria-hidden":"true","data-editor-lines":""},a),l=b("div",{class:"code-frame","data-editor-frame":""},o,i);Pa.set(i,l);let r=0,c=0;const u=()=>{_();const x=i.value.split(`
`).length;if(x!==r){const v=[];for(let m=1;m<=x;m++)v.push(b("div",{class:"code-gutter-line"},String(m)));v.push(b("div",{class:"code-gutter-end"})),a.replaceChildren(...v),o.style.setProperty("--digits",String(String(x).length)),r=x,c=0}E(),h()},h=()=>a.style.transform=`translateY(${-i.scrollTop}px)`;let g=!1;const _=()=>{if(g||!i.isConnected)return;const x=getComputedStyle(i);a.style.fontSize=x.fontSize,a.style.lineHeight=x.lineHeight,a.style.paddingTop=`${parseFloat(x.paddingTop)+parseFloat(x.borderTopWidth)}px`,g=!0},E=()=>{const x=i.value.slice(0,i.selectionStart).split(`
`).length;x===c&&a.children[x-1]?.classList.contains("code-gutter-now")||(a.children[c-1]?.classList.remove("code-gutter-now"),a.children[x-1]?.classList.add("code-gutter-now"),c=x)};i.addEventListener("scroll",h);for(const x of["keyup","click","focus","select"])i.addEventListener(x,E);document.addEventListener("selectionchange",()=>{document.activeElement===i&&E()});const M=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"value");return Object.defineProperty(i,"value",{configurable:!0,get(){return M.get.call(this)},set(x){M.set.call(this,x),u()}}),u(),requestAnimationFrame(_),i.addEventListener("focus",_),i}const Da=500,G=e=>typeof e=="object"&&e!==null&&typeof e.r=="number",Oe=e=>typeof e=="object"&&e!==null&&typeof e.t=="string";class ja extends Error{}class Re extends Error{constructor(t,n={}){super(t),this.key=t,this.params=n}key;params}class gs{objs;next;constructor(t){this.objs=JSON.parse(JSON.stringify(t)),this.next=Math.max(0,...Object.keys(this.objs).map(Number).filter(Number.isFinite))+1}get(t){const n=this.objs[String(t)];if(!n)throw new Re("SIM_BROKEN");return n}has(t){return this.objs[String(t)]!==void 0}cells(t){const n=this.get(t);return Array.isArray(n.e)||(n.e=[]),n.e}cell(t,n){return this.cells(t)[n]??null}setCell(t,n,s){this.cells(t)[n]=s}field(t,n){return this.get(t).f?.find(s=>s[0]===n)?.[1]??null}setField(t,n,s){const i=this.get(t),a=i.f?.find(o=>o[0]===n);a?a[1]=s:(i.f??=[]).push([n,s,""])}add(t){const n=this.next++;return this.objs[String(n)]=t,n}snapshot(){return JSON.parse(JSON.stringify(this.objs))}}function Vn(e,t){if(t==null)return"null";if(Oe(t))return t.v;if(!e.has(t.r))return"?";const n=e.get(t.r);return n.s??n.c}function Ze(e,t,n){const s=Vn(e,t),i=Vn(e,n),a=Number(s),o=Number(i);return s.trim()!==""&&i.trim()!==""&&Number.isFinite(a)&&Number.isFinite(o)?a-o:s<i?-1:s>i?1:0}const Tt=(e,t,n)=>Vn(e,t)===Vn(e,n);function re(e){const t=e.replace(/^\n/,"").replace(/\s+$/,"").split(`
`);return{lines:t,at:(n,s=0)=>{const i=t.findIndex((a,o)=>o>=s&&a.includes(n));if(i<0)throw new Error(`simulate: no line with "${n}"`);return i+1}}}class xs{constructor(t,n){this.heap=t,this.say=n}heap;say;frames=[];vars=[];visited=[];emitted=[];heaps=[];sentinels={};set(t,n){const s=this.vars.find(i=>i.name===t);s?s.v=n:this.vars.push({name:t,v:n})}unset(t){this.vars=this.vars.filter(n=>n.name!==t)}text(t){return Vn(this.heap,t)}frame(t,n,s={}){if(this.frames.length>=Da)throw new ja;const i=this.vars.map(o=>({name:o.name,v:o.v})),a=o=>{const l=this.vars.findIndex(r=>r.name===o);return l<0&&o==="array"?0:l};for(const[o,l]of s.at??[])i.push(typeof o=="string"?{name:null,at:l,target:a(o)}:{name:null,at:l,target:-1,id:o.id});for(const[o,l]of s.ranges??[])i.push(typeof o=="string"?{name:null,range:l,target:a(o)}:{name:null,range:l,target:-1,id:o.id});s.nodes?.length&&i.push({name:null,node:s.nodes});for(const[o,l]of s.watch??[]){const r=typeof l=="object"?l:{t:typeof l=="number"?"int":typeof l=="boolean"?"boolean":"String",v:String(l)};i.push({name:null,watch:{label:o,v:r}})}this.frames.push({line:t,caption:n,out:0,vals:i,objs:this.heap.snapshot(),...this.visited.length?{visited:[...this.visited]}:{},...this.emitted.length?{emitted:[...this.emitted]}:{},...this.heaps.length?{heaps:[...this.heaps]}:{},...Object.keys(this.sentinels).length?{sentinels:{...this.sentinels}}:{}})}}const ys=re(`
public static <T extends Comparable<? super T>> void bubbleSort(T[] array) {
    int begin = 0;
    int end = array.length - 1;
    T temp; boolean flipped = false;

    for (int i = end; i >= begin; i--) {
        flipped = false;
        for (int j = 1; j <= i; j++) {
            if (array[j - 1].compareTo(array[j]) > 0) {
                temp = array[j - 1];
                array[j - 1] = array[j];
                array[j] = temp;
                flipped = true;
            }
        }
        if(!flipped) break;
    }
}`),vs=re(`
public static <T extends Comparable<? super T>> void insertionSort(T[] array) {
    T key;
    int begin = 0;
    int end = array.length - 1;
    int i;

    for (int index = begin + 1; index <= end; index++) {
        key = array[index];
        i = index - 1;
        while (i >= begin && array[i].compareTo(key) > 0) {
            array[i + 1] = array[i];
            i = i - 1;
        }
        array[i + 1] = key;
    }
}`),Es=re(`
public static <T extends Comparable<? super T>> void selectionSort(T[] array) {
    for (int i = 0; i < array.length; i++) {
        // the first element of the unsorted part is the smallest so far
        int minIndex = i;
        for (int j = i + 1; j < array.length; j++) {
            if (array[j].compareTo(array[minIndex]) < 0)
                minIndex = j;
        }
        // swap the smallest with the first unsorted element
        T temp = array[i];
        array[i] = array[minIndex];
        array[minIndex] = temp;
    }
}`),Ss=re(`
public static <T extends Comparable<? super T>> void mergeSort(T a[], int l, int r) {
    if (l == r) {
        return;
    }

    int mid = (l + r) / 2;
    mergeSort(a, l, mid);
    mergeSort(a, mid + 1, r);
    merge(a, l, mid, r);
}

public static <T extends Comparable<? super T>> void merge(T a[], int l, int mid, int r) {
    int numel = r - l + 1;
    T temp[] = (T[]) new Comparable[a.length];

    int i = l, j = mid + 1, k = 0;

    while ((i <= mid) && (j <= r)) {
        if (a[i].compareTo(a[j]) < 0) {
            temp[k] = a[i];
            i++;
        } else {
            temp[k] = a[j];
            j++;
        }
        k++;
    }
    while (i <= mid) {
        temp[k] = a[i];
        i++;
        k++;
    }

    while (j <= r) {
        temp[k] = a[j];
        j++;
        k++;
    }

    for (k = 0; k < numel; k++) {
        a[l + k] = temp[k];
    }
}`),Ti=re(`
public static <T extends Comparable<? super T>> void quickSort(T A[], int left, int right) {
    int pivot_indeks = partition(A,left,right);
    if(left < pivot_indeks-1)
        quickSort(A, left, pivot_indeks-1);
    if(pivot_indeks < right)
        quickSort(A, pivot_indeks, right);
}

public static <T extends Comparable<? super T>> int partition(T A[], int left, int right) {
    int i = left, j = right;
    T pivot = A[(left + right) / 2];
    while (i <= j) {
        while (A[i].compareTo(pivot) < 0)
            i++;
        while (A[j].compareTo(pivot) > 0)
            j--;
        if (i <= j) {
            swap(A, i, j);
            i++;
            j--;
        }
    }
    return i;
}`),bs=re(`
void adjust(int i, int n){
    while (i < n) {
        int left = getLeft(i);
        int right = getRight(i);
        int largest = i;

        if ((left < n)&&(elements[left].compareTo(elements[largest]) > 0))
            largest = left;
        if ((right < n)&&(elements[right].compareTo(elements[largest]) > 0))
            largest = right;

        if (largest == i)
            break;

        swap(i, largest);
        i = largest;
    }
}

public void buildHeap() {
    int i;
    for (i=elements.length/2-1;i>=0;i--)
        adjust(i, elements.length);
}

public void heapSort() {
    int i;
    buildHeap();
    for (i=elements.length;i>1;i--) {
        swap(0, i-1);
        adjust(0, i-1);
    }
}`),Li=re(`
public static <T extends Comparable<? super T>> int binarySearch(T[] arr, T value) {
    int start = 0;
    int end = arr.length;
    while (start < end) {
        int mid = (start + end) / 2;
        // compare the value in the middle with the value looked for
        if (arr[mid].compareTo(value) > 0)
            end = mid;            // search the left half
        else if (arr[mid].compareTo(value) < 0)
            start = mid + 1;      // search the right half
        else
            return mid;           // found
    }
    return -1;                    // not found
}`),Ni=re(`
public static <T> int sequentialSearch(T[] arr, T value) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i].equals(value))
            return i;             // found
    }
    return -1;                    // not found
}`),_s=re(`
public static <T> void reverse(T[] array, int lo, int hi) {
    while (lo < hi) {
        T temp = array[lo];
        array[lo] = array[hi];
        array[hi] = temp;
        lo++;
        hi--;
    }
}`),$i=re(`
// rotates the array k places to the left
public static <T> void rotate(T[] array, int k) {
    int n = array.length;
    k = k % n;
    reverse(array, 0, k - 1);
    reverse(array, k, n - 1);
    reverse(array, 0, n - 1);
}

public static <T> void reverse(T[] array, int lo, int hi) {
    while (lo < hi) {
        T temp = array[lo];
        array[lo] = array[hi];
        array[hi] = temp;
        lo++;
        hi--;
    }
}`),ve="array";function gn(e,t,n,s){const i=e.heap.cell(t,n);e.heap.setCell(t,n,e.heap.cell(t,s)),e.heap.setCell(t,s,i)}const Ae=(e,t,n)=>e.text(e.heap.cell(t,n)),dn=(e,t,n,s)=>Ze(e.heap,e.heap.cell(t,n),e.heap.cell(t,s));function Ce(e,t,n){return t<=n?[[ve,{lo:t,hi:n,label:e.say("SIM_SORTED")}]]:[]}function po(e,t,n){const s=Number(e.text(t));if(!Number.isInteger(s))throw new Re("SIM_NOT_INT",{name:n,value:e.text(t)});return s}const ti={"bubble-sort":{code:ys,args:0,usage:"",run:(e,t)=>{const n=ys.at,i=e.heap.cells(t).length-1;e.frame(n("int end"),e.say("SIM_BEGIN"));for(let a=i;a>=0;a--){let o=!1;for(let l=1;l<=a;l++){const r=[[ve,[{name:"j - 1",i:l-1},{name:"j",i:l},{name:"i",i:a}]]],c=Ae(e,t,l-1),u=Ae(e,t,l);dn(e,t,l-1,l)>0?(e.frame(n("if (array[j - 1]"),e.say("SIM_CMP_SWAP",{a:c,b:u}),{at:r,ranges:Ce(e,a+1,i),watch:[["flipped",o]]}),gn(e,t,l-1,l),o=!0,e.frame(n("flipped = true;",n("if (array[j - 1]")),e.say("SIM_SWAPPED",{a:c,b:u}),{at:r,ranges:Ce(e,a+1,i),watch:[["flipped",o]]})):e.frame(n("if (array[j - 1]"),e.say("SIM_CMP_KEEP",{a:c,b:u}),{at:r,ranges:Ce(e,a+1,i),watch:[["flipped",o]]})}if(!o){e.frame(n("if(!flipped) break;"),e.say("SIM_NO_FLIP"),{at:[[ve,[{name:"i",i:a}]]],ranges:Ce(e,0,i),watch:[["flipped",o]]});break}e.frame(n("if(!flipped) break;"),e.say("SIM_PASS_DONE",{value:Ae(e,t,a)}),{at:[[ve,[{name:"i",i:a}]]],ranges:Ce(e,a,i),watch:[["flipped",o]]})}e.frame(ys.lines.length,e.say("SIM_END"),{ranges:Ce(e,0,i)})}},"insertion-sort":{code:vs,args:0,usage:"",run:(e,t)=>{const n=vs.at,s=e.heap.cells(t).length-1;e.frame(n("int end"),e.say("SIM_BEGIN"),{ranges:Ce(e,0,0)});for(let i=1;i<=s;i++){const a=e.heap.cell(t,i);let o=i-1;const l=e.text(a);for(e.frame(n("key = array[index];"),e.say("SIM_KEY",{value:l}),{at:[[ve,[{name:"index",i},{name:"i",i:o}]]],ranges:Ce(e,0,i-1),watch:[["key",a]]});o>=0&&Ze(e.heap,e.heap.cell(t,o),a)>0;)e.heap.setCell(t,o+1,e.heap.cell(t,o)),e.frame(n("array[i + 1] = array[i];"),e.say("SIM_SHIFT",{value:Ae(e,t,o),key:l}),{at:[[ve,[{name:"index",i},{name:"i",i:o}]]],ranges:Ce(e,0,i),watch:[["key",a]]}),o--;e.heap.setCell(t,o+1,a),e.frame(n("array[i + 1] = key;"),e.say("SIM_PLACE",{value:l,i:o+1}),{at:[[ve,[{name:"index",i},{name:"i + 1",i:o+1}]]],ranges:Ce(e,0,i),watch:[["key",a]]})}e.frame(vs.lines.length,e.say("SIM_END"),{ranges:Ce(e,0,s)})}},"selection-sort":{code:Es,args:0,usage:"",run:(e,t)=>{const n=Es.at,s=e.heap.cells(t).length;e.frame(1,e.say("SIM_BEGIN"));for(let i=0;i<s;i++){let a=i;e.frame(n("int minIndex = i;"),e.say("SIM_MIN_START",{value:Ae(e,t,i),i}),{at:[[ve,[{name:"i",i},{name:"minIndex",i:a}]]],ranges:Ce(e,0,i-1)});for(let r=i+1;r<s;r++){const c=dn(e,t,r,a)<0;c&&(a=r),e.frame(n(c?"minIndex = j;":"if (array[j]"),e.say(c?"SIM_NEW_MIN":"SIM_NOT_MIN",{value:Ae(e,t,r),i:r}),{at:[[ve,[{name:"i",i},{name:"j",i:r},{name:"minIndex",i:a}]]],ranges:Ce(e,0,i-1)})}const o=Ae(e,t,i),l=Ae(e,t,a);gn(e,t,i,a),e.frame(n("array[minIndex] = temp;"),e.say(a===i?"SIM_MIN_STAYS":"SIM_SWAPPED",{a:o,b:l,value:o}),{at:[[ve,[{name:"i",i},{name:"minIndex",i:a}]]],ranges:Ce(e,0,i)})}e.frame(Es.lines.length,e.say("SIM_END"),{ranges:Ce(e,0,s-1)})}},"merge-sort":{code:Ss,args:0,usage:"",run:(e,t)=>{const n=Ss.at,s=e.heap.cells(t).length,i=n("public static <T extends Comparable<? super T>> void merge("),a=(l,r)=>{const c=[[ve,{lo:l,hi:r,label:"l..r"}]];if(l===r){e.frame(n("return;"),e.say("SIM_MERGE_ONE",{i:l,value:Ae(e,t,l)}),{at:[[ve,[{name:"l = r",i:l}]]],ranges:c});return}const u=Math.floor((l+r)/2);e.frame(n("int mid = (l + r) / 2;"),e.say("SIM_SPLIT",{l,r,mid:u}),{at:[[ve,[{name:"l",i:l},{name:"mid",i:u},{name:"r",i:r}]]],ranges:[[ve,{lo:l,hi:u,label:"l..mid"}],[ve,{lo:u+1,hi:r,label:"mid+1..r"}]]}),a(l,u),a(u+1,r),o(l,u,r)},o=(l,r,c)=>{const u=e.heap.add({k:e.heap.get(t).k,c:e.heap.get(t).c,n:s,e:Array.from({length:s},()=>null)});e.set("temp",{r:u});const h=[[ve,{lo:l,hi:r,label:"l..mid"}],[ve,{lo:r+1,hi:c,label:"mid+1..r"}]];let g=l,_=r+1,E=0;const M=()=>({at:[[ve,[{name:"i",i:g},{name:"j",i:_}]],["temp",[{name:"k",i:E}]]],ranges:h});for(e.frame(i,e.say("SIM_MERGE",{l,mid:r,m1:r+1,r:c}),M());g<=r&&_<=c;){const x=dn(e,t,g,_)<0,v=x?e.heap.cell(t,g):e.heap.cell(t,_);e.heap.setCell(u,E,v),e.frame(n(x?"temp[k] = a[i];":"temp[k] = a[j];"),e.say(x?"SIM_TAKE_LEFT":"SIM_TAKE_RIGHT",{a:Ae(e,t,g),b:Ae(e,t,_),value:e.text(v),k:E}),M()),x?g++:_++,E++}for(;g<=r;)e.heap.setCell(u,E,e.heap.cell(t,g)),e.frame(n("temp[k] = a[i];",n("while (i <= mid)")),e.say("SIM_TAKE_REST",{value:Ae(e,t,g),k:E}),M()),g++,E++;for(;_<=c;)e.heap.setCell(u,E,e.heap.cell(t,_)),e.frame(n("temp[k] = a[j];",n("while (j <= r)")),e.say("SIM_TAKE_REST",{value:Ae(e,t,_),k:E}),M()),_++,E++;for(E=0;E<c-l+1;E++)e.heap.setCell(t,l+E,e.heap.cell(u,E));e.frame(n("a[l + k] = temp[k];"),e.say("SIM_COPY_BACK",{l,r:c}),{ranges:[[ve,{lo:l,hi:c,label:e.say("SIM_SORTED")}]]}),e.unset("temp"),delete e.heap.objs[String(u)]};e.frame(1,e.say("SIM_BEGIN")),s>0&&a(0,s-1),e.frame(Ss.lines.length,e.say("SIM_END"),{ranges:Ce(e,0,s-1)})}},"quick-sort":{code:Ti,args:0,usage:"",run:(e,t)=>{const n=Ti.at,s=e.heap.cells(t).length,i=(o,l)=>{let r=o,c=l;const u=Math.floor((o+l)/2),h=e.heap.cell(t,u),g=e.text(h),_=()=>({at:[[ve,[{name:"i",i:r},{name:"j",i:c}]]],ranges:[[ve,{lo:o,hi:l,label:"left..right"}]],watch:[["pivot",h]]});for(e.frame(n("T pivot = A[(left + right) / 2];"),e.say("SIM_PIVOT",{value:g,i:u}),_());r<=c;){for(;Ze(e.heap,e.heap.cell(t,r),h)<0;)e.frame(n("i++;"),e.say("SIM_MOVE_I",{value:Ae(e,t,r),pivot:g}),_()),r++;for(;Ze(e.heap,e.heap.cell(t,c),h)>0;)e.frame(n("j--;"),e.say("SIM_MOVE_J",{value:Ae(e,t,c),pivot:g}),_()),c--;if(r<=c){const E=Ae(e,t,r),M=Ae(e,t,c);gn(e,t,r,c),e.frame(n("swap(A, i, j);"),e.say(r===c?"SIM_SWAP_SELF":"SIM_SWAPPED",{a:E,b:M,value:E}),_()),r++,c--}}return e.frame(n("return i;"),e.say("SIM_PARTITION_DONE",{i:r}),_()),r},a=(o,l)=>{e.frame(n("int pivot_indeks"),e.say("SIM_QUICK",{l:o,r:l}),{ranges:[[ve,{lo:o,hi:l,label:"left..right"}]]});const r=i(o,l);o<r-1&&a(o,r-1),r<l&&a(r,l)};e.frame(1,e.say("SIM_BEGIN")),s>1&&a(0,s-1),e.frame(n("quickSort(A, pivot_indeks, right);")+1,e.say("SIM_END"),{ranges:Ce(e,0,s-1)})}},"heap-sort":{code:bs,args:0,usage:"",run:(e,t)=>{const n=bs.at,s=e.heap.cells(t).length;e.heaps.push(t);const i=(a,o,l)=>{let r=a;const c=Ce(e,l,s-1);for(;r<o;){const u=2*r+1,h=2*r+2;let g=r;u<o&&dn(e,t,u,g)>0&&(g=u),h<o&&dn(e,t,h,g)>0&&(g=h);const _=[[ve,[{name:"i",i:r},...g!==r?[{name:"largest",i:g}]:[],{name:"n",i:o}]]];if(g===r){e.frame(n("break;"),e.say("SIM_HEAP_OK",{value:Ae(e,t,r)}),{at:_,ranges:c});break}const E=Ae(e,t,r),M=Ae(e,t,g);e.frame(n("if (largest == i)"),e.say("SIM_LARGEST",{value:M,parent:E}),{at:_,ranges:c}),gn(e,t,r,g),e.frame(n("swap(i, largest);"),e.say("SIM_SWAPPED",{a:E,b:M}),{at:_,ranges:c}),r=g}};e.frame(n("buildHeap();"),e.say("SIM_BUILD_HEAP"));for(let a=Math.floor(s/2)-1;a>=0;a--)e.frame(n("adjust(i, elements.length);"),e.say("SIM_ADJUST",{i:a,n:s}),{at:[[ve,[{name:"i",i:a}]]]}),i(a,s,s);for(let a=s;a>1;a--){const o=Ae(e,t,0);gn(e,t,0,a-1),e.frame(n("swap(0, i-1);"),e.say("SIM_TO_END",{value:o,i:a-1}),{at:[[ve,[{name:"i-1",i:a-1}]]],ranges:Ce(e,a-1,s-1)}),i(0,a-1,a-1)}e.frame(bs.lines.length,e.say("SIM_END"),{ranges:Ce(e,0,s-1)})}},"binary-search":{code:Li,args:1,usage:"value",run:(e,t,n)=>{const s=Li.at,i=n[0],a=e.text(i),o=e.heap.cells(t).length;let l=!0;for(let u=1;u<o;u++)dn(e,t,u,u-1)<0&&(l=!1);let r=0,c=o;for(e.frame(s("int end = arr.length;"),e.say(l?"SIM_SEARCH_FOR":"SIM_NOT_SORTED",{value:a}),{watch:[["value",i]]});r<c;){const u=Math.floor((r+c)/2),h=[[ve,[{name:"start",i:r},{name:"mid",i:u},{name:"end",i:c}]]],g=[[ve,{lo:r,hi:c-1,label:"start..end-1"}]],_=Ze(e.heap,e.heap.cell(t,u),i),E=Ae(e,t,u);if(e.frame(s("int mid"),e.say("SIM_MID",{mid:u,value:E}),{at:h,ranges:g,watch:[["value",i]]}),_>0)c=u,e.frame(s("end = mid;"),e.say("SIM_GO_LEFT",{value:E,target:a}),{at:[[ve,[{name:"start",i:r},{name:"end",i:c}]]],ranges:c>r?[[ve,{lo:r,hi:c-1,label:"start..end-1"}]]:[],watch:[["value",i]]});else if(_<0)r=u+1,e.frame(s("start = mid + 1;"),e.say("SIM_GO_RIGHT",{value:E,target:a}),{at:[[ve,[{name:"start",i:r},{name:"end",i:c}]]],ranges:c>r?[[ve,{lo:r,hi:c-1,label:"start..end-1"}]]:[],watch:[["value",i]]});else{e.emitted.push(String(u)),e.frame(s("return mid;"),e.say("SIM_FOUND",{value:a,i:u}),{at:[[ve,[{name:"mid",i:u}]]],watch:[["value",i]]});return}}e.emitted.push("-1"),e.frame(s("return -1;"),e.say("SIM_NOT_FOUND",{value:a}),{watch:[["value",i]]})}},"linear-search":{code:Ni,args:1,usage:"value",run:(e,t,n)=>{const s=Ni.at,i=n[0],a=e.text(i),o=e.heap.cells(t).length;e.frame(1,e.say("SIM_SEARCH_FOR",{value:a}),{watch:[["value",i]]});for(let l=0;l<o;l++){const r=Tt(e.heap,e.heap.cell(t,l),i);if(e.frame(s("if (arr[i].equals(value))"),e.say(r?"SIM_FOUND":"SIM_CHECK",{value:r?a:Ae(e,t,l),i:l}),{at:[[ve,[{name:"i",i:l}]]],watch:[["value",i]]}),r){e.emitted.push(String(l)),e.frame(s("return i;"),e.say("SIM_FOUND",{value:a,i:l}),{at:[[ve,[{name:"i",i:l}]]],watch:[["value",i]]});return}}e.emitted.push("-1"),e.frame(s("return -1;"),e.say("SIM_NOT_FOUND",{value:a}),{watch:[["value",i]]})}},reverse:{code:_s,args:0,usage:"",run:(e,t)=>{e.frame(1,e.say("SIM_BEGIN")),Ai(e,t,0,e.heap.cells(t).length-1,_s.at),e.frame(_s.lines.length,e.say("SIM_END"))}},rotate:{code:$i,args:1,usage:"k",run:(e,t,n)=>{const s=$i.at,i=e.heap.cells(t).length;if(!i)return e.frame(s("int n"),e.say("SIM_EMPTY_ARRAY"));const a=(po(e,n[0],"k")%i+i)%i;e.frame(s("k = k % n;"),e.say("SIM_ROTATE",{k:a}),{watch:[["k",a]]});const o=r=>s(r,s("public static <T> void reverse")),l=(r,c,u)=>{e.frame(s(u),e.say("SIM_REVERSE_PART",{lo:r,hi:c}),{ranges:r<=c?[[ve,{lo:r,hi:c,label:"lo..hi"}]]:[],watch:[["k",a]]}),Ai(e,t,r,c,o)};l(0,a-1,"reverse(array, 0, k - 1);"),l(a,i-1,"reverse(array, k, n - 1);"),l(0,i-1,"reverse(array, 0, n - 1);"),e.frame(s("reverse(array, 0, n - 1);")+1,e.say("SIM_END"))}}};function Ai(e,t,n,s,i){for(;n<s;){const a=Ae(e,t,n),o=Ae(e,t,s);gn(e,t,n,s),e.frame(i("array[hi] = temp;"),e.say("SIM_SWAPPED",{a,b:o}),{at:[[ve,[{name:"lo",i:n},{name:"hi",i:s}]]]}),n++,s--}}const mo={bubble:"bubble-sort",insertion:"insertion-sort",selection:"selection-sort",merge:"merge-sort",mergesort:"merge-sort",quick:"quick-sort",quicksort:"quick-sort",heapsort:"heap-sort",binarysearch:"binary-search",linearsearch:"linear-search",sequentialsearch:"linear-search","sequential-search":"linear-search"},go=e=>e&&Array.isArray(e.f)?e.f:[];function zi(e,t){const n=e.heap.get(t),s=Array.isArray(n.e)?n.e:[];if(!s.length||!s.every(r=>Array.isArray(r)&&r.length===2&&Oe(r[0])))return null;const i=s.map(r=>r[0]),a=new Map(i.map((r,c)=>[r.v,c])),o=[];let l=!1;for(const[,r]of s){const c=[];if(G(r)&&e.heap.has(r.r)){const u=e.heap.get(r.r);if(u.k==="coll"||u.k==="arr")for(const h of u.e??[]){if(!Oe(h)||!a.has(h.v))return null;c.push({to:a.get(h.v),w:null})}else if(u.k==="map")for(const h of u.e??[]){if(!Array.isArray(h)||!Oe(h[0])||!a.has(h[0].v)||!Oe(h[1]))return null;c.push({to:a.get(h[0].v),w:Number(h[1].v)}),l=!0}else return null}else if(r!==null)return null;o.push(c)}return{kind:"map",labels:i.map(r=>r.v),values:i,adj:o,weighted:l}}function Oi(e,t){const n=e.heap.get(t);if(n.k!=="arr"&&n.k!=="coll")return null;const s=[];for(const i of n.e??[]){if(!G(i)||!e.heap.has(i.r))return null;const a=e.heap.get(i.r);if(a.k!=="arr"&&a.k!=="coll")return null;s.push(a.e??[])}return s}function Ri(e,t,n){const s=e.length;if(!s||e.some(c=>c.length!==s||c.some(u=>!Oe(u)||!Number.isFinite(Number(u.v)))))return null;const i=Math.min(n??s,s),a=e.map(c=>c.map(u=>Number(u.v))),o=a.some(c=>c.some(u=>u!==0&&u!==1)),l=Array.from({length:i},(c,u)=>t?.[u]??String(u)),r=l.map((c,u)=>l.map((h,g)=>({to:g,w:o?a[u][g]:null})).filter(h=>a[u][h.to]!==0));return{kind:"matrix",labels:l,values:l.map((c,u)=>({t:"int",v:String(u)})),adj:r,weighted:o}}function Ci(e){const t=e.length,n=[];for(const i of e){const a=[];for(const o of i){const l=Oe(o)?Number(o.v):NaN;if(!Number.isInteger(l)||l<0||l>=t)return null;a.push({to:l,w:null})}n.push(a)}const s=e.map((i,a)=>String(a));return{kind:"index",labels:s,values:s.map(i=>({t:"int",v:i})),adj:n,weighted:!1}}function xo(e,t){if(!G(t)||!e.heap.has(t.r))return null;const n=e.heap.get(t.r);if(n.k==="map")return zi(e,t.r);if(n.k==="arr"||n.k==="coll"){const i=Oi(e,t.r);return i?Ri(i,null,null)??Ci(i):null}if(n.k!=="obj")return null;const s=go(n);for(const i of s){if(!G(i[1])||!e.heap.has(i[1].r))continue;if(e.heap.get(i[1].r).k==="map"){const o=zi(e,i[1].r);if(o)return o}}for(const i of s){if(!G(i[1])||!e.heap.has(i[1].r))continue;const a=Oi(e,i[1].r);if(!a)continue;let o=null,l=null;for(const c of s){if(Oe(c[1])&&/^(num_?vertices|n|size|vertexcount|count)$/i.test(c[0])&&(l=Number(c[1].v)),c===i||!G(c[1])||!e.heap.has(c[1].r))continue;const u=e.heap.get(c[1].r);u.k==="arr"&&(u.e??[]).length>=a.length&&(o=(u.e??[]).map((h,g)=>Oe(h)?h.v:G(h)?e.text(h):String(g)))}const r=Ri(a,o,l)??Ci(a);if(r)return r}return null}const Pi=re(`
public void DFS(T startVertex) {
    Set<T> visited = new HashSet<>();
    DFSUtil(startVertex, visited);
}

private void DFSUtil(T vertex, Set<T> visited) {
    // Mark the current node as visited and print it
    visited.add(vertex);
    System.out.print(vertex + " ");

    // Recur for all the vertices adjacent to this vertex
    for (T neighbor : getNeighbors(vertex)) {
        if (!visited.contains(neighbor)) {
            DFSUtil(neighbor, visited);
        }
    }
}`),Di=re(`
public void DFSNonRecursive(T startVertex) {
    Set<T> visited = new HashSet<>();
    Stack<T> stack = new Stack<>();
    stack.push(startVertex);

    while (!stack.isEmpty()) {
        T vertex = stack.pop();
        if (!visited.contains(vertex)) {
            visited.add(vertex);
            System.out.print(vertex + " ");
            for (T neighbor : getNeighbors(vertex)) {
                if (!visited.contains(neighbor)) {
                    stack.push(neighbor);
                }
            }
        }
    }
}`),ji=re(`
public void BFS(T startVertex) {
    Set<T> visited = new HashSet<>();
    Queue<T> queue = new LinkedList<>();

    visited.add(startVertex);
    queue.add(startVertex);

    while (!queue.isEmpty()) {
        T vertex = queue.poll();
        System.out.print(vertex + " ");

        for (T neighbor : getNeighbors(vertex)) {
            if (!visited.contains(neighbor)) {
                visited.add(neighbor);
                queue.add(neighbor);
            }
        }
    }
}`),Vi=re(`
public int shortestPath(T startVertex, T endVertex) {
    Set<T> visited = new HashSet<>();
    Queue<T> queue = new LinkedList<>();

    visited.add(startVertex);
    queue.add(startVertex);

    int elementsAtLevel;
    int level = 0;
    while (!queue.isEmpty()) {
        elementsAtLevel = queue.size();
        while (elementsAtLevel > 0) {
            T vertex = queue.poll();
            if (vertex.equals(endVertex))
                return level;
            for (T neighbor : getNeighbors(vertex)) {
                if (!visited.contains(neighbor)) {
                    visited.add(neighbor);
                    queue.add(neighbor);
                }
            }
            elementsAtLevel--;
        }
        level++;
    }
    return -1;
}`),Hi=re(`
// DFS utility function used for topological sorting
private void topologicalSortUtil(T vertex, Set<T> visited, Stack<T> stack) {
    visited.add(vertex);
    for (T neighbor : getNeighbors(vertex)) {
        if (!visited.contains(neighbor)) {
            topologicalSortUtil(neighbor, visited, stack);
        }
    }
    stack.push(vertex);
}

public List<T> topologicalSort() {
    Stack<T> stack = new Stack<>();
    Set<T> visited = new HashSet<>();
    for (T vertex : adjacencyList.keySet()) {
        if (!visited.contains(vertex)) {
            topologicalSortUtil(vertex, visited, stack);
        }
    }
    List<T> order = new ArrayList<>();
    while (!stack.isEmpty()) {
        order.add(stack.pop());
    }
    return order;
}`),Ui=re(`
public Map<T, Integer> shortestPath(T startVertex) {
    Map<T, Integer> distances = new HashMap<>();
    PriorityQueue<T> queue = new PriorityQueue<>(Comparator.comparingInt(distances::get));
    Set<T> explored = new HashSet<>();

    // Initialize distances
    for (T vertex : adjacencyList.keySet()) {
        distances.put(vertex, Integer.MAX_VALUE);
    }
    distances.put(startVertex, 0);

    queue.add(startVertex);

    while (!queue.isEmpty()) {
        T current = queue.poll();
        explored.add(current);

        for (Map.Entry<T, Integer> neighborEntry : adjacencyList.get(current).entrySet()) {
            T neighbor = neighborEntry.getKey();
            int newDist = distances.get(current) + neighborEntry.getValue();

            if (newDist < distances.get(neighbor)) {
                distances.put(neighbor, newDist);

                // Update priority queue
                if (!explored.contains(neighbor)) {
                    queue.add(neighbor);
                }
            }
        }
    }

    return distances;
}`),Fi=re(`
public List<Edge> prim(int startVertexIndex) {
    List<Edge> mstEdges = new ArrayList<>();
    Queue<Edge> q = new PriorityQueue<>(Comparator.comparingInt(Edge::getWeight));
    boolean included[] = new boolean[numVertices];
    for(int i=0;i<numVertices;i++) {
        included[i] = false;
    }
    included[startVertexIndex] = true;
    for(int i=0;i<numVertices;i++) {
        if(isEdge(startVertexIndex,i)) {
            q.add(new Edge(startVertexIndex, i, matrix[startVertexIndex][i]));
        }
    }
    while(!q.isEmpty()) {
        Edge e = q.poll();
        if(!included[e.getTo()]) {
            included[e.getTo()] = true;
            mstEdges.add(e);
            for(int i=0;i<numVertices;i++) {
                if(!included[i] && isEdge(e.getTo(),i)) {
                    q.add(new Edge(e.getTo(), i, matrix[e.getTo()][i]));
                }
            }
        }
    }
    return mstEdges;
}`),Bi=re(`
private void union(int u, int v, int[] trees) {
    int findWhat, replaceWith;

    if(u<v) {
        findWhat = trees[v];
        replaceWith = trees[u];
    } else {
        findWhat = trees[u];
        replaceWith = trees[v];
    }

    for(int i=0;i<trees.length;i++) {
        if(trees[i] == findWhat) {
            trees[i] = replaceWith;
        }
    }
}

public List<Edge> kruskal() {
    List<Edge> mstEdges = new ArrayList<>();
    List<Edge> allEdges = getAllEdges();

    allEdges.sort(Comparator.comparingInt(Edge::getWeight));

    int trees[] = new int[numVertices];
    for(int i=0;i<numVertices;i++)
        trees[i] = i;

    for(Edge e: allEdges) {
        if(trees[e.getFrom()] != trees[e.getTo()]) {
            mstEdges.add(e);
            union(e.getFrom(), e.getTo(), trees);
        }
    }
    return mstEdges;
}`);function sn(e,t,n){const s=e.text(n??null),i=t.labels.indexOf(s);if(i>=0)return i;const a=t.labels.indexOf(s.replace(/^"(.*)"$/,"$1"));if(a>=0)return a;const o=Number(s);if(Number.isInteger(o)&&o>=0&&o<t.labels.length)return o;throw new Re("SIM_NO_VERTEX",{value:s,list:t.labels.join(", ")})}function We(e,t,n,s="coll"){const i=e.heap.add({k:s,c:n,n:0,e:[]});return e.set(t,{r:i}),{id:i,get items(){return e.heap.get(i).e},set(a){e.heap.get(i).e=a,e.heap.get(i).n=a.length}}}class Bt{constructor(t,n){this.r=t,this.g=n}r;g;v(t){return this.g.values[t]}mark(t){return{t:"String",v:this.g.labels[t]}}label(t){return this.g.labels[t]}ring(t,...n){return{nodes:n.map(s=>({name:t,v:this.mark(s)}))}}visit(t){this.r.visited.push(this.mark(t))}}const ni={dfs:{args:1,usage:"start",code:Pi,run:(e,t,[n])=>{const s=Pi,i=new Bt(e,t),a=sn(e,t,n),o=We(e,"visited","HashSet"),l=new Set,r=(c,u)=>{l.add(c),o.set([...o.items,i.v(c)]),i.visit(c),e.emitted.push(i.label(c)),e.frame(s.at('System.out.print(vertex + " ");'),e.say("SIM_VISIT",{value:i.label(c)}),{...i.ring("vertex",c),watch:[["depth",u]]});for(const h of t.adj[c]){if(l.has(h.to)){e.frame(s.at("if (!visited.contains(neighbor)) {"),e.say("SIM_ALREADY_VISITED",{value:i.label(h.to)}),{nodes:[...i.ring("vertex",c).nodes,...i.ring("neighbor",h.to).nodes],watch:[["depth",u]]});continue}e.frame(s.at("DFSUtil(neighbor, visited);"),e.say("SIM_GO_DEEPER",{value:i.label(h.to),from:i.label(c)}),{nodes:[...i.ring("vertex",c).nodes,...i.ring("neighbor",h.to).nodes],watch:[["depth",u]]}),r(h.to,u+1)}e.frame(s.lines.length-1,e.say("SIM_BACK_FROM",{value:i.label(c)}),{...i.ring("vertex",c),watch:[["depth",u]]})};e.frame(s.at("DFSUtil(startVertex, visited);"),e.say("SIM_START_AT",{value:i.label(a)}),i.ring("vertex",a)),r(a,0),e.frame(s.lines.length,e.say("SIM_TRAVERSAL_DONE",{order:e.emitted.join(" ")}))}},"dfs-nonrecursive":{args:1,usage:"start",code:Di,run:(e,t,[n])=>{const s=Di,i=new Bt(e,t),a=sn(e,t,n),o=We(e,"visited","HashSet"),l=We(e,"stack","Stack"),r=new Set,c=[a];for(l.set(c.map(u=>i.v(u))),e.frame(s.at("stack.push(startVertex);"),e.say("SIM_PUSH",{value:i.label(a)}),i.ring("vertex",a));c.length;){const u=c.pop();if(l.set(c.map(h=>i.v(h))),r.has(u)){e.frame(s.at("if (!visited.contains(vertex)) {"),e.say("SIM_ALREADY_VISITED",{value:i.label(u)}),i.ring("vertex",u));continue}r.add(u),o.set([...o.items,i.v(u)]),i.visit(u),e.emitted.push(i.label(u)),e.frame(s.at('System.out.print(vertex + " ");'),e.say("SIM_VISIT",{value:i.label(u)}),i.ring("vertex",u));for(const h of t.adj[u])r.has(h.to)||(c.push(h.to),l.set(c.map(g=>i.v(g))),e.frame(s.at("stack.push(neighbor);"),e.say("SIM_PUSH",{value:i.label(h.to)}),{nodes:[...i.ring("vertex",u).nodes,...i.ring("neighbor",h.to).nodes]}))}e.frame(s.lines.length,e.say("SIM_TRAVERSAL_DONE",{order:e.emitted.join(" ")}))}},bfs:{args:1,usage:"start",code:ji,run:(e,t,[n])=>{const s=ji,i=new Bt(e,t),a=sn(e,t,n),o=We(e,"visited","HashSet"),l=We(e,"queue","LinkedList"),r=new Set([a]),c=[a];for(o.set([i.v(a)]),l.set([i.v(a)]),i.visit(a),e.frame(s.at("queue.add(startVertex);"),e.say("SIM_ENQUEUE_VERTEX",{value:i.label(a)}),i.ring("vertex",a));c.length;){const u=c.shift();l.set(c.map(h=>i.v(h))),e.emitted.push(i.label(u)),e.frame(s.at('System.out.print(vertex + " ");'),e.say("SIM_VISIT",{value:i.label(u)}),i.ring("vertex",u));for(const h of t.adj[u])r.has(h.to)||(r.add(h.to),c.push(h.to),o.set([...o.items,i.v(h.to)]),l.set(c.map(g=>i.v(g))),i.visit(h.to),e.frame(s.at("queue.add(neighbor);"),e.say("SIM_ENQUEUE_VERTEX",{value:i.label(h.to)}),{nodes:[...i.ring("vertex",u).nodes,...i.ring("neighbor",h.to).nodes]}))}e.frame(s.lines.length,e.say("SIM_TRAVERSAL_DONE",{order:e.emitted.join(" ")}))}},"shortest-path":{args:2,usage:"start, end",code:Vi,run:(e,t,[n,s])=>{const i=Vi,a=new Bt(e,t),o=sn(e,t,n),l=sn(e,t,s),r=We(e,"visited","HashSet"),c=We(e,"queue","LinkedList"),u=new Set([o]),h=[o];r.set([a.v(o)]),c.set([a.v(o)]),a.visit(o);let g=0;for(e.frame(i.at("queue.add(startVertex);"),e.say("SIM_SHORTEST",{a:a.label(o),b:a.label(l)}),{...a.ring("vertex",o),watch:[["level",g]]});h.length;){let _=h.length;for(e.frame(i.at("elementsAtLevel = queue.size();"),e.say("SIM_LEVEL",{level:g,n:_}),{watch:[["level",g],["elementsAtLevel",_]]});_>0;){const E=h.shift();if(c.set(h.map(M=>a.v(M))),E===l){e.emitted.push(String(g)),e.frame(i.at("return level;"),e.say("SIM_REACHED",{value:a.label(l),level:g}),{...a.ring("vertex",E),watch:[["level",g]]});return}e.frame(i.at("if (vertex.equals(endVertex))"),e.say("SIM_NOT_YET",{value:a.label(E)}),{...a.ring("vertex",E),watch:[["level",g],["elementsAtLevel",_]]});for(const M of t.adj[E])u.has(M.to)||(u.add(M.to),h.push(M.to),r.set([...r.items,a.v(M.to)]),c.set(h.map(x=>a.v(x))),a.visit(M.to),e.frame(i.at("queue.add(neighbor);"),e.say("SIM_ENQUEUE_VERTEX",{value:a.label(M.to)}),{nodes:[...a.ring("vertex",E).nodes,...a.ring("neighbor",M.to).nodes],watch:[["level",g],["elementsAtLevel",_]]}));_--}g++}e.emitted.push("-1"),e.frame(i.at("return -1;"),e.say("SIM_UNREACHABLE",{value:a.label(l)}))}},"topological-sort":{args:0,usage:"",code:Hi,run:(e,t)=>{const n=Hi,s=new Bt(e,t),i=We(e,"visited","HashSet"),a=We(e,"stack","Stack"),o=new Set,l=[],r=u=>{o.add(u),i.set([...i.items,s.v(u)]),s.visit(u),e.frame(n.at("visited.add(vertex);"),e.say("SIM_VISIT",{value:s.label(u)}),s.ring("vertex",u));for(const h of t.adj[u])o.has(h.to)||(e.frame(n.at("topologicalSortUtil(neighbor, visited, stack);"),e.say("SIM_GO_DEEPER",{value:s.label(h.to),from:s.label(u)}),{nodes:[...s.ring("vertex",u).nodes,...s.ring("neighbor",h.to).nodes]}),r(h.to));l.push(u),a.set(l.map(h=>s.v(h))),e.frame(n.at("stack.push(vertex);"),e.say("SIM_DONE_PUSH",{value:s.label(u)}),s.ring("vertex",u))};for(let u=0;u<t.labels.length;u++)o.has(u)||(e.frame(n.at("topologicalSortUtil(vertex, visited, stack);",n.at("public List<T> topologicalSort()")),e.say("SIM_START_AT",{value:s.label(u)}),s.ring("vertex",u)),r(u));const c=We(e,"order","ArrayList");for(;l.length;){const u=l.pop();a.set(l.map(h=>s.v(h))),c.set([...c.items,s.v(u)]),e.emitted.push(s.label(u)),e.frame(n.at("order.add(stack.pop());"),e.say("SIM_ORDER_ADD",{value:s.label(u)}),s.ring("vertex",u))}e.frame(n.at("return order;"),e.say("SIM_TOPO_DONE",{order:e.emitted.join(" ")}))}},dijkstra:{args:1,usage:"start",weighted:!0,code:Ui,run:(e,t,[n])=>{const s=Ui,i=new Bt(e,t),a=sn(e,t,n),o=t.labels.map(()=>1/0),l=We(e,"distances","HashMap","map"),r=We(e,"queue","PriorityQueue"),c=We(e,"explored","HashSet"),u=()=>l.set(t.labels.map((E,M)=>[i.v(M),{t:"Integer",v:o[M]===1/0?"MAX_VALUE":String(o[M])}])),h=[],g=()=>r.set(h.map(E=>i.v(E))),_=new Set;for(u(),e.frame(s.at("distances.put(vertex, Integer.MAX_VALUE);"),e.say("SIM_DIST_INIT")),o[a]=0,u(),h.push(a),g(),e.frame(s.at("queue.add(startVertex);"),e.say("SIM_DIST_START",{value:i.label(a)}),i.ring("current",a));h.length;){let E=0;for(let x=1;x<h.length;x++)o[h[x]]<o[h[E]]&&(E=x);const M=h.splice(E,1)[0];g(),_.add(M),c.set([..._].map(x=>i.v(x))),i.visit(M),e.frame(s.at("explored.add(current);"),e.say("SIM_DIST_POLL",{value:i.label(M),d:o[M]}),i.ring("current",M));for(const x of t.adj[M]){const v=x.w??1,m=o[M]+v;if(m<o[x.to]){const y=o[x.to];o[x.to]=m,u(),_.has(x.to)||(h.push(x.to),g()),e.frame(s.at("distances.put(neighbor, newDist);"),e.say("SIM_DIST_BETTER",{value:i.label(x.to),d:m,old:y===1/0?"∞":y,via:i.label(M)}),{nodes:[...i.ring("current",M).nodes,...i.ring("neighbor",x.to).nodes],watch:[["newDist",m]]})}else e.frame(s.at("if (newDist < distances.get(neighbor)) {"),e.say("SIM_DIST_NOT_BETTER",{value:i.label(x.to),d:m,old:o[x.to]}),{nodes:[...i.ring("current",M).nodes,...i.ring("neighbor",x.to).nodes],watch:[["newDist",m]]})}}e.emitted.push(...t.labels.map((E,M)=>`${E}=${o[M]===1/0?"∞":o[M]}`)),e.frame(s.at("return distances;"),e.say("SIM_DIST_DONE"))}},prim:{args:1,usage:"start",weighted:!0,code:Fi,run:(e,t,[n])=>{const s=Fi,i=new Bt(e,t),a=sn(e,t,n),o=t.labels.length,l=e.heap.add({k:"arr",c:"boolean[]",n:o,e:t.labels.map(()=>({t:"boolean",v:"false"}))});e.set("included",{r:l});const r=We(e,"q","PriorityQueue"),c=We(e,"mstEdges","ArrayList"),u=[],h=[],g=v=>`${i.label(v.from)}-${i.label(v.to)} (${v.w})`,_=()=>r.set([...u].sort((v,m)=>v.w-m.w).map(v=>({t:"Edge",v:g(v)}))),E=()=>c.set(h.map(v=>({t:"Edge",v:g(v)}))),M=v=>{e.heap.setCell(l,v,{t:"boolean",v:"true"}),i.visit(v)};M(a),e.frame(s.at("included[startVertexIndex] = true;"),e.say("SIM_PRIM_START",{value:i.label(a)}),i.ring("start",a));for(const v of t.adj[a])u.push({from:a,to:v.to,w:v.w??1});_(),e.frame(s.at("q.add(new Edge(startVertexIndex, i, matrix[startVertexIndex][i]));"),e.say("SIM_PRIM_EDGES",{value:i.label(a),n:u.length}),i.ring("start",a));const x=v=>e.heap.cell(l,v).v==="true";for(;u.length;){let v=0;for(let y=1;y<u.length;y++)u[y].w<u[v].w&&(v=y);const m=u.splice(v,1)[0];if(_(),x(m.to)){e.frame(s.at("if(!included[e.getTo()]) {"),e.say("SIM_PRIM_SKIP",{edge:g(m),value:i.label(m.to)}),{nodes:[...i.ring("from",m.from).nodes,...i.ring("to",m.to).nodes]});continue}M(m.to),h.push(m),E(),e.emitted.push(g(m)),e.frame(s.at("mstEdges.add(e);"),e.say("SIM_PRIM_TAKE",{edge:g(m),value:i.label(m.to)}),{nodes:[...i.ring("from",m.from).nodes,...i.ring("to",m.to).nodes]});for(const y of t.adj[m.to])x(y.to)||u.push({from:m.to,to:y.to,w:y.w??1});_(),e.frame(s.at("q.add(new Edge(e.getTo(), i, matrix[e.getTo()][i]));"),e.say("SIM_PRIM_MORE",{value:i.label(m.to)}),i.ring("to",m.to))}e.frame(s.at("return mstEdges;"),e.say("SIM_MST_DONE",{w:h.reduce((v,m)=>v+m.w,0),n:h.length}))}},kruskal:{args:0,usage:"",weighted:!0,code:Bi,run:(e,t)=>{const n=Bi,s=new Bt(e,t),i=t.labels.length,a=[];for(let h=0;h<i;h++)for(const g of[...t.adj[h]].sort((_,E)=>_.to-E.to))a.push({from:h,to:g.to,w:g.w??1});a.sort((h,g)=>h.w-g.w);const o=h=>`${s.label(h.from)}-${s.label(h.to)} (${h.w})`,l=e.heap.add({k:"arr",c:"int[]",n:i,e:t.labels.map((h,g)=>({t:"int",v:String(g)}))});e.set("trees",{r:l});const r=We(e,"mstEdges","ArrayList"),c=[],u=h=>Number(e.heap.cell(l,h).v);e.frame(n.at("allEdges.sort(Comparator.comparingInt(Edge::getWeight));"),e.say("SIM_KRUSKAL_SORT",{n:a.length,list:a.slice(0,12).map(o).join(", ")+(a.length>12?", …":"")})),e.frame(n.at("trees[i] = i;"),e.say("SIM_KRUSKAL_TREES"));for(const h of a){const g=[[{id:l},[{name:"from",i:h.from},{name:"to",i:h.to}]]];if(u(h.from)===u(h.to)){e.frame(n.at("if(trees[e.getFrom()] != trees[e.getTo()]) {"),e.say("SIM_KRUSKAL_SKIP",{edge:o(h),t:u(h.from)}),{at:g,nodes:[...s.ring("from",h.from).nodes,...s.ring("to",h.to).nodes]});continue}c.push(h),r.set(c.map(M=>({t:"Edge",v:o(M)}))),s.visit(h.from),s.visit(h.to),e.emitted.push(o(h)),e.frame(n.at("mstEdges.add(e);"),e.say("SIM_KRUSKAL_TAKE",{edge:o(h)}),{at:g,nodes:[...s.ring("from",h.from).nodes,...s.ring("to",h.to).nodes]});const[_,E]=h.from<h.to?[u(h.to),u(h.from)]:[u(h.from),u(h.to)];for(let M=0;M<i;M++)u(M)===_&&e.heap.setCell(l,M,{t:"int",v:String(E)});e.frame(n.at("trees[i] = replaceWith;"),e.say("SIM_KRUSKAL_UNION",{a:_,b:E}),{at:g})}e.frame(n.at("return mstEdges;"),e.say("SIM_MST_DONE",{w:c.reduce((h,g)=>h+g.w,0),n:c.length}))}}},yo={dfsnonrecursive:"dfs-nonrecursive","dfs-iterative":"dfs-nonrecursive",dfsiterative:"dfs-nonrecursive",shortestpath:"shortest-path","shortest-unweighted-path":"shortest-path",topologicalsort:"topological-sort",topological:"topological-sort",topo:"topological-sort","shortest-paths":"dijkstra",mst:"kruskal"},Lt=e=>e&&Array.isArray(e.f)?e.f:[];function vo(e,t,n){if(!G(t)||!e.heap.has(t.r))return null;const s=e.heap.get(t.r);if(s.k!=="obj")return null;const i=Lt(s).filter(E=>G(E[1])&&e.heap.has(E[1].r)&&(e.heap.get(E[1].r).k==="arr"||e.heap.get(E[1].r).k==="coll"&&/^(list|vector<.*)$/.test(e.heap.get(E[1].r).c)));if(i.length!==1)return null;const a=i[0][1].r,o=e.heap.cells(a),l=E=>G(E)&&e.heap.has(E.r)?e.heap.get(E.r):void 0,r=E=>Lt(E).find(M=>/^key$/i.test(M[0]))?.[0],c=E=>Lt(E).find(M=>/^(succ|next|link)$/i.test(M[0]))?.[0];let u=null,h=null,g=null;for(const E of o){if(E===null||G(E)&&n[String(E.r)])continue;const M=l(E);if(!M)return null;if(r(M)){if(g==="cbht")return null;g="obht",u??=Ki(M);continue}const x=c(M),v=Lt(M).find(y=>y[0]!==x&&G(y[1]))?.[0],m=v?l(e.heap.field(E.r,v)):void 0;if(!x||!v||!r(m)||g==="obht")return null;g="cbht",h??={c:M.c,elem:v,next:x,f:Lt(M).map(y=>[y[0],null,y[2]])},u??=Ki(m)}if(g??=/OBHT|open|prob/i.test(s.c)?"obht":/CBHT|chain|closed/i.test(s.c)?"cbht":null,!g)return null;const _=Object.entries(n).find(([,E])=>/former|deleted|tomb/i.test(E))?.[0];return{kind:g,holder:t.r,buckets:a,entry:u??{c:"MapEntry",key:"key",value:"value",f:[["key",null,"K"],["value",null,"E"]]},node:h??{c:"SLLNode",elem:"element",next:"succ",f:[["element",null,"E"],["succ",null,"SLLNode"]]},former:_!==void 0?Number(_):null,occupancy:Lt(s).find(E=>/^occupancy$/i.test(E[0]))?.[0]??null}}function Ki(e){const t=Lt(e).find(s=>/^key$/i.test(s[0]))[0],n=Lt(e).find(s=>/^(value|val|element|data|info)$/i.test(s[0]))?.[0]??Lt(e).find(s=>s[0]!==t)?.[0]??"value";return{c:e.c,key:t,value:n,f:Lt(e).map(s=>[s[0],null,s[2]])}}function Eo(e){if(!Oe(e))return 0n;if(/^(int|Integer|long|Long|short|byte)$/.test(e.t)&&/^-?\d+$/.test(e.v))return BigInt(e.v);let t=0;for(const n of e.v)t=Math.imul(31,t)+n.charCodeAt(0)|0;return BigInt(t)}function So(e,t,n,s){const i=e.hashes?.[t];if(i&&typeof i.b=="number")return{b:i.b,h:i.h};const a=i?BigInt(i.h):Eo(n),o=a<0n?-a:a;return{b:Number(o%BigInt(Math.max(1,s))),h:a.toString()}}const bo=re(`
private int hash(K key) {
    // Translate key to an index of the array buckets.
    return Math.abs(key.hashCode()) % buckets.length;
}

public SLLNode<MapEntry<K, E>> search(K targetKey) {
    int b = hash(targetKey);
    SLLNode<MapEntry<K, E>> currNode = buckets[b];
    while (currNode != null) {
        MapEntry<K, E> currEntry = currNode.element;
        if (currEntry.key.equals(targetKey)) return currNode;
        else currNode = currNode.succ;
    }
    return null;
}

public void insert(K key, E val) {
    // Insert the entry <key, val> into this CBHT.
    // If entry with same key exists, overwrite it.
    MapEntry<K, E> newEntry = new MapEntry<>(key, val);
    int b = hash(key);
    SLLNode<MapEntry<K, E>> currNode = buckets[b];
    while (currNode != null) {
        MapEntry<K, E> currEntry = currNode.element;
        if (currEntry.key.equals(key)) {
            // Make newEntry replace the existing entry ...
            currNode.element = newEntry;
            return;
        } else currNode = currNode.succ;
    }
    // Insert newEntry at the front of the SLL in bucket b ...
    buckets[b] = new SLLNode<>(newEntry, buckets[b]);
}

public void delete(K key) {
    int b = hash(key);
    SLLNode<MapEntry<K, E>> predNode = null, currNode = buckets[b];
    while (currNode != null) {
        MapEntry<K, E> currEntry = currNode.element;
        if (currEntry.key.equals(key)) {
            if (predNode == null) buckets[b] = currNode.succ;
            else predNode.succ = currNode.succ;
            return;
        } else {
            predNode = currNode;
            currNode = currNode.succ;
        }
    }
}`),_o=re(`
private int hash(K key) {
    // Translate key to an index of the array buckets.
    return Math.abs(key.hashCode()) % buckets.length;
}

public int search(K targetKey) {
    int b = hash(targetKey);
    for (int n_search = 0; n_search < buckets.length; n_search++) {
        MapEntry<K, E> currEntry = buckets[b];
        if (currEntry == null) return NONE;
        else if (currEntry.key.equals(targetKey)) return b;
        else b = (b + 1) % buckets.length;
    }
    return NONE;
}

public void insert(K key, E val) {
    MapEntry<K, E> newEntry = new MapEntry<K, E>(key, val);
    int b = hash(key);
    int n_search = 0;
    Integer free_position = null;
    Integer existing_position = null;
    while (n_search < buckets.length) {
        MapEntry<K, E> currEntry = buckets[b];
        if (currEntry == null) {
            if (free_position == null) free_position = b;
            break;
        } else if (key.equals(currEntry.key)) {
            existing_position = b;
            break;
        } else {
            if (currEntry == former && free_position == null) {
                free_position = b;
            }
            b = (b + 1) % buckets.length;
            n_search++;
        }
    }
    if (existing_position != null)
        buckets[existing_position] = newEntry;
    else if (free_position != null) {
        buckets[free_position] = newEntry;
        if (++occupancy == buckets.length) {
            System.out.println("Hash tabelata e polna!!!");
        }
    } else {
        // failed to insert, table was already full
    }
}

public void delete(K key) {
    int b = hash(key);
    int n_search = 0;
    while (n_search < buckets.length) {
        MapEntry<K, E> currEntry = buckets[b];
        if (currEntry == null) return;
        else if (currEntry.key.equals(key)) {
            buckets[b] = former;
            return;
        } else {
            b = (b + 1) % buckets.length;
            n_search++;
        }
    }
}`),jn=e=>e.kind==="cbht"?bo:_o;function ks(e,t,n,s,i){const a=jn(t),o=e.heap.cells(t.buckets).length,{b:l,h:r}=So(n,0,s,o);if(l<0||l>=o)throw new Re("SIM_BAD_BUCKET",{b:l,m:o});const c=typeof n.hashes?.[0]?.b=="number";return e.emitted.push(c?`hash(${e.text(s)}) = ${l}`:`|${r}| % ${o} = ${l}`),e.frame(a.at("int b = hash(",a.at(i)),e.say(c?"SIM_HASH_OWN":"SIM_HASH",{key:e.text(s),h:r,m:o,b:l}),{at:[[{id:t.buckets},[{name:"b",i:l}]]]}),l}const Et=(e,t,n)=>G(n)?e.heap.field(n.r,t.entry.key):null;function ko(e,t,n,s){return{r:e.heap.add({k:"obj",c:t.entry.c,f:t.entry.f.map(([i,,a])=>[i,i===t.entry.key?n:i===t.entry.value?s:null,a]),s:`<${e.text(n)},${e.text(s)}>`})}}const si={insert:{args:2,usage:"key, value",run:(e,t,n)=>{const[s,i]=n.args,a=jn(t),o=E=>a.at(E,a.at("public void insert")),l=ko(e,t,s,i);e.frame(o("newEntry = new MapEntry"),e.say("SIM_NEW_ENTRY",{key:e.text(s),value:e.text(i)}));const r=ks(e,t,n,s,"public void insert"),c=E=>({at:[[{id:t.buckets},E]]});if(t.kind==="cbht"){let E=e.heap.cell(t.buckets,r);for(e.frame(o("currNode = buckets[b];"),e.say(E===null?"SIM_BUCKET_EMPTY":"SIM_BUCKET_CHAIN",{b:r}),{...c([{name:"b",i:r}]),nodes:G(E)?[{name:"currNode",v:E}]:[]});G(E);){const x=e.heap.field(E.r,t.node.elem),v=Tt(e.heap,Et(e,t,x),s);if(e.frame(o("if (currEntry.key.equals(key))"),e.say(v?"SIM_SAME_KEY":"SIM_OTHER_KEY",{key:e.text(Et(e,t,x)),target:e.text(s)}),{...c([{name:"b",i:r}]),nodes:[{name:"currNode",v:E}]}),v){e.heap.setField(E.r,t.node.elem,l),e.frame(o("currNode.element = newEntry;"),e.say("SIM_REPLACED",{key:e.text(s),value:e.text(i)}),{...c([{name:"b",i:r}]),nodes:[{name:"currNode",v:E}]});return}E=e.heap.field(E.r,t.node.next)}const M={r:e.heap.add({k:"obj",c:t.node.c,f:t.node.f.map(([x,,v])=>[x,x===t.node.elem?l:x===t.node.next?e.heap.cell(t.buckets,r):null,v])})};e.heap.setCell(t.buckets,r,M),e.frame(o("buckets[b] = new SLLNode<>(newEntry, buckets[b]);"),e.say("SIM_CHAIN_FRONT",{key:e.text(s),b:r}),{...c([{name:"b",i:r}]),nodes:[{name:"new",v:M}]});return}const u=e.heap.cells(t.buckets).length;let h=r,g=null,_=null;for(let E=0;E<u;E++){const M=e.heap.cell(t.buckets,h),x=[{name:"b",i:h},...g!==null&&g!==h?[{name:"free",i:g}]:[]];if(M===null){g===null&&(g=h),e.frame(o("if (free_position == null) free_position = b;"),e.say("SIM_SLOT_EMPTY",{b:h}),c(x));break}const v=G(M)&&t.former!==null&&M.r===t.former;if(!v&&Tt(e.heap,Et(e,t,M),s)){_=h,e.frame(o("existing_position = b;"),e.say("SIM_SAME_KEY",{key:e.text(s),target:e.text(s)}),c(x));break}v&&g===null&&(g=h),e.frame(o("b = (b + 1) % buckets.length;"),e.say(v?"SIM_SLOT_FORMER":"SIM_SLOT_TAKEN",{b:h,key:e.text(Et(e,t,M)),next:(h+1)%u}),c(x)),h=(h+1)%u}if(_!==null)e.heap.setCell(t.buckets,_,l),e.frame(o("buckets[existing_position] = newEntry;"),e.say("SIM_REPLACED",{key:e.text(s),value:e.text(i)}),c([{name:"b",i:_}]));else if(g!==null){if(e.heap.setCell(t.buckets,g,l),t.occupancy){const E=e.heap.field(t.holder,t.occupancy);e.heap.setField(t.holder,t.occupancy,{t:Oe(E)?E.t:"int",v:String((Oe(E)?Number(E.v):0)+1)})}e.frame(o("buckets[free_position] = newEntry;"),e.say("SIM_PLACED_AT",{key:e.text(s),b:g}),c([{name:"b",i:g}]))}else e.frame(o("// failed to insert"),e.say("SIM_TABLE_FULL"))}},search:{args:1,usage:"key",run:(e,t,n)=>{const[s]=n.args,i=jn(t),a=c=>i.at(c,i.at("search(K targetKey)")),o=ks(e,t,n,s,"search(K targetKey)");if(t.kind==="cbht"){let c=e.heap.cell(t.buckets,o);for(e.frame(a("currNode = buckets[b];"),e.say(c===null?"SIM_BUCKET_EMPTY":"SIM_BUCKET_CHAIN",{b:o}),{at:[[{id:t.buckets},[{name:"b",i:o}]]],nodes:G(c)?[{name:"currNode",v:c}]:[]});G(c);){const u=e.heap.field(c.r,t.node.elem);if(Tt(e.heap,Et(e,t,u),s)){e.emitted.push(e.text(u)),e.frame(a("return currNode;"),e.say("SIM_FOUND_KEY",{key:e.text(s),value:e.text(u)}),{nodes:[{name:"currNode",v:c}]});return}e.frame(a("else currNode = currNode.succ;"),e.say("SIM_OTHER_KEY",{key:e.text(Et(e,t,u)),target:e.text(s)}),{nodes:[{name:"currNode",v:c}]}),c=e.heap.field(c.r,t.node.next)}e.emitted.push("null"),e.frame(a("return null;"),e.say("SIM_KEY_MISSING",{key:e.text(s)}));return}const l=e.heap.cells(t.buckets).length;let r=o;for(let c=0;c<l;c++){const u=e.heap.cell(t.buckets,r),h={at:[[{id:t.buckets},[{name:"b",i:r}]]]};if(u===null){e.emitted.push("NONE"),e.frame(a("if (currEntry == null) return NONE;"),e.say("SIM_KEY_MISSING",{key:e.text(s)}),h);return}const g=G(u)&&t.former!==null&&u.r===t.former;if(!g&&Tt(e.heap,Et(e,t,u),s)){e.emitted.push(String(r)),e.frame(a("return b;"),e.say("SIM_FOUND_AT",{key:e.text(s),b:r}),h);return}e.frame(a("else b = (b + 1) % buckets.length;"),e.say(g?"SIM_SLOT_FORMER_GO":"SIM_SLOT_TAKEN",{b:r,key:e.text(Et(e,t,u)),next:(r+1)%l}),h),r=(r+1)%l}e.emitted.push("NONE"),e.frame(i.at("return NONE;",i.at("return b;")),e.say("SIM_KEY_MISSING",{key:e.text(s)}))}},delete:{args:1,usage:"key",run:(e,t,n)=>{const[s]=n.args,i=jn(t),a=c=>i.at(c,i.at("public void delete")),o=ks(e,t,n,s,"public void delete");if(t.kind==="cbht"){let c=null,u=e.heap.cell(t.buckets,o);const h=()=>({at:[[{id:t.buckets},[{name:"b",i:o}]]],nodes:[...G(c)?[{name:"predNode",v:c}]:[],...G(u)?[{name:"currNode",v:u}]:[]]});for(e.frame(a("predNode = null, currNode = buckets[b];"),e.say(u===null?"SIM_BUCKET_EMPTY":"SIM_BUCKET_CHAIN",{b:o}),h());G(u);){const g=e.heap.field(u.r,t.node.elem);if(Tt(e.heap,Et(e,t,g),s)){const _=e.heap.field(u.r,t.node.next);c===null?(e.heap.setCell(t.buckets,o,_),e.frame(a("if (predNode == null) buckets[b] = currNode.succ;"),e.say("SIM_UNCHAIN_FIRST",{key:e.text(s),b:o}),h())):(e.heap.setField(c.r,t.node.next,_),e.frame(a("else predNode.succ = currNode.succ;"),e.say("SIM_UNCHAIN",{key:e.text(s)}),h()));return}c=u,u=e.heap.field(u.r,t.node.next),e.frame(a("currNode = currNode.succ;"),e.say("SIM_OTHER_KEY",{key:e.text(Et(e,t,g)),target:e.text(s)}),h())}e.frame(i.lines.length,e.say("SIM_KEY_MISSING",{key:e.text(s)}));return}const l=e.heap.cells(t.buckets).length;let r=o;for(let c=0;c<l;c++){const u=e.heap.cell(t.buckets,r),h={at:[[{id:t.buckets},[{name:"b",i:r}]]]};if(u===null){e.frame(a("if (currEntry == null) return;"),e.say("SIM_KEY_MISSING",{key:e.text(s)}),h);return}const g=G(u)&&t.former!==null&&u.r===t.former;if(!g&&Tt(e.heap,Et(e,t,u),s)){t.former===null&&(t.former=e.heap.add({k:"obj",c:t.entry.c,f:t.entry.f.map(([_,,E])=>[_,null,E])}),e.sentinels[String(t.former)]="former"),e.heap.setCell(t.buckets,r,{r:t.former}),e.frame(a("buckets[b] = former;"),e.say("SIM_FORMER",{key:e.text(s),b:r}),h);return}e.frame(a("b = (b + 1) % buckets.length;"),e.say(g?"SIM_SLOT_FORMER_GO":"SIM_SLOT_TAKEN",{b:r,key:e.text(Et(e,t,u)),next:(r+1)%l}),h),r=(r+1)%l}e.frame(i.lines.length,e.say("SIM_KEY_MISSING",{key:e.text(s)}))}}},wo={put:"insert",add:"insert",get:"search",find:"search",lookup:"search",remove:"delete"},Va=e=>{const t=`
public void insert(E elem) {
    if (size == elements.length)
        throw new RuntimeException("The heap is full");
    elements[size] = elem;
    int i = size++;
    while (i > 0 && compare(elements[i], elements[getParent(i)]) > 0) {
        swap(i, getParent(i));
        i = getParent(i);
    }
}

public E removeMax() {
    E max = elements[0];
    elements[0] = elements[size - 1];
    elements[--size] = null;
    adjust(0, size);
    return max;
}

void adjust(int i, int n){
    while (i < n) {
        int left = getLeft(i);
        int right = getRight(i);
        int largest = i;

        if ((left < n)&&(elements[left].compareTo(elements[largest]) > 0))
            largest = left;
        if ((right < n)&&(elements[right].compareTo(elements[largest]) > 0))
            largest = right;

        if (largest == i)
            break;

        swap(i, largest);
        i = largest;
    }
}

public void buildHeap() {
    int i;
    for (i=size/2-1;i>=0;i--)
        adjust(i, size);
}

public void heapSort() {
    int i;
    buildHeap();
    for (i=size;i>1;i--) {
        swap(0, i-1);
        adjust(0, i-1);
    }
}`;return re(e?t.replace(/> 0/g,"< 0").replace(/largest/g,"smallest").replace(/removeMax/g,"removeMin").replace(/E max = /,"E min = ").replace(/return max;/,"return min;"):t)},Mo=Va(!1),Io=Va(!0);function To(e,t,n){if(!G(t)||!e.heap.has(t.r))return null;const s=e.heap.get(t.r);if(s.k==="coll")return/^Priority(Blocking)?Queue$/.test(s.c)?{arr:t.r,holder:null,size:null,min:!0,grows:!0}:/^priority_queue</.test(s.c)?{arr:t.r,holder:null,size:null,min:!1,grows:!0}:/^(list|ArrayList|vector<.*)$/.test(s.c)?{arr:t.r,holder:null,size:null,min:!/max/.test(n)&&s.c==="list",grows:!0}:null;if(s.k==="arr")return{arr:t.r,holder:null,size:null,min:/min/.test(n),grows:!1};if(s.k!=="obj")return null;const i=s.f??[],a=i.filter(r=>G(r[1])&&e.heap.has(r[1].r)&&["arr","coll"].includes(e.heap.get(r[1].r).k));if(a.length!==1||!(/heap/i.test(s.c)||/^(elements|heap|elems|data)$/i.test(a[0][0])))return null;const o=i.find(r=>/^(size|n|count|length|used)$/i.test(r[0])&&Oe(r[1]))?.[0]??null,l=a[0][1].r;return{arr:l,holder:t.r,size:o,min:/min/i.test(s.c)||/min/.test(n),grows:e.heap.get(l).k==="coll"}}class Nn{constructor(t,n){this.r=t,this.h=n}r;h;get size(){const{r:t,h:n}=this;if(n.grows)return t.heap.cells(n.arr).length;if(n.holder!==null&&n.size){const a=t.heap.field(n.holder,n.size);if(Oe(a))return Number(a.v)}const s=t.heap.cells(n.arr),i=s.findIndex(a=>a===null);return i<0?s.length:i}set size(t){const{r:n,h:s}=this;if(s.grows){const i=n.heap.cells(s.arr);for(;i.length>t;)i.pop();for(;i.length<t;)i.push(null);n.heap.get(s.arr).n=i.length}else if(s.holder!==null&&s.size){const i=n.heap.field(s.holder,s.size);n.heap.setField(s.holder,s.size,{t:Oe(i)?i.t:"int",v:String(t)})}}capacity(){return this.h.grows?1/0:this.r.heap.cells(this.h.arr).length}above(t,n){const s=Ze(this.r.heap,this.r.heap.cell(this.h.arr,t),this.r.heap.cell(this.h.arr,n));return this.h.min?s<0:s>0}swap(t,n){const s=this.r.heap.cell(this.h.arr,t);this.r.heap.setCell(this.h.arr,t,this.r.heap.cell(this.h.arr,n)),this.r.heap.setCell(this.h.arr,n,s)}text(t){return this.r.text(this.r.heap.cell(this.h.arr,t))}}const wt=(e,t)=>({at:[[{id:e.arr},t]]});function Bn(e,t,n,s,i,a){const o=u=>n.at(u,n.at("void adjust(")),l=t.h.min?"smallest":"largest",r=a!==null&&a<t.capacity()?{ranges:[[{id:t.h.arr},{lo:a,hi:Math.min(t.capacity(),e.heap.cells(t.h.arr).length)-1,label:e.say("SIM_SORTED")}]]}:{};let c=s;for(;c<i;){const u=2*c+1,h=2*c+2;let g=c;u<i&&t.above(u,g)&&(g=u),h<i&&t.above(h,g)&&(g=h);const _=[{name:"i",i:c},...u<i?[{name:"left",i:u}]:[],...h<i?[{name:"right",i:h}]:[]];if(g===c){e.frame(o("break;"),e.say(t.h.min?"SIM_HEAP_OK_MIN":"SIM_HEAP_OK",{value:t.text(c)}),{...wt(t.h,_),...r});return}const E=t.text(c),M=t.text(g);e.frame(o(`if (${l} == i)`),e.say(t.h.min?"SIM_SMALLEST":"SIM_LARGEST",{value:M,parent:E}),{...wt(t.h,[..._,{name:l,i:g}]),...r}),t.swap(c,g),e.frame(o(`swap(i, ${l});`),e.say("SIM_SWAPPED",{a:E,b:M}),{...wt(t.h,[{name:"i",i:g}]),...r}),c=g}}const xn=e=>e.min?Io:Mo,ii={insert:{args:1,usage:"value",run:(e,t,[n])=>{const s=xn(t),i=new Nn(e,t);e.heaps.push(t.arr),e.frame(1,e.say("SIM_HEAP_INSERT",{value:e.text(n),kind:e.say(t.min?"SIM_MIN_HEAP":"SIM_MAX_HEAP")}));const a=i.size;if(a>=i.capacity())throw new Re("SIM_HEAP_FULL");t.grows&&e.heap.cells(t.arr).push(null),e.heap.setCell(t.arr,a,n),i.size=a+1,e.frame(s.at("elements[size] = elem;"),e.say("SIM_PUT_AT",{value:e.text(n),i:a}),wt(t,[{name:"i",i:a}]));let o=a;for(;o>0;){const l=Math.floor((o-1)/2);if(!i.above(o,l)){e.frame(s.at("while (i > 0"),e.say(t.min?"SIM_NOT_SMALLER":"SIM_NOT_LARGER",{value:i.text(o),parent:i.text(l)}),wt(t,[{name:"i",i:o},{name:"parent",i:l}]));break}const r=i.text(o),c=i.text(l);i.swap(o,l),e.frame(s.at("swap(i, getParent(i));"),e.say("SIM_SIFT_UP",{value:r,parent:c}),wt(t,[{name:"i",i:l}])),o=l}e.frame(s.at("i = getParent(i);")+2,e.say("SIM_END"))}},"remove-top":{args:0,usage:"",run:(e,t)=>{const n=xn(t),s=new Nn(e,t);e.heaps.push(t.arr);const i=s.size;if(!i)throw new Re("SIM_HEAP_EMPTY");const a=e.heap.cell(t.arr,0),o=t.min?"min":"max";e.frame(n.at(`E ${o} = elements[0];`),e.say("SIM_TOP",{value:e.text(a)}),wt(t,[{name:"0",i:0}])),e.heap.setCell(t.arr,0,e.heap.cell(t.arr,i-1)),e.frame(n.at("elements[0] = elements[size - 1];"),e.say("SIM_LAST_TO_ROOT",{value:s.text(0)}),wt(t,[{name:"size - 1",i:i-1}])),e.heap.setCell(t.arr,i-1,null),s.size=i-1,e.frame(n.at("elements[--size] = null;"),e.say("SIM_SHRINK",{n:i-1})),Bn(e,s,n,0,i-1,null),e.emitted.push(e.text(a)),e.frame(n.at(`return ${o};`),e.say("SIM_RETURN",{value:e.text(a)}))}},"build-heap":{args:0,usage:"",run:(e,t)=>{const n=xn(t),s=new Nn(e,t);e.heaps.push(t.arr);const i=s.size;e.frame(n.at("public void buildHeap()"),e.say(t.min?"SIM_BUILD_MIN_HEAP":"SIM_BUILD_HEAP"));for(let a=Math.floor(i/2)-1;a>=0;a--)e.frame(n.at("adjust(i, size);"),e.say("SIM_ADJUST",{i:a,n:i}),wt(t,[{name:"i",i:a}])),Bn(e,s,n,a,i,null);e.frame(n.at("adjust(i, size);")+1,e.say("SIM_END"))}},"heap-sort":{args:0,usage:"",run:(e,t)=>{const n=xn(t),s=new Nn(e,t);e.heaps.push(t.arr);const i=s.size;e.frame(n.at("buildHeap();"),e.say("SIM_BUILD_HEAP"));for(let a=Math.floor(i/2)-1;a>=0;a--)Bn(e,s,n,a,i,null);for(let a=i;a>1;a--){const o=s.text(0);s.swap(0,a-1),e.frame(n.at("swap(0, i-1);"),e.say("SIM_TO_END",{value:o,i:a-1}),{...wt(t,[{name:"i-1",i:a-1}]),ranges:[[{id:t.arr},{lo:a-1,hi:i-1,label:e.say("SIM_SORTED")}]]}),Bn(e,s,n,0,a-1,a-1)}e.frame(n.lines.length,e.say("SIM_END"),{ranges:[[{id:t.arr},{lo:0,hi:i-1,label:e.say("SIM_SORTED")}]]})}},peek:{args:0,usage:"",run:(e,t)=>{const n=new Nn(e,t);if(e.heaps.push(t.arr),!n.size)throw new Re("SIM_HEAP_EMPTY");e.emitted.push(n.text(0)),e.frame(xn(t).at("elements[0];"),e.say("SIM_PEEK",{value:n.text(0)}),wt(t,[{name:"0",i:0}]))}}},Lo={add:"insert",offer:"insert",heappush:"insert","remove-max":"remove-top","remove-min":"remove-top",removemax:"remove-top",removemin:"remove-top","extract-max":"remove-top","extract-min":"remove-top",poll:"remove-top",heappop:"remove-top",heapify:"build-heap",buildheap:"build-heap",heapsort:"heap-sort",top:"peek"},No=["element","elem","info","data","value","val","item","key","content"],ws=/^(succ|next|link|nxt|successor)$/i,Ms=/^(pred|prev|previous|back)$/i,hn=e=>e&&Array.isArray(e.f)?e.f:[];function Gi(e,t,n,s){const i=e.heap,a=_=>{const E=hn(_).filter(y=>y[2]===_.c||G(y[1])&&i.has(y[1].r)&&i.get(y[1].r).c===_.c||ws.test(y[0])||Ms.test(y[0])),M=E.find(y=>ws.test(y[0]))?.[0]??E.filter(y=>!Ms.test(y[0])&&!/^parent$/i.test(y[0]))[0]?.[0];if(!M)return null;const x=E.find(y=>Ms.test(y[0]))?.[0]??null,v=hn(_),m=No.map(y=>v.find(T=>T[0].toLowerCase()===y)?.[0]).find(Boolean)??v.find(y=>y[0]!==M&&y[0]!==x)?.[0];return m?{next:M,prev:x,elem:m}:null},o=_=>({c:_.c,f:hn(_).map(E=>[E[0],null,E[2]])});if(t===null||!G(t)||!i.has(t.r))return null;const l=i.get(t.r);if(l.k!=="obj")return null;const r=a(l),c=hn(l).find(_=>/^(first|head|front|top|start)$/i.test(_[0]));if(c&&!r?.prev&&!(r&&hn(l).some(_=>ws.test(_[0])))){const _=hn(l).find(v=>/^(last|tail|rear|end)$/i.test(v[0]))?.[0]??null,E=G(c[1])&&i.has(c[1].r)?i.get(c[1].r):null,M=E?a(E):null;if(E&&!M)return null;const x=M?M.prev!==null:_!==null;return s&&!x?null:{holder:t.r,first:c[0],last:_,next:M?.next??"succ",prev:M?M.prev:x?"pred":null,elem:M?.elem??"element",template:E?o(E):x?{c:"DLLNode",f:[["element",null,"E"],["pred",null,"DLLNode"],["succ",null,"DLLNode"]]}:{c:"SLLNode",f:[["element",null,"E"],["succ",null,"SLLNode"]]}}}if(!r||s&&!r.prev)return null;let u=t.r;const h=new Set([u]);for(let _=i.field(u,r.next);G(_)&&i.has(_.r)&&!h.has(_.r);_=i.field(_.r,r.next))h.add(_.r),u=_.r;return{holder:i.add({k:"obj",c:r.prev?"DLL":"SLL",f:[["first",t,l.c],...r.prev?[["last",{r:u},l.c]]:[]]}),first:"first",last:r.prev?"last":null,next:r.next,prev:r.prev,elem:r.elem,template:o(l)}}class $o{constructor(t,n){this.r=t,this.s=n}r;s;get first(){return this.r.heap.field(this.s.holder,this.s.first)}set first(t){this.r.heap.setField(this.s.holder,this.s.first,t)}get last(){return this.s.last?this.r.heap.field(this.s.holder,this.s.last):null}set last(t){this.s.last&&this.r.heap.setField(this.s.holder,this.s.last,t)}succ(t){return G(t)?this.r.heap.field(t.r,this.s.next):null}setSucc(t,n){if(!G(t))throw new Re("SIM_NULL_POINTER");this.r.heap.setField(t.r,this.s.next,n)}pred(t){return G(t)&&this.s.prev?this.r.heap.field(t.r,this.s.prev):null}setPred(t,n){if(!G(t))throw new Re("SIM_NULL_POINTER");this.s.prev&&this.r.heap.setField(t.r,this.s.prev,n)}elem(t){return G(t)?this.r.heap.field(t.r,this.s.elem):null}setElem(t,n){G(t)&&this.r.heap.setField(t.r,this.s.elem,n)}text(t){return G(t)?this.r.text(this.elem(t)):"null"}same(t,n){return t===null&&n===null||G(t)&&G(n)&&t.r===n.r}make(t,n,s){const i=this.s.template.f.map(([a,,o])=>[a,a===this.s.elem?t:a===this.s.next?s:a===this.s.prev?n:null,o]);return{r:this.r.heap.add({k:"obj",c:this.s.template.c,f:i})}}marks(t){return{nodes:Object.entries(t).filter(([,n])=>G(n)).map(([n,s])=>({name:n,v:s}))}}}const Pn=`
public SLLNode<E> find(E o) {
    if (first != null) {
        SLLNode<E> tmp = first;
        while (!tmp.element.equals(o) && tmp.succ != null)
            tmp = tmp.succ;
        if (tmp.element.equals(o)) {
            return tmp;
        } else {
            System.out.println("Elementot ne postoi vo listata");
        }
    } else {
        System.out.println("Listata e prazna");
    }
    return null;
}`,Is=`
public void insertFirst(E o) {
    SLLNode<E> ins = new SLLNode<E>(o, null);
    ins.succ = first;
    first = ins;
}`,Je={insertFirst:re(Is),insertLast:re(`
public void insertLast(E o) {
    if (first != null) {
        SLLNode<E> tmp = first;
        while (tmp.succ != null)
            tmp = tmp.succ;
        tmp.succ = new SLLNode<E>(o, null);
    } else {
        insertFirst(o);
    }
}
${Is}`),insertAfter:re(`
// list.insertAfter(o, list.find(target))
public void insertAfter(E o, SLLNode<E> node) {
    if (node != null) {
        SLLNode<E> ins = new SLLNode<E>(o, node.succ);
        node.succ = ins;
    } else {
        System.out.println("Dadenot jazol e null");
    }
}
${Pn}`),insertBefore:re(`
// list.insertBefore(o, list.find(target))
public void insertBefore(E o, SLLNode<E> before) {
    if (first != null) {
        SLLNode<E> tmp = first;
        if(first==before){
            this.insertFirst(o);
            return;
        }
        while (tmp.succ != before && tmp.succ!=null)
            tmp = tmp.succ;
        if (tmp.succ == before) {
            tmp.succ = new SLLNode<E>(o, before);
        } else {
            System.out.println("Elementot ne postoi vo listata");
        }
    } else {
        System.out.println("Listata e prazna");
    }
}
${Is}
${Pn}`),delete:re(`
// list.delete(list.find(target))
public E delete(SLLNode<E> node) {
    if (first != null) {
        SLLNode<E> tmp = first;
        if(first == node) {
            return this.deleteFirst();
        }
        while (tmp.succ != node && tmp.succ.succ != null)
            tmp = tmp.succ;
        if (tmp.succ == node) {
            tmp.succ = tmp.succ.succ;
            return node.element;
        } else {
            System.out.println("Elementot ne postoi vo listata");
            return null;
        }
    } else {
        System.out.println("Listata e prazna");
        return null;
    }
}

public E deleteFirst() {
    if (first != null) {
        SLLNode<E> tmp = first;
        first = first.succ;
        return tmp.element;
    } else {
        System.out.println("Listata e prazna");
        return null;
    }
}
${Pn}`),find:re(Pn),mirror:re(`
public void mirror() {
    if (first != null) {
        SLLNode<E> tmp = first;
        SLLNode<E> newsucc = null;
        SLLNode<E> next;

        while(tmp != null){
            next = tmp.succ;
            tmp.succ = newsucc;
            newsucc = tmp;
            tmp = next;
        }
        first = newsucc;
    }
}`)},Ts=Pn.replace(/SLLNode/g,"DLLNode"),Ls=`
public void insertFirst(E o) {
    DLLNode<E> ins = new DLLNode<E>(o, null, first);
    if (first == null)
        last = ins;
    else
        first.pred = ins;
    first = ins;
}`,Wi=`
public void insertLast(E o) {
    if (first == null)
        insertFirst(o);
    else {
        DLLNode<E> ins = new DLLNode<E>(o, last, null);
        last.succ = ins;
        last = ins;
    }
}`,Ao=`
public E deleteFirst() {
    if (first != null) {
        DLLNode<E> tmp = first;
        first = first.succ;
        if (first != null) first.pred = null;
        if (first == null)
            last = null;
        return tmp.element;
    } else
        return null;
}`,zo=`
public E deleteLast() {
    if (first != null) {
        if (first.succ == null)
            return deleteFirst();
        else {
            DLLNode<E> tmp = last;
            last = last.pred;
            last.succ = null;
            return tmp.element;
        }
    } else
        return null;
}`,it={insertFirst:re(Ls),insertLast:re(`${Wi}
${Ls}`),insertAfter:re(`
// list.insertAfter(o, list.find(target))
public void insertAfter(E o, DLLNode<E> after) {
    if (after == last) {
        insertLast(o);
        return;
    }
    DLLNode<E> ins = new DLLNode<E>(o, after, after.succ);
    after.succ.pred = ins;
    after.succ = ins;
}
${Wi}
${Ts}`),insertBefore:re(`
// list.insertBefore(o, list.find(target))
public void insertBefore(E o, DLLNode<E> before) {
    if (before == first) {
        insertFirst(o);
        return;
    }
    DLLNode<E> ins = new DLLNode<E>(o, before.pred, before);
    before.pred.succ = ins;
    before.pred = ins;
}
${Ls}
${Ts}`),delete:re(`
// list.delete(list.find(target))
public E delete(DLLNode<E> node) {
    if (node == first) {
        return deleteFirst();
    }
    if (node == last) {
        return deleteLast();
    }
    node.pred.succ = node.succ;
    node.succ.pred = node.pred;
    return node.element;
}
${Ao}
${zo}
${Ts}`),mirror:re(`
public void mirror() {
    DLLNode<E> tmp = null;
    DLLNode<E> current = first;
    last = first;
    while(current!=null) {
        tmp = current.pred;
        current.pred = current.succ;
        current.succ = tmp;
        current = current.pred;
    }

    if(tmp!=null && tmp.pred!=null) {
        first=tmp.pred;
    }
}`),bubbleSort:re(`
public void bubbleSort() {
    boolean flipped = true;
    while (flipped) {
        flipped = false;
        DLLNode<E> tmp = first;
        while (tmp != null && tmp.succ != null) {
            if (tmp.element.compareTo(tmp.succ.element) > 0) {
                E temp = tmp.element;
                tmp.element = tmp.succ.element;
                tmp.succ.element = temp;
                flipped = true;
            }
            tmp = tmp.succ;
        }
    }
}`)};function ln(e,t,n){const s=e.r,i=t.at("find(E o)"),a=r=>t.at(r,i),o=s.text(n);if(e.first===null)return s.frame(a('System.out.println("Listata e prazna");'),s.say("SIM_EMPTY")),null;let l=e.first;for(s.frame(a("SLLNode<E> tmp = first;".replace("SLLNode",t.lines[i-1].includes("DLLNode")?"DLLNode":"SLLNode")),s.say("SIM_FIND",{value:o}),e.marks({tmp:l}));!Tt(s.heap,e.elem(l),n)&&e.succ(l)!==null;)l=e.succ(l),s.frame(a("tmp = tmp.succ;"),s.say("SIM_WALK",{value:e.text(l)}),e.marks({tmp:l}));return Tt(s.heap,e.elem(l),n)?(s.frame(a("return tmp;"),s.say("SIM_FIND_OK",{value:o}),e.marks({tmp:l})),l):(s.frame(a('System.out.println("Elementot ne postoi vo listata");'),s.say("SIM_FIND_NO",{value:o}),e.marks({tmp:l})),null)}function Ns(e,t,n){const s=e.r,i=t.at("public void insertFirst(E o)"),a=l=>t.at(l,i),o=e.make(n,null,null);s.frame(a("SLLNode<E> ins = new SLLNode<E>(o, null);"),s.say("SIM_NEW_NODE",{value:s.text(n)}),e.marks({ins:o})),e.setSucc(o,e.first),s.frame(a("ins.succ = first;"),s.say("SIM_SET",{what:"ins.succ",to:e.text(e.first)}),e.marks({ins:o})),e.first=o,s.frame(a("first = ins;"),s.say("SIM_SET",{what:"first",to:e.text(o)}),e.marks({ins:o}))}function Ws(e,t,n){const s=e.r,i=t.at("public void insertFirst(E o)"),a=l=>t.at(l,i),o=e.make(n,null,e.first);s.frame(a("DLLNode<E> ins = new DLLNode<E>(o, null, first);"),s.say("SIM_NEW_NODE",{value:s.text(n)}),e.marks({ins:o})),e.first===null?(e.last=o,s.frame(a("last = ins;"),s.say("SIM_SET",{what:"last",to:e.text(o)}),e.marks({ins:o}))):(e.setPred(e.first,o),s.frame(a("first.pred = ins;"),s.say("SIM_SET",{what:"first.pred",to:e.text(o)}),e.marks({ins:o}))),e.first=o,s.frame(a("first = ins;"),s.say("SIM_SET",{what:"first",to:e.text(o)}),e.marks({ins:o}))}function Zi(e,t,n){const s=e.r,i=t.at("public void insertLast(E o)"),a=l=>t.at(l,i);if(e.first===null)return s.frame(a("insertFirst(o);"),s.say("SIM_EMPTY")),Ws(e,t,n);const o=e.make(n,e.last,null);s.frame(a("DLLNode<E> ins = new DLLNode<E>(o, last, null);"),s.say("SIM_NEW_NODE",{value:s.text(n)}),e.marks({ins:o})),e.setSucc(e.last,o),s.frame(a("last.succ = ins;"),s.say("SIM_SET",{what:"last.succ",to:e.text(o)}),e.marks({ins:o})),e.last=o,s.frame(a("last = ins;"),s.say("SIM_SET",{what:"last",to:e.text(o)}),e.marks({ins:o}))}function Ha(e,t){const n=e.r,s=t.at("public E deleteFirst()"),i=o=>t.at(o,s),a=e.first;e.first=e.succ(e.first),n.frame(i("first = first.succ;"),n.say("SIM_SET",{what:"first",to:e.text(e.first)}),e.marks({tmp:a})),e.first!==null?(e.setPred(e.first,null),n.frame(i("if (first != null) first.pred = null;"),n.say("SIM_SET",{what:"first.pred",to:"null"}),e.marks({tmp:a}))):(e.last=null,n.frame(i("last = null;"),n.say("SIM_SET",{what:"last",to:"null"}),e.marks({tmp:a}))),n.emitted.push(e.text(a)),n.frame(i("return tmp.element;"),n.say("SIM_RETURN",{value:e.text(a)}))}function Oo(e,t){const n=e.r,s=t.at("public E deleteLast()"),i=o=>t.at(o,s);if(e.succ(e.first)===null)return n.frame(i("return deleteFirst();"),n.say("SIM_ONLY_ONE")),Ha(e,t);const a=e.last;e.last=e.pred(e.last),n.frame(i("last = last.pred;"),n.say("SIM_SET",{what:"last",to:e.text(e.last)}),e.marks({tmp:a})),e.setSucc(e.last,null),n.frame(i("last.succ = null;"),n.say("SIM_SET",{what:"last.succ",to:"null"}),e.marks({tmp:a})),n.emitted.push(e.text(a)),n.frame(i("return tmp.element;"),n.say("SIM_RETURN",{value:e.text(a)}))}const rt=(e,t,n,s,i)=>({code:t,args:n,usage:s,doubly:e,run:(a,o,l)=>i(new $o(a,o),l)}),ai={"insert-first":rt(!1,Je.insertFirst,1,"value",(e,[t])=>{e.r.frame(1,e.r.say("SIM_BEGIN")),Ns(e,Je.insertFirst,t),e.r.frame(Je.insertFirst.lines.length,e.r.say("SIM_END"))}),"insert-last":rt(!1,Je.insertLast,1,"value",(e,[t])=>{const{r:n}=e,s=Je.insertLast;if(n.frame(1,n.say("SIM_BEGIN")),e.first!==null){let i=e.first;for(n.frame(s.at("SLLNode<E> tmp = first;"),n.say("SIM_WALK",{value:e.text(i)}),e.marks({tmp:i}));e.succ(i)!==null;)i=e.succ(i),n.frame(s.at("tmp = tmp.succ;"),n.say("SIM_WALK",{value:e.text(i)}),e.marks({tmp:i}));const a=e.make(t,null,null);e.setSucc(i,a),n.frame(s.at("tmp.succ = new SLLNode<E>(o, null);"),n.say("SIM_LINK_NEW",{value:n.text(t),after:e.text(i)}),e.marks({tmp:i}))}else n.frame(s.at("insertFirst(o);"),n.say("SIM_EMPTY")),Ns(e,s,t);n.frame(s.at("public void insertFirst")-2,n.say("SIM_END"))}),"insert-after":rt(!1,Je.insertAfter,2,"value, after",(e,[t,n])=>{const{r:s}=e,i=Je.insertAfter;s.frame(1,s.say("SIM_BEGIN"));const a=ln(e,i,n);if(a===null){s.frame(i.at('System.out.println("Dadenot jazol e null");'),s.say("SIM_NULL_NODE"));return}const o=e.make(t,null,e.succ(a));s.frame(i.at("SLLNode<E> ins = new SLLNode<E>(o, node.succ);"),s.say("SIM_NEW_NODE_BEFORE",{value:s.text(t),to:e.text(e.succ(a))}),e.marks({node:a,ins:o})),e.setSucc(a,o),s.frame(i.at("node.succ = ins;"),s.say("SIM_SET",{what:"node.succ",to:e.text(o)}),e.marks({node:a,ins:o})),s.frame(i.at("public SLLNode<E> find")-2,s.say("SIM_END"))}),"insert-before":rt(!1,Je.insertBefore,2,"value, before",(e,[t,n])=>{const{r:s}=e,i=Je.insertBefore;s.frame(1,s.say("SIM_BEGIN"));const a=ln(e,i,n);if(e.first===null)return;if(a===null){s.frame(i.at('System.out.println("Elementot ne postoi vo listata");'),s.say("SIM_FIND_NO",{value:s.text(n)}));return}let o=e.first;if(s.frame(i.at("SLLNode<E> tmp = first;"),s.say("SIM_WALK",{value:e.text(o)}),e.marks({tmp:o,before:a})),e.same(e.first,a)){s.frame(i.at("this.insertFirst(o);"),s.say("SIM_BEFORE_FIRST"),e.marks({before:a})),Ns(e,i,t),s.frame(i.at("return;"),s.say("SIM_END"));return}for(;!e.same(e.succ(o),a)&&e.succ(o)!==null;)o=e.succ(o),s.frame(i.at("tmp = tmp.succ;"),s.say("SIM_WALK",{value:e.text(o)}),e.marks({tmp:o,before:a}));const l=e.make(t,null,a);e.setSucc(o,l),s.frame(i.at("tmp.succ = new SLLNode<E>(o, before);"),s.say("SIM_LINK_NEW",{value:s.text(t),after:e.text(o)}),e.marks({tmp:o,before:a})),s.frame(i.at("public void insertFirst")-2,s.say("SIM_END"))}),delete:rt(!1,Je.delete,1,"value",(e,[t])=>{const{r:n}=e,s=Je.delete;n.frame(1,n.say("SIM_BEGIN"));const i=ln(e,s,t);if(e.first===null)return;let a=e.first;if(n.frame(s.at("SLLNode<E> tmp = first;"),n.say("SIM_WALK",{value:e.text(a)}),e.marks({tmp:a,node:i})),e.same(e.first,i)){n.frame(s.at("return this.deleteFirst();"),n.say("SIM_DELETE_FIRST"),e.marks({node:i}));const o=s.at("public E deleteFirst()"),l=e.first;e.first=e.succ(e.first),n.frame(s.at("first = first.succ;",o),n.say("SIM_SET",{what:"first",to:e.text(e.first)}),e.marks({tmp:l})),n.emitted.push(e.text(l)),n.frame(s.at("return tmp.element;",o),n.say("SIM_RETURN",{value:e.text(l)}));return}for(;!e.same(e.succ(a),i)&&e.succ(e.succ(a))!==null;)a=e.succ(a),n.frame(s.at("tmp = tmp.succ;"),n.say("SIM_WALK",{value:e.text(a)}),e.marks({tmp:a,node:i}));i!==null&&e.same(e.succ(a),i)?(e.setSucc(a,e.succ(e.succ(a))),n.frame(s.at("tmp.succ = tmp.succ.succ;"),n.say("SIM_UNLINK",{value:e.text(i),after:e.text(a)}),e.marks({tmp:a,node:i})),n.emitted.push(e.text(i)),n.frame(s.at("return node.element;"),n.say("SIM_RETURN",{value:e.text(i)}))):n.frame(s.at('System.out.println("Elementot ne postoi vo listata");'),n.say("SIM_FIND_NO",{value:n.text(t)}),e.marks({tmp:a}))}),find:rt(!1,Je.find,1,"value",(e,[t])=>{e.r.frame(1,e.r.say("SIM_BEGIN"));const n=ln(e,Je.find,t);e.r.emitted.push(n===null?"null":e.text(n))}),mirror:rt(!1,Je.mirror,0,"",e=>{const{r:t}=e,n=Je.mirror;if(t.frame(1,t.say("SIM_BEGIN")),e.first===null)return t.frame(n.at("if (first != null)"),t.say("SIM_EMPTY"));let s=e.first,i=null,a=null;for(t.frame(n.at("SLLNode<E> newsucc = null;"),t.say("SIM_MIRROR"),e.marks({tmp:s}));s!==null;)a=e.succ(s),t.frame(n.at("next = tmp.succ;"),t.say("SIM_SET",{what:"next",to:e.text(a)}),e.marks({tmp:s,newsucc:i,next:a})),e.setSucc(s,i),t.frame(n.at("tmp.succ = newsucc;"),t.say("SIM_SET",{what:"tmp.succ",to:e.text(i)}),e.marks({tmp:s,newsucc:i,next:a})),i=s,s=a,t.frame(n.at("tmp = next;"),t.say("SIM_MIRROR_STEP"),e.marks({tmp:s,newsucc:i}));e.first=i,t.frame(n.at("first = newsucc;"),t.say("SIM_SET",{what:"first",to:e.text(i)}),e.marks({newsucc:i}))})},oi={"insert-first":rt(!0,it.insertFirst,1,"value",(e,[t])=>{e.r.frame(1,e.r.say("SIM_BEGIN")),Ws(e,it.insertFirst,t)}),"insert-last":rt(!0,it.insertLast,1,"value",(e,[t])=>{e.r.frame(1,e.r.say("SIM_BEGIN")),Zi(e,it.insertLast,t)}),"insert-after":rt(!0,it.insertAfter,2,"value, after",(e,[t,n])=>{const{r:s}=e,i=it.insertAfter;s.frame(1,s.say("SIM_BEGIN"));const a=ln(e,i,n);if(a===null)throw new Re("SIM_FIND_NO",{value:s.text(n)});if(e.same(a,e.last))return s.frame(i.at("insertLast(o);"),s.say("SIM_AFTER_LAST"),e.marks({after:a})),Zi(e,i,t);const o=e.make(t,a,e.succ(a));s.frame(i.at("DLLNode<E> ins = new DLLNode<E>(o, after, after.succ);"),s.say("SIM_NEW_NODE_BETWEEN",{value:s.text(t),a:e.text(a),b:e.text(e.succ(a))}),e.marks({after:a,ins:o})),e.setPred(e.succ(a),o),s.frame(i.at("after.succ.pred = ins;"),s.say("SIM_SET",{what:"after.succ.pred",to:e.text(o)}),e.marks({after:a,ins:o})),e.setSucc(a,o),s.frame(i.at("after.succ = ins;"),s.say("SIM_SET",{what:"after.succ",to:e.text(o)}),e.marks({after:a,ins:o}))}),"insert-before":rt(!0,it.insertBefore,2,"value, before",(e,[t,n])=>{const{r:s}=e,i=it.insertBefore;s.frame(1,s.say("SIM_BEGIN"));const a=ln(e,i,n);if(a===null)throw new Re("SIM_FIND_NO",{value:s.text(n)});if(e.same(a,e.first))return s.frame(i.at("insertFirst(o);"),s.say("SIM_BEFORE_FIRST"),e.marks({before:a})),Ws(e,i,t);const o=e.make(t,e.pred(a),a);s.frame(i.at("DLLNode<E> ins = new DLLNode<E>(o, before.pred, before);"),s.say("SIM_NEW_NODE_BETWEEN",{value:s.text(t),a:e.text(e.pred(a)),b:e.text(a)}),e.marks({before:a,ins:o})),e.setSucc(e.pred(a),o),s.frame(i.at("before.pred.succ = ins;"),s.say("SIM_SET",{what:"before.pred.succ",to:e.text(o)}),e.marks({before:a,ins:o})),e.setPred(a,o),s.frame(i.at("before.pred = ins;"),s.say("SIM_SET",{what:"before.pred",to:e.text(o)}),e.marks({before:a,ins:o}))}),delete:rt(!0,it.delete,1,"value",(e,[t])=>{const{r:n}=e,s=it.delete;n.frame(1,n.say("SIM_BEGIN"));const i=ln(e,s,t);if(i===null)throw new Re("SIM_FIND_NO",{value:n.text(t)});if(e.same(i,e.first))return n.frame(s.at("return deleteFirst();"),n.say("SIM_DELETE_FIRST"),e.marks({node:i})),Ha(e,s);if(e.same(i,e.last))return n.frame(s.at("return deleteLast();"),n.say("SIM_DELETE_LAST"),e.marks({node:i})),Oo(e,s);e.setSucc(e.pred(i),e.succ(i)),n.frame(s.at("node.pred.succ = node.succ;"),n.say("SIM_SET",{what:"node.pred.succ",to:e.text(e.succ(i))}),e.marks({node:i})),e.setPred(e.succ(i),e.pred(i)),n.frame(s.at("node.succ.pred = node.pred;"),n.say("SIM_SET",{what:"node.succ.pred",to:e.text(e.pred(i))}),e.marks({node:i})),n.emitted.push(e.text(i)),n.frame(s.at("return node.element;"),n.say("SIM_RETURN",{value:e.text(i)}))}),mirror:rt(!0,it.mirror,0,"",e=>{const{r:t}=e,n=it.mirror;let s=null,i=e.first;for(t.frame(n.at("DLLNode<E> current = first;"),t.say("SIM_MIRROR"),e.marks({current:i})),e.last=e.first,t.frame(n.at("last = first;"),t.say("SIM_SET",{what:"last",to:e.text(e.first)}),e.marks({current:i}));i!==null;)s=e.pred(i),e.setPred(i,e.succ(i)),e.setSucc(i,s),t.frame(n.at("current.succ = tmp;"),t.say("SIM_SWAP_LINKS",{value:e.text(i)}),e.marks({current:i,tmp:s})),i=e.pred(i),t.frame(n.at("current = current.pred;"),t.say("SIM_WALK",{value:e.text(i)}),e.marks({current:i,tmp:s}));s!==null&&e.pred(s)!==null?(e.first=e.pred(s),t.frame(n.at("first=tmp.pred;"),t.say("SIM_SET",{what:"first",to:e.text(e.first)}),e.marks({tmp:s}))):t.frame(n.at("if(tmp!=null && tmp.pred!=null)"),t.say("SIM_END"))}),"bubble-sort":rt(!0,it.bubbleSort,0,"",e=>{const{r:t}=e,n=it.bubbleSort;t.frame(1,t.say("SIM_BEGIN"));let s=!0;for(;s;){s=!1;let i=e.first;for(t.frame(n.at("DLLNode<E> tmp = first;"),t.say("SIM_PASS"),{...e.marks({tmp:i}),watch:[["flipped",s]]});i!==null&&e.succ(i)!==null;){const a=e.succ(i),o=e.text(i),l=e.text(a);if(Ze(t.heap,e.elem(i),e.elem(a))>0){const r=e.elem(i);e.setElem(i,e.elem(a)),e.setElem(a,r),s=!0,t.frame(n.at("tmp.succ.element = temp;"),t.say("SIM_SWAPPED",{a:o,b:l}),{...e.marks({tmp:i,"tmp.succ":a}),watch:[["flipped",s]]})}else t.frame(n.at("if (tmp.element.compareTo"),t.say("SIM_CMP_KEEP",{a:o,b:l}),{...e.marks({tmp:i,"tmp.succ":a}),watch:[["flipped",s]]});i=a}}t.frame(n.lines.length,t.say("SIM_END"))})},Yi={insertfirst:"insert-first",insertlast:"insert-last",insertafter:"insert-after",insertbefore:"insert-before",reverse:"mirror",remove:"delete",search:"find",bubble:"bubble-sort"},ri=e=>e&&Array.isArray(e.f)?e.f:[],Ro=/^(succ|next|link|nxt)$/i,Co=["element","elem","info","data","value","val","item","key"];function Ua(e,t){if(!G(t)||!e.heap.has(t.r))return null;const n=e.heap.get(t.r),s=ri(n),i=s.find(o=>Ro.test(o[0]))?.[0]??s.find(o=>o[2]===n.c)?.[0];if(!i)return null;const a=Co.map(o=>s.find(l=>l[0].toLowerCase()===o)?.[0]).find(Boolean)??s.find(o=>o[0]!==i)?.[0];return a?{c:n.c,f:s.map(o=>[o[0],null,o[2]]),next:i,elem:a}:null}const Fa={c:"SLLNode",f:[["element",null,"E"],["succ",null,"SLLNode"]],next:"succ",elem:"element"};function $t(e,t,n){const s=e.heap.field(t,n);return Oe(s)?Number(s.v):0}function Dt(e,t,n,s){const i=e.heap.field(t,n);e.heap.setField(t,n,{t:Oe(i)?i.t:"int",v:String(s)})}function Zs(e,t,n,s){return{r:e.heap.add({k:"obj",c:t.c,f:t.f.map(([i,,a])=>[i,i===t.elem?n:i===t.next?s:null,a])})}}const Po=re(`
public void push(E x) {
    // Go dodava x na vrvot na stekot.
    elems[depth++] = x;
}

public E pop() {
    // Go otstranuva i vrakja elementot shto e na vrvot na stekot.
    if (depth == 0)
        throw new NoSuchElementException();
    E topmost = elems[--depth];
    elems[depth] = null;
    return topmost;
}

public E peek() {
    // Go vrakja elementot na vrvot od stekot.
    if (depth == 0)
        throw new NoSuchElementException();
    return elems[depth - 1];
}`),Do=re(`
public void push(E x) {
    // Go dodava x na vrvot na stekot.
    top = new SLLNode<E>(x, top);
    size++;
}

public E pop() {
    // Go otstranuva i vrakja elementot shto e na vrvot na stekot.
    if (top == null)
        throw new NoSuchElementException();
    E topElem = top.element;
    size--;
    top = top.succ;
    return topElem;
}

public E peek() {
    // Go vrakja elementot na vrvot od stekot.
    if (top == null)
        throw new NoSuchElementException();
    return top.element;
}`),jo=re(`
// java.util.Stack, a Python list or a C++ stack: the top is the last element
stack.push(x);       // x goes after the last element
stack.pop();         // the last element is removed and returned
stack.peek();        // the last element is returned`),Vo=re(`
public void enqueue(E x) {
    // Go dodava x na kraj od redicata.
    if (length == elems.length)
        throw new NoSuchElementException();
    elems[rear++] = x;
    if (rear == elems.length) rear = 0;
    length++;
}

public E dequeue() {
    // Go otstranuva i vrakja pochetniot element na redicata.
    if (length > 0) {
        E frontmost = elems[front];
        elems[front++] = null;
        if (front == elems.length) front = 0;
        length--;
        return frontmost;
    } else
        throw new NoSuchElementException();
}

public E peek() {
    // Go vrakja elementot na vrvot t.e. pocetokot od redicata.
    if (length > 0)
        return elems[front];
    else
        throw new NoSuchElementException();
}`),Ho=re(`
public void enqueue (E x) {
    // Go dodava x na kraj od redicata.
    SLLNode<E> latest = new SLLNode<E>(x, null);
    if (rear != null) {
        rear.succ = latest;
        rear = latest;
    } else
        front = rear = latest;
    length++;
}

public E dequeue () {
    // Go otstranuva i vrakja pochetniot element na redicata.
    if (front != null) {
        E frontmost = front.element;
        front = front.succ;
        if (front == null)  rear = null;
        length--;
        return frontmost;
    } else
        throw new NoSuchElementException();
}

public E peek () {
    // Go vrakja elementot na vrvot t.e. pocetokot od redicata.
    if (front == null)
        throw new NoSuchElementException();
    return front.element;
}`),Uo=re(`
public void enqueue(E x) {
    // Go dodava x na kraj od redicata.
    SLLNode<E> latest = new SLLNode<E>(x, null);
    SLLNode<E> previous = front;
    if (isEmpty()) {
        front = rear = latest;
    } else if (latest.element.compareTo(front.element) < 0) {
        latest.succ = front;
        front = latest;
    } else {
        boolean is_latest_max=true;
        while(previous.succ !=null){
            if (latest.element.compareTo(previous.succ.element) < 0) {
                latest.succ = previous.succ;
                previous.succ = latest;
                is_latest_max = false;
                break;
            }
            else{
                previous = previous.succ;
            }
        }
        if (is_latest_max){
            rear.succ = latest;
            rear = latest;
        }
    }
    length++;
}

public E dequeue() {
    // Go otstranuva i vrakja pochetniot element na redicata.
    if (front != null) {
        E frontmost = front.element;
        front = front.succ;
        if (front == null) rear = null;
        length--;
        return frontmost;
    } else
        throw new NoSuchElementException();
}

public E peek() {
    // Go vrakja elementot na vrvot t.e. pocetokot od redicata.
    if (front == null)
        throw new NoSuchElementException();
    return front.element;
}`),es=re(`
// java.util.Queue/Deque, a Python deque or a C++ queue/deque: the front is the first element
queue.add(x);        // enqueue: x goes after the last element
queue.poll();        // dequeue: the first element is removed and returned
queue.peek();        // the first element is returned
deque.addFirst(x);   // enqueue-front: x goes before the first element
deque.pollLast();    // dequeue-rear: the last element is removed and returned`),Xi=`
// reverses the stack with the help of a queue
public static <E> void reverse(Stack<E> stack) {
    Queue<E> queue = new LinkedQueue<E>();
    while (!stack.isEmpty())
        queue.enqueue(stack.pop());
    while (!queue.isEmpty())
        stack.push(queue.dequeue());
}`,Qi=`
public static Double evaluiraj_postfix(String izraz) {
    LinkedStack<Double> stack = new LinkedStack<>();
    Double r = null;
    for (int i = 0; i < izraz.length(); i++) {
        char c = izraz.charAt(i);
        if (c == ' ') continue;
        else if (Character.isDigit(c)) {
            stack.push((double) c - '0');
        } else {
            if (stack.size() >= 2) {
                Double posleden_broj = stack.pop();
                Double pretposleden_broj = stack.pop();
                switch (c) {
                    case '+':
                        stack.push(pretposleden_broj + posleden_broj);
                        break;
                    case '*':
                        stack.push(pretposleden_broj * posleden_broj);
                        break;
                    case 'x':
                        stack.push(pretposleden_broj * posleden_broj);
                        break;
                    case '-':
                        stack.push(pretposleden_broj - posleden_broj);
                        break;
                    case '/':
                        stack.push(pretposleden_broj / posleden_broj);
                        break;
                }
            } else {
                System.out.println("Nevaliden vlez - nedostasuva operand na pozicija:" + i);
                return r;
            }
        }
    }
    if (stack.size() != 1) {
        System.out.println("Nevaliden vlez - nedostasuva operator");
    } else {
        r = stack.pop();
    }
    return r;
}`,qi=`
public static boolean daliZagraditeSePravilni(String izraz) {
    LinkedStack<Character> stack = new LinkedStack<>();
    for (int i = 0; i < izraz.length(); i++) {
        char c = izraz.charAt(i);
        if (c == ' ') continue;
        if ((c == '(') || (c == '{') || (c == '[')) {
            stack.push(c);
        } else if ((c == ')') || (c == '}') || (c == ']')) {
            if (stack.isEmpty()) return false;
            char t = stack.pop();
            if (!((t == '{' && c == '}') || (t == '[' && c == ']') || (t == '(' && c == ')'))) {
                return false;
            }
        }
    }
    return stack.isEmpty();
}`,Ji=`
static int priority(char op) {
    if (op == '+' || op == '-') return 1;
    if (op == '*' || op == '/' || op == 'x') return 2;
    if (op == '^') return 3;
    return 0;
}

public static String infixToPostfix(String izraz) {
    LinkedStack<Character> stack = new LinkedStack<>();
    String postfix = "";
    for (int i = 0; i < izraz.length(); i++) {
        char c = izraz.charAt(i);
        if (c == ' ') continue;
        if (Character.isLetterOrDigit(c)) {
            postfix += c;
        } else if (c == '(') {
            stack.push(c);
        } else if (c == ')') {
            while (!stack.isEmpty() && stack.peek() != '(')
                postfix += stack.pop();
            stack.pop();
        } else {
            while (!stack.isEmpty() && priority(stack.peek()) >= priority(c))
                postfix += stack.pop();
            stack.push(c);
        }
    }
    while (!stack.isEmpty())
        postfix += stack.pop();
    return postfix;
}`;function Fo(e,t){if(!G(t)||!e.heap.has(t.r))return null;const n=e.heap.get(t.r);if(n.k==="coll"||n.k==="arr")return n.k==="coll"&&/^(Stack|ArrayList|list|Vector)$|^(stack|vector)</.test(n.c)?{kind:"list",id:t.r}:null;if(n.k!=="obj")return null;const s=ri(n),i=s.filter(l=>G(l[1])&&e.heap.has(l[1].r)&&e.heap.get(l[1].r).k==="arr"),a=l=>s.find(r=>l.test(r[0])&&Oe(r[1])&&/^(int|Integer|long|short)$/.test(r[1].t))?.[0];if(i.length===1&&!a(/^(front|rear)$/i)){const l=a(/^(depth|size|count|n|length)$/i);if(l)return{kind:"array",id:t.r,elems:i[0][1].r,count:l};const r=a(/^top$/i);if(r)return{kind:"array",id:t.r,elems:i[0][1].r,count:r,topIndex:!0}}const o=s.find(l=>/^(top|head|first)$/i.test(l[0])&&(l[1]===null||G(l[1])));if(o&&(/stack/i.test(n.c)||/^top$/i.test(o[0]))&&!s.some(l=>/^(rear|last|tail)$/i.test(l[0]))){const l=o[1]===null?Fa:Ua(e,o[1]);return l?{kind:"linked",id:t.r,top:o[0],size:s.find(r=>/^(size|count|length|n)$/i.test(r[0]))?.[0]??null,node:l}:null}return null}class an{constructor(t,n){this.r=t,this.s=n}r;s;size(){const{r:t,s:n}=this;if(n.kind==="list")return t.heap.cells(n.id).length;if(n.kind==="array")return $t(t,n.id,n.count)+(n.topIndex?1:0);let s=0;for(let i=t.heap.field(n.id,n.top);G(i)&&s<1e4;i=t.heap.field(i.r,n.node.next))s++;return s}peek(){const{r:t,s:n}=this;if(!this.size())throw new Re("SIM_EMPTY_STACK");if(n.kind==="list")return t.heap.cells(n.id).at(-1)??null;if(n.kind==="array")return t.heap.cell(n.elems,this.size()-1);const s=t.heap.field(n.id,n.top);return t.heap.field(s.r,n.node.elem)}push(t){const{r:n,s}=this;if(s.kind==="list")n.heap.cells(s.id).push(t),n.heap.get(s.id).n=n.heap.cells(s.id).length;else if(s.kind==="array"){const i=this.size();if(i>=n.heap.cells(s.elems).length)throw new Re("SIM_FULL");n.heap.setCell(s.elems,i,t),Dt(n,s.id,s.count,$t(n,s.id,s.count)+1)}else n.heap.setField(s.id,s.top,Zs(n,s.node,t,n.heap.field(s.id,s.top))),s.size&&Dt(n,s.id,s.size,$t(n,s.id,s.size)+1)}pop(){const{r:t,s:n}=this,s=this.peek();if(n.kind==="list")t.heap.cells(n.id).pop(),t.heap.get(n.id).n=t.heap.cells(n.id).length;else if(n.kind==="array")Dt(t,n.id,n.count,$t(t,n.id,n.count)-1),t.heap.setCell(n.elems,this.size(),null);else{const i=t.heap.field(n.id,n.top);n.size&&Dt(t,n.id,n.size,$t(t,n.id,n.size)-1),t.heap.setField(n.id,n.top,t.heap.field(i.r,n.node.next))}return s}topNode(){return this.s.kind==="linked"?this.r.heap.field(this.s.id,this.s.top):null}clear(){for(;this.size();)this.pop()}}const fn=e=>e.kind==="array"?Po:e.kind==="linked"?Do:jo,$s=e=>({t:"char",v:e}),yn=e=>Number.isInteger(e)?e.toFixed(1):String(e),ea=e=>({t:"Double",v:yn(e)});function As(e){if(!Oe(e))throw new Re("SIM_NEEDS_TEXT");return e.v}const li={push:{args:1,usage:"value",code:fn,run:(e,t,[n])=>{const s=fn(t),i=new an(e,t);e.frame(1,e.say("SIM_PUSH",{value:e.text(n)}),{nodes:t.kind==="linked"&&i.topNode()?[{name:"top",v:i.topNode()}]:[]}),i.push(n),e.frame(t.kind==="array"?s.at("elems[depth++] = x;"):t.kind==="linked"?s.at("top = new SLLNode<E>(x, top);"):s.at("stack.push(x);"),e.say("SIM_PUSHED",{value:e.text(n),n:i.size()}),{nodes:t.kind==="linked"?[{name:"top",v:i.topNode()}]:[]})}},pop:{args:0,usage:"",code:fn,run:(e,t)=>{const n=fn(t),s=new an(e,t);if(e.frame(t.kind==="list"?n.at("stack.pop();"):n.at("public E pop()"),e.say("SIM_POP"),{nodes:t.kind==="linked"&&s.topNode()?[{name:"top",v:s.topNode()}]:[]}),!s.size()){e.frame(t.kind==="list"?n.at("stack.pop();"):n.at("throw new NoSuchElementException();"),e.say("SIM_EMPTY_STACK"));return}const i=s.pop();e.emitted.push(e.text(i)),e.frame(t.kind==="array"?n.at("elems[depth] = null;"):t.kind==="linked"?n.at("top = top.succ;"):n.at("stack.pop();"),e.say("SIM_POPPED",{value:e.text(i),n:s.size()}),{nodes:t.kind==="linked"&&s.topNode()?[{name:"top",v:s.topNode()}]:[]})}},peek:{args:0,usage:"",code:fn,run:(e,t)=>{const n=fn(t),s=new an(e,t);if(!s.size()){e.frame(t.kind==="list"?n.at("stack.peek();"):n.at("throw new NoSuchElementException();",n.at("public E peek()")),e.say("SIM_EMPTY_STACK"));return}const i=s.peek();e.emitted.push(e.text(i)),e.frame(t.kind==="array"?n.at("return elems[depth - 1];"):t.kind==="linked"?n.at("return top.element;"):n.at("stack.peek();"),e.say("SIM_PEEK",{value:e.text(i)}),{nodes:t.kind==="linked"?[{name:"top",v:s.topNode()}]:[]})}},reverse:{args:0,usage:"",code:()=>re(Xi),run:(e,t)=>{const n=re(Xi),s=new an(e,t),i=e.heap.add({k:"coll",c:"LinkedQueue",n:0,e:[]});e.set("queue",{r:i});const a=()=>e.heap.cells(i);for(e.frame(n.at("Queue<E> queue = new LinkedQueue<E>();"),e.say("SIM_REVERSE_STACK"));s.size();){const o=s.pop();a().push(o),e.heap.get(i).n=a().length,e.frame(n.at("queue.enqueue(stack.pop());"),e.say("SIM_STACK_TO_QUEUE",{value:e.text(o)}))}for(;a().length;){const o=a().shift();e.heap.get(i).n=a().length,s.push(o),e.frame(n.at("stack.push(queue.dequeue());"),e.say("SIM_QUEUE_TO_STACK",{value:e.text(o)}))}e.unset("queue"),e.frame(n.lines.length,e.say("SIM_END"))}},"evaluate-postfix":{args:1,usage:'"3 4 + 2 *"',code:()=>re(Qi),run:(e,t,[n])=>{const s=re(Qi),i=As(n),a=new an(e,t),o=a.size()>0;a.clear(),e.frame(s.at("LinkedStack<Double> stack"),e.say(o?"SIM_STACK_EMPTIED":"SIM_POSTFIX",{expr:i}),{watch:[["izraz",i]]});const l=u=>({watch:[["izraz",`${i.slice(0,u)}⟦${i[u]??""}⟧${i.slice(u+1)}`]]}),r=u=>Number(e.text(u));for(let u=0;u<i.length;u++){const h=i[u];if(h===" ")continue;if(/\d/.test(h)){a.push(ea(Number(h))),e.frame(s.at("stack.push((double) c - '0');"),e.say("SIM_PUSH_NUMBER",{value:h}),l(u));continue}if(a.size()<2){e.emitted.push("null"),e.frame(s.at('System.out.println("Nevaliden vlez - nedostasuva operand'),e.say("SIM_MISSING_OPERAND",{i:u}),l(u));return}const g=a.pop(),_=a.pop(),E=r(_),M=r(g),x=h==="+"?E+M:h==="*"||h==="x"?E*M:h==="-"?E-M:h==="/"?E/M:NaN;if(e.frame(s.at("Double pretposleden_broj = stack.pop();"),e.say("SIM_POP_TWO",{a:yn(E),b:yn(M),op:h}),l(u)),Number.isNaN(x)){e.frame(s.at("switch (c) {"),e.say("SIM_UNKNOWN_OP",{op:h}),l(u));continue}a.push(ea(x));const v=h==="+"?"case '+':":h==="*"?"case '*':":h==="x"?"case 'x':":h==="-"?"case '-':":"case '/':";e.frame(s.at(v)+1,e.say("SIM_PUSH_RESULT",{a:yn(E),b:yn(M),op:h,value:yn(x)}),l(u))}if(a.size()!==1){e.emitted.push("null"),e.frame(s.at('System.out.println("Nevaliden vlez - nedostasuva operator");'),e.say("SIM_MISSING_OPERATOR"));return}const c=a.pop();e.emitted.push(e.text(c)),e.frame(s.at("r = stack.pop();"),e.say("SIM_POSTFIX_RESULT",{value:e.text(c)}))}},"check-brackets":{args:1,usage:'"(a+b)*[c]"',code:()=>re(qi),run:(e,t,[n])=>{const s=re(qi),i=As(n),a=new an(e,t);a.clear();const o=c=>({watch:[["izraz",`${i.slice(0,c)}⟦${i[c]??""}⟧${i.slice(c+1)}`]]});e.frame(s.at("LinkedStack<Character> stack"),e.say("SIM_BRACKETS",{expr:i}),{watch:[["izraz",i]]});const l={")":"(","]":"[","}":"{"};for(let c=0;c<i.length;c++){const u=i[c];if(u!==" "){if("({[".includes(u))a.push($s(u)),e.frame(s.at("stack.push(c);"),e.say("SIM_PUSH_BRACKET",{value:u}),o(c));else if(")}]".includes(u)){if(!a.size()){e.emitted.push("false"),e.frame(s.at("if (stack.isEmpty()) return false;"),e.say("SIM_BRACKET_NO_OPEN",{value:u}),o(c));return}const h=e.text(a.pop());if(h!==l[u]){e.emitted.push("false"),e.frame(s.at("return false;",s.at("char t = stack.pop();")),e.say("SIM_BRACKET_MISMATCH",{a:h,b:u}),o(c));return}e.frame(s.at("char t = stack.pop();"),e.say("SIM_BRACKET_MATCH",{a:h,b:u}),o(c))}}}const r=a.size()===0;e.emitted.push(String(r)),e.frame(s.at("return stack.isEmpty();"),e.say(r?"SIM_BRACKETS_OK":"SIM_BRACKETS_OPEN",{n:a.size()}))}},"infix-to-postfix":{args:1,usage:'"(a+b)*c"',code:()=>re(Ji),run:(e,t,[n])=>{const s=re(Ji),i=As(n),a=new an(e,t);a.clear();const o=u=>"+-".includes(u)?1:"*/x".includes(u)?2:u==="^"?3:0;let l="";const r=()=>{e.emitted.length=0,e.emitted.push(...l.split(""))},c=u=>({watch:[["izraz",`${i.slice(0,u)}⟦${i[u]??""}⟧${i.slice(u+1)}`],["postfix",l||'""']]});e.frame(s.at("LinkedStack<Character> stack"),e.say("SIM_INFIX",{expr:i}),c(-1));for(let u=0;u<i.length;u++){const h=i[u];if(h!==" ")if(/[\p{L}\p{N}]/u.test(h))l+=h,r(),e.frame(s.at("postfix += c;"),e.say("SIM_OPERAND_OUT",{value:h}),c(u));else if(h==="(")a.push($s(h)),e.frame(s.at("stack.push(c);"),e.say("SIM_PUSH_BRACKET",{value:h}),c(u));else if(h===")"){for(;a.size()&&e.text(a.peek())!=="(";)l+=e.text(a.pop()),r(),e.frame(s.at("postfix += stack.pop();"),e.say("SIM_OPERATOR_OUT",{value:l.at(-1)}),c(u));a.size()&&a.pop(),e.frame(s.at("stack.pop();",s.at("} else if (c == ')') {")),e.say("SIM_DROP_BRACKET"),c(u))}else{for(;a.size()&&o(e.text(a.peek()))>=o(h);){const g=e.text(a.pop());l+=g,r(),e.frame(s.at("postfix += stack.pop();",s.at("priority(stack.peek()) >= priority(c)")-1),e.say("SIM_PRIORITY_OUT",{value:g,op:h}),c(u))}a.push($s(h)),e.frame(s.at("stack.push(c);",s.at("priority(stack.peek()) >= priority(c)")),e.say("SIM_PUSH_OPERATOR",{value:h}),c(u))}}for(;a.size();)l+=e.text(a.pop()),r(),e.frame(s.at("postfix += stack.pop();",s.at("while (!stack.isEmpty())",s.at("stack.push(c);",s.at("priority(stack.peek()) >= priority(c)")))),e.say("SIM_OPERATOR_OUT",{value:l.at(-1)}),c(i.length));e.frame(s.at("return postfix;"),e.say("SIM_POSTFIX_DONE",{value:l}),c(i.length))}}};function Bo(e,t){if(!G(t)||!e.heap.has(t.r))return null;const n=e.heap.get(t.r);if(n.k==="coll")return/Deque|^LinkedList$|^deque$|^deque<|^queue<|Queue$|^list$|^ArrayList$/.test(n.c)&&!/^Priority/.test(n.c)?{kind:"list",id:t.r,deque:/Deque|^LinkedList$|^deque/.test(n.c)}:null;if(n.k!=="obj")return null;const s=ri(n),i=h=>s.find(g=>h.test(g[0]))?.[0],a=h=>s.find(g=>h.test(g[0])&&Oe(g[1]))?.[0],o=s.filter(h=>G(h[1])&&e.heap.has(h[1].r)&&e.heap.get(h[1].r).k==="arr"),l=a(/^front$/i),r=a(/^rear$/i);if(o.length===1&&l&&r)return{kind:"array",id:t.r,elems:o[0][1].r,front:l,rear:r,length:a(/^(length|size|count|n)$/i)??null};const c=s.find(h=>/^(front|head|first)$/i.test(h[0])&&(h[1]===null||G(h[1]))),u=s.find(h=>/^(rear|tail|last)$/i.test(h[0])&&(h[1]===null||G(h[1])));if(c&&u&&(/queue/i.test(n.c)||/^front$/i.test(c[0]))){const h=c[1]===null?Fa:Ua(e,c[1]);return!h||i(/^(pred|prev)$/i)?null:{kind:/priority/i.test(n.c)?"priority":"linked",id:t.r,front:c[0],rear:u[0],length:a(/^(length|size|count|n)$/i)??null,node:h}}return null}const Kt=e=>e.kind==="array"?Vo:e.kind==="linked"?Ho:e.kind==="priority"?Uo:es;function je(e,t,n={}){if(t.kind!=="linked"&&t.kind!=="priority")return{nodes:[]};const s={front:e.heap.field(t.id,t.front),rear:e.heap.field(t.id,t.rear),...n};return{nodes:Object.entries(s).filter(([,i])=>G(i)).map(([i,a])=>({name:i,v:a}))}}function at(e,t){if(t.kind==="list")return e.heap.cells(t.id).length;if(t.length)return $t(e,t.id,t.length);if(t.kind==="array")return e.heap.cells(t.elems).filter(s=>s!==null).length;let n=0;for(let s=e.heap.field(t.id,t.front);G(s)&&n<1e4;s=e.heap.field(s.r,t.node.next))n++;return n}function $n(e,t,n){t.length&&Dt(e,t.id,t.length,$t(e,t.id,t.length)+n)}const ci={enqueue:{args:1,usage:"value",code:Kt,run:(e,t,[n])=>{const s=Kt(t),i=e.text(n);if(t.kind==="list"){e.heap.cells(t.id).push(n),e.heap.get(t.id).n=e.heap.cells(t.id).length,e.frame(s.at("queue.add(x);"),e.say("SIM_ENQUEUED",{value:i,n:at(e,t)}));return}if(t.kind==="array"){const c=e.heap.cells(t.elems).length;if(e.frame(1,e.say("SIM_ENQUEUE",{value:i})),at(e,t)===c){e.frame(s.at("throw new NoSuchElementException();"),e.say("SIM_QUEUE_FULL"));return}const u=$t(e,t.id,t.rear);e.heap.setCell(t.elems,u,n),Dt(e,t.id,t.rear,u+1),e.frame(s.at("elems[rear++] = x;"),e.say("SIM_PUT_AT",{value:i,i:u})),u+1===c&&(Dt(e,t.id,t.rear,0),e.frame(s.at("if (rear == elems.length) rear = 0;"),e.say("SIM_WRAP",{what:"rear"}))),$n(e,t,1),e.frame(s.at("length++;"),e.say("SIM_ENQUEUED",{value:i,n:at(e,t)}));return}if(t.kind==="linked"){const c=Zs(e,t.node,n,null);e.frame(s.at("SLLNode<E> latest"),e.say("SIM_NEW_NODE",{value:i}),je(e,t,{latest:c}));const u=e.heap.field(t.id,t.rear);u!==null?(e.heap.setField(u.r,t.node.next,c),e.frame(s.at("rear.succ = latest;"),e.say("SIM_SET",{what:"rear.succ",to:i}),je(e,t,{latest:c})),e.heap.setField(t.id,t.rear,c),e.frame(s.at("rear = latest;"),e.say("SIM_SET",{what:"rear",to:i}),je(e,t))):(e.heap.setField(t.id,t.front,c),e.heap.setField(t.id,t.rear,c),e.frame(s.at("front = rear = latest;"),e.say("SIM_SET",{what:"front = rear",to:i}),je(e,t))),$n(e,t,1),e.frame(s.at("length++;"),e.say("SIM_ENQUEUED",{value:i,n:at(e,t)}),je(e,t));return}const a=t.node.next,o=t.node.elem,l=Zs(e,t.node,n,null);let r=e.heap.field(t.id,t.front);if(e.frame(s.at("SLLNode<E> latest"),e.say("SIM_NEW_NODE",{value:i}),je(e,t,{latest:l,previous:r})),at(e,t)===0||r===null)e.heap.setField(t.id,t.front,l),e.heap.setField(t.id,t.rear,l),e.frame(s.at("front = rear = latest;"),e.say("SIM_SET",{what:"front = rear",to:i}),je(e,t));else if(Ze(e.heap,n,e.heap.field(r.r,o))<0)e.heap.setField(l.r,a,r),e.frame(s.at("latest.succ = front;"),e.say("SIM_SMALLEST_FIRST",{value:i}),je(e,t,{latest:l})),e.heap.setField(t.id,t.front,l),e.frame(s.at("front = latest;"),e.say("SIM_SET",{what:"front",to:i}),je(e,t));else{let c=!0;for(;e.heap.field(r.r,a)!==null;){const u=e.heap.field(r.r,a);if(Ze(e.heap,n,e.heap.field(u.r,o))<0){e.heap.setField(l.r,a,u),e.heap.setField(r.r,a,l),c=!1,e.frame(s.at("previous.succ = latest;"),e.say("SIM_INSERT_BEFORE",{value:i,before:e.text(e.heap.field(u.r,o))}),je(e,t,{latest:l,previous:r}));break}r=u,e.frame(s.at("previous = previous.succ;"),e.say("SIM_WALK_PREVIOUS",{value:e.text(e.heap.field(u.r,o))}),je(e,t,{latest:l,previous:r}))}c&&(e.heap.setField(e.heap.field(t.id,t.rear).r,a,l),e.heap.setField(t.id,t.rear,l),e.frame(s.at("rear = latest;",s.at("if (is_latest_max){")),e.say("SIM_LARGEST_LAST",{value:i}),je(e,t)))}$n(e,t,1),e.frame(s.at("length++;"),e.say("SIM_ENQUEUED",{value:i,n:at(e,t)}),je(e,t))}},dequeue:{args:0,usage:"",code:Kt,run:(e,t)=>{const n=Kt(t);if(!at(e,t)){e.frame(t.kind==="list"?n.at("queue.poll();"):n.at("throw new NoSuchElementException();",n.at("dequeue")),e.say("SIM_EMPTY_QUEUE"));return}if(t.kind==="list"){const a=e.heap.cells(t.id).shift();e.heap.get(t.id).n=e.heap.cells(t.id).length,e.emitted.push(e.text(a)),e.frame(n.at("queue.poll();"),e.say("SIM_DEQUEUED",{value:e.text(a),n:at(e,t)}));return}if(t.kind==="array"){const a=e.heap.cells(t.elems).length,o=$t(e,t.id,t.front),l=e.heap.cell(t.elems,o);e.frame(n.at("E frontmost = elems[front];"),e.say("SIM_FRONTMOST",{value:e.text(l),i:o})),e.heap.setCell(t.elems,o,null),Dt(e,t.id,t.front,o+1),e.frame(n.at("elems[front++] = null;"),e.say("SIM_FREED",{i:o})),o+1===a&&(Dt(e,t.id,t.front,0),e.frame(n.at("if (front == elems.length) front = 0;"),e.say("SIM_WRAP",{what:"front"}))),$n(e,t,-1),e.emitted.push(e.text(l)),e.frame(n.at("return frontmost;"),e.say("SIM_DEQUEUED",{value:e.text(l),n:at(e,t)}));return}const s=e.heap.field(t.id,t.front),i=e.heap.field(s.r,t.node.elem);e.frame(n.at("E frontmost = front.element;"),e.say("SIM_FRONTMOST_NODE",{value:e.text(i)}),je(e,t)),e.heap.setField(t.id,t.front,e.heap.field(s.r,t.node.next)),e.frame(n.at("front = front.succ;"),e.say("SIM_SET",{what:"front",to:e.text(e.heap.field(t.id,t.front)===null?null:e.heap.field(e.heap.field(t.id,t.front).r,t.node.elem))}),je(e,t)),e.heap.field(t.id,t.front)===null&&(e.heap.setField(t.id,t.rear,null),e.frame(n.at("rear = null;"),e.say("SIM_SET",{what:"rear",to:"null"}),je(e,t))),$n(e,t,-1),e.emitted.push(e.text(i)),e.frame(n.at("return frontmost;"),e.say("SIM_DEQUEUED",{value:e.text(i),n:at(e,t)}),je(e,t))}},peek:{args:0,usage:"",code:Kt,run:(e,t)=>{const n=Kt(t);if(!at(e,t)){e.frame(t.kind==="list"?n.at("queue.peek();"):n.at("throw new NoSuchElementException();",n.at("peek")),e.say("SIM_EMPTY_QUEUE"));return}const s=t.kind==="list"?e.heap.cells(t.id)[0]:t.kind==="array"?e.heap.cell(t.elems,$t(e,t.id,t.front)):e.heap.field(e.heap.field(t.id,t.front).r,t.node.elem);e.emitted.push(e.text(s)),e.frame(t.kind==="list"?n.at("queue.peek();"):t.kind==="array"?n.at("return elems[front];"):n.at("return front.element;"),e.say("SIM_PEEK",{value:e.text(s)}),je(e,t))}},"enqueue-front":{args:1,usage:"value",deque:!0,code:Kt,run:(e,t,[n])=>{e.heap.cells(t.id).unshift(n),e.heap.get(t.id).n=e.heap.cells(t.id).length,e.frame(es.at("deque.addFirst(x);"),e.say("SIM_ENQUEUED_FRONT",{value:e.text(n),n:at(e,t)}))}},"dequeue-rear":{args:0,usage:"",deque:!0,code:Kt,run:(e,t)=>{if(!at(e,t))return e.frame(es.at("deque.pollLast();"),e.say("SIM_EMPTY_QUEUE"));const n=e.heap.cells(t.id).pop();e.heap.get(t.id).n=e.heap.cells(t.id).length,e.emitted.push(e.text(n)),e.frame(es.at("deque.pollLast();"),e.say("SIM_DEQUEUED",{value:e.text(n),n:at(e,t)}))}}},Ko={append:"push",postfix:"evaluate-postfix",evaluatepostfix:"evaluate-postfix",evalpostfix:"evaluate-postfix",brackets:"check-brackets",checkbrackets:"check-brackets",balanced:"check-brackets",infixtopostfix:"infix-to-postfix",top:"peek"},Go={add:"enqueue",offer:"enqueue",poll:"dequeue",remove:"dequeue",addfirst:"enqueue-front",offerfirst:"enqueue-front",polllast:"dequeue-rear",removelast:"dequeue-rear",front:"peek"},Ys=e=>e&&Array.isArray(e.f)?e.f:[],Wo=["info","element","elem","data","value","val","item","key","content"];function ta(e,t){const n=Ys(t),s=c=>n.find(u=>c.test(u[0]))?.[0],i=Wo.map(c=>n.find(u=>u[0].toLowerCase()===c)?.[0]).find(Boolean),a=s(/^left$/i),o=s(/^right$/i);if(a&&o)return{kind:"binary",left:a,right:o,elem:i??n.find(c=>c[0]!==a&&c[0]!==o)?.[0]??"info",height:s(/^(height|h|ht)$/i)??null,parent:s(/^parent$/i)??null};const l=s(/^(first_?child|child|firstson|leftmostchild)$/i),r=s(/^(sibling|next_?sibling|right_?sibling|brother)$/i);return l&&r?{kind:"nary",left:l,right:r,elem:i??"element",height:null,parent:s(/^parent$/i)??null}:null}function na(e,t,n){if(!G(t)||!e.heap.has(t.r))return null;const s=e.heap.get(t.r);if(s.k!=="obj")return null;const i=ta(e,s),a=c=>({c:c.c,f:Ys(c).map(u=>[u[0],null,u[2]])});if(i){if(i.kind!==n)return null;const c=e.heap.add({k:"obj",c:i.kind==="nary"?"SLLTree":i.height?"AVLTree":"BinarySearchTree",f:[["root",t,s.c]]});return{...i,holder:c,root:"root",template:a(s),avl:i.height!==null}}const o=Ys(s).find(c=>/^(root|top|tree)$/i.test(c[0])&&(c[1]===null||G(c[1])));if(!o)return null;if(o[1]===null){const c=/avl/i.test(s.c);return n==="nary"?/sll|tree/i.test(s.c)&&!/binary|avl|btree|bst/i.test(s.c)?{kind:"nary",holder:t.r,root:o[0],left:"firstChild",right:"sibling",elem:"element",height:null,parent:"parent",template:{c:"SLLNode",f:[["parent",null,"SLLNode"],["sibling",null,"SLLNode"],["firstChild",null,"SLLNode"],["element",null,"E"]]},avl:!1}:null:{kind:"binary",holder:t.r,root:o[0],left:"left",right:"right",elem:"info",height:c?"height":null,parent:null,template:c?{c:"AVLNode",f:[["info",null,"E"],["left",null,"AVLNode"],["right",null,"AVLNode"],["height",null,"int"]]}:{c:"BNode",f:[["info",null,"E"],["left",null,"BNode"],["right",null,"BNode"]]},avl:c}}const l=e.heap.get(o[1].r),r=ta(e,l);return!r||r.kind!==n?null:{...r,holder:t.r,root:o[0],template:a(l),avl:r.height!==null||/avl/i.test(s.c)}}class He{constructor(t,n){this.r=t,this.s=n}r;s;get root(){return this.r.heap.field(this.s.holder,this.s.root)}set root(t){this.r.heap.setField(this.s.holder,this.s.root,t)}left(t){return G(t)?this.r.heap.field(t.r,this.s.left):null}right(t){return G(t)?this.r.heap.field(t.r,this.s.right):null}setLeft(t,n){if(!G(t))throw new Re("SIM_NULL_POINTER");this.r.heap.setField(t.r,this.s.left,n)}setRight(t,n){if(!G(t))throw new Re("SIM_NULL_POINTER");this.r.heap.setField(t.r,this.s.right,n)}info(t){return G(t)?this.r.heap.field(t.r,this.s.elem):null}setInfo(t,n){G(t)&&this.r.heap.setField(t.r,this.s.elem,n)}text(t){return G(t)?this.r.text(this.info(t)):"null"}height(t){if(!G(t)||!this.s.height)return-1;const n=this.r.heap.field(t.r,this.s.height);return Oe(n)?Number(n.v):0}setHeight(t,n){G(t)&&this.s.height&&this.r.heap.setField(t.r,this.s.height,{t:"int",v:String(n)})}make(t){const n=this.s.template.f.map(([s,,i])=>[s,s===this.s.elem?t:s===this.s.height?{t:"int",v:"0"}:null,i]);return{r:this.r.heap.add({k:"obj",c:this.s.template.c,f:n})}}rings(t){return{nodes:Object.entries(t).filter(([,n])=>G(n)).map(([n,s])=>({name:n,v:s}))}}same(t,n){return t===null&&n===null||G(t)&&G(n)&&t.r===n.r}}const Qt=re(`
public void insert(E x) {
    root = insert(x, root);
}

public void remove(E x) {
    root = remove(x, root);
}

private BNode<E> insert(E x, BNode<E> t) {
    if (t == null) {
        t = new BNode<E>(x, null, null);
    } else if (x.compareTo(t.info) < 0) {
        t.left = insert(x, t.left);
    } else if (x.compareTo(t.info) > 0) {
        t.right = insert(x, t.right);
    } else;  // Duplicate; do nothing
    return t;
}

private BNode<E> remove(Comparable x, BNode<E> t) {
    if (t == null)
        return t;   // Item not found; do nothing

    if (x.compareTo(t.info) < 0) {
        t.left = remove(x, t.left);
    } else if (x.compareTo(t.info) > 0) {
        t.right = remove(x, t.right);
    } else if (t.left != null && t.right != null) { // Two children
        t.info = findMin(t.right).info;
        t.right = remove(t.info, t.right);
    } else {
        if (t.left != null)
            return t.left;
        else
            return t.right;
    }
    return t;
}

private BNode<E> findMin(BNode<E> t) {
    if (t == null) {
        return null;
    } else if (t.left == null) {
        return t;
    }
    return findMin(t.left);
}

private BNode<E> findMax(BNode<E> t) {
    if (t == null) {
        return null;
    } else if (t.right == null) {
        return t;
    }
    return findMax(t.right);
}

private BNode<E> find(E x, BNode<E> t) {
    if (t == null)
        return null;

    if (x.compareTo(t.info) < 0) {
        return find(x, t.left);
    } else if (x.compareTo(t.info) > 0) {
        return find(x, t.right);
    } else {
        return t;    // Match
    }
}`),Ba=re(`
public void insert(E x) {
    root = insert(x, root);
}

private AVLNode<E> insert(E x, AVLNode<E> t) {
    if (t == null) {
        t = new AVLNode<E>(x, null, null);
    } else if (x.compareTo(t.info) < 0) {
        t.left = insert(x, t.left);
        if (height(t.left) - height(t.right) == 2) {
            if (x.compareTo(t.left.info) < 0) {
                t = rotateWithLeftChild(t);
            } else {
                t = doubleWithLeftChild(t);
            }
        }
    } else if (x.compareTo(t.info) > 0) {
        t.right = insert(x, t.right);
        if (height(t.right) - height(t.left) == 2) {
            if (x.compareTo(t.right.info) > 0) {
                t = rotateWithRightChild(t);
            } else {
                t = doubleWithRightChild(t);
            }
        }
    } else
            ;  // Duplicate; do nothing
    t.height = max(height(t.left), height(t.right)) + 1;
    return t;
}

public void remove(E x) {
    root = remove(x, root);
}

private AVLNode<E> remove(E x, AVLNode<E> t) {
    if (t == null)
        return t;
    if (x.compareTo(t.info) < 0)
        t.left = remove(x, t.left);
    else if (x.compareTo(t.info) > 0)
        t.right = remove(x, t.right);
    else {
        AVLNode<E> tmp;
        if ((t.left == null)||(t.right == null)) {
            if (t.left != null)
                tmp = t.left;
            else
                tmp = t.right;
            if (tmp == null) {
                tmp = t;
                t = null;
            } else {
                t = tmp;
            }
        } else {
            tmp = findMin(t.right);
            t.info = tmp.info;
            t.right = remove(tmp.info, t.right);
        }
    }
    if (t == null)
      return t;
    t.height = max(height(t.left), height(t.right)) + 1;
    int balance = getBalance(t);
    // Left Left Case
    if ((balance > 1) && (getBalance(t.left) >= 0))
        return rotateWithLeftChild(t);
    // Left Right Case
    if ((balance > 1) && (getBalance(t.left) < 0))
        return doubleWithLeftChild(t);
    // Right Right Case
    if ((balance < -1) && (getBalance(t.right) <= 0))
        return rotateWithRightChild(t);
    // Right Left Case
    if ((balance < -1) && (getBalance(t.right) > 0))
        return doubleWithRightChild(t);
    return t;
}

private AVLNode<E> rotateWithLeftChild(AVLNode<E> k2) {
    AVLNode<E> k1 = k2.left;
    k2.left = k1.right;
    k1.right = k2;
    k2.height = max(height(k2.left), height(k2.right)) + 1;
    k1.height = max(height(k1.left), k2.height) + 1;
    return k1;
}

private AVLNode<E> rotateWithRightChild(AVLNode<E> k1) {
    AVLNode<E> k2 = k1.right;
    k1.right = k2.left;
    k2.left = k1;
    k1.height = max(height(k1.left), height(k1.right)) + 1;
    k2.height = max(height(k2.right), k1.height) + 1;
    return k2;
}

private AVLNode<E> doubleWithLeftChild(AVLNode<E> k3) {
    k3.left = rotateWithRightChild(k3.left);
    return rotateWithLeftChild(k3);
}

private AVLNode<E> doubleWithRightChild(AVLNode<E> k1) {
    k1.right = rotateWithLeftChild(k1.right);
    return rotateWithRightChild(k1);
}`),ts=re(`
public void inorderR(BNode<E> n) {
    if (n != null) {
        inorderR(n.left);
        System.out.print(n.info.toString()+" ");
        inorderR(n.right);
    }
}

public void preorderR(BNode<E> n) {
    if (n != null) {
        System.out.print(n.info.toString()+" ");
        preorderR(n.left);
        preorderR(n.right);
    }
}

public void postorderR(BNode<E> n) {
    if (n != null) {
        postorderR(n.left);
        postorderR(n.right);
        System.out.print(n.info.toString()+" ");
    }
}`),sa=re(`
public void inorderNonRecursive() {
    ArrayStack<BNode<E>> s = new ArrayStack<BNode<E>>(100);
    BNode<E> p = root;
    while (true) {
        // pridvizuvanje do kraj vo leva nasoka pri sto site koreni
        // na potstebla se dodavaat vo magacin za podocnezna obrabotka
        while (p != null) {
            s.push(p);
            p = p.left;
        }
        // ako magacinot e prazen znaci deka stebloto e celosno izminato
        if (s.isEmpty())
            break;
        p = s.peek();
        // pecatenje (obrabotka) na jazelot na vrvot od magacinot
        System.out.print(p.info.toString()+" ");
        // brisenje na obraboteniot jazel od magacinot
        s.pop();
        // pridvizuvanje vo desno od obraboteniot jazel i povtoruvanje na
        // postapkata za desnoto potsteblo na jazelot
        p = p.right;
    }
}`),ia=re(`
public void levelOrder() {
    LinkedQueue<BNode<E>> q = new LinkedQueue<BNode<E>>();
    if (root != null)
        q.enqueue(root);
    while (!q.isEmpty()) {
        BNode<E> n = q.dequeue();
        System.out.print(n.info.toString() + " ");
        if (n.left != null)
            q.enqueue(n.left);
        if (n.right != null)
            q.enqueue(n.right);
    }
}`),Kn=re(`
int insideNodesR(BNode<E> node) {
    if (node == null)
        return 0;
    if ((node.left == null)&&(node.right == null))
        return 0;
    return insideNodesR(node.left) + insideNodesR(node.right) + 1;
}

int leavesR(BNode<E> node) {
    if (node != null) {
        if ((node.left == null)&&(node.right == null))
            return 1;
        else
            return (leavesR(node.left) + leavesR(node.right));
    } else {
        return 0;
    }
}

int depthR(BNode<E> node) {
    if (node == null)
        return 0;
    if ((node.left == null)&&(node.right == null))
        return 0;
    return (1 + Math.max(depthR(node.left), depthR(node.right)));
}

void mirrorR(BNode<E> node) {
    BNode<E> tmp;

    if (node == null)
        return;

    // simetricno preslikuvanje na levoto i desnoto potsteblo
    mirrorR(node.left);
    mirrorR(node.right);

    // smena na ulogite na pokazuvacite na momentalniot jazel
    tmp = node.left;
    node.left = node.right;
    node.right = tmp;
}`),Gt=re(`
public Node<E> addChild(Node<E> node, E elem) {
    SLLNode<E> tmp = new SLLNode<E>(elem);
    SLLNode<E> curr = (SLLNode<E>) node;
    tmp.sibling = curr.firstChild;
    curr.firstChild = tmp;
    tmp.parent = curr;
    return tmp;
}

public void remove(Tree.Node<E> node) {
    SLLNode<E> curr = (SLLNode<E>) node;
    if (curr.parent != null) {
        if (curr.parent.firstChild == curr) {
            // The node is the first child of its parent
            // Reconnect the parent to the next sibling
            curr.parent.firstChild = curr.sibling;
        } else {
            // The node is not the first child of its parent
            // Start from the first and search the node in the sibling list
            // and remove it
            SLLNode<E> tmp = curr.parent.firstChild;
            while (tmp.sibling != curr) {
                tmp = tmp.sibling;
            }
            tmp.sibling = curr.sibling;
        }
    } else {
        root = null;
    }
}

void printTreeRecursive(Node<E> node, int level) {
    if (node == null)
        return;
    int i;
    SLLNode<E> tmp;

    for (i = 0; i < level; i++)
        System.out.print("  ");
    System.out.println(node.getElement().toString());
    tmp = ((SLLNode<E>) node).firstChild;
    while (tmp != null) {
        printTreeRecursive(tmp, level + 1);
        tmp = tmp.sibling;
    }
}

int countMaxChildrenRecursive(SLLNode<E> node) {
    int t = childCount(node);
    SLLNode<E> tmp = node.firstChild;
    while (tmp != null) {
        t = Math.max(t, countMaxChildrenRecursive(tmp));
        tmp = tmp.sibling;
    }
    return t;
}`);function Zo(e,t){const{r:n}=e,s=Qt,i=n.text(t),a=l=>{if(l===null){const c=e.make(t);return n.frame(s.at("t = new BNode<E>(x, null, null);"),n.say("SIM_TREE_NEW",{value:i}),e.rings({t:c})),c}const r=Ze(n.heap,t,e.info(l));if(r<0){n.frame(s.at("} else if (x.compareTo(t.info) < 0) {"),n.say("SIM_GO_LEFT_OF",{value:i,node:e.text(l)}),e.rings({t:l}));const c=e.left(l);e.setLeft(l,a(c)),e.same(c,e.left(l))||n.frame(s.at("t.left = insert(x, t.left);"),n.say("SIM_SET",{what:`${e.text(l)}.left`,to:e.text(e.left(l))}),e.rings({t:l}))}else if(r>0){n.frame(s.at("} else if (x.compareTo(t.info) > 0) {"),n.say("SIM_GO_RIGHT_OF",{value:i,node:e.text(l)}),e.rings({t:l}));const c=e.right(l);e.setRight(l,a(c)),e.same(c,e.right(l))||n.frame(s.at("t.right = insert(x, t.right);"),n.say("SIM_SET",{what:`${e.text(l)}.right`,to:e.text(e.right(l))}),e.rings({t:l}))}else n.frame(s.at("} else;  // Duplicate; do nothing"),n.say("SIM_DUPLICATE",{value:i}),e.rings({t:l}));return l},o=e.root;n.frame(s.at("root = insert(x, root);"),n.say("SIM_TREE_INSERT",{value:i}),e.rings({root:o})),e.root=a(o),e.same(o,e.root)||n.frame(s.at("root = insert(x, root);"),n.say("SIM_SET",{what:"root",to:e.text(e.root)})),n.frame(s.at("return t;"),n.say("SIM_END"))}function Yo(e,t,n,s){const{r:i}=e;let a=n;for(;G(a);){if(e.left(a)===null)return i.frame(t.at("return t;",s),i.say("SIM_MIN_IS",{value:e.text(a)}),e.rings({min:a})),a;i.frame(t.at("return findMin(t.left);"),i.say("SIM_GO_LEFT_MIN",{node:e.text(a)}),e.rings({t:a})),a=e.left(a)}return null}function Xo(e,t){const{r:n}=e,s=Qt,i=l=>s.at(l,s.at("private BNode<E> remove(")),a=(l,r)=>{const c=n.text(l);if(r===null)return n.frame(i("return t;   // Item not found"),n.say("SIM_TREE_NOT_FOUND",{value:c})),r;const u=Ze(n.heap,l,e.info(r));if(u<0){n.frame(i("if (x.compareTo(t.info) < 0) {"),n.say("SIM_GO_LEFT_OF",{value:c,node:e.text(r)}),e.rings({t:r}));const h=e.left(r);e.setLeft(r,a(l,h)),e.same(h,e.left(r))||n.frame(i("t.left = remove(x, t.left);"),n.say("SIM_SET",{what:`${e.text(r)}.left`,to:e.text(e.left(r))}),e.rings({t:r}))}else if(u>0){n.frame(i("} else if (x.compareTo(t.info) > 0) {"),n.say("SIM_GO_RIGHT_OF",{value:c,node:e.text(r)}),e.rings({t:r}));const h=e.right(r);e.setRight(r,a(l,h)),e.same(h,e.right(r))||n.frame(i("t.right = remove(x, t.right);"),n.say("SIM_SET",{what:`${e.text(r)}.right`,to:e.text(e.right(r))}),e.rings({t:r}))}else if(e.left(r)!==null&&e.right(r)!==null){n.frame(i("} else if (t.left != null && t.right != null) {"),n.say("SIM_TWO_CHILDREN",{value:e.text(r)}),e.rings({t:r}));const h=Yo(e,s,e.right(r),s.at("private BNode<E> findMin("));e.setInfo(r,e.info(h)),n.frame(i("t.info = findMin(t.right).info;"),n.say("SIM_COPY_MIN",{value:e.text(r)}),e.rings({t:r,min:h}));const g=e.right(r);e.setRight(r,a(e.info(r),g)),e.same(g,e.right(r))||n.frame(i("t.right = remove(t.info, t.right);"),n.say("SIM_SET",{what:`${e.text(r)}.right`,to:e.text(e.right(r))}),e.rings({t:r}))}else{const h=e.left(r)!==null?e.left(r):e.right(r);return n.frame(e.left(r)!==null?i("return t.left;"):i("return t.right;"),n.say(h===null?"SIM_REMOVE_LEAF":"SIM_REMOVE_ONE",{value:e.text(r),child:e.text(h)}),e.rings({t:r})),h}return r},o=e.root;n.frame(s.at("root = remove(x, root);"),n.say("SIM_TREE_REMOVE",{value:n.text(t)}),e.rings({root:o})),e.root=a(t,o),e.same(o,e.root)||n.frame(s.at("root = remove(x, root);"),n.say("SIM_SET",{what:"root",to:e.text(e.root)})),n.frame(s.at("private BNode<E> findMin(")-2,n.say("SIM_END"))}class aa{constructor(t){this.t=t}t;get r(){return this.t.r}L(t,n=0){return Ba.at(t,n)}update(t,n){const{t:s}=this,i=Math.max(s.height(s.left(t)),s.height(s.right(t)))+1;i!==s.height(t)?(s.setHeight(t,i),this.r.frame(n,this.r.say("SIM_HEIGHT",{value:s.text(t),h:i}),s.rings({t}))):s.setHeight(t,i)}rotateLeftChild(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> rotateWithLeftChild("),a=n.left(t);return s.frame(this.L("AVLNode<E> k1 = k2.left;",i),s.say("SIM_ROTATE_RIGHT",{k2:n.text(t),k1:n.text(a)}),n.rings({k2:t,k1:a})),n.setLeft(t,n.right(a)),s.frame(this.L("k2.left = k1.right;",i),s.say("SIM_SET",{what:`${n.text(t)}.left`,to:n.text(n.left(t))}),n.rings({k2:t,k1:a})),n.setRight(a,t),s.frame(this.L("k1.right = k2;",i),s.say("SIM_SET",{what:`${n.text(a)}.right`,to:n.text(t)}),n.rings({k2:t,k1:a})),n.setHeight(t,Math.max(n.height(n.left(t)),n.height(n.right(t)))+1),n.setHeight(a,Math.max(n.height(n.left(a)),n.height(t))+1),s.frame(this.L("k1.height = max(height(k1.left), k2.height) + 1;",i),s.say("SIM_HEIGHTS",{a:n.text(t),ha:n.height(t),b:n.text(a),hb:n.height(a)}),n.rings({k1:a})),a}rotateRightChild(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> rotateWithRightChild("),a=n.right(t);return s.frame(this.L("AVLNode<E> k2 = k1.right;",i),s.say("SIM_ROTATE_LEFT",{k1:n.text(t),k2:n.text(a)}),n.rings({k1:t,k2:a})),n.setRight(t,n.left(a)),s.frame(this.L("k1.right = k2.left;",i),s.say("SIM_SET",{what:`${n.text(t)}.right`,to:n.text(n.right(t))}),n.rings({k1:t,k2:a})),n.setLeft(a,t),s.frame(this.L("k2.left = k1;",i),s.say("SIM_SET",{what:`${n.text(a)}.left`,to:n.text(t)}),n.rings({k1:t,k2:a})),n.setHeight(t,Math.max(n.height(n.left(t)),n.height(n.right(t)))+1),n.setHeight(a,Math.max(n.height(n.right(a)),n.height(t))+1),s.frame(this.L("k2.height = max(height(k2.right), k1.height) + 1;",i),s.say("SIM_HEIGHTS",{a:n.text(t),ha:n.height(t),b:n.text(a),hb:n.height(a)}),n.rings({k2:a})),a}doubleLeft(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> doubleWithLeftChild(");return s.frame(this.L("k3.left = rotateWithRightChild(k3.left);",i),s.say("SIM_DOUBLE_LEFT",{value:n.text(t)}),n.rings({k3:t})),n.setLeft(t,this.rotateRightChild(n.left(t))),this.rotateLeftChild(t)}doubleRight(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> doubleWithRightChild(");return s.frame(this.L("k1.right = rotateWithLeftChild(k1.right);",i),s.say("SIM_DOUBLE_RIGHT",{value:n.text(t)}),n.rings({k1:t})),n.setRight(t,this.rotateLeftChild(n.right(t))),this.rotateRightChild(t)}balance(t){return G(t)?this.t.height(this.t.left(t))-this.t.height(this.t.right(t)):0}insert(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> insert("),a=r=>this.L(r,i),o=s.text(t),l=r=>{if(r===null){const u=n.make(t);return s.frame(a("t = new AVLNode<E>(x, null, null);"),s.say("SIM_TREE_NEW",{value:o}),n.rings({t:u})),u}const c=Ze(s.heap,t,n.info(r));return c<0?(s.frame(a("} else if (x.compareTo(t.info) < 0) {"),s.say("SIM_GO_LEFT_OF",{value:o,node:n.text(r)}),n.rings({t:r})),n.setLeft(r,l(n.left(r))),n.height(n.left(r))-n.height(n.right(r))===2&&(s.frame(a("if (height(t.left) - height(t.right) == 2) {"),s.say("SIM_UNBALANCED",{value:n.text(r),l:n.height(n.left(r)),r:n.height(n.right(r))}),{...n.rings({t:r}),watch:[["height(t.left)",n.height(n.left(r))],["height(t.right)",n.height(n.right(r))]]}),r=Ze(s.heap,t,n.info(n.left(r)))<0?this.rotateLeftChild(r):this.doubleLeft(r))):c>0?(s.frame(a("} else if (x.compareTo(t.info) > 0) {"),s.say("SIM_GO_RIGHT_OF",{value:o,node:n.text(r)}),n.rings({t:r})),n.setRight(r,l(n.right(r))),n.height(n.right(r))-n.height(n.left(r))===2&&(s.frame(a("if (height(t.right) - height(t.left) == 2) {"),s.say("SIM_UNBALANCED",{value:n.text(r),l:n.height(n.left(r)),r:n.height(n.right(r))}),{...n.rings({t:r}),watch:[["height(t.left)",n.height(n.left(r))],["height(t.right)",n.height(n.right(r))]]}),r=Ze(s.heap,t,n.info(n.right(r)))>0?this.rotateRightChild(r):this.doubleRight(r))):s.frame(a(";  // Duplicate; do nothing"),s.say("SIM_DUPLICATE",{value:o}),n.rings({t:r})),this.update(r,a("t.height = max(height(t.left), height(t.right)) + 1;")),r};s.frame(this.L("root = insert(x, root);"),s.say("SIM_TREE_INSERT",{value:o})),n.root=l(n.root),s.frame(this.L("root = insert(x, root);"),s.say("SIM_AVL_DONE",{value:n.text(n.root)}))}remove(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> remove("),a=l=>this.L(l,i),o=(l,r)=>{const c=s.text(l);if(r===null)return s.frame(a("return t;"),s.say("SIM_TREE_NOT_FOUND",{value:c})),r;const u=Ze(s.heap,l,n.info(r));if(u<0)s.frame(a("if (x.compareTo(t.info) < 0)"),s.say("SIM_GO_LEFT_OF",{value:c,node:n.text(r)}),n.rings({t:r})),n.setLeft(r,o(l,n.left(r)));else if(u>0)s.frame(a("else if (x.compareTo(t.info) > 0)"),s.say("SIM_GO_RIGHT_OF",{value:c,node:n.text(r)}),n.rings({t:r})),n.setRight(r,o(l,n.right(r)));else if(n.left(r)===null||n.right(r)===null){const g=n.left(r)!==null?n.left(r):n.right(r);s.frame(a(g===null?"t = null;":"t = tmp;"),s.say(g===null?"SIM_REMOVE_LEAF":"SIM_REMOVE_ONE",{value:n.text(r),child:n.text(g)}),n.rings({t:r})),r=g}else{let g=n.right(r);for(;n.left(g)!==null;)g=n.left(g);s.frame(a("tmp = findMin(t.right);"),s.say("SIM_TWO_CHILDREN_MIN",{value:n.text(r),min:n.text(g)}),n.rings({t:r,tmp:g})),n.setInfo(r,n.info(g)),s.frame(a("t.info = tmp.info;"),s.say("SIM_COPY_MIN",{value:n.text(r)}),n.rings({t:r})),n.setRight(r,o(n.info(r),n.right(r)))}if(r===null)return r;this.update(r,a("t.height = max(height(t.left), height(t.right)) + 1;"));const h=this.balance(r);return h>1||h<-1?(s.frame(a("int balance = getBalance(t);"),s.say("SIM_BALANCE",{value:n.text(r),b:h}),{...n.rings({t:r}),watch:[["balance",h]]}),h>1&&this.balance(n.left(r))>=0?this.rotateLeftChild(r):h>1?this.doubleLeft(r):this.balance(n.right(r))<=0?this.rotateRightChild(r):this.doubleRight(r)):r};s.frame(this.L("root = remove(x, root);"),s.say("SIM_TREE_REMOVE",{value:s.text(t)})),n.root=o(t,n.root),s.frame(this.L("root = remove(x, root);"),s.say("SIM_AVL_DONE",{value:n.text(n.root)}))}}const oa=e=>e.avl?Ba:Qt;function Qo(e,t){const{r:n}=e,s=Qt,i=l=>s.at(l,s.at("private BNode<E> find(")),a=n.text(t);let o=e.root;for(n.frame(s.at("private BNode<E> find("),n.say("SIM_TREE_FIND",{value:a}),e.rings({t:o}));G(o);){const l=Ze(n.heap,t,e.info(o));if(l===0){n.visited.push(o),n.emitted.push(e.text(o)),n.frame(i("return t;    // Match"),n.say("SIM_FIND_OK",{value:a}),e.rings({t:o}));return}n.visited.push(o),n.frame(l<0?i("return find(x, t.left);"):i("return find(x, t.right);"),n.say(l<0?"SIM_GO_LEFT_OF":"SIM_GO_RIGHT_OF",{value:a,node:e.text(o)}),e.rings({t:o})),o=l<0?e.left(o):e.right(o)}n.emitted.push("null"),n.frame(i("return null;"),n.say("SIM_TREE_NOT_FOUND",{value:a}))}function ra(e,t){const{r:n}=e,s=Qt,i=s.at(t?"private BNode<E> findMax(":"private BNode<E> findMin("),a=l=>s.at(l,i);let o=e.root;if(o===null){n.emitted.push("null"),n.frame(a("return null;"),n.say("SIM_TREE_EMPTY"));return}for(;G(o);){n.visited.push(o);const l=t?e.right(o):e.left(o);if(l===null){n.emitted.push(e.text(o)),n.frame(a("return t;"),n.say(t?"SIM_MAX_IS":"SIM_MIN_IS",{value:e.text(o)}),e.rings({t:o}));return}n.frame(a(t?"return findMax(t.right);":"return findMin(t.left);"),n.say(t?"SIM_GO_RIGHT_MAX":"SIM_GO_LEFT_MIN",{node:e.text(o)}),e.rings({t:o})),o=l}}function zs(e,t){const{r:n}=e,s=ts,i=`${t}R`,a=s.at(`public void ${i}(`),o=c=>s.at(c,a),l=c=>{n.visited.push(c),n.emitted.push(e.text(c)),n.frame(o('System.out.print(n.info.toString()+" ");'),n.say("SIM_VISIT",{value:e.text(c)}),e.rings({n:c}))},r=(c,u)=>{G(c)&&(n.frame(o("if (n != null) {"),n.say("SIM_CALL",{call:`${i}(${e.text(c)})`}),{...e.rings({n:c}),watch:[["depth",u]]}),t==="preorder"&&l(c),r(e.left(c),u+1),t==="inorder"&&l(c),r(e.right(c),u+1),t==="postorder"&&l(c))};r(e.root,0),n.frame(s.lines.length,n.say("SIM_TRAVERSAL_DONE",{order:n.emitted.join(" ")}))}const ui={insert:{args:1,usage:"value",code:oa,run:(e,t,[n])=>t.avl?new aa(new He(e,t)).insert(n):Zo(new He(e,t),n)},remove:{args:1,usage:"value",code:oa,run:(e,t,[n])=>t.avl?new aa(new He(e,t)).remove(n):Xo(new He(e,t),n)},find:{args:1,usage:"value",code:()=>Qt,run:(e,t,[n])=>Qo(new He(e,t),n)},"find-min":{args:0,usage:"",code:()=>Qt,run:(e,t)=>ra(new He(e,t),!1)},"find-max":{args:0,usage:"",code:()=>Qt,run:(e,t)=>ra(new He(e,t),!0)},inorder:{args:0,usage:"",code:()=>ts,run:(e,t)=>zs(new He(e,t),"inorder")},preorder:{args:0,usage:"",code:()=>ts,run:(e,t)=>zs(new He(e,t),"preorder")},postorder:{args:0,usage:"",code:()=>ts,run:(e,t)=>zs(new He(e,t),"postorder")},"inorder-nonrecursive":{args:0,usage:"",code:()=>sa,run:(e,t)=>{const n=new He(e,t),s=sa,i=e.heap.add({k:"coll",c:"ArrayStack",n:0,e:[]});e.set("s",{r:i});const a=()=>e.heap.cells(i),o=()=>e.heap.get(i).n=a().length;let l=n.root;for(e.frame(s.at("BNode<E> p = root;"),e.say("SIM_START_AT",{value:n.text(l)}),n.rings({p:l}));;){for(;G(l);)a().push(l),o(),e.frame(s.at("s.push(p);"),e.say("SIM_PUSH_NODE",{value:n.text(l)}),n.rings({p:l})),l=n.left(l);if(!a().length){e.frame(s.at("break;"),e.say("SIM_TRAVERSAL_DONE",{order:e.emitted.join(" ")}));break}l=a().at(-1),e.visited.push(l),e.emitted.push(n.text(l)),e.frame(s.at('System.out.print(p.info.toString()+" ");'),e.say("SIM_VISIT",{value:n.text(l)}),n.rings({p:l})),a().pop(),o(),l=n.right(l),e.frame(s.at("p = p.right;"),e.say(G(l)?"SIM_GO_RIGHT_SUB":"SIM_NO_RIGHT"),n.rings({p:l}))}}},"level-order":{args:0,usage:"",code:()=>ia,run:(e,t)=>{const n=new He(e,t),s=ia,i=e.heap.add({k:"coll",c:"LinkedQueue",n:0,e:[]});e.set("q",{r:i});const a=()=>e.heap.cells(i),o=()=>e.heap.get(i).n=a().length;for(n.root!==null&&(a().push(n.root),o(),e.frame(s.at("q.enqueue(root);"),e.say("SIM_ENQUEUE_NODE",{value:n.text(n.root)}),n.rings({root:n.root})));a().length;){const l=a().shift();o(),e.visited.push(l),e.emitted.push(n.text(l)),e.frame(s.at('System.out.print(n.info.toString() + " ");'),e.say("SIM_VISIT",{value:n.text(l)}),n.rings({n:l}));for(const[r,c]of[["left",n.left(l)],["right",n.right(l)]])c!==null&&(a().push(c),o(),e.frame(s.at(`q.enqueue(n.${r});`),e.say("SIM_ENQUEUE_NODE",{value:n.text(c)}),n.rings({n:l})))}e.frame(s.lines.length,e.say("SIM_TRAVERSAL_DONE",{order:e.emitted.join(" ")}))}},mirror:{args:0,usage:"",code:()=>Kn,run:(e,t)=>{const n=new He(e,t),s=Kn,i=o=>s.at(o,s.at("void mirrorR(")),a=o=>{if(!G(o))return;a(n.left(o)),a(n.right(o));const l=n.left(o);n.setLeft(o,n.right(o)),n.setRight(o,l),e.frame(i("node.right = tmp;"),e.say("SIM_SWAP_CHILDREN",{value:n.text(o)}),n.rings({node:o}))};e.frame(s.at("void mirrorR("),e.say("SIM_BEGIN")),a(n.root),e.frame(s.lines.length,e.say("SIM_END"))}},...Object.fromEntries(["leaves","inside-nodes","depth"].map(e=>[e,{args:0,usage:"",code:()=>Kn,run:(t,n)=>{const s=new He(t,n),i=Kn,a=e==="leaves"?"leavesR":e==="depth"?"depthR":"insideNodesR",o=i.at(`int ${a}(`),l=u=>i.at(u,o),r=u=>{if(!G(u))return 0;if(s.left(u)===null&&s.right(u)===null){const M=e==="leaves"?1:0;return t.frame(e==="leaves"?l("return 1;"):i.at("return 0;",l("if ((node.left == null)&&(node.right == null))")),t.say("SIM_LEAF_RETURNS",{value:s.text(u),n:M,call:a}),s.rings({node:u})),M}const g=r(s.left(u)),_=r(s.right(u)),E=e==="leaves"?g+_:e==="depth"?1+Math.max(g,_):g+_+1;return t.visited.push(u),t.frame(l(e==="leaves"?"return (leavesR(node.left) + leavesR(node.right));":e==="depth"?"return (1 + Math.max(":"return insideNodesR(node.left)"),t.say("SIM_NODE_RETURNS",{value:s.text(u),n:E,call:a}),s.rings({node:u})),E},c=r(s.root);t.emitted.push(String(c)),t.frame(o,t.say("SIM_RESULT",{call:a,n:c}))}}]))};function la(e,t){const n=[e.root];for(;n.length;){const s=n.pop();if(!G(s))continue;if(Tt(e.r.heap,e.info(s),t))return s;const i=[];for(let a=e.left(s);G(a)&&i.length<1e3;a=e.right(a))i.push(a);n.push(...i.reverse())}return null}const qo=(e,t)=>G(t)&&e.s.parent?e.r.heap.field(t.r,e.s.parent):null,di={"add-child":{args:2,usage:"parent, value",needs:"nary",code:()=>Gt,run:(e,t,[n,s])=>{const i=new He(e,t),a=Gt,o=la(i,n);if(o===null)throw new Re("SIM_TREE_NOT_FOUND",{value:e.text(n)});const l=i.make(s);e.frame(a.at("SLLNode<E> tmp = new SLLNode<E>(elem);"),e.say("SIM_NEW_NODE",{value:e.text(s)}),i.rings({curr:o,tmp:l})),e.heap.setField(l.r,t.right,i.left(o)),e.frame(a.at("tmp.sibling = curr.firstChild;"),e.say("SIM_SET",{what:"tmp.sibling",to:i.text(i.left(o))}),i.rings({curr:o,tmp:l})),i.setLeft(o,l),e.frame(a.at("curr.firstChild = tmp;"),e.say("SIM_SET",{what:"curr.firstChild",to:i.text(l)}),i.rings({curr:o,tmp:l})),t.parent&&(e.heap.setField(l.r,t.parent,o),e.frame(a.at("tmp.parent = curr;"),e.say("SIM_SET",{what:"tmp.parent",to:i.text(o)}),i.rings({curr:o,tmp:l})))}},remove:{args:1,usage:"value",needs:"nary",code:()=>Gt,run:(e,t,[n])=>{const s=new He(e,t),i=Gt,a=c=>i.at(c,i.at("public void remove(")),o=la(s,n);if(o===null)throw new Re("SIM_TREE_NOT_FOUND",{value:e.text(n)});const l=qo(s,o);if(e.frame(a("SLLNode<E> curr = (SLLNode<E>) node;"),e.say("SIM_REMOVE_SUBTREE",{value:s.text(o)}),s.rings({curr:o})),l===null){s.root=null,e.frame(a("root = null;"),e.say("SIM_SET",{what:"root",to:"null"}));return}if(s.same(s.left(l),o)){s.setLeft(l,s.right(o)),e.frame(a("curr.parent.firstChild = curr.sibling;"),e.say("SIM_SET",{what:`${s.text(l)}.firstChild`,to:s.text(s.right(o))}),s.rings({curr:o}));return}let r=s.left(l);for(e.frame(a("SLLNode<E> tmp = curr.parent.firstChild;"),e.say("SIM_WALK",{value:s.text(r)}),s.rings({curr:o,tmp:r}));G(r)&&!s.same(s.right(r),o);)r=s.right(r),e.frame(a("tmp = tmp.sibling;"),e.say("SIM_WALK",{value:s.text(r)}),s.rings({curr:o,tmp:r}));e.heap.setField(r.r,t.right,s.right(o)),e.frame(a("tmp.sibling = curr.sibling;"),e.say("SIM_SET",{what:`${s.text(r)}.sibling`,to:s.text(s.right(o))}),s.rings({curr:o,tmp:r}))}},print:{args:0,usage:"",needs:"nary",code:()=>Gt,run:(e,t)=>{const n=new He(e,t),s=Gt,i=o=>s.at(o,s.at("void printTreeRecursive(")),a=(o,l)=>{if(G(o)){e.visited.push(o),e.emitted.push(`${"  ".repeat(l)}${n.text(o)}`),e.frame(i("System.out.println(node.getElement().toString());"),e.say("SIM_PRINT_LEVEL",{value:n.text(o),level:l}),{...n.rings({node:o}),watch:[["level",l]]});for(let r=n.left(o);G(r);r=n.right(r))a(r,l+1)}};a(n.root,0),e.frame(s.at("int countMaxChildrenRecursive(")-2,e.say("SIM_END"))}},"count-max-children":{args:0,usage:"",needs:"nary",code:()=>Gt,run:(e,t)=>{const n=new He(e,t),s=Gt,i=l=>s.at(l,s.at("int countMaxChildrenRecursive(")),a=l=>{let r=0;for(let u=n.left(l);G(u);u=n.right(u))r++;e.frame(i("int t = childCount(node);"),e.say("SIM_CHILD_COUNT",{value:n.text(l),n:r}),n.rings({node:l}));let c=r;for(let u=n.left(l);G(u);u=n.right(u))c=Math.max(c,a(u));return e.visited.push(l),c};if(n.root===null)throw new Re("SIM_TREE_EMPTY");const o=a(n.root);e.emitted.push(String(o)),e.frame(i("return t;"),e.say("SIM_RESULT",{call:"countMaxChildren",n:o}))}}},ca={add:"insert",put:"insert",delete:"remove",search:"find",contains:"find",findmin:"find-min",min:"find-min",findmax:"find-max",max:"find-max","in-order":"inorder","pre-order":"preorder","post-order":"postorder",inordernonrecursive:"inorder-nonrecursive",levelorder:"level-order",bfs:"level-order",insidenodes:"inside-nodes",height:"depth",addchild:"add-child",printtree:"print",countmaxchildren:"count-max-children"},ua=["array","stack","queue","heap","hash","graph","tree","nary","dll","sll"],da={array:Object.keys(ti),stack:Object.keys(li),queue:Object.keys(ci),heap:[...Object.keys(ii).filter(e=>e!=="remove-top"),"remove-max","remove-min"],hash:Object.keys(si),graph:Object.keys(ni),tree:Object.keys(ui),nary:Object.keys(di),dll:Object.keys(oi),sll:Object.keys(ai)},ha={array:mo,stack:Ko,queue:Go,heap:Lo,hash:wo,graph:yo,tree:ca,nary:ca,dll:Yi,sll:Yi},Jo={array:ti,stack:li,queue:ci,heap:ii,hash:si,graph:ni,tree:ui,nary:di,dll:oi,sll:ai},Ka=e=>e.trim().toLowerCase().replace(/[\s_]+/g,"-"),Os=e=>Ka(e).replace(/-/g,"");function fa(e,t){const n=Jo[e];if(n[t])return t;const s=ha[e][t]??ha[e][Os(t)];return s&&n[s]?s:Object.keys(n).find(i=>Os(i)===Os(t))}function er(e,t){if(!G(t)||!e.has(t.r))return null;const n=e.get(t.r);return n.k==="arr"||n.k==="coll"&&/list|vector|array|deque|tuple/i.test(n.c)&&!/linked/i.test(n.c)?t.r:null}function tr(e,t,n){return t===null?n("SIM_SHAPE_NULL"):!G(t)||!e.has(t.r)?n("SIM_SHAPE_VALUE"):n("SIM_SHAPE_OTHER",{cls:e.get(t.r).c})}function nr(e,t){const n=new gs(e.snap.objs),s=new xs(n,t);s.sentinels={...e.snap.sentinels??{}};const i=e.name??t("SIM_TARGET"),a=e.snap.vals[0]&&"v"in e.snap.vals[0]?e.snap.vals[0].v:null,o=Ka(e.algo),l=(y,T,w)=>({algo:o,shape:y,frames:s.frames,code:T,...w?{error:w}:{}}),r=[],c=er(n,a);c!==null&&r.push({shape:"array",plan:y=>{const T=ti[y];return{lines:T.code.lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,c,e.args)}}}});const u=Fo(s,a);u&&!(G(a)&&/heap/i.test(n.get(a.r).c))&&r.push({shape:"stack",plan:y=>{const T=li[y];return{lines:T.code(u).lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,u,e.args)}}}});const h=Bo(s,a);h&&r.push({shape:"queue",plan:y=>{const T=ci[y];return T.deque&&!h.deque?t("SIM_NOT_DEQUE",{algo:o,name:i}):{lines:T.code(h).lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,h,e.args)}}}});const g=To(s,a,o);g&&r.push({shape:"heap",plan:y=>{const T=ii[y],w=/max/.test(o),L=/min/.test(o);return w&&g.min||L&&!g.min?t("SIM_HEAP_KIND",{algo:o,name:i,kind:t(g.min?"SIM_MIN_HEAP":"SIM_MAX_HEAP")}):{lines:xn(g).lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,g,e.args)}}}});const _=vo(s,a,s.sentinels);_&&r.push({shape:"hash",plan:y=>{const T=si[y];return{lines:jn(_).lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,_,e)}}}});const E=xo(s,a);E&&r.push({shape:"graph",plan:y=>{const T=ni[y];return{lines:T.code.lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,E,e.args)}}}});for(const y of["binary","nary"]){const T=y==="binary"?ui:di;na(new xs(new gs(e.snap.objs),t),a,y)&&r.push({shape:y==="binary"?"tree":"nary",plan:w=>{const L=na(s,a,y),P=T[w];return{lines:P.code(L).lines,needs:P.args,usage:P.usage,go:()=>{s.set(i,{r:L.holder}),P.run(s,L,e.args)}}}})}for(const y of[!0,!1]){const T=y?oi:ai;r.push({shape:y?"dll":"sll",plan:w=>{const L=Gi(s,a,i,y);if(!L)return"";const P=T[w];return{lines:P.code.lines,needs:P.args,usage:P.usage,go:()=>{s.set(i,{r:L.holder}),P.run(s,L,e.args)}}}})}const M=y=>y==="dll"||y==="sll"?Gi(new xs(new gs(e.snap.objs),t),a,i,y==="dll")!==null:!0;let x=null,v=null,m="";for(const y of r){const T=fa(y.shape,o);if(!T)continue;const w=y.plan(T);if(typeof w=="string"){m||=w;continue}x=w,v=y.shape;break}if(!x){if(m)return l(null,[],m);const y=ua.filter(w=>fa(w,o)),T=ua.filter(w=>r.some(L=>L.shape===w)&&M(w));if(!y.length){const w=T.length?T.flatMap(L=>da[L]):Object.values(da).flat();return l(null,[],t("SIM_UNKNOWN",{algo:e.algo,list:w.filter((L,P,Y)=>Y.indexOf(L)===P).join(", ")}))}return l(null,[],t("SIM_SHAPE",{algo:o,need:y.map(w=>t(`SIM_SHAPE_${w.toUpperCase()}`)).join(" / "),name:i,got:T.length?t(`SIM_SHAPE_${T[0].toUpperCase()}`):tr(n,a,t)}))}if(e.args.length<x.needs)return l(v,x.lines,t("SIM_ARGS",{algo:o,n:x.needs,usage:`simulate(${i}, "${o}", ${x.usage})`}));try{x.go()}catch(y){if(y instanceof ja)return{...l(v,x.lines,t("SIM_CAPPED",{n:Da})),capped:!0};if(y instanceof Re){const T=t(y.key,y.params);return s.frames.length&&(s.frames[s.frames.length-1]={...s.frames[s.frames.length-1],caption:T}),l(v,x.lines,T)}throw y}return l(v,x.lines)}const Gn=38,Wt=22,Wn=6,Rs=34,sr=new Set(["filter","distinct","limit","skip","takeWhile","dropWhile","findFirst","findAny","anyMatch","allMatch","noneMatch"]);function pa(e,t){if(e.end&&t.none)return"✓";const n=e.v.split(`
`),s=n.length>1?`${n[0]} …`:n[0];return s.length>30?`${s.slice(0,29)}…`:s}function Xs(e,t,n){if(t===0)return e.source;const s=e.ops[t-1];return s&&s.startsWith(`${n}(`)?s:`${n}(…)`}function ir(e,t,n,s){const i=[],a=Math.max(0,...t.filter(v=>!v.end).map(v=>v.s))+1,o=Math.max(a,e.terminal?e.ops.length:0),l=Array.from({length:o},(v,m)=>t.find(y=>!y.end&&y.s===m)?.op??(m===0?"source":e.ops[m-1]?.split("(")[0]??"")),r=[...l.map((v,m)=>Xs(e,m,v)),e.terminal?Xs(e,o,e.terminal):"result"],c=r.length,u=r.map((v,m)=>Math.ceil(Math.max(90,Math.min(220,s(v,"mono")+16),...t.filter(y=>(y.end?c-1:y.s)===m).map(y=>s(pa(y,e),"mono")+22)))),h=[];u.reduce((v,m,y)=>(h[y]=v,v+m+Rs),10);const g=new Array(c).fill(0),_=t.map(v=>{const m=v.end?c-1:v.s;return{c:m,row:g[m]++}}),E=Gn+Math.max(1,...g)*(Wt+Wn)+10;r.forEach((v,m)=>{const y=v.length>34?`${v.slice(0,33)}…`:v;i.push({type:"text",x:h[m]+u[m]/2,y:13,text:y,cls:m===c-1?"st-head st-head-result":"st-head",font:"mono",anchor:"middle",title:v}),i.push({type:"rect",x:h[m],y:26,w:u[m],h:0,cls:"st-rule"})});for(let v=1;v<=n&&v<t.length;v++){const m=t[v-1],y=t[v];if(m.end||!y.end&&y.s!==m.s+1||y.end&&m.s!==o-1||!y.end&&l[y.s]==="sorted")continue;const T=_[v-1],w=_[v],L=h[T.c]+u[T.c],P=Gn+T.row*(Wt+Wn)+Wt/2,Y=h[w.c],ce=Gn+w.row*(Wt+Wn)+Wt/2;i.push({type:"edge",d:`M${L},${P} C${L+Rs/2},${P} ${Y-Rs/2},${ce} ${Y},${ce}`,cls:"st-link",arrow:!1})}let M;return t.forEach((v,m)=>{if(m>n)return;const{c:y,row:T}=_[m],w=Gn+T*(Wt+Wn),L=t[m+1],P=!v.end&&m+1<=n&&L&&!(L.s===v.s+1&&!L.end)&&sr.has(l[v.s+1]??"")&&v.s!==o-1,Y=m===n;i.push({type:"rect",x:h[y]+6,y:w,w:u[y]-12,h:Wt,r:5,cls:`st-chip${v.end?" st-chip-result":""}${P?" st-chip-dropped":""}${Y?" st-chip-now":""}`,title:v.v}),i.push({type:"text",x:h[y]+u[y]/2,y:w+Wt/2,text:pa(v,e),cls:P?"st-text st-text-dropped":"st-text",font:"mono",anchor:"middle",title:v.v}),Y&&(M={x:h[y],y:w})}),{w:h[c-1]+u[c-1]+10,h:E,shapes:i,...M?{focus:M}:{}}}const An=18,Cs=30,Ps=26,zn=8;function ma(e,t){const n=new Map(e.threads.map(o=>[o.id,{state:"new"}])),s=new Map(e.objects.map(o=>[o.id,o.permits])),i=new Map,a=new Set(e.objects.filter(o=>o.type==="Pool").map(o=>o.id));for(const o of e.events.slice(0,t+1)){o.ev==="start"&&o.by!==void 0&&n.get(o.by)?.state==="new"&&n.set(o.by,{state:"running"});const l=n.get(o.th);o.ev==="end"?n.set(o.th,{state:"done"}):o.ev==="acq"?n.set(o.th,{state:"waiting",obj:o.obj,...o.n!==void 0&&o.n>=0&&a.has(o.obj??-1)?{task:o.n}:{}}):o.ev==="join"?n.set(o.th,{state:"waiting",thread:o.text??"?"}):l.state!=="done"&&n.set(o.th,{state:"running"}),o.obj!==void 0&&o.p!==void 0&&s.set(o.obj,o.p),o.obj!==void 0&&o.ev==="got"&&i.set(o.obj,o.th),o.obj!==void 0&&o.ev==="rel"&&i.get(o.obj)===o.th&&i.delete(o.obj)}return{threads:n,permits:s,holder:i}}function Ds(e,t){const n=e.threads.find(a=>a.id===t.th)?.name??"?",s=e.objects.find(a=>a.id===t.obj)?.name??"",i=t.p!==void 0?` (${t.p})`:"";return`${n}: ${t.ev}${s?` ${s}`:""}${i}${t.text?` ${t.text}`:""}`}const ar=e=>e>=1e9?`${(e/1e9).toFixed(2)} s`:`${+(e/1e6).toPrecision(3)} ms`;function or(e,t,n,s=!1){const i=[],a=Math.ceil(Math.max(60,...e.threads.map(m=>n(m.name,"label")),...e.objects.map(m=>n(m.name,"mono")+12)))+16,o=a+14,l=e.events[0]?.t??0,r=Math.max(1,(e.events.at(-1)?.t??0)-l),c=Math.max(600,Math.min(e.events.length*An,2e3)),u=s?m=>o+((e.events[Math.max(0,Math.min(m,e.events.length-1))]?.t??l)-l)/r*c:m=>o+m*An,h=s?18:0,g=new Map(e.threads.map((m,y)=>[m.id,zn+h+y*Cs+Cs/2])),_=zn+h+e.threads.length*Cs+14,E=new Map(e.objects.map((m,y)=>[m.id,_+y*Ps+Ps/2])),M=(s?o+c:u(Math.max(0,e.events.length-1)))+30+An,x=_+e.objects.length*Ps+6,v=e.events.slice(0,t+1);if(s)for(let m=0;m<=5;m++){const y=o+c*m/5;i.push({type:"rect",x:y,y:zn+h-4,w:0,h:4,cls:"th-split"}),i.push({type:"text",x:y,y:zn+4,text:ar(r*m/5),cls:"th-axis",font:"small",anchor:"middle"})}for(const m of e.threads){const y=g.get(m.id);i.push({type:"rect",x:a,y,w:M-a,h:0,cls:"th-guide"}),i.push({type:"text",x:a-8,y,text:m.name,cls:"th-label",font:"label",anchor:"end"})}e.objects.length&&i.push({type:"rect",x:0,y:_-7,w:M,h:0,cls:"th-split"});for(const m of e.objects){const y=E.get(m.id);i.push({type:"text",x:a-8,y,text:m.name,cls:"th-sync-label",font:"mono",anchor:"end",title:`${m.type} ${m.name}`}),i.push({type:"text",x:a+4,y,text:m.type==="Lock"?"":String(m.permits),cls:"th-permits",font:"small",anchor:"middle"}),i.push({type:"text",x:a-8,y:y+9,text:m.type==="Semaphore"?"":m.type.toLowerCase(),cls:"th-sync-kind",font:"small",anchor:"end"})}for(const m of e.threads){const y=g.get(m.id),T=v.map((Y,ce)=>({e:Y,i:ce})).filter(({e:Y})=>Y.th===m.id),w=v.findIndex(Y=>Y.ev==="start"&&Y.by===m.id);if(!T.length&&w<0)continue;const L=Math.min(T[0]?.i??1/0,w<0?1/0:w),P=T.find(({e:Y})=>Y.ev==="end")?.i;i.push({type:"rect",x:u(L),y,w:u(P??t)-u(L),h:0,cls:"th-run"});for(const{e:Y,i:ce}of T){if(Y.ev==="run"){const ge=T.find(ke=>ke.i>ce&&ke.e.ev==="done"&&ke.e.n===Y.n),Ie=ge?.i??t,Ee=e.objects.find(ke=>ke.id===Y.obj)?.name??"";i.push({type:"rect",x:u(ce),y:y-7,w:Math.max(6,u(Ie)-u(ce)+(ge?0:An/2)),h:14,r:3,cls:"th-task",title:`task ${Y.n} of ${Ee}`}),u(Ie)-u(ce)>44&&i.push({type:"text",x:u(ce)+5,y,text:`task ${Y.n}`,cls:"th-hold-text",font:"small"})}if(Y.ev!=="acq"&&Y.ev!=="join")continue;const oe=T.find(ge=>ge.i>ce),_e=oe?.i??P??t,he=Y.ev==="join"?Y.text??"":e.objects.find(ge=>ge.id===Y.obj)?.name??"";i.push({type:"rect",x:u(ce),y:y-5,w:Math.max(4,u(_e)-u(ce)+(oe?0:An)),h:10,r:3,cls:oe?"th-wait":"th-wait th-wait-open",title:`${m.name} waits for ${he}`})}}for(const m of e.objects.filter(y=>y.type==="Lock")){const y=E.get(m.id);v.forEach((T,w)=>{if(T.obj!==m.id||T.ev!=="got")return;const L=v.findIndex((ce,oe)=>oe>w&&ce.obj===m.id&&ce.ev==="rel"&&ce.th===T.th),P=L>=0?L:t,Y=e.threads.find(ce=>ce.id===T.th)?.name??"";i.push({type:"rect",x:u(w),y:y-7,w:Math.max(6,u(P)-u(w)),h:14,r:3,cls:"th-hold",title:`${Y} holds ${m.name}`}),u(P)-u(w)>40&&i.push({type:"text",x:u(w)+4,y,text:Y,cls:"th-hold-text",font:"small"})})}return v.forEach((m,y)=>{const T=e.objects.find(L=>L.id===m.obj);if(!T||T.type==="Lock"||m.p===void 0||m.ev==="acq")return;const w=v.slice(0,y).reverse().find(L=>L.obj===T.id&&L.p!==void 0&&L.ev!=="acq");s&&w&&(w.p===m.p||u(y)-u(v.indexOf(w))<10)||i.push({type:"text",x:u(y),y:E.get(T.id),text:String(m.p),cls:`th-permits${m.p===0&&T.type==="Semaphore"?" th-permits-zero":""}`,font:"small",anchor:"middle",title:Ds(e,m)})}),t>=0&&i.push({type:"rect",x:u(t),y:0,w:0,h:x,cls:"th-cursor"}),v.forEach((m,y)=>{const T=g.get(m.th),w=y===t?" th-now":"";if(m.ev==="mark")i.push({type:"rect",x:u(y)-4,y:T-4,w:8,h:8,cls:`th-mark${w}`,title:Ds(e,m)});else{if(s&&!w&&m.ev!=="start"&&m.ev!=="end")return;i.push({type:"circle",x:u(y),y:T,r:y===t?5.5:4,cls:`th-dot th-${m.ev}${w}`,title:Ds(e,m)})}m.ev==="start"&&m.by!==void 0&&g.has(m.by)&&i.push({type:"edge",d:`M${u(y)},${g.get(m.by)} L${u(y)},${T}`,cls:"th-spawn",arrow:!1})}),{w:M,h:x,shapes:i,focus:{x:u(Math.max(0,t)),y:zn},sticky:a-2}}const ns=[{key:"1",ln:()=>0,f:()=>1},{key:"log n",ln:e=>Math.log(Math.log2(e)),f:e=>Math.log2(e)},{key:"n",ln:e=>Math.log(e),f:e=>e},{key:"n log n",ln:e=>Math.log(e)+Math.log(Math.log2(e)),f:e=>e*Math.log2(e)},{key:"n²",ln:e=>2*Math.log(e),f:e=>e*e},{key:"n³",ln:e=>3*Math.log(e),f:e=>e*e*e},{key:"2ⁿ",ln:e=>e*Math.LN2,f:e=>2**e}];function ga(e){const t=e.filter(g=>g.n>=2&&g.y>0&&Number.isFinite(g.y)).slice(-6);if(t.length<3)return null;const n=t.reduce((g,_)=>g+_.n,0)/t.length,s=t.reduce((g,_)=>g+Math.log(_.y),0)/t.length,i=t.reduce((g,_)=>g+(_.n-n)**2,0),a=i>0?t.reduce((g,_)=>g+(_.n-n)*(Math.log(_.y)-s),0)/i:0,o=Math.exp(a),l=ns.map(g=>{const _=g.key==="2ⁿ",E=_?y=>y*a:g.ln,M=t.map(y=>Math.log(y.y)-E(y.n)),x=M.reduce((y,T)=>y+T,0)/M.length,v=Math.sqrt(M.reduce((y,T)=>y+(T-x)**2,0)/M.length),m=_?o>1.1&&t.length>=4?v*1.25+.01:1/0:v;return{growth:g,error:m,scale:Math.exp(x)}}).filter(g=>Number.isFinite(g.error));if(!l.length)return null;const r=[...l].sort((g,_)=>g.error-_.error),[c,u]=r,h=u&&u.error<.35&&u.error<=c.error*1.5+.03?u.growth:null;return{best:c.growth,base:o,close:h,error:c.error,scale:Object.fromEntries(l.map(g=>[g.growth.key,g.scale]))}}const rr="http://www.w3.org/2000/svg",xa=640,js=300,ze={l:64,r:92,t:14,b:42};function ot(e,t,n){const s=document.createElementNS(rr,e);for(const[i,a]of Object.entries(t))s.setAttribute(i,String(a));return n!==void 0&&(s.textContent=n),s}function Qs(e){if(e<1e4)return String(Math.round(e*100)/100);for(const[t,n]of[[1e9,"G"],[1e6,"M"],[1e3,"k"]])if(e>=t)return`${(e/t).toPrecision(3).replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,"")}${n}`;return String(e)}function ya(e){return e<1e3?`${Math.round(e)} ns`:e<1e6?`${(e/1e3).toPrecision(3)} µs`:e<1e9?`${(e/1e6).toPrecision(3)} ms`:`${(e/1e9).toPrecision(3)} s`}function ss(e,t){return e.key==="2ⁿ"?`${t.base.toFixed(2)}ⁿ`:e.key}function va(e,t=5){if(e<=0)return[0];const n=e/t,s=10**Math.floor(Math.log10(n)),i=[1,2,2.5,5,10].map(o=>o*s).find(o=>o>=n)??n,a=[];for(let o=0;o<=e+i*1e-9;o+=i)a.push(o);return a}function lr(e,t){const n=e.points.filter(m=>m.y>0||!t),s=ot("svg",{class:"viz-chart",viewBox:`0 0 ${xa} ${js}`,role:"img","data-timing-chart":t?"log":"linear"});if(!n.length)return s;const i=Math.max(...n.map(m=>m.n)),a=Math.max(1,Math.min(...n.map(m=>m.n))),o=n.map(m=>m.y).filter(m=>m>0),l=Math.max(...n.map(m=>m.y),1e-9)*1.08,r=o.length?Math.min(...o)/1.5:1,c=xa-ze.l-ze.r,u=js-ze.t-ze.b,h=t?m=>ze.l+(i>a?(Math.log2(m)-Math.log2(a))/(Math.log2(i)-Math.log2(a)):.5)*c:m=>ze.l+m/i*c,g=t?l*1.5:l,_=t?m=>ze.t+u-(Math.log10(Math.max(m,r))-Math.log10(r))/(Math.log10(g)-Math.log10(r)||1)*u:m=>ze.t+u-m/g*u,E=ot("g",{class:"viz-chart-grid"}),M=t?Array.from({length:Math.floor(Math.log10(g))-Math.ceil(Math.log10(r))+1},(m,y)=>10**(Math.ceil(Math.log10(r))+y)):va(g);for(const m of M)E.append(ot("line",{x1:ze.l,x2:ze.l+c,y1:_(m),y2:_(m)})),E.append(ot("text",{x:ze.l-6,y:_(m),"text-anchor":"end",class:"viz-chart-label"},e.format(m)));const x=t?n.map(m=>m.n).filter((m,y,T)=>y%Math.ceil(T.length/8)===0||y===T.length-1):va(i);for(const m of x)E.append(ot("text",{x:h(m),y:ze.t+u+16,"text-anchor":"middle",class:"viz-chart-label"},Qs(m)));E.append(ot("line",{x1:ze.l,x2:ze.l+c,y1:ze.t+u,y2:ze.t+u,class:"viz-chart-axis"})),E.append(ot("text",{x:ze.l+c/2,y:js-6,"text-anchor":"middle",class:"viz-chart-title"},"n")),E.append(ot("text",{x:12,y:ze.t+u/2,"text-anchor":"middle",class:"viz-chart-title",transform:`rotate(-90 12 ${ze.t+u/2})`},e.axis)),s.append(E);const v=e.fit;if(v){const m=ns.indexOf(v.best),y=[ns[m-1],v.best,ns[m+1]].filter(w=>!!w),T=[];for(const w of y){const L=v.scale[w.key],P=w.key==="2ⁿ"?ge=>v.base**ge:w.f;if(!L||!Number.isFinite(L))continue;const Y=Math.max(2,a),ce=[];let oe=null;for(let ge=0;ge<=80;ge++){const Ie=t?2**(Math.log2(Y)+(Math.log2(i)-Math.log2(Y))*ge/80):Y+(i-Y)*ge/80,Ee=L*P(Ie);if(!Number.isFinite(Ee)||Ee>g||t&&Ee<r){if(ce.length)break;continue}oe={x:h(Ie),y:_(Ee)},ce.push(`${ce.length?"L":"M"}${oe.x.toFixed(1)},${oe.y.toFixed(1)}`)}if(ce.length<2||!oe)continue;const _e=w===v.best;s.append(ot("path",{d:ce.join(" "),class:`viz-chart-ref${_e?" viz-chart-ref-best":""}`,"data-ref":w.key}));const he=`O(${ss(w,v)})`;oe.x<ze.l+c-70?s.append(ot("text",{x:oe.x+5,y:Math.max(ze.t+6,oe.y),class:`viz-chart-ref-label${_e?" viz-chart-ref-label-best":""}`},he)):T.push({y:oe.y,text:he,best:_e})}T.sort((w,L)=>w.y-L.y);for(let w=1;w<T.length;w++)T[w].y=Math.max(T[w].y,T[w-1].y+13);for(const w of T)s.append(ot("text",{x:ze.l+c+6,y:w.y,class:`viz-chart-ref-label${w.best?" viz-chart-ref-label-best":""}`},w.text))}s.append(ot("path",{d:n.map((m,y)=>`${y?"L":"M"}${h(m.n).toFixed(1)},${_(m.y).toFixed(1)}`).join(" "),class:"viz-chart-line"}));for(const m of n){const y=ot("circle",{cx:h(m.n),cy:_(m.y),r:4,class:"viz-chart-dot"});y.append(ot("title",{},`n = ${m.n}: ${e.format(m.y)}`)),s.append(y)}return s}function cr(e){const t=e.points.at(-1)?.n??0;switch(e.stop){case"slow":return k("TIME_STOP_SLOW",{n:t});case"budget":return k("TIME_STOP_BUDGET",{n:t});case"max":return k("TIME_STOP_MAX",{n:t});case"memory":return k("TIME_STOP_MEMORY",{n:t});case"stack":return k("TIME_STOP_STACK",{n:t});case"error":return k("TIME_STOP_ERROR",{n:t,error:e.error??"?"});case"signature":return k("TIME_STOP_SIGNATURE",{fn:e.fn});default:return k("TIME_STOP_KILLED")}}function ur(e){return b("div",{class:"space-y-6","data-viz-pane":"timing"},...e.map(dr),b("p",{class:"text-xs text-muted-foreground"},k("TIME_NOTE")))}function dr(e){const t=e.points.some(m=>m.ticks>0),n={points:e.points.map(m=>({n:m.n,y:m.ns})),fit:null,format:ya,axis:k("TIME_AXIS_TIME")};n.fit=ga(n.points);const s={points:e.points.map(m=>({n:m.n,y:m.ticks})),fit:null,format:Qs,axis:k("TIME_AXIS_TICKS")};s.fit=t?ga(s.points):null;let i=t?"ticks":"time",a=!1;const o=b("p",{class:"text-sm font-semibold text-foreground","data-timing-verdict":""}),l=b("div",{class:"rounded-md border border-border bg-background p-2 overflow-x-auto"}),r=b("div",{class:"flex flex-wrap items-center gap-2"}),c=()=>{const m=i==="ticks"?s:n,y=m.fit;o.textContent=y?y.close?k("TIME_BETWEEN",{a:ss(y.best,y),b:ss(y.close,y)}):k("TIME_GROWS",{k:ss(y.best,y)}):k("TIME_NO_FIT"),o.dataset.timingVerdict=y?y.best.key:"",l.replaceChildren(lr(m,a)),r.querySelectorAll("button").forEach(T=>{const w=T.dataset.mode===i||T.dataset.scale===(a?"log":"linear");T.setAttribute("aria-pressed",String(w)),T.classList.toggle("viz-toggle-on",w)})},u=(m,y,T)=>b("button",{type:"button",class:`${we.small} viz-toggle`,...y,onclick:()=>{T(),c()}},m);t&&r.append(u(k("TIME_MODE_TICKS"),{"data-action":"timing-mode","data-mode":"ticks"},()=>i="ticks"),u(k("TIME_MODE_TIME"),{"data-action":"timing-mode","data-mode":"time"},()=>i="time"),b("span",{class:"mx-1 h-5 w-px bg-border"})),r.append(u(k("TIME_SCALE_LINEAR"),{"data-action":"timing-scale","data-scale":"linear"},()=>a=!1),u(k("TIME_SCALE_LOG"),{"data-action":"timing-scale","data-scale":"log"},()=>a=!0));const h=(m,y)=>y>0&&m[y-1]>0?`×${(m[y]/m[y-1]).toFixed(2)}`:"",g=e.points.map(m=>m.ns),_=e.points.map(m=>m.ticks),E=m=>b("td",{class:"px-2 py-1 text-right tabular-nums font-mono"},m),M=m=>b("th",{class:"px-2 py-1 text-right font-medium text-muted-foreground"},m),x=e.points.length?b("div",{class:"max-h-56 overflow-auto rounded-md border border-border w-fit max-w-full"},b("table",{class:"text-xs","data-timing-table":""},b("thead",{class:"bg-muted sticky top-0"},b("tr",null,M("n"),M(k("TIME_AXIS_TIME")),M("×"),...t?[M(k("TIME_COL_TICKS")),M("×")]:[])),b("tbody",null,e.points.map((m,y)=>b("tr",{class:"border-t border-border"},E(String(m.n)),E(ya(m.ns)),E(h(g,y)),...t?[E(Qs(m.ticks)),E(h(_,y))]:[]))))):null,v=b("section",{class:"space-y-2","data-timing":e.fn},b("div",{class:"flex flex-wrap items-baseline gap-x-3 gap-y-1"},b("span",{class:"font-mono text-sm font-semibold text-foreground"},`${e.fn}(n)`),o),e.points.length?r:null,e.points.length?l:null,t?b("p",{class:"text-xs text-muted-foreground","data-timing-source":""},k("TIME_TICKS_NOTE")):null,b("p",{class:`text-xs ${e.stop==="error"||e.stop==="signature"||e.stop==="memory"||e.stop==="stack"?"cr-text-error font-medium":"text-muted-foreground"}`,"data-timing-stop":e.stop??"killed"},cr(e)),x);return e.points.length?c():o.textContent="",v}const hr=e=>{let t=5381;for(let n=0;n<e.length;n++)t=Math.imul(t,33)^e.charCodeAt(n)|0;return(t>>>0).toString(36)},Vs=e=>`${e.fn}\0${e.args.map(t=>t[2]??t[1]).join("\0")}`,Dn=40,Ea=66,Hs=12,Sa=28,fr=10,pr=44,mr=(e,t)=>e.length>t?`${e.slice(0,t-1)}…`:e;function hi(e,t=pr){return mr(`${e.fn}(${e.args.map(([,n])=>n).join(", ")})`,t)}function os(e){return e.end===void 0?"":e.err!==void 0?`✗ ${e.err}`:e.none?"→ ✓":`→ ${e.ret??""}`}function gr(e,t,n=new Set){const s=new Map,i=[],a=new Map,o=new Map;for(const x of e)o.set(Vs(x),(o.get(Vs(x))??0)+1);const l=new Map,r=new Map;let c=0;for(const x of e){const v=Vs(x),m=a.get(v);m!==void 0?c++:a.set(v,x.id);const y=l.get(x.parent)??(n.has(x.parent)&&s.has(x.parent)?x.parent:void 0);if(y!==void 0){l.set(x.id,y),r.set(y,(r.get(y)??0)+1);continue}const T=s.get(x.parent),w=hi(x),L=Math.ceil(Math.max(t(w,"mono"),t(os(x),"small")+30,24))+fr*2,P={call:x,x:0,y:0,w:L,depth:T?T.depth+1:0,children:[],same:o.get(v)??1,key:v};m!==void 0&&(P.repeatOf=m),s.set(x.id,P),(T?T.children:i).push(P)}for(const[x,v]of r)s.get(x).folded=v;const u=new Map,h=[...s.values()];for(let x=h.length-1;x>=0;x--){const v=h[x],m=v.children.reduce((y,T)=>y+u.get(T),0)+Hs*Math.max(0,v.children.length-1);u.set(v,Math.max(v.w,m))}let g=0;const _=[];let E=0;for(const x of i)_.push([x,E]),E+=u.get(x)+Sa;for(;_.length;){const[x,v]=_.pop(),m=u.get(x);x.x=v+m/2,x.y=x.depth*Ea,g=Math.max(g,x.depth);const y=x.children.reduce((w,L)=>w+u.get(L),0)+Hs*Math.max(0,x.children.length-1);let T=v+(m-y)/2;for(const w of x.children)_.push([w,T]),T+=u.get(w)+Hs}const M=[];for(const x of e)M[x.at]={call:x,end:!1},x.end!==void 0&&(M[x.end]={call:x,end:!0});return{nodes:h,byId:s,w:Math.max(40,E-Sa)+4,h:g*Ea+Dn+6,depth:h.length?g+1:0,repeated:c,events:M.filter(x=>x!==void 0),shownAs:l}}function xr(e,t,n=null){const s=e.events[t],i=s?s.end?s.call.end:s.call.at:-1,a=s?e.shownAs.get(s.call.id)??s.call.id:-1,o=[],l=[];let r;for(const c of e.nodes){const u=c.call;if(u.at>i)continue;const h=u.end===void 0||u.end>i,g=a===u.id,_=e.byId.get(u.parent);if(_){const T=_.y+Dn,w=c.y,L=(T+w)/2;l.push({type:"edge",d:`M${_.x},${T} C${_.x},${L} ${c.x},${L} ${c.x},${w}`,cls:`viz-edge viz-call-edge${h?" viz-call-edge-live":""}`,arrow:!1})}const E=!h,M=["viz-call",h?"viz-call-live":"",g?"viz-call-now":"",c.repeatOf!==void 0?"viz-call-repeat":"",n===u.id?"viz-call-selected":""].filter(Boolean).join(" "),x=u.args.map(([T,w])=>`${T} = ${w}`).join(", "),v=`#${u.id} ${u.fn}(${x})${E?` ${os(u)}`:""}${c.repeatOf!==void 0?` · same as #${c.repeatOf}`:""}${c.same>1?` · ×${c.same}`:""}`,m=c.same>1?`call:${hr(c.key)}`:void 0;if(o.push({type:"rect",x:c.x-c.w/2,y:c.y,w:c.w,h:Dn,cls:`${M}${c.folded?" viz-call-folded":""}`,r:6,title:v,call:u.id,...m?{link:m}:{}}),o.push({type:"text",x:c.x,y:c.y+13,text:hi(u),cls:"viz-call-text",font:"mono",anchor:"middle",title:v,call:u.id}),E){const T=os(u);o.push({type:"text",x:c.x,y:c.y+29,text:T,cls:u.err!==void 0?"viz-call-err":"viz-call-ret",font:"small",anchor:"middle",title:v,call:u.id})}[c.same>1&&c.repeatOf===void 0?`×${c.same}`:"",c.folded?`+${c.folded}`:""].filter(Boolean).forEach((T,w)=>{const L=c.x+c.w/2-4-w*26,P=T.startsWith("+")?{toggle:`unfold:${u.id}`}:{};o.push({type:"rect",x:L-22,y:c.y+Dn-9,w:22,h:13,r:6,cls:T.startsWith("+")?"viz-call-badge viz-call-badge-fold":"viz-call-badge",call:u.id,...P}),o.push({type:"text",x:L-11,y:c.y+Dn-2.5,text:T,cls:"viz-call-badge-text",font:"small",anchor:"middle",call:u.id,...P})}),g&&(r={x:c.x,y:c.y})}return{w:e.w,h:e.h,shapes:[...l,...o],...r?{focus:r}:{}}}const Ue=e=>typeof e=="object"&&e!==null&&typeof e.r=="number",on=e=>typeof e=="object"&&e!==null&&typeof e.t=="string",yr=["info","element","elem","data","value","val","item","key","content"],Us=5e3,vr=20;function Ga(e){const t=[];for(const n of e.vals){if(!("check"in n))continue;const s=/\(([^]*)\)\s*$/.exec(n.name??"")?.[1]?.trim()??"";t.push(Er(e,n.check,s))}return t}function Er(e,t,n){const s={kind:t.kind,what:n,problems:[],nodes:new Map,cells:new Map},i=new Sr(e,s);return t.kind==="bst"||t.kind==="avl"?i.tree(t.v,t.kind==="avl"):t.kind==="heap"||t.kind==="minheap"?i.heap(t.v,t.kind==="minheap"):i.list(t.v),s}class Sr{constructor(t,n){this.snap=t,this.r=n}snap;r;obj(t){return this.snap.objs[String(t)]}fields(t){return t&&Array.isArray(t.f)?t.f:[]}field(t,n){return this.fields(t).find(s=>n.test(s[0]))}problem(t,n){this.r.problems.length<vr&&this.r.problems.push({key:t,params:n})}mark(t,n){const s=this.r.nodes.get(t);(s===void 0||!s.includes(n))&&this.r.nodes.set(t,s?`${s} ${n}`:n)}text(t){if(t==null)return"null";if(on(t))return t.v;const n=this.obj(t.r);if(!n)return"?";const s=this.field(n,/^key$/i);return s&&on(s[1])?s[1].v:n.s??n.c}label(t){const n=this.fields(t);for(const s of yr){const i=n.find(a=>a[0].toLowerCase()===s);if(i)return i[1]}return n.find(s=>on(s[1]))?.[1]??null}compare(t,n){const s=this.text(t),i=this.text(n),a=Number(s),o=Number(i);return s.trim()!==""&&i.trim()!==""&&Number.isFinite(a)&&Number.isFinite(o)?a-o:s<i?-1:s>i?1:0}sides(t){const n=this.fields(t),s=n.find(o=>/^left$/i.test(o[0])),i=n.find(o=>/^right$/i.test(o[0]));if(s&&i)return[s[0],i[0]];const a=n.filter(o=>!/^(parent|up|father)$/i.test(o[0])&&(o[2]===t.c||Ue(o[1])&&this.obj(o[1].r)?.c===t.c));return a.length===2?[a[0][0],a[1][0]]:null}rootOf(t){if(!Ue(t))return t===null?null:void 0;const n=this.obj(t.r);if(!n||n.k!=="obj")return;if(this.sides(n))return t;const s=this.field(n,/^(root|top|head|tree)$/i);if(s&&(s[1]===null||Ue(s[1])&&this.obj(s[1].r)&&this.sides(this.obj(s[1].r))))return s[1]}tree(t,n){const s=this.rootOf(t);if(s===void 0){this.r.missing=!0;return}if(s===null)return;const i=new Set;let a=null;const o=r=>this.field(r,/^(height|h|ht)$/i),l=(r,c,u,h)=>{if(!Ue(r))return-1;const g=this.obj(r.r);if(!g||h>Us)return-1;if(i.has(r.r))return this.mark(r.r,"↺"),this.problem("CHECK_TREE_TWICE",{value:this.text(this.label(g))}),-1;i.add(r.r);const _=this.label(g);c&&this.compare(_,c.v)<=0&&(this.mark(r.r,">"),this.problem("CHECK_BST_RIGHT",{value:this.text(_),bound:c.text})),u&&this.compare(_,u.v)>=0&&(this.mark(r.r,"<"),this.problem("CHECK_BST_LEFT",{value:this.text(_),bound:u.text}));const E=this.sides(g),M=E?this.fields(g).find(w=>w[0]===E[0])[1]:null,x=E?this.fields(g).find(w=>w[0]===E[1])[1]:null,v={v:_,text:this.text(_)},m=l(M,c,v,h+1),y=l(x,v,u,h+1),T=Math.max(m,y)+1;if(n){const w=m-y;Math.abs(w)>1&&(this.mark(r.r,`bf=${w}`),this.problem("CHECK_AVL_BALANCE",{value:v.text,bf:w,left:m+1,right:y+1}));const L=o(g);if(L&&on(L[1])&&Number.isFinite(Number(L[1].v))){const P=Number(L[1].v);a===null&&T===0&&(a=P===1?1:0);const Y=T+(a??0);a!==null&&P!==Y&&(this.mark(r.r,`${L[0]}=${P}≠${Y}`),this.problem("CHECK_AVL_HEIGHT",{value:v.text,field:L[0],stored:P,real:Y}))}}return T};n&&(a=this.findLeafHeight(s)),l(s,null,null,0)}findLeafHeight(t){const n=[t],s=new Set;for(;n.length&&s.size<Us;){const i=n.pop();if(!Ue(i)||s.has(i.r))continue;s.add(i.r);const a=this.obj(i.r);if(!a)continue;const o=this.sides(a),l=o?o.map(r=>this.fields(a).find(c=>c[0]===r)[1]):[];if(l.every(r=>!Ue(r))){const r=this.field(a,/^(height|h|ht)$/i);if(r&&on(r[1]))return Number(r[1].v)===1?1:0}n.push(...l)}return null}heap(t,n){if(!Ue(t)){this.r.missing=t!==null;return}let s=t.r,i=this.obj(s),a=null;if(i?.k==="obj"){const h=this.fields(i).filter(_=>Ue(_[1])&&["arr","coll"].includes(this.obj(_[1].r)?.k??""));if(h.length!==1){this.r.missing=!0;return}const g=this.field(i,/^(size|length|count|n|used|numelements|len)$/i);g&&on(g[1])&&Number.isFinite(Number(g[1].v))&&(a=Number(g[1].v)),s=h[0][1].r,i=this.obj(s)}if(!i||i.k!=="arr"&&i.k!=="coll"){this.r.missing=!0;return}this.r.heapArray=s;const o=Array.isArray(i.e)?i.e:[],l=Math.min(o.length,a??o.length),r=l>1&&o[0]===null&&o.slice(1,l).every(h=>h!==null),c=r?2:1,u=new Map;for(let h=c;h<l;h++){const g=Math.floor(r?h/2:(h-1)/2);if(o[h]===null||o[g]===null)continue;const _=this.compare(o[h],o[g]);(n?_<0:_>0)&&(u.set(h,n?"<":">"),this.problem(n?"CHECK_MINHEAP":"CHECK_HEAP",{i:h,value:this.text(o[h]),p:g,parent:this.text(o[g])}))}u.size&&this.r.cells.set(s,u)}list(t){if(t===null)return;if(!Ue(t)){this.r.missing=!0;return}let n=this.obj(t.r),s,i=t;if(n&&n.k==="obj"&&!this.nextField(n)){const h=this.field(n,/^(first|head|front|top|start)$/i);if(!h){this.r.missing=!0;return}s=n,i=h[1],n=Ue(i)?this.obj(i.r):void 0}if(i===null){this.checkCount(s,0,null);return}if(!n||n.k!=="obj"||!Ue(i)){this.r.missing=!0;return}const a=this.nextField(n);if(!a){this.r.missing=!0;return}const o=this.fields(n).find(h=>/^(pred|prev|previous|back)$/i.test(h[0]))?.[0]??null,l=new Map;let r=i,c=null,u=null;for(;Ue(r)&&l.size<Us;){const h=this.obj(r.r);if(!h)break;if(l.has(r.r)){this.mark(r.r,"↺"),u!==null&&this.mark(u,"↺"),this.problem("CHECK_LIST_CYCLE",{value:this.text(this.label(h)),n:l.size});return}if(l.set(r.r,l.size),o){const g=this.fields(h).find(E=>E[0]===o)?.[1];(c===null?g===null:Ue(g)&&g.r===c)||(this.mark(r.r,`${o}✗`),this.problem(c===null?"CHECK_LIST_FIRST_PREV":"CHECK_LIST_PREV",{value:this.text(this.label(h)),prev:o,before:c===null?"":this.text(this.label(this.obj(c)))}))}c=r.r,u=r.r,r=this.fields(h).find(g=>g[0]===a)?.[1]??null}this.checkCount(s,l.size,u)}nextField(t){const n=this.fields(t).filter(a=>a[2]===t.c||Ue(a[1])&&this.obj(a[1].r)?.c===t.c),s=n.find(a=>/^(succ|next|link|nxt|successor)$/i.test(a[0]));if(s)return s[0];const i=n.filter(a=>!/^(pred|prev|previous|back|parent)$/i.test(a[0]));return i.length===1?i[0][0]:null}checkCount(t,n,s){if(!t)return;const i=this.field(t,/^(size|length|count|n|len)$/i);i&&on(i[1])&&Number(i[1].v)!==n&&this.problem("CHECK_LIST_SIZE",{field:i[0],stored:i[1].v,real:n});const a=this.field(t,/^(last|tail|rear|end)$/i);a&&((s===null?a[1]===null:Ue(a[1])&&a[1].r===s)||(Ue(a[1])&&this.mark(a[1].r,`${a[0]}✗`),this.problem("CHECK_LIST_LAST",{field:a[0],value:this.text(Ue(a[1])?this.label(this.obj(a[1].r)):null),last:s===null?"null":this.text(this.label(this.obj(s)))})))}}const B=22,Zt=20,Pe=8,ba=46,Fs=16,dt=26,be=14,pn=15,mn=15,Fe=4,br=24,_a=40,me=16,On=56,Rn=12,Zn=8,Yn=30,rn=600,_r=40,kr=24,wr=64,Mr=400,ue=e=>typeof e=="object"&&e!==null&&typeof e.r=="number",Ve=e=>typeof e=="object"&&e!==null&&typeof e.t=="string",vn=(e,t=br)=>e.length>t?`${e.slice(0,t-1)}…`:e;function ht(e,t=!1){if(e==null)return"null";if(!Ve(e))return"•";const n=e.t==="String"||e.t==="str"||e.t==="string"?`"${e.v}"`:e.t==="char"||e.t==="Character"?`'${e.v}'`:String(e.v);return t?n:vn(n)}const Bs=e=>Ve(e)?`${e.t}: ${ht(e,!0)}`:void 0,ka=(e,t)=>JSON.stringify(e)===JSON.stringify(t),Ir={height:"h",balance:"bf",balancefactor:"bf",count:"n"},Tr=["info","element","elem","data","value","val","item","key","content"],Wa=new Set(["parent","up","father"]),Lr=new Set(["pred","prev","previous","back"]),Nr=["succ","next","link","nxt","successor"];function $r(e){const t=new Map(e.map(l=>[l.toLowerCase(),l])),n=e.find(l=>/^(first_?child|child|firstson|leftmostchild)$/i.test(l)),s=e.find(l=>/^(sibling|next_?sibling|right_?sibling|brother)$/i.test(l));if(n&&s)return{kind:"nary",child:n,sibling:s};const i=e.filter(l=>!Wa.has(l.toLowerCase()));if(t.has("left")&&t.has("right"))return{kind:"binary",left:t.get("left"),right:t.get("right")};const a=i.find(l=>Lr.has(l.toLowerCase()))??null,o=i.filter(l=>l!==a);if(o.length===1)return{kind:"list",next:o[0],prev:a};if(o.length===2&&!a){const l=o.find(r=>Nr.includes(r.toLowerCase()));return l?{kind:"list",next:l,prev:o.find(r=>r!==l)}:{kind:"binary",left:o[0],right:o[1]}}return null}function Ar(e,t,n,s={}){const i=e.objs,a=d=>i[String(d)],o=d=>t?.objs[String(d)],l=d=>t&&!o(d)?" viz-new":"",r=(d,p,f)=>t&&f&&!ka(d,p)?" viz-changed":"",c=d=>Array.isArray(d.e)?d.e:[],u=d=>d&&Array.isArray(d.f)?d.f:[],h=(d,p="mono")=>n(d,p),g=new Map;for(const d of Object.values(i)){if(d.k!=="obj")continue;const p=g.get(d.c)??new Set;for(const f of u(d))(f[2]===d.c||ue(f[1])&&i[String(f[1].r)]?.c===d.c)&&p.add(f[0]);g.set(d.c,p)}const _=new Map,E=d=>!d||d.k!=="obj"?null:(_.has(d.c)||_.set(d.c,$r([...g.get(d.c)??[]])),_.get(d.c)),M=(d,p)=>u(d).find(f=>f[0]===p)?.[1],x=d=>{if(!ue(d))return null;const p=a(d.r);if(!p||p.k!=="obj")return null;const f=u(p),S=O=>f.find(H=>O.test(H[0])&&Ve(H[1]))?.[1],I=S(/^(from|fromvertex|fromnode|src|source|u|start|begin)$/i),N=S(/^(to|tovertex|tonode|dest|destination|target|v|end)$/i);if(!I||!N)return null;const A=S(/^(weight|w|cost|dist|distance|len|length|price)$/i);return[I.v,N.v,A?A.v:null]},v=new Map,m=d=>{if(!ue(d))return null;if(v.has(d.r))return v.get(d.r);const p=a(d.r);let f=null;const S=x(d);if(S)f=`${S[0]}–${S[1]}${S[2]!==null?` (${S[2]})`:""}`;else if(p&&p.k==="obj"&&!E(p)){const I=u(p),N=I.every(A=>!ue(A[1]));N&&p.s!==void 0?f=p.s:N&&I.length>0&&I.length<=3&&(f=`${p.c}{${I.map(A=>`${A[0]}=${ht(A[1])}`).join(", ")}}`)}return v.set(d.r,f),f},y=d=>ue(d)?e.sentinels?.[String(d.r)]??null:null,T=d=>{if(!ue(d))return ht(d);const p=y(d);if(p!==null)return vn(p);const f=m(d);return f===null?null:vn(f)},w=d=>ue(d)?y(d)!==null?`static ${y(d)}`:m(d)??void 0:Bs(d),L=new Map;for(const[d,p]of Object.entries(i)){if(p.k!=="obj")continue;const f=u(p),S=f.filter(C=>ue(C[1])&&a(C[1].r)?.k==="arr");if(S.length!==1)continue;const I=S[0][1].r,N=a(I),A=N.n??c(N).length,O=new Map;for(const C of f)Ve(C[1])&&/^(int|Integer|long|Long|short)$/.test(C[1].t)&&Number.isFinite(Number(C[1].v))&&O.set(C[0].toLowerCase(),Number(C[1].v));const H={marks:[],heap:/heap/i.test(p.c)},R=["length","size","count","n","used","numelements","num","len"].find(C=>O.has(C));if(O.has("front")&&O.has("rear")){const C=O.get("front"),Z=O.get("rear"),te=R?O.get(R):null;H.live=ne=>te!==null?A>0&&((ne-C)%A+A)%A<te:C<=Z?ne>=C&&ne<Z:ne>=C||ne<Z,H.marks.push({name:"front",i:C},{name:"rear",i:Z}),A>=3&&A<=kr&&(H.ring={front:C,rear:Z})}else if(O.has("depth")){const C=O.get("depth");H.live=Z=>Z<C,H.marks.push({name:"top",i:C-1})}else if(O.has("top")){const C=O.get("top");H.live=Z=>Z<=C,H.marks.push({name:"top",i:C})}else if(R){const C=O.get(R);H.live=Z=>Z<C}(H.live||H.marks.length||H.heap)&&L.set(I,H)}for(const[d,p]of Object.entries(i)){if(p.k!=="coll")continue;const f=p.n??c(p).length,S={marks:[],heap:/^Priority(Blocking)?Queue$|^priority_queue</.test(p.c)};(p.c==="Stack"||/^stack</.test(p.c))&&f>0?S.marks.push({name:"top",i:f-1}):/^queue</.test(p.c)&&f>0?S.marks.push(...f>1?[{name:"front",i:0},{name:"back",i:f-1}]:[{name:"front",i:0}]):/Deque$|^LinkedList$|^deque$/.test(p.c)&&f>0&&S.marks.push(...f>1?[{name:"first",i:0},{name:"last",i:f-1}]:[{name:"first",i:0}]),(S.marks.length||S.heap)&&L.set(Number(d),S)}const P=new Map;for(const d of Object.values(i))for(const p of u(d))ue(p[1])&&!P.has(p[1].r)&&P.set(p[1].r,{o:d,field:p[0]});const Y=new Map;for(const d of e.vals)"v"in d&&ue(d.v)&&d.name&&Y.set(d.v.r,d.name);const ce=(d,p)=>{const f=P.get(d);return f&&(/graph/i.test(f.o.c)||p.test(f.field))||p.test(Y.get(d)??"")},oe=d=>Ve(d)?d.v:T(d)??"?",_e=new Map;for(const[d,p]of L)p.marks.length&&_e.set(d,[...p.marks]);const he=[],ge=new Map,Ie=new Map;e.vals.forEach(d=>{if(!("at"in d)&&!("cell"in d)&&!("range"in d))return;const p=e.vals[d.target],S=("id"in d&&typeof d.id=="number"?d.id:null)??(p&&"v"in p&&ue(p.v)?p.v.r:null),I=S===null?void 0:a(S);"range"in d?S!==null&&I&&(I.k==="arr"||I.k==="coll")&&!lt(I)?Ie.set(S,[...Ie.get(S)??[],d.range]):he.push(d):"cell"in d?S!==null&&I&&lt(I)?ge.set(S,[...ge.get(S)??[],d.cell]):he.push(d):S!==null&&I&&(I.k==="arr"||I.k==="coll")?_e.set(S,[..._e.get(S)??[],...d.at]):he.push(d)});const Ee=e.vals.flatMap(d=>"node"in d?d.node:[]),ke=new Map,tt=new Map;for(const d of Ee){const p=d.name??"?";ue(d.v)?ke.set(d.v.r,[...ke.get(d.v.r)??[],p]):Ve(d.v)&&tt.set(d.v.v,[...tt.get(d.v.v)??[],p])}for(const d of e.heaps??[]){const p=L.get(d);p?p.heap=!0:L.set(d,{marks:[],heap:!0})}const ft=new Map,At=new Map;for(const d of Ga(e)){for(const[p,f]of d.nodes)ft.set(p,ft.has(p)?`${ft.get(p)} ${f}`:f);for(const[p,f]of d.cells)At.set(p,new Map([...At.get(p)??[],...f]));if(d.heapArray!==void 0){const p=L.get(d.heapArray);p?p.heap=!0:L.set(d.heapArray,{marks:[],heap:!0})}}const St=new Map,jt=new Set,zt=[],pt=new Set;function lt(d){const p=S=>S.k==="arr"||S.k==="coll"&&/^(list|tuple|ndarray)$/.test(S.c);if(!p(d)||!c(d).length||c(d).length>_a)return null;const f=[];for(const S of c(d)){if(!ue(S))return null;const I=a(S.r);if(!I||!p(I)||c(I).length>_a||c(I).some(ue))return null;f.push(I)}return f}const ct=new Map,Te=new Map,mt=[];function Ot(d,p,f,S,I){const N=ue(d)?`r:${d.r}`:Ve(d)?`v:${d.v}`:null;N&&mt.push({type:"rect",x:p,y:f,w:S,h:I,cls:"viz-link-zone viz-link-cell",link:N})}function Ye(d,p){const f=d.i<0||d.i>=p,S=d.name!==null&&d.name!==String(d.i)?d.name:"";return{text:f?S?`${S}=${d.i}`:String(d.i):S||String(d.i),out:f}}function Be(d){const p=ct.get(d);if(p)return p;const f=a(d);let S;const I=E(f);if(!f)S=gt(d);else if(I?.kind==="binary"||I?.kind==="nary")S=ao(d,I);else if(I?.kind==="list")S=oo(d,I);else if(f.k==="obj")S=Vt(d,f);else if(f.k==="map")S=X(eo(d,f),ye(f));else{const N=lt(f);N?S=X(Ja(d,f,N),fe(d,N)):st(d,f)?S=Qe(d,f):c(f).some(A=>ue(A)&&T(A)===null)?S=X(qa(d,f),Se(d,f)??cn(d,f)):S=X(Hn(d,f),Mt(f)??Se(d,f)??un(d,f)??qt(d,f))}return ct.set(d,S),S}function Xe(d){return{w:h(d,"small")+4,h:14,draw:(p,f,S)=>S.push({type:"text",x:p,y:f+7,text:d,cls:"viz-summary",font:"small"})}}const Ke=d=>P.get(d)?.o.c??"",nt=d=>{if(!ue(d))return null;const p=a(d.r);if(!p||p.k!=="obj")return null;const f=M(p,u(p).find(I=>/^key$/i.test(I[0]))?.[0]??"");if(f===void 0)return null;const S=u(p).find(I=>/^(value|val|element|elem|data|info)$/i.test(I[0]))?.[1];return{key:f,value:S}};function st(d,p){if(p.k!=="arr"&&!(p.k==="coll"&&p.c==="list")||!c(p).length)return!1;const f=c(p);return(/OBHT|open|probing|linear|hashtable/i.test(Ke(d))||f.some(I=>y(I)!==null))&&f.every(I=>I===null||y(I)!==null||nt(I)!==null)&&f.some(I=>nt(I)!==null||y(I)!==null)}function Qe(d,p){const f=c(p),S=bt(p),I=f.map(z=>{const j=y(z);if(z===null)return{key:"",value:"",state:"empty"};if(j!==null)return{key:vn(j),value:"",state:"former"};const F=nt(z);return{key:T(F.key)??"•",value:F.value===void 0?"":T(F.value)??"•",state:"used"}}),N=I.filter(z=>z.state==="used").length,A=I.filter(z=>z.state==="former").length,O=`n=${N}${A?` · former ${A}`:""} · m=${f.length} · α=${(N/f.length).toFixed(2)}`,H=Math.max(h(String(f.length-1),"small")+10,20),R=Math.max(dt,...I.map(z=>h(z.key)+12)),C=I.some(z=>z.value)?Math.max(dt,...I.map(z=>h(z.value)+12)):0,Z=_e.get(d)??[],te=Z.length?Math.max(...Z.map(z=>h(`◀ ${Ye(z,f.length).text}`,"small")))+8:0,ne=H+R+C,pe=Math.max(ne+te,h(S,"small")+4,h(O,"small")+4),W=be+f.length*B+18,se=o(d);return{id:d,w:pe,h:W,slots:[],draw:(z,j,F)=>{F.push({type:"text",x:z,y:j+be/2,text:S,cls:"viz-class-small",font:"small"}),I.forEach((q,le)=>{const Q=j+be+le*B,ie=se?c(se):[],$=r(f[le],ie[le],se!==void 0&&le<ie.length),V=At.get(d)?.has(le)?" viz-cell-bad":"",D=q.state==="used"?"":q.state==="former"?" viz-former":" viz-stale";F.push({type:"text",x:z+H-6,y:Q+B/2,text:String(le),cls:"viz-index",font:"small",anchor:"end"}),F.push({type:"rect",x:z+H,y:Q,w:R+C,h:B,cls:`viz-cell${$}${D}${V}`,title:w(f[le])??q.state}),C&&q.state==="used"&&F.push({type:"rect",x:z+H+R,y:Q,w:0,h:B,cls:"viz-line"}),q.state!=="used"?F.push({type:"text",x:z+H+(R+C)/2,y:Q+B/2,text:q.state==="empty"?"—":q.key,cls:"viz-null",font:"mono",anchor:"middle"}):(F.push({type:"text",x:z+H+R/2,y:Q+B/2,text:q.key,cls:"viz-value",font:"mono",anchor:"middle"}),C&&q.value&&F.push({type:"text",x:z+H+R+C/2,y:Q+B/2,text:q.value,cls:"viz-value",font:"mono",anchor:"middle"})),Ot(f[le],z+H,Q,R+C,B)});const xe=new Map;for(const q of Z){const le=Math.max(-1,Math.min(q.i,f.length)),Q=xe.get(le)??0;xe.set(le,Q+1);const ie=Ye(q,f.length);F.push({type:"text",x:z+ne+6,y:j+be+(le<0?-.5:le)*B+B/2+Q*11,text:`◀ ${ie.text}`,cls:ie.out?"viz-mark viz-mark-out":"viz-mark",font:"small"})}F.push({type:"text",x:z,y:j+be+f.length*B+10,text:O,cls:"viz-summary",font:"small"})}}}function cn(d,p){if(p.k!=="arr"&&!(p.k==="coll"&&p.c==="list")||!/CBHT|chain|hash|bucket/i.test(`${Ke(d)} ${P.get(d)?.field??""} ${Y.get(d)??""}`))return null;const f=c(p);let S=0,I=0;for(const N of f){if(N===null)continue;if(!ue(N))return null;const A=E(a(N.r));if(A?.kind!=="list")return null;let O=0;const H=new Set;for(let R=N;ue(R)&&!H.has(R.r)&&O<rn;R=M(a(R.r),A.next))H.add(R.r),O++;S+=O,I=Math.max(I,O)}return Xe(`n=${S} · m=${f.length} · α=${(S/Math.max(1,f.length)).toFixed(2)} · max ${I}`)}function un(d,p){const f=L.get(d);if(!f?.ring)return null;const S=c(p),I=S.length,N=S.map(ne=>ne===null?"":vn(T(ne)??"•",6)),A=Math.max(me,...N.map(ne=>h(ne)/2+6)),O=Math.max(64,I*(2*A+14)/(2*Math.PI)),H=Math.max(h("front, rear","small"),40)+8,R=O+A+H,C=O+A+16,{front:Z,rear:te}=f.ring;return{w:2*R,h:2*(O+A)+30,draw:(ne,pe,W)=>{W.push({type:"circle",x:ne+R,y:pe+C,r:O,cls:"viz-ring-line"});for(let se=0;se<I;se++){const z=2*Math.PI*se/I-Math.PI/2,j=ne+R+O*Math.cos(z),F=pe+C+O*Math.sin(z),xe=f.live?f.live(se):!0;Rt(j,F,N[se],`viz-node${xe?"":" viz-stale"}`,w(S[se]),W);const q=ne+R+(O-A-9)*Math.cos(z),le=pe+C+(O-A-9)*Math.sin(z);W.push({type:"text",x:q,y:le,text:String(se),cls:"viz-index",font:"small",anchor:"middle"});const Q=[se===Z?"front":"",se===te?"rear":""].filter(Boolean).join(", ");if(Q){const ie=ne+R+(O+A+6)*Math.cos(z),$=pe+C+(O+A+6)*Math.sin(z);W.push({type:"text",x:ie,y:$,text:Q,cls:"viz-mark",font:"small",anchor:Math.cos(z)>.3?"start":Math.cos(z)<-.3?"end":"middle"})}}}}}function qt(d,p){const f=P.get(d),S=`${f?.field??""} ${Y.get(d)??""}`,I=/union|disjoint|dsu|^uf$|find|partition/i.test(f?.o.c??"");if(!/\b(parent|parents|par|root|roots|leader|uf)\b/i.test(S)&&!(I&&/\b(p|id|ids)\b/i.test(S)))return null;const N=c(p),A=N.length;if(A<2||A>wr||(p.n??A)>A)return null;const O=[];for(const z of N){if(!Ve(z)||!/^-?\d+$/.test(z.v))return null;const j=Number(z.v);if(j>=A)return null;O.push(j)}const H=z=>O[z]===z||O[z]<0;for(let z=0;z<A;z++){let j=z;for(let F=0;F<=A&&!H(j);F++)j=O[j];if(!H(j))return null}const R=Array.from({length:A},()=>[]);for(let z=0;z<A;z++)H(z)||R[O[z]].push(z);const C=[...Array(A).keys()].filter(H);C.length;const Z=Math.max(2*me+8,h(String(A-1))+18),te=new Map;let ne=0,pe=0;const W=(z,j)=>{if(pe=Math.max(pe,j),!R[z].length)return te.set(z,{x:ne++*Z+Z/2,d:j}),te.get(z).x;const F=R[z].map(xe=>W(xe,j+1));return te.set(z,{x:(F[0]+F[F.length-1])/2,d:j}),te.get(z).x};for(const z of C)W(z,0),ne+=.4;const se=On-10;return{w:ne*Z,h:pe*se+2*me+4,draw:(z,j,F)=>{const xe=q=>({px:z+te.get(q).x,py:j+me+te.get(q).d*se});for(let q=0;q<A;q++){if(H(q))continue;const le=xe(q),Q=xe(O[q]);F.push({type:"edge",d:`M${le.px},${le.py-me} L${Q.px},${Q.py+me}`,cls:"viz-edge viz-tree-edge"})}for(let q=0;q<A;q++){const{px:le,py:Q}=xe(q);Rt(le,Q,String(q),`viz-node${H(q)?" viz-root":""}`,H(q)?`root ${q}${O[q]<0?` (${O[q]})`:""}`:`${q} → ${O[q]}`,F)}}}}function X(d,p){if(!p)return d;const f=12;return{...d,w:Math.max(d.w,p.w),h:d.h+f+p.h,draw:(S,I,N)=>{d.draw(S,I,N),p.draw(S,I+d.h+f,N)}}}function ee(d,p,f=!1){if(!d.length||!p.length||d.length>_r||p.length>Mr)return null;const S=(j,F)=>`${j}\0${F}`,I=new Map(p.map(j=>[S(j.from,j.to),j])),N=f||p.every(j=>j.from===j.to||I.get(S(j.to,j.from))?.w===j.w),A=[],O=new Set;for(const j of p){const F=N?S(...[j.from,j.to].sort()):S(j.from,j.to);O.has(F)||(O.add(F),A.push(j))}const H=d.map(j=>vn(j,14)),R=H.map(j=>Math.max(me,(h(j)+14)/2));for(const j of d)jt.add(j);const C=Math.max(...R),Z=d.length===1?0:Math.max(56,d.length*(2*C+22)/(2*Math.PI)),te=A.some(j=>j.w!==null),ne=C+(te?22:12),pe=2*(Z+ne),W=2*(Z+ne),se=new Map(d.map((j,F)=>[j,F])),z=j=>({cx:pe/2+Z*Math.cos(-Math.PI/2+2*Math.PI*j/d.length),cy:W/2+Z*Math.sin(-Math.PI/2+2*Math.PI*j/d.length)});return{w:pe,h:W,draw:(j,F,xe)=>{const q=[];for(const le of A){const Q=se.get(le.from),ie=se.get(le.to);if(Q===void 0||ie===void 0)continue;const $=z(Q),V=z(ie);let D,U;if(Q===ie){const K=F+$.cy-me;xe.push({type:"edge",d:`M${j+$.cx-6},${K} C${j+$.cx-24},${K-30} ${j+$.cx+24},${K-30} ${j+$.cx+6},${K}`,cls:"viz-edge viz-graph-edge",arrow:!N}),D=j+$.cx,U=K-26}else{const K=V.cx-$.cx,ae=V.cy-$.cy,J=Math.hypot(K,ae)||1,de=K/J,Ne=ae/J,$e=De=>Math.min(Math.abs(de)>1e-6?R[De]/Math.abs(de):1/0,Math.abs(Ne)>1e-6?me/Math.abs(Ne):1/0),Le=j+$.cx+de*$e(Q),Me=F+$.cy+Ne*$e(Q),ut=j+V.cx-de*($e(ie)+1),Ft=F+V.cy-Ne*($e(ie)+1),en=!N&&I.has(S(le.to,le.from))?14:0,tn=(Le+ut)/2-Ne*en,Ge=(Me+Ft)/2+de*en;xe.push({type:"edge",d:en?`M${Le},${Me} Q${tn},${Ge} ${ut},${Ft}`:`M${Le},${Me} L${ut},${Ft}`,cls:"viz-edge viz-graph-edge",arrow:!N}),D=en?(Le+ut)/4+tn/2:(Le+ut)/2,U=en?(Me+Ft)/4+Ge/2:(Me+Ft)/2}if(le.w!==null){const K=h(le.w,"small")+6;q.push({type:"rect",x:D-K/2,y:U-7,w:K,h:14,r:3,cls:"viz-weight-bg"}),q.push({type:"text",x:D,y:U,text:le.w,cls:"viz-weight",font:"small",anchor:"middle"})}}xe.push(...q),d.forEach((le,Q)=>{const ie=z(Q);Rt(j+ie.cx,F+ie.cy,H[Q],"viz-node viz-vertex",le,xe),zt.push({label:le,cx:j+ie.cx,cy:F+ie.cy,half:R[Q]})})}}}function ye(d){const p=c(d).filter(N=>Array.isArray(N)&&N.length===2);if(!p.length||p.some(N=>!Ve(N[0])))return null;const f=p.map(N=>N[0].v),S=new Set(f),I=[];for(const[N,A]of p){if(A===null)continue;const O=ue(A)?a(A.r):void 0;if(!O)return null;if(O.k==="coll"||O.k==="arr")for(const H of c(O)){if(!Ve(H)||!S.has(H.v))return null;I.push({from:N.v,to:H.v,w:null})}else if(O.k==="map")for(const H of c(O)){if(!Array.isArray(H)||!Ve(H[0])||!S.has(H[0].v)||!Ve(H[1]))return null;I.push({from:N.v,to:H[0].v,w:H[1].v})}else return null}return ee(f,I)}function fe(d,p){const f=p.length;if(p.some(R=>c(R).length!==f)||!ce(d,/matri|adj|graph/i))return null;const S=p.map(R=>c(R).map(C=>Ve(C)?Number(C.v):NaN));if(S.some(R=>R.some(C=>!Number.isFinite(C)&&!Number.isNaN(C))))return null;const I=P.get(d)?.o;let N=f,A=Array.from({length:f},(R,C)=>String(C));if(I)for(const R of u(I)){Ve(R[1])&&/^(num_?vertices|n|size|vertexcount|nodes|count)$/i.test(R[0])&&Number(R[1].v)>=0&&Number(R[1].v)<=f&&(N=Number(R[1].v));const C=ue(R[1])&&R[1].r!==d?a(R[1].r):void 0;C&&C.k==="arr"&&c(C).length>=f&&!c(C).some(Z=>ue(Z)&&T(Z)===null)&&(A=A.map((Z,te)=>c(C)[te]===null||c(C)[te]===void 0?Z:oe(c(C)[te])))}const O=S.some(R=>R.some(C=>C!==0&&C!==1)),H=[];for(let R=0;R<N;R++)for(let C=0;C<N;C++)S[R][C]!==0&&!Number.isNaN(S[R][C])&&H.push({from:A[R],to:A[C],w:O?String(S[R][C]):null});return ee(A.slice(0,N),H)}function Se(d,p){const f=c(p);if(!f.length||!ce(d,/adj|graph|neighbo|edges/i))return null;const S=[];for(const[I,N]of f.entries()){if(N===null)continue;const A=ue(N)?a(N.r):void 0;if(!A||A.k!=="coll"&&A.k!=="arr")return null;for(const O of c(A)){const H=Ve(O)?Number(O.v):NaN;if(!Number.isInteger(H)||H<0||H>=f.length)return null;S.push({from:String(I),to:String(H),w:null})}}return ee(f.map((I,N)=>String(N)),S)}function Mt(d){const p=c(d);if(!p.length)return null;const f=[],S=[];for(const N of p){if(N===null)continue;const A=x(N);if(!A)return null;f.push({from:A[0],to:A[1],w:A[2]});for(const O of[A[0],A[1]])S.includes(O)||S.push(O)}return S.every(N=>/^-?\d+$/.test(N))&&S.sort((N,A)=>Number(N)-Number(A)),ee(S,f,!0)}function gt(d){const p=h("…")+Pe*2;return{id:d,w:p,h:B,slots:[],draw:(f,S,I)=>{I.push({type:"rect",x:f,y:S,w:p,h:B,cls:"viz-box viz-cut",title:"not in this snapshot (limit)"}),I.push({type:"text",x:f+p/2,y:S+B/2,text:"…",cls:"viz-muted",font:"mono",anchor:"middle"})}}}function bt(d){const p=d.k==="obj"||d.k==="arr"?"":` (${d.n??c(d).length})`,f=d.c.replace(/^(List|Set|Map)(12|N|1)$/,"$1").replace(/^(Unmodifiable|Synchronized|Checked)(Random(Access)?)?/,"");return`${d.k==="arr"?d.c.replace(/\[\]$/,`[${d.n??c(d).length}]`):f}${p}`}function Vt(d,p){const f=u(p),S=p.s!==void 0?`${p.c}  ${p.s}`:p.c,I=f.map(Z=>T(Z[1])),N=Math.max(0,...f.map(Z=>h(String(Z[0]),"label"))),A=Math.max(16,...I.map(Z=>Z===null?16:h(Z))),O=Math.max(h(S,"label")+Pe*2,N+A+Pe*3,60),H=Zt+Math.max(1,f.length)*B,R=o(d),C=[];return f.forEach((Z,te)=>{ue(Z[1])&&I[te]===null&&C.push({x:O-Pe-4,y:Zt+te*B+B/2,target:Z[1].r})}),{id:d,w:O,h:H,slots:C,draw:(Z,te,ne)=>{ne.push({type:"rect",x:Z,y:te,w:O,h:H,cls:`viz-box${l(d)}`,title:p.c}),ne.push({type:"rect",x:Z+1,y:te+1,w:O-2,h:Zt-1,cls:"viz-head"}),ne.push({type:"text",x:Z+Pe,y:te+Zt/2,text:S,cls:"viz-class",font:"label",title:p.s}),f.length||ne.push({type:"text",x:Z+Pe,y:te+Zt+B/2,text:"{ }",cls:"viz-muted",font:"mono"}),f.forEach((pe,W)=>{const se=te+Zt+W*B,z=u(R).find(F=>F[0]===pe[0]);r(pe[1],z?.[1],z!==void 0)&&ne.push({type:"rect",x:Z+1,y:se,w:O-2,h:B,cls:"viz-row-changed"}),W>0&&ne.push({type:"rect",x:Z,y:se,w:O,h:0,cls:"viz-line"}),ne.push({type:"text",x:Z+Pe,y:se+B/2,text:String(pe[0]),cls:"viz-field",font:"label",title:`${pe[2]} ${pe[0]}`}),I[W]===null?ne.push({type:"dot",x:Z+O-Pe-4,y:se+B/2,cls:"viz-dot"}):ne.push({type:"text",x:Z+O-Pe,y:se+B/2,text:I[W],cls:pe[1]===null?"viz-null":"viz-value",font:"mono",anchor:"end",title:w(pe[1])})})}}}function Hn(d,p){const f=c(p),S=L.get(d),I=(p.n??f.length)>f.length,N=f.map($=>T($)??"•"),A=N.map($=>Math.max(dt,h($)+10));I&&A.push(dt);const O=bt(p),H=A.reduce(($,V)=>$+V,0),R=_e.get(d)??[],C=p.n??f.length,Z=[];A.reduce(($,V)=>(Z.push($+V/2),$+V),0);const te=A.reduce(($,V)=>$+V,0),ne=R.map($=>{const V=Math.max(-1,Math.min($.i,f.length)),D=Ye($,C),U=`▲ ${D.text}`,K=h(U,"small"),ae=V<0?"end":V>=f.length?"start":"middle",J=V<0?-4:V>=f.length?f.length?te+4:dt+4:Z[V],de=ae==="middle"?J-K/2:ae==="start"?J:J-K;return{text:U,out:D.out,anchor:ae,xRel:J,from:de,to:de+K,level:0}}),pe=(Ie.get(d)??[]).map($=>{const V=Math.max(0,$.lo),D=Math.min(f.length-1,$.hi),U=$.hi<$.lo||D<V,K=U?0:Z[V]-A[V]/2,ae=U?0:Z[D]+A[D]/2,J=$.label&&$.label!==`${$.lo}..${$.hi}`?`${$.label} `:"";return{left:K,right:ae,empty:U,out:$.lo<0||$.hi>=C,title:`${J}[${$.lo}..${$.hi}]`,text:`${J}[${$.lo}..${$.hi}]${$.hi<$.lo?" ∅":""}`}});for(const $ of pe){const V=h($.text,"small"),D=$.empty?f.length?te+4:dt+4:($.left+$.right)/2,U=$.empty?"start":"middle",K=U==="middle"?D-V/2:D;ne.push({text:$.text,out:$.out,anchor:U,xRel:D,from:K,to:K+V,level:0})}ne.sort(($,V)=>$.from-V.from);const W=[];for(const $ of ne){let V=W.findIndex(D=>D+4<=$.from);V<0&&(V=W.length),W[V]=$.to,$.level=V}const se=W.length*pn,z=ne.some($=>$.anchor==="end")?Math.max(...ne.filter($=>$.anchor==="end").map($=>$.to-$.from))+14:0,j=p.k==="arr"||/list|deque|queue|stack|vector|tuple|ndarray|^array$/i.test(p.c),F=be+B+(j?be:4)+se,xe=S?.heap?f.reduce(($,V,D)=>V!==null&&(!S.live||S.live(D))?D+1:$,0):0,q=xe>1?Jt(f.slice(0,xe),N):null,le=Math.max(H+z,h(O,"small")+4,dt,q?q.w:0),Q=F+(q?q.h+10:0),ie=o(d);return{id:d,w:le,h:Q,slots:[],draw:($,V,D)=>{const U=$+z;D.push({type:"text",x:U,y:V+be/2,text:O,cls:"viz-class-small",font:"small"});let K=U;A.forEach((ae,J)=>{const de=V+be,Ne=f[J],$e=ie?c(ie):[],Le=J<f.length?r(Ne,$e[J],ie!==void 0&&J<$e.length)||(ie&&J>=$e.length?" viz-changed":""):"",Me=J<f.length&&S?.live&&!S.live(J)?" viz-stale":"",ut=At.get(d)?.get(J);D.push({type:"rect",x:K,y:de,w:ae,h:B,cls:`viz-cell${Le}${Me}${J===0?l(d):""}${ut?" viz-cell-bad":""}`,title:J<f.length?ut?`✗ ${w(Ne)??N[J]}`:w(Ne):`${C-f.length} more`}),D.push({type:"text",x:K+ae/2,y:de+B/2,text:J<f.length?N[J]:"…",cls:`${J<f.length&&Ne!==null&&y(Ne)===null?"viz-value":"viz-null"}${Me?" viz-stale-text":""}`,font:"mono",anchor:"middle"}),J<f.length&&Ot(Ne,K,de,ae,B),j&&J<f.length&&D.push({type:"text",x:K+ae/2,y:de+B+be/2+1,text:String(J),cls:"viz-index",font:"small",anchor:"middle"}),K+=ae}),f.length||D.push({type:"rect",x:U,y:V+be,w:dt,h:B,cls:"viz-cell viz-empty",title:"empty"});for(const ae of pe)ae.empty||D.push({type:"rect",x:U+ae.left+1,y:V+be-3,w:ae.right-ae.left-2,h:B+6,r:4,cls:"viz-range",title:ae.title});for(const ae of ne){const J=V+be+B+(j?be:4)+ae.level*pn+pn/2;D.push({type:"text",x:U+ae.xRel,y:J,text:ae.text,cls:ae.out?"viz-mark viz-mark-out":"viz-mark",font:"small",anchor:ae.anchor})}q&&q.draw($,V+F+10,D,ae=>(ie?r(f[ae],c(ie)[ae],ae<c(ie).length):"")+(At.get(d)?.has(ae)?" viz-node-bad":""))}}}function Jt(d,p){const f=d.length,S=C=>Math.floor(Math.log2(C+1)),I=[];let N=0;const A=C=>{C>=f||d[C]===null||(A(2*C+1),I[C]=N++,A(2*C+2))};A(0);const H=Math.max(2*me,...p.slice(0,f).map(C=>h(C)+14))+10,R=Math.max(0,...I.map((C,Z)=>I[Z]===void 0?0:S(Z)));return{w:N*H,h:(R+1)*On-(On-2*me-Rn),draw:(C,Z,te,ne)=>{const pe=W=>({cx:C+I[W]*H+H/2,cy:Z+S(W)*On+me});for(let W=1;W<f;W++){if(I[W]===void 0)continue;const se=pe(Math.floor((W-1)/2)),z=pe(W);te.push({type:"edge",d:`M${se.cx},${se.cy+me} L${z.cx},${z.cy-me}`,cls:"viz-edge viz-tree-edge"})}for(let W=0;W<f;W++){if(I[W]===void 0)continue;const{cx:se,cy:z}=pe(W);Rt(se,z,p[W],`viz-node${ne(W)}`,w(d[W]),te),te.push({type:"text",x:se,y:z+me+7,text:String(W),cls:"viz-index",font:"small",anchor:"middle"})}}}}function Rt(d,p,f,S,I,N){const A=h(f);A<=2*me-8?N.push({type:"circle",x:d,y:p,r:me,cls:S,title:I}):N.push({type:"rect",x:d-A/2-7,y:p-me,w:A+14,h:2*me,r:me,cls:S,title:I}),N.push({type:"text",x:d,y:p,text:f,cls:"viz-node-text",font:"mono",anchor:"middle"})}function qa(d,p){const f=c(p),S=L.get(d),I=(p.n??f.length)>f.length,N=p.n??f.length,A=p.k==="arr"||/list|deque|queue|stack|vector|tuple|ndarray|^array$/i.test(p.c),O=bt(p),H=A?Math.max(h(String(Math.max(0,f.length-1)),"small")+8,18):6,R=_e.get(d)??[],C=R.length?Math.max(...R.map(F=>h(`${Ye(F,N).text} ▶`,"small")))+6:0,Z=f.map(F=>T(F)),te=Math.max(dt,...Z.map(F=>F===null?20:h(F)+10)),ne=Math.max(C+H+te,h(O,"small")+4),pe=f.length+(I?1:0),W=be+Math.max(1,pe)*B,se=ne-te,z=[];f.forEach((F,xe)=>{ue(F)&&Z[xe]===null&&z.push({x:se+te/2,y:be+xe*B+B/2,target:F.r})});const j=o(d);return{id:d,w:ne,h:W,slots:z,draw:(F,xe,q)=>{if(q.push({type:"text",x:F,y:xe+be/2,text:O,cls:"viz-class-small",font:"small"}),f.forEach((Q,ie)=>{const $=xe+be+ie*B,V=j?c(j):[],D=r(Q,V[ie],j!==void 0&&ie<V.length)||(j&&ie>=V.length?" viz-changed":""),U=S?.live&&!S.live(ie)?" viz-stale":"";q.push({type:"rect",x:F+se,y:$,w:te,h:B,cls:`viz-cell${D}${U}${ie===0?l(d):""}`,title:w(Q)}),Z[ie]===null?q.push({type:"dot",x:F+se+te/2,y:$+B/2,cls:"viz-dot"}):q.push({type:"text",x:F+se+te/2,y:$+B/2,text:Z[ie],cls:`${Q===null?"viz-null":"viz-value"}${U?" viz-stale-text":""}`,font:"mono",anchor:"middle"}),Ot(Q,F+se,$,te,B),A&&q.push({type:"text",x:F+se-4,y:$+B/2,text:String(ie),cls:"viz-index",font:"small",anchor:"end"})}),I){const Q=xe+be+f.length*B;q.push({type:"rect",x:F+se,y:Q,w:te,h:B,cls:"viz-cell",title:`${N-f.length} more`}),q.push({type:"text",x:F+se+te/2,y:Q+B/2,text:"…",cls:"viz-null",font:"mono",anchor:"middle"})}f.length||q.push({type:"rect",x:F+se,y:xe+be,w:te,h:B,cls:"viz-cell viz-empty",title:"empty"});for(const Q of Ie.get(d)??[]){const ie=Math.max(0,Q.lo),$=Math.min(f.length-1,Q.hi);Q.hi>=Q.lo&&$>=ie&&q.push({type:"rect",x:F+se-3,y:xe+be+ie*B+1,w:te+6,h:($-ie+1)*B-2,r:4,cls:"viz-range",title:`${Q.label&&Q.label!==`${Q.lo}..${Q.hi}`?`${Q.label} `:""}[${Q.lo}..${Q.hi}]`})}const le=new Map;for(const Q of R){const ie=Math.max(-1,Math.min(Q.i,f.length)),$=le.get(ie)??0;le.set(ie,$+1);const V=Ye(Q,N),D=xe+be+(ie<0?-.5:ie)*B+B/2+$*11;q.push({type:"text",x:F+se-H,y:D,text:`${V.text} ▶`,cls:V.out?"viz-mark viz-mark-out":"viz-mark",font:"small",anchor:"end"})}}}}function Ja(d,p,f){c(p).forEach(z=>ue(z)&&pt.add(z.r));const S=Math.max(0,...f.map(z=>c(z).length)),I=f.map(z=>c(z).map(j=>ht(j))),N=Array.from({length:S},(z,j)=>Math.max(dt,...I.map(F=>F[j]!==void 0?h(F[j])+10:0))),A=Math.max(h(String(f.length-1),"small")+8,18),O=`${p.c.replace(/(\[\])+$/,"")}[${f.length}][${S}]`,H=Math.max(A+N.reduce((z,j)=>z+j,0),h(O,"small")+4),R=ge.get(d)??[],C=R.map(z=>`■ ${z.label&&z.label!==`${z.r}, ${z.c}`?`${z.label} = `:""}(${z.r}, ${z.c})${z.r<0||z.r>=f.length||z.c<0||z.c>=S?" ✗":""}`),Z=C.length*pn,te=Math.max(H,...C.map(z=>h(z,"small")+4)),ne=be*2+f.length*B+(Z?Z+4:0),pe=new Set(R.map(z=>z.r)),W=new Set(R.map(z=>z.c)),se=(o(d)?c(o(d)):[]).map(z=>ue(z)?o(z.r):void 0);return{id:d,w:te,h:ne,slots:[],draw:(z,j,F)=>{F.push({type:"text",x:z,y:j+be/2,text:O,cls:"viz-class-small",font:"small"});let xe=z+A;N.forEach((le,Q)=>{F.push({type:"text",x:xe+le/2,y:j+be+be/2,text:String(Q),cls:W.has(Q)?"viz-mark":"viz-index",font:"small",anchor:"middle"}),xe+=le});const q=[];f.forEach((le,Q)=>{const ie=j+be*2+Q*B;F.push({type:"text",x:z+A-4,y:ie+B/2,text:String(Q),cls:pe.has(Q)?"viz-mark":"viz-index",font:"small",anchor:"end"});let $=z+A;N.forEach((V,D)=>{const U=c(le)[D];if(U!==void 0){const K=se[Q],ae=r(U,K?c(K)[D]:void 0,K!==void 0&&D<c(K).length);F.push({type:"rect",x:$,y:ie,w:V,h:B,cls:`viz-cell${ae}`,title:Bs(U)}),F.push({type:"text",x:$+V/2,y:ie+B/2,text:ht(U),cls:U===null?"viz-null":"viz-value",font:"mono",anchor:"middle"})}R.some(K=>K.r===Q&&K.c===D)&&q.push({x:$,y:ie,w:V}),$+=V})});for(const le of q)F.push({type:"rect",x:le.x,y:le.y,w:le.w,h:B,cls:"viz-cell-mark"});C.forEach((le,Q)=>F.push({type:"text",x:z,y:j+be*2+f.length*B+4+Q*pn+pn/2,text:le,cls:le.endsWith("✗")?"viz-mark viz-mark-out":"viz-mark",font:"small"}))}}}function eo(d,p){const f=c(p).filter(W=>Array.isArray(W)&&W.length===2),S=(p.n??f.length)>f.length,I=bt(p),N=f.map(W=>T(W[0])),A=f.map(W=>T(W[1])),O=Math.max(dt,...N.map(W=>W===null?20:h(W)+10)),H=Math.max(dt,...A.map(W=>W===null?20:h(W)+10)),R=Math.max(O+H,h(I,"small")+4),C=f.length+(S?1:0),Z=be+Math.max(1,C)*B,te=[];f.forEach((W,se)=>{ue(W[1])&&A[se]===null&&te.push({x:O+H/2,y:be+se*B+B/2,target:W[1].r}),ue(W[0])&&N[se]===null&&te.push({x:O/2,y:be+se*B+B/2,target:W[0].r})});const ne=o(d),pe=ne?c(ne).filter(W=>Array.isArray(W)):[];return{id:d,w:R,h:Z,slots:te,draw:(W,se,z)=>{if(z.push({type:"text",x:W,y:se+be/2,text:I,cls:"viz-class-small",font:"small"}),f.forEach((j,F)=>{const xe=se+be+F*B,q=pe.find(ie=>ka(ie[0],j[0])),le=t&&ne?q?r(j[1],q[1],!0):" viz-changed":"",Q=(ie,$,V,D,U)=>{z.push({type:"rect",x:V,y:xe,w:D,h:B,cls:`viz-cell${U?" viz-key":le}${F===0?l(d):""}`,title:w(ie)}),$===null?z.push({type:"dot",x:V+D/2,y:xe+B/2,cls:"viz-dot"}):z.push({type:"text",x:V+D/2,y:xe+B/2,text:$,cls:ie===null?"viz-null":"viz-value",font:"mono",anchor:"middle"})};Q(j[0],N[F],W,O,!0),Q(j[1],A[F],W+O,H,!1)}),S){const j=se+be+f.length*B;z.push({type:"rect",x:W,y:j,w:O+H,h:B,cls:"viz-cell",title:`${(p.n??0)-f.length} more`}),z.push({type:"text",x:W+(O+H)/2,y:j+B/2,text:"…",cls:"viz-null",font:"mono",anchor:"middle"})}!f.length&&!S&&z.push({type:"rect",x:W,y:se+be,w:O+H,h:B,cls:"viz-cell viz-empty",title:"empty"})}}}function to(d,p){if(!ue(p))return null;const f=a(p.r),S=E(f);if(!f||!S||f.c===d)return null;const I=S.kind==="binary"?[S.left,S.right]:S.kind==="nary"?[S.child,S.sibling]:[S.next],N=new Set([p.r]),A=[p.r];for(;A.length&&N.size<=rn;){const O=a(A.shift());for(const H of I){const R=M(O,H);ue(R)&&!N.has(R.r)&&a(R.r)?.c===f.c&&(N.add(R.r),A.push(R.r))}}return{kind:S.kind==="list"?"list":"tree",size:N.size>rn?`${rn}+`:String(N.size)}}const no=s.chipText??((d,p,f)=>`${d}: ${p} of ${f}`),so=new Set,io=new Set,Ht=14,Sn=d=>h(d.text,"small")+10;function pi(d,p,f,S){const I=Sn(d);S.push({type:"rect",x:p,y:f-Ht/2,w:I,h:Ht,r:7,cls:`viz-chip${d.open?" viz-chip-open":""}`,toggle:d.key,title:d.text}),S.push({type:"text",x:p+I/2,y:f,text:d.text,cls:"viz-chip-text",font:"small",anchor:"middle",toggle:d.key})}function mi(d,p,f){const S=u(d).filter(R=>!p.has(R[0])&&!Wa.has(R[0].toLowerCase())),I=S.find(R=>Tr.includes(R[0].toLowerCase()))??S.find(R=>T(R[1])!==null)??S[0],N=I?T(I[1]):"",A=[],O=[],H=[];I&&N===null&&O.push(I[1]);for(const R of S){if(R===I)continue;const C=T(R[1]),Z=C===null&&f!==void 0&&ue(R[1])?to(d.c,R[1]):null;if(Z&&ue(R[1])){const te=`${f}:${R[0]}`,ne=s.expanded?.has(te)??!1;H.push({key:te,text:`${no(R[0],Z.kind,Z.size)} ${ne?"▾":"▸"}`,open:ne,target:R[1].r}),ne?io.add(R[1].r):so.add(R[1].r)}else C===null?O.push(R[1]):A.length<2&&A.push(`${Ir[R[0].toLowerCase()]??R[0]}=${C}`)}return{label:N??"•",raw:I&&Ve(I[1])?I[1].v:null,title:I?w(I[1]):void 0,badges:A,arrows:O,chips:H}}function ao(d,p){const f=a(d).c,S=new Set(p.kind==="binary"?[p.left,p.right]:[p.child,p.sibling]),I=new Set,N=new Map,A=[],O=$=>ue($)&&a($.r)?.c===f&&!I.has($.r)&&!Te.has($.r)&&I.size<rn,H=[d];for(I.add(d);H.length;){const $=H.shift(),V=a($),D=[],U=K=>{if(K==null)return D.push(null);ue(K)&&O(K)?(I.add(K.r),H.push(K.r),D.push(K.r)):(ue(K)&&A.push({from:$,target:K.r}),D.push(null))};if(p.kind==="binary")U(M(V,p.left)),U(M(V,p.right));else{let K=M(V,p.child),ae=0;for(;ue(K)&&ae++<rn;){if(!O(K)){A.push({from:$,target:K.r});break}const J=K.r;I.add(J),H.push(J),D.push(J),K=M(a(J),p.sibling)}}N.set($,D)}for(const $ of I)Te.set($,d);const R=new Map([...I].map($=>[$,mi(a($),S,$)]));for(const[$,V]of R)V.raw!==null&&St.set($,V.raw);const C=Math.max(2*me,...[...R.values()].map($=>h($.label)+14)),Z=Math.max(0,...[...R.values()].flatMap($=>[...$.badges.map(V=>h(V,"small")+5),...$.chips.map(V=>Sn(V)+5)])),te=($,V)=>{const D=$.badges.length+$.chips.length,U=$.chips.length?Ht+1:Rn;return(V-(D-1)/2)*U},ne=C+Z+12,pe=On,W=new Map;let se=0,z=0;const j=($,V)=>{z=Math.max(z,V);const D=N.get($)??[];if(p.kind==="binary"){const[J,de]=D;J!=null&&j(J,V+1);const Ne=se++;return W.set($,{x:Ne,depth:V}),de!=null&&j(de,V+1),Ne}const U=D.filter(J=>J!==null);if(!U.length){const J=se++;return W.set($,{x:J,depth:V}),J}const K=U.map(J=>j(J,V+1)),ae=(K[0]+K[K.length-1])/2;return W.set($,{x:ae,depth:V}),ae};j(d,0);const F=Math.max(se,1)*ne,xe=z*pe+2*me,q=$=>({cx:W.get($).x*ne+(ne-Z)/2,cy:W.get($).depth*pe+me}),le=new Map;for(const $ of I){const{cx:V,cy:D}=q($),U=Math.max(me,(h(R.get($).label)+14)/2);le.set($,{x:V-U,y:D-me,w:U*2,h:me*2,node:!0})}const Q=[];for(const $ of I){const{cx:V,cy:D}=q($);for(const U of R.get($).arrows)ue(U)&&Q.push({x:V+me-3,y:D+me-3,target:U.r})}for(const $ of A){const{cx:V,cy:D}=q($.from);Q.push({x:V,y:D+me,target:$.target})}for(const $ of I){const{cx:V,cy:D}=q($),U=R.get($),K=Math.max(me,(h(U.label)+14)/2);U.chips.forEach((ae,J)=>ae.open&&Q.push({x:V+K+3+Sn(ae),y:D+te(U,U.badges.length+J),target:ae.target,near:!0}))}const ie=Math.max(0,...[...I].map($=>{const V=R.get($);return V.chips.length?q($).cy+te(V,V.badges.length+V.chips.length-1)+Ht/2:0}));return{id:d,w:F,h:Math.max(xe,ie),slots:Q,members:le,draw:($,V,D)=>{for(const[U,K]of N){const ae=q(U);K.forEach((J,de)=>{if(J===null)return;const Ne=q(J);D.push({type:"edge",d:`M${$+ae.cx+(p.kind==="binary"?de===0?-6:6:0)},${V+ae.cy+me-1} L${$+Ne.cx},${V+Ne.cy-me}`,cls:"viz-edge viz-tree-edge"})})}for(const U of I){const{cx:K,cy:ae}=q(U),J=R.get(U),de=o(U),Ne=l(U)||r(u(a(U)),u(de),de!==void 0);Rt($+K,V+ae,J.label,`viz-node${Ne}`,J.title?`${a(U).c}: ${J.title}`:a(U).c,D);const $e=Math.max(me,(h(J.label)+14)/2);J.badges.forEach((Le,Me)=>D.push({type:"text",x:$+K+$e+3,y:V+ae+te(J,Me),text:Le,cls:"viz-badge",font:"small",anchor:"start"})),J.chips.forEach((Le,Me)=>pi(Le,$+K+$e+3,V+ae+te(J,J.badges.length+Me),D))}}}}function oo(d,p){const f=a(d).c,S=[],I=new Map;let N=d;for(;N!==null&&S.length<rn;){S.push(N),I.set(N,S.length-1);const D=M(a(N),p.next),U=ue(D)?D.r:null;N=U!==null&&a(U)?.c===f&&!I.has(U)&&!Te.has(U)?U:null}for(const D of S)Te.set(D,d);const A=new Set([p.next,...p.prev?[p.prev]:[]]),O=S.map(D=>mi(a(D),A,D));S.forEach((D,U)=>O[U].raw!==null&&St.set(D,O[U].raw));const H=Math.max(dt,...O.map(D=>h(D.label)+12)),R=16,C=Math.max(H+R+(p.prev?R:0),...O.flatMap(D=>D.chips.map(U=>Sn(U)-Yn+8))),Z=O.some(D=>D.badges.length),te=Math.max(0,...O.map(D=>D.chips.length)),ne=B+6+(Z?Rn:0)+te*(Ht+2)+(te?2:0),pe=(D,U)=>B+6+4+D.badges.length*Rn+U*(Ht+2)+Ht/2,W=ne+(p.prev?26:18),se=Math.min(Zn,S.length),z=D=>({x:D%Zn*(C+Yn),y:Math.floor(D/Zn)*W}),j=Math.ceil(S.length/Zn),F=M(a(S[S.length-1]),p.next)===null,xe=se*(C+Yn)-Yn+(F?30:0),q=(j-1)*W+ne,le=new Map(S.map((D,U)=>[D,{...z(U),w:C,h:B+6,below:U>0}])),Q=[],ie=C-R/2,$=R/2,V=p.prev?R:0;return S.forEach((D,U)=>{const K=z(U),ae=a(D),J=M(ae,p.next);if(ue(J)&&!(U+1<S.length&&S[U+1]===J.r)&&!I.has(J.r)&&Q.push({x:K.x+ie,y:K.y+(B+6)/2,target:J.r}),p.prev){const de=M(ae,p.prev);ue(de)&&!I.has(de.r)&&Q.push({x:K.x+$,y:K.y+(B+6)/2,target:de.r})}for(const de of O[U].arrows)ue(de)&&Q.push({x:K.x+V+H/2,y:K.y+B+6,target:de.r});O[U].chips.forEach((de,Ne)=>de.open&&Q.push({x:K.x+2+Sn(de),y:K.y+pe(O[U],Ne),target:de.target,near:!0}))}),{id:d,w:Math.max(xe,C),h:q,slots:Q,members:le,draw:(D,U,K)=>{const ae=[];S.forEach((J,de)=>{const Ne=z(de),$e=D+Ne.x,Le=U+Ne.y,Me=B+6,ut=a(J),Ft=o(J),en=l(J)||r(u(ut),u(Ft),Ft!==void 0);K.push({type:"rect",x:$e,y:Le,w:C,h:Me,cls:`viz-box${en}`,title:ut.c}),p.prev&&K.push({type:"rect",x:$e+R,y:Le,w:0,h:Me,cls:"viz-vline"}),K.push({type:"rect",x:$e+C-R,y:Le,w:0,h:Me,cls:"viz-vline"}),K.push({type:"text",x:$e+V+H/2,y:Le+Me/2,text:O[de].label,cls:"viz-value",font:"mono",anchor:"middle",title:O[de].title}),O[de].badges.forEach((Ge,De)=>K.push({type:"text",x:$e+C/2,y:Le+Me+7+De*Rn,text:Ge,cls:"viz-badge",font:"small",anchor:"middle"})),O[de].chips.forEach((Ge,De)=>pi(Ge,$e+2,Le+pe(O[de],De),K));const tn=M(ut,p.next);if(tn==null)K.push({type:"text",x:$e+ie,y:Le+Me/2,text:"/",cls:"viz-null",font:"mono",anchor:"middle",title:"null"}),de===S.length-1&&K.push({type:"text",x:$e+C+6,y:Le+Me/2,text:"null",cls:"viz-null",font:"small"});else{K.push({type:"dot",x:$e+ie,y:Le+Me/2,cls:"viz-dot"});const Ge=ue(tn)?I.get(tn.r):void 0;if(Ge!==void 0){const De=z(Ge),vt=$e+ie,Ct=Le+Me/2;if(Ge===de+1&&De.y===Ne.y)ae.push({type:"edge",d:`M${vt},${Ct} L${D+De.x},${Ct}`,cls:"viz-edge"});else if(Ge===de+1){const Pt=U+De.y+Me/2,_t=Le+Me+(W-Me)/2;ae.push({type:"edge",d:`M${vt},${Ct} C${vt+24},${Ct} ${vt+24},${_t} ${vt},${_t} L${D+De.x+10},${_t} C${D+De.x-18},${_t} ${D+De.x-18},${Pt} ${D+De.x},${Pt}`,cls:"viz-edge"})}else{const Pt=D+De.x+C/2,_t=U+De.y,Tn=Math.min(Le,_t)-22;ae.push({type:"edge",d:`M${vt},${Ct} C${vt+30},${Ct} ${vt+30},${Tn} ${(vt+Pt)/2},${Tn} S${Pt},${_t-16} ${Pt},${_t}`,cls:"viz-edge viz-edge-back"})}}}if(p.prev){const Ge=M(ut,p.prev);if(Ge==null)K.push({type:"text",x:$e+$,y:Le+Me/2,text:"/",cls:"viz-null",font:"mono",anchor:"middle",title:"null"});else{K.push({type:"dot",x:$e+$,y:Le+Me/2,cls:"viz-dot"});const De=ue(Ge)?I.get(Ge.r):void 0;if(De!==void 0){const vt=z(De),Ct=$e+$,Pt=Le+Me/2,_t=D+vt.x+C-6,Tn=U+vt.y+Me,Mi=Math.max(Pt,Tn)+14;ae.push({type:"edge",d:`M${Ct},${Pt} C${Ct},${Mi} ${_t},${Mi} ${_t},${Tn}`,cls:"viz-edge viz-edge-prev"})}}}}),K.push(...ae)}}}const xt=[],It=[],gi=(d,p)=>d.name??`#${p+1}`;e.frames?(e.frames.forEach((d,p)=>{It.push({head:d.name?`${d.name}()`:"global"});const f=t?.frames?.[p]?.name===d.name?t.frames[p].vals:[];d.vals.forEach((S,I)=>It.push({entry:S,label:gi(S,I),before:f.find(N=>N.name===S.name)}))}),e.event==="return"&&It.push({entry:{name:"return",v:e.ret??null},label:"↩ return",ret:!0})):e.vals.forEach((d,p)=>{if(("at"in d||"cell"in d||"range"in d)&&!he.includes(d)||"node"in d||"watch"in d||"check"in d)return;const f=t?.vals[p];It.push({entry:d,label:gi(d,p),before:f&&f.name===d.name?f:void 0})});const xi=It.filter(d=>"entry"in d),yi=d=>"at"in d?d.at.map(p=>`${p.name??"?"} = ${p.i}`).join(", "):"cell"in d?`${d.cell.label?`${d.cell.label} = `:""}(${d.cell.r}, ${d.cell.c})`:"range"in d?`${d.range.label&&d.range.label!==`${d.range.lo}..${d.range.hi}`?`${d.range.label} = `:""}[${d.range.lo}..${d.range.hi}]`:"node"in d||"watch"in d||"check"in d||ue(d.v)?"":ht(d.v),bn=Math.max(0,...xi.map(d=>h(d.label,"label")),...It.map(d=>"head"in d?h(d.head,"label")-30:0),...Ee.map(d=>h(d.name??"?","label"))),_n=Math.max(20,...xi.map(({entry:d})=>"v"in d&&ue(d.v)?20:h(yi(d))+12),...Ee.map(d=>ue(d.v)?20:h(ht(d.v))+12)),cs=It.length||Ee.length?bn+_n+Pe*3:0,ro=cs?cs+ba:0,qe=new Map;let kn=0,yt=0,us=cs;const vi=d=>qe.has(d)||Te.has(d)||pt.has(d);function Ei(d,p,f,S){const I=Be(d);qe.set(d,{x:p,y:f}),us=Math.max(us,p+I.w);let N=f,A=f+I.h;if(S<2e3)for(const O of I.slots){if(vi(O.target))continue;O.near&&(N=Math.max(N,f+O.y-Ht));const H=Ei(O.target,p+I.w+ba,N,S+1);A=Math.max(A,H),N=H+Fs}return A}const Si=[],bi=(d,p)=>{const f=p*(B+4);if(yt=Math.max(yt,f+B),"head"in d){xt.push({type:"rect",x:Pe,y:f+B-2,w:bn+_n+Pe,h:0,cls:"viz-line"}),xt.push({type:"text",x:Pe,y:f+B/2,text:d.head,cls:"viz-frame",font:"label"});return}const{entry:S,label:I,before:N}=d,A=t&&N&&"v"in S&&"v"in N&&!ue(S.v)?r(S.v,N.v,!0):t&&e.frames&&!N&&!d.ret?" viz-changed":"";if(xt.push({type:"text",x:Pe,y:f+B/2,text:I,cls:d.ret?"viz-name viz-return":d.node?"viz-name viz-node-name":"viz-name",font:"label",title:d.node?`SeisViz.node(${I})`:I}),xt.push({type:"rect",x:Pe*2+bn,y:f,w:_n,h:B,cls:`viz-var${A}`,title:"v"in S?Bs(S.v):void 0}),"v"in S&&ue(S.v)){const O=Pe*2+bn+_n/2;xt.push({type:"dot",x:O,y:f+B/2,cls:"viz-dot"}),Si.push({x:O,y:f+B/2,target:S.v.r}),vi(S.v.r)||(kn=Math.max(kn,f),kn=Ei(S.v.r,ro,kn,0)+Fs*1.5)}else{const O="v"in S?S.v:null;xt.push({type:"text",x:Pe*2+bn+_n/2,y:f+B/2,text:yi(S),cls:"at"in S||"cell"in S||"range"in S?"viz-mark":O===null?"viz-null":"viz-value",font:"mono",anchor:"middle"})}};It.forEach(bi);const lo=new Set([...St.entries()].filter(([d])=>Te.has(d)&&qe.has(Te.get(d))).map(([,d])=>d)),_i=Ee.filter(d=>ue(d.v)?!qe.has(d.v.r)&&!(Te.has(d.v.r)&&qe.has(Te.get(d.v.r))):!Ve(d.v)||!(lo.has(d.v.v)||jt.has(d.v.v)));_i.forEach((d,p)=>{const f={entry:{name:d.name,v:d.v},label:d.name??"?",node:!0};It.push(f),bi(f,It.length-1)}),yt=Math.max(yt,kn-Fs*1.5);for(const[d,p]of qe)Be(d).draw(p.x,p.y,xt);const wn=[];let Un=0;const ds=(d,p,f)=>{if(xt.push({type:"rect",x:d.x-Fe,y:d.y-Fe,w:d.w+2*Fe,h:d.h+2*Fe,r:p?d.h/2+Fe:6,cls:"viz-node-mark",title:f.join(", ")}),!f.length)return;const S=f.join(", "),I=h(S,"small")+10,N=d.y-Fe-3-mn;wn.push({type:"rect",x:d.x+d.w/2-I/2,y:N,w:I,h:mn,r:4,cls:"viz-node-tag-bg"}),wn.push({type:"text",x:d.x+d.w/2,y:N+mn/2,text:S,cls:"viz-node-tag",font:"small",anchor:"middle"}),Un=Math.min(Un,N)},Ut=d=>{const p=Te.get(d);if(p!==void 0&&qe.has(p)){const S=Be(p).members?.get(d),I=qe.get(p);if(S)return{...S,x:I.x+S.x,y:I.y+S.y}}const f=qe.get(d);return f?{x:f.x,y:f.y,w:Be(d).w,h:Be(d).h}:null},co=new Set(_i.flatMap(d=>ue(d.v)?[d.v.r]:[]));for(const[d,p]of ke){const f=Ut(d);f&&ds(f,!!f.node,co.has(d)?[]:p)}if(tt.size){for(const[d,p]of St){const f=tt.get(p);if(!f||ke.has(d))continue;const S=Ut(d);S&&Te.has(d)&&ds(S,!!S.node,f)}for(const d of zt){const p=tt.get(d.label);p&&ds({x:d.cx-d.half,y:d.cy-me,w:2*d.half,h:2*me},!0,p)}}for(const[d,p]of ft){const f=Ut(d);if(!f)continue;xt.push({type:"rect",x:f.x-Fe,y:f.y-Fe,w:f.w+2*Fe,h:f.h+2*Fe,r:f.node?f.h/2+Fe:6,cls:"viz-check-bad",title:p});const S=h(p,"small")+10,I=f.y+f.h+Fe+2;wn.push({type:"rect",x:f.x+f.w/2-S/2,y:I,w:S,h:mn,r:4,cls:"viz-check-tag-bg"}),wn.push({type:"text",x:f.x+f.w/2,y:I+mn/2,text:p,cls:"viz-check-tag",font:"small",anchor:"middle"}),yt=Math.max(yt,I+mn)}const hs=d=>{const p=Te.get(d);if(p!==void 0&&qe.has(p)){const S=Be(p).members?.get(d),I=qe.get(p);if(S)return{...S,x:I.x+S.x,y:I.y+S.y}}const f=qe.get(d);return f?{x:f.x,y:f.y,w:Be(d).w,h:Be(d).h}:null},Mn=[];let fs=0;const ps=(d,p,f,S="viz-edge")=>{const I=hs(f);if(I)if(I.below){const N=I.x+I.w/2,A=I.y+I.h,O=Math.max(p,A)+26;Mn.push({type:"edge",d:`M${d},${p} C${d+40},${O} ${N},${O+6} ${N},${A}`,cls:S}),fs=Math.max(fs,O+8)}else if(I.x>d+8){const N=I.node?I.y+I.h/2:I.y+Math.min(I.h/2,Zt/2+2),A=I.x,O=Math.max(18,(A-d)/2);Mn.push({type:"edge",d:`M${d},${p} C${d+O},${p} ${A-O},${N} ${A},${N}`,cls:S})}else if(I.y>p+12){const N=I.x+Math.min(I.w/2,16);Mn.push({type:"edge",d:`M${d},${p} C${d},${(p+I.y)/2} ${N},${(p+I.y)/2} ${N},${I.y}`,cls:S})}else{const N=I.x+Math.min(16,I.w/2),A=I.y-2,O=Math.min(p,A)-26;Mn.push({type:"edge",d:`M${d},${p} C${d+36},${p} ${d+36},${O} ${(d+N)/2},${O} S${N},${A-18} ${N},${A}`,cls:`${S} viz-edge-back`})}};for(const d of Si)ps(d.x,d.y,d.target);for(const[d,p]of qe)for(const f of Be(d).slots)ps(p.x+f.x,p.y+f.y,f.target);if(s.ghosts&&t){let d=0;for(const[p,f]of Object.entries(i)){const S=t.objs[p];if(!S||f.k!=="obj"||S.k!=="obj"||d>=60)continue;const I=Number(p),N=hs(I);if(N)for(const A of u(S)){if(!ue(A[1]))continue;const O=u(f).find(C=>C[0]===A[0]);if(!O||ue(O[1])&&O[1].r===A[1].r||A[1].r===I||!hs(A[1].r))continue;const H=N.node?N.x+N.w/2:N.x+N.w,R=N.node?N.y+N.h:N.y+Math.min(N.h/2,Zt/2+2);ps(H,R,A[1].r,"viz-edge viz-ghost"),d++}}}const ki=[];if(e.visited?.length){const d=new Set,p=new Set;for(const S of e.visited)ue(S)?d.add(S.r):Ve(S)&&p.add(S.v);const f=(S,I,N)=>ki.push({type:"rect",x:S.x-2,y:S.y-2,w:S.w+4,h:S.h+4,r:I?S.h/2+2:5,cls:"viz-visited",title:N});for(const S of d){const I=Ut(S);I&&f(I,!!I.node,"visited")}if(p.size){for(const[S,I]of St){if(!p.has(I)||d.has(S)||!Te.has(S))continue;const N=Ut(S);N&&f(N,!!N.node,"visited")}for(const S of zt)p.has(S.label)&&f({x:S.cx-S.half,y:S.cy-me,w:2*S.half,h:2*me},!0,"visited")}}const uo=new Set(mt.map(d=>d.type==="rect"?d.link:void 0).filter(d=>!!d)),In=[];for(const d of uo)if(d.startsWith("r:")){const p=Number(d.slice(2)),f=Ut(p);f&&In.push({type:"rect",x:f.x-3,y:f.y-3,w:f.w+6,h:f.h+6,r:f.node?f.h/2+3:5,cls:"viz-link-zone viz-link-node",link:d})}else{const p=d.slice(2);for(const[f,S]of St){if(S!==p||!Te.has(f))continue;const I=Ut(f);I&&In.push({type:"rect",x:I.x-3,y:I.y-3,w:I.w+6,h:I.h+6,r:I.node?I.h/2+3:5,cls:"viz-link-zone viz-link-node",link:d})}for(const f of zt)f.label===p&&In.push({type:"rect",x:f.cx-f.half-3,y:f.cy-me-3,w:2*f.half+6,h:2*me+6,r:me+3,cls:"viz-link-zone viz-link-node",link:d})}const ho=new Set(In.map(d=>d.type==="rect"?d.link:"")),fo=[...mt.filter(d=>d.type==="rect"&&ho.has(d.link)),...In],wi=[];if(s.selected!==void 0&&s.selected!==null){const d=Ut(s.selected);d&&wi.push({type:"rect",x:d.x-Fe-2,y:d.y-Fe-2,w:d.w+2*Fe+4,h:d.h+2*Fe+4,r:d.node?d.h/2+Fe+2:8,cls:"viz-selected"})}const Fn=[];for(const[d,p]of qe){const f=Be(d);Fn.push({id:d,x:p.x,y:p.y,w:f.w,h:f.h});for(const[S,I]of f.members??[])Fn.push({id:S,x:p.x+I.x,y:p.y+I.y,w:I.w,h:I.h})}for(const[d,p]of qe)yt=Math.max(yt,p.y+Be(d).h);if(yt=Math.max(yt,fs),xt.push(...ki,...wi,...Mn,...wn,...fo),Un<0){const d=-Un+2;for(const p of xt)p.type==="edge"?p.d=p.d.replace(/(-?[\d.]+),(-?[\d.]+)/g,(f,S,I)=>`${S},${Number(I)+d}`):p.y+=d;for(const p of Fn)p.y+=d;yt+=d}return{w:Math.ceil(us+Pe),h:Math.ceil(yt+Pe),shapes:xt,objects:Fn}}const wa=100,zr=["info","element","elem","data","value","val","item","key","content","name"],rs=e=>typeof e=="object"&&e!==null&&typeof e.r=="number",Xn=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function qs(e,t){const n=e.objs[String(t)];if(!n)return`#${t}`;if(n.k!=="obj")return`${n.c} (${n.n??(Array.isArray(n.e)?n.e.length:0)})`;if(n.s!==void 0)return`${n.c} ${Ma(n.s,30)}`;const s=n.f??[],i=s.find(a=>zr.includes(a[0].toLowerCase())&&!rs(a[1]))??s.find(a=>!rs(a[1])&&a[1]!==null);return i?`${n.c} ${Ma(ht(i[1],!0),30)}`:n.c}const Ma=(e,t)=>e.length>t?`${e.slice(0,t-1)}…`:e;function Or(e,t,n,s){const i=n[n.length-1].id,a=e.objs[String(i)],o=t?.objs[String(i)],l=b("nav",{class:"viz-insp-crumbs","data-insp-crumbs":""},n.map((u,h)=>{const g=h===0?qs(e,u.id):u.via??"?",_=h===n.length-1;return[h>0?b("span",{class:"viz-insp-sep"},"›"):null,_?b("span",{class:"viz-insp-crumb-now"},g):b("button",{type:"button",class:"viz-insp-crumb","data-insp-crumb":String(h),onclick:()=>s.go(n.slice(0,h+1))},g)]}).flat()),r=b("div",{class:"viz-insp-head"},b("span",{class:"viz-insp-title","data-insp-title":""},a?a.c:k("VIZ_INSPECT")),b("button",{type:"button",class:"viz-insp-close","data-action":"viz-inspect-close",title:k("VIZ_INSPECT_CLOSE"),"aria-label":k("VIZ_INSPECT_CLOSE"),onclick:s.close},"×")),c=a?Rr(e,a,o,(u,h)=>s.go([...n,{id:h,via:u}])):b("p",{class:"text-xs text-muted-foreground","data-insp-gone":""},k("VIZ_INSPECT_GONE"));return b("div",{class:"viz-inspector","data-viz-inspector":String(i),role:"dialog","aria-label":k("VIZ_INSPECT")},r,n.length>1?l:null,c,a&&t?b("p",{class:"viz-insp-hint"},k("VIZ_INSPECT_HINT")):null)}function Rr(e,t,n,s){const i=(r,c)=>{if(rs(r)){const u=r.r;return b("button",{type:"button",class:"viz-insp-ref","data-insp-ref":c,title:k("VIZ_INSPECT_OPEN"),onclick:()=>s(c,u)},`${qs(e,u)} ›`)}return b("span",{class:r==null?"viz-insp-null":"viz-insp-value"},ht(r,!0))},a=(r,c,u,h)=>b("tr",{class:u?"viz-insp-changed":"","data-insp-row":r},b("th",{scope:"row",title:h?`${h} ${r}`:r},r),b("td",null,c));let o=[],l=0;if(t.k==="obj")o=(t.f??[]).map(([r,c,u])=>{const h=n?.f?.find(g=>g[0]===r);return a(r,i(c,r),!!n&&!!h&&!Xn(h[1],c),u)});else if(t.k==="map"){const r=Array.isArray(t.e)?t.e:[];o=r.slice(0,wa).map(([c,u])=>{const h=rs(c)?qs(e,c.r):ht(c,!0),g=n?.e?.find(_=>Xn(_[0],c));return a(h,i(u,`[${h}]`),!!n&&(!g||!Xn(g[1],u)))}),l=(t.n??r.length)-o.length}else{const r=Array.isArray(t.e)?t.e:[],c=n?.e??[];o=r.slice(0,wa).map((u,h)=>a(`[${h}]`,i(u,`[${h}]`),!!n&&(h>=c.length||!Xn(c[h],u)))),l=(t.n??r.length)-o.length}return b("div",{class:"viz-insp-body"},o.length?b("table",{class:"viz-insp-table"},b("tbody",null,o)):b("p",{class:"text-xs text-muted-foreground"},t.k==="obj"?k("VIZ_INSPECT_NO_FIELDS"):k("VIZ_INSPECT_EMPTY")),l>0?b("p",{class:"text-xs text-muted-foreground"},k("VIZ_INSPECT_MORE",{n:l})):null)}function Cr(e,t,n,s){const i=n==="later"?k("VIZ_INSPECT_NOT_YET"):n==="running"?k("VIZ_INSPECT_RUNNING"):os(e),a=b("table",{class:"viz-insp-table"},b("tbody",null,e.args.map(([o,l])=>b("tr",{"data-insp-row":o},b("th",{scope:"row"},o),b("td",null,b("span",{class:"viz-insp-value"},l)))),b("tr",{"data-insp-row":"result"},b("th",{scope:"row"},k("VIZ_INSPECT_RESULT")),b("td",null,b("span",{class:e.err!==void 0?"viz-insp-error":"viz-insp-value"},i||"—"))),b("tr",null,b("th",{scope:"row"},k("VIZ_INSPECT_LINE")),b("td",null,String(e.line))),b("tr",null,b("th",{scope:"row"},k("VIZ_INSPECT_DEPTH")),b("td",null,String(t.depth))),b("tr",{"data-insp-row":"same"},b("th",{scope:"row"},k("VIZ_INSPECT_SAME")),b("td",null,t.same>1?`×${t.same}`:"1")),b("tr",{"data-insp-row":"inside"},b("th",{scope:"row"},k("VIZ_INSPECT_INSIDE")),b("td",null,String(t.inside)))));return b("div",{class:"viz-inspector","data-viz-inspector":`call:${e.id}`,role:"dialog","aria-label":k("VIZ_INSPECT")},b("div",{class:"viz-insp-head"},b("span",{class:"viz-insp-title","data-insp-title":""},`${e.fn}()`),b("button",{type:"button",class:"viz-insp-close","data-action":"viz-inspect-close",title:k("VIZ_INSPECT_CLOSE"),"aria-label":k("VIZ_INSPECT_CLOSE"),onclick:s.close},"×")),b("div",{class:"viz-insp-body"},a),t.inside>0||t.folded?b("button",{type:"button",class:we.small,"data-action":"trace-fold",onclick:s.fold},k(t.folded?"VIZ_INSPECT_UNFOLD":"VIZ_INSPECT_FOLD",{n:t.inside})):null)}const fi="http://www.w3.org/2000/svg";let Pr=0;const Dr={mono:"12px",label:"12px",small:"10.5px"};function Za(){const e=document.createElement("canvas").getContext("2d"),t=getComputedStyle(document.documentElement),n=`${t.getPropertyValue("--font-mono").trim()||"ui-monospace"}, ui-monospace, monospace`,s=`${t.getPropertyValue("--font-sans").trim()||"system-ui"}, ui-sans-serif, system-ui, sans-serif`,i=new Map;return(a,o)=>{const l=`${o}\0${a}`;let r=i.get(l);return r===void 0&&(e?(e.font=`${o==="label"?"600 ":""}${Dr[o]} ${o==="mono"?n:s}`,r=e.measureText(a).width):r=a.length*(o==="small"?6:7.4),i.set(l,r)),r}}function kt(e,t){const n=document.createElementNS(fi,e);for(const[s,i]of Object.entries(t))n.setAttribute(s,String(i));return n}const Ks=(e,t)=>{if(t){const n=document.createElementNS(fi,"title");n.textContent=t,e.appendChild(n)}return e},Yt=34,jr=["fill","fill-opacity","stroke","stroke-width","stroke-dasharray","stroke-opacity","opacity","font-family","font-size","font-weight","font-style","display","visibility","paint-order","dominant-baseline"];function Vr(e,t){const n=e.cloneNode(!0),s=[e,...e.querySelectorAll("*")],i=[n,...n.querySelectorAll("*")];s.forEach((u,h)=>{if(u.tagName==="title"||u.tagName==="defs"||u.tagName==="marker")return;const g=getComputedStyle(u);i[h].setAttribute("style",jr.map(_=>`${_}:${g.getPropertyValue(_)}`).join(";")),i[h].removeAttribute("class")}),n.querySelectorAll("marker path").forEach(u=>u.setAttribute("style",`fill:${getComputedStyle(e.querySelector("marker path")??e).getPropertyValue("fill")}`)),n.querySelectorAll("title").forEach(u=>u.remove());const[a,o,l,r]=(e.getAttribute("viewBox")??"0 0 100 100").split(" ").map(Number);n.setAttribute("xmlns",fi),n.setAttribute("width",String(l)),n.setAttribute("height",String(r)),n.removeAttribute("data-viz-svg");const c=kt("rect",{x:a,y:o,width:l,height:r,style:`fill:${t&&t!=="rgba(0, 0, 0, 0)"?t:"#ffffff"}`});return n.insertBefore(c,n.firstChild),{text:new XMLSerializer().serializeToString(n),w:l,h:r}}function Ia(e,t){const n=kt("svg",{class:"viz-svg",viewBox:`0 ${-Yt} ${Math.max(e.w,40)} ${e.h+Yt}`,role:"img","data-viz-svg":""}),s=kt("defs",{}),i=kt("marker",{id:t,viewBox:"0 0 10 10",refX:9,refY:5,markerWidth:7,markerHeight:7,orient:"auto-start-reverse"});i.appendChild(kt("path",{d:"M0,0 L10,5 L0,10 z",class:"viz-arrowhead"})),s.appendChild(i),n.appendChild(s);for(const a of e.shapes)if(a.type==="rect")a.w===0||a.h===0?n.appendChild(kt("line",{x1:a.x,y1:a.y,x2:a.x+a.w,y2:a.y+a.h,class:a.cls})):n.appendChild(Ks(kt("rect",{x:a.x,y:a.y,width:a.w,height:a.h,class:a.cls,...a.r?{rx:a.r,ry:a.r,style:`rx: ${a.r}px; ry: ${a.r}px`}:{},...a.link?{"data-link":a.link}:{},...a.call!==void 0?{"data-call":a.call}:{},...a.toggle?{"data-viz-toggle":a.toggle}:{}}),a.title));else if(a.type==="circle")n.appendChild(Ks(kt("circle",{cx:a.x,cy:a.y,r:a.r,class:a.cls}),a.title));else if(a.type==="text"){const o=kt("text",{x:a.x,y:a.y,class:`${a.cls} f-${a.font}`,"text-anchor":a.anchor??"start",...a.call!==void 0?{"data-call":a.call}:{},...a.toggle?{"data-viz-toggle":a.toggle}:{}});o.textContent=a.text,n.appendChild(Ks(o,a.title))}else a.type==="dot"?n.appendChild(kt("circle",{cx:a.x,cy:a.y,r:3.5,class:a.cls})):n.appendChild(kt("path",{d:a.d,class:a.cls,...a.arrow===!1?{}:{"marker-end":`url(#${t})`}}));return n}function Js(e){if(!e?.length)return null;const t=a=>a.kind==="no_public"||a.kind==="trace_skipped",n=e.filter(a=>!t(a)),s=e.filter(t),i=a=>b("li",null,k(`CODE_JAVA_NOTE_${a.kind.toUpperCase()}`,{name:a.text}));return b("div",{class:"space-y-2","data-java-notes":""},n.length?as("error",k("CODE_JAVA_FIXED"),b("div",{class:"space-y-1 text-sm text-foreground"},b("ul",{class:"list-disc pl-5 space-y-0.5"},n.map(i)),b("p",{class:"text-xs text-muted-foreground"},k("CODE_JAVA_FIXED_MOODLE"))),{"data-java-fixed":""}):null,s.length?as("error",k("CODE_JAVA_HINT"),b("ul",{class:"list-disc pl-5 space-y-0.5 text-sm text-foreground"},s.map(i)),{"data-java-hint":""}):null)}function Al(){return b("details",{class:"rounded-md border border-border bg-muted/40 px-3 py-2","data-viz-help":""},b("summary",{class:"cursor-pointer text-xs font-medium text-foreground select-none"},k("VIZ_HELP_TITLE")),b("div",{class:"space-y-2 pt-2 text-xs text-muted-foreground"},b("p",null,k("VIZ_HELP_TEXT")),Xt("SeisViz.show(tree);                      // "+k("VIZ_HELP_EX1")+`
SeisViz.show("after insert", list, n);   // `+k("VIZ_HELP_EX2")+`
SeisViz.show(arr, SeisViz.at(lo, hi));    // `+k("VIZ_HELP_EX3")+`
SeisViz.show(dp, SeisViz.cell(i, j));     // `+k("VIZ_HELP_EX4")+`
SeisViz.show(root, SeisViz.node(curr, prev));  // `+k("VIZ_HELP_EX5")+`
SeisViz.show(arr, SeisViz.range(lo, hi));  // `+k("VIZ_HELP_EX6")+`
SeisViz.show(tree, SeisViz.watch("balance", bf));  // `+k("VIZ_HELP_EX7")+`
SeisViz.visit(node);                      // `+k("VIZ_HELP_EX8")+`
SeisViz.emit(node.value);                 // `+k("VIZ_HELP_EX9")+`
SeisViz.showIf(i == n - 1, arr);          // `+k("VIZ_HELP_EX10")+`
SeisViz.show(root, SeisViz.checkBST(root));  // `+k("VIZ_HELP_EX11")+`
SeisViz.simulate(arr, "merge-sort");      // `+k("VIZ_HELP_EX12")),b("p",null,k("VIZ_HELP_PYTHON")),b("p",null,k("VIZ_HELP_CPP")),Xt(`struct Node {
    int val;
    Node* next;
    SEIS_FIELDS(val, next);   // `+k("VIZ_HELP_CPP_EX1")+`
};
...
SeisViz::show(head, v, SeisViz::at(i));`),b("p",null,k("VIZ_HELP_TRACE")),Xt(`@SeisTrace
static int fib(int n) { … }        // Java

@SeisTrace
def fib(n): …                       # Python

long fib(int n) {                   // C++
    SEIS_TRACE(n);
    …
}`),b("p",null,k("VIZ_HELP_TIME")),Xt(`@SeisTime
static void sorting(int n) {
    int[] a = SeisTime.randomArray(n);   // `+k("VIZ_HELP_TIME_EX1")+`
    SeisTime.start();                    // `+k("VIZ_HELP_TIME_EX2")+`
    bubbleSort(a);                       // `+k("VIZ_HELP_TIME_EX3")+`
}

@SeisTime
def sorting(n):
    a = SeisTime.random_list(n)
    SeisTime.start()
    bubble_sort(a)`),b("p",null,k("VIZ_HELP_THREADS")),b("p",null,k("VIZ_HELP_LIMITS"))))}function Hr(e,t,n){const s=e.snapshots,i=e.steps??[],a=e.calls??[],o=e.timings??[],l=e.threads?.events.length?e.threads:null,r=e.streams?.pipelines.length?e.streams:null,c=e.sims??[],u=t&&t.status!=="ok",h=t?b("p",{class:`text-sm font-semibold ${u?"cr-text-error":"text-muted-foreground"}`,"data-run-status":t.status},`${k(`CODE_STATUS_${t.status==="ok"?"FINISHED":t.status.toUpperCase()}`)} · ${t.timeMs} ms`):null,g=t?.stderr?b("div",{"data-viz-stderr":""},b("p",{class:we.hint},k("CODE_STDERR")),Xt(t.stderr)):null;if(!s.length&&!i.length&&!a.length&&!o.length&&!l&&!r&&!c.length)return b("section",{class:`${we.card} p-4 space-y-3`,"data-viz":"empty"},b("p",{class:"text-sm font-semibold text-foreground"},k("VIZ_TITLE")),b("p",{class:"text-sm text-muted-foreground","data-viz-empty":""},e.full?k("VIZ_FULL"):k("VIZ_NONE")),h,t?b("div",null,b("p",{class:we.hint},k("CODE_OUTPUT")),Xt(t.stdout)):null,g);const _=[];c.length&&!s.length&&_.push({key:"sims",label:k("VIZ_TAB_SIMS",{n:c.length}),pane:Ta(c,t,n)}),s.length&&_.push({key:"snapshots",label:k("VIZ_TAB_SNAPSHOTS",{n:s.length}),pane:En(ei(s,"snapshots",e),t,n)}),a.length&&_.push({key:"calls",label:k("VIZ_TAB_CALLS",{n:a.length}),pane:En(Fr(a,e),t,n)}),i.length&&_.push({key:"steps",label:k("VIZ_TAB_STEPS",{n:i.length}),pane:En(ei(i,"steps",e),t,n)}),l&&_.push({key:"threads",label:k("VIZ_TAB_THREADS",{n:l.threads.length}),pane:En(Br(l,t),t,n)}),r&&_.push({key:"streams",label:k("VIZ_TAB_STREAMS",{n:r.pipelines.length}),pane:Kr(r,t,n)}),o.length&&_.push({key:"timing",label:k("VIZ_TAB_TIMING"),pane:ur(o)}),c.length&&s.length&&_.push({key:"sims",label:k("VIZ_TAB_SIMS",{n:c.length}),pane:Ta(c,t,n)});const E=_.length>1?b("div",{class:"flex flex-wrap gap-1 border-b border-border",role:"tablist","data-viz-tabs":""}):null,M=L=>{for(const P of _)P.pane.hidden=P.key!==L;E?.querySelectorAll("[data-viz-tab]").forEach(P=>{const Y=P.dataset.vizTab===L;P.setAttribute("aria-selected",String(Y)),P.className=`-mb-px px-3 py-1.5 text-sm border-b-2 ${Y?"border-primary text-foreground font-semibold":"border-transparent text-muted-foreground hover:text-foreground"}`})};for(const L of _)E?.append(b("button",{type:"button",role:"tab","data-viz-tab":L.key,onclick:()=>{M(L.key),w.classList.contains("viz-present")&&x(!0)}},L.label));M(_[0].key);const x=L=>w.querySelectorAll("[data-viz-pane]").forEach(P=>P.dispatchEvent(new CustomEvent("viz-present",{detail:L}))),v=L=>{w.classList.contains("viz-present")!==L&&(w.classList.toggle("viz-present",L),y.style.display=L?"none":"",T.style.display=L?"":"none",L?(w.requestFullscreen?.().catch(()=>{}),document.addEventListener("keydown",m),requestAnimationFrame(()=>{x(!0),w.querySelector("[data-viz-pane]:not([hidden]) [data-viz-canvas]")?.focus()})):(document.removeEventListener("keydown",m),document.fullscreenElement===w&&document.exitFullscreen?.().catch(()=>{}),x(!1)))},m=L=>{L.key==="Escape"&&!L.defaultPrevented&&v(!1)},y=b("button",{type:"button",class:we.small,"data-action":"viz-present",title:k("VIZ_PRESENT_HINT"),onclick:()=>v(!0)},`⛶ ${k("VIZ_PRESENT")}`),T=b("button",{type:"button",class:we.small,"data-action":"viz-present-exit",style:"display: none",onclick:()=>v(!1)},k("VIZ_PRESENT_EXIT")),w=b("section",{class:`${we.card} p-4 space-y-3`,"data-viz":String(s.length||i.length||a.length||o.length||l?.events.length||r?.pipelines.length||c.length||0),"data-viz-steps":String(i.length),"data-viz-calls":String(a.length),"data-viz-timings":String(o.length)},b("div",{class:"flex flex-wrap items-center justify-between gap-2"},b("p",{class:"text-sm font-semibold text-foreground"},k("VIZ_TITLE")),b("div",{class:"flex gap-2"},y,T)),E,..._.map(L=>L.pane),h,g);return document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&w.classList.contains("viz-present")&&w.isConnected&&v(!1)}),w}function Ur(e){const t=[],n=s=>t[s]??=JSON.stringify([e[s].vals,e[s].objs,e[s].visited??null,e[s].emitted??null]);return s=>s===0||n(s)!==n(s-1)}function ei(e,t,n){const s=t==="steps",i=new Set;let a=null,o=[],l=()=>{};const r=(x,v,m)=>k(v==="tree"?"VIZ_CHIP_TREE":"VIZ_CHIP_LIST",{field:x,n:m});let c=!0;const u=x=>{const v=b("button",{type:"button",class:`${we.small} viz-toggle viz-toggle-on`,"data-action":"viz-ghosts","aria-pressed":"true",title:k("VIZ_GHOSTS_HINT"),onclick:()=>{c=!c,v.setAttribute("aria-pressed",String(c)),v.classList.toggle("viz-toggle-on",c),x()}},k("VIZ_GHOSTS"));return v},h=x=>x.vals.flatMap(v=>"watch"in v?[v.watch]:[]),g=!s&&e.some(x=>h(x).length>0||x.vals.some(v=>"check"in v)),_=!s&&e.some(x=>x.emitted?.length);return{...s?{}:{controls:u},...g?{above:x=>{const v=h(e[x]),m=Ga(e[x]);if(!v.length&&!m.length)return null;const y=x>0?h(e[x-1]):[],T=v.length?b("div",{class:"flex flex-wrap gap-1.5","data-viz-watches":""},v.map(w=>{const L=La(e[x],w.v),P=y.find(ce=>ce.label===w.label),Y=x>0&&(!P||La(e[x-1],P.v)!==L);return b("span",{class:`viz-watch${Y?" viz-watch-changed":""}`,"data-viz-watch":w.label},b("span",{class:"viz-watch-label"},w.label),b("span",{class:"viz-watch-value"},L))})):null;return b("div",{class:"space-y-1.5"},T,m.length?Yr(m):null)}}:{},..._?{below:x=>{const v=e[x].emitted??[],m=x>0?e[x-1].emitted?.length??0:0;return b("div",{class:"viz-emit","data-viz-emitted":String(v.length)},b("span",{class:"viz-emit-label"},k("VIZ_EMITTED")),v.length?v.map((y,T)=>b("span",{class:`viz-emit-item${T>=m?" viz-emit-new":""}`},y)):b("span",{class:"text-muted-foreground"},"—"))}}:{},kind:t,length:e.length,changed:Ur(e),counter:x=>k(s?"VIZ_STEP_COUNTER":"VIZ_COUNTER",{n:x+1,total:e.length}),caption:x=>e[x].event==="return"?k("VIZ_STEP_RETURN",{fn:e[x].fn??"",value:Xr(e[x])}):e[x].caption??"",line:x=>e[x].line,out:x=>e[x].out,scene:(x,v)=>{const m=Ar(e[x],x>0?e[x-1]:null,v,{ghosts:c,expanded:i,chipText:r,selected:a?a[a.length-1].id:null});return o=m.objects??[],m},bind:x=>l=x,click:(x,v)=>{const m=x.closest("[data-viz-toggle]")?.getAttribute("data-viz-toggle");if(m)return i.has(m)?i.delete(m):i.add(m),!0;if(!v)return!1;const y=o.filter(w=>v.x>=w.x&&v.x<=w.x+w.w&&v.y>=w.y&&v.y<=w.y+w.h);return y.length?(a=[{id:y.reduce((w,L)=>L.w*L.h<w.w*w.h?L:w).id,via:null}],!0):!1},inspector:x=>a?Or(e[x],x>0?e[x-1]:null,a,{go:v=>{a=v,l()},close:()=>{a=null,l()}}):null,escape:()=>a?(a=null,!0):!1,notes:x=>{const v=e[x],m=x===e.length-1;return[v.error?b("p",{class:"text-xs font-medium text-destructive","data-viz-error":""},k("VIZ_SNAPSHOT_ERROR",{error:v.error})):null,v.cut?b("p",{class:"text-xs text-muted-foreground","data-viz-cut":""},k("VIZ_CUT")):null,m&&!s&&n.full?b("p",{class:"text-xs text-muted-foreground","data-viz-full":""},k("VIZ_FULL")):null,m&&s&&(n.stepsCut||n.full)?b("p",{class:"text-xs text-muted-foreground","data-viz-steps-cut":""},k("VIZ_STEPS_CUT")):null]},keys:k(s?"VIZ_STEPS_KEYS":"VIZ_KEYS"),outputLabel:k(s?"VIZ_STEPS_OUTPUT":"VIZ_OUTPUT"),sliderLabel:k(s?"VIZ_STEP":"VIZ_SNAPSHOT")}}function Fr(e,t){let n=null;const s=new Set,i=x=>n??=gr(e,x,s),a=new Set(e.map(x=>x.parent));let o=null;const l=()=>{o&&(o.disabled=s.size===0)},r=()=>n?.events??[],c=e.reduce((x,v)=>x+(v.end===void 0?1:2),0);let u=null,h=()=>{};const g=new Map(e.map(x=>[x.id,x])),_=new Map;for(const x of e)for(let v=g.get(x.parent);v;v=g.get(v.parent))_.set(v.id,(_.get(v.id)??0)+1);const E=x=>{const v=r()[x];if(!v)return"";const m=v.call,y=hi(m,60);return v.end?m.err!==void 0?k("TRACE_THREW",{call:y,error:m.err}):m.none?k("TRACE_RETURNED_VOID",{call:y}):k("TRACE_RETURNED",{call:y,value:m.ret??""}):k("TRACE_CALLED",{call:y})},M=b("p",{class:"text-xs text-muted-foreground","data-trace-summary":""});return{kind:"calls",length:c,counter:x=>k("TRACE_COUNTER",{n:x+1,total:c}),caption:E,line:x=>r()[x]?.call.line??-1,out:x=>{const v=r()[x];return v?v.end?v.call.endOut??0:v.call.out:0},scene:(x,v)=>{const m=i(v);return M.textContent=k(m.repeated?"TRACE_SUMMARY_REPEATED":"TRACE_SUMMARY",{calls:e.length,depth:m.depth,repeated:m.repeated}),xr(m,x,u)},notes:x=>[x===c-1&&(t.callsCut||t.full)?b("p",{class:"text-xs text-muted-foreground","data-trace-cut":""},k("TRACE_CUT")):null],keys:`${k("TRACE_KEYS")} ${k("TRACE_KEYS_MORE")}`,outputLabel:k("VIZ_STEPS_OUTPUT"),sliderLabel:k("TRACE_EVENT"),summary:M,bind:x=>h=x,click:x=>{const v=x.closest("[data-viz-toggle]")?.getAttribute("data-viz-toggle");if(v?.startsWith("unfold:"))return s.delete(Number(v.slice(7))),n=null,l(),!0;const m=Number(x.closest("[data-call]")?.getAttribute("data-call"));return!m||!g.has(m)?!1:(u=m,!0)},inspector:x=>{const v=u===null?void 0:g.get(u);if(!v)return null;const m=r()[x],y=m?m.end?m.call.end:m.call.at:-1,T=n?.byId.get(v.id),w=v.at>y?"later":v.end===void 0||v.end>y?"running":"done";return Cr(v,{same:T?.same??1,inside:_.get(v.id)??0,depth:T?.depth??0,folded:s.has(v.id)},w,{fold:()=>{s.has(v.id)?s.delete(v.id):a.has(v.id)&&s.add(v.id),n=null,l(),h()},close:()=>{u=null,h()}})},escape:()=>u===null?!1:(u=null,!0),controls:x=>(o=b("button",{type:"button",class:we.small,"data-action":"trace-unfold",title:k("TRACE_UNFOLD_HINT"),disabled:!0,onclick:()=>{s.clear(),n=null,l(),x()}},k("TRACE_UNFOLD")),o)}}function Br(e,t){const n=E=>e.threads.find(M=>M.id===E)?.name??"?",s=E=>e.objects.find(M=>M.id===E),i=E=>s(E)?.name??"?",a=E=>{if(E.p===void 0)return"";const M=s(E.obj)?.type;return k(M==="Queue"?"TH_SIZE":M==="Pool"?"TH_QUEUED":"TH_FREE",{p:E.p})},o=E=>{const M=e.events[E],x={thread:n(M.th),obj:i(M.obj),free:a(M),n:M.n??0,other:M.text??""},v=s(M.obj)?.type;switch(M.ev){case"start":return k("TH_EV_START",{by:n(M.by),thread:n(M.th)});case"end":return k("TH_EV_END",x);case"acq":return v==="Pool"?k(M.n!==void 0&&M.n>=0?"TH_EV_WAIT_TASK":"TH_EV_WAIT_POOL",x):k(v==="Queue"?"TH_EV_WAIT_QUEUE":"TH_EV_ACQ",x);case"got":return v==="Pool"?k(M.n!==void 0&&M.n>=0?"TH_EV_GOT_TASK":"TH_EV_GOT_POOL",x):k("TH_EV_GOT",x);case"fail":return k(v==="Queue"?"TH_EV_FAIL_QUEUE":"TH_EV_FAIL",x);case"rel":return k("TH_EV_REL",x);case"put":return k("TH_EV_PUT",x);case"take":return k("TH_EV_TAKE",x);case"submit":return k("TH_EV_SUBMIT",x);case"run":return k("TH_EV_RUN",x);case"done":return k("TH_EV_DONE",x);case"join":return k("TH_EV_JOIN",x);case"joined":return k("TH_EV_JOINED",x);default:return k("TH_EV_MARK",{thread:n(M.th),text:M.text??""})}},l=E=>E.thread!==void 0?k("TH_STATE_JOIN",{thread:E.thread}):E.task!==void 0?k("TH_STATE_TASK",{n:E.task,obj:i(E.obj)}):k("TH_STATE_WAITING",{obj:i(E.obj)}),r=ma(e,e.events.length-1).threads,c=e.threads.filter(E=>r.get(E.id)?.state==="waiting"),u=c.length?b("p",{class:"text-sm font-medium cr-text-error","data-threads-stuck":String(c.length)},k(t&&t.status!=="ok"?"TH_STUCK_STOPPED":"TH_STUCK",{threads:c.map(E=>`${E.name} (${l(r.get(E.id))})`).join(", ")})):null,h=E=>{const M=ma(e,E),x=(y,T={})=>b("tr",{class:"border-t border-border",...T},y.map(w=>b("td",{class:"px-2 py-1"},w))),v=y=>{const T=M.threads.get(y);return T.state==="waiting"?l(T):k(`TH_STATE_${T.state.toUpperCase()}`)},m=y=>y.type==="Lock"?M.holder.has(y.id)?k("TH_HELD_BY",{thread:n(M.holder.get(y.id))}):k("TH_LOCK_FREE"):k(y.type==="Queue"?"TH_VALUE_QUEUE":y.type==="Pool"?"TH_VALUE_POOL":"TH_VALUE_FREE",{p:M.permits.get(y.id)??y.permits});return b("div",{class:"flex flex-wrap gap-3 text-xs","data-threads-state":""},b("table",{class:"rounded-md border border-border"},b("thead",{class:"bg-muted"},b("tr",null,b("th",{class:"px-2 py-1 text-left font-medium"},k("TH_COL_THREAD")),b("th",{class:"px-2 py-1 text-left font-medium"},k("TH_COL_STATE")))),b("tbody",null,e.threads.map(y=>x([y.name,v(y.id)],{"data-thread-state":M.threads.get(y.id).state})))),e.objects.length?b("table",{class:"rounded-md border border-border"},b("thead",{class:"bg-muted"},b("tr",null,b("th",{class:"px-2 py-1 text-left font-medium"},k("TH_COL_OBJECT")),b("th",{class:"px-2 py-1 text-left font-medium"},k("TH_COL_FREE")),b("th",{class:"px-2 py-1 text-left font-medium"},k("TH_COL_WAITING")))),b("tbody",null,e.objects.map(y=>x([b("span",{class:"font-mono"},y.name),m(y),e.threads.filter(T=>M.threads.get(T.id)?.state==="waiting"&&M.threads.get(T.id)?.obj===y.id).map(T=>T.name).join(", ")],{"data-object":y.name})))):null)};let g=!1;const _=E=>{const M=b("button",{type:"button",class:`${we.small} viz-toggle`,"data-action":"threads-real-time","aria-pressed":"false",title:k("TH_REAL_TIME_HINT"),onclick:()=>{g=!g,M.setAttribute("aria-pressed",String(g)),M.classList.toggle("viz-toggle-on",g),E()}},k("TH_REAL_TIME"));return M};return{kind:"threads",length:e.events.length,counter:E=>k("TRACE_COUNTER",{n:E+1,total:e.events.length}),caption:o,line:()=>-1,out:E=>e.events[E].out,scene:(E,M)=>or(e,E,M,g),notes:E=>[h(E),E===e.events.length-1&&e.cut?b("p",{class:"text-xs text-muted-foreground"},k("TH_CUT")):null],keys:k("TH_KEYS"),outputLabel:k("VIZ_STEPS_OUTPUT"),sliderLabel:k("TRACE_EVENT"),summary:u,controls:_,...c.length?{start:e.events.length-1}:{}}}function Kr(e,t,n){const s=[];for(const _ of e.pipelines){const E=s.find(M=>M.line===_.line&&M.source===_.source);E?E.runs.push(_):s.push({line:_.line,source:_.source,runs:[_]})}s.sort((_,E)=>Number(_.runs.every(M=>M.parent))-Number(E.runs.every(M=>M.parent)));const i=new Map,a=b("div",{class:"space-y-3"}),o=b("div",{class:"flex flex-wrap items-center gap-1.5","data-stream-runs":""}),l=b("p",{class:"text-xs text-muted-foreground","data-stream-parent":""}),r=`${we.badge} border-border text-foreground hover:bg-muted cursor-pointer aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:border-primary`,c=(_,E)=>{const M=_.runs[E];let x=i.get(M.id);x||(x=u(M),i.set(M.id,x)),a.replaceChildren(x),o.querySelectorAll("button").forEach((m,y)=>m.setAttribute("aria-pressed",String(y===E)));const v=M.parent?e.pipelines.find(m=>m.id===M.parent.id):void 0;l.textContent=v?k("ST_RAN_FOR",{value:is(M.parent.value)||"…",line:v.line,source:v.source}):"",l.hidden=!v},u=_=>En(Wr(_,e.events.filter(E=>E.p===_.id),e),t,n),h=_=>{const E=s[_];g?.querySelectorAll("button").forEach((M,x)=>M.setAttribute("aria-pressed",String(x===_))),o.replaceChildren(...E.runs.length>1?[b("span",{class:"text-xs text-muted-foreground"},k("ST_RUNS",{n:E.runs.length})),...E.runs.map((M,x)=>b("button",{type:"button",class:r,"data-stream-run":String(x+1),onclick:()=>c(E,x)},String(x+1)))]:[]),o.hidden=E.runs.length<2,c(E,0)},g=s.length>1?b("div",{class:"flex flex-wrap gap-1.5","data-stream-chips":""},s.map((_,E)=>b("button",{type:"button",class:r,"data-stream":String(_.line),onclick:()=>h(E)},`${k("VIZ_LINE",{line:_.line})}: ${_.source.length>40?`${_.source.slice(0,39)}…`:_.source}${_.runs.length>1?` · ${_.runs.length}×`:""}`))):null;return h(0),b("div",{class:"space-y-3","data-viz-pane":"streams"},g,o,l,a)}function Ta(e,t,n){const s=new Map,i=b("div",{class:"space-y-3"}),a=`${we.badge} border-border text-foreground hover:bg-muted cursor-pointer aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:border-primary`,o=c=>{let u=s.get(c);u||(u=Gr(e[c],t,n),s.set(c,u)),i.replaceChildren(u),r?.querySelectorAll("button").forEach((h,g)=>h.setAttribute("aria-pressed",String(g===c)))},l=c=>`${c.name??"?"} · ${c.algo}${c.args.length?` (${c.args.map(u=>ht(u)).join(", ")})`:""}`,r=e.length>1?b("div",{class:"flex flex-wrap gap-1.5","data-sim-chips":""},e.map((c,u)=>b("button",{type:"button",class:a,"data-sim":String(u+1),title:k("VIZ_LINE",{line:c.line}),onclick:()=>o(u)},l(c)))):null;return o(0),b("div",{class:"space-y-3","data-viz-pane":"sims"},r,i)}function Gr(e,t,n){let s;try{s=nr(e,(c,u)=>k(c,u))}catch(c){s={algo:e.algo,shape:null,frames:[],code:[],error:k("SIM_FAILED",{error:String(c)})}}const i=s.error?b("p",{class:"text-sm font-medium text-destructive","data-sim-error":""},s.error):null;if(!s.frames.length)return b("div",{class:"space-y-2","data-sim-pane":s.algo},i);const a=s.frames,o=ei(a,"snapshots",{full:!1}),l=c=>{if(!s.code.length)return null;const u=a[c].line,h=b("pre",{class:"sim-code","data-sim-code":""},s.code.map((g,_)=>b("div",{class:_+1===u?"sim-line sim-line-now":"sim-line","data-sim-line":String(_+1)},b("span",{class:"sim-line-no"},String(_+1)),g||" ")));return requestAnimationFrame(()=>{const g=h.querySelector(".sim-line-now");g&&h.isConnected&&(h.scrollTop=Math.max(0,g.offsetTop-h.clientHeight/2))}),b("div",null,b("p",{class:we.hint},k("SIM_CODE")),h)},r={...o,kind:"sim",foreignLines:!0,counter:c=>k("SIM_COUNTER",{n:c+1,total:a.length}),caption:c=>a[c].caption??"",line:()=>e.line,below:c=>b("div",{class:"space-y-2"},o.below?.(c)??null,l(c)),notes:c=>[c===a.length-1?i:null],keys:k("SIM_KEYS")};return b("div",{"data-sim-pane":s.algo},En(r,t,n))}const is=e=>{const[t,...n]=e.split(`
`);return n.length?`${t} …`:t};function Wr(e,t,n){const s=a=>{const o=t[a];return o?o.end?e.none?k("ST_EV_DONE",{op:e.terminal??o.op}):k("ST_EV_RESULT",{op:e.terminal??o.op,value:is(o.v)}):o.s===0?k("ST_EV_SOURCE",{value:is(o.v)}):k("ST_EV_STAGE",{value:is(o.v),op:Xs(e,o.s,o.op)}):""},i=Math.max(1,t.length);return{kind:"stream",length:i,counter:a=>k("TRACE_COUNTER",{n:a+1,total:i}),caption:s,line:()=>e.line,out:a=>t[a]?.out??0,scene:(a,o)=>ir(e,t,t.length?a:-1,o),notes:a=>[t.length?null:b("p",{class:"text-xs text-muted-foreground"},k("ST_NONE")),a===i-1&&e.result===void 0&&!e.none?b("p",{class:"text-xs text-muted-foreground","data-stream-unfinished":""},k("ST_NO_RESULT")):null,a===i-1&&n.cut?b("p",{class:"text-xs text-muted-foreground"},k("ST_CUT")):null],keys:k("ST_KEYS"),outputLabel:k("VIZ_STEPS_OUTPUT"),sliderLabel:k("TRACE_EVENT")}}function En(e,t,n){const s=Za(),i=`viz-arrow-${++Pr}`,a=new TextEncoder().encode(t?.stdout??""),o=new TextDecoder,l=e.length;let r=0,c=1,u={w:0,h:0};const h=b("span",{class:"text-sm font-semibold text-foreground tabular-nums","data-viz-counter":""}),g=b("span",{class:"text-sm text-foreground","data-viz-caption":""}),_=b("button",{type:"button",class:we.link,"data-action":"viz-line"}),E=b("input",{type:"range",min:0,max:Math.max(0,l-1),step:1,value:0,class:"w-full accent-[var(--primary)]","aria-label":e.sliderLabel,"data-viz-slider":""}),M=b("div",{class:"viz-scrub","data-viz-scrub":"",hidden:!0}),x=b("div",{class:"relative flex flex-1 min-w-[8rem] items-center"},E,M),v=b("div",{class:"overflow-auto rounded-md border border-border bg-background p-3 max-h-[36rem] min-h-[6rem]","data-viz-canvas":"",tabindex:"0","aria-label":k("VIZ_DRAWING")}),m=b("div",{class:"space-y-1"}),y=b("div",{class:"viz-inspect-box","data-viz-inspect":"",hidden:!0}),T=b("div",{"data-viz-above":""}),w=b("div",{"data-viz-below":""}),L=b("span",{class:"viz-out-done"}),P=b("span",{class:"viz-out-later"}),Y=b("pre",{class:"rounded-md bg-muted border border-border p-2 text-xs leading-relaxed font-mono whitespace-pre-wrap break-words overflow-auto max-h-48","data-viz-output":""},L,P),ce=b("span",{class:"text-xs text-muted-foreground tabular-nums w-10 text-center","data-viz-zoom":""}),oe=X=>{r=Math.max(0,Math.min(l-1,X)),E.value=String(r);const ee=e.scene(r,s);u={w:Math.max(ee.w,40),h:ee.h+Yt},h.textContent=e.counter(r),g.textContent=e.caption(r);const ye=e.line(r);_.textContent=k("VIZ_LINE",{line:ye}),_.hidden=ye<1;const fe=Ia(ee,i),Se=ee.sticky?Ia(ee,`${i}-pin`):null;Se&&(Se.setAttribute("viewBox",`0 ${-Yt} ${ee.sticky} ${ee.h+Yt}`),Se.setAttribute("aria-hidden","true"),Se.removeAttribute("data-viz-svg"),Se.classList.add("viz-pinned"));const Mt=()=>{if(fe.setAttribute("width",String(Math.round(Math.max(ee.w,40)*c))),fe.setAttribute("height",String(Math.round((ee.h+Yt)*c))),Se&&(Se.setAttribute("width",String(Math.round(ee.sticky*c))),Se.setAttribute("height",String(Math.round((ee.h+Yt)*c)))),ce.textContent=`${Math.round(c*100)}%`,ee.focus){const Jt=ee.focus.x*c,Rt=(ee.focus.y+Yt)*c;(Jt<v.scrollLeft+40||Jt>v.scrollLeft+v.clientWidth-40)&&(v.scrollLeft=Jt-v.clientWidth/2),(Rt<v.scrollTop+20||Rt>v.scrollTop+v.clientHeight-60)&&(v.scrollTop=Rt-v.clientHeight/2)}};v.replaceChildren(Se?b("div",{class:"viz-pin-grid"},fe,Se):fe),Mt(),v.refit=Mt,m.replaceChildren(...e.notes(r).filter(Jt=>Jt!==null));const gt=e.above?.(r)??null,bt=e.below?.(r)??null;T.replaceChildren(...gt?[gt]:[]),w.replaceChildren(...bt?[bt]:[]),T.hidden=!gt,w.hidden=!bt;const Vt=e.inspector?.(r)??null;y.replaceChildren(...Vt?[Vt]:[]),y.hidden=!Vt,St();const Hn=o.decode(a.slice(0,Math.min(e.out(r),a.length)));L.textContent=Hn,P.textContent=(t?.stdout??"").slice(Hn.length)},_e=X=>{c=Math.max(.25,Math.min(2.5,X)),v.refit?.()};E.addEventListener("input",()=>oe(Number(E.value))),E.addEventListener("pointermove",X=>{if(l<2)return;const ee=E.getBoundingClientRect(),ye=Math.max(0,Math.min(1,(X.clientX-ee.left)/ee.width)),fe=Math.round(ye*(l-1)),Se=e.caption(fe);M.textContent=Se?`${e.counter(fe)} · ${Se}`:e.counter(fe),M.dataset.vizScrub=String(fe),M.hidden=!1,M.style.left=`${Math.max(0,Math.min(ee.width,X.clientX-ee.left))}px`}),E.addEventListener("pointerleave",()=>M.hidden=!0);const he=(X,ee)=>{for(let ye=X+ee;ye>=0&&ye<l;ye+=ee)if(!e.changed||e.changed(ye))return ye;return X},ge=!e.foreignLines&&n.code?n.code.replace(/\s+$/,""):"",Ie=ge?ge.split(`
`):[];let Ee=Ie.length>0&&(()=>{try{return localStorage.getItem("seishub-viz-code")!=="0"}catch{return!0}})();const ke=b("pre",{class:"viz-code","data-viz-code":""}),tt=b("div",{class:"viz-code-wrap","data-viz-code-wrap":""},b("p",{class:we.hint},k("VIZ_CODE_HINT")),ke);let ft=!1;const At=()=>{const X=new Map;for(let ee=0;ee<l;ee++)X.set(e.line(ee),(X.get(e.line(ee))??0)+1);ke.replaceChildren(...Ie.map((ee,ye)=>{const fe=X.get(ye+1)??0;return b("div",{class:`viz-code-line${fe?" viz-code-has":""}`,"data-code-line":String(ye+1),title:fe?k("VIZ_CODE_LINE_HINT",{n:fe}):""},b("span",{class:"viz-code-no"},String(ye+1)),b("span",{class:"viz-code-count"},fe?`×${fe}`:""),ee||" ")})),ft=!0},St=()=>{if(!Ee||!Ie.length)return;ft||At();const X=e.line(r);ke.querySelectorAll(".viz-code-now").forEach(ye=>ye.classList.remove("viz-code-now"));const ee=ke.querySelector(`[data-code-line="${X}"]`);ee&&(ee.classList.add("viz-code-now"),requestAnimationFrame(()=>{if(!ke.isConnected)return;const ye=ee.offsetTop,fe=ye+ee.offsetHeight;(ye<ke.scrollTop||fe>ke.scrollTop+ke.clientHeight)&&(ke.scrollTop=Math.max(0,ye-ke.clientHeight/2))}))};ke.addEventListener("click",X=>{const ee=X.target.closest("[data-code-line]");if(!ee)return;const ye=Number(ee.dataset.codeLine);let fe=-1;for(let Se=r+1;Se<l&&fe<0;Se++)e.line(Se)===ye&&(fe=Se);for(let Se=0;Se<=r&&fe<0;Se++)e.line(Se)===ye&&(fe=Se);if(fe<0){ee.classList.add("viz-code-none"),window.setTimeout(()=>ee.classList.remove("viz-code-none"),600);return}oe(fe)});const jt=Ie.length?b("button",{type:"button",class:`${we.small} viz-toggle${Ee?" viz-toggle-on":""}`,"data-action":"viz-code","aria-pressed":String(Ee),title:k("VIZ_CODE_TOGGLE_HINT"),onclick:()=>{Ee=!Ee;try{localStorage.setItem("seishub-viz-code",Ee?"1":"0")}catch{}jt.setAttribute("aria-pressed",String(Ee)),jt.classList.toggle("viz-toggle-on",Ee),tt.hidden=!Ee,un.classList.toggle("viz-with-code",Ee),St()}},k("VIZ_CODE_TOGGLE")):null;tt.hidden=!Ee;const zt=X=>`seishub-${e.kind}-${r+1}.${X}`,pt=(X,ee)=>{const ye=URL.createObjectURL(X),fe=b("a",{href:ye,download:ee});document.body.append(fe),fe.click(),fe.remove(),window.setTimeout(()=>URL.revokeObjectURL(ye),2e3)},lt=()=>{const X=v.querySelector("svg[data-viz-svg]");return X?Vr(X,getComputedStyle(v).backgroundColor):null},ct=()=>{const X=lt();X&&pt(new Blob([X.text],{type:"image/svg+xml"}),zt("svg"))},Te=()=>{const X=lt();if(!X)return;const ee=new Image;ee.onload=()=>{const fe=b("canvas",{width:Math.ceil(X.w*2),height:Math.ceil(X.h*2)}),Se=fe.getContext("2d");Se&&(Se.scale(2,2),Se.drawImage(ee,0,0,X.w,X.h),fe.toBlob(Mt=>Mt&&pt(Mt,zt("png")),"image/png"))},ee.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(X.text)}`};let mt="";const Ot=X=>{X!==mt&&(mt=X,v.querySelectorAll(".viz-linked").forEach(ee=>ee.classList.remove("viz-linked")),X&&v.querySelectorAll(`[data-link="${CSS.escape(X)}"]`).forEach(ee=>ee.classList.add("viz-linked")))};v.addEventListener("pointermove",X=>{const ee=v.querySelector("svg[data-viz-svg]"),ye=ee?.querySelectorAll("rect[data-link]");if(!ee||!ye?.length)return;const fe=ee.getScreenCTM();if(!fe)return;const Se=new DOMPoint(X.clientX,X.clientY).matrixTransform(fe.inverse());let Mt="";for(const gt of ye){const bt=Number(gt.getAttribute("x")),Vt=Number(gt.getAttribute("y"));if(Se.x>=bt&&Se.x<=bt+Number(gt.getAttribute("width"))&&Se.y>=Vt&&Se.y<=Vt+Number(gt.getAttribute("height"))&&(Mt=gt.dataset.link??"",gt.classList.contains("viz-link-cell")))break}Ot(Mt)}),v.addEventListener("pointerleave",()=>Ot("")),v.addEventListener("click",X=>{const ye=v.querySelector("svg[data-viz-svg]")?.getScreenCTM(),fe=ye?new DOMPoint(X.clientX,X.clientY).matrixTransform(ye.inverse()):null;e.click?.(X.target,fe?{x:fe.x,y:fe.y}:null)&&oe(r)}),e.bind?.(()=>{oe(r),v.focus({preventScroll:!0})});let Ye=0,Be=1;const Xe=b("button",{type:"button",class:we.small,"data-action":"viz-play",title:k("VIZ_PLAY"),"aria-label":k("VIZ_PLAY"),onclick:()=>Ye?Ke():nt()},"⏵"),Ke=()=>{window.clearInterval(Ye),Ye=0,Xe.textContent="⏵",Xe.title=k("VIZ_PLAY"),Xe.setAttribute("aria-label",k("VIZ_PLAY"))},nt=()=>{if(l<2)return;r>=l-1&&oe(0),Xe.textContent="⏸",Xe.title=k("VIZ_PAUSE"),Xe.setAttribute("aria-label",k("VIZ_PAUSE"));const X=()=>{if(!qt.isConnected||qt.hidden||r>=l-1)return Ke();oe(r+1)};window.clearInterval(Ye),Ye=window.setInterval(X,800/Be)},st=b("select",{class:"h-8 rounded-md border border-border bg-background px-1 text-xs text-foreground","aria-label":k("VIZ_SPEED"),title:k("VIZ_SPEED"),"data-viz-speed":""},[.5,1,2,4].map(X=>b("option",{value:String(X),selected:X===1},`${X}×`)));st.addEventListener("change",()=>{Be=Number(st.value),Ye&&nt()}),_.addEventListener("click",()=>n.showLine(e.line(r)));const Qe=(X,ee,ye,fe)=>b("button",{type:"button",class:we.small,title:ee,"aria-label":ee,"data-action":ye,onclick:fe},X);v.addEventListener("keydown",X=>{if(X.key===" ")Ye?Ke():nt();else if(X.key==="ArrowLeft"&&X.shiftKey)oe(he(r,-1));else if(X.key==="ArrowRight"&&X.shiftKey)oe(he(r,1));else if(X.key==="ArrowLeft")oe(r-1);else if(X.key==="ArrowRight")oe(r+1);else if(X.key==="Home")oe(0);else if(X.key==="End")oe(l-1);else return;X.preventDefault()});const cn=b("div",{class:"relative min-w-0"},v,y);cn.addEventListener("keydown",X=>{X.key!=="Escape"||!e.escape?.()||(X.preventDefault(),X.stopPropagation(),oe(r),v.focus())});const un=b("div",{class:`viz-drawing-row${Ee?" viz-with-code":""}`},cn,Ie.length?tt:null),qt=b("div",{class:"space-y-3","data-viz-pane":e.kind},b("div",{class:"flex flex-wrap items-center gap-x-3 gap-y-1"},h,_,g),b("div",{class:"flex flex-wrap items-center gap-2"},Qe("⇤",k("VIZ_FIRST"),"viz-first",()=>oe(0)),Qe("«",k("VIZ_PREV_CHANGE"),"viz-prev-change",()=>oe(he(r,-1))),Qe("◀",k("VIZ_PREVIOUS"),"viz-prev",()=>oe(r-1)),x,Qe("▶",k("VIZ_NEXT"),"viz-next",()=>oe(r+1)),Qe("»",k("VIZ_NEXT_CHANGE"),"viz-next-change",()=>oe(he(r,1))),Qe("⇥",k("VIZ_LAST"),"viz-last",()=>oe(l-1)),Xe,st,b("span",{class:"mx-1 h-5 w-px bg-border"}),e.controls?.(()=>oe(r))??null,Qe("−",k("VIZ_ZOOM_OUT"),"viz-zoom-out",()=>_e(c/1.25)),ce,Qe("+",k("VIZ_ZOOM_IN"),"viz-zoom-in",()=>_e(c*1.25)),Qe("⤢",k("VIZ_ZOOM_FIT"),"viz-zoom-fit",()=>{const X=v.querySelector("svg"),ee=Number(X?.getAttribute("viewBox")?.split(" ")[2]??0);ee&&_e(Math.min(1,(v.clientWidth-24)/ee))}),b("span",{class:"mx-1 h-5 w-px bg-border"}),Qe("SVG",k("VIZ_EXPORT_SVG"),"viz-export-svg",ct),Qe("PNG",k("VIZ_EXPORT_PNG"),"viz-export-png",Te),jt),T,un,w,e.summary??null,m,b("p",{class:"text-xs text-muted-foreground"},`${e.keys} ${k("VIZ_KEYS_MORE")}${e.inspector&&e.kind!=="calls"?` ${k("VIZ_KEYS_INSPECT")}`:""}`),b("div",null,b("p",{class:we.hint},e.outputLabel),Y));return qt.addEventListener("viz-present",X=>{if(!X.detail)return _e(1);qt.hidden||requestAnimationFrame(()=>_e(Math.min((v.clientWidth-24)/u.w,(v.clientHeight-24)/u.h)))}),oe(e.start??0),qt}const Zr={bst:"BST",avl:"AVL",heap:"max-heap",minheap:"min-heap",list:"list"};function Yr(e){return b("div",{class:"space-y-1","data-viz-checks":""},e.map(t=>{const n=Zr[t.kind]+(t.what?` ${t.what}`:""),s=t.missing?"missing":t.problems.length?"bad":"ok",i=s==="ok"?k("CHECK_OK",{check:n}):s==="missing"?k("CHECK_MISSING",{check:n}):k("CHECK_BAD",{check:n,n:t.problems.length});return b("div",{class:`viz-check viz-check-${s}`,"data-viz-check":t.kind,"data-state":s},b("span",{class:"font-semibold"},i),t.problems.length?b("ul",{class:"list-disc pl-5"},t.problems.slice(0,6).map(a=>b("li",null,k(a.key,a.params)))):null,t.problems.length>6?b("p",null,k("CHECK_MORE",{n:t.problems.length-6})):null)}))}function La(e,t){if(t&&typeof t=="object"&&"r"in t){const n=e.objs[String(t.r)];return n?.s??n?.c??"object"}return ht(t)}function Xr(e){const t=e.ret??null;return t&&typeof t=="object"&&"r"in t?e.objs[String(t.r)]?.c??"object":ht(t)}const Qr=/[A-Za-z_$À-￿]/,qr=/[A-Za-z0-9_$À-￿]/,Jr=[">>>=","<<=",">>=",">>>","...","->","::","++","--","&&","||","==","!=","<=",">=","+=","-=","*=","/=","%=","&=","|=","^=","<<",">>"];function Ya(e){const t=[];let n=0,s=1;const i=e.length,a=(o,l)=>{for(let r=o;r<l;r++)e[r]===`
`&&s++};for(;n<i;){const o=e[n];if(o===`
`){s++,n++;continue}if(o===" "||o==="	"||o==="\r"||o==="\f"){n++;continue}if(o==="/"&&e[n+1]==="/"){for(;n<i&&e[n]!==`
`;)n++;continue}if(o==="/"&&e[n+1]==="*"){const u=e.indexOf("*/",n+2),h=u<0?i:u+2;a(n,h),n=h;continue}const l=n,r=s;if(o==='"'&&e.startsWith('"""',n)){const u=e.indexOf('"""',n+3);let h=u<0?i:u+3;for(;u>=0&&h<i&&e[h-4]==="\\";){const g=e.indexOf('"""',h-2);if(g<0){h=i;break}h=g+3}a(n,h),n=h,t.push({kind:"str",text:e.slice(l,n),start:l,end:n,line:r});continue}if(o==='"'||o==="'"){for(n++;n<i&&e[n]!==o&&e[n]!==`
`;)n+=e[n]==="\\"?2:1;e[n]===o&&n++,t.push({kind:o==='"'?"str":"chr",text:e.slice(l,n),start:l,end:n,line:r});continue}if(Qr.test(o)){for(;n<i&&qr.test(e[n]);)n++;t.push({kind:"id",text:e.slice(l,n),start:l,end:n,line:r});continue}if(/[0-9]/.test(o)||o==="."&&/[0-9]/.test(e[n+1]??"")){for(;n<i&&/[0-9A-Za-z_.]/.test(e[n]);)(e[n]==="e"||e[n]==="E"||e[n]==="p"||e[n]==="P")&&(e[n+1]==="+"||e[n+1]==="-")&&n++,n++;t.push({kind:"num",text:e.slice(l,n),start:l,end:n,line:r});continue}const c=Jr.find(u=>e.startsWith(u,n))??o;n+=c.length,t.push({kind:"op",text:c,start:l,end:n,line:r})}return t}function ls(e,t,n,s){let i=0;for(let a=t;a<e.length;a++)if(e[a].kind==="op"){if(e[a].text===n)i++;else if(e[a].text===s&&--i===0)return a}return e.length-1}function el(e){const t=Ya(e),n=[],s=[];for(const r of Na(t,"SeisTime")){const c=tl(t,r);c?s.push(c):n.push([t[r].start,t[r+1].end])}const i=r=>s.some(([c,u])=>t[r].start>=c&&t[r].start<u);n.push(...s);const a=[];for(let r=0;r+3<t.length;r++){if(t[r].text!=="SeisViz"&&t[r].text!=="SeisTime"&&t[r].text!=="SeisThreads"||t[r+1].text!=="."||t[r+3].text!=="("||i(r))continue;const c=t[r-1]?.text,u=ls(t,r+3,"(",")");t[u].text!==")"||t[u+1]?.text!==";"||(c===")"||c==="else"?a.push([t[r].start,t[u].end]):(r===0||c===";"||c==="{"||c==="}")&&n.push([t[r].start,t[u+1].end]),r=u+1)}for(const r of Na(t)){let c=t[r+1].end;for(;e[c]===" "||e[c]==="	";)c++;n.push([t[r].start,c])}let o=e;for(const[r,c]of[...a].sort((u,h)=>h[0]-u[0]))o=o.slice(0,r)+o.slice(c);const l=r=>a.filter(([,c])=>c<=r).reduce((c,[u,h])=>c+(h-u),0);return Xa(o,n.map(([r,c])=>[r-l(r),c-l(c)]))}function Xa(e,t){if(t.sort((i,a)=>i[0]-a[0]),!t.length)return e;let n="",s=0;for(const[i,a]of t){const o=e.lastIndexOf(`
`,i-1)+1;let l=e.indexOf(`
`,a);l<0&&(l=e.length),o>=s&&!e.slice(o,i).trim()&&!e.slice(a,l).trim()?(n+=e.slice(s,o),s=l<e.length?l+1:l):(n+=e.slice(s,i),s=a)}return n+e.slice(s)}function Na(e,t="SeisTrace"){const n=[];for(let s=0;s+1<e.length;s++)e[s].text==="@"&&e[s+1].text===t&&e[s+2]?.text!=="("&&e[s+2]?.text!=="."&&e[s-1]?.text!=="."&&n.push(s);return n}function tl(e,t){let n=0;for(let s=t+2;s<e.length;s++){const i=e[s].text;if(i==="(")n++;else if(i===")")n--;else{if(n===0&&(i===";"||i==="}"||i==="="))return null;if(n===0&&i==="{"){const a=ls(e,s,"{","}");return e[a].text==="}"?[e[t].start,e[a].end]:null}}}return null}const nl=/^(\s*)(?:SeisViz\s*\.\s*(?:show|show_if|showIf|at|cell|node|range|watch|visit|emit|simulate)|SeisTime\s*\.\s*(?:tick|start)|SeisThreads\s*\.\s*mark)\s*\(/,sl=/^\s*@\s*SeisTime\s*(#.*)?$/,il=/^\s*@\s*(SeisTrace|seis_trace)\s*(#.*)?$/,Cn=e=>/^\s*/.exec(e)[0].length;function $a(e){let t=null;for(let n=0;n<e.length;n++){const s=e[n];if(t)s==="\\"?n++:s===t&&(t=null);else if(s==="'"||s==='"')t=s;else if(s==="#")return e.slice(0,n).trimEnd()}return e.trimEnd()}function al(e,t,n){let s=0,i=null,a=!1;for(let o=t;o<e.length;o++){const l=e[o];for(let r=o===t?n:0;r<l.length;r++){const c=l[r];if(i){c==="\\"?r++:(a?l.startsWith(i.repeat(3),r):c===i)&&(a&&(r+=2),i=null);continue}if(c==="#")break;if(c==="'"||c==='"')a=l.startsWith(c.repeat(3),r),i=c,a&&(r+=2);else if(c==="("||c==="["||c==="{")s++;else if((c===")"||c==="]"||c==="}")&&(s--,s===0))return[o,r+1]}}return null}function ol(e){const t=e.split(`
`),n=[],s=new Set;for(let a=0;a<t.length;a++){if(il.test(t[a]))continue;if(sl.test(t[a])){let r=a+1;for(;r<t.length&&/^\s*@/.test(t[r]);)r++;if(r<t.length&&/^\s*(async\s+)?def\b/.test(t[r])){const c=Cn(t[r]);let u=r;for(let h=r+1;h<t.length;h++)if(t[h].trim()){if(Cn(t[h])<=c)break;u=h}a=u;continue}continue}const o=nl.exec(t[a]),l=o?al(t,a,o[1].length):null;if(!o||!l||$a(t[l[0]].slice(l[1])).replace(/^\s*;?\s*$/,"")!==""){n.push(t[a]);continue}n.length&&s.add(n.length-1),a=l[0]}const i=[];return n.forEach((a,o)=>{if(i.push(a),!s.has(o)||!$a(a).endsWith(":"))return;const l=n.slice(o+1).find(r=>r.trim()!==""&&!r.trim().startsWith("#"));if(l===void 0||Cn(l)<=Cn(a)){const r=/^\s+/.exec(t.find(c=>/^\s+\S/.test(c))??"    ")?.[0]??"    ";i.push(`${" ".repeat(Cn(a))}${r.includes("	")?"	":" ".repeat(Math.min(r.length,8))}pass`)}}),i.join(`
`)}function rl(e){const t=[];for(let n=0;n+3<e.length;n++){if(e[n].text!=="SeisViz"||e[n+1].text!=="::"||e[n+3]?.text!=="("||e[n-1]?.text==="::")continue;const s=e[n+2].text;if(!["show","at","cell","node","range","watch","visit","emit","showIf","simulate"].includes(s))continue;const i=ls(e,n+3,"(",")");e[i]?.text===")"&&t.push({at:n,fn:s,open:n+3,close:i})}return t}function ll(e){const t=Ya(e),n=[],s=[];for(const o of rl(t)){const l=t[o.at-1]?.text;t[o.close+1]?.text===";"&&(l===")"||l==="else"?s.push([t[o.at].start,t[o.close].end]):(o.at===0||l===";"||l==="{"||l==="}")&&n.push([t[o.at].start,t[o.close+1].end]))}for(let o=0;o+1<t.length;o++){if(t[o].text!=="SEIS_FIELDS"&&t[o].text!=="SEIS_TRACE"||t[o+1].text!=="(")continue;const l=ls(t,o+1,"(",")");t[l]?.text===")"&&n.push([t[o].start,t[l+(t[l+1]?.text===";"?1:0)].end])}let i=e;for(const[o,l]of[...s].sort((r,c)=>c[0]-r[0]))i=i.slice(0,o)+i.slice(l);const a=o=>s.filter(([,l])=>l<=o).reduce((l,[r,c])=>l+(c-r),0);return Xa(i,n.map(([o,l])=>[o-a(o),l-a(l)]))}const Qn=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/\n/g,"&#10;"),Qa=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function Gs(e){let t=Qa(e.text);return e.italic&&(t=`<i>${t}</i>`),e.underline&&(t=`<u>${t}</u>`),t}const cl="swimlane;fontStyle=1;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=0;marginBottom=0;whiteSpace=wrap;html=1;",ul="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;whiteSpace=wrap;html=1;fontFamily=Courier New;",dl="line;strokeWidth=1;fillColor=none;align=left;verticalAlign=middle;spacingTop=-1;spacingLeft=3;spacingRight=3;rotatable=0;labelPosition=right;points=[];portConstraint=eastwest;strokeColor=inherit;",hl={extends:"endArrow=block;endSize=14;endFill=0;html=1;edgeStyle=orthogonalEdgeStyle;rounded=0;",implements:"endArrow=block;endSize=14;endFill=0;dashed=1;html=1;edgeStyle=orthogonalEdgeStyle;rounded=0;",assoc:"endArrow=open;endSize=12;html=1;rounded=0;"};function fl(e,t){const n=['<mxCell id="0"/>','<mxCell id="1" parent="0"/>'],s=new Map;let i=2;for(const a of e.boxes){const o=`c${i++}`;s.set(a.cls.name,o);const l=a.parts[0],r=l.lines.map(h=>h.kind==="name"?Gs(h):`<span style="font-weight:normal;font-size:10px">${Gs(h)}</span>`).join("<br>"),c=a.cls.kind==="abstract"||a.cls.kind==="interface";n.push(`<mxCell id="${o}" value="${Qn(r)}" style="${cl}startSize=${Math.round(l.h)};${c?"fontStyle=3;":""}" vertex="1" parent="1"><mxGeometry x="${Math.round(a.x)}" y="${Math.round(a.y)}" width="${Math.round(a.w)}" height="${Math.round(a.h)}" as="geometry"/></mxCell>`);let u=l.h;for(const h of a.parts.slice(1)){n.push(`<mxCell id="c${i++}" value="" style="${dl}" vertex="1" parent="${o}"><mxGeometry y="${Math.round(u)}" width="${Math.round(a.w)}" height="8" as="geometry"/></mxCell>`);const g=h.lines.map(Gs).join("<br>");n.push(`<mxCell id="c${i++}" value="${Qn(g)}" style="${ul}" vertex="1" parent="${o}"><mxGeometry y="${Math.round(u+2)}" width="${Math.round(a.w)}" height="${Math.max(8,Math.round(h.h-2))}" as="geometry"/></mxCell>`),u+=h.h}}for(const a of e.edges){const o=s.get(a.relation.from),l=s.get(a.relation.to);if(!o||!l)continue;const r=a.relation.kind==="assoc"?`${a.relation.label??""}  ${a.relation.many?"*":"0..1"}`:"",c=o===l?"edgeStyle=orthogonalEdgeStyle;exitX=1;exitY=0.25;entryX=1;entryY=0.5;":"";n.push(`<mxCell id="e${i++}" value="${Qn(Qa(r))}" style="${hl[a.relation.kind]}${c}" edge="1" parent="1" source="${o}" target="${l}"><mxGeometry relative="1" as="geometry"/></mxCell>`)}return`<mxfile host="SeisHub" type="device"><diagram name="${Qn(t)}" id="seishub-classes"><mxGraphModel dx="${Math.round(e.w)}" dy="${Math.round(e.h)}" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="${Math.max(850,Math.round(e.w+40))}" pageHeight="${Math.max(1100,Math.round(e.h+40))}" math="0" shadow="0"><root>${n.join("")}</root></mxGraphModel></diagram></mxfile>
`}const Aa=17,pl=10,qn=6,ml=56,za=84,gl=1150,xl={interface:"«interface»",enum:"«enumeration»",record:"«record»",abstract:"«abstract»"},yl=e=>`${e.vis} ${e.name}${e.type?`: ${e.type}`:""}`,vl=e=>`${e.vis} ${e.name}(${e.params.map(([t,n])=>n?`${t}: ${n}`:t).join(", ")})${e.ctor||!e.ret?"":`: ${e.ret}`}`;function El(e,t,n){const s=[];let i=qn;const a=[],o=(g,_)=>{g.push({..._,y:i+Aa/2}),i+=Aa},l=e.stereotype?`«${e.stereotype}»`:xl[e.kind];l&&o(a,{text:l,kind:"stereo"}),o(a,{text:`${e.name}${e.generics??""}`,kind:"name",italic:e.kind==="abstract"||e.kind==="interface"}),e.external.length&&o(a,{text:`↑ ${e.external.join(", ")}`,kind:"external"}),i+=qn,s.push({kind:"header",h:i,lines:a});const r=[],c=(g,_)=>{r.push(i);const E=i;i+=_.length?qn/2:0;const M=[];for(const x of _)o(M,x);i+=_.length?qn/2:8,s.push({kind:g,h:i-E,lines:M})};e.literals?.length&&c("literals",e.literals.map(g=>({text:g,kind:"literal"}))),n.fields&&c("fields",e.fields.map(g=>({text:yl(g),kind:"field",underline:g.static}))),n.methods&&c("methods",e.methods.map(g=>({text:vl(g),kind:"method",italic:g.abstract,underline:g.static})));const u=s.flatMap(g=>g.lines),h=Math.ceil(Math.max(90,...u.map(g=>t(g.text,g.kind==="name"?"label":g.kind==="stereo"||g.kind==="external"?"small":"mono"))))+pl*2;return{cls:e,x:0,y:0,w:h,h:i,lines:u,separators:r,parts:s}}function Jn(e,t,n){const s=e.x+e.w/2,i=e.y+e.h/2,a=t-s,o=n-i;if(!a&&!o)return[s,i];const l=Math.min(a?e.w/2/Math.abs(a):1/0,o?e.h/2/Math.abs(o):1/0);return[s+a*l,i+o*l]}function Oa(e,t,n){const s=e.classes.map(w=>El(w,t,n)),i=new Map(s.map(w=>[w.cls.name,w])),a=new Map(s.map(w=>[w,[]]));for(const w of e.relations){if(w.kind==="assoc")continue;const L=i.get(w.from),P=i.get(w.to);L&&P&&L!==P&&a.get(L).push(P)}const o=new Map,l=(w,L)=>{if(o.has(w))return o.get(w);if(L.has(w))return 0;L.add(w);const P=Math.max(-1,...a.get(w).map(Y=>l(Y,L)))+1;return o.set(w,P),P};for(const w of s)l(w,new Set);const r=[];for(const w of s)(r[o.get(w)]??=[]).push(w);const c=new Map(s.map(w=>[w,[]])),u=new Set;for(const w of e.relations){if(w.kind!=="assoc")continue;const L=i.get(w.from),P=i.get(w.to);!L||!P||(L===P?u.add(L):(c.get(L).push(P),c.get(P).push(L)))}const h=w=>ml+(u.has(w)?70:0),g=w=>{const L=new Set(w),P=[];for(const Y of w){if(!L.has(Y))continue;const ce=[Y];for(L.delete(Y);ce.length;){const oe=ce.shift();P.push(oe);for(const _e of c.get(oe))L.has(_e)&&(L.delete(_e),ce.push(_e))}}return P},_=[];for(const w of r.filter(Boolean)){const L=he=>s.some(ge=>a.get(ge).includes(he)),Y=[...g(w).filter(he=>!L(he)),...g(w).filter(L)].map((he,ge)=>{const Ie=a.get(he).filter(Ee=>_.some(ke=>ke.includes(Ee)));return{box:he,i:ge,key:Ie.length?Ie.reduce((Ee,ke)=>Ee+ke.x+ke.w/2,0)/Ie.length:null}}).sort((he,ge)=>he.key!==null&&ge.key!==null?he.key-ge.key:he.i-ge.i).map(he=>he.box);let ce=[],oe=0;for(const he of Y)ce.length&&oe+h(ce.at(-1))+he.w>gl&&(_.push(ce),ce=[],oe=0),oe+=(ce.length?h(ce.at(-1)):0)+he.w,ce.push(he);ce.length&&_.push(ce);let _e=0;for(const he of _.at(-1))he.x=_e,_e+=he.w+h(he)}const E=_.map(w=>w.reduce((L,P,Y)=>L+P.w+(Y<w.length-1?h(P):0),0)),M=Math.max(0,...E);let x=20;_.forEach((w,L)=>{let P=20+(M-E[L])/2;for(const Y of w)Y.x=P,Y.y=x,P+=Y.w+h(Y);x+=Math.max(...w.map(Y=>Y.h))+za});const v=[],m=new Map;for(const w of e.relations){const L=i.get(w.from),P=i.get(w.to);if(!L||!P)continue;if(w.kind!=="assoc"){const Xe=L.x+L.w/2,Ke=P.x+P.w/2,nt=P.y+P.h;if(L.y>P.y+P.h){const st=L.y-za/2;v.push({relation:w,d:`M${Xe},${L.y} V${st} H${Ke} V${nt}`,labels:[]})}else{const[st,Qe]=Jn(L,Ke,P.y+P.h/2),[cn,un]=Jn(P,Xe,L.y+L.h/2);v.push({relation:w,d:`M${st},${Qe} L${cn},${un}`,labels:[]})}continue}const Y=w.many?"*":"0..1";if(L===P){const Xe=m.get(L.cls.name)??0;m.set(L.cls.name,Xe+1);const Ke=L.x+L.w,nt=L.y+14+Xe*26,st=nt+18;v.push({relation:w,d:`M${Ke},${nt} C${Ke+46},${nt-6} ${Ke+46},${st+6} ${Ke},${st}`,labels:[{x:Ke+40,y:(nt+st)/2,text:w.label??"",anchor:"start",kind:"role"},{x:Ke+6,y:st+9,text:Y,anchor:"start",kind:"many"}]});continue}const ce=[L.cls.name,P.cls.name].sort().join("\0"),oe=m.get(ce)??0;m.set(ce,oe+1);const _e=L.x+L.w/2,he=L.y+L.h/2,ge=P.x+P.w/2,Ie=P.y+P.h/2,Ee=Math.hypot(ge-_e,Ie-he)||1,ke=(oe%2?1:-1)*Math.ceil(oe/2)*16,tt=-(Ie-he)/Ee*ke,ft=(ge-_e)/Ee*ke,[At,St]=Jn(L,ge+tt,Ie+ft),[jt,zt]=Jn(P,_e+tt,he+ft),pt=At+tt,lt=St+ft,ct=jt+tt,Te=zt+ft,mt=(ct-pt)/(Math.hypot(ct-pt,Te-lt)||1),Ot=(Te-lt)/(Math.hypot(ct-pt,Te-lt)||1),Ye=Math.abs(mt)>Math.abs(Ot),Be=Te>P.y+1&&Te<P.y+P.h-1;v.push({relation:w,d:`M${pt},${lt} L${ct},${Te}`,labels:[Ye?{x:(pt+ct)/2,y:(lt+Te)/2-9,text:w.label??"",anchor:"middle",kind:"role"}:{x:(pt+ct)/2+7,y:(lt+Te)/2,text:w.label??"",anchor:"start",kind:"role"},Be?{x:ct-mt*14,y:Te+10,text:Y,anchor:mt>0?"end":"start",kind:"many"}:{x:ct+(mt>=0?5:-5),y:Te-Ot*12,text:Y,anchor:mt>=0?"start":"end",kind:"many"}]})}const y=Math.max(0,...s.map(w=>w.x+w.w))+(e.relations.some(w=>w.kind==="assoc"&&w.from===w.to)?110:20),T=Math.max(0,...s.map(w=>w.y+w.h))+24;return{w:y,h:T,boxes:s,edges:v}}const Sl="http://www.w3.org/2000/svg";let bl=0;function et(e,t,n){const s=document.createElementNS(Sl,e);for(const[i,a]of Object.entries(t))s.setAttribute(i,String(a));return n!==void 0&&(s.textContent=n),s}function _l(e,t){if(e.line)return e.line;const n=e.name.split(".").at(-1).replace(/[$]/g,"\\$"),s=new RegExp(`\\b(class|interface|enum|record)\\s+${n}\\b`).exec(t);return s?t.slice(0,s.index).split(`
`).length:-1}function kl(e,t,n){const s=et("svg",{class:"uml-svg",viewBox:`0 0 ${Math.max(e.w,40)} ${Math.max(e.h,40)}`,role:"img","data-uml-svg":""}),i=et("defs",{}),a=et("marker",{id:`${t}-tri`,viewBox:"0 0 14 14",refX:13,refY:7,markerWidth:14,markerHeight:14,markerUnits:"userSpaceOnUse",orient:"auto"});a.append(et("path",{d:"M1,1 L13,7 L1,13 z",class:"uml-head-hollow"}));const o=et("marker",{id:`${t}-open`,viewBox:"0 0 12 12",refX:11,refY:6,markerWidth:12,markerHeight:12,markerUnits:"userSpaceOnUse",orient:"auto"});o.append(et("path",{d:"M1,1 L11,6 L1,11",class:"uml-head-open"})),i.append(a,o),s.append(i);for(const l of e.edges){const r=l.relation.kind;s.append(et("path",{d:l.d,class:`uml-edge uml-edge-${r}`,"marker-end":`url(#${t}-${r==="assoc"?"open":"tri"})`,"data-uml-edge":`${l.relation.from}>${l.relation.to}`}));for(const c of l.labels)c.text&&s.append(et("text",{x:c.x,y:c.y,"text-anchor":c.anchor,class:`uml-edge-label uml-edge-${c.kind}`},c.text))}for(const l of e.boxes){const r=et("g",{class:"uml-class",transform:`translate(${l.x},${l.y})`,"data-uml-class":l.cls.name,tabindex:0,role:"button"});r.append(et("title",{},k("UML_FIND_CLASS",{name:l.cls.name}))),r.append(et("rect",{width:l.w,height:l.h,rx:4,class:"uml-box"})),r.append(et("rect",{width:l.w,height:l.parts[0].h,rx:4,class:"uml-head"})),r.append(et("rect",{y:l.parts[0].h-4,width:l.w,height:4,class:"uml-head"}));for(const c of l.separators)r.append(et("line",{x1:0,x2:l.w,y1:c,y2:c,class:"uml-sep"}));for(const c of l.lines){const u=c.kind==="stereo"||c.kind==="name"||c.kind==="external",h=et("text",{x:u?l.w/2:10,y:c.y,"text-anchor":u?"middle":"start",class:`uml-${c.kind}${c.italic?" uml-italic":""}${c.underline?" uml-underline":""}`},c.text);r.append(h)}r.addEventListener("click",()=>n(l.cls)),r.addEventListener("keydown",c=>{c.key==="Enter"&&n(l.cls)}),s.append(r)}return s}function wl(e,t){const n=b("p",{class:"text-sm font-semibold text-foreground"},k("UML_TITLE"));if(!e.classes.length)return b("section",{class:`${we.card} p-4 space-y-2`,"data-uml":"empty"},n,b("p",{class:"text-sm text-muted-foreground","data-uml-empty":""},k("UML_NONE")));const s=`uml-${++bl}`,i=Za(),a={fields:!0,methods:!0};let o=1,l=Oa(e,i,a);const r=b("div",{class:"overflow-auto rounded-md border border-border bg-background p-3 max-h-[40rem]","data-uml-canvas":""}),c=b("span",{class:"text-xs text-muted-foreground tabular-nums w-10 text-center"}),u=y=>{const T=_l(y,t.code);T>0&&t.showLine(T)},h=()=>{l=Oa(e,i,a);const y=kl(l,s,u);y.setAttribute("width",String(Math.round(l.w*o))),y.setAttribute("height",String(Math.round(l.h*o))),c.textContent=`${Math.round(o*100)}%`,r.replaceChildren(y),_.forEach(T=>{const w=a[T.dataset.umlToggle];T.setAttribute("aria-pressed",String(w)),T.classList.toggle("viz-toggle-on",w)})},g=(y,T)=>b("button",{type:"button",class:`${we.small} viz-toggle`,"data-uml-toggle":y,onclick:()=>{a[y]=!a[y],h()}},T),_=[g("fields",k("UML_FIELDS")),g("methods",k("UML_METHODS"))],E=(y,T,w,L)=>b("button",{type:"button",class:we.small,title:T,"aria-label":T,"data-action":w,onclick:L},y),M=y=>{o=Math.max(.25,Math.min(2.5,y)),h()},x=b("button",{type:"button",class:we.button,"data-action":"uml-drawio",title:k("UML_DRAWIO_HINT"),onclick:()=>{const y=new Blob([fl(l,t.fileName)],{type:"application/xml"}),T=URL.createObjectURL(y),w=b("a",{href:T,download:`${t.fileName}.drawio`});document.body.append(w),w.click(),w.remove(),setTimeout(()=>URL.revokeObjectURL(T),1e4)}},k("UML_DRAWIO")),v=e.classes.length,m=b("section",{class:`${we.card} p-4 space-y-3`,"data-uml":String(v)},b("div",{class:"flex flex-wrap items-center justify-between gap-2"},n,x),b("div",{class:"flex flex-wrap items-center gap-2"},..._,b("span",{class:"mx-1 h-5 w-px bg-border"}),E("−",k("VIZ_ZOOM_OUT"),"uml-zoom-out",()=>M(o/1.25)),c,E("+",k("VIZ_ZOOM_IN"),"uml-zoom-in",()=>M(o*1.25)),E("⤢",k("VIZ_ZOOM_FIT"),"uml-zoom-fit",()=>M(Math.min(1,(r.clientWidth-24)/Math.max(l.w,1))))),r,b("p",{class:"text-xs text-muted-foreground"},k("UML_LEGEND")),b("p",{class:"text-xs text-muted-foreground"},k("UML_KEYS")));return h(),requestAnimationFrame(()=>{r.clientWidth>0&&l.w>r.clientWidth-24&&M(Math.max(.5,(r.clientWidth-24)/l.w))}),m}const zl=new Set(["java","python","cpp"]),Ol=new Set(["java","python"]),Ml=(e,t)=>e==="python"?ol(t):e==="java"?el(t):e==="cpp"?ll(t):t;function Rl(e,t){if(!t.length||t.length===1&&!t[0].input.trim())return null;const n=t.map((i,a)=>b("button",{type:"button",class:`${we.badge} border-border text-foreground hover:bg-muted cursor-pointer aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:border-primary`,"data-example-chip":String(a),title:k("CODE_USE_EXAMPLE_HINT"),onclick:()=>{e.value=i.input,e.dispatchEvent(new Event("input"))}},k("CODE_USE_EXAMPLE",{n:a+1}))),s=()=>n.forEach((i,a)=>i.setAttribute("aria-pressed",String(e.value===t[a].input)));return e.addEventListener("input",s),s(),b("div",{class:"flex flex-wrap gap-1.5","data-example-chips":""},n)}function Cl(e){return t=>{const n=e.value.split(`
`);if(t<1||t>n.length)return;const s=n.slice(0,t-1).reduce((a,o)=>a+o.length+1,0);e.focus(),e.setSelectionRange(s,s+n[t-1].length);const i=parseFloat(getComputedStyle(e).lineHeight)||20;e.scrollTop=Math.max(0,(t-4)*i),e.scrollIntoView({behavior:"smooth",block:"nearest"})}}function Pl(e,t=()=>"java"){return b("button",{type:"button",class:we.button,"data-action":"copy-moodle",title:k("VIZ_COPY_HINT"),onclick:async()=>{try{await navigator.clipboard.writeText(Ml(t(),e())),Ii(k("VIZ_COPIED"))}catch{Ii(k("CREATOR_ACTION_FAILED"),"error")}}},k("VIZ_COPY"))}async function Dl(e,t){if(!t.code.trim())return Nt(e,b("p",{class:"text-sm font-medium text-destructive"},k("CODE_EMPTY_CODE")));Nt(e,b("p",{class:"text-sm text-muted-foreground","data-running":""},k("CODE_RUNNING")));try{const n=await Ra(`/code/problems/${encodeURIComponent(t.problemKey)}/visualize`,{method:"POST",body:{language:t.language,code:t.code,input:t.input},timeoutMs:12e4});if(n.compileError!==null||!n.viz)return Nt(e,Js(n.notes),as("error",k("CODE_COMPILE_ERROR"),Xt(n.compileError??""),{"data-compile-error":""}));Nt(e,Js(n.notes),Hr(n.viz,n.run,{showLine:t.showLine,code:t.code})),e.scrollIntoView({behavior:"smooth",block:"nearest"})}catch(n){Nt(e,b("p",{class:"text-sm font-medium text-destructive","data-error":""},Ca(n)))}}async function jl(e,t){if(!t.code.trim())return Nt(e,b("p",{class:"text-sm font-medium text-destructive"},k("CODE_EMPTY_CODE")));Nt(e,b("p",{class:"text-sm text-muted-foreground","data-running":""},k("UML_READING")));try{const n=await Ra(`/code/problems/${encodeURIComponent(t.problemKey)}/uml`,{method:"POST",body:{language:t.language,code:t.code},timeoutMs:6e4});if(n.compileError!==null||!n.uml)return Nt(e,Js(n.notes),as("error",k("CODE_COMPILE_ERROR"),Xt(n.compileError??""),{"data-compile-error":""}));Nt(e,wl(n.uml,{code:t.code,fileName:`${t.problemKey}-classes`,showLine:t.showLine})),e.scrollIntoView({behavior:"smooth",block:"nearest"})}catch(n){Nt(e,b("p",{class:"text-sm font-medium text-destructive","data-error":""},Ca(n)))}}export{Ol as U,zl as V,Pl as a,Hr as b,$l as c,Dl as d,Rl as e,Nl as f,jl as g,Js as j,Cl as l,wl as u,Al as v};
