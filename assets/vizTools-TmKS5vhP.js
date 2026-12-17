import{t as k,b as ki,d as Aa}from"./accountUi-DUjW8JF9.js";import{h as _,c as Te,m as Nt}from"./Courses-Cqf5szNh.js";import{p as Xt,b as ss,e as za}from"./rView-9g5nc7TY.js";const Ra=500,G=e=>typeof e=="object"&&e!==null&&typeof e.r=="number",Re=e=>typeof e=="object"&&e!==null&&typeof e.t=="string";class Oa extends Error{}class Oe extends Error{constructor(t,n={}){super(t),this.key=t,this.params=n}key;params}class fs{objs;next;constructor(t){this.objs=JSON.parse(JSON.stringify(t)),this.next=Math.max(0,...Object.keys(this.objs).map(Number).filter(Number.isFinite))+1}get(t){const n=this.objs[String(t)];if(!n)throw new Oe("SIM_BROKEN");return n}has(t){return this.objs[String(t)]!==void 0}cells(t){const n=this.get(t);return Array.isArray(n.e)||(n.e=[]),n.e}cell(t,n){return this.cells(t)[n]??null}setCell(t,n,s){this.cells(t)[n]=s}field(t,n){return this.get(t).f?.find(s=>s[0]===n)?.[1]??null}setField(t,n,s){const i=this.get(t),a=i.f?.find(o=>o[0]===n);a?a[1]=s:(i.f??=[]).push([n,s,""])}add(t){const n=this.next++;return this.objs[String(n)]=t,n}snapshot(){return JSON.parse(JSON.stringify(this.objs))}}function Dn(e,t){if(t==null)return"null";if(Re(t))return t.v;if(!e.has(t.r))return"?";const n=e.get(t.r);return n.s??n.c}function Ze(e,t,n){const s=Dn(e,t),i=Dn(e,n),a=Number(s),o=Number(i);return s.trim()!==""&&i.trim()!==""&&Number.isFinite(a)&&Number.isFinite(o)?a-o:s<i?-1:s>i?1:0}const Tt=(e,t,n)=>Dn(e,t)===Dn(e,n);function oe(e){const t=e.replace(/^\n/,"").replace(/\s+$/,"").split(`
`);return{lines:t,at:(n,s=0)=>{const i=t.findIndex((a,o)=>o>=s&&a.includes(n));if(i<0)throw new Error(`simulate: no line with "${n}"`);return i+1}}}class ps{constructor(t,n){this.heap=t,this.say=n}heap;say;frames=[];vars=[];visited=[];emitted=[];heaps=[];sentinels={};set(t,n){const s=this.vars.find(i=>i.name===t);s?s.v=n:this.vars.push({name:t,v:n})}unset(t){this.vars=this.vars.filter(n=>n.name!==t)}text(t){return Dn(this.heap,t)}frame(t,n,s={}){if(this.frames.length>=Ra)throw new Oa;const i=this.vars.map(o=>({name:o.name,v:o.v})),a=o=>{const l=this.vars.findIndex(r=>r.name===o);return l<0&&o==="array"?0:l};for(const[o,l]of s.at??[])i.push(typeof o=="string"?{name:null,at:l,target:a(o)}:{name:null,at:l,target:-1,id:o.id});for(const[o,l]of s.ranges??[])i.push(typeof o=="string"?{name:null,range:l,target:a(o)}:{name:null,range:l,target:-1,id:o.id});s.nodes?.length&&i.push({name:null,node:s.nodes});for(const[o,l]of s.watch??[]){const r=typeof l=="object"?l:{t:typeof l=="number"?"int":typeof l=="boolean"?"boolean":"String",v:String(l)};i.push({name:null,watch:{label:o,v:r}})}this.frames.push({line:t,caption:n,out:0,vals:i,objs:this.heap.snapshot(),...this.visited.length?{visited:[...this.visited]}:{},...this.emitted.length?{emitted:[...this.emitted]}:{},...this.heaps.length?{heaps:[...this.heaps]}:{},...Object.keys(this.sentinels).length?{sentinels:{...this.sentinels}}:{}})}}const ms=oe(`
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
}`),gs=oe(`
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
}`),xs=oe(`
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
}`),vs=oe(`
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
}`),wi=oe(`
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
}`),ys=oe(`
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
}`),Mi=oe(`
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
}`),Ii=oe(`
public static <T> int sequentialSearch(T[] arr, T value) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i].equals(value))
            return i;             // found
    }
    return -1;                    // not found
}`),Es=oe(`
public static <T> void reverse(T[] array, int lo, int hi) {
    while (lo < hi) {
        T temp = array[lo];
        array[lo] = array[hi];
        array[hi] = temp;
        lo++;
        hi--;
    }
}`),Ti=oe(`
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
}`),ve="array";function mn(e,t,n,s){const i=e.heap.cell(t,n);e.heap.setCell(t,n,e.heap.cell(t,s)),e.heap.setCell(t,s,i)}const $e=(e,t,n)=>e.text(e.heap.cell(t,n)),un=(e,t,n,s)=>Ze(e.heap,e.heap.cell(t,n),e.heap.cell(t,s));function Ce(e,t,n){return t<=n?[[ve,{lo:t,hi:n,label:e.say("SIM_SORTED")}]]:[]}function co(e,t,n){const s=Number(e.text(t));if(!Number.isInteger(s))throw new Oe("SIM_NOT_INT",{name:n,value:e.text(t)});return s}const qs={"bubble-sort":{code:ms,args:0,usage:"",run:(e,t)=>{const n=ms.at,i=e.heap.cells(t).length-1;e.frame(n("int end"),e.say("SIM_BEGIN"));for(let a=i;a>=0;a--){let o=!1;for(let l=1;l<=a;l++){const r=[[ve,[{name:"j - 1",i:l-1},{name:"j",i:l},{name:"i",i:a}]]],c=$e(e,t,l-1),u=$e(e,t,l);un(e,t,l-1,l)>0?(e.frame(n("if (array[j - 1]"),e.say("SIM_CMP_SWAP",{a:c,b:u}),{at:r,ranges:Ce(e,a+1,i),watch:[["flipped",o]]}),mn(e,t,l-1,l),o=!0,e.frame(n("flipped = true;",n("if (array[j - 1]")),e.say("SIM_SWAPPED",{a:c,b:u}),{at:r,ranges:Ce(e,a+1,i),watch:[["flipped",o]]})):e.frame(n("if (array[j - 1]"),e.say("SIM_CMP_KEEP",{a:c,b:u}),{at:r,ranges:Ce(e,a+1,i),watch:[["flipped",o]]})}if(!o){e.frame(n("if(!flipped) break;"),e.say("SIM_NO_FLIP"),{at:[[ve,[{name:"i",i:a}]]],ranges:Ce(e,0,i),watch:[["flipped",o]]});break}e.frame(n("if(!flipped) break;"),e.say("SIM_PASS_DONE",{value:$e(e,t,a)}),{at:[[ve,[{name:"i",i:a}]]],ranges:Ce(e,a,i),watch:[["flipped",o]]})}e.frame(ms.lines.length,e.say("SIM_END"),{ranges:Ce(e,0,i)})}},"insertion-sort":{code:gs,args:0,usage:"",run:(e,t)=>{const n=gs.at,s=e.heap.cells(t).length-1;e.frame(n("int end"),e.say("SIM_BEGIN"),{ranges:Ce(e,0,0)});for(let i=1;i<=s;i++){const a=e.heap.cell(t,i);let o=i-1;const l=e.text(a);for(e.frame(n("key = array[index];"),e.say("SIM_KEY",{value:l}),{at:[[ve,[{name:"index",i},{name:"i",i:o}]]],ranges:Ce(e,0,i-1),watch:[["key",a]]});o>=0&&Ze(e.heap,e.heap.cell(t,o),a)>0;)e.heap.setCell(t,o+1,e.heap.cell(t,o)),e.frame(n("array[i + 1] = array[i];"),e.say("SIM_SHIFT",{value:$e(e,t,o),key:l}),{at:[[ve,[{name:"index",i},{name:"i",i:o}]]],ranges:Ce(e,0,i),watch:[["key",a]]}),o--;e.heap.setCell(t,o+1,a),e.frame(n("array[i + 1] = key;"),e.say("SIM_PLACE",{value:l,i:o+1}),{at:[[ve,[{name:"index",i},{name:"i + 1",i:o+1}]]],ranges:Ce(e,0,i),watch:[["key",a]]})}e.frame(gs.lines.length,e.say("SIM_END"),{ranges:Ce(e,0,s)})}},"selection-sort":{code:xs,args:0,usage:"",run:(e,t)=>{const n=xs.at,s=e.heap.cells(t).length;e.frame(1,e.say("SIM_BEGIN"));for(let i=0;i<s;i++){let a=i;e.frame(n("int minIndex = i;"),e.say("SIM_MIN_START",{value:$e(e,t,i),i}),{at:[[ve,[{name:"i",i},{name:"minIndex",i:a}]]],ranges:Ce(e,0,i-1)});for(let r=i+1;r<s;r++){const c=un(e,t,r,a)<0;c&&(a=r),e.frame(n(c?"minIndex = j;":"if (array[j]"),e.say(c?"SIM_NEW_MIN":"SIM_NOT_MIN",{value:$e(e,t,r),i:r}),{at:[[ve,[{name:"i",i},{name:"j",i:r},{name:"minIndex",i:a}]]],ranges:Ce(e,0,i-1)})}const o=$e(e,t,i),l=$e(e,t,a);mn(e,t,i,a),e.frame(n("array[minIndex] = temp;"),e.say(a===i?"SIM_MIN_STAYS":"SIM_SWAPPED",{a:o,b:l,value:o}),{at:[[ve,[{name:"i",i},{name:"minIndex",i:a}]]],ranges:Ce(e,0,i)})}e.frame(xs.lines.length,e.say("SIM_END"),{ranges:Ce(e,0,s-1)})}},"merge-sort":{code:vs,args:0,usage:"",run:(e,t)=>{const n=vs.at,s=e.heap.cells(t).length,i=n("public static <T extends Comparable<? super T>> void merge("),a=(l,r)=>{const c=[[ve,{lo:l,hi:r,label:"l..r"}]];if(l===r){e.frame(n("return;"),e.say("SIM_MERGE_ONE",{i:l,value:$e(e,t,l)}),{at:[[ve,[{name:"l = r",i:l}]]],ranges:c});return}const u=Math.floor((l+r)/2);e.frame(n("int mid = (l + r) / 2;"),e.say("SIM_SPLIT",{l,r,mid:u}),{at:[[ve,[{name:"l",i:l},{name:"mid",i:u},{name:"r",i:r}]]],ranges:[[ve,{lo:l,hi:u,label:"l..mid"}],[ve,{lo:u+1,hi:r,label:"mid+1..r"}]]}),a(l,u),a(u+1,r),o(l,u,r)},o=(l,r,c)=>{const u=e.heap.add({k:e.heap.get(t).k,c:e.heap.get(t).c,n:s,e:Array.from({length:s},()=>null)});e.set("temp",{r:u});const d=[[ve,{lo:l,hi:r,label:"l..mid"}],[ve,{lo:r+1,hi:c,label:"mid+1..r"}]];let m=l,b=r+1,S=0;const M=()=>({at:[[ve,[{name:"i",i:m},{name:"j",i:b}]],["temp",[{name:"k",i:S}]]],ranges:d});for(e.frame(i,e.say("SIM_MERGE",{l,mid:r,m1:r+1,r:c}),M());m<=r&&b<=c;){const E=un(e,t,m,b)<0,x=E?e.heap.cell(t,m):e.heap.cell(t,b);e.heap.setCell(u,S,x),e.frame(n(E?"temp[k] = a[i];":"temp[k] = a[j];"),e.say(E?"SIM_TAKE_LEFT":"SIM_TAKE_RIGHT",{a:$e(e,t,m),b:$e(e,t,b),value:e.text(x),k:S}),M()),E?m++:b++,S++}for(;m<=r;)e.heap.setCell(u,S,e.heap.cell(t,m)),e.frame(n("temp[k] = a[i];",n("while (i <= mid)")),e.say("SIM_TAKE_REST",{value:$e(e,t,m),k:S}),M()),m++,S++;for(;b<=c;)e.heap.setCell(u,S,e.heap.cell(t,b)),e.frame(n("temp[k] = a[j];",n("while (j <= r)")),e.say("SIM_TAKE_REST",{value:$e(e,t,b),k:S}),M()),b++,S++;for(S=0;S<c-l+1;S++)e.heap.setCell(t,l+S,e.heap.cell(u,S));e.frame(n("a[l + k] = temp[k];"),e.say("SIM_COPY_BACK",{l,r:c}),{ranges:[[ve,{lo:l,hi:c,label:e.say("SIM_SORTED")}]]}),e.unset("temp"),delete e.heap.objs[String(u)]};e.frame(1,e.say("SIM_BEGIN")),s>0&&a(0,s-1),e.frame(vs.lines.length,e.say("SIM_END"),{ranges:Ce(e,0,s-1)})}},"quick-sort":{code:wi,args:0,usage:"",run:(e,t)=>{const n=wi.at,s=e.heap.cells(t).length,i=(o,l)=>{let r=o,c=l;const u=Math.floor((o+l)/2),d=e.heap.cell(t,u),m=e.text(d),b=()=>({at:[[ve,[{name:"i",i:r},{name:"j",i:c}]]],ranges:[[ve,{lo:o,hi:l,label:"left..right"}]],watch:[["pivot",d]]});for(e.frame(n("T pivot = A[(left + right) / 2];"),e.say("SIM_PIVOT",{value:m,i:u}),b());r<=c;){for(;Ze(e.heap,e.heap.cell(t,r),d)<0;)e.frame(n("i++;"),e.say("SIM_MOVE_I",{value:$e(e,t,r),pivot:m}),b()),r++;for(;Ze(e.heap,e.heap.cell(t,c),d)>0;)e.frame(n("j--;"),e.say("SIM_MOVE_J",{value:$e(e,t,c),pivot:m}),b()),c--;if(r<=c){const S=$e(e,t,r),M=$e(e,t,c);mn(e,t,r,c),e.frame(n("swap(A, i, j);"),e.say(r===c?"SIM_SWAP_SELF":"SIM_SWAPPED",{a:S,b:M,value:S}),b()),r++,c--}}return e.frame(n("return i;"),e.say("SIM_PARTITION_DONE",{i:r}),b()),r},a=(o,l)=>{e.frame(n("int pivot_indeks"),e.say("SIM_QUICK",{l:o,r:l}),{ranges:[[ve,{lo:o,hi:l,label:"left..right"}]]});const r=i(o,l);o<r-1&&a(o,r-1),r<l&&a(r,l)};e.frame(1,e.say("SIM_BEGIN")),s>1&&a(0,s-1),e.frame(n("quickSort(A, pivot_indeks, right);")+1,e.say("SIM_END"),{ranges:Ce(e,0,s-1)})}},"heap-sort":{code:ys,args:0,usage:"",run:(e,t)=>{const n=ys.at,s=e.heap.cells(t).length;e.heaps.push(t);const i=(a,o,l)=>{let r=a;const c=Ce(e,l,s-1);for(;r<o;){const u=2*r+1,d=2*r+2;let m=r;u<o&&un(e,t,u,m)>0&&(m=u),d<o&&un(e,t,d,m)>0&&(m=d);const b=[[ve,[{name:"i",i:r},...m!==r?[{name:"largest",i:m}]:[],{name:"n",i:o}]]];if(m===r){e.frame(n("break;"),e.say("SIM_HEAP_OK",{value:$e(e,t,r)}),{at:b,ranges:c});break}const S=$e(e,t,r),M=$e(e,t,m);e.frame(n("if (largest == i)"),e.say("SIM_LARGEST",{value:M,parent:S}),{at:b,ranges:c}),mn(e,t,r,m),e.frame(n("swap(i, largest);"),e.say("SIM_SWAPPED",{a:S,b:M}),{at:b,ranges:c}),r=m}};e.frame(n("buildHeap();"),e.say("SIM_BUILD_HEAP"));for(let a=Math.floor(s/2)-1;a>=0;a--)e.frame(n("adjust(i, elements.length);"),e.say("SIM_ADJUST",{i:a,n:s}),{at:[[ve,[{name:"i",i:a}]]]}),i(a,s,s);for(let a=s;a>1;a--){const o=$e(e,t,0);mn(e,t,0,a-1),e.frame(n("swap(0, i-1);"),e.say("SIM_TO_END",{value:o,i:a-1}),{at:[[ve,[{name:"i-1",i:a-1}]]],ranges:Ce(e,a-1,s-1)}),i(0,a-1,a-1)}e.frame(ys.lines.length,e.say("SIM_END"),{ranges:Ce(e,0,s-1)})}},"binary-search":{code:Mi,args:1,usage:"value",run:(e,t,n)=>{const s=Mi.at,i=n[0],a=e.text(i),o=e.heap.cells(t).length;let l=!0;for(let u=1;u<o;u++)un(e,t,u,u-1)<0&&(l=!1);let r=0,c=o;for(e.frame(s("int end = arr.length;"),e.say(l?"SIM_SEARCH_FOR":"SIM_NOT_SORTED",{value:a}),{watch:[["value",i]]});r<c;){const u=Math.floor((r+c)/2),d=[[ve,[{name:"start",i:r},{name:"mid",i:u},{name:"end",i:c}]]],m=[[ve,{lo:r,hi:c-1,label:"start..end-1"}]],b=Ze(e.heap,e.heap.cell(t,u),i),S=$e(e,t,u);if(e.frame(s("int mid"),e.say("SIM_MID",{mid:u,value:S}),{at:d,ranges:m,watch:[["value",i]]}),b>0)c=u,e.frame(s("end = mid;"),e.say("SIM_GO_LEFT",{value:S,target:a}),{at:[[ve,[{name:"start",i:r},{name:"end",i:c}]]],ranges:c>r?[[ve,{lo:r,hi:c-1,label:"start..end-1"}]]:[],watch:[["value",i]]});else if(b<0)r=u+1,e.frame(s("start = mid + 1;"),e.say("SIM_GO_RIGHT",{value:S,target:a}),{at:[[ve,[{name:"start",i:r},{name:"end",i:c}]]],ranges:c>r?[[ve,{lo:r,hi:c-1,label:"start..end-1"}]]:[],watch:[["value",i]]});else{e.emitted.push(String(u)),e.frame(s("return mid;"),e.say("SIM_FOUND",{value:a,i:u}),{at:[[ve,[{name:"mid",i:u}]]],watch:[["value",i]]});return}}e.emitted.push("-1"),e.frame(s("return -1;"),e.say("SIM_NOT_FOUND",{value:a}),{watch:[["value",i]]})}},"linear-search":{code:Ii,args:1,usage:"value",run:(e,t,n)=>{const s=Ii.at,i=n[0],a=e.text(i),o=e.heap.cells(t).length;e.frame(1,e.say("SIM_SEARCH_FOR",{value:a}),{watch:[["value",i]]});for(let l=0;l<o;l++){const r=Tt(e.heap,e.heap.cell(t,l),i);if(e.frame(s("if (arr[i].equals(value))"),e.say(r?"SIM_FOUND":"SIM_CHECK",{value:r?a:$e(e,t,l),i:l}),{at:[[ve,[{name:"i",i:l}]]],watch:[["value",i]]}),r){e.emitted.push(String(l)),e.frame(s("return i;"),e.say("SIM_FOUND",{value:a,i:l}),{at:[[ve,[{name:"i",i:l}]]],watch:[["value",i]]});return}}e.emitted.push("-1"),e.frame(s("return -1;"),e.say("SIM_NOT_FOUND",{value:a}),{watch:[["value",i]]})}},reverse:{code:Es,args:0,usage:"",run:(e,t)=>{e.frame(1,e.say("SIM_BEGIN")),Li(e,t,0,e.heap.cells(t).length-1,Es.at),e.frame(Es.lines.length,e.say("SIM_END"))}},rotate:{code:Ti,args:1,usage:"k",run:(e,t,n)=>{const s=Ti.at,i=e.heap.cells(t).length;if(!i)return e.frame(s("int n"),e.say("SIM_EMPTY_ARRAY"));const a=(co(e,n[0],"k")%i+i)%i;e.frame(s("k = k % n;"),e.say("SIM_ROTATE",{k:a}),{watch:[["k",a]]});const o=r=>s(r,s("public static <T> void reverse")),l=(r,c,u)=>{e.frame(s(u),e.say("SIM_REVERSE_PART",{lo:r,hi:c}),{ranges:r<=c?[[ve,{lo:r,hi:c,label:"lo..hi"}]]:[],watch:[["k",a]]}),Li(e,t,r,c,o)};l(0,a-1,"reverse(array, 0, k - 1);"),l(a,i-1,"reverse(array, k, n - 1);"),l(0,i-1,"reverse(array, 0, n - 1);"),e.frame(s("reverse(array, 0, n - 1);")+1,e.say("SIM_END"))}}};function Li(e,t,n,s,i){for(;n<s;){const a=$e(e,t,n),o=$e(e,t,s);mn(e,t,n,s),e.frame(i("array[hi] = temp;"),e.say("SIM_SWAPPED",{a,b:o}),{at:[[ve,[{name:"lo",i:n},{name:"hi",i:s}]]]}),n++,s--}}const uo={bubble:"bubble-sort",insertion:"insertion-sort",selection:"selection-sort",merge:"merge-sort",mergesort:"merge-sort",quick:"quick-sort",quicksort:"quick-sort",heapsort:"heap-sort",binarysearch:"binary-search",linearsearch:"linear-search",sequentialsearch:"linear-search","sequential-search":"linear-search"},ho=e=>e&&Array.isArray(e.f)?e.f:[];function Ni(e,t){const n=e.heap.get(t),s=Array.isArray(n.e)?n.e:[];if(!s.length||!s.every(r=>Array.isArray(r)&&r.length===2&&Re(r[0])))return null;const i=s.map(r=>r[0]),a=new Map(i.map((r,c)=>[r.v,c])),o=[];let l=!1;for(const[,r]of s){const c=[];if(G(r)&&e.heap.has(r.r)){const u=e.heap.get(r.r);if(u.k==="coll"||u.k==="arr")for(const d of u.e??[]){if(!Re(d)||!a.has(d.v))return null;c.push({to:a.get(d.v),w:null})}else if(u.k==="map")for(const d of u.e??[]){if(!Array.isArray(d)||!Re(d[0])||!a.has(d[0].v)||!Re(d[1]))return null;c.push({to:a.get(d[0].v),w:Number(d[1].v)}),l=!0}else return null}else if(r!==null)return null;o.push(c)}return{kind:"map",labels:i.map(r=>r.v),values:i,adj:o,weighted:l}}function $i(e,t){const n=e.heap.get(t);if(n.k!=="arr"&&n.k!=="coll")return null;const s=[];for(const i of n.e??[]){if(!G(i)||!e.heap.has(i.r))return null;const a=e.heap.get(i.r);if(a.k!=="arr"&&a.k!=="coll")return null;s.push(a.e??[])}return s}function Ai(e,t,n){const s=e.length;if(!s||e.some(c=>c.length!==s||c.some(u=>!Re(u)||!Number.isFinite(Number(u.v)))))return null;const i=Math.min(n??s,s),a=e.map(c=>c.map(u=>Number(u.v))),o=a.some(c=>c.some(u=>u!==0&&u!==1)),l=Array.from({length:i},(c,u)=>t?.[u]??String(u)),r=l.map((c,u)=>l.map((d,m)=>({to:m,w:o?a[u][m]:null})).filter(d=>a[u][d.to]!==0));return{kind:"matrix",labels:l,values:l.map((c,u)=>({t:"int",v:String(u)})),adj:r,weighted:o}}function zi(e){const t=e.length,n=[];for(const i of e){const a=[];for(const o of i){const l=Re(o)?Number(o.v):NaN;if(!Number.isInteger(l)||l<0||l>=t)return null;a.push({to:l,w:null})}n.push(a)}const s=e.map((i,a)=>String(a));return{kind:"index",labels:s,values:s.map(i=>({t:"int",v:i})),adj:n,weighted:!1}}function fo(e,t){if(!G(t)||!e.heap.has(t.r))return null;const n=e.heap.get(t.r);if(n.k==="map")return Ni(e,t.r);if(n.k==="arr"||n.k==="coll"){const i=$i(e,t.r);return i?Ai(i,null,null)??zi(i):null}if(n.k!=="obj")return null;const s=ho(n);for(const i of s){if(!G(i[1])||!e.heap.has(i[1].r))continue;if(e.heap.get(i[1].r).k==="map"){const o=Ni(e,i[1].r);if(o)return o}}for(const i of s){if(!G(i[1])||!e.heap.has(i[1].r))continue;const a=$i(e,i[1].r);if(!a)continue;let o=null,l=null;for(const c of s){if(Re(c[1])&&/^(num_?vertices|n|size|vertexcount|count)$/i.test(c[0])&&(l=Number(c[1].v)),c===i||!G(c[1])||!e.heap.has(c[1].r))continue;const u=e.heap.get(c[1].r);u.k==="arr"&&(u.e??[]).length>=a.length&&(o=(u.e??[]).map((d,m)=>Re(d)?d.v:G(d)?e.text(d):String(m)))}const r=Ai(a,o,l)??zi(a);if(r)return r}return null}const Ri=oe(`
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
}`),Oi=oe(`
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
}`),Ci=oe(`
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
}`),Pi=oe(`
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
}`),Di=oe(`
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
}`),ji=oe(`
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
}`),Vi=oe(`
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
}`),Hi=oe(`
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
}`);function nn(e,t,n){const s=e.text(n??null),i=t.labels.indexOf(s);if(i>=0)return i;const a=t.labels.indexOf(s.replace(/^"(.*)"$/,"$1"));if(a>=0)return a;const o=Number(s);if(Number.isInteger(o)&&o>=0&&o<t.labels.length)return o;throw new Oe("SIM_NO_VERTEX",{value:s,list:t.labels.join(", ")})}function We(e,t,n,s="coll"){const i=e.heap.add({k:s,c:n,n:0,e:[]});return e.set(t,{r:i}),{id:i,get items(){return e.heap.get(i).e},set(a){e.heap.get(i).e=a,e.heap.get(i).n=a.length}}}class Bt{constructor(t,n){this.r=t,this.g=n}r;g;v(t){return this.g.values[t]}mark(t){return{t:"String",v:this.g.labels[t]}}label(t){return this.g.labels[t]}ring(t,...n){return{nodes:n.map(s=>({name:t,v:this.mark(s)}))}}visit(t){this.r.visited.push(this.mark(t))}}const Js={dfs:{args:1,usage:"start",code:Ri,run:(e,t,[n])=>{const s=Ri,i=new Bt(e,t),a=nn(e,t,n),o=We(e,"visited","HashSet"),l=new Set,r=(c,u)=>{l.add(c),o.set([...o.items,i.v(c)]),i.visit(c),e.emitted.push(i.label(c)),e.frame(s.at('System.out.print(vertex + " ");'),e.say("SIM_VISIT",{value:i.label(c)}),{...i.ring("vertex",c),watch:[["depth",u]]});for(const d of t.adj[c]){if(l.has(d.to)){e.frame(s.at("if (!visited.contains(neighbor)) {"),e.say("SIM_ALREADY_VISITED",{value:i.label(d.to)}),{nodes:[...i.ring("vertex",c).nodes,...i.ring("neighbor",d.to).nodes],watch:[["depth",u]]});continue}e.frame(s.at("DFSUtil(neighbor, visited);"),e.say("SIM_GO_DEEPER",{value:i.label(d.to),from:i.label(c)}),{nodes:[...i.ring("vertex",c).nodes,...i.ring("neighbor",d.to).nodes],watch:[["depth",u]]}),r(d.to,u+1)}e.frame(s.lines.length-1,e.say("SIM_BACK_FROM",{value:i.label(c)}),{...i.ring("vertex",c),watch:[["depth",u]]})};e.frame(s.at("DFSUtil(startVertex, visited);"),e.say("SIM_START_AT",{value:i.label(a)}),i.ring("vertex",a)),r(a,0),e.frame(s.lines.length,e.say("SIM_TRAVERSAL_DONE",{order:e.emitted.join(" ")}))}},"dfs-nonrecursive":{args:1,usage:"start",code:Oi,run:(e,t,[n])=>{const s=Oi,i=new Bt(e,t),a=nn(e,t,n),o=We(e,"visited","HashSet"),l=We(e,"stack","Stack"),r=new Set,c=[a];for(l.set(c.map(u=>i.v(u))),e.frame(s.at("stack.push(startVertex);"),e.say("SIM_PUSH",{value:i.label(a)}),i.ring("vertex",a));c.length;){const u=c.pop();if(l.set(c.map(d=>i.v(d))),r.has(u)){e.frame(s.at("if (!visited.contains(vertex)) {"),e.say("SIM_ALREADY_VISITED",{value:i.label(u)}),i.ring("vertex",u));continue}r.add(u),o.set([...o.items,i.v(u)]),i.visit(u),e.emitted.push(i.label(u)),e.frame(s.at('System.out.print(vertex + " ");'),e.say("SIM_VISIT",{value:i.label(u)}),i.ring("vertex",u));for(const d of t.adj[u])r.has(d.to)||(c.push(d.to),l.set(c.map(m=>i.v(m))),e.frame(s.at("stack.push(neighbor);"),e.say("SIM_PUSH",{value:i.label(d.to)}),{nodes:[...i.ring("vertex",u).nodes,...i.ring("neighbor",d.to).nodes]}))}e.frame(s.lines.length,e.say("SIM_TRAVERSAL_DONE",{order:e.emitted.join(" ")}))}},bfs:{args:1,usage:"start",code:Ci,run:(e,t,[n])=>{const s=Ci,i=new Bt(e,t),a=nn(e,t,n),o=We(e,"visited","HashSet"),l=We(e,"queue","LinkedList"),r=new Set([a]),c=[a];for(o.set([i.v(a)]),l.set([i.v(a)]),i.visit(a),e.frame(s.at("queue.add(startVertex);"),e.say("SIM_ENQUEUE_VERTEX",{value:i.label(a)}),i.ring("vertex",a));c.length;){const u=c.shift();l.set(c.map(d=>i.v(d))),e.emitted.push(i.label(u)),e.frame(s.at('System.out.print(vertex + " ");'),e.say("SIM_VISIT",{value:i.label(u)}),i.ring("vertex",u));for(const d of t.adj[u])r.has(d.to)||(r.add(d.to),c.push(d.to),o.set([...o.items,i.v(d.to)]),l.set(c.map(m=>i.v(m))),i.visit(d.to),e.frame(s.at("queue.add(neighbor);"),e.say("SIM_ENQUEUE_VERTEX",{value:i.label(d.to)}),{nodes:[...i.ring("vertex",u).nodes,...i.ring("neighbor",d.to).nodes]}))}e.frame(s.lines.length,e.say("SIM_TRAVERSAL_DONE",{order:e.emitted.join(" ")}))}},"shortest-path":{args:2,usage:"start, end",code:Pi,run:(e,t,[n,s])=>{const i=Pi,a=new Bt(e,t),o=nn(e,t,n),l=nn(e,t,s),r=We(e,"visited","HashSet"),c=We(e,"queue","LinkedList"),u=new Set([o]),d=[o];r.set([a.v(o)]),c.set([a.v(o)]),a.visit(o);let m=0;for(e.frame(i.at("queue.add(startVertex);"),e.say("SIM_SHORTEST",{a:a.label(o),b:a.label(l)}),{...a.ring("vertex",o),watch:[["level",m]]});d.length;){let b=d.length;for(e.frame(i.at("elementsAtLevel = queue.size();"),e.say("SIM_LEVEL",{level:m,n:b}),{watch:[["level",m],["elementsAtLevel",b]]});b>0;){const S=d.shift();if(c.set(d.map(M=>a.v(M))),S===l){e.emitted.push(String(m)),e.frame(i.at("return level;"),e.say("SIM_REACHED",{value:a.label(l),level:m}),{...a.ring("vertex",S),watch:[["level",m]]});return}e.frame(i.at("if (vertex.equals(endVertex))"),e.say("SIM_NOT_YET",{value:a.label(S)}),{...a.ring("vertex",S),watch:[["level",m],["elementsAtLevel",b]]});for(const M of t.adj[S])u.has(M.to)||(u.add(M.to),d.push(M.to),r.set([...r.items,a.v(M.to)]),c.set(d.map(E=>a.v(E))),a.visit(M.to),e.frame(i.at("queue.add(neighbor);"),e.say("SIM_ENQUEUE_VERTEX",{value:a.label(M.to)}),{nodes:[...a.ring("vertex",S).nodes,...a.ring("neighbor",M.to).nodes],watch:[["level",m],["elementsAtLevel",b]]}));b--}m++}e.emitted.push("-1"),e.frame(i.at("return -1;"),e.say("SIM_UNREACHABLE",{value:a.label(l)}))}},"topological-sort":{args:0,usage:"",code:Di,run:(e,t)=>{const n=Di,s=new Bt(e,t),i=We(e,"visited","HashSet"),a=We(e,"stack","Stack"),o=new Set,l=[],r=u=>{o.add(u),i.set([...i.items,s.v(u)]),s.visit(u),e.frame(n.at("visited.add(vertex);"),e.say("SIM_VISIT",{value:s.label(u)}),s.ring("vertex",u));for(const d of t.adj[u])o.has(d.to)||(e.frame(n.at("topologicalSortUtil(neighbor, visited, stack);"),e.say("SIM_GO_DEEPER",{value:s.label(d.to),from:s.label(u)}),{nodes:[...s.ring("vertex",u).nodes,...s.ring("neighbor",d.to).nodes]}),r(d.to));l.push(u),a.set(l.map(d=>s.v(d))),e.frame(n.at("stack.push(vertex);"),e.say("SIM_DONE_PUSH",{value:s.label(u)}),s.ring("vertex",u))};for(let u=0;u<t.labels.length;u++)o.has(u)||(e.frame(n.at("topologicalSortUtil(vertex, visited, stack);",n.at("public List<T> topologicalSort()")),e.say("SIM_START_AT",{value:s.label(u)}),s.ring("vertex",u)),r(u));const c=We(e,"order","ArrayList");for(;l.length;){const u=l.pop();a.set(l.map(d=>s.v(d))),c.set([...c.items,s.v(u)]),e.emitted.push(s.label(u)),e.frame(n.at("order.add(stack.pop());"),e.say("SIM_ORDER_ADD",{value:s.label(u)}),s.ring("vertex",u))}e.frame(n.at("return order;"),e.say("SIM_TOPO_DONE",{order:e.emitted.join(" ")}))}},dijkstra:{args:1,usage:"start",weighted:!0,code:ji,run:(e,t,[n])=>{const s=ji,i=new Bt(e,t),a=nn(e,t,n),o=t.labels.map(()=>1/0),l=We(e,"distances","HashMap","map"),r=We(e,"queue","PriorityQueue"),c=We(e,"explored","HashSet"),u=()=>l.set(t.labels.map((S,M)=>[i.v(M),{t:"Integer",v:o[M]===1/0?"MAX_VALUE":String(o[M])}])),d=[],m=()=>r.set(d.map(S=>i.v(S))),b=new Set;for(u(),e.frame(s.at("distances.put(vertex, Integer.MAX_VALUE);"),e.say("SIM_DIST_INIT")),o[a]=0,u(),d.push(a),m(),e.frame(s.at("queue.add(startVertex);"),e.say("SIM_DIST_START",{value:i.label(a)}),i.ring("current",a));d.length;){let S=0;for(let E=1;E<d.length;E++)o[d[E]]<o[d[S]]&&(S=E);const M=d.splice(S,1)[0];m(),b.add(M),c.set([...b].map(E=>i.v(E))),i.visit(M),e.frame(s.at("explored.add(current);"),e.say("SIM_DIST_POLL",{value:i.label(M),d:o[M]}),i.ring("current",M));for(const E of t.adj[M]){const x=E.w??1,g=o[M]+x;if(g<o[E.to]){const v=o[E.to];o[E.to]=g,u(),b.has(E.to)||(d.push(E.to),m()),e.frame(s.at("distances.put(neighbor, newDist);"),e.say("SIM_DIST_BETTER",{value:i.label(E.to),d:g,old:v===1/0?"∞":v,via:i.label(M)}),{nodes:[...i.ring("current",M).nodes,...i.ring("neighbor",E.to).nodes],watch:[["newDist",g]]})}else e.frame(s.at("if (newDist < distances.get(neighbor)) {"),e.say("SIM_DIST_NOT_BETTER",{value:i.label(E.to),d:g,old:o[E.to]}),{nodes:[...i.ring("current",M).nodes,...i.ring("neighbor",E.to).nodes],watch:[["newDist",g]]})}}e.emitted.push(...t.labels.map((S,M)=>`${S}=${o[M]===1/0?"∞":o[M]}`)),e.frame(s.at("return distances;"),e.say("SIM_DIST_DONE"))}},prim:{args:1,usage:"start",weighted:!0,code:Vi,run:(e,t,[n])=>{const s=Vi,i=new Bt(e,t),a=nn(e,t,n),o=t.labels.length,l=e.heap.add({k:"arr",c:"boolean[]",n:o,e:t.labels.map(()=>({t:"boolean",v:"false"}))});e.set("included",{r:l});const r=We(e,"q","PriorityQueue"),c=We(e,"mstEdges","ArrayList"),u=[],d=[],m=x=>`${i.label(x.from)}-${i.label(x.to)} (${x.w})`,b=()=>r.set([...u].sort((x,g)=>x.w-g.w).map(x=>({t:"Edge",v:m(x)}))),S=()=>c.set(d.map(x=>({t:"Edge",v:m(x)}))),M=x=>{e.heap.setCell(l,x,{t:"boolean",v:"true"}),i.visit(x)};M(a),e.frame(s.at("included[startVertexIndex] = true;"),e.say("SIM_PRIM_START",{value:i.label(a)}),i.ring("start",a));for(const x of t.adj[a])u.push({from:a,to:x.to,w:x.w??1});b(),e.frame(s.at("q.add(new Edge(startVertexIndex, i, matrix[startVertexIndex][i]));"),e.say("SIM_PRIM_EDGES",{value:i.label(a),n:u.length}),i.ring("start",a));const E=x=>e.heap.cell(l,x).v==="true";for(;u.length;){let x=0;for(let v=1;v<u.length;v++)u[v].w<u[x].w&&(x=v);const g=u.splice(x,1)[0];if(b(),E(g.to)){e.frame(s.at("if(!included[e.getTo()]) {"),e.say("SIM_PRIM_SKIP",{edge:m(g),value:i.label(g.to)}),{nodes:[...i.ring("from",g.from).nodes,...i.ring("to",g.to).nodes]});continue}M(g.to),d.push(g),S(),e.emitted.push(m(g)),e.frame(s.at("mstEdges.add(e);"),e.say("SIM_PRIM_TAKE",{edge:m(g),value:i.label(g.to)}),{nodes:[...i.ring("from",g.from).nodes,...i.ring("to",g.to).nodes]});for(const v of t.adj[g.to])E(v.to)||u.push({from:g.to,to:v.to,w:v.w??1});b(),e.frame(s.at("q.add(new Edge(e.getTo(), i, matrix[e.getTo()][i]));"),e.say("SIM_PRIM_MORE",{value:i.label(g.to)}),i.ring("to",g.to))}e.frame(s.at("return mstEdges;"),e.say("SIM_MST_DONE",{w:d.reduce((x,g)=>x+g.w,0),n:d.length}))}},kruskal:{args:0,usage:"",weighted:!0,code:Hi,run:(e,t)=>{const n=Hi,s=new Bt(e,t),i=t.labels.length,a=[];for(let d=0;d<i;d++)for(const m of[...t.adj[d]].sort((b,S)=>b.to-S.to))a.push({from:d,to:m.to,w:m.w??1});a.sort((d,m)=>d.w-m.w);const o=d=>`${s.label(d.from)}-${s.label(d.to)} (${d.w})`,l=e.heap.add({k:"arr",c:"int[]",n:i,e:t.labels.map((d,m)=>({t:"int",v:String(m)}))});e.set("trees",{r:l});const r=We(e,"mstEdges","ArrayList"),c=[],u=d=>Number(e.heap.cell(l,d).v);e.frame(n.at("allEdges.sort(Comparator.comparingInt(Edge::getWeight));"),e.say("SIM_KRUSKAL_SORT",{n:a.length,list:a.slice(0,12).map(o).join(", ")+(a.length>12?", …":"")})),e.frame(n.at("trees[i] = i;"),e.say("SIM_KRUSKAL_TREES"));for(const d of a){const m=[[{id:l},[{name:"from",i:d.from},{name:"to",i:d.to}]]];if(u(d.from)===u(d.to)){e.frame(n.at("if(trees[e.getFrom()] != trees[e.getTo()]) {"),e.say("SIM_KRUSKAL_SKIP",{edge:o(d),t:u(d.from)}),{at:m,nodes:[...s.ring("from",d.from).nodes,...s.ring("to",d.to).nodes]});continue}c.push(d),r.set(c.map(M=>({t:"Edge",v:o(M)}))),s.visit(d.from),s.visit(d.to),e.emitted.push(o(d)),e.frame(n.at("mstEdges.add(e);"),e.say("SIM_KRUSKAL_TAKE",{edge:o(d)}),{at:m,nodes:[...s.ring("from",d.from).nodes,...s.ring("to",d.to).nodes]});const[b,S]=d.from<d.to?[u(d.to),u(d.from)]:[u(d.from),u(d.to)];for(let M=0;M<i;M++)u(M)===b&&e.heap.setCell(l,M,{t:"int",v:String(S)});e.frame(n.at("trees[i] = replaceWith;"),e.say("SIM_KRUSKAL_UNION",{a:b,b:S}),{at:m})}e.frame(n.at("return mstEdges;"),e.say("SIM_MST_DONE",{w:c.reduce((d,m)=>d+m.w,0),n:c.length}))}}},po={dfsnonrecursive:"dfs-nonrecursive","dfs-iterative":"dfs-nonrecursive",dfsiterative:"dfs-nonrecursive",shortestpath:"shortest-path","shortest-unweighted-path":"shortest-path",topologicalsort:"topological-sort",topological:"topological-sort",topo:"topological-sort","shortest-paths":"dijkstra",mst:"kruskal"},Lt=e=>e&&Array.isArray(e.f)?e.f:[];function mo(e,t,n){if(!G(t)||!e.heap.has(t.r))return null;const s=e.heap.get(t.r);if(s.k!=="obj")return null;const i=Lt(s).filter(S=>G(S[1])&&e.heap.has(S[1].r)&&(e.heap.get(S[1].r).k==="arr"||e.heap.get(S[1].r).k==="coll"&&/^(list|vector<.*)$/.test(e.heap.get(S[1].r).c)));if(i.length!==1)return null;const a=i[0][1].r,o=e.heap.cells(a),l=S=>G(S)&&e.heap.has(S.r)?e.heap.get(S.r):void 0,r=S=>Lt(S).find(M=>/^key$/i.test(M[0]))?.[0],c=S=>Lt(S).find(M=>/^(succ|next|link)$/i.test(M[0]))?.[0];let u=null,d=null,m=null;for(const S of o){if(S===null||G(S)&&n[String(S.r)])continue;const M=l(S);if(!M)return null;if(r(M)){if(m==="cbht")return null;m="obht",u??=Ui(M);continue}const E=c(M),x=Lt(M).find(v=>v[0]!==E&&G(v[1]))?.[0],g=x?l(e.heap.field(S.r,x)):void 0;if(!E||!x||!r(g)||m==="obht")return null;m="cbht",d??={c:M.c,elem:x,next:E,f:Lt(M).map(v=>[v[0],null,v[2]])},u??=Ui(g)}if(m??=/OBHT|open|prob/i.test(s.c)?"obht":/CBHT|chain|closed/i.test(s.c)?"cbht":null,!m)return null;const b=Object.entries(n).find(([,S])=>/former|deleted|tomb/i.test(S))?.[0];return{kind:m,holder:t.r,buckets:a,entry:u??{c:"MapEntry",key:"key",value:"value",f:[["key",null,"K"],["value",null,"E"]]},node:d??{c:"SLLNode",elem:"element",next:"succ",f:[["element",null,"E"],["succ",null,"SLLNode"]]},former:b!==void 0?Number(b):null,occupancy:Lt(s).find(S=>/^occupancy$/i.test(S[0]))?.[0]??null}}function Ui(e){const t=Lt(e).find(s=>/^key$/i.test(s[0]))[0],n=Lt(e).find(s=>/^(value|val|element|data|info)$/i.test(s[0]))?.[0]??Lt(e).find(s=>s[0]!==t)?.[0]??"value";return{c:e.c,key:t,value:n,f:Lt(e).map(s=>[s[0],null,s[2]])}}function go(e){if(!Re(e))return 0n;if(/^(int|Integer|long|Long|short|byte)$/.test(e.t)&&/^-?\d+$/.test(e.v))return BigInt(e.v);let t=0;for(const n of e.v)t=Math.imul(31,t)+n.charCodeAt(0)|0;return BigInt(t)}function xo(e,t,n,s){const i=e.hashes?.[t];if(i&&typeof i.b=="number")return{b:i.b,h:i.h};const a=i?BigInt(i.h):go(n),o=a<0n?-a:a;return{b:Number(o%BigInt(Math.max(1,s))),h:a.toString()}}const vo=oe(`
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
}`),yo=oe(`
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
}`),Pn=e=>e.kind==="cbht"?vo:yo;function Ss(e,t,n,s,i){const a=Pn(t),o=e.heap.cells(t.buckets).length,{b:l,h:r}=xo(n,0,s,o);if(l<0||l>=o)throw new Oe("SIM_BAD_BUCKET",{b:l,m:o});const c=typeof n.hashes?.[0]?.b=="number";return e.emitted.push(c?`hash(${e.text(s)}) = ${l}`:`|${r}| % ${o} = ${l}`),e.frame(a.at("int b = hash(",a.at(i)),e.say(c?"SIM_HASH_OWN":"SIM_HASH",{key:e.text(s),h:r,m:o,b:l}),{at:[[{id:t.buckets},[{name:"b",i:l}]]]}),l}const Et=(e,t,n)=>G(n)?e.heap.field(n.r,t.entry.key):null;function Eo(e,t,n,s){return{r:e.heap.add({k:"obj",c:t.entry.c,f:t.entry.f.map(([i,,a])=>[i,i===t.entry.key?n:i===t.entry.value?s:null,a]),s:`<${e.text(n)},${e.text(s)}>`})}}const ei={insert:{args:2,usage:"key, value",run:(e,t,n)=>{const[s,i]=n.args,a=Pn(t),o=S=>a.at(S,a.at("public void insert")),l=Eo(e,t,s,i);e.frame(o("newEntry = new MapEntry"),e.say("SIM_NEW_ENTRY",{key:e.text(s),value:e.text(i)}));const r=Ss(e,t,n,s,"public void insert"),c=S=>({at:[[{id:t.buckets},S]]});if(t.kind==="cbht"){let S=e.heap.cell(t.buckets,r);for(e.frame(o("currNode = buckets[b];"),e.say(S===null?"SIM_BUCKET_EMPTY":"SIM_BUCKET_CHAIN",{b:r}),{...c([{name:"b",i:r}]),nodes:G(S)?[{name:"currNode",v:S}]:[]});G(S);){const E=e.heap.field(S.r,t.node.elem),x=Tt(e.heap,Et(e,t,E),s);if(e.frame(o("if (currEntry.key.equals(key))"),e.say(x?"SIM_SAME_KEY":"SIM_OTHER_KEY",{key:e.text(Et(e,t,E)),target:e.text(s)}),{...c([{name:"b",i:r}]),nodes:[{name:"currNode",v:S}]}),x){e.heap.setField(S.r,t.node.elem,l),e.frame(o("currNode.element = newEntry;"),e.say("SIM_REPLACED",{key:e.text(s),value:e.text(i)}),{...c([{name:"b",i:r}]),nodes:[{name:"currNode",v:S}]});return}S=e.heap.field(S.r,t.node.next)}const M={r:e.heap.add({k:"obj",c:t.node.c,f:t.node.f.map(([E,,x])=>[E,E===t.node.elem?l:E===t.node.next?e.heap.cell(t.buckets,r):null,x])})};e.heap.setCell(t.buckets,r,M),e.frame(o("buckets[b] = new SLLNode<>(newEntry, buckets[b]);"),e.say("SIM_CHAIN_FRONT",{key:e.text(s),b:r}),{...c([{name:"b",i:r}]),nodes:[{name:"new",v:M}]});return}const u=e.heap.cells(t.buckets).length;let d=r,m=null,b=null;for(let S=0;S<u;S++){const M=e.heap.cell(t.buckets,d),E=[{name:"b",i:d},...m!==null&&m!==d?[{name:"free",i:m}]:[]];if(M===null){m===null&&(m=d),e.frame(o("if (free_position == null) free_position = b;"),e.say("SIM_SLOT_EMPTY",{b:d}),c(E));break}const x=G(M)&&t.former!==null&&M.r===t.former;if(!x&&Tt(e.heap,Et(e,t,M),s)){b=d,e.frame(o("existing_position = b;"),e.say("SIM_SAME_KEY",{key:e.text(s),target:e.text(s)}),c(E));break}x&&m===null&&(m=d),e.frame(o("b = (b + 1) % buckets.length;"),e.say(x?"SIM_SLOT_FORMER":"SIM_SLOT_TAKEN",{b:d,key:e.text(Et(e,t,M)),next:(d+1)%u}),c(E)),d=(d+1)%u}if(b!==null)e.heap.setCell(t.buckets,b,l),e.frame(o("buckets[existing_position] = newEntry;"),e.say("SIM_REPLACED",{key:e.text(s),value:e.text(i)}),c([{name:"b",i:b}]));else if(m!==null){if(e.heap.setCell(t.buckets,m,l),t.occupancy){const S=e.heap.field(t.holder,t.occupancy);e.heap.setField(t.holder,t.occupancy,{t:Re(S)?S.t:"int",v:String((Re(S)?Number(S.v):0)+1)})}e.frame(o("buckets[free_position] = newEntry;"),e.say("SIM_PLACED_AT",{key:e.text(s),b:m}),c([{name:"b",i:m}]))}else e.frame(o("// failed to insert"),e.say("SIM_TABLE_FULL"))}},search:{args:1,usage:"key",run:(e,t,n)=>{const[s]=n.args,i=Pn(t),a=c=>i.at(c,i.at("search(K targetKey)")),o=Ss(e,t,n,s,"search(K targetKey)");if(t.kind==="cbht"){let c=e.heap.cell(t.buckets,o);for(e.frame(a("currNode = buckets[b];"),e.say(c===null?"SIM_BUCKET_EMPTY":"SIM_BUCKET_CHAIN",{b:o}),{at:[[{id:t.buckets},[{name:"b",i:o}]]],nodes:G(c)?[{name:"currNode",v:c}]:[]});G(c);){const u=e.heap.field(c.r,t.node.elem);if(Tt(e.heap,Et(e,t,u),s)){e.emitted.push(e.text(u)),e.frame(a("return currNode;"),e.say("SIM_FOUND_KEY",{key:e.text(s),value:e.text(u)}),{nodes:[{name:"currNode",v:c}]});return}e.frame(a("else currNode = currNode.succ;"),e.say("SIM_OTHER_KEY",{key:e.text(Et(e,t,u)),target:e.text(s)}),{nodes:[{name:"currNode",v:c}]}),c=e.heap.field(c.r,t.node.next)}e.emitted.push("null"),e.frame(a("return null;"),e.say("SIM_KEY_MISSING",{key:e.text(s)}));return}const l=e.heap.cells(t.buckets).length;let r=o;for(let c=0;c<l;c++){const u=e.heap.cell(t.buckets,r),d={at:[[{id:t.buckets},[{name:"b",i:r}]]]};if(u===null){e.emitted.push("NONE"),e.frame(a("if (currEntry == null) return NONE;"),e.say("SIM_KEY_MISSING",{key:e.text(s)}),d);return}const m=G(u)&&t.former!==null&&u.r===t.former;if(!m&&Tt(e.heap,Et(e,t,u),s)){e.emitted.push(String(r)),e.frame(a("return b;"),e.say("SIM_FOUND_AT",{key:e.text(s),b:r}),d);return}e.frame(a("else b = (b + 1) % buckets.length;"),e.say(m?"SIM_SLOT_FORMER_GO":"SIM_SLOT_TAKEN",{b:r,key:e.text(Et(e,t,u)),next:(r+1)%l}),d),r=(r+1)%l}e.emitted.push("NONE"),e.frame(i.at("return NONE;",i.at("return b;")),e.say("SIM_KEY_MISSING",{key:e.text(s)}))}},delete:{args:1,usage:"key",run:(e,t,n)=>{const[s]=n.args,i=Pn(t),a=c=>i.at(c,i.at("public void delete")),o=Ss(e,t,n,s,"public void delete");if(t.kind==="cbht"){let c=null,u=e.heap.cell(t.buckets,o);const d=()=>({at:[[{id:t.buckets},[{name:"b",i:o}]]],nodes:[...G(c)?[{name:"predNode",v:c}]:[],...G(u)?[{name:"currNode",v:u}]:[]]});for(e.frame(a("predNode = null, currNode = buckets[b];"),e.say(u===null?"SIM_BUCKET_EMPTY":"SIM_BUCKET_CHAIN",{b:o}),d());G(u);){const m=e.heap.field(u.r,t.node.elem);if(Tt(e.heap,Et(e,t,m),s)){const b=e.heap.field(u.r,t.node.next);c===null?(e.heap.setCell(t.buckets,o,b),e.frame(a("if (predNode == null) buckets[b] = currNode.succ;"),e.say("SIM_UNCHAIN_FIRST",{key:e.text(s),b:o}),d())):(e.heap.setField(c.r,t.node.next,b),e.frame(a("else predNode.succ = currNode.succ;"),e.say("SIM_UNCHAIN",{key:e.text(s)}),d()));return}c=u,u=e.heap.field(u.r,t.node.next),e.frame(a("currNode = currNode.succ;"),e.say("SIM_OTHER_KEY",{key:e.text(Et(e,t,m)),target:e.text(s)}),d())}e.frame(i.lines.length,e.say("SIM_KEY_MISSING",{key:e.text(s)}));return}const l=e.heap.cells(t.buckets).length;let r=o;for(let c=0;c<l;c++){const u=e.heap.cell(t.buckets,r),d={at:[[{id:t.buckets},[{name:"b",i:r}]]]};if(u===null){e.frame(a("if (currEntry == null) return;"),e.say("SIM_KEY_MISSING",{key:e.text(s)}),d);return}const m=G(u)&&t.former!==null&&u.r===t.former;if(!m&&Tt(e.heap,Et(e,t,u),s)){t.former===null&&(t.former=e.heap.add({k:"obj",c:t.entry.c,f:t.entry.f.map(([b,,S])=>[b,null,S])}),e.sentinels[String(t.former)]="former"),e.heap.setCell(t.buckets,r,{r:t.former}),e.frame(a("buckets[b] = former;"),e.say("SIM_FORMER",{key:e.text(s),b:r}),d);return}e.frame(a("b = (b + 1) % buckets.length;"),e.say(m?"SIM_SLOT_FORMER_GO":"SIM_SLOT_TAKEN",{b:r,key:e.text(Et(e,t,u)),next:(r+1)%l}),d),r=(r+1)%l}e.frame(i.lines.length,e.say("SIM_KEY_MISSING",{key:e.text(s)}))}}},So={put:"insert",add:"insert",get:"search",find:"search",lookup:"search",remove:"delete"},Ca=e=>{const t=`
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
}`;return oe(e?t.replace(/> 0/g,"< 0").replace(/largest/g,"smallest").replace(/removeMax/g,"removeMin").replace(/E max = /,"E min = ").replace(/return max;/,"return min;"):t)},bo=Ca(!1),_o=Ca(!0);function ko(e,t,n){if(!G(t)||!e.heap.has(t.r))return null;const s=e.heap.get(t.r);if(s.k==="coll")return/^Priority(Blocking)?Queue$/.test(s.c)?{arr:t.r,holder:null,size:null,min:!0,grows:!0}:/^priority_queue</.test(s.c)?{arr:t.r,holder:null,size:null,min:!1,grows:!0}:/^(list|ArrayList|vector<.*)$/.test(s.c)?{arr:t.r,holder:null,size:null,min:!/max/.test(n)&&s.c==="list",grows:!0}:null;if(s.k==="arr")return{arr:t.r,holder:null,size:null,min:/min/.test(n),grows:!1};if(s.k!=="obj")return null;const i=s.f??[],a=i.filter(r=>G(r[1])&&e.heap.has(r[1].r)&&["arr","coll"].includes(e.heap.get(r[1].r).k));if(a.length!==1||!(/heap/i.test(s.c)||/^(elements|heap|elems|data)$/i.test(a[0][0])))return null;const o=i.find(r=>/^(size|n|count|length|used)$/i.test(r[0])&&Re(r[1]))?.[0]??null,l=a[0][1].r;return{arr:l,holder:t.r,size:o,min:/min/i.test(s.c)||/min/.test(n),grows:e.heap.get(l).k==="coll"}}class Tn{constructor(t,n){this.r=t,this.h=n}r;h;get size(){const{r:t,h:n}=this;if(n.grows)return t.heap.cells(n.arr).length;if(n.holder!==null&&n.size){const a=t.heap.field(n.holder,n.size);if(Re(a))return Number(a.v)}const s=t.heap.cells(n.arr),i=s.findIndex(a=>a===null);return i<0?s.length:i}set size(t){const{r:n,h:s}=this;if(s.grows){const i=n.heap.cells(s.arr);for(;i.length>t;)i.pop();for(;i.length<t;)i.push(null);n.heap.get(s.arr).n=i.length}else if(s.holder!==null&&s.size){const i=n.heap.field(s.holder,s.size);n.heap.setField(s.holder,s.size,{t:Re(i)?i.t:"int",v:String(t)})}}capacity(){return this.h.grows?1/0:this.r.heap.cells(this.h.arr).length}above(t,n){const s=Ze(this.r.heap,this.r.heap.cell(this.h.arr,t),this.r.heap.cell(this.h.arr,n));return this.h.min?s<0:s>0}swap(t,n){const s=this.r.heap.cell(this.h.arr,t);this.r.heap.setCell(this.h.arr,t,this.r.heap.cell(this.h.arr,n)),this.r.heap.setCell(this.h.arr,n,s)}text(t){return this.r.text(this.r.heap.cell(this.h.arr,t))}}const wt=(e,t)=>({at:[[{id:e.arr},t]]});function Un(e,t,n,s,i,a){const o=u=>n.at(u,n.at("void adjust(")),l=t.h.min?"smallest":"largest",r=a!==null&&a<t.capacity()?{ranges:[[{id:t.h.arr},{lo:a,hi:Math.min(t.capacity(),e.heap.cells(t.h.arr).length)-1,label:e.say("SIM_SORTED")}]]}:{};let c=s;for(;c<i;){const u=2*c+1,d=2*c+2;let m=c;u<i&&t.above(u,m)&&(m=u),d<i&&t.above(d,m)&&(m=d);const b=[{name:"i",i:c},...u<i?[{name:"left",i:u}]:[],...d<i?[{name:"right",i:d}]:[]];if(m===c){e.frame(o("break;"),e.say(t.h.min?"SIM_HEAP_OK_MIN":"SIM_HEAP_OK",{value:t.text(c)}),{...wt(t.h,b),...r});return}const S=t.text(c),M=t.text(m);e.frame(o(`if (${l} == i)`),e.say(t.h.min?"SIM_SMALLEST":"SIM_LARGEST",{value:M,parent:S}),{...wt(t.h,[...b,{name:l,i:m}]),...r}),t.swap(c,m),e.frame(o(`swap(i, ${l});`),e.say("SIM_SWAPPED",{a:S,b:M}),{...wt(t.h,[{name:"i",i:m}]),...r}),c=m}}const gn=e=>e.min?_o:bo,ti={insert:{args:1,usage:"value",run:(e,t,[n])=>{const s=gn(t),i=new Tn(e,t);e.heaps.push(t.arr),e.frame(1,e.say("SIM_HEAP_INSERT",{value:e.text(n),kind:e.say(t.min?"SIM_MIN_HEAP":"SIM_MAX_HEAP")}));const a=i.size;if(a>=i.capacity())throw new Oe("SIM_HEAP_FULL");t.grows&&e.heap.cells(t.arr).push(null),e.heap.setCell(t.arr,a,n),i.size=a+1,e.frame(s.at("elements[size] = elem;"),e.say("SIM_PUT_AT",{value:e.text(n),i:a}),wt(t,[{name:"i",i:a}]));let o=a;for(;o>0;){const l=Math.floor((o-1)/2);if(!i.above(o,l)){e.frame(s.at("while (i > 0"),e.say(t.min?"SIM_NOT_SMALLER":"SIM_NOT_LARGER",{value:i.text(o),parent:i.text(l)}),wt(t,[{name:"i",i:o},{name:"parent",i:l}]));break}const r=i.text(o),c=i.text(l);i.swap(o,l),e.frame(s.at("swap(i, getParent(i));"),e.say("SIM_SIFT_UP",{value:r,parent:c}),wt(t,[{name:"i",i:l}])),o=l}e.frame(s.at("i = getParent(i);")+2,e.say("SIM_END"))}},"remove-top":{args:0,usage:"",run:(e,t)=>{const n=gn(t),s=new Tn(e,t);e.heaps.push(t.arr);const i=s.size;if(!i)throw new Oe("SIM_HEAP_EMPTY");const a=e.heap.cell(t.arr,0),o=t.min?"min":"max";e.frame(n.at(`E ${o} = elements[0];`),e.say("SIM_TOP",{value:e.text(a)}),wt(t,[{name:"0",i:0}])),e.heap.setCell(t.arr,0,e.heap.cell(t.arr,i-1)),e.frame(n.at("elements[0] = elements[size - 1];"),e.say("SIM_LAST_TO_ROOT",{value:s.text(0)}),wt(t,[{name:"size - 1",i:i-1}])),e.heap.setCell(t.arr,i-1,null),s.size=i-1,e.frame(n.at("elements[--size] = null;"),e.say("SIM_SHRINK",{n:i-1})),Un(e,s,n,0,i-1,null),e.emitted.push(e.text(a)),e.frame(n.at(`return ${o};`),e.say("SIM_RETURN",{value:e.text(a)}))}},"build-heap":{args:0,usage:"",run:(e,t)=>{const n=gn(t),s=new Tn(e,t);e.heaps.push(t.arr);const i=s.size;e.frame(n.at("public void buildHeap()"),e.say(t.min?"SIM_BUILD_MIN_HEAP":"SIM_BUILD_HEAP"));for(let a=Math.floor(i/2)-1;a>=0;a--)e.frame(n.at("adjust(i, size);"),e.say("SIM_ADJUST",{i:a,n:i}),wt(t,[{name:"i",i:a}])),Un(e,s,n,a,i,null);e.frame(n.at("adjust(i, size);")+1,e.say("SIM_END"))}},"heap-sort":{args:0,usage:"",run:(e,t)=>{const n=gn(t),s=new Tn(e,t);e.heaps.push(t.arr);const i=s.size;e.frame(n.at("buildHeap();"),e.say("SIM_BUILD_HEAP"));for(let a=Math.floor(i/2)-1;a>=0;a--)Un(e,s,n,a,i,null);for(let a=i;a>1;a--){const o=s.text(0);s.swap(0,a-1),e.frame(n.at("swap(0, i-1);"),e.say("SIM_TO_END",{value:o,i:a-1}),{...wt(t,[{name:"i-1",i:a-1}]),ranges:[[{id:t.arr},{lo:a-1,hi:i-1,label:e.say("SIM_SORTED")}]]}),Un(e,s,n,0,a-1,a-1)}e.frame(n.lines.length,e.say("SIM_END"),{ranges:[[{id:t.arr},{lo:0,hi:i-1,label:e.say("SIM_SORTED")}]]})}},peek:{args:0,usage:"",run:(e,t)=>{const n=new Tn(e,t);if(e.heaps.push(t.arr),!n.size)throw new Oe("SIM_HEAP_EMPTY");e.emitted.push(n.text(0)),e.frame(gn(t).at("elements[0];"),e.say("SIM_PEEK",{value:n.text(0)}),wt(t,[{name:"0",i:0}]))}}},wo={add:"insert",offer:"insert",heappush:"insert","remove-max":"remove-top","remove-min":"remove-top",removemax:"remove-top",removemin:"remove-top","extract-max":"remove-top","extract-min":"remove-top",poll:"remove-top",heappop:"remove-top",heapify:"build-heap",buildheap:"build-heap",heapsort:"heap-sort",top:"peek"},Mo=["element","elem","info","data","value","val","item","key","content"],bs=/^(succ|next|link|nxt|successor)$/i,_s=/^(pred|prev|previous|back)$/i,hn=e=>e&&Array.isArray(e.f)?e.f:[];function Fi(e,t,n,s){const i=e.heap,a=b=>{const S=hn(b).filter(v=>v[2]===b.c||G(v[1])&&i.has(v[1].r)&&i.get(v[1].r).c===b.c||bs.test(v[0])||_s.test(v[0])),M=S.find(v=>bs.test(v[0]))?.[0]??S.filter(v=>!_s.test(v[0])&&!/^parent$/i.test(v[0]))[0]?.[0];if(!M)return null;const E=S.find(v=>_s.test(v[0]))?.[0]??null,x=hn(b),g=Mo.map(v=>x.find(T=>T[0].toLowerCase()===v)?.[0]).find(Boolean)??x.find(v=>v[0]!==M&&v[0]!==E)?.[0];return g?{next:M,prev:E,elem:g}:null},o=b=>({c:b.c,f:hn(b).map(S=>[S[0],null,S[2]])});if(t===null||!G(t)||!i.has(t.r))return null;const l=i.get(t.r);if(l.k!=="obj")return null;const r=a(l),c=hn(l).find(b=>/^(first|head|front|top|start)$/i.test(b[0]));if(c&&!r?.prev&&!(r&&hn(l).some(b=>bs.test(b[0])))){const b=hn(l).find(x=>/^(last|tail|rear|end)$/i.test(x[0]))?.[0]??null,S=G(c[1])&&i.has(c[1].r)?i.get(c[1].r):null,M=S?a(S):null;if(S&&!M)return null;const E=M?M.prev!==null:b!==null;return s&&!E?null:{holder:t.r,first:c[0],last:b,next:M?.next??"succ",prev:M?M.prev:E?"pred":null,elem:M?.elem??"element",template:S?o(S):E?{c:"DLLNode",f:[["element",null,"E"],["pred",null,"DLLNode"],["succ",null,"DLLNode"]]}:{c:"SLLNode",f:[["element",null,"E"],["succ",null,"SLLNode"]]}}}if(!r||s&&!r.prev)return null;let u=t.r;const d=new Set([u]);for(let b=i.field(u,r.next);G(b)&&i.has(b.r)&&!d.has(b.r);b=i.field(b.r,r.next))d.add(b.r),u=b.r;return{holder:i.add({k:"obj",c:r.prev?"DLL":"SLL",f:[["first",t,l.c],...r.prev?[["last",{r:u},l.c]]:[]]}),first:"first",last:r.prev?"last":null,next:r.next,prev:r.prev,elem:r.elem,template:o(l)}}class Io{constructor(t,n){this.r=t,this.s=n}r;s;get first(){return this.r.heap.field(this.s.holder,this.s.first)}set first(t){this.r.heap.setField(this.s.holder,this.s.first,t)}get last(){return this.s.last?this.r.heap.field(this.s.holder,this.s.last):null}set last(t){this.s.last&&this.r.heap.setField(this.s.holder,this.s.last,t)}succ(t){return G(t)?this.r.heap.field(t.r,this.s.next):null}setSucc(t,n){if(!G(t))throw new Oe("SIM_NULL_POINTER");this.r.heap.setField(t.r,this.s.next,n)}pred(t){return G(t)&&this.s.prev?this.r.heap.field(t.r,this.s.prev):null}setPred(t,n){if(!G(t))throw new Oe("SIM_NULL_POINTER");this.s.prev&&this.r.heap.setField(t.r,this.s.prev,n)}elem(t){return G(t)?this.r.heap.field(t.r,this.s.elem):null}setElem(t,n){G(t)&&this.r.heap.setField(t.r,this.s.elem,n)}text(t){return G(t)?this.r.text(this.elem(t)):"null"}same(t,n){return t===null&&n===null||G(t)&&G(n)&&t.r===n.r}make(t,n,s){const i=this.s.template.f.map(([a,,o])=>[a,a===this.s.elem?t:a===this.s.next?s:a===this.s.prev?n:null,o]);return{r:this.r.heap.add({k:"obj",c:this.s.template.c,f:i})}}marks(t){return{nodes:Object.entries(t).filter(([,n])=>G(n)).map(([n,s])=>({name:n,v:s}))}}}const On=`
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
}`,ks=`
public void insertFirst(E o) {
    SLLNode<E> ins = new SLLNode<E>(o, null);
    ins.succ = first;
    first = ins;
}`,Je={insertFirst:oe(ks),insertLast:oe(`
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
${ks}`),insertAfter:oe(`
// list.insertAfter(o, list.find(target))
public void insertAfter(E o, SLLNode<E> node) {
    if (node != null) {
        SLLNode<E> ins = new SLLNode<E>(o, node.succ);
        node.succ = ins;
    } else {
        System.out.println("Dadenot jazol e null");
    }
}
${On}`),insertBefore:oe(`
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
${ks}
${On}`),delete:oe(`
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
${On}`),find:oe(On),mirror:oe(`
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
}`)},ws=On.replace(/SLLNode/g,"DLLNode"),Ms=`
public void insertFirst(E o) {
    DLLNode<E> ins = new DLLNode<E>(o, null, first);
    if (first == null)
        last = ins;
    else
        first.pred = ins;
    first = ins;
}`,Bi=`
public void insertLast(E o) {
    if (first == null)
        insertFirst(o);
    else {
        DLLNode<E> ins = new DLLNode<E>(o, last, null);
        last.succ = ins;
        last = ins;
    }
}`,To=`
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
}`,Lo=`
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
}`,it={insertFirst:oe(Ms),insertLast:oe(`${Bi}
${Ms}`),insertAfter:oe(`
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
${Bi}
${ws}`),insertBefore:oe(`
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
${Ms}
${ws}`),delete:oe(`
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
${To}
${Lo}
${ws}`),mirror:oe(`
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
}`),bubbleSort:oe(`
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
}`)};function rn(e,t,n){const s=e.r,i=t.at("find(E o)"),a=r=>t.at(r,i),o=s.text(n);if(e.first===null)return s.frame(a('System.out.println("Listata e prazna");'),s.say("SIM_EMPTY")),null;let l=e.first;for(s.frame(a("SLLNode<E> tmp = first;".replace("SLLNode",t.lines[i-1].includes("DLLNode")?"DLLNode":"SLLNode")),s.say("SIM_FIND",{value:o}),e.marks({tmp:l}));!Tt(s.heap,e.elem(l),n)&&e.succ(l)!==null;)l=e.succ(l),s.frame(a("tmp = tmp.succ;"),s.say("SIM_WALK",{value:e.text(l)}),e.marks({tmp:l}));return Tt(s.heap,e.elem(l),n)?(s.frame(a("return tmp;"),s.say("SIM_FIND_OK",{value:o}),e.marks({tmp:l})),l):(s.frame(a('System.out.println("Elementot ne postoi vo listata");'),s.say("SIM_FIND_NO",{value:o}),e.marks({tmp:l})),null)}function Is(e,t,n){const s=e.r,i=t.at("public void insertFirst(E o)"),a=l=>t.at(l,i),o=e.make(n,null,null);s.frame(a("SLLNode<E> ins = new SLLNode<E>(o, null);"),s.say("SIM_NEW_NODE",{value:s.text(n)}),e.marks({ins:o})),e.setSucc(o,e.first),s.frame(a("ins.succ = first;"),s.say("SIM_SET",{what:"ins.succ",to:e.text(e.first)}),e.marks({ins:o})),e.first=o,s.frame(a("first = ins;"),s.say("SIM_SET",{what:"first",to:e.text(o)}),e.marks({ins:o}))}function Bs(e,t,n){const s=e.r,i=t.at("public void insertFirst(E o)"),a=l=>t.at(l,i),o=e.make(n,null,e.first);s.frame(a("DLLNode<E> ins = new DLLNode<E>(o, null, first);"),s.say("SIM_NEW_NODE",{value:s.text(n)}),e.marks({ins:o})),e.first===null?(e.last=o,s.frame(a("last = ins;"),s.say("SIM_SET",{what:"last",to:e.text(o)}),e.marks({ins:o}))):(e.setPred(e.first,o),s.frame(a("first.pred = ins;"),s.say("SIM_SET",{what:"first.pred",to:e.text(o)}),e.marks({ins:o}))),e.first=o,s.frame(a("first = ins;"),s.say("SIM_SET",{what:"first",to:e.text(o)}),e.marks({ins:o}))}function Ki(e,t,n){const s=e.r,i=t.at("public void insertLast(E o)"),a=l=>t.at(l,i);if(e.first===null)return s.frame(a("insertFirst(o);"),s.say("SIM_EMPTY")),Bs(e,t,n);const o=e.make(n,e.last,null);s.frame(a("DLLNode<E> ins = new DLLNode<E>(o, last, null);"),s.say("SIM_NEW_NODE",{value:s.text(n)}),e.marks({ins:o})),e.setSucc(e.last,o),s.frame(a("last.succ = ins;"),s.say("SIM_SET",{what:"last.succ",to:e.text(o)}),e.marks({ins:o})),e.last=o,s.frame(a("last = ins;"),s.say("SIM_SET",{what:"last",to:e.text(o)}),e.marks({ins:o}))}function Pa(e,t){const n=e.r,s=t.at("public E deleteFirst()"),i=o=>t.at(o,s),a=e.first;e.first=e.succ(e.first),n.frame(i("first = first.succ;"),n.say("SIM_SET",{what:"first",to:e.text(e.first)}),e.marks({tmp:a})),e.first!==null?(e.setPred(e.first,null),n.frame(i("if (first != null) first.pred = null;"),n.say("SIM_SET",{what:"first.pred",to:"null"}),e.marks({tmp:a}))):(e.last=null,n.frame(i("last = null;"),n.say("SIM_SET",{what:"last",to:"null"}),e.marks({tmp:a}))),n.emitted.push(e.text(a)),n.frame(i("return tmp.element;"),n.say("SIM_RETURN",{value:e.text(a)}))}function No(e,t){const n=e.r,s=t.at("public E deleteLast()"),i=o=>t.at(o,s);if(e.succ(e.first)===null)return n.frame(i("return deleteFirst();"),n.say("SIM_ONLY_ONE")),Pa(e,t);const a=e.last;e.last=e.pred(e.last),n.frame(i("last = last.pred;"),n.say("SIM_SET",{what:"last",to:e.text(e.last)}),e.marks({tmp:a})),e.setSucc(e.last,null),n.frame(i("last.succ = null;"),n.say("SIM_SET",{what:"last.succ",to:"null"}),e.marks({tmp:a})),n.emitted.push(e.text(a)),n.frame(i("return tmp.element;"),n.say("SIM_RETURN",{value:e.text(a)}))}const rt=(e,t,n,s,i)=>({code:t,args:n,usage:s,doubly:e,run:(a,o,l)=>i(new Io(a,o),l)}),ni={"insert-first":rt(!1,Je.insertFirst,1,"value",(e,[t])=>{e.r.frame(1,e.r.say("SIM_BEGIN")),Is(e,Je.insertFirst,t),e.r.frame(Je.insertFirst.lines.length,e.r.say("SIM_END"))}),"insert-last":rt(!1,Je.insertLast,1,"value",(e,[t])=>{const{r:n}=e,s=Je.insertLast;if(n.frame(1,n.say("SIM_BEGIN")),e.first!==null){let i=e.first;for(n.frame(s.at("SLLNode<E> tmp = first;"),n.say("SIM_WALK",{value:e.text(i)}),e.marks({tmp:i}));e.succ(i)!==null;)i=e.succ(i),n.frame(s.at("tmp = tmp.succ;"),n.say("SIM_WALK",{value:e.text(i)}),e.marks({tmp:i}));const a=e.make(t,null,null);e.setSucc(i,a),n.frame(s.at("tmp.succ = new SLLNode<E>(o, null);"),n.say("SIM_LINK_NEW",{value:n.text(t),after:e.text(i)}),e.marks({tmp:i}))}else n.frame(s.at("insertFirst(o);"),n.say("SIM_EMPTY")),Is(e,s,t);n.frame(s.at("public void insertFirst")-2,n.say("SIM_END"))}),"insert-after":rt(!1,Je.insertAfter,2,"value, after",(e,[t,n])=>{const{r:s}=e,i=Je.insertAfter;s.frame(1,s.say("SIM_BEGIN"));const a=rn(e,i,n);if(a===null){s.frame(i.at('System.out.println("Dadenot jazol e null");'),s.say("SIM_NULL_NODE"));return}const o=e.make(t,null,e.succ(a));s.frame(i.at("SLLNode<E> ins = new SLLNode<E>(o, node.succ);"),s.say("SIM_NEW_NODE_BEFORE",{value:s.text(t),to:e.text(e.succ(a))}),e.marks({node:a,ins:o})),e.setSucc(a,o),s.frame(i.at("node.succ = ins;"),s.say("SIM_SET",{what:"node.succ",to:e.text(o)}),e.marks({node:a,ins:o})),s.frame(i.at("public SLLNode<E> find")-2,s.say("SIM_END"))}),"insert-before":rt(!1,Je.insertBefore,2,"value, before",(e,[t,n])=>{const{r:s}=e,i=Je.insertBefore;s.frame(1,s.say("SIM_BEGIN"));const a=rn(e,i,n);if(e.first===null)return;if(a===null){s.frame(i.at('System.out.println("Elementot ne postoi vo listata");'),s.say("SIM_FIND_NO",{value:s.text(n)}));return}let o=e.first;if(s.frame(i.at("SLLNode<E> tmp = first;"),s.say("SIM_WALK",{value:e.text(o)}),e.marks({tmp:o,before:a})),e.same(e.first,a)){s.frame(i.at("this.insertFirst(o);"),s.say("SIM_BEFORE_FIRST"),e.marks({before:a})),Is(e,i,t),s.frame(i.at("return;"),s.say("SIM_END"));return}for(;!e.same(e.succ(o),a)&&e.succ(o)!==null;)o=e.succ(o),s.frame(i.at("tmp = tmp.succ;"),s.say("SIM_WALK",{value:e.text(o)}),e.marks({tmp:o,before:a}));const l=e.make(t,null,a);e.setSucc(o,l),s.frame(i.at("tmp.succ = new SLLNode<E>(o, before);"),s.say("SIM_LINK_NEW",{value:s.text(t),after:e.text(o)}),e.marks({tmp:o,before:a})),s.frame(i.at("public void insertFirst")-2,s.say("SIM_END"))}),delete:rt(!1,Je.delete,1,"value",(e,[t])=>{const{r:n}=e,s=Je.delete;n.frame(1,n.say("SIM_BEGIN"));const i=rn(e,s,t);if(e.first===null)return;let a=e.first;if(n.frame(s.at("SLLNode<E> tmp = first;"),n.say("SIM_WALK",{value:e.text(a)}),e.marks({tmp:a,node:i})),e.same(e.first,i)){n.frame(s.at("return this.deleteFirst();"),n.say("SIM_DELETE_FIRST"),e.marks({node:i}));const o=s.at("public E deleteFirst()"),l=e.first;e.first=e.succ(e.first),n.frame(s.at("first = first.succ;",o),n.say("SIM_SET",{what:"first",to:e.text(e.first)}),e.marks({tmp:l})),n.emitted.push(e.text(l)),n.frame(s.at("return tmp.element;",o),n.say("SIM_RETURN",{value:e.text(l)}));return}for(;!e.same(e.succ(a),i)&&e.succ(e.succ(a))!==null;)a=e.succ(a),n.frame(s.at("tmp = tmp.succ;"),n.say("SIM_WALK",{value:e.text(a)}),e.marks({tmp:a,node:i}));i!==null&&e.same(e.succ(a),i)?(e.setSucc(a,e.succ(e.succ(a))),n.frame(s.at("tmp.succ = tmp.succ.succ;"),n.say("SIM_UNLINK",{value:e.text(i),after:e.text(a)}),e.marks({tmp:a,node:i})),n.emitted.push(e.text(i)),n.frame(s.at("return node.element;"),n.say("SIM_RETURN",{value:e.text(i)}))):n.frame(s.at('System.out.println("Elementot ne postoi vo listata");'),n.say("SIM_FIND_NO",{value:n.text(t)}),e.marks({tmp:a}))}),find:rt(!1,Je.find,1,"value",(e,[t])=>{e.r.frame(1,e.r.say("SIM_BEGIN"));const n=rn(e,Je.find,t);e.r.emitted.push(n===null?"null":e.text(n))}),mirror:rt(!1,Je.mirror,0,"",e=>{const{r:t}=e,n=Je.mirror;if(t.frame(1,t.say("SIM_BEGIN")),e.first===null)return t.frame(n.at("if (first != null)"),t.say("SIM_EMPTY"));let s=e.first,i=null,a=null;for(t.frame(n.at("SLLNode<E> newsucc = null;"),t.say("SIM_MIRROR"),e.marks({tmp:s}));s!==null;)a=e.succ(s),t.frame(n.at("next = tmp.succ;"),t.say("SIM_SET",{what:"next",to:e.text(a)}),e.marks({tmp:s,newsucc:i,next:a})),e.setSucc(s,i),t.frame(n.at("tmp.succ = newsucc;"),t.say("SIM_SET",{what:"tmp.succ",to:e.text(i)}),e.marks({tmp:s,newsucc:i,next:a})),i=s,s=a,t.frame(n.at("tmp = next;"),t.say("SIM_MIRROR_STEP"),e.marks({tmp:s,newsucc:i}));e.first=i,t.frame(n.at("first = newsucc;"),t.say("SIM_SET",{what:"first",to:e.text(i)}),e.marks({newsucc:i}))})},si={"insert-first":rt(!0,it.insertFirst,1,"value",(e,[t])=>{e.r.frame(1,e.r.say("SIM_BEGIN")),Bs(e,it.insertFirst,t)}),"insert-last":rt(!0,it.insertLast,1,"value",(e,[t])=>{e.r.frame(1,e.r.say("SIM_BEGIN")),Ki(e,it.insertLast,t)}),"insert-after":rt(!0,it.insertAfter,2,"value, after",(e,[t,n])=>{const{r:s}=e,i=it.insertAfter;s.frame(1,s.say("SIM_BEGIN"));const a=rn(e,i,n);if(a===null)throw new Oe("SIM_FIND_NO",{value:s.text(n)});if(e.same(a,e.last))return s.frame(i.at("insertLast(o);"),s.say("SIM_AFTER_LAST"),e.marks({after:a})),Ki(e,i,t);const o=e.make(t,a,e.succ(a));s.frame(i.at("DLLNode<E> ins = new DLLNode<E>(o, after, after.succ);"),s.say("SIM_NEW_NODE_BETWEEN",{value:s.text(t),a:e.text(a),b:e.text(e.succ(a))}),e.marks({after:a,ins:o})),e.setPred(e.succ(a),o),s.frame(i.at("after.succ.pred = ins;"),s.say("SIM_SET",{what:"after.succ.pred",to:e.text(o)}),e.marks({after:a,ins:o})),e.setSucc(a,o),s.frame(i.at("after.succ = ins;"),s.say("SIM_SET",{what:"after.succ",to:e.text(o)}),e.marks({after:a,ins:o}))}),"insert-before":rt(!0,it.insertBefore,2,"value, before",(e,[t,n])=>{const{r:s}=e,i=it.insertBefore;s.frame(1,s.say("SIM_BEGIN"));const a=rn(e,i,n);if(a===null)throw new Oe("SIM_FIND_NO",{value:s.text(n)});if(e.same(a,e.first))return s.frame(i.at("insertFirst(o);"),s.say("SIM_BEFORE_FIRST"),e.marks({before:a})),Bs(e,i,t);const o=e.make(t,e.pred(a),a);s.frame(i.at("DLLNode<E> ins = new DLLNode<E>(o, before.pred, before);"),s.say("SIM_NEW_NODE_BETWEEN",{value:s.text(t),a:e.text(e.pred(a)),b:e.text(a)}),e.marks({before:a,ins:o})),e.setSucc(e.pred(a),o),s.frame(i.at("before.pred.succ = ins;"),s.say("SIM_SET",{what:"before.pred.succ",to:e.text(o)}),e.marks({before:a,ins:o})),e.setPred(a,o),s.frame(i.at("before.pred = ins;"),s.say("SIM_SET",{what:"before.pred",to:e.text(o)}),e.marks({before:a,ins:o}))}),delete:rt(!0,it.delete,1,"value",(e,[t])=>{const{r:n}=e,s=it.delete;n.frame(1,n.say("SIM_BEGIN"));const i=rn(e,s,t);if(i===null)throw new Oe("SIM_FIND_NO",{value:n.text(t)});if(e.same(i,e.first))return n.frame(s.at("return deleteFirst();"),n.say("SIM_DELETE_FIRST"),e.marks({node:i})),Pa(e,s);if(e.same(i,e.last))return n.frame(s.at("return deleteLast();"),n.say("SIM_DELETE_LAST"),e.marks({node:i})),No(e,s);e.setSucc(e.pred(i),e.succ(i)),n.frame(s.at("node.pred.succ = node.succ;"),n.say("SIM_SET",{what:"node.pred.succ",to:e.text(e.succ(i))}),e.marks({node:i})),e.setPred(e.succ(i),e.pred(i)),n.frame(s.at("node.succ.pred = node.pred;"),n.say("SIM_SET",{what:"node.succ.pred",to:e.text(e.pred(i))}),e.marks({node:i})),n.emitted.push(e.text(i)),n.frame(s.at("return node.element;"),n.say("SIM_RETURN",{value:e.text(i)}))}),mirror:rt(!0,it.mirror,0,"",e=>{const{r:t}=e,n=it.mirror;let s=null,i=e.first;for(t.frame(n.at("DLLNode<E> current = first;"),t.say("SIM_MIRROR"),e.marks({current:i})),e.last=e.first,t.frame(n.at("last = first;"),t.say("SIM_SET",{what:"last",to:e.text(e.first)}),e.marks({current:i}));i!==null;)s=e.pred(i),e.setPred(i,e.succ(i)),e.setSucc(i,s),t.frame(n.at("current.succ = tmp;"),t.say("SIM_SWAP_LINKS",{value:e.text(i)}),e.marks({current:i,tmp:s})),i=e.pred(i),t.frame(n.at("current = current.pred;"),t.say("SIM_WALK",{value:e.text(i)}),e.marks({current:i,tmp:s}));s!==null&&e.pred(s)!==null?(e.first=e.pred(s),t.frame(n.at("first=tmp.pred;"),t.say("SIM_SET",{what:"first",to:e.text(e.first)}),e.marks({tmp:s}))):t.frame(n.at("if(tmp!=null && tmp.pred!=null)"),t.say("SIM_END"))}),"bubble-sort":rt(!0,it.bubbleSort,0,"",e=>{const{r:t}=e,n=it.bubbleSort;t.frame(1,t.say("SIM_BEGIN"));let s=!0;for(;s;){s=!1;let i=e.first;for(t.frame(n.at("DLLNode<E> tmp = first;"),t.say("SIM_PASS"),{...e.marks({tmp:i}),watch:[["flipped",s]]});i!==null&&e.succ(i)!==null;){const a=e.succ(i),o=e.text(i),l=e.text(a);if(Ze(t.heap,e.elem(i),e.elem(a))>0){const r=e.elem(i);e.setElem(i,e.elem(a)),e.setElem(a,r),s=!0,t.frame(n.at("tmp.succ.element = temp;"),t.say("SIM_SWAPPED",{a:o,b:l}),{...e.marks({tmp:i,"tmp.succ":a}),watch:[["flipped",s]]})}else t.frame(n.at("if (tmp.element.compareTo"),t.say("SIM_CMP_KEEP",{a:o,b:l}),{...e.marks({tmp:i,"tmp.succ":a}),watch:[["flipped",s]]});i=a}}t.frame(n.lines.length,t.say("SIM_END"))})},Gi={insertfirst:"insert-first",insertlast:"insert-last",insertafter:"insert-after",insertbefore:"insert-before",reverse:"mirror",remove:"delete",search:"find",bubble:"bubble-sort"},ii=e=>e&&Array.isArray(e.f)?e.f:[],$o=/^(succ|next|link|nxt)$/i,Ao=["element","elem","info","data","value","val","item","key"];function Da(e,t){if(!G(t)||!e.heap.has(t.r))return null;const n=e.heap.get(t.r),s=ii(n),i=s.find(o=>$o.test(o[0]))?.[0]??s.find(o=>o[2]===n.c)?.[0];if(!i)return null;const a=Ao.map(o=>s.find(l=>l[0].toLowerCase()===o)?.[0]).find(Boolean)??s.find(o=>o[0]!==i)?.[0];return a?{c:n.c,f:s.map(o=>[o[0],null,o[2]]),next:i,elem:a}:null}const ja={c:"SLLNode",f:[["element",null,"E"],["succ",null,"SLLNode"]],next:"succ",elem:"element"};function $t(e,t,n){const s=e.heap.field(t,n);return Re(s)?Number(s.v):0}function Dt(e,t,n,s){const i=e.heap.field(t,n);e.heap.setField(t,n,{t:Re(i)?i.t:"int",v:String(s)})}function Ks(e,t,n,s){return{r:e.heap.add({k:"obj",c:t.c,f:t.f.map(([i,,a])=>[i,i===t.elem?n:i===t.next?s:null,a])})}}const zo=oe(`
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
}`),Ro=oe(`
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
}`),Oo=oe(`
// java.util.Stack, a Python list or a C++ stack: the top is the last element
stack.push(x);       // x goes after the last element
stack.pop();         // the last element is removed and returned
stack.peek();        // the last element is returned`),Co=oe(`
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
}`),Po=oe(`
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
}`),Do=oe(`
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
}`),qn=oe(`
// java.util.Queue/Deque, a Python deque or a C++ queue/deque: the front is the first element
queue.add(x);        // enqueue: x goes after the last element
queue.poll();        // dequeue: the first element is removed and returned
queue.peek();        // the first element is returned
deque.addFirst(x);   // enqueue-front: x goes before the first element
deque.pollLast();    // dequeue-rear: the last element is removed and returned`),Wi=`
// reverses the stack with the help of a queue
public static <E> void reverse(Stack<E> stack) {
    Queue<E> queue = new LinkedQueue<E>();
    while (!stack.isEmpty())
        queue.enqueue(stack.pop());
    while (!queue.isEmpty())
        stack.push(queue.dequeue());
}`,Zi=`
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
}`,Yi=`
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
}`,Xi=`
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
}`;function jo(e,t){if(!G(t)||!e.heap.has(t.r))return null;const n=e.heap.get(t.r);if(n.k==="coll"||n.k==="arr")return n.k==="coll"&&/^(Stack|ArrayList|list|Vector)$|^(stack|vector)</.test(n.c)?{kind:"list",id:t.r}:null;if(n.k!=="obj")return null;const s=ii(n),i=s.filter(l=>G(l[1])&&e.heap.has(l[1].r)&&e.heap.get(l[1].r).k==="arr"),a=l=>s.find(r=>l.test(r[0])&&Re(r[1])&&/^(int|Integer|long|short)$/.test(r[1].t))?.[0];if(i.length===1&&!a(/^(front|rear)$/i)){const l=a(/^(depth|size|count|n|length)$/i);if(l)return{kind:"array",id:t.r,elems:i[0][1].r,count:l};const r=a(/^top$/i);if(r)return{kind:"array",id:t.r,elems:i[0][1].r,count:r,topIndex:!0}}const o=s.find(l=>/^(top|head|first)$/i.test(l[0])&&(l[1]===null||G(l[1])));if(o&&(/stack/i.test(n.c)||/^top$/i.test(o[0]))&&!s.some(l=>/^(rear|last|tail)$/i.test(l[0]))){const l=o[1]===null?ja:Da(e,o[1]);return l?{kind:"linked",id:t.r,top:o[0],size:s.find(r=>/^(size|count|length|n)$/i.test(r[0]))?.[0]??null,node:l}:null}return null}class sn{constructor(t,n){this.r=t,this.s=n}r;s;size(){const{r:t,s:n}=this;if(n.kind==="list")return t.heap.cells(n.id).length;if(n.kind==="array")return $t(t,n.id,n.count)+(n.topIndex?1:0);let s=0;for(let i=t.heap.field(n.id,n.top);G(i)&&s<1e4;i=t.heap.field(i.r,n.node.next))s++;return s}peek(){const{r:t,s:n}=this;if(!this.size())throw new Oe("SIM_EMPTY_STACK");if(n.kind==="list")return t.heap.cells(n.id).at(-1)??null;if(n.kind==="array")return t.heap.cell(n.elems,this.size()-1);const s=t.heap.field(n.id,n.top);return t.heap.field(s.r,n.node.elem)}push(t){const{r:n,s}=this;if(s.kind==="list")n.heap.cells(s.id).push(t),n.heap.get(s.id).n=n.heap.cells(s.id).length;else if(s.kind==="array"){const i=this.size();if(i>=n.heap.cells(s.elems).length)throw new Oe("SIM_FULL");n.heap.setCell(s.elems,i,t),Dt(n,s.id,s.count,$t(n,s.id,s.count)+1)}else n.heap.setField(s.id,s.top,Ks(n,s.node,t,n.heap.field(s.id,s.top))),s.size&&Dt(n,s.id,s.size,$t(n,s.id,s.size)+1)}pop(){const{r:t,s:n}=this,s=this.peek();if(n.kind==="list")t.heap.cells(n.id).pop(),t.heap.get(n.id).n=t.heap.cells(n.id).length;else if(n.kind==="array")Dt(t,n.id,n.count,$t(t,n.id,n.count)-1),t.heap.setCell(n.elems,this.size(),null);else{const i=t.heap.field(n.id,n.top);n.size&&Dt(t,n.id,n.size,$t(t,n.id,n.size)-1),t.heap.setField(n.id,n.top,t.heap.field(i.r,n.node.next))}return s}topNode(){return this.s.kind==="linked"?this.r.heap.field(this.s.id,this.s.top):null}clear(){for(;this.size();)this.pop()}}const dn=e=>e.kind==="array"?zo:e.kind==="linked"?Ro:Oo,Ts=e=>({t:"char",v:e}),xn=e=>Number.isInteger(e)?e.toFixed(1):String(e),Qi=e=>({t:"Double",v:xn(e)});function Ls(e){if(!Re(e))throw new Oe("SIM_NEEDS_TEXT");return e.v}const ai={push:{args:1,usage:"value",code:dn,run:(e,t,[n])=>{const s=dn(t),i=new sn(e,t);e.frame(1,e.say("SIM_PUSH",{value:e.text(n)}),{nodes:t.kind==="linked"&&i.topNode()?[{name:"top",v:i.topNode()}]:[]}),i.push(n),e.frame(t.kind==="array"?s.at("elems[depth++] = x;"):t.kind==="linked"?s.at("top = new SLLNode<E>(x, top);"):s.at("stack.push(x);"),e.say("SIM_PUSHED",{value:e.text(n),n:i.size()}),{nodes:t.kind==="linked"?[{name:"top",v:i.topNode()}]:[]})}},pop:{args:0,usage:"",code:dn,run:(e,t)=>{const n=dn(t),s=new sn(e,t);if(e.frame(t.kind==="list"?n.at("stack.pop();"):n.at("public E pop()"),e.say("SIM_POP"),{nodes:t.kind==="linked"&&s.topNode()?[{name:"top",v:s.topNode()}]:[]}),!s.size()){e.frame(t.kind==="list"?n.at("stack.pop();"):n.at("throw new NoSuchElementException();"),e.say("SIM_EMPTY_STACK"));return}const i=s.pop();e.emitted.push(e.text(i)),e.frame(t.kind==="array"?n.at("elems[depth] = null;"):t.kind==="linked"?n.at("top = top.succ;"):n.at("stack.pop();"),e.say("SIM_POPPED",{value:e.text(i),n:s.size()}),{nodes:t.kind==="linked"&&s.topNode()?[{name:"top",v:s.topNode()}]:[]})}},peek:{args:0,usage:"",code:dn,run:(e,t)=>{const n=dn(t),s=new sn(e,t);if(!s.size()){e.frame(t.kind==="list"?n.at("stack.peek();"):n.at("throw new NoSuchElementException();",n.at("public E peek()")),e.say("SIM_EMPTY_STACK"));return}const i=s.peek();e.emitted.push(e.text(i)),e.frame(t.kind==="array"?n.at("return elems[depth - 1];"):t.kind==="linked"?n.at("return top.element;"):n.at("stack.peek();"),e.say("SIM_PEEK",{value:e.text(i)}),{nodes:t.kind==="linked"?[{name:"top",v:s.topNode()}]:[]})}},reverse:{args:0,usage:"",code:()=>oe(Wi),run:(e,t)=>{const n=oe(Wi),s=new sn(e,t),i=e.heap.add({k:"coll",c:"LinkedQueue",n:0,e:[]});e.set("queue",{r:i});const a=()=>e.heap.cells(i);for(e.frame(n.at("Queue<E> queue = new LinkedQueue<E>();"),e.say("SIM_REVERSE_STACK"));s.size();){const o=s.pop();a().push(o),e.heap.get(i).n=a().length,e.frame(n.at("queue.enqueue(stack.pop());"),e.say("SIM_STACK_TO_QUEUE",{value:e.text(o)}))}for(;a().length;){const o=a().shift();e.heap.get(i).n=a().length,s.push(o),e.frame(n.at("stack.push(queue.dequeue());"),e.say("SIM_QUEUE_TO_STACK",{value:e.text(o)}))}e.unset("queue"),e.frame(n.lines.length,e.say("SIM_END"))}},"evaluate-postfix":{args:1,usage:'"3 4 + 2 *"',code:()=>oe(Zi),run:(e,t,[n])=>{const s=oe(Zi),i=Ls(n),a=new sn(e,t),o=a.size()>0;a.clear(),e.frame(s.at("LinkedStack<Double> stack"),e.say(o?"SIM_STACK_EMPTIED":"SIM_POSTFIX",{expr:i}),{watch:[["izraz",i]]});const l=u=>({watch:[["izraz",`${i.slice(0,u)}⟦${i[u]??""}⟧${i.slice(u+1)}`]]}),r=u=>Number(e.text(u));for(let u=0;u<i.length;u++){const d=i[u];if(d===" ")continue;if(/\d/.test(d)){a.push(Qi(Number(d))),e.frame(s.at("stack.push((double) c - '0');"),e.say("SIM_PUSH_NUMBER",{value:d}),l(u));continue}if(a.size()<2){e.emitted.push("null"),e.frame(s.at('System.out.println("Nevaliden vlez - nedostasuva operand'),e.say("SIM_MISSING_OPERAND",{i:u}),l(u));return}const m=a.pop(),b=a.pop(),S=r(b),M=r(m),E=d==="+"?S+M:d==="*"||d==="x"?S*M:d==="-"?S-M:d==="/"?S/M:NaN;if(e.frame(s.at("Double pretposleden_broj = stack.pop();"),e.say("SIM_POP_TWO",{a:xn(S),b:xn(M),op:d}),l(u)),Number.isNaN(E)){e.frame(s.at("switch (c) {"),e.say("SIM_UNKNOWN_OP",{op:d}),l(u));continue}a.push(Qi(E));const x=d==="+"?"case '+':":d==="*"?"case '*':":d==="x"?"case 'x':":d==="-"?"case '-':":"case '/':";e.frame(s.at(x)+1,e.say("SIM_PUSH_RESULT",{a:xn(S),b:xn(M),op:d,value:xn(E)}),l(u))}if(a.size()!==1){e.emitted.push("null"),e.frame(s.at('System.out.println("Nevaliden vlez - nedostasuva operator");'),e.say("SIM_MISSING_OPERATOR"));return}const c=a.pop();e.emitted.push(e.text(c)),e.frame(s.at("r = stack.pop();"),e.say("SIM_POSTFIX_RESULT",{value:e.text(c)}))}},"check-brackets":{args:1,usage:'"(a+b)*[c]"',code:()=>oe(Yi),run:(e,t,[n])=>{const s=oe(Yi),i=Ls(n),a=new sn(e,t);a.clear();const o=c=>({watch:[["izraz",`${i.slice(0,c)}⟦${i[c]??""}⟧${i.slice(c+1)}`]]});e.frame(s.at("LinkedStack<Character> stack"),e.say("SIM_BRACKETS",{expr:i}),{watch:[["izraz",i]]});const l={")":"(","]":"[","}":"{"};for(let c=0;c<i.length;c++){const u=i[c];if(u!==" "){if("({[".includes(u))a.push(Ts(u)),e.frame(s.at("stack.push(c);"),e.say("SIM_PUSH_BRACKET",{value:u}),o(c));else if(")}]".includes(u)){if(!a.size()){e.emitted.push("false"),e.frame(s.at("if (stack.isEmpty()) return false;"),e.say("SIM_BRACKET_NO_OPEN",{value:u}),o(c));return}const d=e.text(a.pop());if(d!==l[u]){e.emitted.push("false"),e.frame(s.at("return false;",s.at("char t = stack.pop();")),e.say("SIM_BRACKET_MISMATCH",{a:d,b:u}),o(c));return}e.frame(s.at("char t = stack.pop();"),e.say("SIM_BRACKET_MATCH",{a:d,b:u}),o(c))}}}const r=a.size()===0;e.emitted.push(String(r)),e.frame(s.at("return stack.isEmpty();"),e.say(r?"SIM_BRACKETS_OK":"SIM_BRACKETS_OPEN",{n:a.size()}))}},"infix-to-postfix":{args:1,usage:'"(a+b)*c"',code:()=>oe(Xi),run:(e,t,[n])=>{const s=oe(Xi),i=Ls(n),a=new sn(e,t);a.clear();const o=u=>"+-".includes(u)?1:"*/x".includes(u)?2:u==="^"?3:0;let l="";const r=()=>{e.emitted.length=0,e.emitted.push(...l.split(""))},c=u=>({watch:[["izraz",`${i.slice(0,u)}⟦${i[u]??""}⟧${i.slice(u+1)}`],["postfix",l||'""']]});e.frame(s.at("LinkedStack<Character> stack"),e.say("SIM_INFIX",{expr:i}),c(-1));for(let u=0;u<i.length;u++){const d=i[u];if(d!==" ")if(/[\p{L}\p{N}]/u.test(d))l+=d,r(),e.frame(s.at("postfix += c;"),e.say("SIM_OPERAND_OUT",{value:d}),c(u));else if(d==="(")a.push(Ts(d)),e.frame(s.at("stack.push(c);"),e.say("SIM_PUSH_BRACKET",{value:d}),c(u));else if(d===")"){for(;a.size()&&e.text(a.peek())!=="(";)l+=e.text(a.pop()),r(),e.frame(s.at("postfix += stack.pop();"),e.say("SIM_OPERATOR_OUT",{value:l.at(-1)}),c(u));a.size()&&a.pop(),e.frame(s.at("stack.pop();",s.at("} else if (c == ')') {")),e.say("SIM_DROP_BRACKET"),c(u))}else{for(;a.size()&&o(e.text(a.peek()))>=o(d);){const m=e.text(a.pop());l+=m,r(),e.frame(s.at("postfix += stack.pop();",s.at("priority(stack.peek()) >= priority(c)")-1),e.say("SIM_PRIORITY_OUT",{value:m,op:d}),c(u))}a.push(Ts(d)),e.frame(s.at("stack.push(c);",s.at("priority(stack.peek()) >= priority(c)")),e.say("SIM_PUSH_OPERATOR",{value:d}),c(u))}}for(;a.size();)l+=e.text(a.pop()),r(),e.frame(s.at("postfix += stack.pop();",s.at("while (!stack.isEmpty())",s.at("stack.push(c);",s.at("priority(stack.peek()) >= priority(c)")))),e.say("SIM_OPERATOR_OUT",{value:l.at(-1)}),c(i.length));e.frame(s.at("return postfix;"),e.say("SIM_POSTFIX_DONE",{value:l}),c(i.length))}}};function Vo(e,t){if(!G(t)||!e.heap.has(t.r))return null;const n=e.heap.get(t.r);if(n.k==="coll")return/Deque|^LinkedList$|^deque$|^deque<|^queue<|Queue$|^list$|^ArrayList$/.test(n.c)&&!/^Priority/.test(n.c)?{kind:"list",id:t.r,deque:/Deque|^LinkedList$|^deque/.test(n.c)}:null;if(n.k!=="obj")return null;const s=ii(n),i=d=>s.find(m=>d.test(m[0]))?.[0],a=d=>s.find(m=>d.test(m[0])&&Re(m[1]))?.[0],o=s.filter(d=>G(d[1])&&e.heap.has(d[1].r)&&e.heap.get(d[1].r).k==="arr"),l=a(/^front$/i),r=a(/^rear$/i);if(o.length===1&&l&&r)return{kind:"array",id:t.r,elems:o[0][1].r,front:l,rear:r,length:a(/^(length|size|count|n)$/i)??null};const c=s.find(d=>/^(front|head|first)$/i.test(d[0])&&(d[1]===null||G(d[1]))),u=s.find(d=>/^(rear|tail|last)$/i.test(d[0])&&(d[1]===null||G(d[1])));if(c&&u&&(/queue/i.test(n.c)||/^front$/i.test(c[0]))){const d=c[1]===null?ja:Da(e,c[1]);return!d||i(/^(pred|prev)$/i)?null:{kind:/priority/i.test(n.c)?"priority":"linked",id:t.r,front:c[0],rear:u[0],length:a(/^(length|size|count|n)$/i)??null,node:d}}return null}const Kt=e=>e.kind==="array"?Co:e.kind==="linked"?Po:e.kind==="priority"?Do:qn;function je(e,t,n={}){if(t.kind!=="linked"&&t.kind!=="priority")return{nodes:[]};const s={front:e.heap.field(t.id,t.front),rear:e.heap.field(t.id,t.rear),...n};return{nodes:Object.entries(s).filter(([,i])=>G(i)).map(([i,a])=>({name:i,v:a}))}}function at(e,t){if(t.kind==="list")return e.heap.cells(t.id).length;if(t.length)return $t(e,t.id,t.length);if(t.kind==="array")return e.heap.cells(t.elems).filter(s=>s!==null).length;let n=0;for(let s=e.heap.field(t.id,t.front);G(s)&&n<1e4;s=e.heap.field(s.r,t.node.next))n++;return n}function Ln(e,t,n){t.length&&Dt(e,t.id,t.length,$t(e,t.id,t.length)+n)}const oi={enqueue:{args:1,usage:"value",code:Kt,run:(e,t,[n])=>{const s=Kt(t),i=e.text(n);if(t.kind==="list"){e.heap.cells(t.id).push(n),e.heap.get(t.id).n=e.heap.cells(t.id).length,e.frame(s.at("queue.add(x);"),e.say("SIM_ENQUEUED",{value:i,n:at(e,t)}));return}if(t.kind==="array"){const c=e.heap.cells(t.elems).length;if(e.frame(1,e.say("SIM_ENQUEUE",{value:i})),at(e,t)===c){e.frame(s.at("throw new NoSuchElementException();"),e.say("SIM_QUEUE_FULL"));return}const u=$t(e,t.id,t.rear);e.heap.setCell(t.elems,u,n),Dt(e,t.id,t.rear,u+1),e.frame(s.at("elems[rear++] = x;"),e.say("SIM_PUT_AT",{value:i,i:u})),u+1===c&&(Dt(e,t.id,t.rear,0),e.frame(s.at("if (rear == elems.length) rear = 0;"),e.say("SIM_WRAP",{what:"rear"}))),Ln(e,t,1),e.frame(s.at("length++;"),e.say("SIM_ENQUEUED",{value:i,n:at(e,t)}));return}if(t.kind==="linked"){const c=Ks(e,t.node,n,null);e.frame(s.at("SLLNode<E> latest"),e.say("SIM_NEW_NODE",{value:i}),je(e,t,{latest:c}));const u=e.heap.field(t.id,t.rear);u!==null?(e.heap.setField(u.r,t.node.next,c),e.frame(s.at("rear.succ = latest;"),e.say("SIM_SET",{what:"rear.succ",to:i}),je(e,t,{latest:c})),e.heap.setField(t.id,t.rear,c),e.frame(s.at("rear = latest;"),e.say("SIM_SET",{what:"rear",to:i}),je(e,t))):(e.heap.setField(t.id,t.front,c),e.heap.setField(t.id,t.rear,c),e.frame(s.at("front = rear = latest;"),e.say("SIM_SET",{what:"front = rear",to:i}),je(e,t))),Ln(e,t,1),e.frame(s.at("length++;"),e.say("SIM_ENQUEUED",{value:i,n:at(e,t)}),je(e,t));return}const a=t.node.next,o=t.node.elem,l=Ks(e,t.node,n,null);let r=e.heap.field(t.id,t.front);if(e.frame(s.at("SLLNode<E> latest"),e.say("SIM_NEW_NODE",{value:i}),je(e,t,{latest:l,previous:r})),at(e,t)===0||r===null)e.heap.setField(t.id,t.front,l),e.heap.setField(t.id,t.rear,l),e.frame(s.at("front = rear = latest;"),e.say("SIM_SET",{what:"front = rear",to:i}),je(e,t));else if(Ze(e.heap,n,e.heap.field(r.r,o))<0)e.heap.setField(l.r,a,r),e.frame(s.at("latest.succ = front;"),e.say("SIM_SMALLEST_FIRST",{value:i}),je(e,t,{latest:l})),e.heap.setField(t.id,t.front,l),e.frame(s.at("front = latest;"),e.say("SIM_SET",{what:"front",to:i}),je(e,t));else{let c=!0;for(;e.heap.field(r.r,a)!==null;){const u=e.heap.field(r.r,a);if(Ze(e.heap,n,e.heap.field(u.r,o))<0){e.heap.setField(l.r,a,u),e.heap.setField(r.r,a,l),c=!1,e.frame(s.at("previous.succ = latest;"),e.say("SIM_INSERT_BEFORE",{value:i,before:e.text(e.heap.field(u.r,o))}),je(e,t,{latest:l,previous:r}));break}r=u,e.frame(s.at("previous = previous.succ;"),e.say("SIM_WALK_PREVIOUS",{value:e.text(e.heap.field(u.r,o))}),je(e,t,{latest:l,previous:r}))}c&&(e.heap.setField(e.heap.field(t.id,t.rear).r,a,l),e.heap.setField(t.id,t.rear,l),e.frame(s.at("rear = latest;",s.at("if (is_latest_max){")),e.say("SIM_LARGEST_LAST",{value:i}),je(e,t)))}Ln(e,t,1),e.frame(s.at("length++;"),e.say("SIM_ENQUEUED",{value:i,n:at(e,t)}),je(e,t))}},dequeue:{args:0,usage:"",code:Kt,run:(e,t)=>{const n=Kt(t);if(!at(e,t)){e.frame(t.kind==="list"?n.at("queue.poll();"):n.at("throw new NoSuchElementException();",n.at("dequeue")),e.say("SIM_EMPTY_QUEUE"));return}if(t.kind==="list"){const a=e.heap.cells(t.id).shift();e.heap.get(t.id).n=e.heap.cells(t.id).length,e.emitted.push(e.text(a)),e.frame(n.at("queue.poll();"),e.say("SIM_DEQUEUED",{value:e.text(a),n:at(e,t)}));return}if(t.kind==="array"){const a=e.heap.cells(t.elems).length,o=$t(e,t.id,t.front),l=e.heap.cell(t.elems,o);e.frame(n.at("E frontmost = elems[front];"),e.say("SIM_FRONTMOST",{value:e.text(l),i:o})),e.heap.setCell(t.elems,o,null),Dt(e,t.id,t.front,o+1),e.frame(n.at("elems[front++] = null;"),e.say("SIM_FREED",{i:o})),o+1===a&&(Dt(e,t.id,t.front,0),e.frame(n.at("if (front == elems.length) front = 0;"),e.say("SIM_WRAP",{what:"front"}))),Ln(e,t,-1),e.emitted.push(e.text(l)),e.frame(n.at("return frontmost;"),e.say("SIM_DEQUEUED",{value:e.text(l),n:at(e,t)}));return}const s=e.heap.field(t.id,t.front),i=e.heap.field(s.r,t.node.elem);e.frame(n.at("E frontmost = front.element;"),e.say("SIM_FRONTMOST_NODE",{value:e.text(i)}),je(e,t)),e.heap.setField(t.id,t.front,e.heap.field(s.r,t.node.next)),e.frame(n.at("front = front.succ;"),e.say("SIM_SET",{what:"front",to:e.text(e.heap.field(t.id,t.front)===null?null:e.heap.field(e.heap.field(t.id,t.front).r,t.node.elem))}),je(e,t)),e.heap.field(t.id,t.front)===null&&(e.heap.setField(t.id,t.rear,null),e.frame(n.at("rear = null;"),e.say("SIM_SET",{what:"rear",to:"null"}),je(e,t))),Ln(e,t,-1),e.emitted.push(e.text(i)),e.frame(n.at("return frontmost;"),e.say("SIM_DEQUEUED",{value:e.text(i),n:at(e,t)}),je(e,t))}},peek:{args:0,usage:"",code:Kt,run:(e,t)=>{const n=Kt(t);if(!at(e,t)){e.frame(t.kind==="list"?n.at("queue.peek();"):n.at("throw new NoSuchElementException();",n.at("peek")),e.say("SIM_EMPTY_QUEUE"));return}const s=t.kind==="list"?e.heap.cells(t.id)[0]:t.kind==="array"?e.heap.cell(t.elems,$t(e,t.id,t.front)):e.heap.field(e.heap.field(t.id,t.front).r,t.node.elem);e.emitted.push(e.text(s)),e.frame(t.kind==="list"?n.at("queue.peek();"):t.kind==="array"?n.at("return elems[front];"):n.at("return front.element;"),e.say("SIM_PEEK",{value:e.text(s)}),je(e,t))}},"enqueue-front":{args:1,usage:"value",deque:!0,code:Kt,run:(e,t,[n])=>{e.heap.cells(t.id).unshift(n),e.heap.get(t.id).n=e.heap.cells(t.id).length,e.frame(qn.at("deque.addFirst(x);"),e.say("SIM_ENQUEUED_FRONT",{value:e.text(n),n:at(e,t)}))}},"dequeue-rear":{args:0,usage:"",deque:!0,code:Kt,run:(e,t)=>{if(!at(e,t))return e.frame(qn.at("deque.pollLast();"),e.say("SIM_EMPTY_QUEUE"));const n=e.heap.cells(t.id).pop();e.heap.get(t.id).n=e.heap.cells(t.id).length,e.emitted.push(e.text(n)),e.frame(qn.at("deque.pollLast();"),e.say("SIM_DEQUEUED",{value:e.text(n),n:at(e,t)}))}}},Ho={append:"push",postfix:"evaluate-postfix",evaluatepostfix:"evaluate-postfix",evalpostfix:"evaluate-postfix",brackets:"check-brackets",checkbrackets:"check-brackets",balanced:"check-brackets",infixtopostfix:"infix-to-postfix",top:"peek"},Uo={add:"enqueue",offer:"enqueue",poll:"dequeue",remove:"dequeue",addfirst:"enqueue-front",offerfirst:"enqueue-front",polllast:"dequeue-rear",removelast:"dequeue-rear",front:"peek"},Gs=e=>e&&Array.isArray(e.f)?e.f:[],Fo=["info","element","elem","data","value","val","item","key","content"];function qi(e,t){const n=Gs(t),s=c=>n.find(u=>c.test(u[0]))?.[0],i=Fo.map(c=>n.find(u=>u[0].toLowerCase()===c)?.[0]).find(Boolean),a=s(/^left$/i),o=s(/^right$/i);if(a&&o)return{kind:"binary",left:a,right:o,elem:i??n.find(c=>c[0]!==a&&c[0]!==o)?.[0]??"info",height:s(/^(height|h|ht)$/i)??null,parent:s(/^parent$/i)??null};const l=s(/^(first_?child|child|firstson|leftmostchild)$/i),r=s(/^(sibling|next_?sibling|right_?sibling|brother)$/i);return l&&r?{kind:"nary",left:l,right:r,elem:i??"element",height:null,parent:s(/^parent$/i)??null}:null}function Ji(e,t,n){if(!G(t)||!e.heap.has(t.r))return null;const s=e.heap.get(t.r);if(s.k!=="obj")return null;const i=qi(e,s),a=c=>({c:c.c,f:Gs(c).map(u=>[u[0],null,u[2]])});if(i){if(i.kind!==n)return null;const c=e.heap.add({k:"obj",c:i.kind==="nary"?"SLLTree":i.height?"AVLTree":"BinarySearchTree",f:[["root",t,s.c]]});return{...i,holder:c,root:"root",template:a(s),avl:i.height!==null}}const o=Gs(s).find(c=>/^(root|top|tree)$/i.test(c[0])&&(c[1]===null||G(c[1])));if(!o)return null;if(o[1]===null){const c=/avl/i.test(s.c);return n==="nary"?/sll|tree/i.test(s.c)&&!/binary|avl|btree|bst/i.test(s.c)?{kind:"nary",holder:t.r,root:o[0],left:"firstChild",right:"sibling",elem:"element",height:null,parent:"parent",template:{c:"SLLNode",f:[["parent",null,"SLLNode"],["sibling",null,"SLLNode"],["firstChild",null,"SLLNode"],["element",null,"E"]]},avl:!1}:null:{kind:"binary",holder:t.r,root:o[0],left:"left",right:"right",elem:"info",height:c?"height":null,parent:null,template:c?{c:"AVLNode",f:[["info",null,"E"],["left",null,"AVLNode"],["right",null,"AVLNode"],["height",null,"int"]]}:{c:"BNode",f:[["info",null,"E"],["left",null,"BNode"],["right",null,"BNode"]]},avl:c}}const l=e.heap.get(o[1].r),r=qi(e,l);return!r||r.kind!==n?null:{...r,holder:t.r,root:o[0],template:a(l),avl:r.height!==null||/avl/i.test(s.c)}}class He{constructor(t,n){this.r=t,this.s=n}r;s;get root(){return this.r.heap.field(this.s.holder,this.s.root)}set root(t){this.r.heap.setField(this.s.holder,this.s.root,t)}left(t){return G(t)?this.r.heap.field(t.r,this.s.left):null}right(t){return G(t)?this.r.heap.field(t.r,this.s.right):null}setLeft(t,n){if(!G(t))throw new Oe("SIM_NULL_POINTER");this.r.heap.setField(t.r,this.s.left,n)}setRight(t,n){if(!G(t))throw new Oe("SIM_NULL_POINTER");this.r.heap.setField(t.r,this.s.right,n)}info(t){return G(t)?this.r.heap.field(t.r,this.s.elem):null}setInfo(t,n){G(t)&&this.r.heap.setField(t.r,this.s.elem,n)}text(t){return G(t)?this.r.text(this.info(t)):"null"}height(t){if(!G(t)||!this.s.height)return-1;const n=this.r.heap.field(t.r,this.s.height);return Re(n)?Number(n.v):0}setHeight(t,n){G(t)&&this.s.height&&this.r.heap.setField(t.r,this.s.height,{t:"int",v:String(n)})}make(t){const n=this.s.template.f.map(([s,,i])=>[s,s===this.s.elem?t:s===this.s.height?{t:"int",v:"0"}:null,i]);return{r:this.r.heap.add({k:"obj",c:this.s.template.c,f:n})}}rings(t){return{nodes:Object.entries(t).filter(([,n])=>G(n)).map(([n,s])=>({name:n,v:s}))}}same(t,n){return t===null&&n===null||G(t)&&G(n)&&t.r===n.r}}const Qt=oe(`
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
}`),Va=oe(`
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
}`),Jn=oe(`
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
}`),ea=oe(`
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
}`),ta=oe(`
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
}`),Fn=oe(`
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
}`),Gt=oe(`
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
}`);function Bo(e,t){const{r:n}=e,s=Qt,i=n.text(t),a=l=>{if(l===null){const c=e.make(t);return n.frame(s.at("t = new BNode<E>(x, null, null);"),n.say("SIM_TREE_NEW",{value:i}),e.rings({t:c})),c}const r=Ze(n.heap,t,e.info(l));if(r<0){n.frame(s.at("} else if (x.compareTo(t.info) < 0) {"),n.say("SIM_GO_LEFT_OF",{value:i,node:e.text(l)}),e.rings({t:l}));const c=e.left(l);e.setLeft(l,a(c)),e.same(c,e.left(l))||n.frame(s.at("t.left = insert(x, t.left);"),n.say("SIM_SET",{what:`${e.text(l)}.left`,to:e.text(e.left(l))}),e.rings({t:l}))}else if(r>0){n.frame(s.at("} else if (x.compareTo(t.info) > 0) {"),n.say("SIM_GO_RIGHT_OF",{value:i,node:e.text(l)}),e.rings({t:l}));const c=e.right(l);e.setRight(l,a(c)),e.same(c,e.right(l))||n.frame(s.at("t.right = insert(x, t.right);"),n.say("SIM_SET",{what:`${e.text(l)}.right`,to:e.text(e.right(l))}),e.rings({t:l}))}else n.frame(s.at("} else;  // Duplicate; do nothing"),n.say("SIM_DUPLICATE",{value:i}),e.rings({t:l}));return l},o=e.root;n.frame(s.at("root = insert(x, root);"),n.say("SIM_TREE_INSERT",{value:i}),e.rings({root:o})),e.root=a(o),e.same(o,e.root)||n.frame(s.at("root = insert(x, root);"),n.say("SIM_SET",{what:"root",to:e.text(e.root)})),n.frame(s.at("return t;"),n.say("SIM_END"))}function Ko(e,t,n,s){const{r:i}=e;let a=n;for(;G(a);){if(e.left(a)===null)return i.frame(t.at("return t;",s),i.say("SIM_MIN_IS",{value:e.text(a)}),e.rings({min:a})),a;i.frame(t.at("return findMin(t.left);"),i.say("SIM_GO_LEFT_MIN",{node:e.text(a)}),e.rings({t:a})),a=e.left(a)}return null}function Go(e,t){const{r:n}=e,s=Qt,i=l=>s.at(l,s.at("private BNode<E> remove(")),a=(l,r)=>{const c=n.text(l);if(r===null)return n.frame(i("return t;   // Item not found"),n.say("SIM_TREE_NOT_FOUND",{value:c})),r;const u=Ze(n.heap,l,e.info(r));if(u<0){n.frame(i("if (x.compareTo(t.info) < 0) {"),n.say("SIM_GO_LEFT_OF",{value:c,node:e.text(r)}),e.rings({t:r}));const d=e.left(r);e.setLeft(r,a(l,d)),e.same(d,e.left(r))||n.frame(i("t.left = remove(x, t.left);"),n.say("SIM_SET",{what:`${e.text(r)}.left`,to:e.text(e.left(r))}),e.rings({t:r}))}else if(u>0){n.frame(i("} else if (x.compareTo(t.info) > 0) {"),n.say("SIM_GO_RIGHT_OF",{value:c,node:e.text(r)}),e.rings({t:r}));const d=e.right(r);e.setRight(r,a(l,d)),e.same(d,e.right(r))||n.frame(i("t.right = remove(x, t.right);"),n.say("SIM_SET",{what:`${e.text(r)}.right`,to:e.text(e.right(r))}),e.rings({t:r}))}else if(e.left(r)!==null&&e.right(r)!==null){n.frame(i("} else if (t.left != null && t.right != null) {"),n.say("SIM_TWO_CHILDREN",{value:e.text(r)}),e.rings({t:r}));const d=Ko(e,s,e.right(r),s.at("private BNode<E> findMin("));e.setInfo(r,e.info(d)),n.frame(i("t.info = findMin(t.right).info;"),n.say("SIM_COPY_MIN",{value:e.text(r)}),e.rings({t:r,min:d}));const m=e.right(r);e.setRight(r,a(e.info(r),m)),e.same(m,e.right(r))||n.frame(i("t.right = remove(t.info, t.right);"),n.say("SIM_SET",{what:`${e.text(r)}.right`,to:e.text(e.right(r))}),e.rings({t:r}))}else{const d=e.left(r)!==null?e.left(r):e.right(r);return n.frame(e.left(r)!==null?i("return t.left;"):i("return t.right;"),n.say(d===null?"SIM_REMOVE_LEAF":"SIM_REMOVE_ONE",{value:e.text(r),child:e.text(d)}),e.rings({t:r})),d}return r},o=e.root;n.frame(s.at("root = remove(x, root);"),n.say("SIM_TREE_REMOVE",{value:n.text(t)}),e.rings({root:o})),e.root=a(t,o),e.same(o,e.root)||n.frame(s.at("root = remove(x, root);"),n.say("SIM_SET",{what:"root",to:e.text(e.root)})),n.frame(s.at("private BNode<E> findMin(")-2,n.say("SIM_END"))}class na{constructor(t){this.t=t}t;get r(){return this.t.r}L(t,n=0){return Va.at(t,n)}update(t,n){const{t:s}=this,i=Math.max(s.height(s.left(t)),s.height(s.right(t)))+1;i!==s.height(t)?(s.setHeight(t,i),this.r.frame(n,this.r.say("SIM_HEIGHT",{value:s.text(t),h:i}),s.rings({t}))):s.setHeight(t,i)}rotateLeftChild(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> rotateWithLeftChild("),a=n.left(t);return s.frame(this.L("AVLNode<E> k1 = k2.left;",i),s.say("SIM_ROTATE_RIGHT",{k2:n.text(t),k1:n.text(a)}),n.rings({k2:t,k1:a})),n.setLeft(t,n.right(a)),s.frame(this.L("k2.left = k1.right;",i),s.say("SIM_SET",{what:`${n.text(t)}.left`,to:n.text(n.left(t))}),n.rings({k2:t,k1:a})),n.setRight(a,t),s.frame(this.L("k1.right = k2;",i),s.say("SIM_SET",{what:`${n.text(a)}.right`,to:n.text(t)}),n.rings({k2:t,k1:a})),n.setHeight(t,Math.max(n.height(n.left(t)),n.height(n.right(t)))+1),n.setHeight(a,Math.max(n.height(n.left(a)),n.height(t))+1),s.frame(this.L("k1.height = max(height(k1.left), k2.height) + 1;",i),s.say("SIM_HEIGHTS",{a:n.text(t),ha:n.height(t),b:n.text(a),hb:n.height(a)}),n.rings({k1:a})),a}rotateRightChild(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> rotateWithRightChild("),a=n.right(t);return s.frame(this.L("AVLNode<E> k2 = k1.right;",i),s.say("SIM_ROTATE_LEFT",{k1:n.text(t),k2:n.text(a)}),n.rings({k1:t,k2:a})),n.setRight(t,n.left(a)),s.frame(this.L("k1.right = k2.left;",i),s.say("SIM_SET",{what:`${n.text(t)}.right`,to:n.text(n.right(t))}),n.rings({k1:t,k2:a})),n.setLeft(a,t),s.frame(this.L("k2.left = k1;",i),s.say("SIM_SET",{what:`${n.text(a)}.left`,to:n.text(t)}),n.rings({k1:t,k2:a})),n.setHeight(t,Math.max(n.height(n.left(t)),n.height(n.right(t)))+1),n.setHeight(a,Math.max(n.height(n.right(a)),n.height(t))+1),s.frame(this.L("k2.height = max(height(k2.right), k1.height) + 1;",i),s.say("SIM_HEIGHTS",{a:n.text(t),ha:n.height(t),b:n.text(a),hb:n.height(a)}),n.rings({k2:a})),a}doubleLeft(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> doubleWithLeftChild(");return s.frame(this.L("k3.left = rotateWithRightChild(k3.left);",i),s.say("SIM_DOUBLE_LEFT",{value:n.text(t)}),n.rings({k3:t})),n.setLeft(t,this.rotateRightChild(n.left(t))),this.rotateLeftChild(t)}doubleRight(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> doubleWithRightChild(");return s.frame(this.L("k1.right = rotateWithLeftChild(k1.right);",i),s.say("SIM_DOUBLE_RIGHT",{value:n.text(t)}),n.rings({k1:t})),n.setRight(t,this.rotateLeftChild(n.right(t))),this.rotateRightChild(t)}balance(t){return G(t)?this.t.height(this.t.left(t))-this.t.height(this.t.right(t)):0}insert(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> insert("),a=r=>this.L(r,i),o=s.text(t),l=r=>{if(r===null){const u=n.make(t);return s.frame(a("t = new AVLNode<E>(x, null, null);"),s.say("SIM_TREE_NEW",{value:o}),n.rings({t:u})),u}const c=Ze(s.heap,t,n.info(r));return c<0?(s.frame(a("} else if (x.compareTo(t.info) < 0) {"),s.say("SIM_GO_LEFT_OF",{value:o,node:n.text(r)}),n.rings({t:r})),n.setLeft(r,l(n.left(r))),n.height(n.left(r))-n.height(n.right(r))===2&&(s.frame(a("if (height(t.left) - height(t.right) == 2) {"),s.say("SIM_UNBALANCED",{value:n.text(r),l:n.height(n.left(r)),r:n.height(n.right(r))}),{...n.rings({t:r}),watch:[["height(t.left)",n.height(n.left(r))],["height(t.right)",n.height(n.right(r))]]}),r=Ze(s.heap,t,n.info(n.left(r)))<0?this.rotateLeftChild(r):this.doubleLeft(r))):c>0?(s.frame(a("} else if (x.compareTo(t.info) > 0) {"),s.say("SIM_GO_RIGHT_OF",{value:o,node:n.text(r)}),n.rings({t:r})),n.setRight(r,l(n.right(r))),n.height(n.right(r))-n.height(n.left(r))===2&&(s.frame(a("if (height(t.right) - height(t.left) == 2) {"),s.say("SIM_UNBALANCED",{value:n.text(r),l:n.height(n.left(r)),r:n.height(n.right(r))}),{...n.rings({t:r}),watch:[["height(t.left)",n.height(n.left(r))],["height(t.right)",n.height(n.right(r))]]}),r=Ze(s.heap,t,n.info(n.right(r)))>0?this.rotateRightChild(r):this.doubleRight(r))):s.frame(a(";  // Duplicate; do nothing"),s.say("SIM_DUPLICATE",{value:o}),n.rings({t:r})),this.update(r,a("t.height = max(height(t.left), height(t.right)) + 1;")),r};s.frame(this.L("root = insert(x, root);"),s.say("SIM_TREE_INSERT",{value:o})),n.root=l(n.root),s.frame(this.L("root = insert(x, root);"),s.say("SIM_AVL_DONE",{value:n.text(n.root)}))}remove(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> remove("),a=l=>this.L(l,i),o=(l,r)=>{const c=s.text(l);if(r===null)return s.frame(a("return t;"),s.say("SIM_TREE_NOT_FOUND",{value:c})),r;const u=Ze(s.heap,l,n.info(r));if(u<0)s.frame(a("if (x.compareTo(t.info) < 0)"),s.say("SIM_GO_LEFT_OF",{value:c,node:n.text(r)}),n.rings({t:r})),n.setLeft(r,o(l,n.left(r)));else if(u>0)s.frame(a("else if (x.compareTo(t.info) > 0)"),s.say("SIM_GO_RIGHT_OF",{value:c,node:n.text(r)}),n.rings({t:r})),n.setRight(r,o(l,n.right(r)));else if(n.left(r)===null||n.right(r)===null){const m=n.left(r)!==null?n.left(r):n.right(r);s.frame(a(m===null?"t = null;":"t = tmp;"),s.say(m===null?"SIM_REMOVE_LEAF":"SIM_REMOVE_ONE",{value:n.text(r),child:n.text(m)}),n.rings({t:r})),r=m}else{let m=n.right(r);for(;n.left(m)!==null;)m=n.left(m);s.frame(a("tmp = findMin(t.right);"),s.say("SIM_TWO_CHILDREN_MIN",{value:n.text(r),min:n.text(m)}),n.rings({t:r,tmp:m})),n.setInfo(r,n.info(m)),s.frame(a("t.info = tmp.info;"),s.say("SIM_COPY_MIN",{value:n.text(r)}),n.rings({t:r})),n.setRight(r,o(n.info(r),n.right(r)))}if(r===null)return r;this.update(r,a("t.height = max(height(t.left), height(t.right)) + 1;"));const d=this.balance(r);return d>1||d<-1?(s.frame(a("int balance = getBalance(t);"),s.say("SIM_BALANCE",{value:n.text(r),b:d}),{...n.rings({t:r}),watch:[["balance",d]]}),d>1&&this.balance(n.left(r))>=0?this.rotateLeftChild(r):d>1?this.doubleLeft(r):this.balance(n.right(r))<=0?this.rotateRightChild(r):this.doubleRight(r)):r};s.frame(this.L("root = remove(x, root);"),s.say("SIM_TREE_REMOVE",{value:s.text(t)})),n.root=o(t,n.root),s.frame(this.L("root = remove(x, root);"),s.say("SIM_AVL_DONE",{value:n.text(n.root)}))}}const sa=e=>e.avl?Va:Qt;function Wo(e,t){const{r:n}=e,s=Qt,i=l=>s.at(l,s.at("private BNode<E> find(")),a=n.text(t);let o=e.root;for(n.frame(s.at("private BNode<E> find("),n.say("SIM_TREE_FIND",{value:a}),e.rings({t:o}));G(o);){const l=Ze(n.heap,t,e.info(o));if(l===0){n.visited.push(o),n.emitted.push(e.text(o)),n.frame(i("return t;    // Match"),n.say("SIM_FIND_OK",{value:a}),e.rings({t:o}));return}n.visited.push(o),n.frame(l<0?i("return find(x, t.left);"):i("return find(x, t.right);"),n.say(l<0?"SIM_GO_LEFT_OF":"SIM_GO_RIGHT_OF",{value:a,node:e.text(o)}),e.rings({t:o})),o=l<0?e.left(o):e.right(o)}n.emitted.push("null"),n.frame(i("return null;"),n.say("SIM_TREE_NOT_FOUND",{value:a}))}function ia(e,t){const{r:n}=e,s=Qt,i=s.at(t?"private BNode<E> findMax(":"private BNode<E> findMin("),a=l=>s.at(l,i);let o=e.root;if(o===null){n.emitted.push("null"),n.frame(a("return null;"),n.say("SIM_TREE_EMPTY"));return}for(;G(o);){n.visited.push(o);const l=t?e.right(o):e.left(o);if(l===null){n.emitted.push(e.text(o)),n.frame(a("return t;"),n.say(t?"SIM_MAX_IS":"SIM_MIN_IS",{value:e.text(o)}),e.rings({t:o}));return}n.frame(a(t?"return findMax(t.right);":"return findMin(t.left);"),n.say(t?"SIM_GO_RIGHT_MAX":"SIM_GO_LEFT_MIN",{node:e.text(o)}),e.rings({t:o})),o=l}}function Ns(e,t){const{r:n}=e,s=Jn,i=`${t}R`,a=s.at(`public void ${i}(`),o=c=>s.at(c,a),l=c=>{n.visited.push(c),n.emitted.push(e.text(c)),n.frame(o('System.out.print(n.info.toString()+" ");'),n.say("SIM_VISIT",{value:e.text(c)}),e.rings({n:c}))},r=(c,u)=>{G(c)&&(n.frame(o("if (n != null) {"),n.say("SIM_CALL",{call:`${i}(${e.text(c)})`}),{...e.rings({n:c}),watch:[["depth",u]]}),t==="preorder"&&l(c),r(e.left(c),u+1),t==="inorder"&&l(c),r(e.right(c),u+1),t==="postorder"&&l(c))};r(e.root,0),n.frame(s.lines.length,n.say("SIM_TRAVERSAL_DONE",{order:n.emitted.join(" ")}))}const ri={insert:{args:1,usage:"value",code:sa,run:(e,t,[n])=>t.avl?new na(new He(e,t)).insert(n):Bo(new He(e,t),n)},remove:{args:1,usage:"value",code:sa,run:(e,t,[n])=>t.avl?new na(new He(e,t)).remove(n):Go(new He(e,t),n)},find:{args:1,usage:"value",code:()=>Qt,run:(e,t,[n])=>Wo(new He(e,t),n)},"find-min":{args:0,usage:"",code:()=>Qt,run:(e,t)=>ia(new He(e,t),!1)},"find-max":{args:0,usage:"",code:()=>Qt,run:(e,t)=>ia(new He(e,t),!0)},inorder:{args:0,usage:"",code:()=>Jn,run:(e,t)=>Ns(new He(e,t),"inorder")},preorder:{args:0,usage:"",code:()=>Jn,run:(e,t)=>Ns(new He(e,t),"preorder")},postorder:{args:0,usage:"",code:()=>Jn,run:(e,t)=>Ns(new He(e,t),"postorder")},"inorder-nonrecursive":{args:0,usage:"",code:()=>ea,run:(e,t)=>{const n=new He(e,t),s=ea,i=e.heap.add({k:"coll",c:"ArrayStack",n:0,e:[]});e.set("s",{r:i});const a=()=>e.heap.cells(i),o=()=>e.heap.get(i).n=a().length;let l=n.root;for(e.frame(s.at("BNode<E> p = root;"),e.say("SIM_START_AT",{value:n.text(l)}),n.rings({p:l}));;){for(;G(l);)a().push(l),o(),e.frame(s.at("s.push(p);"),e.say("SIM_PUSH_NODE",{value:n.text(l)}),n.rings({p:l})),l=n.left(l);if(!a().length){e.frame(s.at("break;"),e.say("SIM_TRAVERSAL_DONE",{order:e.emitted.join(" ")}));break}l=a().at(-1),e.visited.push(l),e.emitted.push(n.text(l)),e.frame(s.at('System.out.print(p.info.toString()+" ");'),e.say("SIM_VISIT",{value:n.text(l)}),n.rings({p:l})),a().pop(),o(),l=n.right(l),e.frame(s.at("p = p.right;"),e.say(G(l)?"SIM_GO_RIGHT_SUB":"SIM_NO_RIGHT"),n.rings({p:l}))}}},"level-order":{args:0,usage:"",code:()=>ta,run:(e,t)=>{const n=new He(e,t),s=ta,i=e.heap.add({k:"coll",c:"LinkedQueue",n:0,e:[]});e.set("q",{r:i});const a=()=>e.heap.cells(i),o=()=>e.heap.get(i).n=a().length;for(n.root!==null&&(a().push(n.root),o(),e.frame(s.at("q.enqueue(root);"),e.say("SIM_ENQUEUE_NODE",{value:n.text(n.root)}),n.rings({root:n.root})));a().length;){const l=a().shift();o(),e.visited.push(l),e.emitted.push(n.text(l)),e.frame(s.at('System.out.print(n.info.toString() + " ");'),e.say("SIM_VISIT",{value:n.text(l)}),n.rings({n:l}));for(const[r,c]of[["left",n.left(l)],["right",n.right(l)]])c!==null&&(a().push(c),o(),e.frame(s.at(`q.enqueue(n.${r});`),e.say("SIM_ENQUEUE_NODE",{value:n.text(c)}),n.rings({n:l})))}e.frame(s.lines.length,e.say("SIM_TRAVERSAL_DONE",{order:e.emitted.join(" ")}))}},mirror:{args:0,usage:"",code:()=>Fn,run:(e,t)=>{const n=new He(e,t),s=Fn,i=o=>s.at(o,s.at("void mirrorR(")),a=o=>{if(!G(o))return;a(n.left(o)),a(n.right(o));const l=n.left(o);n.setLeft(o,n.right(o)),n.setRight(o,l),e.frame(i("node.right = tmp;"),e.say("SIM_SWAP_CHILDREN",{value:n.text(o)}),n.rings({node:o}))};e.frame(s.at("void mirrorR("),e.say("SIM_BEGIN")),a(n.root),e.frame(s.lines.length,e.say("SIM_END"))}},...Object.fromEntries(["leaves","inside-nodes","depth"].map(e=>[e,{args:0,usage:"",code:()=>Fn,run:(t,n)=>{const s=new He(t,n),i=Fn,a=e==="leaves"?"leavesR":e==="depth"?"depthR":"insideNodesR",o=i.at(`int ${a}(`),l=u=>i.at(u,o),r=u=>{if(!G(u))return 0;if(s.left(u)===null&&s.right(u)===null){const M=e==="leaves"?1:0;return t.frame(e==="leaves"?l("return 1;"):i.at("return 0;",l("if ((node.left == null)&&(node.right == null))")),t.say("SIM_LEAF_RETURNS",{value:s.text(u),n:M,call:a}),s.rings({node:u})),M}const m=r(s.left(u)),b=r(s.right(u)),S=e==="leaves"?m+b:e==="depth"?1+Math.max(m,b):m+b+1;return t.visited.push(u),t.frame(l(e==="leaves"?"return (leavesR(node.left) + leavesR(node.right));":e==="depth"?"return (1 + Math.max(":"return insideNodesR(node.left)"),t.say("SIM_NODE_RETURNS",{value:s.text(u),n:S,call:a}),s.rings({node:u})),S},c=r(s.root);t.emitted.push(String(c)),t.frame(o,t.say("SIM_RESULT",{call:a,n:c}))}}]))};function aa(e,t){const n=[e.root];for(;n.length;){const s=n.pop();if(!G(s))continue;if(Tt(e.r.heap,e.info(s),t))return s;const i=[];for(let a=e.left(s);G(a)&&i.length<1e3;a=e.right(a))i.push(a);n.push(...i.reverse())}return null}const Zo=(e,t)=>G(t)&&e.s.parent?e.r.heap.field(t.r,e.s.parent):null,li={"add-child":{args:2,usage:"parent, value",needs:"nary",code:()=>Gt,run:(e,t,[n,s])=>{const i=new He(e,t),a=Gt,o=aa(i,n);if(o===null)throw new Oe("SIM_TREE_NOT_FOUND",{value:e.text(n)});const l=i.make(s);e.frame(a.at("SLLNode<E> tmp = new SLLNode<E>(elem);"),e.say("SIM_NEW_NODE",{value:e.text(s)}),i.rings({curr:o,tmp:l})),e.heap.setField(l.r,t.right,i.left(o)),e.frame(a.at("tmp.sibling = curr.firstChild;"),e.say("SIM_SET",{what:"tmp.sibling",to:i.text(i.left(o))}),i.rings({curr:o,tmp:l})),i.setLeft(o,l),e.frame(a.at("curr.firstChild = tmp;"),e.say("SIM_SET",{what:"curr.firstChild",to:i.text(l)}),i.rings({curr:o,tmp:l})),t.parent&&(e.heap.setField(l.r,t.parent,o),e.frame(a.at("tmp.parent = curr;"),e.say("SIM_SET",{what:"tmp.parent",to:i.text(o)}),i.rings({curr:o,tmp:l})))}},remove:{args:1,usage:"value",needs:"nary",code:()=>Gt,run:(e,t,[n])=>{const s=new He(e,t),i=Gt,a=c=>i.at(c,i.at("public void remove(")),o=aa(s,n);if(o===null)throw new Oe("SIM_TREE_NOT_FOUND",{value:e.text(n)});const l=Zo(s,o);if(e.frame(a("SLLNode<E> curr = (SLLNode<E>) node;"),e.say("SIM_REMOVE_SUBTREE",{value:s.text(o)}),s.rings({curr:o})),l===null){s.root=null,e.frame(a("root = null;"),e.say("SIM_SET",{what:"root",to:"null"}));return}if(s.same(s.left(l),o)){s.setLeft(l,s.right(o)),e.frame(a("curr.parent.firstChild = curr.sibling;"),e.say("SIM_SET",{what:`${s.text(l)}.firstChild`,to:s.text(s.right(o))}),s.rings({curr:o}));return}let r=s.left(l);for(e.frame(a("SLLNode<E> tmp = curr.parent.firstChild;"),e.say("SIM_WALK",{value:s.text(r)}),s.rings({curr:o,tmp:r}));G(r)&&!s.same(s.right(r),o);)r=s.right(r),e.frame(a("tmp = tmp.sibling;"),e.say("SIM_WALK",{value:s.text(r)}),s.rings({curr:o,tmp:r}));e.heap.setField(r.r,t.right,s.right(o)),e.frame(a("tmp.sibling = curr.sibling;"),e.say("SIM_SET",{what:`${s.text(r)}.sibling`,to:s.text(s.right(o))}),s.rings({curr:o,tmp:r}))}},print:{args:0,usage:"",needs:"nary",code:()=>Gt,run:(e,t)=>{const n=new He(e,t),s=Gt,i=o=>s.at(o,s.at("void printTreeRecursive(")),a=(o,l)=>{if(G(o)){e.visited.push(o),e.emitted.push(`${"  ".repeat(l)}${n.text(o)}`),e.frame(i("System.out.println(node.getElement().toString());"),e.say("SIM_PRINT_LEVEL",{value:n.text(o),level:l}),{...n.rings({node:o}),watch:[["level",l]]});for(let r=n.left(o);G(r);r=n.right(r))a(r,l+1)}};a(n.root,0),e.frame(s.at("int countMaxChildrenRecursive(")-2,e.say("SIM_END"))}},"count-max-children":{args:0,usage:"",needs:"nary",code:()=>Gt,run:(e,t)=>{const n=new He(e,t),s=Gt,i=l=>s.at(l,s.at("int countMaxChildrenRecursive(")),a=l=>{let r=0;for(let u=n.left(l);G(u);u=n.right(u))r++;e.frame(i("int t = childCount(node);"),e.say("SIM_CHILD_COUNT",{value:n.text(l),n:r}),n.rings({node:l}));let c=r;for(let u=n.left(l);G(u);u=n.right(u))c=Math.max(c,a(u));return e.visited.push(l),c};if(n.root===null)throw new Oe("SIM_TREE_EMPTY");const o=a(n.root);e.emitted.push(String(o)),e.frame(i("return t;"),e.say("SIM_RESULT",{call:"countMaxChildren",n:o}))}}},oa={add:"insert",put:"insert",delete:"remove",search:"find",contains:"find",findmin:"find-min",min:"find-min",findmax:"find-max",max:"find-max","in-order":"inorder","pre-order":"preorder","post-order":"postorder",inordernonrecursive:"inorder-nonrecursive",levelorder:"level-order",bfs:"level-order",insidenodes:"inside-nodes",height:"depth",addchild:"add-child",printtree:"print",countmaxchildren:"count-max-children"},ra=["array","stack","queue","heap","hash","graph","tree","nary","dll","sll"],la={array:Object.keys(qs),stack:Object.keys(ai),queue:Object.keys(oi),heap:[...Object.keys(ti).filter(e=>e!=="remove-top"),"remove-max","remove-min"],hash:Object.keys(ei),graph:Object.keys(Js),tree:Object.keys(ri),nary:Object.keys(li),dll:Object.keys(si),sll:Object.keys(ni)},ca={array:uo,stack:Ho,queue:Uo,heap:wo,hash:So,graph:po,tree:oa,nary:oa,dll:Gi,sll:Gi},Yo={array:qs,stack:ai,queue:oi,heap:ti,hash:ei,graph:Js,tree:ri,nary:li,dll:si,sll:ni},Ha=e=>e.trim().toLowerCase().replace(/[\s_]+/g,"-"),$s=e=>Ha(e).replace(/-/g,"");function ua(e,t){const n=Yo[e];if(n[t])return t;const s=ca[e][t]??ca[e][$s(t)];return s&&n[s]?s:Object.keys(n).find(i=>$s(i)===$s(t))}function Xo(e,t){if(!G(t)||!e.has(t.r))return null;const n=e.get(t.r);return n.k==="arr"||n.k==="coll"&&/list|vector|array|deque|tuple/i.test(n.c)&&!/linked/i.test(n.c)?t.r:null}function Qo(e,t,n){return t===null?n("SIM_SHAPE_NULL"):!G(t)||!e.has(t.r)?n("SIM_SHAPE_VALUE"):n("SIM_SHAPE_OTHER",{cls:e.get(t.r).c})}function qo(e,t){const n=new fs(e.snap.objs),s=new ps(n,t);s.sentinels={...e.snap.sentinels??{}};const i=e.name??t("SIM_TARGET"),a=e.snap.vals[0]&&"v"in e.snap.vals[0]?e.snap.vals[0].v:null,o=Ha(e.algo),l=(v,T,I)=>({algo:o,shape:v,frames:s.frames,code:T,...I?{error:I}:{}}),r=[],c=Xo(n,a);c!==null&&r.push({shape:"array",plan:v=>{const T=qs[v];return{lines:T.code.lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,c,e.args)}}}});const u=jo(s,a);u&&!(G(a)&&/heap/i.test(n.get(a.r).c))&&r.push({shape:"stack",plan:v=>{const T=ai[v];return{lines:T.code(u).lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,u,e.args)}}}});const d=Vo(s,a);d&&r.push({shape:"queue",plan:v=>{const T=oi[v];return T.deque&&!d.deque?t("SIM_NOT_DEQUE",{algo:o,name:i}):{lines:T.code(d).lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,d,e.args)}}}});const m=ko(s,a,o);m&&r.push({shape:"heap",plan:v=>{const T=ti[v],I=/max/.test(o),$=/min/.test(o);return I&&m.min||$&&!m.min?t("SIM_HEAP_KIND",{algo:o,name:i,kind:t(m.min?"SIM_MIN_HEAP":"SIM_MAX_HEAP")}):{lines:gn(m).lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,m,e.args)}}}});const b=mo(s,a,s.sentinels);b&&r.push({shape:"hash",plan:v=>{const T=ei[v];return{lines:Pn(b).lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,b,e)}}}});const S=fo(s,a);S&&r.push({shape:"graph",plan:v=>{const T=Js[v];return{lines:T.code.lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,S,e.args)}}}});for(const v of["binary","nary"]){const T=v==="binary"?ri:li;Ji(new ps(new fs(e.snap.objs),t),a,v)&&r.push({shape:v==="binary"?"tree":"nary",plan:I=>{const $=Ji(s,a,v),D=T[I];return{lines:D.code($).lines,needs:D.args,usage:D.usage,go:()=>{s.set(i,{r:$.holder}),D.run(s,$,e.args)}}}})}for(const v of[!0,!1]){const T=v?si:ni;r.push({shape:v?"dll":"sll",plan:I=>{const $=Fi(s,a,i,v);if(!$)return"";const D=T[I];return{lines:D.code.lines,needs:D.args,usage:D.usage,go:()=>{s.set(i,{r:$.holder}),D.run(s,$,e.args)}}}})}const M=v=>v==="dll"||v==="sll"?Fi(new ps(new fs(e.snap.objs),t),a,i,v==="dll")!==null:!0;let E=null,x=null,g="";for(const v of r){const T=ua(v.shape,o);if(!T)continue;const I=v.plan(T);if(typeof I=="string"){g||=I;continue}E=I,x=v.shape;break}if(!E){if(g)return l(null,[],g);const v=ra.filter(I=>ua(I,o)),T=ra.filter(I=>r.some($=>$.shape===I)&&M(I));if(!v.length){const I=T.length?T.flatMap($=>la[$]):Object.values(la).flat();return l(null,[],t("SIM_UNKNOWN",{algo:e.algo,list:I.filter(($,D,q)=>q.indexOf($)===D).join(", ")}))}return l(null,[],t("SIM_SHAPE",{algo:o,need:v.map(I=>t(`SIM_SHAPE_${I.toUpperCase()}`)).join(" / "),name:i,got:T.length?t(`SIM_SHAPE_${T[0].toUpperCase()}`):Qo(n,a,t)}))}if(e.args.length<E.needs)return l(x,E.lines,t("SIM_ARGS",{algo:o,n:E.needs,usage:`simulate(${i}, "${o}", ${E.usage})`}));try{E.go()}catch(v){if(v instanceof Oa)return{...l(x,E.lines,t("SIM_CAPPED",{n:Ra})),capped:!0};if(v instanceof Oe){const T=t(v.key,v.params);return s.frames.length&&(s.frames[s.frames.length-1]={...s.frames[s.frames.length-1],caption:T}),l(x,E.lines,T)}throw v}return l(x,E.lines)}const Bn=38,Wt=22,Kn=6,As=34,Jo=new Set(["filter","distinct","limit","skip","takeWhile","dropWhile","findFirst","findAny","anyMatch","allMatch","noneMatch"]);function ha(e,t){if(e.end&&t.none)return"✓";const n=e.v.split(`
`),s=n.length>1?`${n[0]} …`:n[0];return s.length>30?`${s.slice(0,29)}…`:s}function Ws(e,t,n){if(t===0)return e.source;const s=e.ops[t-1];return s&&s.startsWith(`${n}(`)?s:`${n}(…)`}function er(e,t,n,s){const i=[],a=Math.max(0,...t.filter(x=>!x.end).map(x=>x.s))+1,o=Math.max(a,e.terminal?e.ops.length:0),l=Array.from({length:o},(x,g)=>t.find(v=>!v.end&&v.s===g)?.op??(g===0?"source":e.ops[g-1]?.split("(")[0]??"")),r=[...l.map((x,g)=>Ws(e,g,x)),e.terminal?Ws(e,o,e.terminal):"result"],c=r.length,u=r.map((x,g)=>Math.ceil(Math.max(90,Math.min(220,s(x,"mono")+16),...t.filter(v=>(v.end?c-1:v.s)===g).map(v=>s(ha(v,e),"mono")+22)))),d=[];u.reduce((x,g,v)=>(d[v]=x,x+g+As),10);const m=new Array(c).fill(0),b=t.map(x=>{const g=x.end?c-1:x.s;return{c:g,row:m[g]++}}),S=Bn+Math.max(1,...m)*(Wt+Kn)+10;r.forEach((x,g)=>{const v=x.length>34?`${x.slice(0,33)}…`:x;i.push({type:"text",x:d[g]+u[g]/2,y:13,text:v,cls:g===c-1?"st-head st-head-result":"st-head",font:"mono",anchor:"middle",title:x}),i.push({type:"rect",x:d[g],y:26,w:u[g],h:0,cls:"st-rule"})});for(let x=1;x<=n&&x<t.length;x++){const g=t[x-1],v=t[x];if(g.end||!v.end&&v.s!==g.s+1||v.end&&g.s!==o-1||!v.end&&l[v.s]==="sorted")continue;const T=b[x-1],I=b[x],$=d[T.c]+u[T.c],D=Bn+T.row*(Wt+Kn)+Wt/2,q=d[I.c],ce=Bn+I.row*(Wt+Kn)+Wt/2;i.push({type:"edge",d:`M${$},${D} C${$+As/2},${D} ${q-As/2},${ce} ${q},${ce}`,cls:"st-link",arrow:!1})}let M;return t.forEach((x,g)=>{if(g>n)return;const{c:v,row:T}=b[g],I=Bn+T*(Wt+Kn),$=t[g+1],D=!x.end&&g+1<=n&&$&&!($.s===x.s+1&&!$.end)&&Jo.has(l[x.s+1]??"")&&x.s!==o-1,q=g===n;i.push({type:"rect",x:d[v]+6,y:I,w:u[v]-12,h:Wt,r:5,cls:`st-chip${x.end?" st-chip-result":""}${D?" st-chip-dropped":""}${q?" st-chip-now":""}`,title:x.v}),i.push({type:"text",x:d[v]+u[v]/2,y:I+Wt/2,text:ha(x,e),cls:D?"st-text st-text-dropped":"st-text",font:"mono",anchor:"middle",title:x.v}),q&&(M={x:d[v],y:I})}),{w:d[c-1]+u[c-1]+10,h:S,shapes:i,...M?{focus:M}:{}}}const Nn=18,zs=30,Rs=26,$n=8;function da(e,t){const n=new Map(e.threads.map(o=>[o.id,{state:"new"}])),s=new Map(e.objects.map(o=>[o.id,o.permits])),i=new Map,a=new Set(e.objects.filter(o=>o.type==="Pool").map(o=>o.id));for(const o of e.events.slice(0,t+1)){o.ev==="start"&&o.by!==void 0&&n.get(o.by)?.state==="new"&&n.set(o.by,{state:"running"});const l=n.get(o.th);o.ev==="end"?n.set(o.th,{state:"done"}):o.ev==="acq"?n.set(o.th,{state:"waiting",obj:o.obj,...o.n!==void 0&&o.n>=0&&a.has(o.obj??-1)?{task:o.n}:{}}):o.ev==="join"?n.set(o.th,{state:"waiting",thread:o.text??"?"}):l.state!=="done"&&n.set(o.th,{state:"running"}),o.obj!==void 0&&o.p!==void 0&&s.set(o.obj,o.p),o.obj!==void 0&&o.ev==="got"&&i.set(o.obj,o.th),o.obj!==void 0&&o.ev==="rel"&&i.get(o.obj)===o.th&&i.delete(o.obj)}return{threads:n,permits:s,holder:i}}function Os(e,t){const n=e.threads.find(a=>a.id===t.th)?.name??"?",s=e.objects.find(a=>a.id===t.obj)?.name??"",i=t.p!==void 0?` (${t.p})`:"";return`${n}: ${t.ev}${s?` ${s}`:""}${i}${t.text?` ${t.text}`:""}`}const tr=e=>e>=1e9?`${(e/1e9).toFixed(2)} s`:`${+(e/1e6).toPrecision(3)} ms`;function nr(e,t,n,s=!1){const i=[],a=Math.ceil(Math.max(60,...e.threads.map(g=>n(g.name,"label")),...e.objects.map(g=>n(g.name,"mono")+12)))+16,o=a+14,l=e.events[0]?.t??0,r=Math.max(1,(e.events.at(-1)?.t??0)-l),c=Math.max(600,Math.min(e.events.length*Nn,2e3)),u=s?g=>o+((e.events[Math.max(0,Math.min(g,e.events.length-1))]?.t??l)-l)/r*c:g=>o+g*Nn,d=s?18:0,m=new Map(e.threads.map((g,v)=>[g.id,$n+d+v*zs+zs/2])),b=$n+d+e.threads.length*zs+14,S=new Map(e.objects.map((g,v)=>[g.id,b+v*Rs+Rs/2])),M=(s?o+c:u(Math.max(0,e.events.length-1)))+30+Nn,E=b+e.objects.length*Rs+6,x=e.events.slice(0,t+1);if(s)for(let g=0;g<=5;g++){const v=o+c*g/5;i.push({type:"rect",x:v,y:$n+d-4,w:0,h:4,cls:"th-split"}),i.push({type:"text",x:v,y:$n+4,text:tr(r*g/5),cls:"th-axis",font:"small",anchor:"middle"})}for(const g of e.threads){const v=m.get(g.id);i.push({type:"rect",x:a,y:v,w:M-a,h:0,cls:"th-guide"}),i.push({type:"text",x:a-8,y:v,text:g.name,cls:"th-label",font:"label",anchor:"end"})}e.objects.length&&i.push({type:"rect",x:0,y:b-7,w:M,h:0,cls:"th-split"});for(const g of e.objects){const v=S.get(g.id);i.push({type:"text",x:a-8,y:v,text:g.name,cls:"th-sync-label",font:"mono",anchor:"end",title:`${g.type} ${g.name}`}),i.push({type:"text",x:a+4,y:v,text:g.type==="Lock"?"":String(g.permits),cls:"th-permits",font:"small",anchor:"middle"}),i.push({type:"text",x:a-8,y:v+9,text:g.type==="Semaphore"?"":g.type.toLowerCase(),cls:"th-sync-kind",font:"small",anchor:"end"})}for(const g of e.threads){const v=m.get(g.id),T=x.map((q,ce)=>({e:q,i:ce})).filter(({e:q})=>q.th===g.id),I=x.findIndex(q=>q.ev==="start"&&q.by===g.id);if(!T.length&&I<0)continue;const $=Math.min(T[0]?.i??1/0,I<0?1/0:I),D=T.find(({e:q})=>q.ev==="end")?.i;i.push({type:"rect",x:u($),y:v,w:u(D??t)-u($),h:0,cls:"th-run"});for(const{e:q,i:ce}of T){if(q.ev==="run"){const Se=T.find(_e=>_e.i>ce&&_e.e.ev==="done"&&_e.e.n===q.n),Ae=Se?.i??t,be=e.objects.find(_e=>_e.id===q.obj)?.name??"";i.push({type:"rect",x:u(ce),y:v-7,w:Math.max(6,u(Ae)-u(ce)+(Se?0:Nn/2)),h:14,r:3,cls:"th-task",title:`task ${q.n} of ${be}`}),u(Ae)-u(ce)>44&&i.push({type:"text",x:u(ce)+5,y:v,text:`task ${q.n}`,cls:"th-hold-text",font:"small"})}if(q.ev!=="acq"&&q.ev!=="join")continue;const ue=T.find(Se=>Se.i>ce),ke=ue?.i??D??t,me=q.ev==="join"?q.text??"":e.objects.find(Se=>Se.id===q.obj)?.name??"";i.push({type:"rect",x:u(ce),y:v-5,w:Math.max(4,u(ke)-u(ce)+(ue?0:Nn)),h:10,r:3,cls:ue?"th-wait":"th-wait th-wait-open",title:`${g.name} waits for ${me}`})}}for(const g of e.objects.filter(v=>v.type==="Lock")){const v=S.get(g.id);x.forEach((T,I)=>{if(T.obj!==g.id||T.ev!=="got")return;const $=x.findIndex((ce,ue)=>ue>I&&ce.obj===g.id&&ce.ev==="rel"&&ce.th===T.th),D=$>=0?$:t,q=e.threads.find(ce=>ce.id===T.th)?.name??"";i.push({type:"rect",x:u(I),y:v-7,w:Math.max(6,u(D)-u(I)),h:14,r:3,cls:"th-hold",title:`${q} holds ${g.name}`}),u(D)-u(I)>40&&i.push({type:"text",x:u(I)+4,y:v,text:q,cls:"th-hold-text",font:"small"})})}return x.forEach((g,v)=>{const T=e.objects.find($=>$.id===g.obj);if(!T||T.type==="Lock"||g.p===void 0||g.ev==="acq")return;const I=x.slice(0,v).reverse().find($=>$.obj===T.id&&$.p!==void 0&&$.ev!=="acq");s&&I&&(I.p===g.p||u(v)-u(x.indexOf(I))<10)||i.push({type:"text",x:u(v),y:S.get(T.id),text:String(g.p),cls:`th-permits${g.p===0&&T.type==="Semaphore"?" th-permits-zero":""}`,font:"small",anchor:"middle",title:Os(e,g)})}),t>=0&&i.push({type:"rect",x:u(t),y:0,w:0,h:E,cls:"th-cursor"}),x.forEach((g,v)=>{const T=m.get(g.th),I=v===t?" th-now":"";if(g.ev==="mark")i.push({type:"rect",x:u(v)-4,y:T-4,w:8,h:8,cls:`th-mark${I}`,title:Os(e,g)});else{if(s&&!I&&g.ev!=="start"&&g.ev!=="end")return;i.push({type:"circle",x:u(v),y:T,r:v===t?5.5:4,cls:`th-dot th-${g.ev}${I}`,title:Os(e,g)})}g.ev==="start"&&g.by!==void 0&&m.has(g.by)&&i.push({type:"edge",d:`M${u(v)},${m.get(g.by)} L${u(v)},${T}`,cls:"th-spawn",arrow:!1})}),{w:M,h:E,shapes:i,focus:{x:u(Math.max(0,t)),y:$n},sticky:a-2}}const es=[{key:"1",ln:()=>0,f:()=>1},{key:"log n",ln:e=>Math.log(Math.log2(e)),f:e=>Math.log2(e)},{key:"n",ln:e=>Math.log(e),f:e=>e},{key:"n log n",ln:e=>Math.log(e)+Math.log(Math.log2(e)),f:e=>e*Math.log2(e)},{key:"n²",ln:e=>2*Math.log(e),f:e=>e*e},{key:"n³",ln:e=>3*Math.log(e),f:e=>e*e*e},{key:"2ⁿ",ln:e=>e*Math.LN2,f:e=>2**e}];function fa(e){const t=e.filter(m=>m.n>=2&&m.y>0&&Number.isFinite(m.y)).slice(-6);if(t.length<3)return null;const n=t.reduce((m,b)=>m+b.n,0)/t.length,s=t.reduce((m,b)=>m+Math.log(b.y),0)/t.length,i=t.reduce((m,b)=>m+(b.n-n)**2,0),a=i>0?t.reduce((m,b)=>m+(b.n-n)*(Math.log(b.y)-s),0)/i:0,o=Math.exp(a),l=es.map(m=>{const b=m.key==="2ⁿ",S=b?v=>v*a:m.ln,M=t.map(v=>Math.log(v.y)-S(v.n)),E=M.reduce((v,T)=>v+T,0)/M.length,x=Math.sqrt(M.reduce((v,T)=>v+(T-E)**2,0)/M.length),g=b?o>1.1&&t.length>=4?x*1.25+.01:1/0:x;return{growth:m,error:g,scale:Math.exp(E)}}).filter(m=>Number.isFinite(m.error));if(!l.length)return null;const r=[...l].sort((m,b)=>m.error-b.error),[c,u]=r,d=u&&u.error<.35&&u.error<=c.error*1.5+.03?u.growth:null;return{best:c.growth,base:o,close:d,error:c.error,scale:Object.fromEntries(l.map(m=>[m.growth.key,m.scale]))}}const sr="http://www.w3.org/2000/svg",pa=640,Cs=300,ze={l:64,r:92,t:14,b:42};function ot(e,t,n){const s=document.createElementNS(sr,e);for(const[i,a]of Object.entries(t))s.setAttribute(i,String(a));return n!==void 0&&(s.textContent=n),s}function Zs(e){if(e<1e4)return String(Math.round(e*100)/100);for(const[t,n]of[[1e9,"G"],[1e6,"M"],[1e3,"k"]])if(e>=t)return`${(e/t).toPrecision(3).replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,"")}${n}`;return String(e)}function ma(e){return e<1e3?`${Math.round(e)} ns`:e<1e6?`${(e/1e3).toPrecision(3)} µs`:e<1e9?`${(e/1e6).toPrecision(3)} ms`:`${(e/1e9).toPrecision(3)} s`}function ts(e,t){return e.key==="2ⁿ"?`${t.base.toFixed(2)}ⁿ`:e.key}function ga(e,t=5){if(e<=0)return[0];const n=e/t,s=10**Math.floor(Math.log10(n)),i=[1,2,2.5,5,10].map(o=>o*s).find(o=>o>=n)??n,a=[];for(let o=0;o<=e+i*1e-9;o+=i)a.push(o);return a}function ir(e,t){const n=e.points.filter(g=>g.y>0||!t),s=ot("svg",{class:"viz-chart",viewBox:`0 0 ${pa} ${Cs}`,role:"img","data-timing-chart":t?"log":"linear"});if(!n.length)return s;const i=Math.max(...n.map(g=>g.n)),a=Math.max(1,Math.min(...n.map(g=>g.n))),o=n.map(g=>g.y).filter(g=>g>0),l=Math.max(...n.map(g=>g.y),1e-9)*1.08,r=o.length?Math.min(...o)/1.5:1,c=pa-ze.l-ze.r,u=Cs-ze.t-ze.b,d=t?g=>ze.l+(i>a?(Math.log2(g)-Math.log2(a))/(Math.log2(i)-Math.log2(a)):.5)*c:g=>ze.l+g/i*c,m=t?l*1.5:l,b=t?g=>ze.t+u-(Math.log10(Math.max(g,r))-Math.log10(r))/(Math.log10(m)-Math.log10(r)||1)*u:g=>ze.t+u-g/m*u,S=ot("g",{class:"viz-chart-grid"}),M=t?Array.from({length:Math.floor(Math.log10(m))-Math.ceil(Math.log10(r))+1},(g,v)=>10**(Math.ceil(Math.log10(r))+v)):ga(m);for(const g of M)S.append(ot("line",{x1:ze.l,x2:ze.l+c,y1:b(g),y2:b(g)})),S.append(ot("text",{x:ze.l-6,y:b(g),"text-anchor":"end",class:"viz-chart-label"},e.format(g)));const E=t?n.map(g=>g.n).filter((g,v,T)=>v%Math.ceil(T.length/8)===0||v===T.length-1):ga(i);for(const g of E)S.append(ot("text",{x:d(g),y:ze.t+u+16,"text-anchor":"middle",class:"viz-chart-label"},Zs(g)));S.append(ot("line",{x1:ze.l,x2:ze.l+c,y1:ze.t+u,y2:ze.t+u,class:"viz-chart-axis"})),S.append(ot("text",{x:ze.l+c/2,y:Cs-6,"text-anchor":"middle",class:"viz-chart-title"},"n")),S.append(ot("text",{x:12,y:ze.t+u/2,"text-anchor":"middle",class:"viz-chart-title",transform:`rotate(-90 12 ${ze.t+u/2})`},e.axis)),s.append(S);const x=e.fit;if(x){const g=es.indexOf(x.best),v=[es[g-1],x.best,es[g+1]].filter(I=>!!I),T=[];for(const I of v){const $=x.scale[I.key],D=I.key==="2ⁿ"?Se=>x.base**Se:I.f;if(!$||!Number.isFinite($))continue;const q=Math.max(2,a),ce=[];let ue=null;for(let Se=0;Se<=80;Se++){const Ae=t?2**(Math.log2(q)+(Math.log2(i)-Math.log2(q))*Se/80):q+(i-q)*Se/80,be=$*D(Ae);if(!Number.isFinite(be)||be>m||t&&be<r){if(ce.length)break;continue}ue={x:d(Ae),y:b(be)},ce.push(`${ce.length?"L":"M"}${ue.x.toFixed(1)},${ue.y.toFixed(1)}`)}if(ce.length<2||!ue)continue;const ke=I===x.best;s.append(ot("path",{d:ce.join(" "),class:`viz-chart-ref${ke?" viz-chart-ref-best":""}`,"data-ref":I.key}));const me=`O(${ts(I,x)})`;ue.x<ze.l+c-70?s.append(ot("text",{x:ue.x+5,y:Math.max(ze.t+6,ue.y),class:`viz-chart-ref-label${ke?" viz-chart-ref-label-best":""}`},me)):T.push({y:ue.y,text:me,best:ke})}T.sort((I,$)=>I.y-$.y);for(let I=1;I<T.length;I++)T[I].y=Math.max(T[I].y,T[I-1].y+13);for(const I of T)s.append(ot("text",{x:ze.l+c+6,y:I.y,class:`viz-chart-ref-label${I.best?" viz-chart-ref-label-best":""}`},I.text))}s.append(ot("path",{d:n.map((g,v)=>`${v?"L":"M"}${d(g.n).toFixed(1)},${b(g.y).toFixed(1)}`).join(" "),class:"viz-chart-line"}));for(const g of n){const v=ot("circle",{cx:d(g.n),cy:b(g.y),r:4,class:"viz-chart-dot"});v.append(ot("title",{},`n = ${g.n}: ${e.format(g.y)}`)),s.append(v)}return s}function ar(e){const t=e.points.at(-1)?.n??0;switch(e.stop){case"slow":return k("TIME_STOP_SLOW",{n:t});case"budget":return k("TIME_STOP_BUDGET",{n:t});case"max":return k("TIME_STOP_MAX",{n:t});case"memory":return k("TIME_STOP_MEMORY",{n:t});case"stack":return k("TIME_STOP_STACK",{n:t});case"error":return k("TIME_STOP_ERROR",{n:t,error:e.error??"?"});case"signature":return k("TIME_STOP_SIGNATURE",{fn:e.fn});default:return k("TIME_STOP_KILLED")}}function or(e){return _("div",{class:"space-y-6","data-viz-pane":"timing"},...e.map(rr),_("p",{class:"text-xs text-muted-foreground"},k("TIME_NOTE")))}function rr(e){const t=e.points.some(g=>g.ticks>0),n={points:e.points.map(g=>({n:g.n,y:g.ns})),fit:null,format:ma,axis:k("TIME_AXIS_TIME")};n.fit=fa(n.points);const s={points:e.points.map(g=>({n:g.n,y:g.ticks})),fit:null,format:Zs,axis:k("TIME_AXIS_TICKS")};s.fit=t?fa(s.points):null;let i=t?"ticks":"time",a=!1;const o=_("p",{class:"text-sm font-semibold text-foreground","data-timing-verdict":""}),l=_("div",{class:"rounded-md border border-border bg-background p-2 overflow-x-auto"}),r=_("div",{class:"flex flex-wrap items-center gap-2"}),c=()=>{const g=i==="ticks"?s:n,v=g.fit;o.textContent=v?v.close?k("TIME_BETWEEN",{a:ts(v.best,v),b:ts(v.close,v)}):k("TIME_GROWS",{k:ts(v.best,v)}):k("TIME_NO_FIT"),o.dataset.timingVerdict=v?v.best.key:"",l.replaceChildren(ir(g,a)),r.querySelectorAll("button").forEach(T=>{const I=T.dataset.mode===i||T.dataset.scale===(a?"log":"linear");T.setAttribute("aria-pressed",String(I)),T.classList.toggle("viz-toggle-on",I)})},u=(g,v,T)=>_("button",{type:"button",class:`${Te.small} viz-toggle`,...v,onclick:()=>{T(),c()}},g);t&&r.append(u(k("TIME_MODE_TICKS"),{"data-action":"timing-mode","data-mode":"ticks"},()=>i="ticks"),u(k("TIME_MODE_TIME"),{"data-action":"timing-mode","data-mode":"time"},()=>i="time"),_("span",{class:"mx-1 h-5 w-px bg-border"})),r.append(u(k("TIME_SCALE_LINEAR"),{"data-action":"timing-scale","data-scale":"linear"},()=>a=!1),u(k("TIME_SCALE_LOG"),{"data-action":"timing-scale","data-scale":"log"},()=>a=!0));const d=(g,v)=>v>0&&g[v-1]>0?`×${(g[v]/g[v-1]).toFixed(2)}`:"",m=e.points.map(g=>g.ns),b=e.points.map(g=>g.ticks),S=g=>_("td",{class:"px-2 py-1 text-right tabular-nums font-mono"},g),M=g=>_("th",{class:"px-2 py-1 text-right font-medium text-muted-foreground"},g),E=e.points.length?_("div",{class:"max-h-56 overflow-auto rounded-md border border-border w-fit max-w-full"},_("table",{class:"text-xs","data-timing-table":""},_("thead",{class:"bg-muted sticky top-0"},_("tr",null,M("n"),M(k("TIME_AXIS_TIME")),M("×"),...t?[M(k("TIME_COL_TICKS")),M("×")]:[])),_("tbody",null,e.points.map((g,v)=>_("tr",{class:"border-t border-border"},S(String(g.n)),S(ma(g.ns)),S(d(m,v)),...t?[S(Zs(g.ticks)),S(d(b,v))]:[]))))):null,x=_("section",{class:"space-y-2","data-timing":e.fn},_("div",{class:"flex flex-wrap items-baseline gap-x-3 gap-y-1"},_("span",{class:"font-mono text-sm font-semibold text-foreground"},`${e.fn}(n)`),o),e.points.length?r:null,e.points.length?l:null,t?_("p",{class:"text-xs text-muted-foreground","data-timing-source":""},k("TIME_TICKS_NOTE")):null,_("p",{class:`text-xs ${e.stop==="error"||e.stop==="signature"||e.stop==="memory"||e.stop==="stack"?"cr-text-error font-medium":"text-muted-foreground"}`,"data-timing-stop":e.stop??"killed"},ar(e)),E);return e.points.length?c():o.textContent="",x}const lr=e=>{let t=5381;for(let n=0;n<e.length;n++)t=Math.imul(t,33)^e.charCodeAt(n)|0;return(t>>>0).toString(36)},Ps=e=>`${e.fn}\0${e.args.map(t=>t[2]??t[1]).join("\0")}`,Cn=40,xa=66,Ds=12,va=28,cr=10,ur=44,hr=(e,t)=>e.length>t?`${e.slice(0,t-1)}…`:e;function ci(e,t=ur){return hr(`${e.fn}(${e.args.map(([,n])=>n).join(", ")})`,t)}function is(e){return e.end===void 0?"":e.err!==void 0?`✗ ${e.err}`:e.none?"→ ✓":`→ ${e.ret??""}`}function dr(e,t,n=new Set){const s=new Map,i=[],a=new Map,o=new Map;for(const E of e)o.set(Ps(E),(o.get(Ps(E))??0)+1);const l=new Map,r=new Map;let c=0;for(const E of e){const x=Ps(E),g=a.get(x);g!==void 0?c++:a.set(x,E.id);const v=l.get(E.parent)??(n.has(E.parent)&&s.has(E.parent)?E.parent:void 0);if(v!==void 0){l.set(E.id,v),r.set(v,(r.get(v)??0)+1);continue}const T=s.get(E.parent),I=ci(E),$=Math.ceil(Math.max(t(I,"mono"),t(is(E),"small")+30,24))+cr*2,D={call:E,x:0,y:0,w:$,depth:T?T.depth+1:0,children:[],same:o.get(x)??1,key:x};g!==void 0&&(D.repeatOf=g),s.set(E.id,D),(T?T.children:i).push(D)}for(const[E,x]of r)s.get(E).folded=x;const u=new Map,d=[...s.values()];for(let E=d.length-1;E>=0;E--){const x=d[E],g=x.children.reduce((v,T)=>v+u.get(T),0)+Ds*Math.max(0,x.children.length-1);u.set(x,Math.max(x.w,g))}let m=0;const b=[];let S=0;for(const E of i)b.push([E,S]),S+=u.get(E)+va;for(;b.length;){const[E,x]=b.pop(),g=u.get(E);E.x=x+g/2,E.y=E.depth*xa,m=Math.max(m,E.depth);const v=E.children.reduce((I,$)=>I+u.get($),0)+Ds*Math.max(0,E.children.length-1);let T=x+(g-v)/2;for(const I of E.children)b.push([I,T]),T+=u.get(I)+Ds}const M=[];for(const E of e)M[E.at]={call:E,end:!1},E.end!==void 0&&(M[E.end]={call:E,end:!0});return{nodes:d,byId:s,w:Math.max(40,S-va)+4,h:m*xa+Cn+6,depth:d.length?m+1:0,repeated:c,events:M.filter(E=>E!==void 0),shownAs:l}}function fr(e,t,n=null){const s=e.events[t],i=s?s.end?s.call.end:s.call.at:-1,a=s?e.shownAs.get(s.call.id)??s.call.id:-1,o=[],l=[];let r;for(const c of e.nodes){const u=c.call;if(u.at>i)continue;const d=u.end===void 0||u.end>i,m=a===u.id,b=e.byId.get(u.parent);if(b){const T=b.y+Cn,I=c.y,$=(T+I)/2;l.push({type:"edge",d:`M${b.x},${T} C${b.x},${$} ${c.x},${$} ${c.x},${I}`,cls:`viz-edge viz-call-edge${d?" viz-call-edge-live":""}`,arrow:!1})}const S=!d,M=["viz-call",d?"viz-call-live":"",m?"viz-call-now":"",c.repeatOf!==void 0?"viz-call-repeat":"",n===u.id?"viz-call-selected":""].filter(Boolean).join(" "),E=u.args.map(([T,I])=>`${T} = ${I}`).join(", "),x=`#${u.id} ${u.fn}(${E})${S?` ${is(u)}`:""}${c.repeatOf!==void 0?` · same as #${c.repeatOf}`:""}${c.same>1?` · ×${c.same}`:""}`,g=c.same>1?`call:${lr(c.key)}`:void 0;if(o.push({type:"rect",x:c.x-c.w/2,y:c.y,w:c.w,h:Cn,cls:`${M}${c.folded?" viz-call-folded":""}`,r:6,title:x,call:u.id,...g?{link:g}:{}}),o.push({type:"text",x:c.x,y:c.y+13,text:ci(u),cls:"viz-call-text",font:"mono",anchor:"middle",title:x,call:u.id}),S){const T=is(u);o.push({type:"text",x:c.x,y:c.y+29,text:T,cls:u.err!==void 0?"viz-call-err":"viz-call-ret",font:"small",anchor:"middle",title:x,call:u.id})}[c.same>1&&c.repeatOf===void 0?`×${c.same}`:"",c.folded?`+${c.folded}`:""].filter(Boolean).forEach((T,I)=>{const $=c.x+c.w/2-4-I*26,D=T.startsWith("+")?{toggle:`unfold:${u.id}`}:{};o.push({type:"rect",x:$-22,y:c.y+Cn-9,w:22,h:13,r:6,cls:T.startsWith("+")?"viz-call-badge viz-call-badge-fold":"viz-call-badge",call:u.id,...D}),o.push({type:"text",x:$-11,y:c.y+Cn-2.5,text:T,cls:"viz-call-badge-text",font:"small",anchor:"middle",call:u.id,...D})}),m&&(r={x:c.x,y:c.y})}return{w:e.w,h:e.h,shapes:[...l,...o],...r?{focus:r}:{}}}const Ue=e=>typeof e=="object"&&e!==null&&typeof e.r=="number",an=e=>typeof e=="object"&&e!==null&&typeof e.t=="string",pr=["info","element","elem","data","value","val","item","key","content"],js=5e3,mr=20;function Ua(e){const t=[];for(const n of e.vals){if(!("check"in n))continue;const s=/\(([^]*)\)\s*$/.exec(n.name??"")?.[1]?.trim()??"";t.push(gr(e,n.check,s))}return t}function gr(e,t,n){const s={kind:t.kind,what:n,problems:[],nodes:new Map,cells:new Map},i=new xr(e,s);return t.kind==="bst"||t.kind==="avl"?i.tree(t.v,t.kind==="avl"):t.kind==="heap"||t.kind==="minheap"?i.heap(t.v,t.kind==="minheap"):i.list(t.v),s}class xr{constructor(t,n){this.snap=t,this.r=n}snap;r;obj(t){return this.snap.objs[String(t)]}fields(t){return t&&Array.isArray(t.f)?t.f:[]}field(t,n){return this.fields(t).find(s=>n.test(s[0]))}problem(t,n){this.r.problems.length<mr&&this.r.problems.push({key:t,params:n})}mark(t,n){const s=this.r.nodes.get(t);(s===void 0||!s.includes(n))&&this.r.nodes.set(t,s?`${s} ${n}`:n)}text(t){if(t==null)return"null";if(an(t))return t.v;const n=this.obj(t.r);if(!n)return"?";const s=this.field(n,/^key$/i);return s&&an(s[1])?s[1].v:n.s??n.c}label(t){const n=this.fields(t);for(const s of pr){const i=n.find(a=>a[0].toLowerCase()===s);if(i)return i[1]}return n.find(s=>an(s[1]))?.[1]??null}compare(t,n){const s=this.text(t),i=this.text(n),a=Number(s),o=Number(i);return s.trim()!==""&&i.trim()!==""&&Number.isFinite(a)&&Number.isFinite(o)?a-o:s<i?-1:s>i?1:0}sides(t){const n=this.fields(t),s=n.find(o=>/^left$/i.test(o[0])),i=n.find(o=>/^right$/i.test(o[0]));if(s&&i)return[s[0],i[0]];const a=n.filter(o=>!/^(parent|up|father)$/i.test(o[0])&&(o[2]===t.c||Ue(o[1])&&this.obj(o[1].r)?.c===t.c));return a.length===2?[a[0][0],a[1][0]]:null}rootOf(t){if(!Ue(t))return t===null?null:void 0;const n=this.obj(t.r);if(!n||n.k!=="obj")return;if(this.sides(n))return t;const s=this.field(n,/^(root|top|head|tree)$/i);if(s&&(s[1]===null||Ue(s[1])&&this.obj(s[1].r)&&this.sides(this.obj(s[1].r))))return s[1]}tree(t,n){const s=this.rootOf(t);if(s===void 0){this.r.missing=!0;return}if(s===null)return;const i=new Set;let a=null;const o=r=>this.field(r,/^(height|h|ht)$/i),l=(r,c,u,d)=>{if(!Ue(r))return-1;const m=this.obj(r.r);if(!m||d>js)return-1;if(i.has(r.r))return this.mark(r.r,"↺"),this.problem("CHECK_TREE_TWICE",{value:this.text(this.label(m))}),-1;i.add(r.r);const b=this.label(m);c&&this.compare(b,c.v)<=0&&(this.mark(r.r,">"),this.problem("CHECK_BST_RIGHT",{value:this.text(b),bound:c.text})),u&&this.compare(b,u.v)>=0&&(this.mark(r.r,"<"),this.problem("CHECK_BST_LEFT",{value:this.text(b),bound:u.text}));const S=this.sides(m),M=S?this.fields(m).find(I=>I[0]===S[0])[1]:null,E=S?this.fields(m).find(I=>I[0]===S[1])[1]:null,x={v:b,text:this.text(b)},g=l(M,c,x,d+1),v=l(E,x,u,d+1),T=Math.max(g,v)+1;if(n){const I=g-v;Math.abs(I)>1&&(this.mark(r.r,`bf=${I}`),this.problem("CHECK_AVL_BALANCE",{value:x.text,bf:I,left:g+1,right:v+1}));const $=o(m);if($&&an($[1])&&Number.isFinite(Number($[1].v))){const D=Number($[1].v);a===null&&T===0&&(a=D===1?1:0);const q=T+(a??0);a!==null&&D!==q&&(this.mark(r.r,`${$[0]}=${D}≠${q}`),this.problem("CHECK_AVL_HEIGHT",{value:x.text,field:$[0],stored:D,real:q}))}}return T};n&&(a=this.findLeafHeight(s)),l(s,null,null,0)}findLeafHeight(t){const n=[t],s=new Set;for(;n.length&&s.size<js;){const i=n.pop();if(!Ue(i)||s.has(i.r))continue;s.add(i.r);const a=this.obj(i.r);if(!a)continue;const o=this.sides(a),l=o?o.map(r=>this.fields(a).find(c=>c[0]===r)[1]):[];if(l.every(r=>!Ue(r))){const r=this.field(a,/^(height|h|ht)$/i);if(r&&an(r[1]))return Number(r[1].v)===1?1:0}n.push(...l)}return null}heap(t,n){if(!Ue(t)){this.r.missing=t!==null;return}let s=t.r,i=this.obj(s),a=null;if(i?.k==="obj"){const d=this.fields(i).filter(b=>Ue(b[1])&&["arr","coll"].includes(this.obj(b[1].r)?.k??""));if(d.length!==1){this.r.missing=!0;return}const m=this.field(i,/^(size|length|count|n|used|numelements|len)$/i);m&&an(m[1])&&Number.isFinite(Number(m[1].v))&&(a=Number(m[1].v)),s=d[0][1].r,i=this.obj(s)}if(!i||i.k!=="arr"&&i.k!=="coll"){this.r.missing=!0;return}this.r.heapArray=s;const o=Array.isArray(i.e)?i.e:[],l=Math.min(o.length,a??o.length),r=l>1&&o[0]===null&&o.slice(1,l).every(d=>d!==null),c=r?2:1,u=new Map;for(let d=c;d<l;d++){const m=Math.floor(r?d/2:(d-1)/2);if(o[d]===null||o[m]===null)continue;const b=this.compare(o[d],o[m]);(n?b<0:b>0)&&(u.set(d,n?"<":">"),this.problem(n?"CHECK_MINHEAP":"CHECK_HEAP",{i:d,value:this.text(o[d]),p:m,parent:this.text(o[m])}))}u.size&&this.r.cells.set(s,u)}list(t){if(t===null)return;if(!Ue(t)){this.r.missing=!0;return}let n=this.obj(t.r),s,i=t;if(n&&n.k==="obj"&&!this.nextField(n)){const d=this.field(n,/^(first|head|front|top|start)$/i);if(!d){this.r.missing=!0;return}s=n,i=d[1],n=Ue(i)?this.obj(i.r):void 0}if(i===null){this.checkCount(s,0,null);return}if(!n||n.k!=="obj"||!Ue(i)){this.r.missing=!0;return}const a=this.nextField(n);if(!a){this.r.missing=!0;return}const o=this.fields(n).find(d=>/^(pred|prev|previous|back)$/i.test(d[0]))?.[0]??null,l=new Map;let r=i,c=null,u=null;for(;Ue(r)&&l.size<js;){const d=this.obj(r.r);if(!d)break;if(l.has(r.r)){this.mark(r.r,"↺"),u!==null&&this.mark(u,"↺"),this.problem("CHECK_LIST_CYCLE",{value:this.text(this.label(d)),n:l.size});return}if(l.set(r.r,l.size),o){const m=this.fields(d).find(S=>S[0]===o)?.[1];(c===null?m===null:Ue(m)&&m.r===c)||(this.mark(r.r,`${o}✗`),this.problem(c===null?"CHECK_LIST_FIRST_PREV":"CHECK_LIST_PREV",{value:this.text(this.label(d)),prev:o,before:c===null?"":this.text(this.label(this.obj(c)))}))}c=r.r,u=r.r,r=this.fields(d).find(m=>m[0]===a)?.[1]??null}this.checkCount(s,l.size,u)}nextField(t){const n=this.fields(t).filter(a=>a[2]===t.c||Ue(a[1])&&this.obj(a[1].r)?.c===t.c),s=n.find(a=>/^(succ|next|link|nxt|successor)$/i.test(a[0]));if(s)return s[0];const i=n.filter(a=>!/^(pred|prev|previous|back|parent)$/i.test(a[0]));return i.length===1?i[0][0]:null}checkCount(t,n,s){if(!t)return;const i=this.field(t,/^(size|length|count|n|len)$/i);i&&an(i[1])&&Number(i[1].v)!==n&&this.problem("CHECK_LIST_SIZE",{field:i[0],stored:i[1].v,real:n});const a=this.field(t,/^(last|tail|rear|end)$/i);a&&((s===null?a[1]===null:Ue(a[1])&&a[1].r===s)||(Ue(a[1])&&this.mark(a[1].r,`${a[0]}✗`),this.problem("CHECK_LIST_LAST",{field:a[0],value:this.text(Ue(a[1])?this.label(this.obj(a[1].r)):null),last:s===null?"null":this.text(this.label(this.obj(s)))})))}}const B=22,Zt=20,Pe=8,ya=46,Vs=16,ht=26,Ee=14,fn=15,pn=15,Fe=4,vr=24,Ea=40,pe=16,An=56,zn=12,Gn=8,Wn=30,on=600,yr=40,Er=24,Sr=64,br=400,le=e=>typeof e=="object"&&e!==null&&typeof e.r=="number",Ve=e=>typeof e=="object"&&e!==null&&typeof e.t=="string",vn=(e,t=vr)=>e.length>t?`${e.slice(0,t-1)}…`:e;function dt(e,t=!1){if(e==null)return"null";if(!Ve(e))return"•";const n=e.t==="String"||e.t==="str"||e.t==="string"?`"${e.v}"`:e.t==="char"||e.t==="Character"?`'${e.v}'`:String(e.v);return t?n:vn(n)}const Hs=e=>Ve(e)?`${e.t}: ${dt(e,!0)}`:void 0,Sa=(e,t)=>JSON.stringify(e)===JSON.stringify(t),_r={height:"h",balance:"bf",balancefactor:"bf",count:"n"},kr=["info","element","elem","data","value","val","item","key","content"],Fa=new Set(["parent","up","father"]),wr=new Set(["pred","prev","previous","back"]),Mr=["succ","next","link","nxt","successor"];function Ir(e){const t=new Map(e.map(l=>[l.toLowerCase(),l])),n=e.find(l=>/^(first_?child|child|firstson|leftmostchild)$/i.test(l)),s=e.find(l=>/^(sibling|next_?sibling|right_?sibling|brother)$/i.test(l));if(n&&s)return{kind:"nary",child:n,sibling:s};const i=e.filter(l=>!Fa.has(l.toLowerCase()));if(t.has("left")&&t.has("right"))return{kind:"binary",left:t.get("left"),right:t.get("right")};const a=i.find(l=>wr.has(l.toLowerCase()))??null,o=i.filter(l=>l!==a);if(o.length===1)return{kind:"list",next:o[0],prev:a};if(o.length===2&&!a){const l=o.find(r=>Mr.includes(r.toLowerCase()));return l?{kind:"list",next:l,prev:o.find(r=>r!==l)}:{kind:"binary",left:o[0],right:o[1]}}return null}function Tr(e,t,n,s={}){const i=e.objs,a=h=>i[String(h)],o=h=>t?.objs[String(h)],l=h=>t&&!o(h)?" viz-new":"",r=(h,p,f)=>t&&f&&!Sa(h,p)?" viz-changed":"",c=h=>Array.isArray(h.e)?h.e:[],u=h=>h&&Array.isArray(h.f)?h.f:[],d=(h,p="mono")=>n(h,p),m=new Map;for(const h of Object.values(i)){if(h.k!=="obj")continue;const p=m.get(h.c)??new Set;for(const f of u(h))(f[2]===h.c||le(f[1])&&i[String(f[1].r)]?.c===h.c)&&p.add(f[0]);m.set(h.c,p)}const b=new Map,S=h=>!h||h.k!=="obj"?null:(b.has(h.c)||b.set(h.c,Ir([...m.get(h.c)??[]])),b.get(h.c)),M=(h,p)=>u(h).find(f=>f[0]===p)?.[1],E=h=>{if(!le(h))return null;const p=a(h.r);if(!p||p.k!=="obj")return null;const f=u(p),y=R=>f.find(H=>R.test(H[0])&&Ve(H[1]))?.[1],w=y(/^(from|fromvertex|fromnode|src|source|u|start|begin)$/i),L=y(/^(to|tovertex|tonode|dest|destination|target|v|end)$/i);if(!w||!L)return null;const A=y(/^(weight|w|cost|dist|distance|len|length|price)$/i);return[w.v,L.v,A?A.v:null]},x=new Map,g=h=>{if(!le(h))return null;if(x.has(h.r))return x.get(h.r);const p=a(h.r);let f=null;const y=E(h);if(y)f=`${y[0]}–${y[1]}${y[2]!==null?` (${y[2]})`:""}`;else if(p&&p.k==="obj"&&!S(p)){const w=u(p),L=w.every(A=>!le(A[1]));L&&p.s!==void 0?f=p.s:L&&w.length>0&&w.length<=3&&(f=`${p.c}{${w.map(A=>`${A[0]}=${dt(A[1])}`).join(", ")}}`)}return x.set(h.r,f),f},v=h=>le(h)?e.sentinels?.[String(h.r)]??null:null,T=h=>{if(!le(h))return dt(h);const p=v(h);if(p!==null)return vn(p);const f=g(h);return f===null?null:vn(f)},I=h=>le(h)?v(h)!==null?`static ${v(h)}`:g(h)??void 0:Hs(h),$=new Map;for(const[h,p]of Object.entries(i)){if(p.k!=="obj")continue;const f=u(p),y=f.filter(C=>le(C[1])&&a(C[1].r)?.k==="arr");if(y.length!==1)continue;const w=y[0][1].r,L=a(w),A=L.n??c(L).length,R=new Map;for(const C of f)Ve(C[1])&&/^(int|Integer|long|Long|short)$/.test(C[1].t)&&Number.isFinite(Number(C[1].v))&&R.set(C[0].toLowerCase(),Number(C[1].v));const H={marks:[],heap:/heap/i.test(p.c)},O=["length","size","count","n","used","numelements","num","len"].find(C=>R.has(C));if(R.has("front")&&R.has("rear")){const C=R.get("front"),Z=R.get("rear"),te=O?R.get(O):null;H.live=ne=>te!==null?A>0&&((ne-C)%A+A)%A<te:C<=Z?ne>=C&&ne<Z:ne>=C||ne<Z,H.marks.push({name:"front",i:C},{name:"rear",i:Z}),A>=3&&A<=Er&&(H.ring={front:C,rear:Z})}else if(R.has("depth")){const C=R.get("depth");H.live=Z=>Z<C,H.marks.push({name:"top",i:C-1})}else if(R.has("top")){const C=R.get("top");H.live=Z=>Z<=C,H.marks.push({name:"top",i:C})}else if(O){const C=R.get(O);H.live=Z=>Z<C}(H.live||H.marks.length||H.heap)&&$.set(w,H)}for(const[h,p]of Object.entries(i)){if(p.k!=="coll")continue;const f=p.n??c(p).length,y={marks:[],heap:/^Priority(Blocking)?Queue$|^priority_queue</.test(p.c)};(p.c==="Stack"||/^stack</.test(p.c))&&f>0?y.marks.push({name:"top",i:f-1}):/^queue</.test(p.c)&&f>0?y.marks.push(...f>1?[{name:"front",i:0},{name:"back",i:f-1}]:[{name:"front",i:0}]):/Deque$|^LinkedList$|^deque$/.test(p.c)&&f>0&&y.marks.push(...f>1?[{name:"first",i:0},{name:"last",i:f-1}]:[{name:"first",i:0}]),(y.marks.length||y.heap)&&$.set(Number(h),y)}const D=new Map;for(const h of Object.values(i))for(const p of u(h))le(p[1])&&!D.has(p[1].r)&&D.set(p[1].r,{o:h,field:p[0]});const q=new Map;for(const h of e.vals)"v"in h&&le(h.v)&&h.name&&q.set(h.v.r,h.name);const ce=(h,p)=>{const f=D.get(h);return f&&(/graph/i.test(f.o.c)||p.test(f.field))||p.test(q.get(h)??"")},ue=h=>Ve(h)?h.v:T(h)??"?",ke=new Map;for(const[h,p]of $)p.marks.length&&ke.set(h,[...p.marks]);const me=[],Se=new Map,Ae=new Map;e.vals.forEach(h=>{if(!("at"in h)&&!("cell"in h)&&!("range"in h))return;const p=e.vals[h.target],y=("id"in h&&typeof h.id=="number"?h.id:null)??(p&&"v"in p&&le(p.v)?p.v.r:null),w=y===null?void 0:a(y);"range"in h?y!==null&&w&&(w.k==="arr"||w.k==="coll")&&!lt(w)?Ae.set(y,[...Ae.get(y)??[],h.range]):me.push(h):"cell"in h?y!==null&&w&&lt(w)?Se.set(y,[...Se.get(y)??[],h.cell]):me.push(h):y!==null&&w&&(w.k==="arr"||w.k==="coll")?ke.set(y,[...ke.get(y)??[],...h.at]):me.push(h)});const be=e.vals.flatMap(h=>"node"in h?h.node:[]),_e=new Map,tt=new Map;for(const h of be){const p=h.name??"?";le(h.v)?_e.set(h.v.r,[..._e.get(h.v.r)??[],p]):Ve(h.v)&&tt.set(h.v.v,[...tt.get(h.v.v)??[],p])}for(const h of e.heaps??[]){const p=$.get(h);p?p.heap=!0:$.set(h,{marks:[],heap:!0})}const ft=new Map,At=new Map;for(const h of Ua(e)){for(const[p,f]of h.nodes)ft.set(p,ft.has(p)?`${ft.get(p)} ${f}`:f);for(const[p,f]of h.cells)At.set(p,new Map([...At.get(p)??[],...f]));if(h.heapArray!==void 0){const p=$.get(h.heapArray);p?p.heap=!0:$.set(h.heapArray,{marks:[],heap:!0})}}const St=new Map,jt=new Set,zt=[],pt=new Set;function lt(h){const p=y=>y.k==="arr"||y.k==="coll"&&/^(list|tuple|ndarray)$/.test(y.c);if(!p(h)||!c(h).length||c(h).length>Ea)return null;const f=[];for(const y of c(h)){if(!le(y))return null;const w=a(y.r);if(!w||!p(w)||c(w).length>Ea||c(w).some(le))return null;f.push(w)}return f}const ct=new Map,Me=new Map,mt=[];function Rt(h,p,f,y,w){const L=le(h)?`r:${h.r}`:Ve(h)?`v:${h.v}`:null;L&&mt.push({type:"rect",x:p,y:f,w:y,h:w,cls:"viz-link-zone viz-link-cell",link:L})}function Ye(h,p){const f=h.i<0||h.i>=p,y=h.name!==null&&h.name!==String(h.i)?h.name:"";return{text:f?y?`${y}=${h.i}`:String(h.i):y||String(h.i),out:f}}function Be(h){const p=ct.get(h);if(p)return p;const f=a(h);let y;const w=S(f);if(!f)y=gt(h);else if(w?.kind==="binary"||w?.kind==="nary")y=to(h,w);else if(w?.kind==="list")y=no(h,w);else if(f.k==="obj")y=Vt(h,f);else if(f.k==="map")y=Y(Xa(h,f),xe(f));else{const L=lt(f);L?y=Y(Ya(h,f,L),de(h,L)):st(h,f)?y=Qe(h,f):c(f).some(A=>le(A)&&T(A)===null)?y=Y(Za(h,f),ye(h,f)??ln(h,f)):y=Y(jn(h,f),Mt(f)??ye(h,f)??cn(h,f)??qt(h,f))}return ct.set(h,y),y}function Xe(h){return{w:d(h,"small")+4,h:14,draw:(p,f,y)=>y.push({type:"text",x:p,y:f+7,text:h,cls:"viz-summary",font:"small"})}}const Ke=h=>D.get(h)?.o.c??"",nt=h=>{if(!le(h))return null;const p=a(h.r);if(!p||p.k!=="obj")return null;const f=M(p,u(p).find(w=>/^key$/i.test(w[0]))?.[0]??"");if(f===void 0)return null;const y=u(p).find(w=>/^(value|val|element|elem|data|info)$/i.test(w[0]))?.[1];return{key:f,value:y}};function st(h,p){if(p.k!=="arr"&&!(p.k==="coll"&&p.c==="list")||!c(p).length)return!1;const f=c(p);return(/OBHT|open|probing|linear|hashtable/i.test(Ke(h))||f.some(w=>v(w)!==null))&&f.every(w=>w===null||v(w)!==null||nt(w)!==null)&&f.some(w=>nt(w)!==null||v(w)!==null)}function Qe(h,p){const f=c(p),y=bt(p),w=f.map(z=>{const j=v(z);if(z===null)return{key:"",value:"",state:"empty"};if(j!==null)return{key:vn(j),value:"",state:"former"};const F=nt(z);return{key:T(F.key)??"•",value:F.value===void 0?"":T(F.value)??"•",state:"used"}}),L=w.filter(z=>z.state==="used").length,A=w.filter(z=>z.state==="former").length,R=`n=${L}${A?` · former ${A}`:""} · m=${f.length} · α=${(L/f.length).toFixed(2)}`,H=Math.max(d(String(f.length-1),"small")+10,20),O=Math.max(ht,...w.map(z=>d(z.key)+12)),C=w.some(z=>z.value)?Math.max(ht,...w.map(z=>d(z.value)+12)):0,Z=ke.get(h)??[],te=Z.length?Math.max(...Z.map(z=>d(`◀ ${Ye(z,f.length).text}`,"small")))+8:0,ne=H+O+C,fe=Math.max(ne+te,d(y,"small")+4,d(R,"small")+4),W=Ee+f.length*B+18,se=o(h);return{id:h,w:fe,h:W,slots:[],draw:(z,j,F)=>{F.push({type:"text",x:z,y:j+Ee/2,text:y,cls:"viz-class-small",font:"small"}),w.forEach((Q,re)=>{const X=j+Ee+re*B,ie=se?c(se):[],N=r(f[re],ie[re],se!==void 0&&re<ie.length),V=At.get(h)?.has(re)?" viz-cell-bad":"",P=Q.state==="used"?"":Q.state==="former"?" viz-former":" viz-stale";F.push({type:"text",x:z+H-6,y:X+B/2,text:String(re),cls:"viz-index",font:"small",anchor:"end"}),F.push({type:"rect",x:z+H,y:X,w:O+C,h:B,cls:`viz-cell${N}${P}${V}`,title:I(f[re])??Q.state}),C&&Q.state==="used"&&F.push({type:"rect",x:z+H+O,y:X,w:0,h:B,cls:"viz-line"}),Q.state!=="used"?F.push({type:"text",x:z+H+(O+C)/2,y:X+B/2,text:Q.state==="empty"?"—":Q.key,cls:"viz-null",font:"mono",anchor:"middle"}):(F.push({type:"text",x:z+H+O/2,y:X+B/2,text:Q.key,cls:"viz-value",font:"mono",anchor:"middle"}),C&&Q.value&&F.push({type:"text",x:z+H+O+C/2,y:X+B/2,text:Q.value,cls:"viz-value",font:"mono",anchor:"middle"})),Rt(f[re],z+H,X,O+C,B)});const ge=new Map;for(const Q of Z){const re=Math.max(-1,Math.min(Q.i,f.length)),X=ge.get(re)??0;ge.set(re,X+1);const ie=Ye(Q,f.length);F.push({type:"text",x:z+ne+6,y:j+Ee+(re<0?-.5:re)*B+B/2+X*11,text:`◀ ${ie.text}`,cls:ie.out?"viz-mark viz-mark-out":"viz-mark",font:"small"})}F.push({type:"text",x:z,y:j+Ee+f.length*B+10,text:R,cls:"viz-summary",font:"small"})}}}function ln(h,p){if(p.k!=="arr"&&!(p.k==="coll"&&p.c==="list")||!/CBHT|chain|hash|bucket/i.test(`${Ke(h)} ${D.get(h)?.field??""} ${q.get(h)??""}`))return null;const f=c(p);let y=0,w=0;for(const L of f){if(L===null)continue;if(!le(L))return null;const A=S(a(L.r));if(A?.kind!=="list")return null;let R=0;const H=new Set;for(let O=L;le(O)&&!H.has(O.r)&&R<on;O=M(a(O.r),A.next))H.add(O.r),R++;y+=R,w=Math.max(w,R)}return Xe(`n=${y} · m=${f.length} · α=${(y/Math.max(1,f.length)).toFixed(2)} · max ${w}`)}function cn(h,p){const f=$.get(h);if(!f?.ring)return null;const y=c(p),w=y.length,L=y.map(ne=>ne===null?"":vn(T(ne)??"•",6)),A=Math.max(pe,...L.map(ne=>d(ne)/2+6)),R=Math.max(64,w*(2*A+14)/(2*Math.PI)),H=Math.max(d("front, rear","small"),40)+8,O=R+A+H,C=R+A+16,{front:Z,rear:te}=f.ring;return{w:2*O,h:2*(R+A)+30,draw:(ne,fe,W)=>{W.push({type:"circle",x:ne+O,y:fe+C,r:R,cls:"viz-ring-line"});for(let se=0;se<w;se++){const z=2*Math.PI*se/w-Math.PI/2,j=ne+O+R*Math.cos(z),F=fe+C+R*Math.sin(z),ge=f.live?f.live(se):!0;Ot(j,F,L[se],`viz-node${ge?"":" viz-stale"}`,I(y[se]),W);const Q=ne+O+(R-A-9)*Math.cos(z),re=fe+C+(R-A-9)*Math.sin(z);W.push({type:"text",x:Q,y:re,text:String(se),cls:"viz-index",font:"small",anchor:"middle"});const X=[se===Z?"front":"",se===te?"rear":""].filter(Boolean).join(", ");if(X){const ie=ne+O+(R+A+6)*Math.cos(z),N=fe+C+(R+A+6)*Math.sin(z);W.push({type:"text",x:ie,y:N,text:X,cls:"viz-mark",font:"small",anchor:Math.cos(z)>.3?"start":Math.cos(z)<-.3?"end":"middle"})}}}}}function qt(h,p){const f=D.get(h),y=`${f?.field??""} ${q.get(h)??""}`,w=/union|disjoint|dsu|^uf$|find|partition/i.test(f?.o.c??"");if(!/\b(parent|parents|par|root|roots|leader|uf)\b/i.test(y)&&!(w&&/\b(p|id|ids)\b/i.test(y)))return null;const L=c(p),A=L.length;if(A<2||A>Sr||(p.n??A)>A)return null;const R=[];for(const z of L){if(!Ve(z)||!/^-?\d+$/.test(z.v))return null;const j=Number(z.v);if(j>=A)return null;R.push(j)}const H=z=>R[z]===z||R[z]<0;for(let z=0;z<A;z++){let j=z;for(let F=0;F<=A&&!H(j);F++)j=R[j];if(!H(j))return null}const O=Array.from({length:A},()=>[]);for(let z=0;z<A;z++)H(z)||O[R[z]].push(z);const C=[...Array(A).keys()].filter(H);C.length;const Z=Math.max(2*pe+8,d(String(A-1))+18),te=new Map;let ne=0,fe=0;const W=(z,j)=>{if(fe=Math.max(fe,j),!O[z].length)return te.set(z,{x:ne++*Z+Z/2,d:j}),te.get(z).x;const F=O[z].map(ge=>W(ge,j+1));return te.set(z,{x:(F[0]+F[F.length-1])/2,d:j}),te.get(z).x};for(const z of C)W(z,0),ne+=.4;const se=An-10;return{w:ne*Z,h:fe*se+2*pe+4,draw:(z,j,F)=>{const ge=Q=>({px:z+te.get(Q).x,py:j+pe+te.get(Q).d*se});for(let Q=0;Q<A;Q++){if(H(Q))continue;const re=ge(Q),X=ge(R[Q]);F.push({type:"edge",d:`M${re.px},${re.py-pe} L${X.px},${X.py+pe}`,cls:"viz-edge viz-tree-edge"})}for(let Q=0;Q<A;Q++){const{px:re,py:X}=ge(Q);Ot(re,X,String(Q),`viz-node${H(Q)?" viz-root":""}`,H(Q)?`root ${Q}${R[Q]<0?` (${R[Q]})`:""}`:`${Q} → ${R[Q]}`,F)}}}}function Y(h,p){if(!p)return h;const f=12;return{...h,w:Math.max(h.w,p.w),h:h.h+f+p.h,draw:(y,w,L)=>{h.draw(y,w,L),p.draw(y,w+h.h+f,L)}}}function ee(h,p,f=!1){if(!h.length||!p.length||h.length>yr||p.length>br)return null;const y=(j,F)=>`${j}\0${F}`,w=new Map(p.map(j=>[y(j.from,j.to),j])),L=f||p.every(j=>j.from===j.to||w.get(y(j.to,j.from))?.w===j.w),A=[],R=new Set;for(const j of p){const F=L?y(...[j.from,j.to].sort()):y(j.from,j.to);R.has(F)||(R.add(F),A.push(j))}const H=h.map(j=>vn(j,14)),O=H.map(j=>Math.max(pe,(d(j)+14)/2));for(const j of h)jt.add(j);const C=Math.max(...O),Z=h.length===1?0:Math.max(56,h.length*(2*C+22)/(2*Math.PI)),te=A.some(j=>j.w!==null),ne=C+(te?22:12),fe=2*(Z+ne),W=2*(Z+ne),se=new Map(h.map((j,F)=>[j,F])),z=j=>({cx:fe/2+Z*Math.cos(-Math.PI/2+2*Math.PI*j/h.length),cy:W/2+Z*Math.sin(-Math.PI/2+2*Math.PI*j/h.length)});return{w:fe,h:W,draw:(j,F,ge)=>{const Q=[];for(const re of A){const X=se.get(re.from),ie=se.get(re.to);if(X===void 0||ie===void 0)continue;const N=z(X),V=z(ie);let P,U;if(X===ie){const K=F+N.cy-pe;ge.push({type:"edge",d:`M${j+N.cx-6},${K} C${j+N.cx-24},${K-30} ${j+N.cx+24},${K-30} ${j+N.cx+6},${K}`,cls:"viz-edge viz-graph-edge",arrow:!L}),P=j+N.cx,U=K-26}else{const K=V.cx-N.cx,ae=V.cy-N.cy,J=Math.hypot(K,ae)||1,he=K/J,Le=ae/J,Ne=De=>Math.min(Math.abs(he)>1e-6?O[De]/Math.abs(he):1/0,Math.abs(Le)>1e-6?pe/Math.abs(Le):1/0),Ie=j+N.cx+he*Ne(X),we=F+N.cy+Le*Ne(X),ut=j+V.cx-he*(Ne(ie)+1),Ft=F+V.cy-Le*(Ne(ie)+1),en=!L&&w.has(y(re.to,re.from))?14:0,tn=(Ie+ut)/2-Le*en,Ge=(we+Ft)/2+he*en;ge.push({type:"edge",d:en?`M${Ie},${we} Q${tn},${Ge} ${ut},${Ft}`:`M${Ie},${we} L${ut},${Ft}`,cls:"viz-edge viz-graph-edge",arrow:!L}),P=en?(Ie+ut)/4+tn/2:(Ie+ut)/2,U=en?(we+Ft)/4+Ge/2:(we+Ft)/2}if(re.w!==null){const K=d(re.w,"small")+6;Q.push({type:"rect",x:P-K/2,y:U-7,w:K,h:14,r:3,cls:"viz-weight-bg"}),Q.push({type:"text",x:P,y:U,text:re.w,cls:"viz-weight",font:"small",anchor:"middle"})}}ge.push(...Q),h.forEach((re,X)=>{const ie=z(X);Ot(j+ie.cx,F+ie.cy,H[X],"viz-node viz-vertex",re,ge),zt.push({label:re,cx:j+ie.cx,cy:F+ie.cy,half:O[X]})})}}}function xe(h){const p=c(h).filter(L=>Array.isArray(L)&&L.length===2);if(!p.length||p.some(L=>!Ve(L[0])))return null;const f=p.map(L=>L[0].v),y=new Set(f),w=[];for(const[L,A]of p){if(A===null)continue;const R=le(A)?a(A.r):void 0;if(!R)return null;if(R.k==="coll"||R.k==="arr")for(const H of c(R)){if(!Ve(H)||!y.has(H.v))return null;w.push({from:L.v,to:H.v,w:null})}else if(R.k==="map")for(const H of c(R)){if(!Array.isArray(H)||!Ve(H[0])||!y.has(H[0].v)||!Ve(H[1]))return null;w.push({from:L.v,to:H[0].v,w:H[1].v})}else return null}return ee(f,w)}function de(h,p){const f=p.length;if(p.some(O=>c(O).length!==f)||!ce(h,/matri|adj|graph/i))return null;const y=p.map(O=>c(O).map(C=>Ve(C)?Number(C.v):NaN));if(y.some(O=>O.some(C=>!Number.isFinite(C)&&!Number.isNaN(C))))return null;const w=D.get(h)?.o;let L=f,A=Array.from({length:f},(O,C)=>String(C));if(w)for(const O of u(w)){Ve(O[1])&&/^(num_?vertices|n|size|vertexcount|nodes|count)$/i.test(O[0])&&Number(O[1].v)>=0&&Number(O[1].v)<=f&&(L=Number(O[1].v));const C=le(O[1])&&O[1].r!==h?a(O[1].r):void 0;C&&C.k==="arr"&&c(C).length>=f&&!c(C).some(Z=>le(Z)&&T(Z)===null)&&(A=A.map((Z,te)=>c(C)[te]===null||c(C)[te]===void 0?Z:ue(c(C)[te])))}const R=y.some(O=>O.some(C=>C!==0&&C!==1)),H=[];for(let O=0;O<L;O++)for(let C=0;C<L;C++)y[O][C]!==0&&!Number.isNaN(y[O][C])&&H.push({from:A[O],to:A[C],w:R?String(y[O][C]):null});return ee(A.slice(0,L),H)}function ye(h,p){const f=c(p);if(!f.length||!ce(h,/adj|graph|neighbo|edges/i))return null;const y=[];for(const[w,L]of f.entries()){if(L===null)continue;const A=le(L)?a(L.r):void 0;if(!A||A.k!=="coll"&&A.k!=="arr")return null;for(const R of c(A)){const H=Ve(R)?Number(R.v):NaN;if(!Number.isInteger(H)||H<0||H>=f.length)return null;y.push({from:String(w),to:String(H),w:null})}}return ee(f.map((w,L)=>String(L)),y)}function Mt(h){const p=c(h);if(!p.length)return null;const f=[],y=[];for(const L of p){if(L===null)continue;const A=E(L);if(!A)return null;f.push({from:A[0],to:A[1],w:A[2]});for(const R of[A[0],A[1]])y.includes(R)||y.push(R)}return y.every(L=>/^-?\d+$/.test(L))&&y.sort((L,A)=>Number(L)-Number(A)),ee(y,f,!0)}function gt(h){const p=d("…")+Pe*2;return{id:h,w:p,h:B,slots:[],draw:(f,y,w)=>{w.push({type:"rect",x:f,y,w:p,h:B,cls:"viz-box viz-cut",title:"not in this snapshot (limit)"}),w.push({type:"text",x:f+p/2,y:y+B/2,text:"…",cls:"viz-muted",font:"mono",anchor:"middle"})}}}function bt(h){const p=h.k==="obj"||h.k==="arr"?"":` (${h.n??c(h).length})`,f=h.c.replace(/^(List|Set|Map)(12|N|1)$/,"$1").replace(/^(Unmodifiable|Synchronized|Checked)(Random(Access)?)?/,"");return`${h.k==="arr"?h.c.replace(/\[\]$/,`[${h.n??c(h).length}]`):f}${p}`}function Vt(h,p){const f=u(p),y=p.s!==void 0?`${p.c}  ${p.s}`:p.c,w=f.map(Z=>T(Z[1])),L=Math.max(0,...f.map(Z=>d(String(Z[0]),"label"))),A=Math.max(16,...w.map(Z=>Z===null?16:d(Z))),R=Math.max(d(y,"label")+Pe*2,L+A+Pe*3,60),H=Zt+Math.max(1,f.length)*B,O=o(h),C=[];return f.forEach((Z,te)=>{le(Z[1])&&w[te]===null&&C.push({x:R-Pe-4,y:Zt+te*B+B/2,target:Z[1].r})}),{id:h,w:R,h:H,slots:C,draw:(Z,te,ne)=>{ne.push({type:"rect",x:Z,y:te,w:R,h:H,cls:`viz-box${l(h)}`,title:p.c}),ne.push({type:"rect",x:Z+1,y:te+1,w:R-2,h:Zt-1,cls:"viz-head"}),ne.push({type:"text",x:Z+Pe,y:te+Zt/2,text:y,cls:"viz-class",font:"label",title:p.s}),f.length||ne.push({type:"text",x:Z+Pe,y:te+Zt+B/2,text:"{ }",cls:"viz-muted",font:"mono"}),f.forEach((fe,W)=>{const se=te+Zt+W*B,z=u(O).find(F=>F[0]===fe[0]);r(fe[1],z?.[1],z!==void 0)&&ne.push({type:"rect",x:Z+1,y:se,w:R-2,h:B,cls:"viz-row-changed"}),W>0&&ne.push({type:"rect",x:Z,y:se,w:R,h:0,cls:"viz-line"}),ne.push({type:"text",x:Z+Pe,y:se+B/2,text:String(fe[0]),cls:"viz-field",font:"label",title:`${fe[2]} ${fe[0]}`}),w[W]===null?ne.push({type:"dot",x:Z+R-Pe-4,y:se+B/2,cls:"viz-dot"}):ne.push({type:"text",x:Z+R-Pe,y:se+B/2,text:w[W],cls:fe[1]===null?"viz-null":"viz-value",font:"mono",anchor:"end",title:I(fe[1])})})}}}function jn(h,p){const f=c(p),y=$.get(h),w=(p.n??f.length)>f.length,L=f.map(N=>T(N)??"•"),A=L.map(N=>Math.max(ht,d(N)+10));w&&A.push(ht);const R=bt(p),H=A.reduce((N,V)=>N+V,0),O=ke.get(h)??[],C=p.n??f.length,Z=[];A.reduce((N,V)=>(Z.push(N+V/2),N+V),0);const te=A.reduce((N,V)=>N+V,0),ne=O.map(N=>{const V=Math.max(-1,Math.min(N.i,f.length)),P=Ye(N,C),U=`▲ ${P.text}`,K=d(U,"small"),ae=V<0?"end":V>=f.length?"start":"middle",J=V<0?-4:V>=f.length?f.length?te+4:ht+4:Z[V],he=ae==="middle"?J-K/2:ae==="start"?J:J-K;return{text:U,out:P.out,anchor:ae,xRel:J,from:he,to:he+K,level:0}}),fe=(Ae.get(h)??[]).map(N=>{const V=Math.max(0,N.lo),P=Math.min(f.length-1,N.hi),U=N.hi<N.lo||P<V,K=U?0:Z[V]-A[V]/2,ae=U?0:Z[P]+A[P]/2,J=N.label&&N.label!==`${N.lo}..${N.hi}`?`${N.label} `:"";return{left:K,right:ae,empty:U,out:N.lo<0||N.hi>=C,title:`${J}[${N.lo}..${N.hi}]`,text:`${J}[${N.lo}..${N.hi}]${N.hi<N.lo?" ∅":""}`}});for(const N of fe){const V=d(N.text,"small"),P=N.empty?f.length?te+4:ht+4:(N.left+N.right)/2,U=N.empty?"start":"middle",K=U==="middle"?P-V/2:P;ne.push({text:N.text,out:N.out,anchor:U,xRel:P,from:K,to:K+V,level:0})}ne.sort((N,V)=>N.from-V.from);const W=[];for(const N of ne){let V=W.findIndex(P=>P+4<=N.from);V<0&&(V=W.length),W[V]=N.to,N.level=V}const se=W.length*fn,z=ne.some(N=>N.anchor==="end")?Math.max(...ne.filter(N=>N.anchor==="end").map(N=>N.to-N.from))+14:0,j=p.k==="arr"||/list|deque|queue|stack|vector|tuple|ndarray|^array$/i.test(p.c),F=Ee+B+(j?Ee:4)+se,ge=y?.heap?f.reduce((N,V,P)=>V!==null&&(!y.live||y.live(P))?P+1:N,0):0,Q=ge>1?Jt(f.slice(0,ge),L):null,re=Math.max(H+z,d(R,"small")+4,ht,Q?Q.w:0),X=F+(Q?Q.h+10:0),ie=o(h);return{id:h,w:re,h:X,slots:[],draw:(N,V,P)=>{const U=N+z;P.push({type:"text",x:U,y:V+Ee/2,text:R,cls:"viz-class-small",font:"small"});let K=U;A.forEach((ae,J)=>{const he=V+Ee,Le=f[J],Ne=ie?c(ie):[],Ie=J<f.length?r(Le,Ne[J],ie!==void 0&&J<Ne.length)||(ie&&J>=Ne.length?" viz-changed":""):"",we=J<f.length&&y?.live&&!y.live(J)?" viz-stale":"",ut=At.get(h)?.get(J);P.push({type:"rect",x:K,y:he,w:ae,h:B,cls:`viz-cell${Ie}${we}${J===0?l(h):""}${ut?" viz-cell-bad":""}`,title:J<f.length?ut?`✗ ${I(Le)??L[J]}`:I(Le):`${C-f.length} more`}),P.push({type:"text",x:K+ae/2,y:he+B/2,text:J<f.length?L[J]:"…",cls:`${J<f.length&&Le!==null&&v(Le)===null?"viz-value":"viz-null"}${we?" viz-stale-text":""}`,font:"mono",anchor:"middle"}),J<f.length&&Rt(Le,K,he,ae,B),j&&J<f.length&&P.push({type:"text",x:K+ae/2,y:he+B+Ee/2+1,text:String(J),cls:"viz-index",font:"small",anchor:"middle"}),K+=ae}),f.length||P.push({type:"rect",x:U,y:V+Ee,w:ht,h:B,cls:"viz-cell viz-empty",title:"empty"});for(const ae of fe)ae.empty||P.push({type:"rect",x:U+ae.left+1,y:V+Ee-3,w:ae.right-ae.left-2,h:B+6,r:4,cls:"viz-range",title:ae.title});for(const ae of ne){const J=V+Ee+B+(j?Ee:4)+ae.level*fn+fn/2;P.push({type:"text",x:U+ae.xRel,y:J,text:ae.text,cls:ae.out?"viz-mark viz-mark-out":"viz-mark",font:"small",anchor:ae.anchor})}Q&&Q.draw(N,V+F+10,P,ae=>(ie?r(f[ae],c(ie)[ae],ae<c(ie).length):"")+(At.get(h)?.has(ae)?" viz-node-bad":""))}}}function Jt(h,p){const f=h.length,y=C=>Math.floor(Math.log2(C+1)),w=[];let L=0;const A=C=>{C>=f||h[C]===null||(A(2*C+1),w[C]=L++,A(2*C+2))};A(0);const H=Math.max(2*pe,...p.slice(0,f).map(C=>d(C)+14))+10,O=Math.max(0,...w.map((C,Z)=>w[Z]===void 0?0:y(Z)));return{w:L*H,h:(O+1)*An-(An-2*pe-zn),draw:(C,Z,te,ne)=>{const fe=W=>({cx:C+w[W]*H+H/2,cy:Z+y(W)*An+pe});for(let W=1;W<f;W++){if(w[W]===void 0)continue;const se=fe(Math.floor((W-1)/2)),z=fe(W);te.push({type:"edge",d:`M${se.cx},${se.cy+pe} L${z.cx},${z.cy-pe}`,cls:"viz-edge viz-tree-edge"})}for(let W=0;W<f;W++){if(w[W]===void 0)continue;const{cx:se,cy:z}=fe(W);Ot(se,z,p[W],`viz-node${ne(W)}`,I(h[W]),te),te.push({type:"text",x:se,y:z+pe+7,text:String(W),cls:"viz-index",font:"small",anchor:"middle"})}}}}function Ot(h,p,f,y,w,L){const A=d(f);A<=2*pe-8?L.push({type:"circle",x:h,y:p,r:pe,cls:y,title:w}):L.push({type:"rect",x:h-A/2-7,y:p-pe,w:A+14,h:2*pe,r:pe,cls:y,title:w}),L.push({type:"text",x:h,y:p,text:f,cls:"viz-node-text",font:"mono",anchor:"middle"})}function Za(h,p){const f=c(p),y=$.get(h),w=(p.n??f.length)>f.length,L=p.n??f.length,A=p.k==="arr"||/list|deque|queue|stack|vector|tuple|ndarray|^array$/i.test(p.c),R=bt(p),H=A?Math.max(d(String(Math.max(0,f.length-1)),"small")+8,18):6,O=ke.get(h)??[],C=O.length?Math.max(...O.map(F=>d(`${Ye(F,L).text} ▶`,"small")))+6:0,Z=f.map(F=>T(F)),te=Math.max(ht,...Z.map(F=>F===null?20:d(F)+10)),ne=Math.max(C+H+te,d(R,"small")+4),fe=f.length+(w?1:0),W=Ee+Math.max(1,fe)*B,se=ne-te,z=[];f.forEach((F,ge)=>{le(F)&&Z[ge]===null&&z.push({x:se+te/2,y:Ee+ge*B+B/2,target:F.r})});const j=o(h);return{id:h,w:ne,h:W,slots:z,draw:(F,ge,Q)=>{if(Q.push({type:"text",x:F,y:ge+Ee/2,text:R,cls:"viz-class-small",font:"small"}),f.forEach((X,ie)=>{const N=ge+Ee+ie*B,V=j?c(j):[],P=r(X,V[ie],j!==void 0&&ie<V.length)||(j&&ie>=V.length?" viz-changed":""),U=y?.live&&!y.live(ie)?" viz-stale":"";Q.push({type:"rect",x:F+se,y:N,w:te,h:B,cls:`viz-cell${P}${U}${ie===0?l(h):""}`,title:I(X)}),Z[ie]===null?Q.push({type:"dot",x:F+se+te/2,y:N+B/2,cls:"viz-dot"}):Q.push({type:"text",x:F+se+te/2,y:N+B/2,text:Z[ie],cls:`${X===null?"viz-null":"viz-value"}${U?" viz-stale-text":""}`,font:"mono",anchor:"middle"}),Rt(X,F+se,N,te,B),A&&Q.push({type:"text",x:F+se-4,y:N+B/2,text:String(ie),cls:"viz-index",font:"small",anchor:"end"})}),w){const X=ge+Ee+f.length*B;Q.push({type:"rect",x:F+se,y:X,w:te,h:B,cls:"viz-cell",title:`${L-f.length} more`}),Q.push({type:"text",x:F+se+te/2,y:X+B/2,text:"…",cls:"viz-null",font:"mono",anchor:"middle"})}f.length||Q.push({type:"rect",x:F+se,y:ge+Ee,w:te,h:B,cls:"viz-cell viz-empty",title:"empty"});for(const X of Ae.get(h)??[]){const ie=Math.max(0,X.lo),N=Math.min(f.length-1,X.hi);X.hi>=X.lo&&N>=ie&&Q.push({type:"rect",x:F+se-3,y:ge+Ee+ie*B+1,w:te+6,h:(N-ie+1)*B-2,r:4,cls:"viz-range",title:`${X.label&&X.label!==`${X.lo}..${X.hi}`?`${X.label} `:""}[${X.lo}..${X.hi}]`})}const re=new Map;for(const X of O){const ie=Math.max(-1,Math.min(X.i,f.length)),N=re.get(ie)??0;re.set(ie,N+1);const V=Ye(X,L),P=ge+Ee+(ie<0?-.5:ie)*B+B/2+N*11;Q.push({type:"text",x:F+se-H,y:P,text:`${V.text} ▶`,cls:V.out?"viz-mark viz-mark-out":"viz-mark",font:"small",anchor:"end"})}}}}function Ya(h,p,f){c(p).forEach(z=>le(z)&&pt.add(z.r));const y=Math.max(0,...f.map(z=>c(z).length)),w=f.map(z=>c(z).map(j=>dt(j))),L=Array.from({length:y},(z,j)=>Math.max(ht,...w.map(F=>F[j]!==void 0?d(F[j])+10:0))),A=Math.max(d(String(f.length-1),"small")+8,18),R=`${p.c.replace(/(\[\])+$/,"")}[${f.length}][${y}]`,H=Math.max(A+L.reduce((z,j)=>z+j,0),d(R,"small")+4),O=Se.get(h)??[],C=O.map(z=>`■ ${z.label&&z.label!==`${z.r}, ${z.c}`?`${z.label} = `:""}(${z.r}, ${z.c})${z.r<0||z.r>=f.length||z.c<0||z.c>=y?" ✗":""}`),Z=C.length*fn,te=Math.max(H,...C.map(z=>d(z,"small")+4)),ne=Ee*2+f.length*B+(Z?Z+4:0),fe=new Set(O.map(z=>z.r)),W=new Set(O.map(z=>z.c)),se=(o(h)?c(o(h)):[]).map(z=>le(z)?o(z.r):void 0);return{id:h,w:te,h:ne,slots:[],draw:(z,j,F)=>{F.push({type:"text",x:z,y:j+Ee/2,text:R,cls:"viz-class-small",font:"small"});let ge=z+A;L.forEach((re,X)=>{F.push({type:"text",x:ge+re/2,y:j+Ee+Ee/2,text:String(X),cls:W.has(X)?"viz-mark":"viz-index",font:"small",anchor:"middle"}),ge+=re});const Q=[];f.forEach((re,X)=>{const ie=j+Ee*2+X*B;F.push({type:"text",x:z+A-4,y:ie+B/2,text:String(X),cls:fe.has(X)?"viz-mark":"viz-index",font:"small",anchor:"end"});let N=z+A;L.forEach((V,P)=>{const U=c(re)[P];if(U!==void 0){const K=se[X],ae=r(U,K?c(K)[P]:void 0,K!==void 0&&P<c(K).length);F.push({type:"rect",x:N,y:ie,w:V,h:B,cls:`viz-cell${ae}`,title:Hs(U)}),F.push({type:"text",x:N+V/2,y:ie+B/2,text:dt(U),cls:U===null?"viz-null":"viz-value",font:"mono",anchor:"middle"})}O.some(K=>K.r===X&&K.c===P)&&Q.push({x:N,y:ie,w:V}),N+=V})});for(const re of Q)F.push({type:"rect",x:re.x,y:re.y,w:re.w,h:B,cls:"viz-cell-mark"});C.forEach((re,X)=>F.push({type:"text",x:z,y:j+Ee*2+f.length*B+4+X*fn+fn/2,text:re,cls:re.endsWith("✗")?"viz-mark viz-mark-out":"viz-mark",font:"small"}))}}}function Xa(h,p){const f=c(p).filter(W=>Array.isArray(W)&&W.length===2),y=(p.n??f.length)>f.length,w=bt(p),L=f.map(W=>T(W[0])),A=f.map(W=>T(W[1])),R=Math.max(ht,...L.map(W=>W===null?20:d(W)+10)),H=Math.max(ht,...A.map(W=>W===null?20:d(W)+10)),O=Math.max(R+H,d(w,"small")+4),C=f.length+(y?1:0),Z=Ee+Math.max(1,C)*B,te=[];f.forEach((W,se)=>{le(W[1])&&A[se]===null&&te.push({x:R+H/2,y:Ee+se*B+B/2,target:W[1].r}),le(W[0])&&L[se]===null&&te.push({x:R/2,y:Ee+se*B+B/2,target:W[0].r})});const ne=o(h),fe=ne?c(ne).filter(W=>Array.isArray(W)):[];return{id:h,w:O,h:Z,slots:te,draw:(W,se,z)=>{if(z.push({type:"text",x:W,y:se+Ee/2,text:w,cls:"viz-class-small",font:"small"}),f.forEach((j,F)=>{const ge=se+Ee+F*B,Q=fe.find(ie=>Sa(ie[0],j[0])),re=t&&ne?Q?r(j[1],Q[1],!0):" viz-changed":"",X=(ie,N,V,P,U)=>{z.push({type:"rect",x:V,y:ge,w:P,h:B,cls:`viz-cell${U?" viz-key":re}${F===0?l(h):""}`,title:I(ie)}),N===null?z.push({type:"dot",x:V+P/2,y:ge+B/2,cls:"viz-dot"}):z.push({type:"text",x:V+P/2,y:ge+B/2,text:N,cls:ie===null?"viz-null":"viz-value",font:"mono",anchor:"middle"})};X(j[0],L[F],W,R,!0),X(j[1],A[F],W+R,H,!1)}),y){const j=se+Ee+f.length*B;z.push({type:"rect",x:W,y:j,w:R+H,h:B,cls:"viz-cell",title:`${(p.n??0)-f.length} more`}),z.push({type:"text",x:W+(R+H)/2,y:j+B/2,text:"…",cls:"viz-null",font:"mono",anchor:"middle"})}!f.length&&!y&&z.push({type:"rect",x:W,y:se+Ee,w:R+H,h:B,cls:"viz-cell viz-empty",title:"empty"})}}}function Qa(h,p){if(!le(p))return null;const f=a(p.r),y=S(f);if(!f||!y||f.c===h)return null;const w=y.kind==="binary"?[y.left,y.right]:y.kind==="nary"?[y.child,y.sibling]:[y.next],L=new Set([p.r]),A=[p.r];for(;A.length&&L.size<=on;){const R=a(A.shift());for(const H of w){const O=M(R,H);le(O)&&!L.has(O.r)&&a(O.r)?.c===f.c&&(L.add(O.r),A.push(O.r))}}return{kind:y.kind==="list"?"list":"tree",size:L.size>on?`${on}+`:String(L.size)}}const qa=s.chipText??((h,p,f)=>`${h}: ${p} of ${f}`),Ja=new Set,eo=new Set,Ht=14,En=h=>d(h.text,"small")+10;function hi(h,p,f,y){const w=En(h);y.push({type:"rect",x:p,y:f-Ht/2,w,h:Ht,r:7,cls:`viz-chip${h.open?" viz-chip-open":""}`,toggle:h.key,title:h.text}),y.push({type:"text",x:p+w/2,y:f,text:h.text,cls:"viz-chip-text",font:"small",anchor:"middle",toggle:h.key})}function di(h,p,f){const y=u(h).filter(O=>!p.has(O[0])&&!Fa.has(O[0].toLowerCase())),w=y.find(O=>kr.includes(O[0].toLowerCase()))??y.find(O=>T(O[1])!==null)??y[0],L=w?T(w[1]):"",A=[],R=[],H=[];w&&L===null&&R.push(w[1]);for(const O of y){if(O===w)continue;const C=T(O[1]),Z=C===null&&f!==void 0&&le(O[1])?Qa(h.c,O[1]):null;if(Z&&le(O[1])){const te=`${f}:${O[0]}`,ne=s.expanded?.has(te)??!1;H.push({key:te,text:`${qa(O[0],Z.kind,Z.size)} ${ne?"▾":"▸"}`,open:ne,target:O[1].r}),ne?eo.add(O[1].r):Ja.add(O[1].r)}else C===null?R.push(O[1]):A.length<2&&A.push(`${_r[O[0].toLowerCase()]??O[0]}=${C}`)}return{label:L??"•",raw:w&&Ve(w[1])?w[1].v:null,title:w?I(w[1]):void 0,badges:A,arrows:R,chips:H}}function to(h,p){const f=a(h).c,y=new Set(p.kind==="binary"?[p.left,p.right]:[p.child,p.sibling]),w=new Set,L=new Map,A=[],R=N=>le(N)&&a(N.r)?.c===f&&!w.has(N.r)&&!Me.has(N.r)&&w.size<on,H=[h];for(w.add(h);H.length;){const N=H.shift(),V=a(N),P=[],U=K=>{if(K==null)return P.push(null);le(K)&&R(K)?(w.add(K.r),H.push(K.r),P.push(K.r)):(le(K)&&A.push({from:N,target:K.r}),P.push(null))};if(p.kind==="binary")U(M(V,p.left)),U(M(V,p.right));else{let K=M(V,p.child),ae=0;for(;le(K)&&ae++<on;){if(!R(K)){A.push({from:N,target:K.r});break}const J=K.r;w.add(J),H.push(J),P.push(J),K=M(a(J),p.sibling)}}L.set(N,P)}for(const N of w)Me.set(N,h);const O=new Map([...w].map(N=>[N,di(a(N),y,N)]));for(const[N,V]of O)V.raw!==null&&St.set(N,V.raw);const C=Math.max(2*pe,...[...O.values()].map(N=>d(N.label)+14)),Z=Math.max(0,...[...O.values()].flatMap(N=>[...N.badges.map(V=>d(V,"small")+5),...N.chips.map(V=>En(V)+5)])),te=(N,V)=>{const P=N.badges.length+N.chips.length,U=N.chips.length?Ht+1:zn;return(V-(P-1)/2)*U},ne=C+Z+12,fe=An,W=new Map;let se=0,z=0;const j=(N,V)=>{z=Math.max(z,V);const P=L.get(N)??[];if(p.kind==="binary"){const[J,he]=P;J!=null&&j(J,V+1);const Le=se++;return W.set(N,{x:Le,depth:V}),he!=null&&j(he,V+1),Le}const U=P.filter(J=>J!==null);if(!U.length){const J=se++;return W.set(N,{x:J,depth:V}),J}const K=U.map(J=>j(J,V+1)),ae=(K[0]+K[K.length-1])/2;return W.set(N,{x:ae,depth:V}),ae};j(h,0);const F=Math.max(se,1)*ne,ge=z*fe+2*pe,Q=N=>({cx:W.get(N).x*ne+(ne-Z)/2,cy:W.get(N).depth*fe+pe}),re=new Map;for(const N of w){const{cx:V,cy:P}=Q(N),U=Math.max(pe,(d(O.get(N).label)+14)/2);re.set(N,{x:V-U,y:P-pe,w:U*2,h:pe*2,node:!0})}const X=[];for(const N of w){const{cx:V,cy:P}=Q(N);for(const U of O.get(N).arrows)le(U)&&X.push({x:V+pe-3,y:P+pe-3,target:U.r})}for(const N of A){const{cx:V,cy:P}=Q(N.from);X.push({x:V,y:P+pe,target:N.target})}for(const N of w){const{cx:V,cy:P}=Q(N),U=O.get(N),K=Math.max(pe,(d(U.label)+14)/2);U.chips.forEach((ae,J)=>ae.open&&X.push({x:V+K+3+En(ae),y:P+te(U,U.badges.length+J),target:ae.target,near:!0}))}const ie=Math.max(0,...[...w].map(N=>{const V=O.get(N);return V.chips.length?Q(N).cy+te(V,V.badges.length+V.chips.length-1)+Ht/2:0}));return{id:h,w:F,h:Math.max(ge,ie),slots:X,members:re,draw:(N,V,P)=>{for(const[U,K]of L){const ae=Q(U);K.forEach((J,he)=>{if(J===null)return;const Le=Q(J);P.push({type:"edge",d:`M${N+ae.cx+(p.kind==="binary"?he===0?-6:6:0)},${V+ae.cy+pe-1} L${N+Le.cx},${V+Le.cy-pe}`,cls:"viz-edge viz-tree-edge"})})}for(const U of w){const{cx:K,cy:ae}=Q(U),J=O.get(U),he=o(U),Le=l(U)||r(u(a(U)),u(he),he!==void 0);Ot(N+K,V+ae,J.label,`viz-node${Le}`,J.title?`${a(U).c}: ${J.title}`:a(U).c,P);const Ne=Math.max(pe,(d(J.label)+14)/2);J.badges.forEach((Ie,we)=>P.push({type:"text",x:N+K+Ne+3,y:V+ae+te(J,we),text:Ie,cls:"viz-badge",font:"small",anchor:"start"})),J.chips.forEach((Ie,we)=>hi(Ie,N+K+Ne+3,V+ae+te(J,J.badges.length+we),P))}}}}function no(h,p){const f=a(h).c,y=[],w=new Map;let L=h;for(;L!==null&&y.length<on;){y.push(L),w.set(L,y.length-1);const P=M(a(L),p.next),U=le(P)?P.r:null;L=U!==null&&a(U)?.c===f&&!w.has(U)&&!Me.has(U)?U:null}for(const P of y)Me.set(P,h);const A=new Set([p.next,...p.prev?[p.prev]:[]]),R=y.map(P=>di(a(P),A,P));y.forEach((P,U)=>R[U].raw!==null&&St.set(P,R[U].raw));const H=Math.max(ht,...R.map(P=>d(P.label)+12)),O=16,C=Math.max(H+O+(p.prev?O:0),...R.flatMap(P=>P.chips.map(U=>En(U)-Wn+8))),Z=R.some(P=>P.badges.length),te=Math.max(0,...R.map(P=>P.chips.length)),ne=B+6+(Z?zn:0)+te*(Ht+2)+(te?2:0),fe=(P,U)=>B+6+4+P.badges.length*zn+U*(Ht+2)+Ht/2,W=ne+(p.prev?26:18),se=Math.min(Gn,y.length),z=P=>({x:P%Gn*(C+Wn),y:Math.floor(P/Gn)*W}),j=Math.ceil(y.length/Gn),F=M(a(y[y.length-1]),p.next)===null,ge=se*(C+Wn)-Wn+(F?30:0),Q=(j-1)*W+ne,re=new Map(y.map((P,U)=>[P,{...z(U),w:C,h:B+6,below:U>0}])),X=[],ie=C-O/2,N=O/2,V=p.prev?O:0;return y.forEach((P,U)=>{const K=z(U),ae=a(P),J=M(ae,p.next);if(le(J)&&!(U+1<y.length&&y[U+1]===J.r)&&!w.has(J.r)&&X.push({x:K.x+ie,y:K.y+(B+6)/2,target:J.r}),p.prev){const he=M(ae,p.prev);le(he)&&!w.has(he.r)&&X.push({x:K.x+N,y:K.y+(B+6)/2,target:he.r})}for(const he of R[U].arrows)le(he)&&X.push({x:K.x+V+H/2,y:K.y+B+6,target:he.r});R[U].chips.forEach((he,Le)=>he.open&&X.push({x:K.x+2+En(he),y:K.y+fe(R[U],Le),target:he.target,near:!0}))}),{id:h,w:Math.max(ge,C),h:Q,slots:X,members:re,draw:(P,U,K)=>{const ae=[];y.forEach((J,he)=>{const Le=z(he),Ne=P+Le.x,Ie=U+Le.y,we=B+6,ut=a(J),Ft=o(J),en=l(J)||r(u(ut),u(Ft),Ft!==void 0);K.push({type:"rect",x:Ne,y:Ie,w:C,h:we,cls:`viz-box${en}`,title:ut.c}),p.prev&&K.push({type:"rect",x:Ne+O,y:Ie,w:0,h:we,cls:"viz-vline"}),K.push({type:"rect",x:Ne+C-O,y:Ie,w:0,h:we,cls:"viz-vline"}),K.push({type:"text",x:Ne+V+H/2,y:Ie+we/2,text:R[he].label,cls:"viz-value",font:"mono",anchor:"middle",title:R[he].title}),R[he].badges.forEach((Ge,De)=>K.push({type:"text",x:Ne+C/2,y:Ie+we+7+De*zn,text:Ge,cls:"viz-badge",font:"small",anchor:"middle"})),R[he].chips.forEach((Ge,De)=>hi(Ge,Ne+2,Ie+fe(R[he],De),K));const tn=M(ut,p.next);if(tn==null)K.push({type:"text",x:Ne+ie,y:Ie+we/2,text:"/",cls:"viz-null",font:"mono",anchor:"middle",title:"null"}),he===y.length-1&&K.push({type:"text",x:Ne+C+6,y:Ie+we/2,text:"null",cls:"viz-null",font:"small"});else{K.push({type:"dot",x:Ne+ie,y:Ie+we/2,cls:"viz-dot"});const Ge=le(tn)?w.get(tn.r):void 0;if(Ge!==void 0){const De=z(Ge),yt=Ne+ie,Ct=Ie+we/2;if(Ge===he+1&&De.y===Le.y)ae.push({type:"edge",d:`M${yt},${Ct} L${P+De.x},${Ct}`,cls:"viz-edge"});else if(Ge===he+1){const Pt=U+De.y+we/2,_t=Ie+we+(W-we)/2;ae.push({type:"edge",d:`M${yt},${Ct} C${yt+24},${Ct} ${yt+24},${_t} ${yt},${_t} L${P+De.x+10},${_t} C${P+De.x-18},${_t} ${P+De.x-18},${Pt} ${P+De.x},${Pt}`,cls:"viz-edge"})}else{const Pt=P+De.x+C/2,_t=U+De.y,In=Math.min(Ie,_t)-22;ae.push({type:"edge",d:`M${yt},${Ct} C${yt+30},${Ct} ${yt+30},${In} ${(yt+Pt)/2},${In} S${Pt},${_t-16} ${Pt},${_t}`,cls:"viz-edge viz-edge-back"})}}}if(p.prev){const Ge=M(ut,p.prev);if(Ge==null)K.push({type:"text",x:Ne+N,y:Ie+we/2,text:"/",cls:"viz-null",font:"mono",anchor:"middle",title:"null"});else{K.push({type:"dot",x:Ne+N,y:Ie+we/2,cls:"viz-dot"});const De=le(Ge)?w.get(Ge.r):void 0;if(De!==void 0){const yt=z(De),Ct=Ne+N,Pt=Ie+we/2,_t=P+yt.x+C-6,In=U+yt.y+we,_i=Math.max(Pt,In)+14;ae.push({type:"edge",d:`M${Ct},${Pt} C${Ct},${_i} ${_t},${_i} ${_t},${In}`,cls:"viz-edge viz-edge-prev"})}}}}),K.push(...ae)}}}const xt=[],It=[],fi=(h,p)=>h.name??`#${p+1}`;e.frames?(e.frames.forEach((h,p)=>{It.push({head:h.name?`${h.name}()`:"global"});const f=t?.frames?.[p]?.name===h.name?t.frames[p].vals:[];h.vals.forEach((y,w)=>It.push({entry:y,label:fi(y,w),before:f.find(L=>L.name===y.name)}))}),e.event==="return"&&It.push({entry:{name:"return",v:e.ret??null},label:"↩ return",ret:!0})):e.vals.forEach((h,p)=>{if(("at"in h||"cell"in h||"range"in h)&&!me.includes(h)||"node"in h||"watch"in h||"check"in h)return;const f=t?.vals[p];It.push({entry:h,label:fi(h,p),before:f&&f.name===h.name?f:void 0})});const pi=It.filter(h=>"entry"in h),mi=h=>"at"in h?h.at.map(p=>`${p.name??"?"} = ${p.i}`).join(", "):"cell"in h?`${h.cell.label?`${h.cell.label} = `:""}(${h.cell.r}, ${h.cell.c})`:"range"in h?`${h.range.label&&h.range.label!==`${h.range.lo}..${h.range.hi}`?`${h.range.label} = `:""}[${h.range.lo}..${h.range.hi}]`:"node"in h||"watch"in h||"check"in h||le(h.v)?"":dt(h.v),Sn=Math.max(0,...pi.map(h=>d(h.label,"label")),...It.map(h=>"head"in h?d(h.head,"label")-30:0),...be.map(h=>d(h.name??"?","label"))),bn=Math.max(20,...pi.map(({entry:h})=>"v"in h&&le(h.v)?20:d(mi(h))+12),...be.map(h=>le(h.v)?20:d(dt(h.v))+12)),rs=It.length||be.length?Sn+bn+Pe*3:0,so=rs?rs+ya:0,qe=new Map;let _n=0,vt=0,ls=rs;const gi=h=>qe.has(h)||Me.has(h)||pt.has(h);function xi(h,p,f,y){const w=Be(h);qe.set(h,{x:p,y:f}),ls=Math.max(ls,p+w.w);let L=f,A=f+w.h;if(y<2e3)for(const R of w.slots){if(gi(R.target))continue;R.near&&(L=Math.max(L,f+R.y-Ht));const H=xi(R.target,p+w.w+ya,L,y+1);A=Math.max(A,H),L=H+Vs}return A}const vi=[],yi=(h,p)=>{const f=p*(B+4);if(vt=Math.max(vt,f+B),"head"in h){xt.push({type:"rect",x:Pe,y:f+B-2,w:Sn+bn+Pe,h:0,cls:"viz-line"}),xt.push({type:"text",x:Pe,y:f+B/2,text:h.head,cls:"viz-frame",font:"label"});return}const{entry:y,label:w,before:L}=h,A=t&&L&&"v"in y&&"v"in L&&!le(y.v)?r(y.v,L.v,!0):t&&e.frames&&!L&&!h.ret?" viz-changed":"";if(xt.push({type:"text",x:Pe,y:f+B/2,text:w,cls:h.ret?"viz-name viz-return":h.node?"viz-name viz-node-name":"viz-name",font:"label",title:h.node?`SeisViz.node(${w})`:w}),xt.push({type:"rect",x:Pe*2+Sn,y:f,w:bn,h:B,cls:`viz-var${A}`,title:"v"in y?Hs(y.v):void 0}),"v"in y&&le(y.v)){const R=Pe*2+Sn+bn/2;xt.push({type:"dot",x:R,y:f+B/2,cls:"viz-dot"}),vi.push({x:R,y:f+B/2,target:y.v.r}),gi(y.v.r)||(_n=Math.max(_n,f),_n=xi(y.v.r,so,_n,0)+Vs*1.5)}else{const R="v"in y?y.v:null;xt.push({type:"text",x:Pe*2+Sn+bn/2,y:f+B/2,text:mi(y),cls:"at"in y||"cell"in y||"range"in y?"viz-mark":R===null?"viz-null":"viz-value",font:"mono",anchor:"middle"})}};It.forEach(yi);const io=new Set([...St.entries()].filter(([h])=>Me.has(h)&&qe.has(Me.get(h))).map(([,h])=>h)),Ei=be.filter(h=>le(h.v)?!qe.has(h.v.r)&&!(Me.has(h.v.r)&&qe.has(Me.get(h.v.r))):!Ve(h.v)||!(io.has(h.v.v)||jt.has(h.v.v)));Ei.forEach((h,p)=>{const f={entry:{name:h.name,v:h.v},label:h.name??"?",node:!0};It.push(f),yi(f,It.length-1)}),vt=Math.max(vt,_n-Vs*1.5);for(const[h,p]of qe)Be(h).draw(p.x,p.y,xt);const kn=[];let Vn=0;const cs=(h,p,f)=>{if(xt.push({type:"rect",x:h.x-Fe,y:h.y-Fe,w:h.w+2*Fe,h:h.h+2*Fe,r:p?h.h/2+Fe:6,cls:"viz-node-mark",title:f.join(", ")}),!f.length)return;const y=f.join(", "),w=d(y,"small")+10,L=h.y-Fe-3-pn;kn.push({type:"rect",x:h.x+h.w/2-w/2,y:L,w,h:pn,r:4,cls:"viz-node-tag-bg"}),kn.push({type:"text",x:h.x+h.w/2,y:L+pn/2,text:y,cls:"viz-node-tag",font:"small",anchor:"middle"}),Vn=Math.min(Vn,L)},Ut=h=>{const p=Me.get(h);if(p!==void 0&&qe.has(p)){const y=Be(p).members?.get(h),w=qe.get(p);if(y)return{...y,x:w.x+y.x,y:w.y+y.y}}const f=qe.get(h);return f?{x:f.x,y:f.y,w:Be(h).w,h:Be(h).h}:null},ao=new Set(Ei.flatMap(h=>le(h.v)?[h.v.r]:[]));for(const[h,p]of _e){const f=Ut(h);f&&cs(f,!!f.node,ao.has(h)?[]:p)}if(tt.size){for(const[h,p]of St){const f=tt.get(p);if(!f||_e.has(h))continue;const y=Ut(h);y&&Me.has(h)&&cs(y,!!y.node,f)}for(const h of zt){const p=tt.get(h.label);p&&cs({x:h.cx-h.half,y:h.cy-pe,w:2*h.half,h:2*pe},!0,p)}}for(const[h,p]of ft){const f=Ut(h);if(!f)continue;xt.push({type:"rect",x:f.x-Fe,y:f.y-Fe,w:f.w+2*Fe,h:f.h+2*Fe,r:f.node?f.h/2+Fe:6,cls:"viz-check-bad",title:p});const y=d(p,"small")+10,w=f.y+f.h+Fe+2;kn.push({type:"rect",x:f.x+f.w/2-y/2,y:w,w:y,h:pn,r:4,cls:"viz-check-tag-bg"}),kn.push({type:"text",x:f.x+f.w/2,y:w+pn/2,text:p,cls:"viz-check-tag",font:"small",anchor:"middle"}),vt=Math.max(vt,w+pn)}const us=h=>{const p=Me.get(h);if(p!==void 0&&qe.has(p)){const y=Be(p).members?.get(h),w=qe.get(p);if(y)return{...y,x:w.x+y.x,y:w.y+y.y}}const f=qe.get(h);return f?{x:f.x,y:f.y,w:Be(h).w,h:Be(h).h}:null},wn=[];let hs=0;const ds=(h,p,f,y="viz-edge")=>{const w=us(f);if(w)if(w.below){const L=w.x+w.w/2,A=w.y+w.h,R=Math.max(p,A)+26;wn.push({type:"edge",d:`M${h},${p} C${h+40},${R} ${L},${R+6} ${L},${A}`,cls:y}),hs=Math.max(hs,R+8)}else if(w.x>h+8){const L=w.node?w.y+w.h/2:w.y+Math.min(w.h/2,Zt/2+2),A=w.x,R=Math.max(18,(A-h)/2);wn.push({type:"edge",d:`M${h},${p} C${h+R},${p} ${A-R},${L} ${A},${L}`,cls:y})}else if(w.y>p+12){const L=w.x+Math.min(w.w/2,16);wn.push({type:"edge",d:`M${h},${p} C${h},${(p+w.y)/2} ${L},${(p+w.y)/2} ${L},${w.y}`,cls:y})}else{const L=w.x+Math.min(16,w.w/2),A=w.y-2,R=Math.min(p,A)-26;wn.push({type:"edge",d:`M${h},${p} C${h+36},${p} ${h+36},${R} ${(h+L)/2},${R} S${L},${A-18} ${L},${A}`,cls:`${y} viz-edge-back`})}};for(const h of vi)ds(h.x,h.y,h.target);for(const[h,p]of qe)for(const f of Be(h).slots)ds(p.x+f.x,p.y+f.y,f.target);if(s.ghosts&&t){let h=0;for(const[p,f]of Object.entries(i)){const y=t.objs[p];if(!y||f.k!=="obj"||y.k!=="obj"||h>=60)continue;const w=Number(p),L=us(w);if(L)for(const A of u(y)){if(!le(A[1]))continue;const R=u(f).find(C=>C[0]===A[0]);if(!R||le(R[1])&&R[1].r===A[1].r||A[1].r===w||!us(A[1].r))continue;const H=L.node?L.x+L.w/2:L.x+L.w,O=L.node?L.y+L.h:L.y+Math.min(L.h/2,Zt/2+2);ds(H,O,A[1].r,"viz-edge viz-ghost"),h++}}}const Si=[];if(e.visited?.length){const h=new Set,p=new Set;for(const y of e.visited)le(y)?h.add(y.r):Ve(y)&&p.add(y.v);const f=(y,w,L)=>Si.push({type:"rect",x:y.x-2,y:y.y-2,w:y.w+4,h:y.h+4,r:w?y.h/2+2:5,cls:"viz-visited",title:L});for(const y of h){const w=Ut(y);w&&f(w,!!w.node,"visited")}if(p.size){for(const[y,w]of St){if(!p.has(w)||h.has(y)||!Me.has(y))continue;const L=Ut(y);L&&f(L,!!L.node,"visited")}for(const y of zt)p.has(y.label)&&f({x:y.cx-y.half,y:y.cy-pe,w:2*y.half,h:2*pe},!0,"visited")}}const oo=new Set(mt.map(h=>h.type==="rect"?h.link:void 0).filter(h=>!!h)),Mn=[];for(const h of oo)if(h.startsWith("r:")){const p=Number(h.slice(2)),f=Ut(p);f&&Mn.push({type:"rect",x:f.x-3,y:f.y-3,w:f.w+6,h:f.h+6,r:f.node?f.h/2+3:5,cls:"viz-link-zone viz-link-node",link:h})}else{const p=h.slice(2);for(const[f,y]of St){if(y!==p||!Me.has(f))continue;const w=Ut(f);w&&Mn.push({type:"rect",x:w.x-3,y:w.y-3,w:w.w+6,h:w.h+6,r:w.node?w.h/2+3:5,cls:"viz-link-zone viz-link-node",link:h})}for(const f of zt)f.label===p&&Mn.push({type:"rect",x:f.cx-f.half-3,y:f.cy-pe-3,w:2*f.half+6,h:2*pe+6,r:pe+3,cls:"viz-link-zone viz-link-node",link:h})}const ro=new Set(Mn.map(h=>h.type==="rect"?h.link:"")),lo=[...mt.filter(h=>h.type==="rect"&&ro.has(h.link)),...Mn],bi=[];if(s.selected!==void 0&&s.selected!==null){const h=Ut(s.selected);h&&bi.push({type:"rect",x:h.x-Fe-2,y:h.y-Fe-2,w:h.w+2*Fe+4,h:h.h+2*Fe+4,r:h.node?h.h/2+Fe+2:8,cls:"viz-selected"})}const Hn=[];for(const[h,p]of qe){const f=Be(h);Hn.push({id:h,x:p.x,y:p.y,w:f.w,h:f.h});for(const[y,w]of f.members??[])Hn.push({id:y,x:p.x+w.x,y:p.y+w.y,w:w.w,h:w.h})}for(const[h,p]of qe)vt=Math.max(vt,p.y+Be(h).h);if(vt=Math.max(vt,hs),xt.push(...Si,...bi,...wn,...kn,...lo),Vn<0){const h=-Vn+2;for(const p of xt)p.type==="edge"?p.d=p.d.replace(/(-?[\d.]+),(-?[\d.]+)/g,(f,y,w)=>`${y},${Number(w)+h}`):p.y+=h;for(const p of Hn)p.y+=h;vt+=h}return{w:Math.ceil(ls+Pe),h:Math.ceil(vt+Pe),shapes:xt,objects:Hn}}const ba=100,Lr=["info","element","elem","data","value","val","item","key","content","name"],as=e=>typeof e=="object"&&e!==null&&typeof e.r=="number",Zn=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function Ys(e,t){const n=e.objs[String(t)];if(!n)return`#${t}`;if(n.k!=="obj")return`${n.c} (${n.n??(Array.isArray(n.e)?n.e.length:0)})`;if(n.s!==void 0)return`${n.c} ${_a(n.s,30)}`;const s=n.f??[],i=s.find(a=>Lr.includes(a[0].toLowerCase())&&!as(a[1]))??s.find(a=>!as(a[1])&&a[1]!==null);return i?`${n.c} ${_a(dt(i[1],!0),30)}`:n.c}const _a=(e,t)=>e.length>t?`${e.slice(0,t-1)}…`:e;function Nr(e,t,n,s){const i=n[n.length-1].id,a=e.objs[String(i)],o=t?.objs[String(i)],l=_("nav",{class:"viz-insp-crumbs","data-insp-crumbs":""},n.map((u,d)=>{const m=d===0?Ys(e,u.id):u.via??"?",b=d===n.length-1;return[d>0?_("span",{class:"viz-insp-sep"},"›"):null,b?_("span",{class:"viz-insp-crumb-now"},m):_("button",{type:"button",class:"viz-insp-crumb","data-insp-crumb":String(d),onclick:()=>s.go(n.slice(0,d+1))},m)]}).flat()),r=_("div",{class:"viz-insp-head"},_("span",{class:"viz-insp-title","data-insp-title":""},a?a.c:k("VIZ_INSPECT")),_("button",{type:"button",class:"viz-insp-close","data-action":"viz-inspect-close",title:k("VIZ_INSPECT_CLOSE"),"aria-label":k("VIZ_INSPECT_CLOSE"),onclick:s.close},"×")),c=a?$r(e,a,o,(u,d)=>s.go([...n,{id:d,via:u}])):_("p",{class:"text-xs text-muted-foreground","data-insp-gone":""},k("VIZ_INSPECT_GONE"));return _("div",{class:"viz-inspector","data-viz-inspector":String(i),role:"dialog","aria-label":k("VIZ_INSPECT")},r,n.length>1?l:null,c,a&&t?_("p",{class:"viz-insp-hint"},k("VIZ_INSPECT_HINT")):null)}function $r(e,t,n,s){const i=(r,c)=>{if(as(r)){const u=r.r;return _("button",{type:"button",class:"viz-insp-ref","data-insp-ref":c,title:k("VIZ_INSPECT_OPEN"),onclick:()=>s(c,u)},`${Ys(e,u)} ›`)}return _("span",{class:r==null?"viz-insp-null":"viz-insp-value"},dt(r,!0))},a=(r,c,u,d)=>_("tr",{class:u?"viz-insp-changed":"","data-insp-row":r},_("th",{scope:"row",title:d?`${d} ${r}`:r},r),_("td",null,c));let o=[],l=0;if(t.k==="obj")o=(t.f??[]).map(([r,c,u])=>{const d=n?.f?.find(m=>m[0]===r);return a(r,i(c,r),!!n&&!!d&&!Zn(d[1],c),u)});else if(t.k==="map"){const r=Array.isArray(t.e)?t.e:[];o=r.slice(0,ba).map(([c,u])=>{const d=as(c)?Ys(e,c.r):dt(c,!0),m=n?.e?.find(b=>Zn(b[0],c));return a(d,i(u,`[${d}]`),!!n&&(!m||!Zn(m[1],u)))}),l=(t.n??r.length)-o.length}else{const r=Array.isArray(t.e)?t.e:[],c=n?.e??[];o=r.slice(0,ba).map((u,d)=>a(`[${d}]`,i(u,`[${d}]`),!!n&&(d>=c.length||!Zn(c[d],u)))),l=(t.n??r.length)-o.length}return _("div",{class:"viz-insp-body"},o.length?_("table",{class:"viz-insp-table"},_("tbody",null,o)):_("p",{class:"text-xs text-muted-foreground"},t.k==="obj"?k("VIZ_INSPECT_NO_FIELDS"):k("VIZ_INSPECT_EMPTY")),l>0?_("p",{class:"text-xs text-muted-foreground"},k("VIZ_INSPECT_MORE",{n:l})):null)}function Ar(e,t,n,s){const i=n==="later"?k("VIZ_INSPECT_NOT_YET"):n==="running"?k("VIZ_INSPECT_RUNNING"):is(e),a=_("table",{class:"viz-insp-table"},_("tbody",null,e.args.map(([o,l])=>_("tr",{"data-insp-row":o},_("th",{scope:"row"},o),_("td",null,_("span",{class:"viz-insp-value"},l)))),_("tr",{"data-insp-row":"result"},_("th",{scope:"row"},k("VIZ_INSPECT_RESULT")),_("td",null,_("span",{class:e.err!==void 0?"viz-insp-error":"viz-insp-value"},i||"—"))),_("tr",null,_("th",{scope:"row"},k("VIZ_INSPECT_LINE")),_("td",null,String(e.line))),_("tr",null,_("th",{scope:"row"},k("VIZ_INSPECT_DEPTH")),_("td",null,String(t.depth))),_("tr",{"data-insp-row":"same"},_("th",{scope:"row"},k("VIZ_INSPECT_SAME")),_("td",null,t.same>1?`×${t.same}`:"1")),_("tr",{"data-insp-row":"inside"},_("th",{scope:"row"},k("VIZ_INSPECT_INSIDE")),_("td",null,String(t.inside)))));return _("div",{class:"viz-inspector","data-viz-inspector":`call:${e.id}`,role:"dialog","aria-label":k("VIZ_INSPECT")},_("div",{class:"viz-insp-head"},_("span",{class:"viz-insp-title","data-insp-title":""},`${e.fn}()`),_("button",{type:"button",class:"viz-insp-close","data-action":"viz-inspect-close",title:k("VIZ_INSPECT_CLOSE"),"aria-label":k("VIZ_INSPECT_CLOSE"),onclick:s.close},"×")),_("div",{class:"viz-insp-body"},a),t.inside>0||t.folded?_("button",{type:"button",class:Te.small,"data-action":"trace-fold",onclick:s.fold},k(t.folded?"VIZ_INSPECT_UNFOLD":"VIZ_INSPECT_FOLD",{n:t.inside})):null)}const ui="http://www.w3.org/2000/svg";let zr=0;const Rr={mono:"12px",label:"12px",small:"10.5px"};function Ba(){const e=document.createElement("canvas").getContext("2d"),t=getComputedStyle(document.documentElement),n=`${t.getPropertyValue("--font-mono").trim()||"ui-monospace"}, ui-monospace, monospace`,s=`${t.getPropertyValue("--font-sans").trim()||"system-ui"}, ui-sans-serif, system-ui, sans-serif`,i=new Map;return(a,o)=>{const l=`${o}\0${a}`;let r=i.get(l);return r===void 0&&(e?(e.font=`${o==="label"?"600 ":""}${Rr[o]} ${o==="mono"?n:s}`,r=e.measureText(a).width):r=a.length*(o==="small"?6:7.4),i.set(l,r)),r}}function kt(e,t){const n=document.createElementNS(ui,e);for(const[s,i]of Object.entries(t))n.setAttribute(s,String(i));return n}const Us=(e,t)=>{if(t){const n=document.createElementNS(ui,"title");n.textContent=t,e.appendChild(n)}return e},Yt=34,Or=["fill","fill-opacity","stroke","stroke-width","stroke-dasharray","stroke-opacity","opacity","font-family","font-size","font-weight","font-style","display","visibility","paint-order","dominant-baseline"];function Cr(e,t){const n=e.cloneNode(!0),s=[e,...e.querySelectorAll("*")],i=[n,...n.querySelectorAll("*")];s.forEach((u,d)=>{if(u.tagName==="title"||u.tagName==="defs"||u.tagName==="marker")return;const m=getComputedStyle(u);i[d].setAttribute("style",Or.map(b=>`${b}:${m.getPropertyValue(b)}`).join(";")),i[d].removeAttribute("class")}),n.querySelectorAll("marker path").forEach(u=>u.setAttribute("style",`fill:${getComputedStyle(e.querySelector("marker path")??e).getPropertyValue("fill")}`)),n.querySelectorAll("title").forEach(u=>u.remove());const[a,o,l,r]=(e.getAttribute("viewBox")??"0 0 100 100").split(" ").map(Number);n.setAttribute("xmlns",ui),n.setAttribute("width",String(l)),n.setAttribute("height",String(r)),n.removeAttribute("data-viz-svg");const c=kt("rect",{x:a,y:o,width:l,height:r,style:`fill:${t&&t!=="rgba(0, 0, 0, 0)"?t:"#ffffff"}`});return n.insertBefore(c,n.firstChild),{text:new XMLSerializer().serializeToString(n),w:l,h:r}}function ka(e,t){const n=kt("svg",{class:"viz-svg",viewBox:`0 ${-Yt} ${Math.max(e.w,40)} ${e.h+Yt}`,role:"img","data-viz-svg":""}),s=kt("defs",{}),i=kt("marker",{id:t,viewBox:"0 0 10 10",refX:9,refY:5,markerWidth:7,markerHeight:7,orient:"auto-start-reverse"});i.appendChild(kt("path",{d:"M0,0 L10,5 L0,10 z",class:"viz-arrowhead"})),s.appendChild(i),n.appendChild(s);for(const a of e.shapes)if(a.type==="rect")a.w===0||a.h===0?n.appendChild(kt("line",{x1:a.x,y1:a.y,x2:a.x+a.w,y2:a.y+a.h,class:a.cls})):n.appendChild(Us(kt("rect",{x:a.x,y:a.y,width:a.w,height:a.h,class:a.cls,...a.r?{rx:a.r,ry:a.r,style:`rx: ${a.r}px; ry: ${a.r}px`}:{},...a.link?{"data-link":a.link}:{},...a.call!==void 0?{"data-call":a.call}:{},...a.toggle?{"data-viz-toggle":a.toggle}:{}}),a.title));else if(a.type==="circle")n.appendChild(Us(kt("circle",{cx:a.x,cy:a.y,r:a.r,class:a.cls}),a.title));else if(a.type==="text"){const o=kt("text",{x:a.x,y:a.y,class:`${a.cls} f-${a.font}`,"text-anchor":a.anchor??"start",...a.call!==void 0?{"data-call":a.call}:{},...a.toggle?{"data-viz-toggle":a.toggle}:{}});o.textContent=a.text,n.appendChild(Us(o,a.title))}else a.type==="dot"?n.appendChild(kt("circle",{cx:a.x,cy:a.y,r:3.5,class:a.cls})):n.appendChild(kt("path",{d:a.d,class:a.cls,...a.arrow===!1?{}:{"marker-end":`url(#${t})`}}));return n}function Xs(e){if(!e?.length)return null;const t=a=>a.kind==="no_public"||a.kind==="trace_skipped",n=e.filter(a=>!t(a)),s=e.filter(t),i=a=>_("li",null,k(`CODE_JAVA_NOTE_${a.kind.toUpperCase()}`,{name:a.text}));return _("div",{class:"space-y-2","data-java-notes":""},n.length?ss("error",k("CODE_JAVA_FIXED"),_("div",{class:"space-y-1 text-sm text-foreground"},_("ul",{class:"list-disc pl-5 space-y-0.5"},n.map(i)),_("p",{class:"text-xs text-muted-foreground"},k("CODE_JAVA_FIXED_MOODLE"))),{"data-java-fixed":""}):null,s.length?ss("error",k("CODE_JAVA_HINT"),_("ul",{class:"list-disc pl-5 space-y-0.5 text-sm text-foreground"},s.map(i)),{"data-java-hint":""}):null)}function Ml(){return _("details",{class:"rounded-md border border-border bg-muted/40 px-3 py-2","data-viz-help":""},_("summary",{class:"cursor-pointer text-xs font-medium text-foreground select-none"},k("VIZ_HELP_TITLE")),_("div",{class:"space-y-2 pt-2 text-xs text-muted-foreground"},_("p",null,k("VIZ_HELP_TEXT")),Xt("SeisViz.show(tree);                      // "+k("VIZ_HELP_EX1")+`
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
SeisViz.simulate(arr, "merge-sort");      // `+k("VIZ_HELP_EX12")),_("p",null,k("VIZ_HELP_PYTHON")),_("p",null,k("VIZ_HELP_CPP")),Xt(`struct Node {
    int val;
    Node* next;
    SEIS_FIELDS(val, next);   // `+k("VIZ_HELP_CPP_EX1")+`
};
...
SeisViz::show(head, v, SeisViz::at(i));`),_("p",null,k("VIZ_HELP_TRACE")),Xt(`@SeisTrace
static int fib(int n) { … }        // Java

@SeisTrace
def fib(n): …                       # Python

long fib(int n) {                   // C++
    SEIS_TRACE(n);
    …
}`),_("p",null,k("VIZ_HELP_TIME")),Xt(`@SeisTime
static void sorting(int n) {
    int[] a = SeisTime.randomArray(n);   // `+k("VIZ_HELP_TIME_EX1")+`
    SeisTime.start();                    // `+k("VIZ_HELP_TIME_EX2")+`
    bubbleSort(a);                       // `+k("VIZ_HELP_TIME_EX3")+`
}

@SeisTime
def sorting(n):
    a = SeisTime.random_list(n)
    SeisTime.start()
    bubble_sort(a)`),_("p",null,k("VIZ_HELP_THREADS")),_("p",null,k("VIZ_HELP_LIMITS"))))}function Pr(e,t,n){const s=e.snapshots,i=e.steps??[],a=e.calls??[],o=e.timings??[],l=e.threads?.events.length?e.threads:null,r=e.streams?.pipelines.length?e.streams:null,c=e.sims??[],u=t&&t.status!=="ok",d=t?_("p",{class:`text-sm font-semibold ${u?"cr-text-error":"text-muted-foreground"}`,"data-run-status":t.status},`${k(`CODE_STATUS_${t.status==="ok"?"FINISHED":t.status.toUpperCase()}`)} · ${t.timeMs} ms`):null,m=t?.stderr?_("div",{"data-viz-stderr":""},_("p",{class:Te.hint},k("CODE_STDERR")),Xt(t.stderr)):null;if(!s.length&&!i.length&&!a.length&&!o.length&&!l&&!r&&!c.length)return _("section",{class:`${Te.card} p-4 space-y-3`,"data-viz":"empty"},_("p",{class:"text-sm font-semibold text-foreground"},k("VIZ_TITLE")),_("p",{class:"text-sm text-muted-foreground","data-viz-empty":""},e.full?k("VIZ_FULL"):k("VIZ_NONE")),d,t?_("div",null,_("p",{class:Te.hint},k("CODE_OUTPUT")),Xt(t.stdout)):null,m);const b=[];c.length&&!s.length&&b.push({key:"sims",label:k("VIZ_TAB_SIMS",{n:c.length}),pane:wa(c,t,n)}),s.length&&b.push({key:"snapshots",label:k("VIZ_TAB_SNAPSHOTS",{n:s.length}),pane:yn(Qs(s,"snapshots",e),t,n)}),a.length&&b.push({key:"calls",label:k("VIZ_TAB_CALLS",{n:a.length}),pane:yn(jr(a,e),t,n)}),i.length&&b.push({key:"steps",label:k("VIZ_TAB_STEPS",{n:i.length}),pane:yn(Qs(i,"steps",e),t,n)}),l&&b.push({key:"threads",label:k("VIZ_TAB_THREADS",{n:l.threads.length}),pane:yn(Vr(l,t),t,n)}),r&&b.push({key:"streams",label:k("VIZ_TAB_STREAMS",{n:r.pipelines.length}),pane:Hr(r,t,n)}),o.length&&b.push({key:"timing",label:k("VIZ_TAB_TIMING"),pane:or(o)}),c.length&&s.length&&b.push({key:"sims",label:k("VIZ_TAB_SIMS",{n:c.length}),pane:wa(c,t,n)});const S=b.length>1?_("div",{class:"flex flex-wrap gap-1 border-b border-border",role:"tablist","data-viz-tabs":""}):null,M=$=>{for(const D of b)D.pane.hidden=D.key!==$;S?.querySelectorAll("[data-viz-tab]").forEach(D=>{const q=D.dataset.vizTab===$;D.setAttribute("aria-selected",String(q)),D.className=`-mb-px px-3 py-1.5 text-sm border-b-2 ${q?"border-primary text-foreground font-semibold":"border-transparent text-muted-foreground hover:text-foreground"}`})};for(const $ of b)S?.append(_("button",{type:"button",role:"tab","data-viz-tab":$.key,onclick:()=>{M($.key),I.classList.contains("viz-present")&&E(!0)}},$.label));M(b[0].key);const E=$=>I.querySelectorAll("[data-viz-pane]").forEach(D=>D.dispatchEvent(new CustomEvent("viz-present",{detail:$}))),x=$=>{I.classList.contains("viz-present")!==$&&(I.classList.toggle("viz-present",$),v.style.display=$?"none":"",T.style.display=$?"":"none",$?(I.requestFullscreen?.().catch(()=>{}),document.addEventListener("keydown",g),requestAnimationFrame(()=>{E(!0),I.querySelector("[data-viz-pane]:not([hidden]) [data-viz-canvas]")?.focus()})):(document.removeEventListener("keydown",g),document.fullscreenElement===I&&document.exitFullscreen?.().catch(()=>{}),E(!1)))},g=$=>{$.key==="Escape"&&!$.defaultPrevented&&x(!1)},v=_("button",{type:"button",class:Te.small,"data-action":"viz-present",title:k("VIZ_PRESENT_HINT"),onclick:()=>x(!0)},`⛶ ${k("VIZ_PRESENT")}`),T=_("button",{type:"button",class:Te.small,"data-action":"viz-present-exit",style:"display: none",onclick:()=>x(!1)},k("VIZ_PRESENT_EXIT")),I=_("section",{class:`${Te.card} p-4 space-y-3`,"data-viz":String(s.length||i.length||a.length||o.length||l?.events.length||r?.pipelines.length||c.length||0),"data-viz-steps":String(i.length),"data-viz-calls":String(a.length),"data-viz-timings":String(o.length)},_("div",{class:"flex flex-wrap items-center justify-between gap-2"},_("p",{class:"text-sm font-semibold text-foreground"},k("VIZ_TITLE")),_("div",{class:"flex gap-2"},v,T)),S,...b.map($=>$.pane),d,m);return document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&I.classList.contains("viz-present")&&I.isConnected&&x(!1)}),I}function Dr(e){const t=[],n=s=>t[s]??=JSON.stringify([e[s].vals,e[s].objs,e[s].visited??null,e[s].emitted??null]);return s=>s===0||n(s)!==n(s-1)}function Qs(e,t,n){const s=t==="steps",i=new Set;let a=null,o=[],l=()=>{};const r=(E,x,g)=>k(x==="tree"?"VIZ_CHIP_TREE":"VIZ_CHIP_LIST",{field:E,n:g});let c=!0;const u=E=>{const x=_("button",{type:"button",class:`${Te.small} viz-toggle viz-toggle-on`,"data-action":"viz-ghosts","aria-pressed":"true",title:k("VIZ_GHOSTS_HINT"),onclick:()=>{c=!c,x.setAttribute("aria-pressed",String(c)),x.classList.toggle("viz-toggle-on",c),E()}},k("VIZ_GHOSTS"));return x},d=E=>E.vals.flatMap(x=>"watch"in x?[x.watch]:[]),m=!s&&e.some(E=>d(E).length>0||E.vals.some(x=>"check"in x)),b=!s&&e.some(E=>E.emitted?.length);return{...s?{}:{controls:u},...m?{above:E=>{const x=d(e[E]),g=Ua(e[E]);if(!x.length&&!g.length)return null;const v=E>0?d(e[E-1]):[],T=x.length?_("div",{class:"flex flex-wrap gap-1.5","data-viz-watches":""},x.map(I=>{const $=Ma(e[E],I.v),D=v.find(ce=>ce.label===I.label),q=E>0&&(!D||Ma(e[E-1],D.v)!==$);return _("span",{class:`viz-watch${q?" viz-watch-changed":""}`,"data-viz-watch":I.label},_("span",{class:"viz-watch-label"},I.label),_("span",{class:"viz-watch-value"},$))})):null;return _("div",{class:"space-y-1.5"},T,g.length?Kr(g):null)}}:{},...b?{below:E=>{const x=e[E].emitted??[],g=E>0?e[E-1].emitted?.length??0:0;return _("div",{class:"viz-emit","data-viz-emitted":String(x.length)},_("span",{class:"viz-emit-label"},k("VIZ_EMITTED")),x.length?x.map((v,T)=>_("span",{class:`viz-emit-item${T>=g?" viz-emit-new":""}`},v)):_("span",{class:"text-muted-foreground"},"—"))}}:{},kind:t,length:e.length,changed:Dr(e),counter:E=>k(s?"VIZ_STEP_COUNTER":"VIZ_COUNTER",{n:E+1,total:e.length}),caption:E=>e[E].event==="return"?k("VIZ_STEP_RETURN",{fn:e[E].fn??"",value:Gr(e[E])}):e[E].caption??"",line:E=>e[E].line,out:E=>e[E].out,scene:(E,x)=>{const g=Tr(e[E],E>0?e[E-1]:null,x,{ghosts:c,expanded:i,chipText:r,selected:a?a[a.length-1].id:null});return o=g.objects??[],g},bind:E=>l=E,click:(E,x)=>{const g=E.closest("[data-viz-toggle]")?.getAttribute("data-viz-toggle");if(g)return i.has(g)?i.delete(g):i.add(g),!0;if(!x)return!1;const v=o.filter(I=>x.x>=I.x&&x.x<=I.x+I.w&&x.y>=I.y&&x.y<=I.y+I.h);return v.length?(a=[{id:v.reduce((I,$)=>$.w*$.h<I.w*I.h?$:I).id,via:null}],!0):!1},inspector:E=>a?Nr(e[E],E>0?e[E-1]:null,a,{go:x=>{a=x,l()},close:()=>{a=null,l()}}):null,escape:()=>a?(a=null,!0):!1,notes:E=>{const x=e[E],g=E===e.length-1;return[x.error?_("p",{class:"text-xs font-medium text-destructive","data-viz-error":""},k("VIZ_SNAPSHOT_ERROR",{error:x.error})):null,x.cut?_("p",{class:"text-xs text-muted-foreground","data-viz-cut":""},k("VIZ_CUT")):null,g&&!s&&n.full?_("p",{class:"text-xs text-muted-foreground","data-viz-full":""},k("VIZ_FULL")):null,g&&s&&(n.stepsCut||n.full)?_("p",{class:"text-xs text-muted-foreground","data-viz-steps-cut":""},k("VIZ_STEPS_CUT")):null]},keys:k(s?"VIZ_STEPS_KEYS":"VIZ_KEYS"),outputLabel:k(s?"VIZ_STEPS_OUTPUT":"VIZ_OUTPUT"),sliderLabel:k(s?"VIZ_STEP":"VIZ_SNAPSHOT")}}function jr(e,t){let n=null;const s=new Set,i=E=>n??=dr(e,E,s),a=new Set(e.map(E=>E.parent));let o=null;const l=()=>{o&&(o.disabled=s.size===0)},r=()=>n?.events??[],c=e.reduce((E,x)=>E+(x.end===void 0?1:2),0);let u=null,d=()=>{};const m=new Map(e.map(E=>[E.id,E])),b=new Map;for(const E of e)for(let x=m.get(E.parent);x;x=m.get(x.parent))b.set(x.id,(b.get(x.id)??0)+1);const S=E=>{const x=r()[E];if(!x)return"";const g=x.call,v=ci(g,60);return x.end?g.err!==void 0?k("TRACE_THREW",{call:v,error:g.err}):g.none?k("TRACE_RETURNED_VOID",{call:v}):k("TRACE_RETURNED",{call:v,value:g.ret??""}):k("TRACE_CALLED",{call:v})},M=_("p",{class:"text-xs text-muted-foreground","data-trace-summary":""});return{kind:"calls",length:c,counter:E=>k("TRACE_COUNTER",{n:E+1,total:c}),caption:S,line:E=>r()[E]?.call.line??-1,out:E=>{const x=r()[E];return x?x.end?x.call.endOut??0:x.call.out:0},scene:(E,x)=>{const g=i(x);return M.textContent=k(g.repeated?"TRACE_SUMMARY_REPEATED":"TRACE_SUMMARY",{calls:e.length,depth:g.depth,repeated:g.repeated}),fr(g,E,u)},notes:E=>[E===c-1&&(t.callsCut||t.full)?_("p",{class:"text-xs text-muted-foreground","data-trace-cut":""},k("TRACE_CUT")):null],keys:`${k("TRACE_KEYS")} ${k("TRACE_KEYS_MORE")}`,outputLabel:k("VIZ_STEPS_OUTPUT"),sliderLabel:k("TRACE_EVENT"),summary:M,bind:E=>d=E,click:E=>{const x=E.closest("[data-viz-toggle]")?.getAttribute("data-viz-toggle");if(x?.startsWith("unfold:"))return s.delete(Number(x.slice(7))),n=null,l(),!0;const g=Number(E.closest("[data-call]")?.getAttribute("data-call"));return!g||!m.has(g)?!1:(u=g,!0)},inspector:E=>{const x=u===null?void 0:m.get(u);if(!x)return null;const g=r()[E],v=g?g.end?g.call.end:g.call.at:-1,T=n?.byId.get(x.id),I=x.at>v?"later":x.end===void 0||x.end>v?"running":"done";return Ar(x,{same:T?.same??1,inside:b.get(x.id)??0,depth:T?.depth??0,folded:s.has(x.id)},I,{fold:()=>{s.has(x.id)?s.delete(x.id):a.has(x.id)&&s.add(x.id),n=null,l(),d()},close:()=>{u=null,d()}})},escape:()=>u===null?!1:(u=null,!0),controls:E=>(o=_("button",{type:"button",class:Te.small,"data-action":"trace-unfold",title:k("TRACE_UNFOLD_HINT"),disabled:!0,onclick:()=>{s.clear(),n=null,l(),E()}},k("TRACE_UNFOLD")),o)}}function Vr(e,t){const n=S=>e.threads.find(M=>M.id===S)?.name??"?",s=S=>e.objects.find(M=>M.id===S),i=S=>s(S)?.name??"?",a=S=>{if(S.p===void 0)return"";const M=s(S.obj)?.type;return k(M==="Queue"?"TH_SIZE":M==="Pool"?"TH_QUEUED":"TH_FREE",{p:S.p})},o=S=>{const M=e.events[S],E={thread:n(M.th),obj:i(M.obj),free:a(M),n:M.n??0,other:M.text??""},x=s(M.obj)?.type;switch(M.ev){case"start":return k("TH_EV_START",{by:n(M.by),thread:n(M.th)});case"end":return k("TH_EV_END",E);case"acq":return x==="Pool"?k(M.n!==void 0&&M.n>=0?"TH_EV_WAIT_TASK":"TH_EV_WAIT_POOL",E):k(x==="Queue"?"TH_EV_WAIT_QUEUE":"TH_EV_ACQ",E);case"got":return x==="Pool"?k(M.n!==void 0&&M.n>=0?"TH_EV_GOT_TASK":"TH_EV_GOT_POOL",E):k("TH_EV_GOT",E);case"fail":return k(x==="Queue"?"TH_EV_FAIL_QUEUE":"TH_EV_FAIL",E);case"rel":return k("TH_EV_REL",E);case"put":return k("TH_EV_PUT",E);case"take":return k("TH_EV_TAKE",E);case"submit":return k("TH_EV_SUBMIT",E);case"run":return k("TH_EV_RUN",E);case"done":return k("TH_EV_DONE",E);case"join":return k("TH_EV_JOIN",E);case"joined":return k("TH_EV_JOINED",E);default:return k("TH_EV_MARK",{thread:n(M.th),text:M.text??""})}},l=S=>S.thread!==void 0?k("TH_STATE_JOIN",{thread:S.thread}):S.task!==void 0?k("TH_STATE_TASK",{n:S.task,obj:i(S.obj)}):k("TH_STATE_WAITING",{obj:i(S.obj)}),r=da(e,e.events.length-1).threads,c=e.threads.filter(S=>r.get(S.id)?.state==="waiting"),u=c.length?_("p",{class:"text-sm font-medium cr-text-error","data-threads-stuck":String(c.length)},k(t&&t.status!=="ok"?"TH_STUCK_STOPPED":"TH_STUCK",{threads:c.map(S=>`${S.name} (${l(r.get(S.id))})`).join(", ")})):null,d=S=>{const M=da(e,S),E=(v,T={})=>_("tr",{class:"border-t border-border",...T},v.map(I=>_("td",{class:"px-2 py-1"},I))),x=v=>{const T=M.threads.get(v);return T.state==="waiting"?l(T):k(`TH_STATE_${T.state.toUpperCase()}`)},g=v=>v.type==="Lock"?M.holder.has(v.id)?k("TH_HELD_BY",{thread:n(M.holder.get(v.id))}):k("TH_LOCK_FREE"):k(v.type==="Queue"?"TH_VALUE_QUEUE":v.type==="Pool"?"TH_VALUE_POOL":"TH_VALUE_FREE",{p:M.permits.get(v.id)??v.permits});return _("div",{class:"flex flex-wrap gap-3 text-xs","data-threads-state":""},_("table",{class:"rounded-md border border-border"},_("thead",{class:"bg-muted"},_("tr",null,_("th",{class:"px-2 py-1 text-left font-medium"},k("TH_COL_THREAD")),_("th",{class:"px-2 py-1 text-left font-medium"},k("TH_COL_STATE")))),_("tbody",null,e.threads.map(v=>E([v.name,x(v.id)],{"data-thread-state":M.threads.get(v.id).state})))),e.objects.length?_("table",{class:"rounded-md border border-border"},_("thead",{class:"bg-muted"},_("tr",null,_("th",{class:"px-2 py-1 text-left font-medium"},k("TH_COL_OBJECT")),_("th",{class:"px-2 py-1 text-left font-medium"},k("TH_COL_FREE")),_("th",{class:"px-2 py-1 text-left font-medium"},k("TH_COL_WAITING")))),_("tbody",null,e.objects.map(v=>E([_("span",{class:"font-mono"},v.name),g(v),e.threads.filter(T=>M.threads.get(T.id)?.state==="waiting"&&M.threads.get(T.id)?.obj===v.id).map(T=>T.name).join(", ")],{"data-object":v.name})))):null)};let m=!1;const b=S=>{const M=_("button",{type:"button",class:`${Te.small} viz-toggle`,"data-action":"threads-real-time","aria-pressed":"false",title:k("TH_REAL_TIME_HINT"),onclick:()=>{m=!m,M.setAttribute("aria-pressed",String(m)),M.classList.toggle("viz-toggle-on",m),S()}},k("TH_REAL_TIME"));return M};return{kind:"threads",length:e.events.length,counter:S=>k("TRACE_COUNTER",{n:S+1,total:e.events.length}),caption:o,line:()=>-1,out:S=>e.events[S].out,scene:(S,M)=>nr(e,S,M,m),notes:S=>[d(S),S===e.events.length-1&&e.cut?_("p",{class:"text-xs text-muted-foreground"},k("TH_CUT")):null],keys:k("TH_KEYS"),outputLabel:k("VIZ_STEPS_OUTPUT"),sliderLabel:k("TRACE_EVENT"),summary:u,controls:b,...c.length?{start:e.events.length-1}:{}}}function Hr(e,t,n){const s=[];for(const b of e.pipelines){const S=s.find(M=>M.line===b.line&&M.source===b.source);S?S.runs.push(b):s.push({line:b.line,source:b.source,runs:[b]})}s.sort((b,S)=>Number(b.runs.every(M=>M.parent))-Number(S.runs.every(M=>M.parent)));const i=new Map,a=_("div",{class:"space-y-3"}),o=_("div",{class:"flex flex-wrap items-center gap-1.5","data-stream-runs":""}),l=_("p",{class:"text-xs text-muted-foreground","data-stream-parent":""}),r=`${Te.badge} border-border text-foreground hover:bg-muted cursor-pointer aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:border-primary`,c=(b,S)=>{const M=b.runs[S];let E=i.get(M.id);E||(E=u(M),i.set(M.id,E)),a.replaceChildren(E),o.querySelectorAll("button").forEach((g,v)=>g.setAttribute("aria-pressed",String(v===S)));const x=M.parent?e.pipelines.find(g=>g.id===M.parent.id):void 0;l.textContent=x?k("ST_RAN_FOR",{value:ns(M.parent.value)||"…",line:x.line,source:x.source}):"",l.hidden=!x},u=b=>yn(Fr(b,e.events.filter(S=>S.p===b.id),e),t,n),d=b=>{const S=s[b];m?.querySelectorAll("button").forEach((M,E)=>M.setAttribute("aria-pressed",String(E===b))),o.replaceChildren(...S.runs.length>1?[_("span",{class:"text-xs text-muted-foreground"},k("ST_RUNS",{n:S.runs.length})),...S.runs.map((M,E)=>_("button",{type:"button",class:r,"data-stream-run":String(E+1),onclick:()=>c(S,E)},String(E+1)))]:[]),o.hidden=S.runs.length<2,c(S,0)},m=s.length>1?_("div",{class:"flex flex-wrap gap-1.5","data-stream-chips":""},s.map((b,S)=>_("button",{type:"button",class:r,"data-stream":String(b.line),onclick:()=>d(S)},`${k("VIZ_LINE",{line:b.line})}: ${b.source.length>40?`${b.source.slice(0,39)}…`:b.source}${b.runs.length>1?` · ${b.runs.length}×`:""}`))):null;return d(0),_("div",{class:"space-y-3","data-viz-pane":"streams"},m,o,l,a)}function wa(e,t,n){const s=new Map,i=_("div",{class:"space-y-3"}),a=`${Te.badge} border-border text-foreground hover:bg-muted cursor-pointer aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:border-primary`,o=c=>{let u=s.get(c);u||(u=Ur(e[c],t,n),s.set(c,u)),i.replaceChildren(u),r?.querySelectorAll("button").forEach((d,m)=>d.setAttribute("aria-pressed",String(m===c)))},l=c=>`${c.name??"?"} · ${c.algo}${c.args.length?` (${c.args.map(u=>dt(u)).join(", ")})`:""}`,r=e.length>1?_("div",{class:"flex flex-wrap gap-1.5","data-sim-chips":""},e.map((c,u)=>_("button",{type:"button",class:a,"data-sim":String(u+1),title:k("VIZ_LINE",{line:c.line}),onclick:()=>o(u)},l(c)))):null;return o(0),_("div",{class:"space-y-3","data-viz-pane":"sims"},r,i)}function Ur(e,t,n){let s;try{s=qo(e,(c,u)=>k(c,u))}catch(c){s={algo:e.algo,shape:null,frames:[],code:[],error:k("SIM_FAILED",{error:String(c)})}}const i=s.error?_("p",{class:"text-sm font-medium text-destructive","data-sim-error":""},s.error):null;if(!s.frames.length)return _("div",{class:"space-y-2","data-sim-pane":s.algo},i);const a=s.frames,o=Qs(a,"snapshots",{full:!1}),l=c=>{if(!s.code.length)return null;const u=a[c].line,d=_("pre",{class:"sim-code","data-sim-code":""},s.code.map((m,b)=>_("div",{class:b+1===u?"sim-line sim-line-now":"sim-line","data-sim-line":String(b+1)},_("span",{class:"sim-line-no"},String(b+1)),m||" ")));return requestAnimationFrame(()=>{const m=d.querySelector(".sim-line-now");m&&d.isConnected&&(d.scrollTop=Math.max(0,m.offsetTop-d.clientHeight/2))}),_("div",null,_("p",{class:Te.hint},k("SIM_CODE")),d)},r={...o,kind:"sim",foreignLines:!0,counter:c=>k("SIM_COUNTER",{n:c+1,total:a.length}),caption:c=>a[c].caption??"",line:()=>e.line,below:c=>_("div",{class:"space-y-2"},o.below?.(c)??null,l(c)),notes:c=>[c===a.length-1?i:null],keys:k("SIM_KEYS")};return _("div",{"data-sim-pane":s.algo},yn(r,t,n))}const ns=e=>{const[t,...n]=e.split(`
`);return n.length?`${t} …`:t};function Fr(e,t,n){const s=a=>{const o=t[a];return o?o.end?e.none?k("ST_EV_DONE",{op:e.terminal??o.op}):k("ST_EV_RESULT",{op:e.terminal??o.op,value:ns(o.v)}):o.s===0?k("ST_EV_SOURCE",{value:ns(o.v)}):k("ST_EV_STAGE",{value:ns(o.v),op:Ws(e,o.s,o.op)}):""},i=Math.max(1,t.length);return{kind:"stream",length:i,counter:a=>k("TRACE_COUNTER",{n:a+1,total:i}),caption:s,line:()=>e.line,out:a=>t[a]?.out??0,scene:(a,o)=>er(e,t,t.length?a:-1,o),notes:a=>[t.length?null:_("p",{class:"text-xs text-muted-foreground"},k("ST_NONE")),a===i-1&&e.result===void 0&&!e.none?_("p",{class:"text-xs text-muted-foreground","data-stream-unfinished":""},k("ST_NO_RESULT")):null,a===i-1&&n.cut?_("p",{class:"text-xs text-muted-foreground"},k("ST_CUT")):null],keys:k("ST_KEYS"),outputLabel:k("VIZ_STEPS_OUTPUT"),sliderLabel:k("TRACE_EVENT")}}function yn(e,t,n){const s=Ba(),i=`viz-arrow-${++zr}`,a=new TextEncoder().encode(t?.stdout??""),o=new TextDecoder,l=e.length;let r=0,c=1,u={w:0,h:0};const d=_("span",{class:"text-sm font-semibold text-foreground tabular-nums","data-viz-counter":""}),m=_("span",{class:"text-sm text-foreground","data-viz-caption":""}),b=_("button",{type:"button",class:Te.link,"data-action":"viz-line"}),S=_("input",{type:"range",min:0,max:Math.max(0,l-1),step:1,value:0,class:"w-full accent-[var(--primary)]","aria-label":e.sliderLabel,"data-viz-slider":""}),M=_("div",{class:"viz-scrub","data-viz-scrub":"",hidden:!0}),E=_("div",{class:"relative flex flex-1 min-w-[8rem] items-center"},S,M),x=_("div",{class:"overflow-auto rounded-md border border-border bg-background p-3 max-h-[36rem] min-h-[6rem]","data-viz-canvas":"",tabindex:"0","aria-label":k("VIZ_DRAWING")}),g=_("div",{class:"space-y-1"}),v=_("div",{class:"viz-inspect-box","data-viz-inspect":"",hidden:!0}),T=_("div",{"data-viz-above":""}),I=_("div",{"data-viz-below":""}),$=_("span",{class:"viz-out-done"}),D=_("span",{class:"viz-out-later"}),q=_("pre",{class:"rounded-md bg-muted border border-border p-2 text-xs leading-relaxed font-mono whitespace-pre-wrap break-words overflow-auto max-h-48","data-viz-output":""},$,D),ce=_("span",{class:"text-xs text-muted-foreground tabular-nums w-10 text-center","data-viz-zoom":""}),ue=Y=>{r=Math.max(0,Math.min(l-1,Y)),S.value=String(r);const ee=e.scene(r,s);u={w:Math.max(ee.w,40),h:ee.h+Yt},d.textContent=e.counter(r),m.textContent=e.caption(r);const xe=e.line(r);b.textContent=k("VIZ_LINE",{line:xe}),b.hidden=xe<1;const de=ka(ee,i),ye=ee.sticky?ka(ee,`${i}-pin`):null;ye&&(ye.setAttribute("viewBox",`0 ${-Yt} ${ee.sticky} ${ee.h+Yt}`),ye.setAttribute("aria-hidden","true"),ye.removeAttribute("data-viz-svg"),ye.classList.add("viz-pinned"));const Mt=()=>{if(de.setAttribute("width",String(Math.round(Math.max(ee.w,40)*c))),de.setAttribute("height",String(Math.round((ee.h+Yt)*c))),ye&&(ye.setAttribute("width",String(Math.round(ee.sticky*c))),ye.setAttribute("height",String(Math.round((ee.h+Yt)*c)))),ce.textContent=`${Math.round(c*100)}%`,ee.focus){const Jt=ee.focus.x*c,Ot=(ee.focus.y+Yt)*c;(Jt<x.scrollLeft+40||Jt>x.scrollLeft+x.clientWidth-40)&&(x.scrollLeft=Jt-x.clientWidth/2),(Ot<x.scrollTop+20||Ot>x.scrollTop+x.clientHeight-60)&&(x.scrollTop=Ot-x.clientHeight/2)}};x.replaceChildren(ye?_("div",{class:"viz-pin-grid"},de,ye):de),Mt(),x.refit=Mt,g.replaceChildren(...e.notes(r).filter(Jt=>Jt!==null));const gt=e.above?.(r)??null,bt=e.below?.(r)??null;T.replaceChildren(...gt?[gt]:[]),I.replaceChildren(...bt?[bt]:[]),T.hidden=!gt,I.hidden=!bt;const Vt=e.inspector?.(r)??null;v.replaceChildren(...Vt?[Vt]:[]),v.hidden=!Vt,St();const jn=o.decode(a.slice(0,Math.min(e.out(r),a.length)));$.textContent=jn,D.textContent=(t?.stdout??"").slice(jn.length)},ke=Y=>{c=Math.max(.25,Math.min(2.5,Y)),x.refit?.()};S.addEventListener("input",()=>ue(Number(S.value))),S.addEventListener("pointermove",Y=>{if(l<2)return;const ee=S.getBoundingClientRect(),xe=Math.max(0,Math.min(1,(Y.clientX-ee.left)/ee.width)),de=Math.round(xe*(l-1)),ye=e.caption(de);M.textContent=ye?`${e.counter(de)} · ${ye}`:e.counter(de),M.dataset.vizScrub=String(de),M.hidden=!1,M.style.left=`${Math.max(0,Math.min(ee.width,Y.clientX-ee.left))}px`}),S.addEventListener("pointerleave",()=>M.hidden=!0);const me=(Y,ee)=>{for(let xe=Y+ee;xe>=0&&xe<l;xe+=ee)if(!e.changed||e.changed(xe))return xe;return Y},Se=!e.foreignLines&&n.code?n.code.replace(/\s+$/,""):"",Ae=Se?Se.split(`
`):[];let be=Ae.length>0&&(()=>{try{return localStorage.getItem("seishub-viz-code")!=="0"}catch{return!0}})();const _e=_("pre",{class:"viz-code","data-viz-code":""}),tt=_("div",{class:"viz-code-wrap","data-viz-code-wrap":""},_("p",{class:Te.hint},k("VIZ_CODE_HINT")),_e);let ft=!1;const At=()=>{const Y=new Map;for(let ee=0;ee<l;ee++)Y.set(e.line(ee),(Y.get(e.line(ee))??0)+1);_e.replaceChildren(...Ae.map((ee,xe)=>{const de=Y.get(xe+1)??0;return _("div",{class:`viz-code-line${de?" viz-code-has":""}`,"data-code-line":String(xe+1),title:de?k("VIZ_CODE_LINE_HINT",{n:de}):""},_("span",{class:"viz-code-no"},String(xe+1)),_("span",{class:"viz-code-count"},de?`×${de}`:""),ee||" ")})),ft=!0},St=()=>{if(!be||!Ae.length)return;ft||At();const Y=e.line(r);_e.querySelectorAll(".viz-code-now").forEach(xe=>xe.classList.remove("viz-code-now"));const ee=_e.querySelector(`[data-code-line="${Y}"]`);ee&&(ee.classList.add("viz-code-now"),requestAnimationFrame(()=>{if(!_e.isConnected)return;const xe=ee.offsetTop,de=xe+ee.offsetHeight;(xe<_e.scrollTop||de>_e.scrollTop+_e.clientHeight)&&(_e.scrollTop=Math.max(0,xe-_e.clientHeight/2))}))};_e.addEventListener("click",Y=>{const ee=Y.target.closest("[data-code-line]");if(!ee)return;const xe=Number(ee.dataset.codeLine);let de=-1;for(let ye=r+1;ye<l&&de<0;ye++)e.line(ye)===xe&&(de=ye);for(let ye=0;ye<=r&&de<0;ye++)e.line(ye)===xe&&(de=ye);if(de<0){ee.classList.add("viz-code-none"),window.setTimeout(()=>ee.classList.remove("viz-code-none"),600);return}ue(de)});const jt=Ae.length?_("button",{type:"button",class:`${Te.small} viz-toggle${be?" viz-toggle-on":""}`,"data-action":"viz-code","aria-pressed":String(be),title:k("VIZ_CODE_TOGGLE_HINT"),onclick:()=>{be=!be;try{localStorage.setItem("seishub-viz-code",be?"1":"0")}catch{}jt.setAttribute("aria-pressed",String(be)),jt.classList.toggle("viz-toggle-on",be),tt.hidden=!be,cn.classList.toggle("viz-with-code",be),St()}},k("VIZ_CODE_TOGGLE")):null;tt.hidden=!be;const zt=Y=>`seishub-${e.kind}-${r+1}.${Y}`,pt=(Y,ee)=>{const xe=URL.createObjectURL(Y),de=_("a",{href:xe,download:ee});document.body.append(de),de.click(),de.remove(),window.setTimeout(()=>URL.revokeObjectURL(xe),2e3)},lt=()=>{const Y=x.querySelector("svg[data-viz-svg]");return Y?Cr(Y,getComputedStyle(x).backgroundColor):null},ct=()=>{const Y=lt();Y&&pt(new Blob([Y.text],{type:"image/svg+xml"}),zt("svg"))},Me=()=>{const Y=lt();if(!Y)return;const ee=new Image;ee.onload=()=>{const de=_("canvas",{width:Math.ceil(Y.w*2),height:Math.ceil(Y.h*2)}),ye=de.getContext("2d");ye&&(ye.scale(2,2),ye.drawImage(ee,0,0,Y.w,Y.h),de.toBlob(Mt=>Mt&&pt(Mt,zt("png")),"image/png"))},ee.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(Y.text)}`};let mt="";const Rt=Y=>{Y!==mt&&(mt=Y,x.querySelectorAll(".viz-linked").forEach(ee=>ee.classList.remove("viz-linked")),Y&&x.querySelectorAll(`[data-link="${CSS.escape(Y)}"]`).forEach(ee=>ee.classList.add("viz-linked")))};x.addEventListener("pointermove",Y=>{const ee=x.querySelector("svg[data-viz-svg]"),xe=ee?.querySelectorAll("rect[data-link]");if(!ee||!xe?.length)return;const de=ee.getScreenCTM();if(!de)return;const ye=new DOMPoint(Y.clientX,Y.clientY).matrixTransform(de.inverse());let Mt="";for(const gt of xe){const bt=Number(gt.getAttribute("x")),Vt=Number(gt.getAttribute("y"));if(ye.x>=bt&&ye.x<=bt+Number(gt.getAttribute("width"))&&ye.y>=Vt&&ye.y<=Vt+Number(gt.getAttribute("height"))&&(Mt=gt.dataset.link??"",gt.classList.contains("viz-link-cell")))break}Rt(Mt)}),x.addEventListener("pointerleave",()=>Rt("")),x.addEventListener("click",Y=>{const xe=x.querySelector("svg[data-viz-svg]")?.getScreenCTM(),de=xe?new DOMPoint(Y.clientX,Y.clientY).matrixTransform(xe.inverse()):null;e.click?.(Y.target,de?{x:de.x,y:de.y}:null)&&ue(r)}),e.bind?.(()=>{ue(r),x.focus({preventScroll:!0})});let Ye=0,Be=1;const Xe=_("button",{type:"button",class:Te.small,"data-action":"viz-play",title:k("VIZ_PLAY"),"aria-label":k("VIZ_PLAY"),onclick:()=>Ye?Ke():nt()},"⏵"),Ke=()=>{window.clearInterval(Ye),Ye=0,Xe.textContent="⏵",Xe.title=k("VIZ_PLAY"),Xe.setAttribute("aria-label",k("VIZ_PLAY"))},nt=()=>{if(l<2)return;r>=l-1&&ue(0),Xe.textContent="⏸",Xe.title=k("VIZ_PAUSE"),Xe.setAttribute("aria-label",k("VIZ_PAUSE"));const Y=()=>{if(!qt.isConnected||qt.hidden||r>=l-1)return Ke();ue(r+1)};window.clearInterval(Ye),Ye=window.setInterval(Y,800/Be)},st=_("select",{class:"h-8 rounded-md border border-border bg-background px-1 text-xs text-foreground","aria-label":k("VIZ_SPEED"),title:k("VIZ_SPEED"),"data-viz-speed":""},[.5,1,2,4].map(Y=>_("option",{value:String(Y),selected:Y===1},`${Y}×`)));st.addEventListener("change",()=>{Be=Number(st.value),Ye&&nt()}),b.addEventListener("click",()=>n.showLine(e.line(r)));const Qe=(Y,ee,xe,de)=>_("button",{type:"button",class:Te.small,title:ee,"aria-label":ee,"data-action":xe,onclick:de},Y);x.addEventListener("keydown",Y=>{if(Y.key===" ")Ye?Ke():nt();else if(Y.key==="ArrowLeft"&&Y.shiftKey)ue(me(r,-1));else if(Y.key==="ArrowRight"&&Y.shiftKey)ue(me(r,1));else if(Y.key==="ArrowLeft")ue(r-1);else if(Y.key==="ArrowRight")ue(r+1);else if(Y.key==="Home")ue(0);else if(Y.key==="End")ue(l-1);else return;Y.preventDefault()});const ln=_("div",{class:"relative min-w-0"},x,v);ln.addEventListener("keydown",Y=>{Y.key!=="Escape"||!e.escape?.()||(Y.preventDefault(),Y.stopPropagation(),ue(r),x.focus())});const cn=_("div",{class:`viz-drawing-row${be?" viz-with-code":""}`},ln,Ae.length?tt:null),qt=_("div",{class:"space-y-3","data-viz-pane":e.kind},_("div",{class:"flex flex-wrap items-center gap-x-3 gap-y-1"},d,b,m),_("div",{class:"flex flex-wrap items-center gap-2"},Qe("⇤",k("VIZ_FIRST"),"viz-first",()=>ue(0)),Qe("«",k("VIZ_PREV_CHANGE"),"viz-prev-change",()=>ue(me(r,-1))),Qe("◀",k("VIZ_PREVIOUS"),"viz-prev",()=>ue(r-1)),E,Qe("▶",k("VIZ_NEXT"),"viz-next",()=>ue(r+1)),Qe("»",k("VIZ_NEXT_CHANGE"),"viz-next-change",()=>ue(me(r,1))),Qe("⇥",k("VIZ_LAST"),"viz-last",()=>ue(l-1)),Xe,st,_("span",{class:"mx-1 h-5 w-px bg-border"}),e.controls?.(()=>ue(r))??null,Qe("−",k("VIZ_ZOOM_OUT"),"viz-zoom-out",()=>ke(c/1.25)),ce,Qe("+",k("VIZ_ZOOM_IN"),"viz-zoom-in",()=>ke(c*1.25)),Qe("⤢",k("VIZ_ZOOM_FIT"),"viz-zoom-fit",()=>{const Y=x.querySelector("svg"),ee=Number(Y?.getAttribute("viewBox")?.split(" ")[2]??0);ee&&ke(Math.min(1,(x.clientWidth-24)/ee))}),_("span",{class:"mx-1 h-5 w-px bg-border"}),Qe("SVG",k("VIZ_EXPORT_SVG"),"viz-export-svg",ct),Qe("PNG",k("VIZ_EXPORT_PNG"),"viz-export-png",Me),jt),T,cn,I,e.summary??null,g,_("p",{class:"text-xs text-muted-foreground"},`${e.keys} ${k("VIZ_KEYS_MORE")}${e.inspector&&e.kind!=="calls"?` ${k("VIZ_KEYS_INSPECT")}`:""}`),_("div",null,_("p",{class:Te.hint},e.outputLabel),q));return qt.addEventListener("viz-present",Y=>{if(!Y.detail)return ke(1);qt.hidden||requestAnimationFrame(()=>ke(Math.min((x.clientWidth-24)/u.w,(x.clientHeight-24)/u.h)))}),ue(e.start??0),qt}const Br={bst:"BST",avl:"AVL",heap:"max-heap",minheap:"min-heap",list:"list"};function Kr(e){return _("div",{class:"space-y-1","data-viz-checks":""},e.map(t=>{const n=Br[t.kind]+(t.what?` ${t.what}`:""),s=t.missing?"missing":t.problems.length?"bad":"ok",i=s==="ok"?k("CHECK_OK",{check:n}):s==="missing"?k("CHECK_MISSING",{check:n}):k("CHECK_BAD",{check:n,n:t.problems.length});return _("div",{class:`viz-check viz-check-${s}`,"data-viz-check":t.kind,"data-state":s},_("span",{class:"font-semibold"},i),t.problems.length?_("ul",{class:"list-disc pl-5"},t.problems.slice(0,6).map(a=>_("li",null,k(a.key,a.params)))):null,t.problems.length>6?_("p",null,k("CHECK_MORE",{n:t.problems.length-6})):null)}))}function Ma(e,t){if(t&&typeof t=="object"&&"r"in t){const n=e.objs[String(t.r)];return n?.s??n?.c??"object"}return dt(t)}function Gr(e){const t=e.ret??null;return t&&typeof t=="object"&&"r"in t?e.objs[String(t.r)]?.c??"object":dt(t)}const Wr=/[A-Za-z_$À-￿]/,Zr=/[A-Za-z0-9_$À-￿]/,Yr=[">>>=","<<=",">>=",">>>","...","->","::","++","--","&&","||","==","!=","<=",">=","+=","-=","*=","/=","%=","&=","|=","^=","<<",">>"];function Ka(e){const t=[];let n=0,s=1;const i=e.length,a=(o,l)=>{for(let r=o;r<l;r++)e[r]===`
`&&s++};for(;n<i;){const o=e[n];if(o===`
`){s++,n++;continue}if(o===" "||o==="	"||o==="\r"||o==="\f"){n++;continue}if(o==="/"&&e[n+1]==="/"){for(;n<i&&e[n]!==`
`;)n++;continue}if(o==="/"&&e[n+1]==="*"){const u=e.indexOf("*/",n+2),d=u<0?i:u+2;a(n,d),n=d;continue}const l=n,r=s;if(o==='"'&&e.startsWith('"""',n)){const u=e.indexOf('"""',n+3);let d=u<0?i:u+3;for(;u>=0&&d<i&&e[d-4]==="\\";){const m=e.indexOf('"""',d-2);if(m<0){d=i;break}d=m+3}a(n,d),n=d,t.push({kind:"str",text:e.slice(l,n),start:l,end:n,line:r});continue}if(o==='"'||o==="'"){for(n++;n<i&&e[n]!==o&&e[n]!==`
`;)n+=e[n]==="\\"?2:1;e[n]===o&&n++,t.push({kind:o==='"'?"str":"chr",text:e.slice(l,n),start:l,end:n,line:r});continue}if(Wr.test(o)){for(;n<i&&Zr.test(e[n]);)n++;t.push({kind:"id",text:e.slice(l,n),start:l,end:n,line:r});continue}if(/[0-9]/.test(o)||o==="."&&/[0-9]/.test(e[n+1]??"")){for(;n<i&&/[0-9A-Za-z_.]/.test(e[n]);)(e[n]==="e"||e[n]==="E"||e[n]==="p"||e[n]==="P")&&(e[n+1]==="+"||e[n+1]==="-")&&n++,n++;t.push({kind:"num",text:e.slice(l,n),start:l,end:n,line:r});continue}const c=Yr.find(u=>e.startsWith(u,n))??o;n+=c.length,t.push({kind:"op",text:c,start:l,end:n,line:r})}return t}function os(e,t,n,s){let i=0;for(let a=t;a<e.length;a++)if(e[a].kind==="op"){if(e[a].text===n)i++;else if(e[a].text===s&&--i===0)return a}return e.length-1}function Xr(e){const t=Ka(e),n=[],s=[];for(const r of Ia(t,"SeisTime")){const c=Qr(t,r);c?s.push(c):n.push([t[r].start,t[r+1].end])}const i=r=>s.some(([c,u])=>t[r].start>=c&&t[r].start<u);n.push(...s);const a=[];for(let r=0;r+3<t.length;r++){if(t[r].text!=="SeisViz"&&t[r].text!=="SeisTime"&&t[r].text!=="SeisThreads"||t[r+1].text!=="."||t[r+3].text!=="("||i(r))continue;const c=t[r-1]?.text,u=os(t,r+3,"(",")");t[u].text!==")"||t[u+1]?.text!==";"||(c===")"||c==="else"?a.push([t[r].start,t[u].end]):(r===0||c===";"||c==="{"||c==="}")&&n.push([t[r].start,t[u+1].end]),r=u+1)}for(const r of Ia(t)){let c=t[r+1].end;for(;e[c]===" "||e[c]==="	";)c++;n.push([t[r].start,c])}let o=e;for(const[r,c]of[...a].sort((u,d)=>d[0]-u[0]))o=o.slice(0,r)+o.slice(c);const l=r=>a.filter(([,c])=>c<=r).reduce((c,[u,d])=>c+(d-u),0);return Ga(o,n.map(([r,c])=>[r-l(r),c-l(c)]))}function Ga(e,t){if(t.sort((i,a)=>i[0]-a[0]),!t.length)return e;let n="",s=0;for(const[i,a]of t){const o=e.lastIndexOf(`
`,i-1)+1;let l=e.indexOf(`
`,a);l<0&&(l=e.length),o>=s&&!e.slice(o,i).trim()&&!e.slice(a,l).trim()?(n+=e.slice(s,o),s=l<e.length?l+1:l):(n+=e.slice(s,i),s=a)}return n+e.slice(s)}function Ia(e,t="SeisTrace"){const n=[];for(let s=0;s+1<e.length;s++)e[s].text==="@"&&e[s+1].text===t&&e[s+2]?.text!=="("&&e[s+2]?.text!=="."&&e[s-1]?.text!=="."&&n.push(s);return n}function Qr(e,t){let n=0;for(let s=t+2;s<e.length;s++){const i=e[s].text;if(i==="(")n++;else if(i===")")n--;else{if(n===0&&(i===";"||i==="}"||i==="="))return null;if(n===0&&i==="{"){const a=os(e,s,"{","}");return e[a].text==="}"?[e[t].start,e[a].end]:null}}}return null}const qr=/^(\s*)(?:SeisViz\s*\.\s*(?:show|show_if|showIf|at|cell|node|range|watch|visit|emit|simulate)|SeisTime\s*\.\s*(?:tick|start)|SeisThreads\s*\.\s*mark)\s*\(/,Jr=/^\s*@\s*SeisTime\s*(#.*)?$/,el=/^\s*@\s*(SeisTrace|seis_trace)\s*(#.*)?$/,Rn=e=>/^\s*/.exec(e)[0].length;function Ta(e){let t=null;for(let n=0;n<e.length;n++){const s=e[n];if(t)s==="\\"?n++:s===t&&(t=null);else if(s==="'"||s==='"')t=s;else if(s==="#")return e.slice(0,n).trimEnd()}return e.trimEnd()}function tl(e,t,n){let s=0,i=null,a=!1;for(let o=t;o<e.length;o++){const l=e[o];for(let r=o===t?n:0;r<l.length;r++){const c=l[r];if(i){c==="\\"?r++:(a?l.startsWith(i.repeat(3),r):c===i)&&(a&&(r+=2),i=null);continue}if(c==="#")break;if(c==="'"||c==='"')a=l.startsWith(c.repeat(3),r),i=c,a&&(r+=2);else if(c==="("||c==="["||c==="{")s++;else if((c===")"||c==="]"||c==="}")&&(s--,s===0))return[o,r+1]}}return null}function nl(e){const t=e.split(`
`),n=[],s=new Set;for(let a=0;a<t.length;a++){if(el.test(t[a]))continue;if(Jr.test(t[a])){let r=a+1;for(;r<t.length&&/^\s*@/.test(t[r]);)r++;if(r<t.length&&/^\s*(async\s+)?def\b/.test(t[r])){const c=Rn(t[r]);let u=r;for(let d=r+1;d<t.length;d++)if(t[d].trim()){if(Rn(t[d])<=c)break;u=d}a=u;continue}continue}const o=qr.exec(t[a]),l=o?tl(t,a,o[1].length):null;if(!o||!l||Ta(t[l[0]].slice(l[1])).replace(/^\s*;?\s*$/,"")!==""){n.push(t[a]);continue}n.length&&s.add(n.length-1),a=l[0]}const i=[];return n.forEach((a,o)=>{if(i.push(a),!s.has(o)||!Ta(a).endsWith(":"))return;const l=n.slice(o+1).find(r=>r.trim()!==""&&!r.trim().startsWith("#"));if(l===void 0||Rn(l)<=Rn(a)){const r=/^\s+/.exec(t.find(c=>/^\s+\S/.test(c))??"    ")?.[0]??"    ";i.push(`${" ".repeat(Rn(a))}${r.includes("	")?"	":" ".repeat(Math.min(r.length,8))}pass`)}}),i.join(`
`)}function sl(e){const t=[];for(let n=0;n+3<e.length;n++){if(e[n].text!=="SeisViz"||e[n+1].text!=="::"||e[n+3]?.text!=="("||e[n-1]?.text==="::")continue;const s=e[n+2].text;if(!["show","at","cell","node","range","watch","visit","emit","showIf","simulate"].includes(s))continue;const i=os(e,n+3,"(",")");e[i]?.text===")"&&t.push({at:n,fn:s,open:n+3,close:i})}return t}function il(e){const t=Ka(e),n=[],s=[];for(const o of sl(t)){const l=t[o.at-1]?.text;t[o.close+1]?.text===";"&&(l===")"||l==="else"?s.push([t[o.at].start,t[o.close].end]):(o.at===0||l===";"||l==="{"||l==="}")&&n.push([t[o.at].start,t[o.close+1].end]))}for(let o=0;o+1<t.length;o++){if(t[o].text!=="SEIS_FIELDS"&&t[o].text!=="SEIS_TRACE"||t[o+1].text!=="(")continue;const l=os(t,o+1,"(",")");t[l]?.text===")"&&n.push([t[o].start,t[l+(t[l+1]?.text===";"?1:0)].end])}let i=e;for(const[o,l]of[...s].sort((r,c)=>c[0]-r[0]))i=i.slice(0,o)+i.slice(l);const a=o=>s.filter(([,l])=>l<=o).reduce((l,[r,c])=>l+(c-r),0);return Ga(i,n.map(([o,l])=>[o-a(o),l-a(l)]))}const Yn=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/\n/g,"&#10;"),Wa=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function Fs(e){let t=Wa(e.text);return e.italic&&(t=`<i>${t}</i>`),e.underline&&(t=`<u>${t}</u>`),t}const al="swimlane;fontStyle=1;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=0;marginBottom=0;whiteSpace=wrap;html=1;",ol="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;whiteSpace=wrap;html=1;fontFamily=Courier New;",rl="line;strokeWidth=1;fillColor=none;align=left;verticalAlign=middle;spacingTop=-1;spacingLeft=3;spacingRight=3;rotatable=0;labelPosition=right;points=[];portConstraint=eastwest;strokeColor=inherit;",ll={extends:"endArrow=block;endSize=14;endFill=0;html=1;edgeStyle=orthogonalEdgeStyle;rounded=0;",implements:"endArrow=block;endSize=14;endFill=0;dashed=1;html=1;edgeStyle=orthogonalEdgeStyle;rounded=0;",assoc:"endArrow=open;endSize=12;html=1;rounded=0;"};function cl(e,t){const n=['<mxCell id="0"/>','<mxCell id="1" parent="0"/>'],s=new Map;let i=2;for(const a of e.boxes){const o=`c${i++}`;s.set(a.cls.name,o);const l=a.parts[0],r=l.lines.map(d=>d.kind==="name"?Fs(d):`<span style="font-weight:normal;font-size:10px">${Fs(d)}</span>`).join("<br>"),c=a.cls.kind==="abstract"||a.cls.kind==="interface";n.push(`<mxCell id="${o}" value="${Yn(r)}" style="${al}startSize=${Math.round(l.h)};${c?"fontStyle=3;":""}" vertex="1" parent="1"><mxGeometry x="${Math.round(a.x)}" y="${Math.round(a.y)}" width="${Math.round(a.w)}" height="${Math.round(a.h)}" as="geometry"/></mxCell>`);let u=l.h;for(const d of a.parts.slice(1)){n.push(`<mxCell id="c${i++}" value="" style="${rl}" vertex="1" parent="${o}"><mxGeometry y="${Math.round(u)}" width="${Math.round(a.w)}" height="8" as="geometry"/></mxCell>`);const m=d.lines.map(Fs).join("<br>");n.push(`<mxCell id="c${i++}" value="${Yn(m)}" style="${ol}" vertex="1" parent="${o}"><mxGeometry y="${Math.round(u+2)}" width="${Math.round(a.w)}" height="${Math.max(8,Math.round(d.h-2))}" as="geometry"/></mxCell>`),u+=d.h}}for(const a of e.edges){const o=s.get(a.relation.from),l=s.get(a.relation.to);if(!o||!l)continue;const r=a.relation.kind==="assoc"?`${a.relation.label??""}  ${a.relation.many?"*":"0..1"}`:"",c=o===l?"edgeStyle=orthogonalEdgeStyle;exitX=1;exitY=0.25;entryX=1;entryY=0.5;":"";n.push(`<mxCell id="e${i++}" value="${Yn(Wa(r))}" style="${ll[a.relation.kind]}${c}" edge="1" parent="1" source="${o}" target="${l}"><mxGeometry relative="1" as="geometry"/></mxCell>`)}return`<mxfile host="SeisHub" type="device"><diagram name="${Yn(t)}" id="seishub-classes"><mxGraphModel dx="${Math.round(e.w)}" dy="${Math.round(e.h)}" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="${Math.max(850,Math.round(e.w+40))}" pageHeight="${Math.max(1100,Math.round(e.h+40))}" math="0" shadow="0"><root>${n.join("")}</root></mxGraphModel></diagram></mxfile>
`}const La=17,ul=10,Xn=6,hl=56,Na=84,dl=1150,fl={interface:"«interface»",enum:"«enumeration»",record:"«record»",abstract:"«abstract»"},pl=e=>`${e.vis} ${e.name}${e.type?`: ${e.type}`:""}`,ml=e=>`${e.vis} ${e.name}(${e.params.map(([t,n])=>n?`${t}: ${n}`:t).join(", ")})${e.ctor||!e.ret?"":`: ${e.ret}`}`;function gl(e,t,n){const s=[];let i=Xn;const a=[],o=(m,b)=>{m.push({...b,y:i+La/2}),i+=La},l=e.stereotype?`«${e.stereotype}»`:fl[e.kind];l&&o(a,{text:l,kind:"stereo"}),o(a,{text:`${e.name}${e.generics??""}`,kind:"name",italic:e.kind==="abstract"||e.kind==="interface"}),e.external.length&&o(a,{text:`↑ ${e.external.join(", ")}`,kind:"external"}),i+=Xn,s.push({kind:"header",h:i,lines:a});const r=[],c=(m,b)=>{r.push(i);const S=i;i+=b.length?Xn/2:0;const M=[];for(const E of b)o(M,E);i+=b.length?Xn/2:8,s.push({kind:m,h:i-S,lines:M})};e.literals?.length&&c("literals",e.literals.map(m=>({text:m,kind:"literal"}))),n.fields&&c("fields",e.fields.map(m=>({text:pl(m),kind:"field",underline:m.static}))),n.methods&&c("methods",e.methods.map(m=>({text:ml(m),kind:"method",italic:m.abstract,underline:m.static})));const u=s.flatMap(m=>m.lines),d=Math.ceil(Math.max(90,...u.map(m=>t(m.text,m.kind==="name"?"label":m.kind==="stereo"||m.kind==="external"?"small":"mono"))))+ul*2;return{cls:e,x:0,y:0,w:d,h:i,lines:u,separators:r,parts:s}}function Qn(e,t,n){const s=e.x+e.w/2,i=e.y+e.h/2,a=t-s,o=n-i;if(!a&&!o)return[s,i];const l=Math.min(a?e.w/2/Math.abs(a):1/0,o?e.h/2/Math.abs(o):1/0);return[s+a*l,i+o*l]}function $a(e,t,n){const s=e.classes.map(I=>gl(I,t,n)),i=new Map(s.map(I=>[I.cls.name,I])),a=new Map(s.map(I=>[I,[]]));for(const I of e.relations){if(I.kind==="assoc")continue;const $=i.get(I.from),D=i.get(I.to);$&&D&&$!==D&&a.get($).push(D)}const o=new Map,l=(I,$)=>{if(o.has(I))return o.get(I);if($.has(I))return 0;$.add(I);const D=Math.max(-1,...a.get(I).map(q=>l(q,$)))+1;return o.set(I,D),D};for(const I of s)l(I,new Set);const r=[];for(const I of s)(r[o.get(I)]??=[]).push(I);const c=new Map(s.map(I=>[I,[]])),u=new Set;for(const I of e.relations){if(I.kind!=="assoc")continue;const $=i.get(I.from),D=i.get(I.to);!$||!D||($===D?u.add($):(c.get($).push(D),c.get(D).push($)))}const d=I=>hl+(u.has(I)?70:0),m=I=>{const $=new Set(I),D=[];for(const q of I){if(!$.has(q))continue;const ce=[q];for($.delete(q);ce.length;){const ue=ce.shift();D.push(ue);for(const ke of c.get(ue))$.has(ke)&&($.delete(ke),ce.push(ke))}}return D},b=[];for(const I of r.filter(Boolean)){const $=me=>s.some(Se=>a.get(Se).includes(me)),q=[...m(I).filter(me=>!$(me)),...m(I).filter($)].map((me,Se)=>{const Ae=a.get(me).filter(be=>b.some(_e=>_e.includes(be)));return{box:me,i:Se,key:Ae.length?Ae.reduce((be,_e)=>be+_e.x+_e.w/2,0)/Ae.length:null}}).sort((me,Se)=>me.key!==null&&Se.key!==null?me.key-Se.key:me.i-Se.i).map(me=>me.box);let ce=[],ue=0;for(const me of q)ce.length&&ue+d(ce.at(-1))+me.w>dl&&(b.push(ce),ce=[],ue=0),ue+=(ce.length?d(ce.at(-1)):0)+me.w,ce.push(me);ce.length&&b.push(ce);let ke=0;for(const me of b.at(-1))me.x=ke,ke+=me.w+d(me)}const S=b.map(I=>I.reduce(($,D,q)=>$+D.w+(q<I.length-1?d(D):0),0)),M=Math.max(0,...S);let E=20;b.forEach((I,$)=>{let D=20+(M-S[$])/2;for(const q of I)q.x=D,q.y=E,D+=q.w+d(q);E+=Math.max(...I.map(q=>q.h))+Na});const x=[],g=new Map;for(const I of e.relations){const $=i.get(I.from),D=i.get(I.to);if(!$||!D)continue;if(I.kind!=="assoc"){const Xe=$.x+$.w/2,Ke=D.x+D.w/2,nt=D.y+D.h;if($.y>D.y+D.h){const st=$.y-Na/2;x.push({relation:I,d:`M${Xe},${$.y} V${st} H${Ke} V${nt}`,labels:[]})}else{const[st,Qe]=Qn($,Ke,D.y+D.h/2),[ln,cn]=Qn(D,Xe,$.y+$.h/2);x.push({relation:I,d:`M${st},${Qe} L${ln},${cn}`,labels:[]})}continue}const q=I.many?"*":"0..1";if($===D){const Xe=g.get($.cls.name)??0;g.set($.cls.name,Xe+1);const Ke=$.x+$.w,nt=$.y+14+Xe*26,st=nt+18;x.push({relation:I,d:`M${Ke},${nt} C${Ke+46},${nt-6} ${Ke+46},${st+6} ${Ke},${st}`,labels:[{x:Ke+40,y:(nt+st)/2,text:I.label??"",anchor:"start",kind:"role"},{x:Ke+6,y:st+9,text:q,anchor:"start",kind:"many"}]});continue}const ce=[$.cls.name,D.cls.name].sort().join("\0"),ue=g.get(ce)??0;g.set(ce,ue+1);const ke=$.x+$.w/2,me=$.y+$.h/2,Se=D.x+D.w/2,Ae=D.y+D.h/2,be=Math.hypot(Se-ke,Ae-me)||1,_e=(ue%2?1:-1)*Math.ceil(ue/2)*16,tt=-(Ae-me)/be*_e,ft=(Se-ke)/be*_e,[At,St]=Qn($,Se+tt,Ae+ft),[jt,zt]=Qn(D,ke+tt,me+ft),pt=At+tt,lt=St+ft,ct=jt+tt,Me=zt+ft,mt=(ct-pt)/(Math.hypot(ct-pt,Me-lt)||1),Rt=(Me-lt)/(Math.hypot(ct-pt,Me-lt)||1),Ye=Math.abs(mt)>Math.abs(Rt),Be=Me>D.y+1&&Me<D.y+D.h-1;x.push({relation:I,d:`M${pt},${lt} L${ct},${Me}`,labels:[Ye?{x:(pt+ct)/2,y:(lt+Me)/2-9,text:I.label??"",anchor:"middle",kind:"role"}:{x:(pt+ct)/2+7,y:(lt+Me)/2,text:I.label??"",anchor:"start",kind:"role"},Be?{x:ct-mt*14,y:Me+10,text:q,anchor:mt>0?"end":"start",kind:"many"}:{x:ct+(mt>=0?5:-5),y:Me-Rt*12,text:q,anchor:mt>=0?"start":"end",kind:"many"}]})}const v=Math.max(0,...s.map(I=>I.x+I.w))+(e.relations.some(I=>I.kind==="assoc"&&I.from===I.to)?110:20),T=Math.max(0,...s.map(I=>I.y+I.h))+24;return{w:v,h:T,boxes:s,edges:x}}const xl="http://www.w3.org/2000/svg";let vl=0;function et(e,t,n){const s=document.createElementNS(xl,e);for(const[i,a]of Object.entries(t))s.setAttribute(i,String(a));return n!==void 0&&(s.textContent=n),s}function yl(e,t){if(e.line)return e.line;const n=e.name.split(".").at(-1).replace(/[$]/g,"\\$"),s=new RegExp(`\\b(class|interface|enum|record)\\s+${n}\\b`).exec(t);return s?t.slice(0,s.index).split(`
`).length:-1}function El(e,t,n){const s=et("svg",{class:"uml-svg",viewBox:`0 0 ${Math.max(e.w,40)} ${Math.max(e.h,40)}`,role:"img","data-uml-svg":""}),i=et("defs",{}),a=et("marker",{id:`${t}-tri`,viewBox:"0 0 14 14",refX:13,refY:7,markerWidth:14,markerHeight:14,markerUnits:"userSpaceOnUse",orient:"auto"});a.append(et("path",{d:"M1,1 L13,7 L1,13 z",class:"uml-head-hollow"}));const o=et("marker",{id:`${t}-open`,viewBox:"0 0 12 12",refX:11,refY:6,markerWidth:12,markerHeight:12,markerUnits:"userSpaceOnUse",orient:"auto"});o.append(et("path",{d:"M1,1 L11,6 L1,11",class:"uml-head-open"})),i.append(a,o),s.append(i);for(const l of e.edges){const r=l.relation.kind;s.append(et("path",{d:l.d,class:`uml-edge uml-edge-${r}`,"marker-end":`url(#${t}-${r==="assoc"?"open":"tri"})`,"data-uml-edge":`${l.relation.from}>${l.relation.to}`}));for(const c of l.labels)c.text&&s.append(et("text",{x:c.x,y:c.y,"text-anchor":c.anchor,class:`uml-edge-label uml-edge-${c.kind}`},c.text))}for(const l of e.boxes){const r=et("g",{class:"uml-class",transform:`translate(${l.x},${l.y})`,"data-uml-class":l.cls.name,tabindex:0,role:"button"});r.append(et("title",{},k("UML_FIND_CLASS",{name:l.cls.name}))),r.append(et("rect",{width:l.w,height:l.h,rx:4,class:"uml-box"})),r.append(et("rect",{width:l.w,height:l.parts[0].h,rx:4,class:"uml-head"})),r.append(et("rect",{y:l.parts[0].h-4,width:l.w,height:4,class:"uml-head"}));for(const c of l.separators)r.append(et("line",{x1:0,x2:l.w,y1:c,y2:c,class:"uml-sep"}));for(const c of l.lines){const u=c.kind==="stereo"||c.kind==="name"||c.kind==="external",d=et("text",{x:u?l.w/2:10,y:c.y,"text-anchor":u?"middle":"start",class:`uml-${c.kind}${c.italic?" uml-italic":""}${c.underline?" uml-underline":""}`},c.text);r.append(d)}r.addEventListener("click",()=>n(l.cls)),r.addEventListener("keydown",c=>{c.key==="Enter"&&n(l.cls)}),s.append(r)}return s}function Sl(e,t){const n=_("p",{class:"text-sm font-semibold text-foreground"},k("UML_TITLE"));if(!e.classes.length)return _("section",{class:`${Te.card} p-4 space-y-2`,"data-uml":"empty"},n,_("p",{class:"text-sm text-muted-foreground","data-uml-empty":""},k("UML_NONE")));const s=`uml-${++vl}`,i=Ba(),a={fields:!0,methods:!0};let o=1,l=$a(e,i,a);const r=_("div",{class:"overflow-auto rounded-md border border-border bg-background p-3 max-h-[40rem]","data-uml-canvas":""}),c=_("span",{class:"text-xs text-muted-foreground tabular-nums w-10 text-center"}),u=v=>{const T=yl(v,t.code);T>0&&t.showLine(T)},d=()=>{l=$a(e,i,a);const v=El(l,s,u);v.setAttribute("width",String(Math.round(l.w*o))),v.setAttribute("height",String(Math.round(l.h*o))),c.textContent=`${Math.round(o*100)}%`,r.replaceChildren(v),b.forEach(T=>{const I=a[T.dataset.umlToggle];T.setAttribute("aria-pressed",String(I)),T.classList.toggle("viz-toggle-on",I)})},m=(v,T)=>_("button",{type:"button",class:`${Te.small} viz-toggle`,"data-uml-toggle":v,onclick:()=>{a[v]=!a[v],d()}},T),b=[m("fields",k("UML_FIELDS")),m("methods",k("UML_METHODS"))],S=(v,T,I,$)=>_("button",{type:"button",class:Te.small,title:T,"aria-label":T,"data-action":I,onclick:$},v),M=v=>{o=Math.max(.25,Math.min(2.5,v)),d()},E=_("button",{type:"button",class:Te.button,"data-action":"uml-drawio",title:k("UML_DRAWIO_HINT"),onclick:()=>{const v=new Blob([cl(l,t.fileName)],{type:"application/xml"}),T=URL.createObjectURL(v),I=_("a",{href:T,download:`${t.fileName}.drawio`});document.body.append(I),I.click(),I.remove(),setTimeout(()=>URL.revokeObjectURL(T),1e4)}},k("UML_DRAWIO")),x=e.classes.length,g=_("section",{class:`${Te.card} p-4 space-y-3`,"data-uml":String(x)},_("div",{class:"flex flex-wrap items-center justify-between gap-2"},n,E),_("div",{class:"flex flex-wrap items-center gap-2"},...b,_("span",{class:"mx-1 h-5 w-px bg-border"}),S("−",k("VIZ_ZOOM_OUT"),"uml-zoom-out",()=>M(o/1.25)),c,S("+",k("VIZ_ZOOM_IN"),"uml-zoom-in",()=>M(o*1.25)),S("⤢",k("VIZ_ZOOM_FIT"),"uml-zoom-fit",()=>M(Math.min(1,(r.clientWidth-24)/Math.max(l.w,1))))),r,_("p",{class:"text-xs text-muted-foreground"},k("UML_LEGEND")),_("p",{class:"text-xs text-muted-foreground"},k("UML_KEYS")));return d(),requestAnimationFrame(()=>{r.clientWidth>0&&l.w>r.clientWidth-24&&M(Math.max(.5,(r.clientWidth-24)/l.w))}),g}const Il=new Set(["java","python","cpp"]),Tl=new Set(["java","python"]),bl=(e,t)=>e==="python"?nl(t):e==="java"?Xr(t):e==="cpp"?il(t):t;function Ll(e,t){if(!t.length||t.length===1&&!t[0].input.trim())return null;const n=t.map((i,a)=>_("button",{type:"button",class:`${Te.badge} border-border text-foreground hover:bg-muted cursor-pointer aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:border-primary`,"data-example-chip":String(a),title:k("CODE_USE_EXAMPLE_HINT"),onclick:()=>{e.value=i.input,e.dispatchEvent(new Event("input"))}},k("CODE_USE_EXAMPLE",{n:a+1}))),s=()=>n.forEach((i,a)=>i.setAttribute("aria-pressed",String(e.value===t[a].input)));return e.addEventListener("input",s),s(),_("div",{class:"flex flex-wrap gap-1.5","data-example-chips":""},n)}function Nl(e){return t=>{const n=e.value.split(`
`);if(t<1||t>n.length)return;const s=n.slice(0,t-1).reduce((a,o)=>a+o.length+1,0);e.focus(),e.setSelectionRange(s,s+n[t-1].length);const i=parseFloat(getComputedStyle(e).lineHeight)||20;e.scrollTop=Math.max(0,(t-4)*i),e.scrollIntoView({behavior:"smooth",block:"nearest"})}}function $l(e,t=()=>"java"){return _("button",{type:"button",class:Te.button,"data-action":"copy-moodle",title:k("VIZ_COPY_HINT"),onclick:async()=>{try{await navigator.clipboard.writeText(bl(t(),e())),ki(k("VIZ_COPIED"))}catch{ki(k("CREATOR_ACTION_FAILED"),"error")}}},k("VIZ_COPY"))}async function Al(e,t){if(!t.code.trim())return Nt(e,_("p",{class:"text-sm font-medium text-destructive"},k("CODE_EMPTY_CODE")));Nt(e,_("p",{class:"text-sm text-muted-foreground","data-running":""},k("CODE_RUNNING")));try{const n=await Aa(`/code/problems/${encodeURIComponent(t.problemKey)}/visualize`,{method:"POST",body:{language:t.language,code:t.code,input:t.input},timeoutMs:12e4});if(n.compileError!==null||!n.viz)return Nt(e,Xs(n.notes),ss("error",k("CODE_COMPILE_ERROR"),Xt(n.compileError??""),{"data-compile-error":""}));Nt(e,Xs(n.notes),Pr(n.viz,n.run,{showLine:t.showLine,code:t.code})),e.scrollIntoView({behavior:"smooth",block:"nearest"})}catch(n){Nt(e,_("p",{class:"text-sm font-medium text-destructive","data-error":""},za(n)))}}async function zl(e,t){if(!t.code.trim())return Nt(e,_("p",{class:"text-sm font-medium text-destructive"},k("CODE_EMPTY_CODE")));Nt(e,_("p",{class:"text-sm text-muted-foreground","data-running":""},k("UML_READING")));try{const n=await Aa(`/code/problems/${encodeURIComponent(t.problemKey)}/uml`,{method:"POST",body:{language:t.language,code:t.code},timeoutMs:6e4});if(n.compileError!==null||!n.uml)return Nt(e,Xs(n.notes),ss("error",k("CODE_COMPILE_ERROR"),Xt(n.compileError??""),{"data-compile-error":""}));Nt(e,Sl(n.uml,{code:t.code,fileName:`${t.problemKey}-classes`,showLine:t.showLine})),e.scrollIntoView({behavior:"smooth",block:"nearest"})}catch(n){Nt(e,_("p",{class:"text-sm font-medium text-destructive","data-error":""},za(n)))}}export{Tl as U,Il as V,Pr as a,Al as b,$l as c,zl as d,Ll as e,Xs as j,Nl as l,Sl as u,Ml as v};
