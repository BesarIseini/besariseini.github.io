import{t as b,b as di,d as ya}from"./accountUi-QNm4TMPd.js";import{h as w,c as Te,m as zt}from"./Courses-DVL2N6DV.js";import{p as Gt,b as Zn,e as va}from"./rView-IfCKMsg7.js";const Ea=500,G=e=>typeof e=="object"&&e!==null&&typeof e.r=="number",ze=e=>typeof e=="object"&&e!==null&&typeof e.t=="string";class Sa extends Error{}class Re extends Error{constructor(t,n={}){super(t),this.key=t,this.params=n}key;params}class ns{objs;next;constructor(t){this.objs=JSON.parse(JSON.stringify(t)),this.next=Math.max(0,...Object.keys(this.objs).map(Number).filter(Number.isFinite))+1}get(t){const n=this.objs[String(t)];if(!n)throw new Re("SIM_BROKEN");return n}has(t){return this.objs[String(t)]!==void 0}cells(t){const n=this.get(t);return Array.isArray(n.e)||(n.e=[]),n.e}cell(t,n){return this.cells(t)[n]??null}setCell(t,n,s){this.cells(t)[n]=s}field(t,n){return this.get(t).f?.find(s=>s[0]===n)?.[1]??null}setField(t,n,s){const i=this.get(t),a=i.f?.find(o=>o[0]===n);a?a[1]=s:(i.f??=[]).push([n,s,""])}add(t){const n=this.next++;return this.objs[String(n)]=t,n}snapshot(){return JSON.parse(JSON.stringify(this.objs))}}function $n(e,t){if(t==null)return"null";if(ze(t))return t.v;if(!e.has(t.r))return"?";const n=e.get(t.r);return n.s??n.c}function Ge(e,t,n){const s=$n(e,t),i=$n(e,n),a=Number(s),o=Number(i);return s.trim()!==""&&i.trim()!==""&&Number.isFinite(a)&&Number.isFinite(o)?a-o:s<i?-1:s>i?1:0}const Nt=(e,t,n)=>$n(e,t)===$n(e,n);function oe(e){const t=e.replace(/^\n/,"").replace(/\s+$/,"").split(`
`);return{lines:t,at:(n,s=0)=>{const i=t.findIndex((a,o)=>o>=s&&a.includes(n));if(i<0)throw new Error(`simulate: no line with "${n}"`);return i+1}}}class ss{constructor(t,n){this.heap=t,this.say=n}heap;say;frames=[];vars=[];visited=[];emitted=[];heaps=[];sentinels={};set(t,n){const s=this.vars.find(i=>i.name===t);s?s.v=n:this.vars.push({name:t,v:n})}unset(t){this.vars=this.vars.filter(n=>n.name!==t)}text(t){return $n(this.heap,t)}frame(t,n,s={}){if(this.frames.length>=Ea)throw new Sa;const i=this.vars.map(o=>({name:o.name,v:o.v})),a=o=>{const l=this.vars.findIndex(r=>r.name===o);return l<0&&o==="array"?0:l};for(const[o,l]of s.at??[])i.push(typeof o=="string"?{name:null,at:l,target:a(o)}:{name:null,at:l,target:-1,id:o.id});for(const[o,l]of s.ranges??[])i.push(typeof o=="string"?{name:null,range:l,target:a(o)}:{name:null,range:l,target:-1,id:o.id});s.nodes?.length&&i.push({name:null,node:s.nodes});for(const[o,l]of s.watch??[]){const r=typeof l=="object"?l:{t:typeof l=="number"?"int":typeof l=="boolean"?"boolean":"String",v:String(l)};i.push({name:null,watch:{label:o,v:r}})}this.frames.push({line:t,caption:n,out:0,vals:i,objs:this.heap.snapshot(),...this.visited.length?{visited:[...this.visited]}:{},...this.emitted.length?{emitted:[...this.emitted]}:{},...this.heaps.length?{heaps:[...this.heaps]}:{},...Object.keys(this.sentinels).length?{sentinels:{...this.sentinels}}:{}})}}const is=oe(`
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
}`),as=oe(`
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
}`),os=oe(`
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
}`),rs=oe(`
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
}`),fi=oe(`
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
}`),ls=oe(`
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
}`),pi=oe(`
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
}`),mi=oe(`
public static <T> int sequentialSearch(T[] arr, T value) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i].equals(value))
            return i;             // found
    }
    return -1;                    // not found
}`),cs=oe(`
public static <T> void reverse(T[] array, int lo, int hi) {
    while (lo < hi) {
        T temp = array[lo];
        array[lo] = array[hi];
        array[hi] = temp;
        lo++;
        hi--;
    }
}`),gi=oe(`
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
}`),ge="array";function ln(e,t,n,s){const i=e.heap.cell(t,n);e.heap.setCell(t,n,e.heap.cell(t,s)),e.heap.setCell(t,s,i)}const Le=(e,t,n)=>e.text(e.heap.cell(t,n)),nn=(e,t,n,s)=>Ge(e.heap,e.heap.cell(t,n),e.heap.cell(t,s));function Ce(e,t,n){return t<=n?[[ge,{lo:t,hi:n,label:e.say("SIM_SORTED")}]]:[]}function Wa(e,t,n){const s=Number(e.text(t));if(!Number.isInteger(s))throw new Re("SIM_NOT_INT",{name:n,value:e.text(t)});return s}const Us={"bubble-sort":{code:is,args:0,usage:"",run:(e,t)=>{const n=is.at,i=e.heap.cells(t).length-1;e.frame(n("int end"),e.say("SIM_BEGIN"));for(let a=i;a>=0;a--){let o=!1;for(let l=1;l<=a;l++){const r=[[ge,[{name:"j - 1",i:l-1},{name:"j",i:l},{name:"i",i:a}]]],c=Le(e,t,l-1),u=Le(e,t,l);nn(e,t,l-1,l)>0?(e.frame(n("if (array[j - 1]"),e.say("SIM_CMP_SWAP",{a:c,b:u}),{at:r,ranges:Ce(e,a+1,i),watch:[["flipped",o]]}),ln(e,t,l-1,l),o=!0,e.frame(n("flipped = true;",n("if (array[j - 1]")),e.say("SIM_SWAPPED",{a:c,b:u}),{at:r,ranges:Ce(e,a+1,i),watch:[["flipped",o]]})):e.frame(n("if (array[j - 1]"),e.say("SIM_CMP_KEEP",{a:c,b:u}),{at:r,ranges:Ce(e,a+1,i),watch:[["flipped",o]]})}if(!o){e.frame(n("if(!flipped) break;"),e.say("SIM_NO_FLIP"),{at:[[ge,[{name:"i",i:a}]]],ranges:Ce(e,0,i),watch:[["flipped",o]]});break}e.frame(n("if(!flipped) break;"),e.say("SIM_PASS_DONE",{value:Le(e,t,a)}),{at:[[ge,[{name:"i",i:a}]]],ranges:Ce(e,a,i),watch:[["flipped",o]]})}e.frame(is.lines.length,e.say("SIM_END"),{ranges:Ce(e,0,i)})}},"insertion-sort":{code:as,args:0,usage:"",run:(e,t)=>{const n=as.at,s=e.heap.cells(t).length-1;e.frame(n("int end"),e.say("SIM_BEGIN"),{ranges:Ce(e,0,0)});for(let i=1;i<=s;i++){const a=e.heap.cell(t,i);let o=i-1;const l=e.text(a);for(e.frame(n("key = array[index];"),e.say("SIM_KEY",{value:l}),{at:[[ge,[{name:"index",i},{name:"i",i:o}]]],ranges:Ce(e,0,i-1),watch:[["key",a]]});o>=0&&Ge(e.heap,e.heap.cell(t,o),a)>0;)e.heap.setCell(t,o+1,e.heap.cell(t,o)),e.frame(n("array[i + 1] = array[i];"),e.say("SIM_SHIFT",{value:Le(e,t,o),key:l}),{at:[[ge,[{name:"index",i},{name:"i",i:o}]]],ranges:Ce(e,0,i),watch:[["key",a]]}),o--;e.heap.setCell(t,o+1,a),e.frame(n("array[i + 1] = key;"),e.say("SIM_PLACE",{value:l,i:o+1}),{at:[[ge,[{name:"index",i},{name:"i + 1",i:o+1}]]],ranges:Ce(e,0,i),watch:[["key",a]]})}e.frame(as.lines.length,e.say("SIM_END"),{ranges:Ce(e,0,s)})}},"selection-sort":{code:os,args:0,usage:"",run:(e,t)=>{const n=os.at,s=e.heap.cells(t).length;e.frame(1,e.say("SIM_BEGIN"));for(let i=0;i<s;i++){let a=i;e.frame(n("int minIndex = i;"),e.say("SIM_MIN_START",{value:Le(e,t,i),i}),{at:[[ge,[{name:"i",i},{name:"minIndex",i:a}]]],ranges:Ce(e,0,i-1)});for(let r=i+1;r<s;r++){const c=nn(e,t,r,a)<0;c&&(a=r),e.frame(n(c?"minIndex = j;":"if (array[j]"),e.say(c?"SIM_NEW_MIN":"SIM_NOT_MIN",{value:Le(e,t,r),i:r}),{at:[[ge,[{name:"i",i},{name:"j",i:r},{name:"minIndex",i:a}]]],ranges:Ce(e,0,i-1)})}const o=Le(e,t,i),l=Le(e,t,a);ln(e,t,i,a),e.frame(n("array[minIndex] = temp;"),e.say(a===i?"SIM_MIN_STAYS":"SIM_SWAPPED",{a:o,b:l,value:o}),{at:[[ge,[{name:"i",i},{name:"minIndex",i:a}]]],ranges:Ce(e,0,i)})}e.frame(os.lines.length,e.say("SIM_END"),{ranges:Ce(e,0,s-1)})}},"merge-sort":{code:rs,args:0,usage:"",run:(e,t)=>{const n=rs.at,s=e.heap.cells(t).length,i=n("public static <T extends Comparable<? super T>> void merge("),a=(l,r)=>{const c=[[ge,{lo:l,hi:r,label:"l..r"}]];if(l===r){e.frame(n("return;"),e.say("SIM_MERGE_ONE",{i:l,value:Le(e,t,l)}),{at:[[ge,[{name:"l = r",i:l}]]],ranges:c});return}const u=Math.floor((l+r)/2);e.frame(n("int mid = (l + r) / 2;"),e.say("SIM_SPLIT",{l,r,mid:u}),{at:[[ge,[{name:"l",i:l},{name:"mid",i:u},{name:"r",i:r}]]],ranges:[[ge,{lo:l,hi:u,label:"l..mid"}],[ge,{lo:u+1,hi:r,label:"mid+1..r"}]]}),a(l,u),a(u+1,r),o(l,u,r)},o=(l,r,c)=>{const u=e.heap.add({k:e.heap.get(t).k,c:e.heap.get(t).c,n:s,e:Array.from({length:s},()=>null)});e.set("temp",{r:u});const h=[[ge,{lo:l,hi:r,label:"l..mid"}],[ge,{lo:r+1,hi:c,label:"mid+1..r"}]];let f=l,y=r+1,x=0;const S=()=>({at:[[ge,[{name:"i",i:f},{name:"j",i:y}]],["temp",[{name:"k",i:x}]]],ranges:h});for(e.frame(i,e.say("SIM_MERGE",{l,mid:r,m1:r+1,r:c}),S());f<=r&&y<=c;){const I=nn(e,t,f,y)<0,k=I?e.heap.cell(t,f):e.heap.cell(t,y);e.heap.setCell(u,x,k),e.frame(n(I?"temp[k] = a[i];":"temp[k] = a[j];"),e.say(I?"SIM_TAKE_LEFT":"SIM_TAKE_RIGHT",{a:Le(e,t,f),b:Le(e,t,y),value:e.text(k),k:x}),S()),I?f++:y++,x++}for(;f<=r;)e.heap.setCell(u,x,e.heap.cell(t,f)),e.frame(n("temp[k] = a[i];",n("while (i <= mid)")),e.say("SIM_TAKE_REST",{value:Le(e,t,f),k:x}),S()),f++,x++;for(;y<=c;)e.heap.setCell(u,x,e.heap.cell(t,y)),e.frame(n("temp[k] = a[j];",n("while (j <= r)")),e.say("SIM_TAKE_REST",{value:Le(e,t,y),k:x}),S()),y++,x++;for(x=0;x<c-l+1;x++)e.heap.setCell(t,l+x,e.heap.cell(u,x));e.frame(n("a[l + k] = temp[k];"),e.say("SIM_COPY_BACK",{l,r:c}),{ranges:[[ge,{lo:l,hi:c,label:e.say("SIM_SORTED")}]]}),e.unset("temp"),delete e.heap.objs[String(u)]};e.frame(1,e.say("SIM_BEGIN")),s>0&&a(0,s-1),e.frame(rs.lines.length,e.say("SIM_END"),{ranges:Ce(e,0,s-1)})}},"quick-sort":{code:fi,args:0,usage:"",run:(e,t)=>{const n=fi.at,s=e.heap.cells(t).length,i=(o,l)=>{let r=o,c=l;const u=Math.floor((o+l)/2),h=e.heap.cell(t,u),f=e.text(h),y=()=>({at:[[ge,[{name:"i",i:r},{name:"j",i:c}]]],ranges:[[ge,{lo:o,hi:l,label:"left..right"}]],watch:[["pivot",h]]});for(e.frame(n("T pivot = A[(left + right) / 2];"),e.say("SIM_PIVOT",{value:f,i:u}),y());r<=c;){for(;Ge(e.heap,e.heap.cell(t,r),h)<0;)e.frame(n("i++;"),e.say("SIM_MOVE_I",{value:Le(e,t,r),pivot:f}),y()),r++;for(;Ge(e.heap,e.heap.cell(t,c),h)>0;)e.frame(n("j--;"),e.say("SIM_MOVE_J",{value:Le(e,t,c),pivot:f}),y()),c--;if(r<=c){const x=Le(e,t,r),S=Le(e,t,c);ln(e,t,r,c),e.frame(n("swap(A, i, j);"),e.say(r===c?"SIM_SWAP_SELF":"SIM_SWAPPED",{a:x,b:S,value:x}),y()),r++,c--}}return e.frame(n("return i;"),e.say("SIM_PARTITION_DONE",{i:r}),y()),r},a=(o,l)=>{e.frame(n("int pivot_indeks"),e.say("SIM_QUICK",{l:o,r:l}),{ranges:[[ge,{lo:o,hi:l,label:"left..right"}]]});const r=i(o,l);o<r-1&&a(o,r-1),r<l&&a(r,l)};e.frame(1,e.say("SIM_BEGIN")),s>1&&a(0,s-1),e.frame(n("quickSort(A, pivot_indeks, right);")+1,e.say("SIM_END"),{ranges:Ce(e,0,s-1)})}},"heap-sort":{code:ls,args:0,usage:"",run:(e,t)=>{const n=ls.at,s=e.heap.cells(t).length;e.heaps.push(t);const i=(a,o,l)=>{let r=a;const c=Ce(e,l,s-1);for(;r<o;){const u=2*r+1,h=2*r+2;let f=r;u<o&&nn(e,t,u,f)>0&&(f=u),h<o&&nn(e,t,h,f)>0&&(f=h);const y=[[ge,[{name:"i",i:r},...f!==r?[{name:"largest",i:f}]:[],{name:"n",i:o}]]];if(f===r){e.frame(n("break;"),e.say("SIM_HEAP_OK",{value:Le(e,t,r)}),{at:y,ranges:c});break}const x=Le(e,t,r),S=Le(e,t,f);e.frame(n("if (largest == i)"),e.say("SIM_LARGEST",{value:S,parent:x}),{at:y,ranges:c}),ln(e,t,r,f),e.frame(n("swap(i, largest);"),e.say("SIM_SWAPPED",{a:x,b:S}),{at:y,ranges:c}),r=f}};e.frame(n("buildHeap();"),e.say("SIM_BUILD_HEAP"));for(let a=Math.floor(s/2)-1;a>=0;a--)e.frame(n("adjust(i, elements.length);"),e.say("SIM_ADJUST",{i:a,n:s}),{at:[[ge,[{name:"i",i:a}]]]}),i(a,s,s);for(let a=s;a>1;a--){const o=Le(e,t,0);ln(e,t,0,a-1),e.frame(n("swap(0, i-1);"),e.say("SIM_TO_END",{value:o,i:a-1}),{at:[[ge,[{name:"i-1",i:a-1}]]],ranges:Ce(e,a-1,s-1)}),i(0,a-1,a-1)}e.frame(ls.lines.length,e.say("SIM_END"),{ranges:Ce(e,0,s-1)})}},"binary-search":{code:pi,args:1,usage:"value",run:(e,t,n)=>{const s=pi.at,i=n[0],a=e.text(i),o=e.heap.cells(t).length;let l=!0;for(let u=1;u<o;u++)nn(e,t,u,u-1)<0&&(l=!1);let r=0,c=o;for(e.frame(s("int end = arr.length;"),e.say(l?"SIM_SEARCH_FOR":"SIM_NOT_SORTED",{value:a}),{watch:[["value",i]]});r<c;){const u=Math.floor((r+c)/2),h=[[ge,[{name:"start",i:r},{name:"mid",i:u},{name:"end",i:c}]]],f=[[ge,{lo:r,hi:c-1,label:"start..end-1"}]],y=Ge(e.heap,e.heap.cell(t,u),i),x=Le(e,t,u);if(e.frame(s("int mid"),e.say("SIM_MID",{mid:u,value:x}),{at:h,ranges:f,watch:[["value",i]]}),y>0)c=u,e.frame(s("end = mid;"),e.say("SIM_GO_LEFT",{value:x,target:a}),{at:[[ge,[{name:"start",i:r},{name:"end",i:c}]]],ranges:c>r?[[ge,{lo:r,hi:c-1,label:"start..end-1"}]]:[],watch:[["value",i]]});else if(y<0)r=u+1,e.frame(s("start = mid + 1;"),e.say("SIM_GO_RIGHT",{value:x,target:a}),{at:[[ge,[{name:"start",i:r},{name:"end",i:c}]]],ranges:c>r?[[ge,{lo:r,hi:c-1,label:"start..end-1"}]]:[],watch:[["value",i]]});else{e.emitted.push(String(u)),e.frame(s("return mid;"),e.say("SIM_FOUND",{value:a,i:u}),{at:[[ge,[{name:"mid",i:u}]]],watch:[["value",i]]});return}}e.emitted.push("-1"),e.frame(s("return -1;"),e.say("SIM_NOT_FOUND",{value:a}),{watch:[["value",i]]})}},"linear-search":{code:mi,args:1,usage:"value",run:(e,t,n)=>{const s=mi.at,i=n[0],a=e.text(i),o=e.heap.cells(t).length;e.frame(1,e.say("SIM_SEARCH_FOR",{value:a}),{watch:[["value",i]]});for(let l=0;l<o;l++){const r=Nt(e.heap,e.heap.cell(t,l),i);if(e.frame(s("if (arr[i].equals(value))"),e.say(r?"SIM_FOUND":"SIM_CHECK",{value:r?a:Le(e,t,l),i:l}),{at:[[ge,[{name:"i",i:l}]]],watch:[["value",i]]}),r){e.emitted.push(String(l)),e.frame(s("return i;"),e.say("SIM_FOUND",{value:a,i:l}),{at:[[ge,[{name:"i",i:l}]]],watch:[["value",i]]});return}}e.emitted.push("-1"),e.frame(s("return -1;"),e.say("SIM_NOT_FOUND",{value:a}),{watch:[["value",i]]})}},reverse:{code:cs,args:0,usage:"",run:(e,t)=>{e.frame(1,e.say("SIM_BEGIN")),xi(e,t,0,e.heap.cells(t).length-1,cs.at),e.frame(cs.lines.length,e.say("SIM_END"))}},rotate:{code:gi,args:1,usage:"k",run:(e,t,n)=>{const s=gi.at,i=e.heap.cells(t).length;if(!i)return e.frame(s("int n"),e.say("SIM_EMPTY_ARRAY"));const a=(Wa(e,n[0],"k")%i+i)%i;e.frame(s("k = k % n;"),e.say("SIM_ROTATE",{k:a}),{watch:[["k",a]]});const o=r=>s(r,s("public static <T> void reverse")),l=(r,c,u)=>{e.frame(s(u),e.say("SIM_REVERSE_PART",{lo:r,hi:c}),{ranges:r<=c?[[ge,{lo:r,hi:c,label:"lo..hi"}]]:[],watch:[["k",a]]}),xi(e,t,r,c,o)};l(0,a-1,"reverse(array, 0, k - 1);"),l(a,i-1,"reverse(array, k, n - 1);"),l(0,i-1,"reverse(array, 0, n - 1);"),e.frame(s("reverse(array, 0, n - 1);")+1,e.say("SIM_END"))}}};function xi(e,t,n,s,i){for(;n<s;){const a=Le(e,t,n),o=Le(e,t,s);ln(e,t,n,s),e.frame(i("array[hi] = temp;"),e.say("SIM_SWAPPED",{a,b:o}),{at:[[ge,[{name:"lo",i:n},{name:"hi",i:s}]]]}),n++,s--}}const Za={bubble:"bubble-sort",insertion:"insertion-sort",selection:"selection-sort",merge:"merge-sort",mergesort:"merge-sort",quick:"quick-sort",quicksort:"quick-sort",heapsort:"heap-sort",binarysearch:"binary-search",linearsearch:"linear-search",sequentialsearch:"linear-search","sequential-search":"linear-search"},Ya=e=>e&&Array.isArray(e.f)?e.f:[];function yi(e,t){const n=e.heap.get(t),s=Array.isArray(n.e)?n.e:[];if(!s.length||!s.every(r=>Array.isArray(r)&&r.length===2&&ze(r[0])))return null;const i=s.map(r=>r[0]),a=new Map(i.map((r,c)=>[r.v,c])),o=[];let l=!1;for(const[,r]of s){const c=[];if(G(r)&&e.heap.has(r.r)){const u=e.heap.get(r.r);if(u.k==="coll"||u.k==="arr")for(const h of u.e??[]){if(!ze(h)||!a.has(h.v))return null;c.push({to:a.get(h.v),w:null})}else if(u.k==="map")for(const h of u.e??[]){if(!Array.isArray(h)||!ze(h[0])||!a.has(h[0].v)||!ze(h[1]))return null;c.push({to:a.get(h[0].v),w:Number(h[1].v)}),l=!0}else return null}else if(r!==null)return null;o.push(c)}return{kind:"map",labels:i.map(r=>r.v),values:i,adj:o,weighted:l}}function vi(e,t){const n=e.heap.get(t);if(n.k!=="arr"&&n.k!=="coll")return null;const s=[];for(const i of n.e??[]){if(!G(i)||!e.heap.has(i.r))return null;const a=e.heap.get(i.r);if(a.k!=="arr"&&a.k!=="coll")return null;s.push(a.e??[])}return s}function Ei(e,t,n){const s=e.length;if(!s||e.some(c=>c.length!==s||c.some(u=>!ze(u)||!Number.isFinite(Number(u.v)))))return null;const i=Math.min(n??s,s),a=e.map(c=>c.map(u=>Number(u.v))),o=a.some(c=>c.some(u=>u!==0&&u!==1)),l=Array.from({length:i},(c,u)=>t?.[u]??String(u)),r=l.map((c,u)=>l.map((h,f)=>({to:f,w:o?a[u][f]:null})).filter(h=>a[u][h.to]!==0));return{kind:"matrix",labels:l,values:l.map((c,u)=>({t:"int",v:String(u)})),adj:r,weighted:o}}function Si(e){const t=e.length,n=[];for(const i of e){const a=[];for(const o of i){const l=ze(o)?Number(o.v):NaN;if(!Number.isInteger(l)||l<0||l>=t)return null;a.push({to:l,w:null})}n.push(a)}const s=e.map((i,a)=>String(a));return{kind:"index",labels:s,values:s.map(i=>({t:"int",v:i})),adj:n,weighted:!1}}function Xa(e,t){if(!G(t)||!e.heap.has(t.r))return null;const n=e.heap.get(t.r);if(n.k==="map")return yi(e,t.r);if(n.k==="arr"||n.k==="coll"){const i=vi(e,t.r);return i?Ei(i,null,null)??Si(i):null}if(n.k!=="obj")return null;const s=Ya(n);for(const i of s){if(!G(i[1])||!e.heap.has(i[1].r))continue;if(e.heap.get(i[1].r).k==="map"){const o=yi(e,i[1].r);if(o)return o}}for(const i of s){if(!G(i[1])||!e.heap.has(i[1].r))continue;const a=vi(e,i[1].r);if(!a)continue;let o=null,l=null;for(const c of s){if(ze(c[1])&&/^(num_?vertices|n|size|vertexcount|count)$/i.test(c[0])&&(l=Number(c[1].v)),c===i||!G(c[1])||!e.heap.has(c[1].r))continue;const u=e.heap.get(c[1].r);u.k==="arr"&&(u.e??[]).length>=a.length&&(o=(u.e??[]).map((h,f)=>ze(h)?h.v:G(h)?e.text(h):String(f)))}const r=Ei(a,o,l)??Si(a);if(r)return r}return null}const bi=oe(`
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
}`),_i=oe(`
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
}`),ki=oe(`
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
}`),Mi=oe(`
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
}`),wi=oe(`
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
}`),Ii=oe(`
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
}`),Ti=oe(`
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
}`),Li=oe(`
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
}`);function Qt(e,t,n){const s=e.text(n??null),i=t.labels.indexOf(s);if(i>=0)return i;const a=t.labels.indexOf(s.replace(/^"(.*)"$/,"$1"));if(a>=0)return a;const o=Number(s);if(Number.isInteger(o)&&o>=0&&o<t.labels.length)return o;throw new Re("SIM_NO_VERTEX",{value:s,list:t.labels.join(", ")})}function Ke(e,t,n,s="coll"){const i=e.heap.add({k:s,c:n,n:0,e:[]});return e.set(t,{r:i}),{id:i,get items(){return e.heap.get(i).e},set(a){e.heap.get(i).e=a,e.heap.get(i).n=a.length}}}class Vt{constructor(t,n){this.r=t,this.g=n}r;g;v(t){return this.g.values[t]}mark(t){return{t:"String",v:this.g.labels[t]}}label(t){return this.g.labels[t]}ring(t,...n){return{nodes:n.map(s=>({name:t,v:this.mark(s)}))}}visit(t){this.r.visited.push(this.mark(t))}}const Fs={dfs:{args:1,usage:"start",code:bi,run:(e,t,[n])=>{const s=bi,i=new Vt(e,t),a=Qt(e,t,n),o=Ke(e,"visited","HashSet"),l=new Set,r=(c,u)=>{l.add(c),o.set([...o.items,i.v(c)]),i.visit(c),e.emitted.push(i.label(c)),e.frame(s.at('System.out.print(vertex + " ");'),e.say("SIM_VISIT",{value:i.label(c)}),{...i.ring("vertex",c),watch:[["depth",u]]});for(const h of t.adj[c]){if(l.has(h.to)){e.frame(s.at("if (!visited.contains(neighbor)) {"),e.say("SIM_ALREADY_VISITED",{value:i.label(h.to)}),{nodes:[...i.ring("vertex",c).nodes,...i.ring("neighbor",h.to).nodes],watch:[["depth",u]]});continue}e.frame(s.at("DFSUtil(neighbor, visited);"),e.say("SIM_GO_DEEPER",{value:i.label(h.to),from:i.label(c)}),{nodes:[...i.ring("vertex",c).nodes,...i.ring("neighbor",h.to).nodes],watch:[["depth",u]]}),r(h.to,u+1)}e.frame(s.lines.length-1,e.say("SIM_BACK_FROM",{value:i.label(c)}),{...i.ring("vertex",c),watch:[["depth",u]]})};e.frame(s.at("DFSUtil(startVertex, visited);"),e.say("SIM_START_AT",{value:i.label(a)}),i.ring("vertex",a)),r(a,0),e.frame(s.lines.length,e.say("SIM_TRAVERSAL_DONE",{order:e.emitted.join(" ")}))}},"dfs-nonrecursive":{args:1,usage:"start",code:_i,run:(e,t,[n])=>{const s=_i,i=new Vt(e,t),a=Qt(e,t,n),o=Ke(e,"visited","HashSet"),l=Ke(e,"stack","Stack"),r=new Set,c=[a];for(l.set(c.map(u=>i.v(u))),e.frame(s.at("stack.push(startVertex);"),e.say("SIM_PUSH",{value:i.label(a)}),i.ring("vertex",a));c.length;){const u=c.pop();if(l.set(c.map(h=>i.v(h))),r.has(u)){e.frame(s.at("if (!visited.contains(vertex)) {"),e.say("SIM_ALREADY_VISITED",{value:i.label(u)}),i.ring("vertex",u));continue}r.add(u),o.set([...o.items,i.v(u)]),i.visit(u),e.emitted.push(i.label(u)),e.frame(s.at('System.out.print(vertex + " ");'),e.say("SIM_VISIT",{value:i.label(u)}),i.ring("vertex",u));for(const h of t.adj[u])r.has(h.to)||(c.push(h.to),l.set(c.map(f=>i.v(f))),e.frame(s.at("stack.push(neighbor);"),e.say("SIM_PUSH",{value:i.label(h.to)}),{nodes:[...i.ring("vertex",u).nodes,...i.ring("neighbor",h.to).nodes]}))}e.frame(s.lines.length,e.say("SIM_TRAVERSAL_DONE",{order:e.emitted.join(" ")}))}},bfs:{args:1,usage:"start",code:ki,run:(e,t,[n])=>{const s=ki,i=new Vt(e,t),a=Qt(e,t,n),o=Ke(e,"visited","HashSet"),l=Ke(e,"queue","LinkedList"),r=new Set([a]),c=[a];for(o.set([i.v(a)]),l.set([i.v(a)]),i.visit(a),e.frame(s.at("queue.add(startVertex);"),e.say("SIM_ENQUEUE_VERTEX",{value:i.label(a)}),i.ring("vertex",a));c.length;){const u=c.shift();l.set(c.map(h=>i.v(h))),e.emitted.push(i.label(u)),e.frame(s.at('System.out.print(vertex + " ");'),e.say("SIM_VISIT",{value:i.label(u)}),i.ring("vertex",u));for(const h of t.adj[u])r.has(h.to)||(r.add(h.to),c.push(h.to),o.set([...o.items,i.v(h.to)]),l.set(c.map(f=>i.v(f))),i.visit(h.to),e.frame(s.at("queue.add(neighbor);"),e.say("SIM_ENQUEUE_VERTEX",{value:i.label(h.to)}),{nodes:[...i.ring("vertex",u).nodes,...i.ring("neighbor",h.to).nodes]}))}e.frame(s.lines.length,e.say("SIM_TRAVERSAL_DONE",{order:e.emitted.join(" ")}))}},"shortest-path":{args:2,usage:"start, end",code:Mi,run:(e,t,[n,s])=>{const i=Mi,a=new Vt(e,t),o=Qt(e,t,n),l=Qt(e,t,s),r=Ke(e,"visited","HashSet"),c=Ke(e,"queue","LinkedList"),u=new Set([o]),h=[o];r.set([a.v(o)]),c.set([a.v(o)]),a.visit(o);let f=0;for(e.frame(i.at("queue.add(startVertex);"),e.say("SIM_SHORTEST",{a:a.label(o),b:a.label(l)}),{...a.ring("vertex",o),watch:[["level",f]]});h.length;){let y=h.length;for(e.frame(i.at("elementsAtLevel = queue.size();"),e.say("SIM_LEVEL",{level:f,n:y}),{watch:[["level",f],["elementsAtLevel",y]]});y>0;){const x=h.shift();if(c.set(h.map(S=>a.v(S))),x===l){e.emitted.push(String(f)),e.frame(i.at("return level;"),e.say("SIM_REACHED",{value:a.label(l),level:f}),{...a.ring("vertex",x),watch:[["level",f]]});return}e.frame(i.at("if (vertex.equals(endVertex))"),e.say("SIM_NOT_YET",{value:a.label(x)}),{...a.ring("vertex",x),watch:[["level",f],["elementsAtLevel",y]]});for(const S of t.adj[x])u.has(S.to)||(u.add(S.to),h.push(S.to),r.set([...r.items,a.v(S.to)]),c.set(h.map(I=>a.v(I))),a.visit(S.to),e.frame(i.at("queue.add(neighbor);"),e.say("SIM_ENQUEUE_VERTEX",{value:a.label(S.to)}),{nodes:[...a.ring("vertex",x).nodes,...a.ring("neighbor",S.to).nodes],watch:[["level",f],["elementsAtLevel",y]]}));y--}f++}e.emitted.push("-1"),e.frame(i.at("return -1;"),e.say("SIM_UNREACHABLE",{value:a.label(l)}))}},"topological-sort":{args:0,usage:"",code:wi,run:(e,t)=>{const n=wi,s=new Vt(e,t),i=Ke(e,"visited","HashSet"),a=Ke(e,"stack","Stack"),o=new Set,l=[],r=u=>{o.add(u),i.set([...i.items,s.v(u)]),s.visit(u),e.frame(n.at("visited.add(vertex);"),e.say("SIM_VISIT",{value:s.label(u)}),s.ring("vertex",u));for(const h of t.adj[u])o.has(h.to)||(e.frame(n.at("topologicalSortUtil(neighbor, visited, stack);"),e.say("SIM_GO_DEEPER",{value:s.label(h.to),from:s.label(u)}),{nodes:[...s.ring("vertex",u).nodes,...s.ring("neighbor",h.to).nodes]}),r(h.to));l.push(u),a.set(l.map(h=>s.v(h))),e.frame(n.at("stack.push(vertex);"),e.say("SIM_DONE_PUSH",{value:s.label(u)}),s.ring("vertex",u))};for(let u=0;u<t.labels.length;u++)o.has(u)||(e.frame(n.at("topologicalSortUtil(vertex, visited, stack);",n.at("public List<T> topologicalSort()")),e.say("SIM_START_AT",{value:s.label(u)}),s.ring("vertex",u)),r(u));const c=Ke(e,"order","ArrayList");for(;l.length;){const u=l.pop();a.set(l.map(h=>s.v(h))),c.set([...c.items,s.v(u)]),e.emitted.push(s.label(u)),e.frame(n.at("order.add(stack.pop());"),e.say("SIM_ORDER_ADD",{value:s.label(u)}),s.ring("vertex",u))}e.frame(n.at("return order;"),e.say("SIM_TOPO_DONE",{order:e.emitted.join(" ")}))}},dijkstra:{args:1,usage:"start",weighted:!0,code:Ii,run:(e,t,[n])=>{const s=Ii,i=new Vt(e,t),a=Qt(e,t,n),o=t.labels.map(()=>1/0),l=Ke(e,"distances","HashMap","map"),r=Ke(e,"queue","PriorityQueue"),c=Ke(e,"explored","HashSet"),u=()=>l.set(t.labels.map((x,S)=>[i.v(S),{t:"Integer",v:o[S]===1/0?"MAX_VALUE":String(o[S])}])),h=[],f=()=>r.set(h.map(x=>i.v(x))),y=new Set;for(u(),e.frame(s.at("distances.put(vertex, Integer.MAX_VALUE);"),e.say("SIM_DIST_INIT")),o[a]=0,u(),h.push(a),f(),e.frame(s.at("queue.add(startVertex);"),e.say("SIM_DIST_START",{value:i.label(a)}),i.ring("current",a));h.length;){let x=0;for(let I=1;I<h.length;I++)o[h[I]]<o[h[x]]&&(x=I);const S=h.splice(x,1)[0];f(),y.add(S),c.set([...y].map(I=>i.v(I))),i.visit(S),e.frame(s.at("explored.add(current);"),e.say("SIM_DIST_POLL",{value:i.label(S),d:o[S]}),i.ring("current",S));for(const I of t.adj[S]){const k=I.w??1,E=o[S]+k;if(E<o[I.to]){const g=o[I.to];o[I.to]=E,u(),y.has(I.to)||(h.push(I.to),f()),e.frame(s.at("distances.put(neighbor, newDist);"),e.say("SIM_DIST_BETTER",{value:i.label(I.to),d:E,old:g===1/0?"∞":g,via:i.label(S)}),{nodes:[...i.ring("current",S).nodes,...i.ring("neighbor",I.to).nodes],watch:[["newDist",E]]})}else e.frame(s.at("if (newDist < distances.get(neighbor)) {"),e.say("SIM_DIST_NOT_BETTER",{value:i.label(I.to),d:E,old:o[I.to]}),{nodes:[...i.ring("current",S).nodes,...i.ring("neighbor",I.to).nodes],watch:[["newDist",E]]})}}e.emitted.push(...t.labels.map((x,S)=>`${x}=${o[S]===1/0?"∞":o[S]}`)),e.frame(s.at("return distances;"),e.say("SIM_DIST_DONE"))}},prim:{args:1,usage:"start",weighted:!0,code:Ti,run:(e,t,[n])=>{const s=Ti,i=new Vt(e,t),a=Qt(e,t,n),o=t.labels.length,l=e.heap.add({k:"arr",c:"boolean[]",n:o,e:t.labels.map(()=>({t:"boolean",v:"false"}))});e.set("included",{r:l});const r=Ke(e,"q","PriorityQueue"),c=Ke(e,"mstEdges","ArrayList"),u=[],h=[],f=k=>`${i.label(k.from)}-${i.label(k.to)} (${k.w})`,y=()=>r.set([...u].sort((k,E)=>k.w-E.w).map(k=>({t:"Edge",v:f(k)}))),x=()=>c.set(h.map(k=>({t:"Edge",v:f(k)}))),S=k=>{e.heap.setCell(l,k,{t:"boolean",v:"true"}),i.visit(k)};S(a),e.frame(s.at("included[startVertexIndex] = true;"),e.say("SIM_PRIM_START",{value:i.label(a)}),i.ring("start",a));for(const k of t.adj[a])u.push({from:a,to:k.to,w:k.w??1});y(),e.frame(s.at("q.add(new Edge(startVertexIndex, i, matrix[startVertexIndex][i]));"),e.say("SIM_PRIM_EDGES",{value:i.label(a),n:u.length}),i.ring("start",a));const I=k=>e.heap.cell(l,k).v==="true";for(;u.length;){let k=0;for(let g=1;g<u.length;g++)u[g].w<u[k].w&&(k=g);const E=u.splice(k,1)[0];if(y(),I(E.to)){e.frame(s.at("if(!included[e.getTo()]) {"),e.say("SIM_PRIM_SKIP",{edge:f(E),value:i.label(E.to)}),{nodes:[...i.ring("from",E.from).nodes,...i.ring("to",E.to).nodes]});continue}S(E.to),h.push(E),x(),e.emitted.push(f(E)),e.frame(s.at("mstEdges.add(e);"),e.say("SIM_PRIM_TAKE",{edge:f(E),value:i.label(E.to)}),{nodes:[...i.ring("from",E.from).nodes,...i.ring("to",E.to).nodes]});for(const g of t.adj[E.to])I(g.to)||u.push({from:E.to,to:g.to,w:g.w??1});y(),e.frame(s.at("q.add(new Edge(e.getTo(), i, matrix[e.getTo()][i]));"),e.say("SIM_PRIM_MORE",{value:i.label(E.to)}),i.ring("to",E.to))}e.frame(s.at("return mstEdges;"),e.say("SIM_MST_DONE",{w:h.reduce((k,E)=>k+E.w,0),n:h.length}))}},kruskal:{args:0,usage:"",weighted:!0,code:Li,run:(e,t)=>{const n=Li,s=new Vt(e,t),i=t.labels.length,a=[];for(let h=0;h<i;h++)for(const f of[...t.adj[h]].sort((y,x)=>y.to-x.to))a.push({from:h,to:f.to,w:f.w??1});a.sort((h,f)=>h.w-f.w);const o=h=>`${s.label(h.from)}-${s.label(h.to)} (${h.w})`,l=e.heap.add({k:"arr",c:"int[]",n:i,e:t.labels.map((h,f)=>({t:"int",v:String(f)}))});e.set("trees",{r:l});const r=Ke(e,"mstEdges","ArrayList"),c=[],u=h=>Number(e.heap.cell(l,h).v);e.frame(n.at("allEdges.sort(Comparator.comparingInt(Edge::getWeight));"),e.say("SIM_KRUSKAL_SORT",{n:a.length,list:a.slice(0,12).map(o).join(", ")+(a.length>12?", …":"")})),e.frame(n.at("trees[i] = i;"),e.say("SIM_KRUSKAL_TREES"));for(const h of a){const f=[[{id:l},[{name:"from",i:h.from},{name:"to",i:h.to}]]];if(u(h.from)===u(h.to)){e.frame(n.at("if(trees[e.getFrom()] != trees[e.getTo()]) {"),e.say("SIM_KRUSKAL_SKIP",{edge:o(h),t:u(h.from)}),{at:f,nodes:[...s.ring("from",h.from).nodes,...s.ring("to",h.to).nodes]});continue}c.push(h),r.set(c.map(S=>({t:"Edge",v:o(S)}))),s.visit(h.from),s.visit(h.to),e.emitted.push(o(h)),e.frame(n.at("mstEdges.add(e);"),e.say("SIM_KRUSKAL_TAKE",{edge:o(h)}),{at:f,nodes:[...s.ring("from",h.from).nodes,...s.ring("to",h.to).nodes]});const[y,x]=h.from<h.to?[u(h.to),u(h.from)]:[u(h.from),u(h.to)];for(let S=0;S<i;S++)u(S)===y&&e.heap.setCell(l,S,{t:"int",v:String(x)});e.frame(n.at("trees[i] = replaceWith;"),e.say("SIM_KRUSKAL_UNION",{a:y,b:x}),{at:f})}e.frame(n.at("return mstEdges;"),e.say("SIM_MST_DONE",{w:c.reduce((h,f)=>h+f.w,0),n:c.length}))}}},Qa={dfsnonrecursive:"dfs-nonrecursive","dfs-iterative":"dfs-nonrecursive",dfsiterative:"dfs-nonrecursive",shortestpath:"shortest-path","shortest-unweighted-path":"shortest-path",topologicalsort:"topological-sort",topological:"topological-sort",topo:"topological-sort","shortest-paths":"dijkstra",mst:"kruskal"},$t=e=>e&&Array.isArray(e.f)?e.f:[];function qa(e,t,n){if(!G(t)||!e.heap.has(t.r))return null;const s=e.heap.get(t.r);if(s.k!=="obj")return null;const i=$t(s).filter(x=>G(x[1])&&e.heap.has(x[1].r)&&(e.heap.get(x[1].r).k==="arr"||e.heap.get(x[1].r).k==="coll"&&/^(list|vector<.*)$/.test(e.heap.get(x[1].r).c)));if(i.length!==1)return null;const a=i[0][1].r,o=e.heap.cells(a),l=x=>G(x)&&e.heap.has(x.r)?e.heap.get(x.r):void 0,r=x=>$t(x).find(S=>/^key$/i.test(S[0]))?.[0],c=x=>$t(x).find(S=>/^(succ|next|link)$/i.test(S[0]))?.[0];let u=null,h=null,f=null;for(const x of o){if(x===null||G(x)&&n[String(x.r)])continue;const S=l(x);if(!S)return null;if(r(S)){if(f==="cbht")return null;f="obht",u??=Ni(S);continue}const I=c(S),k=$t(S).find(g=>g[0]!==I&&G(g[1]))?.[0],E=k?l(e.heap.field(x.r,k)):void 0;if(!I||!k||!r(E)||f==="obht")return null;f="cbht",h??={c:S.c,elem:k,next:I,f:$t(S).map(g=>[g[0],null,g[2]])},u??=Ni(E)}if(f??=/OBHT|open|prob/i.test(s.c)?"obht":/CBHT|chain|closed/i.test(s.c)?"cbht":null,!f)return null;const y=Object.entries(n).find(([,x])=>/former|deleted|tomb/i.test(x))?.[0];return{kind:f,holder:t.r,buckets:a,entry:u??{c:"MapEntry",key:"key",value:"value",f:[["key",null,"K"],["value",null,"E"]]},node:h??{c:"SLLNode",elem:"element",next:"succ",f:[["element",null,"E"],["succ",null,"SLLNode"]]},former:y!==void 0?Number(y):null,occupancy:$t(s).find(x=>/^occupancy$/i.test(x[0]))?.[0]??null}}function Ni(e){const t=$t(e).find(s=>/^key$/i.test(s[0]))[0],n=$t(e).find(s=>/^(value|val|element|data|info)$/i.test(s[0]))?.[0]??$t(e).find(s=>s[0]!==t)?.[0]??"value";return{c:e.c,key:t,value:n,f:$t(e).map(s=>[s[0],null,s[2]])}}function Ja(e){if(!ze(e))return 0n;if(/^(int|Integer|long|Long|short|byte)$/.test(e.t)&&/^-?\d+$/.test(e.v))return BigInt(e.v);let t=0;for(const n of e.v)t=Math.imul(31,t)+n.charCodeAt(0)|0;return BigInt(t)}function eo(e,t,n,s){const i=e.hashes?.[t];if(i&&typeof i.b=="number")return{b:i.b,h:i.h};const a=i?BigInt(i.h):Ja(n),o=a<0n?-a:a;return{b:Number(o%BigInt(Math.max(1,s))),h:a.toString()}}const to=oe(`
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
}`),no=oe(`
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
}`),Nn=e=>e.kind==="cbht"?to:no;function us(e,t,n,s,i){const a=Nn(t),o=e.heap.cells(t.buckets).length,{b:l,h:r}=eo(n,0,s,o);if(l<0||l>=o)throw new Re("SIM_BAD_BUCKET",{b:l,m:o});const c=typeof n.hashes?.[0]?.b=="number";return e.emitted.push(c?`hash(${e.text(s)}) = ${l}`:`|${r}| % ${o} = ${l}`),e.frame(a.at("int b = hash(",a.at(i)),e.say(c?"SIM_HASH_OWN":"SIM_HASH",{key:e.text(s),h:r,m:o,b:l}),{at:[[{id:t.buckets},[{name:"b",i:l}]]]}),l}const pt=(e,t,n)=>G(n)?e.heap.field(n.r,t.entry.key):null;function so(e,t,n,s){return{r:e.heap.add({k:"obj",c:t.entry.c,f:t.entry.f.map(([i,,a])=>[i,i===t.entry.key?n:i===t.entry.value?s:null,a]),s:`<${e.text(n)},${e.text(s)}>`})}}const Bs={insert:{args:2,usage:"key, value",run:(e,t,n)=>{const[s,i]=n.args,a=Nn(t),o=x=>a.at(x,a.at("public void insert")),l=so(e,t,s,i);e.frame(o("newEntry = new MapEntry"),e.say("SIM_NEW_ENTRY",{key:e.text(s),value:e.text(i)}));const r=us(e,t,n,s,"public void insert"),c=x=>({at:[[{id:t.buckets},x]]});if(t.kind==="cbht"){let x=e.heap.cell(t.buckets,r);for(e.frame(o("currNode = buckets[b];"),e.say(x===null?"SIM_BUCKET_EMPTY":"SIM_BUCKET_CHAIN",{b:r}),{...c([{name:"b",i:r}]),nodes:G(x)?[{name:"currNode",v:x}]:[]});G(x);){const I=e.heap.field(x.r,t.node.elem),k=Nt(e.heap,pt(e,t,I),s);if(e.frame(o("if (currEntry.key.equals(key))"),e.say(k?"SIM_SAME_KEY":"SIM_OTHER_KEY",{key:e.text(pt(e,t,I)),target:e.text(s)}),{...c([{name:"b",i:r}]),nodes:[{name:"currNode",v:x}]}),k){e.heap.setField(x.r,t.node.elem,l),e.frame(o("currNode.element = newEntry;"),e.say("SIM_REPLACED",{key:e.text(s),value:e.text(i)}),{...c([{name:"b",i:r}]),nodes:[{name:"currNode",v:x}]});return}x=e.heap.field(x.r,t.node.next)}const S={r:e.heap.add({k:"obj",c:t.node.c,f:t.node.f.map(([I,,k])=>[I,I===t.node.elem?l:I===t.node.next?e.heap.cell(t.buckets,r):null,k])})};e.heap.setCell(t.buckets,r,S),e.frame(o("buckets[b] = new SLLNode<>(newEntry, buckets[b]);"),e.say("SIM_CHAIN_FRONT",{key:e.text(s),b:r}),{...c([{name:"b",i:r}]),nodes:[{name:"new",v:S}]});return}const u=e.heap.cells(t.buckets).length;let h=r,f=null,y=null;for(let x=0;x<u;x++){const S=e.heap.cell(t.buckets,h),I=[{name:"b",i:h},...f!==null&&f!==h?[{name:"free",i:f}]:[]];if(S===null){f===null&&(f=h),e.frame(o("if (free_position == null) free_position = b;"),e.say("SIM_SLOT_EMPTY",{b:h}),c(I));break}const k=G(S)&&t.former!==null&&S.r===t.former;if(!k&&Nt(e.heap,pt(e,t,S),s)){y=h,e.frame(o("existing_position = b;"),e.say("SIM_SAME_KEY",{key:e.text(s),target:e.text(s)}),c(I));break}k&&f===null&&(f=h),e.frame(o("b = (b + 1) % buckets.length;"),e.say(k?"SIM_SLOT_FORMER":"SIM_SLOT_TAKEN",{b:h,key:e.text(pt(e,t,S)),next:(h+1)%u}),c(I)),h=(h+1)%u}if(y!==null)e.heap.setCell(t.buckets,y,l),e.frame(o("buckets[existing_position] = newEntry;"),e.say("SIM_REPLACED",{key:e.text(s),value:e.text(i)}),c([{name:"b",i:y}]));else if(f!==null){if(e.heap.setCell(t.buckets,f,l),t.occupancy){const x=e.heap.field(t.holder,t.occupancy);e.heap.setField(t.holder,t.occupancy,{t:ze(x)?x.t:"int",v:String((ze(x)?Number(x.v):0)+1)})}e.frame(o("buckets[free_position] = newEntry;"),e.say("SIM_PLACED_AT",{key:e.text(s),b:f}),c([{name:"b",i:f}]))}else e.frame(o("// failed to insert"),e.say("SIM_TABLE_FULL"))}},search:{args:1,usage:"key",run:(e,t,n)=>{const[s]=n.args,i=Nn(t),a=c=>i.at(c,i.at("search(K targetKey)")),o=us(e,t,n,s,"search(K targetKey)");if(t.kind==="cbht"){let c=e.heap.cell(t.buckets,o);for(e.frame(a("currNode = buckets[b];"),e.say(c===null?"SIM_BUCKET_EMPTY":"SIM_BUCKET_CHAIN",{b:o}),{at:[[{id:t.buckets},[{name:"b",i:o}]]],nodes:G(c)?[{name:"currNode",v:c}]:[]});G(c);){const u=e.heap.field(c.r,t.node.elem);if(Nt(e.heap,pt(e,t,u),s)){e.emitted.push(e.text(u)),e.frame(a("return currNode;"),e.say("SIM_FOUND_KEY",{key:e.text(s),value:e.text(u)}),{nodes:[{name:"currNode",v:c}]});return}e.frame(a("else currNode = currNode.succ;"),e.say("SIM_OTHER_KEY",{key:e.text(pt(e,t,u)),target:e.text(s)}),{nodes:[{name:"currNode",v:c}]}),c=e.heap.field(c.r,t.node.next)}e.emitted.push("null"),e.frame(a("return null;"),e.say("SIM_KEY_MISSING",{key:e.text(s)}));return}const l=e.heap.cells(t.buckets).length;let r=o;for(let c=0;c<l;c++){const u=e.heap.cell(t.buckets,r),h={at:[[{id:t.buckets},[{name:"b",i:r}]]]};if(u===null){e.emitted.push("NONE"),e.frame(a("if (currEntry == null) return NONE;"),e.say("SIM_KEY_MISSING",{key:e.text(s)}),h);return}const f=G(u)&&t.former!==null&&u.r===t.former;if(!f&&Nt(e.heap,pt(e,t,u),s)){e.emitted.push(String(r)),e.frame(a("return b;"),e.say("SIM_FOUND_AT",{key:e.text(s),b:r}),h);return}e.frame(a("else b = (b + 1) % buckets.length;"),e.say(f?"SIM_SLOT_FORMER_GO":"SIM_SLOT_TAKEN",{b:r,key:e.text(pt(e,t,u)),next:(r+1)%l}),h),r=(r+1)%l}e.emitted.push("NONE"),e.frame(i.at("return NONE;",i.at("return b;")),e.say("SIM_KEY_MISSING",{key:e.text(s)}))}},delete:{args:1,usage:"key",run:(e,t,n)=>{const[s]=n.args,i=Nn(t),a=c=>i.at(c,i.at("public void delete")),o=us(e,t,n,s,"public void delete");if(t.kind==="cbht"){let c=null,u=e.heap.cell(t.buckets,o);const h=()=>({at:[[{id:t.buckets},[{name:"b",i:o}]]],nodes:[...G(c)?[{name:"predNode",v:c}]:[],...G(u)?[{name:"currNode",v:u}]:[]]});for(e.frame(a("predNode = null, currNode = buckets[b];"),e.say(u===null?"SIM_BUCKET_EMPTY":"SIM_BUCKET_CHAIN",{b:o}),h());G(u);){const f=e.heap.field(u.r,t.node.elem);if(Nt(e.heap,pt(e,t,f),s)){const y=e.heap.field(u.r,t.node.next);c===null?(e.heap.setCell(t.buckets,o,y),e.frame(a("if (predNode == null) buckets[b] = currNode.succ;"),e.say("SIM_UNCHAIN_FIRST",{key:e.text(s),b:o}),h())):(e.heap.setField(c.r,t.node.next,y),e.frame(a("else predNode.succ = currNode.succ;"),e.say("SIM_UNCHAIN",{key:e.text(s)}),h()));return}c=u,u=e.heap.field(u.r,t.node.next),e.frame(a("currNode = currNode.succ;"),e.say("SIM_OTHER_KEY",{key:e.text(pt(e,t,f)),target:e.text(s)}),h())}e.frame(i.lines.length,e.say("SIM_KEY_MISSING",{key:e.text(s)}));return}const l=e.heap.cells(t.buckets).length;let r=o;for(let c=0;c<l;c++){const u=e.heap.cell(t.buckets,r),h={at:[[{id:t.buckets},[{name:"b",i:r}]]]};if(u===null){e.frame(a("if (currEntry == null) return;"),e.say("SIM_KEY_MISSING",{key:e.text(s)}),h);return}const f=G(u)&&t.former!==null&&u.r===t.former;if(!f&&Nt(e.heap,pt(e,t,u),s)){t.former===null&&(t.former=e.heap.add({k:"obj",c:t.entry.c,f:t.entry.f.map(([y,,x])=>[y,null,x])}),e.sentinels[String(t.former)]="former"),e.heap.setCell(t.buckets,r,{r:t.former}),e.frame(a("buckets[b] = former;"),e.say("SIM_FORMER",{key:e.text(s),b:r}),h);return}e.frame(a("b = (b + 1) % buckets.length;"),e.say(f?"SIM_SLOT_FORMER_GO":"SIM_SLOT_TAKEN",{b:r,key:e.text(pt(e,t,u)),next:(r+1)%l}),h),r=(r+1)%l}e.frame(i.lines.length,e.say("SIM_KEY_MISSING",{key:e.text(s)}))}}},io={put:"insert",add:"insert",get:"search",find:"search",lookup:"search",remove:"delete"},ba=e=>{const t=`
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
}`;return oe(e?t.replace(/> 0/g,"< 0").replace(/largest/g,"smallest").replace(/removeMax/g,"removeMin").replace(/E max = /,"E min = ").replace(/return max;/,"return min;"):t)},ao=ba(!1),oo=ba(!0);function ro(e,t,n){if(!G(t)||!e.heap.has(t.r))return null;const s=e.heap.get(t.r);if(s.k==="coll")return/^Priority(Blocking)?Queue$/.test(s.c)?{arr:t.r,holder:null,size:null,min:!0,grows:!0}:/^priority_queue</.test(s.c)?{arr:t.r,holder:null,size:null,min:!1,grows:!0}:/^(list|ArrayList|vector<.*)$/.test(s.c)?{arr:t.r,holder:null,size:null,min:!/max/.test(n)&&s.c==="list",grows:!0}:null;if(s.k==="arr")return{arr:t.r,holder:null,size:null,min:/min/.test(n),grows:!1};if(s.k!=="obj")return null;const i=s.f??[],a=i.filter(r=>G(r[1])&&e.heap.has(r[1].r)&&["arr","coll"].includes(e.heap.get(r[1].r).k));if(a.length!==1||!(/heap/i.test(s.c)||/^(elements|heap|elems|data)$/i.test(a[0][0])))return null;const o=i.find(r=>/^(size|n|count|length|used)$/i.test(r[0])&&ze(r[1]))?.[0]??null,l=a[0][1].r;return{arr:l,holder:t.r,size:o,min:/min/i.test(s.c)||/min/.test(n),grows:e.heap.get(l).k==="coll"}}class bn{constructor(t,n){this.r=t,this.h=n}r;h;get size(){const{r:t,h:n}=this;if(n.grows)return t.heap.cells(n.arr).length;if(n.holder!==null&&n.size){const a=t.heap.field(n.holder,n.size);if(ze(a))return Number(a.v)}const s=t.heap.cells(n.arr),i=s.findIndex(a=>a===null);return i<0?s.length:i}set size(t){const{r:n,h:s}=this;if(s.grows){const i=n.heap.cells(s.arr);for(;i.length>t;)i.pop();for(;i.length<t;)i.push(null);n.heap.get(s.arr).n=i.length}else if(s.holder!==null&&s.size){const i=n.heap.field(s.holder,s.size);n.heap.setField(s.holder,s.size,{t:ze(i)?i.t:"int",v:String(t)})}}capacity(){return this.h.grows?1/0:this.r.heap.cells(this.h.arr).length}above(t,n){const s=Ge(this.r.heap,this.r.heap.cell(this.h.arr,t),this.r.heap.cell(this.h.arr,n));return this.h.min?s<0:s>0}swap(t,n){const s=this.r.heap.cell(this.h.arr,t);this.r.heap.setCell(this.h.arr,t,this.r.heap.cell(this.h.arr,n)),this.r.heap.setCell(this.h.arr,n,s)}text(t){return this.r.text(this.r.heap.cell(this.h.arr,t))}}const bt=(e,t)=>({at:[[{id:e.arr},t]]});function zn(e,t,n,s,i,a){const o=u=>n.at(u,n.at("void adjust(")),l=t.h.min?"smallest":"largest",r=a!==null&&a<t.capacity()?{ranges:[[{id:t.h.arr},{lo:a,hi:Math.min(t.capacity(),e.heap.cells(t.h.arr).length)-1,label:e.say("SIM_SORTED")}]]}:{};let c=s;for(;c<i;){const u=2*c+1,h=2*c+2;let f=c;u<i&&t.above(u,f)&&(f=u),h<i&&t.above(h,f)&&(f=h);const y=[{name:"i",i:c},...u<i?[{name:"left",i:u}]:[],...h<i?[{name:"right",i:h}]:[]];if(f===c){e.frame(o("break;"),e.say(t.h.min?"SIM_HEAP_OK_MIN":"SIM_HEAP_OK",{value:t.text(c)}),{...bt(t.h,y),...r});return}const x=t.text(c),S=t.text(f);e.frame(o(`if (${l} == i)`),e.say(t.h.min?"SIM_SMALLEST":"SIM_LARGEST",{value:S,parent:x}),{...bt(t.h,[...y,{name:l,i:f}]),...r}),t.swap(c,f),e.frame(o(`swap(i, ${l});`),e.say("SIM_SWAPPED",{a:x,b:S}),{...bt(t.h,[{name:"i",i:f}]),...r}),c=f}}const cn=e=>e.min?oo:ao,Ks={insert:{args:1,usage:"value",run:(e,t,[n])=>{const s=cn(t),i=new bn(e,t);e.heaps.push(t.arr),e.frame(1,e.say("SIM_HEAP_INSERT",{value:e.text(n),kind:e.say(t.min?"SIM_MIN_HEAP":"SIM_MAX_HEAP")}));const a=i.size;if(a>=i.capacity())throw new Re("SIM_HEAP_FULL");t.grows&&e.heap.cells(t.arr).push(null),e.heap.setCell(t.arr,a,n),i.size=a+1,e.frame(s.at("elements[size] = elem;"),e.say("SIM_PUT_AT",{value:e.text(n),i:a}),bt(t,[{name:"i",i:a}]));let o=a;for(;o>0;){const l=Math.floor((o-1)/2);if(!i.above(o,l)){e.frame(s.at("while (i > 0"),e.say(t.min?"SIM_NOT_SMALLER":"SIM_NOT_LARGER",{value:i.text(o),parent:i.text(l)}),bt(t,[{name:"i",i:o},{name:"parent",i:l}]));break}const r=i.text(o),c=i.text(l);i.swap(o,l),e.frame(s.at("swap(i, getParent(i));"),e.say("SIM_SIFT_UP",{value:r,parent:c}),bt(t,[{name:"i",i:l}])),o=l}e.frame(s.at("i = getParent(i);")+2,e.say("SIM_END"))}},"remove-top":{args:0,usage:"",run:(e,t)=>{const n=cn(t),s=new bn(e,t);e.heaps.push(t.arr);const i=s.size;if(!i)throw new Re("SIM_HEAP_EMPTY");const a=e.heap.cell(t.arr,0),o=t.min?"min":"max";e.frame(n.at(`E ${o} = elements[0];`),e.say("SIM_TOP",{value:e.text(a)}),bt(t,[{name:"0",i:0}])),e.heap.setCell(t.arr,0,e.heap.cell(t.arr,i-1)),e.frame(n.at("elements[0] = elements[size - 1];"),e.say("SIM_LAST_TO_ROOT",{value:s.text(0)}),bt(t,[{name:"size - 1",i:i-1}])),e.heap.setCell(t.arr,i-1,null),s.size=i-1,e.frame(n.at("elements[--size] = null;"),e.say("SIM_SHRINK",{n:i-1})),zn(e,s,n,0,i-1,null),e.emitted.push(e.text(a)),e.frame(n.at(`return ${o};`),e.say("SIM_RETURN",{value:e.text(a)}))}},"build-heap":{args:0,usage:"",run:(e,t)=>{const n=cn(t),s=new bn(e,t);e.heaps.push(t.arr);const i=s.size;e.frame(n.at("public void buildHeap()"),e.say(t.min?"SIM_BUILD_MIN_HEAP":"SIM_BUILD_HEAP"));for(let a=Math.floor(i/2)-1;a>=0;a--)e.frame(n.at("adjust(i, size);"),e.say("SIM_ADJUST",{i:a,n:i}),bt(t,[{name:"i",i:a}])),zn(e,s,n,a,i,null);e.frame(n.at("adjust(i, size);")+1,e.say("SIM_END"))}},"heap-sort":{args:0,usage:"",run:(e,t)=>{const n=cn(t),s=new bn(e,t);e.heaps.push(t.arr);const i=s.size;e.frame(n.at("buildHeap();"),e.say("SIM_BUILD_HEAP"));for(let a=Math.floor(i/2)-1;a>=0;a--)zn(e,s,n,a,i,null);for(let a=i;a>1;a--){const o=s.text(0);s.swap(0,a-1),e.frame(n.at("swap(0, i-1);"),e.say("SIM_TO_END",{value:o,i:a-1}),{...bt(t,[{name:"i-1",i:a-1}]),ranges:[[{id:t.arr},{lo:a-1,hi:i-1,label:e.say("SIM_SORTED")}]]}),zn(e,s,n,0,a-1,a-1)}e.frame(n.lines.length,e.say("SIM_END"),{ranges:[[{id:t.arr},{lo:0,hi:i-1,label:e.say("SIM_SORTED")}]]})}},peek:{args:0,usage:"",run:(e,t)=>{const n=new bn(e,t);if(e.heaps.push(t.arr),!n.size)throw new Re("SIM_HEAP_EMPTY");e.emitted.push(n.text(0)),e.frame(cn(t).at("elements[0];"),e.say("SIM_PEEK",{value:n.text(0)}),bt(t,[{name:"0",i:0}]))}}},lo={add:"insert",offer:"insert",heappush:"insert","remove-max":"remove-top","remove-min":"remove-top",removemax:"remove-top",removemin:"remove-top","extract-max":"remove-top","extract-min":"remove-top",poll:"remove-top",heappop:"remove-top",heapify:"build-heap",buildheap:"build-heap",heapsort:"heap-sort",top:"peek"},co=["element","elem","info","data","value","val","item","key","content"],hs=/^(succ|next|link|nxt|successor)$/i,ds=/^(pred|prev|previous|back)$/i,sn=e=>e&&Array.isArray(e.f)?e.f:[];function $i(e,t,n,s){const i=e.heap,a=y=>{const x=sn(y).filter(g=>g[2]===y.c||G(g[1])&&i.has(g[1].r)&&i.get(g[1].r).c===y.c||hs.test(g[0])||ds.test(g[0])),S=x.find(g=>hs.test(g[0]))?.[0]??x.filter(g=>!ds.test(g[0])&&!/^parent$/i.test(g[0]))[0]?.[0];if(!S)return null;const I=x.find(g=>ds.test(g[0]))?.[0]??null,k=sn(y),E=co.map(g=>k.find(T=>T[0].toLowerCase()===g)?.[0]).find(Boolean)??k.find(g=>g[0]!==S&&g[0]!==I)?.[0];return E?{next:S,prev:I,elem:E}:null},o=y=>({c:y.c,f:sn(y).map(x=>[x[0],null,x[2]])});if(t===null||!G(t)||!i.has(t.r))return null;const l=i.get(t.r);if(l.k!=="obj")return null;const r=a(l),c=sn(l).find(y=>/^(first|head|front|top|start)$/i.test(y[0]));if(c&&!r?.prev&&!(r&&sn(l).some(y=>hs.test(y[0])))){const y=sn(l).find(k=>/^(last|tail|rear|end)$/i.test(k[0]))?.[0]??null,x=G(c[1])&&i.has(c[1].r)?i.get(c[1].r):null,S=x?a(x):null;if(x&&!S)return null;const I=S?S.prev!==null:y!==null;return s&&!I?null:{holder:t.r,first:c[0],last:y,next:S?.next??"succ",prev:S?S.prev:I?"pred":null,elem:S?.elem??"element",template:x?o(x):I?{c:"DLLNode",f:[["element",null,"E"],["pred",null,"DLLNode"],["succ",null,"DLLNode"]]}:{c:"SLLNode",f:[["element",null,"E"],["succ",null,"SLLNode"]]}}}if(!r||s&&!r.prev)return null;let u=t.r;const h=new Set([u]);for(let y=i.field(u,r.next);G(y)&&i.has(y.r)&&!h.has(y.r);y=i.field(y.r,r.next))h.add(y.r),u=y.r;return{holder:i.add({k:"obj",c:r.prev?"DLL":"SLL",f:[["first",t,l.c],...r.prev?[["last",{r:u},l.c]]:[]]}),first:"first",last:r.prev?"last":null,next:r.next,prev:r.prev,elem:r.elem,template:o(l)}}class uo{constructor(t,n){this.r=t,this.s=n}r;s;get first(){return this.r.heap.field(this.s.holder,this.s.first)}set first(t){this.r.heap.setField(this.s.holder,this.s.first,t)}get last(){return this.s.last?this.r.heap.field(this.s.holder,this.s.last):null}set last(t){this.s.last&&this.r.heap.setField(this.s.holder,this.s.last,t)}succ(t){return G(t)?this.r.heap.field(t.r,this.s.next):null}setSucc(t,n){if(!G(t))throw new Re("SIM_NULL_POINTER");this.r.heap.setField(t.r,this.s.next,n)}pred(t){return G(t)&&this.s.prev?this.r.heap.field(t.r,this.s.prev):null}setPred(t,n){if(!G(t))throw new Re("SIM_NULL_POINTER");this.s.prev&&this.r.heap.setField(t.r,this.s.prev,n)}elem(t){return G(t)?this.r.heap.field(t.r,this.s.elem):null}setElem(t,n){G(t)&&this.r.heap.setField(t.r,this.s.elem,n)}text(t){return G(t)?this.r.text(this.elem(t)):"null"}same(t,n){return t===null&&n===null||G(t)&&G(n)&&t.r===n.r}make(t,n,s){const i=this.s.template.f.map(([a,,o])=>[a,a===this.s.elem?t:a===this.s.next?s:a===this.s.prev?n:null,o]);return{r:this.r.heap.add({k:"obj",c:this.s.template.c,f:i})}}marks(t){return{nodes:Object.entries(t).filter(([,n])=>G(n)).map(([n,s])=>({name:n,v:s}))}}}const Tn=`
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
}`,fs=`
public void insertFirst(E o) {
    SLLNode<E> ins = new SLLNode<E>(o, null);
    ins.succ = first;
    first = ins;
}`,Ze={insertFirst:oe(fs),insertLast:oe(`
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
${fs}`),insertAfter:oe(`
// list.insertAfter(o, list.find(target))
public void insertAfter(E o, SLLNode<E> node) {
    if (node != null) {
        SLLNode<E> ins = new SLLNode<E>(o, node.succ);
        node.succ = ins;
    } else {
        System.out.println("Dadenot jazol e null");
    }
}
${Tn}`),insertBefore:oe(`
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
${fs}
${Tn}`),delete:oe(`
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
${Tn}`),find:oe(Tn),mirror:oe(`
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
}`)},ps=Tn.replace(/SLLNode/g,"DLLNode"),ms=`
public void insertFirst(E o) {
    DLLNode<E> ins = new DLLNode<E>(o, null, first);
    if (first == null)
        last = ins;
    else
        first.pred = ins;
    first = ins;
}`,Ai=`
public void insertLast(E o) {
    if (first == null)
        insertFirst(o);
    else {
        DLLNode<E> ins = new DLLNode<E>(o, last, null);
        last.succ = ins;
        last = ins;
    }
}`,ho=`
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
}`,fo=`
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
}`,Je={insertFirst:oe(ms),insertLast:oe(`${Ai}
${ms}`),insertAfter:oe(`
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
${Ai}
${ps}`),insertBefore:oe(`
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
${ms}
${ps}`),delete:oe(`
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
${ho}
${fo}
${ps}`),mirror:oe(`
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
}`)};function en(e,t,n){const s=e.r,i=t.at("find(E o)"),a=r=>t.at(r,i),o=s.text(n);if(e.first===null)return s.frame(a('System.out.println("Listata e prazna");'),s.say("SIM_EMPTY")),null;let l=e.first;for(s.frame(a("SLLNode<E> tmp = first;".replace("SLLNode",t.lines[i-1].includes("DLLNode")?"DLLNode":"SLLNode")),s.say("SIM_FIND",{value:o}),e.marks({tmp:l}));!Nt(s.heap,e.elem(l),n)&&e.succ(l)!==null;)l=e.succ(l),s.frame(a("tmp = tmp.succ;"),s.say("SIM_WALK",{value:e.text(l)}),e.marks({tmp:l}));return Nt(s.heap,e.elem(l),n)?(s.frame(a("return tmp;"),s.say("SIM_FIND_OK",{value:o}),e.marks({tmp:l})),l):(s.frame(a('System.out.println("Elementot ne postoi vo listata");'),s.say("SIM_FIND_NO",{value:o}),e.marks({tmp:l})),null)}function gs(e,t,n){const s=e.r,i=t.at("public void insertFirst(E o)"),a=l=>t.at(l,i),o=e.make(n,null,null);s.frame(a("SLLNode<E> ins = new SLLNode<E>(o, null);"),s.say("SIM_NEW_NODE",{value:s.text(n)}),e.marks({ins:o})),e.setSucc(o,e.first),s.frame(a("ins.succ = first;"),s.say("SIM_SET",{what:"ins.succ",to:e.text(e.first)}),e.marks({ins:o})),e.first=o,s.frame(a("first = ins;"),s.say("SIM_SET",{what:"first",to:e.text(o)}),e.marks({ins:o}))}function Rs(e,t,n){const s=e.r,i=t.at("public void insertFirst(E o)"),a=l=>t.at(l,i),o=e.make(n,null,e.first);s.frame(a("DLLNode<E> ins = new DLLNode<E>(o, null, first);"),s.say("SIM_NEW_NODE",{value:s.text(n)}),e.marks({ins:o})),e.first===null?(e.last=o,s.frame(a("last = ins;"),s.say("SIM_SET",{what:"last",to:e.text(o)}),e.marks({ins:o}))):(e.setPred(e.first,o),s.frame(a("first.pred = ins;"),s.say("SIM_SET",{what:"first.pred",to:e.text(o)}),e.marks({ins:o}))),e.first=o,s.frame(a("first = ins;"),s.say("SIM_SET",{what:"first",to:e.text(o)}),e.marks({ins:o}))}function zi(e,t,n){const s=e.r,i=t.at("public void insertLast(E o)"),a=l=>t.at(l,i);if(e.first===null)return s.frame(a("insertFirst(o);"),s.say("SIM_EMPTY")),Rs(e,t,n);const o=e.make(n,e.last,null);s.frame(a("DLLNode<E> ins = new DLLNode<E>(o, last, null);"),s.say("SIM_NEW_NODE",{value:s.text(n)}),e.marks({ins:o})),e.setSucc(e.last,o),s.frame(a("last.succ = ins;"),s.say("SIM_SET",{what:"last.succ",to:e.text(o)}),e.marks({ins:o})),e.last=o,s.frame(a("last = ins;"),s.say("SIM_SET",{what:"last",to:e.text(o)}),e.marks({ins:o}))}function _a(e,t){const n=e.r,s=t.at("public E deleteFirst()"),i=o=>t.at(o,s),a=e.first;e.first=e.succ(e.first),n.frame(i("first = first.succ;"),n.say("SIM_SET",{what:"first",to:e.text(e.first)}),e.marks({tmp:a})),e.first!==null?(e.setPred(e.first,null),n.frame(i("if (first != null) first.pred = null;"),n.say("SIM_SET",{what:"first.pred",to:"null"}),e.marks({tmp:a}))):(e.last=null,n.frame(i("last = null;"),n.say("SIM_SET",{what:"last",to:"null"}),e.marks({tmp:a}))),n.emitted.push(e.text(a)),n.frame(i("return tmp.element;"),n.say("SIM_RETURN",{value:e.text(a)}))}function po(e,t){const n=e.r,s=t.at("public E deleteLast()"),i=o=>t.at(o,s);if(e.succ(e.first)===null)return n.frame(i("return deleteFirst();"),n.say("SIM_ONLY_ONE")),_a(e,t);const a=e.last;e.last=e.pred(e.last),n.frame(i("last = last.pred;"),n.say("SIM_SET",{what:"last",to:e.text(e.last)}),e.marks({tmp:a})),e.setSucc(e.last,null),n.frame(i("last.succ = null;"),n.say("SIM_SET",{what:"last.succ",to:"null"}),e.marks({tmp:a})),n.emitted.push(e.text(a)),n.frame(i("return tmp.element;"),n.say("SIM_RETURN",{value:e.text(a)}))}const nt=(e,t,n,s,i)=>({code:t,args:n,usage:s,doubly:e,run:(a,o,l)=>i(new uo(a,o),l)}),Gs={"insert-first":nt(!1,Ze.insertFirst,1,"value",(e,[t])=>{e.r.frame(1,e.r.say("SIM_BEGIN")),gs(e,Ze.insertFirst,t),e.r.frame(Ze.insertFirst.lines.length,e.r.say("SIM_END"))}),"insert-last":nt(!1,Ze.insertLast,1,"value",(e,[t])=>{const{r:n}=e,s=Ze.insertLast;if(n.frame(1,n.say("SIM_BEGIN")),e.first!==null){let i=e.first;for(n.frame(s.at("SLLNode<E> tmp = first;"),n.say("SIM_WALK",{value:e.text(i)}),e.marks({tmp:i}));e.succ(i)!==null;)i=e.succ(i),n.frame(s.at("tmp = tmp.succ;"),n.say("SIM_WALK",{value:e.text(i)}),e.marks({tmp:i}));const a=e.make(t,null,null);e.setSucc(i,a),n.frame(s.at("tmp.succ = new SLLNode<E>(o, null);"),n.say("SIM_LINK_NEW",{value:n.text(t),after:e.text(i)}),e.marks({tmp:i}))}else n.frame(s.at("insertFirst(o);"),n.say("SIM_EMPTY")),gs(e,s,t);n.frame(s.at("public void insertFirst")-2,n.say("SIM_END"))}),"insert-after":nt(!1,Ze.insertAfter,2,"value, after",(e,[t,n])=>{const{r:s}=e,i=Ze.insertAfter;s.frame(1,s.say("SIM_BEGIN"));const a=en(e,i,n);if(a===null){s.frame(i.at('System.out.println("Dadenot jazol e null");'),s.say("SIM_NULL_NODE"));return}const o=e.make(t,null,e.succ(a));s.frame(i.at("SLLNode<E> ins = new SLLNode<E>(o, node.succ);"),s.say("SIM_NEW_NODE_BEFORE",{value:s.text(t),to:e.text(e.succ(a))}),e.marks({node:a,ins:o})),e.setSucc(a,o),s.frame(i.at("node.succ = ins;"),s.say("SIM_SET",{what:"node.succ",to:e.text(o)}),e.marks({node:a,ins:o})),s.frame(i.at("public SLLNode<E> find")-2,s.say("SIM_END"))}),"insert-before":nt(!1,Ze.insertBefore,2,"value, before",(e,[t,n])=>{const{r:s}=e,i=Ze.insertBefore;s.frame(1,s.say("SIM_BEGIN"));const a=en(e,i,n);if(e.first===null)return;if(a===null){s.frame(i.at('System.out.println("Elementot ne postoi vo listata");'),s.say("SIM_FIND_NO",{value:s.text(n)}));return}let o=e.first;if(s.frame(i.at("SLLNode<E> tmp = first;"),s.say("SIM_WALK",{value:e.text(o)}),e.marks({tmp:o,before:a})),e.same(e.first,a)){s.frame(i.at("this.insertFirst(o);"),s.say("SIM_BEFORE_FIRST"),e.marks({before:a})),gs(e,i,t),s.frame(i.at("return;"),s.say("SIM_END"));return}for(;!e.same(e.succ(o),a)&&e.succ(o)!==null;)o=e.succ(o),s.frame(i.at("tmp = tmp.succ;"),s.say("SIM_WALK",{value:e.text(o)}),e.marks({tmp:o,before:a}));const l=e.make(t,null,a);e.setSucc(o,l),s.frame(i.at("tmp.succ = new SLLNode<E>(o, before);"),s.say("SIM_LINK_NEW",{value:s.text(t),after:e.text(o)}),e.marks({tmp:o,before:a})),s.frame(i.at("public void insertFirst")-2,s.say("SIM_END"))}),delete:nt(!1,Ze.delete,1,"value",(e,[t])=>{const{r:n}=e,s=Ze.delete;n.frame(1,n.say("SIM_BEGIN"));const i=en(e,s,t);if(e.first===null)return;let a=e.first;if(n.frame(s.at("SLLNode<E> tmp = first;"),n.say("SIM_WALK",{value:e.text(a)}),e.marks({tmp:a,node:i})),e.same(e.first,i)){n.frame(s.at("return this.deleteFirst();"),n.say("SIM_DELETE_FIRST"),e.marks({node:i}));const o=s.at("public E deleteFirst()"),l=e.first;e.first=e.succ(e.first),n.frame(s.at("first = first.succ;",o),n.say("SIM_SET",{what:"first",to:e.text(e.first)}),e.marks({tmp:l})),n.emitted.push(e.text(l)),n.frame(s.at("return tmp.element;",o),n.say("SIM_RETURN",{value:e.text(l)}));return}for(;!e.same(e.succ(a),i)&&e.succ(e.succ(a))!==null;)a=e.succ(a),n.frame(s.at("tmp = tmp.succ;"),n.say("SIM_WALK",{value:e.text(a)}),e.marks({tmp:a,node:i}));i!==null&&e.same(e.succ(a),i)?(e.setSucc(a,e.succ(e.succ(a))),n.frame(s.at("tmp.succ = tmp.succ.succ;"),n.say("SIM_UNLINK",{value:e.text(i),after:e.text(a)}),e.marks({tmp:a,node:i})),n.emitted.push(e.text(i)),n.frame(s.at("return node.element;"),n.say("SIM_RETURN",{value:e.text(i)}))):n.frame(s.at('System.out.println("Elementot ne postoi vo listata");'),n.say("SIM_FIND_NO",{value:n.text(t)}),e.marks({tmp:a}))}),find:nt(!1,Ze.find,1,"value",(e,[t])=>{e.r.frame(1,e.r.say("SIM_BEGIN"));const n=en(e,Ze.find,t);e.r.emitted.push(n===null?"null":e.text(n))}),mirror:nt(!1,Ze.mirror,0,"",e=>{const{r:t}=e,n=Ze.mirror;if(t.frame(1,t.say("SIM_BEGIN")),e.first===null)return t.frame(n.at("if (first != null)"),t.say("SIM_EMPTY"));let s=e.first,i=null,a=null;for(t.frame(n.at("SLLNode<E> newsucc = null;"),t.say("SIM_MIRROR"),e.marks({tmp:s}));s!==null;)a=e.succ(s),t.frame(n.at("next = tmp.succ;"),t.say("SIM_SET",{what:"next",to:e.text(a)}),e.marks({tmp:s,newsucc:i,next:a})),e.setSucc(s,i),t.frame(n.at("tmp.succ = newsucc;"),t.say("SIM_SET",{what:"tmp.succ",to:e.text(i)}),e.marks({tmp:s,newsucc:i,next:a})),i=s,s=a,t.frame(n.at("tmp = next;"),t.say("SIM_MIRROR_STEP"),e.marks({tmp:s,newsucc:i}));e.first=i,t.frame(n.at("first = newsucc;"),t.say("SIM_SET",{what:"first",to:e.text(i)}),e.marks({newsucc:i}))})},Ws={"insert-first":nt(!0,Je.insertFirst,1,"value",(e,[t])=>{e.r.frame(1,e.r.say("SIM_BEGIN")),Rs(e,Je.insertFirst,t)}),"insert-last":nt(!0,Je.insertLast,1,"value",(e,[t])=>{e.r.frame(1,e.r.say("SIM_BEGIN")),zi(e,Je.insertLast,t)}),"insert-after":nt(!0,Je.insertAfter,2,"value, after",(e,[t,n])=>{const{r:s}=e,i=Je.insertAfter;s.frame(1,s.say("SIM_BEGIN"));const a=en(e,i,n);if(a===null)throw new Re("SIM_FIND_NO",{value:s.text(n)});if(e.same(a,e.last))return s.frame(i.at("insertLast(o);"),s.say("SIM_AFTER_LAST"),e.marks({after:a})),zi(e,i,t);const o=e.make(t,a,e.succ(a));s.frame(i.at("DLLNode<E> ins = new DLLNode<E>(o, after, after.succ);"),s.say("SIM_NEW_NODE_BETWEEN",{value:s.text(t),a:e.text(a),b:e.text(e.succ(a))}),e.marks({after:a,ins:o})),e.setPred(e.succ(a),o),s.frame(i.at("after.succ.pred = ins;"),s.say("SIM_SET",{what:"after.succ.pred",to:e.text(o)}),e.marks({after:a,ins:o})),e.setSucc(a,o),s.frame(i.at("after.succ = ins;"),s.say("SIM_SET",{what:"after.succ",to:e.text(o)}),e.marks({after:a,ins:o}))}),"insert-before":nt(!0,Je.insertBefore,2,"value, before",(e,[t,n])=>{const{r:s}=e,i=Je.insertBefore;s.frame(1,s.say("SIM_BEGIN"));const a=en(e,i,n);if(a===null)throw new Re("SIM_FIND_NO",{value:s.text(n)});if(e.same(a,e.first))return s.frame(i.at("insertFirst(o);"),s.say("SIM_BEFORE_FIRST"),e.marks({before:a})),Rs(e,i,t);const o=e.make(t,e.pred(a),a);s.frame(i.at("DLLNode<E> ins = new DLLNode<E>(o, before.pred, before);"),s.say("SIM_NEW_NODE_BETWEEN",{value:s.text(t),a:e.text(e.pred(a)),b:e.text(a)}),e.marks({before:a,ins:o})),e.setSucc(e.pred(a),o),s.frame(i.at("before.pred.succ = ins;"),s.say("SIM_SET",{what:"before.pred.succ",to:e.text(o)}),e.marks({before:a,ins:o})),e.setPred(a,o),s.frame(i.at("before.pred = ins;"),s.say("SIM_SET",{what:"before.pred",to:e.text(o)}),e.marks({before:a,ins:o}))}),delete:nt(!0,Je.delete,1,"value",(e,[t])=>{const{r:n}=e,s=Je.delete;n.frame(1,n.say("SIM_BEGIN"));const i=en(e,s,t);if(i===null)throw new Re("SIM_FIND_NO",{value:n.text(t)});if(e.same(i,e.first))return n.frame(s.at("return deleteFirst();"),n.say("SIM_DELETE_FIRST"),e.marks({node:i})),_a(e,s);if(e.same(i,e.last))return n.frame(s.at("return deleteLast();"),n.say("SIM_DELETE_LAST"),e.marks({node:i})),po(e,s);e.setSucc(e.pred(i),e.succ(i)),n.frame(s.at("node.pred.succ = node.succ;"),n.say("SIM_SET",{what:"node.pred.succ",to:e.text(e.succ(i))}),e.marks({node:i})),e.setPred(e.succ(i),e.pred(i)),n.frame(s.at("node.succ.pred = node.pred;"),n.say("SIM_SET",{what:"node.succ.pred",to:e.text(e.pred(i))}),e.marks({node:i})),n.emitted.push(e.text(i)),n.frame(s.at("return node.element;"),n.say("SIM_RETURN",{value:e.text(i)}))}),mirror:nt(!0,Je.mirror,0,"",e=>{const{r:t}=e,n=Je.mirror;let s=null,i=e.first;for(t.frame(n.at("DLLNode<E> current = first;"),t.say("SIM_MIRROR"),e.marks({current:i})),e.last=e.first,t.frame(n.at("last = first;"),t.say("SIM_SET",{what:"last",to:e.text(e.first)}),e.marks({current:i}));i!==null;)s=e.pred(i),e.setPred(i,e.succ(i)),e.setSucc(i,s),t.frame(n.at("current.succ = tmp;"),t.say("SIM_SWAP_LINKS",{value:e.text(i)}),e.marks({current:i,tmp:s})),i=e.pred(i),t.frame(n.at("current = current.pred;"),t.say("SIM_WALK",{value:e.text(i)}),e.marks({current:i,tmp:s}));s!==null&&e.pred(s)!==null?(e.first=e.pred(s),t.frame(n.at("first=tmp.pred;"),t.say("SIM_SET",{what:"first",to:e.text(e.first)}),e.marks({tmp:s}))):t.frame(n.at("if(tmp!=null && tmp.pred!=null)"),t.say("SIM_END"))}),"bubble-sort":nt(!0,Je.bubbleSort,0,"",e=>{const{r:t}=e,n=Je.bubbleSort;t.frame(1,t.say("SIM_BEGIN"));let s=!0;for(;s;){s=!1;let i=e.first;for(t.frame(n.at("DLLNode<E> tmp = first;"),t.say("SIM_PASS"),{...e.marks({tmp:i}),watch:[["flipped",s]]});i!==null&&e.succ(i)!==null;){const a=e.succ(i),o=e.text(i),l=e.text(a);if(Ge(t.heap,e.elem(i),e.elem(a))>0){const r=e.elem(i);e.setElem(i,e.elem(a)),e.setElem(a,r),s=!0,t.frame(n.at("tmp.succ.element = temp;"),t.say("SIM_SWAPPED",{a:o,b:l}),{...e.marks({tmp:i,"tmp.succ":a}),watch:[["flipped",s]]})}else t.frame(n.at("if (tmp.element.compareTo"),t.say("SIM_CMP_KEEP",{a:o,b:l}),{...e.marks({tmp:i,"tmp.succ":a}),watch:[["flipped",s]]});i=a}}t.frame(n.lines.length,t.say("SIM_END"))})},Ri={insertfirst:"insert-first",insertlast:"insert-last",insertafter:"insert-after",insertbefore:"insert-before",reverse:"mirror",remove:"delete",search:"find",bubble:"bubble-sort"},Zs=e=>e&&Array.isArray(e.f)?e.f:[],mo=/^(succ|next|link|nxt)$/i,go=["element","elem","info","data","value","val","item","key"];function ka(e,t){if(!G(t)||!e.heap.has(t.r))return null;const n=e.heap.get(t.r),s=Zs(n),i=s.find(o=>mo.test(o[0]))?.[0]??s.find(o=>o[2]===n.c)?.[0];if(!i)return null;const a=go.map(o=>s.find(l=>l[0].toLowerCase()===o)?.[0]).find(Boolean)??s.find(o=>o[0]!==i)?.[0];return a?{c:n.c,f:s.map(o=>[o[0],null,o[2]]),next:i,elem:a}:null}const Ma={c:"SLLNode",f:[["element",null,"E"],["succ",null,"SLLNode"]],next:"succ",elem:"element"};function Rt(e,t,n){const s=e.heap.field(t,n);return ze(s)?Number(s.v):0}function Pt(e,t,n,s){const i=e.heap.field(t,n);e.heap.setField(t,n,{t:ze(i)?i.t:"int",v:String(s)})}function Os(e,t,n,s){return{r:e.heap.add({k:"obj",c:t.c,f:t.f.map(([i,,a])=>[i,i===t.elem?n:i===t.next?s:null,a])})}}const xo=oe(`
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
}`),yo=oe(`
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
}`),vo=oe(`
// java.util.Stack, a Python list or a C++ stack: the top is the last element
stack.push(x);       // x goes after the last element
stack.pop();         // the last element is removed and returned
stack.peek();        // the last element is returned`),Eo=oe(`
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
}`),So=oe(`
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
}`),bo=oe(`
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
}`),Fn=oe(`
// java.util.Queue/Deque, a Python deque or a C++ queue/deque: the front is the first element
queue.add(x);        // enqueue: x goes after the last element
queue.poll();        // dequeue: the first element is removed and returned
queue.peek();        // the first element is returned
deque.addFirst(x);   // enqueue-front: x goes before the first element
deque.pollLast();    // dequeue-rear: the last element is removed and returned`),Oi=`
// reverses the stack with the help of a queue
public static <E> void reverse(Stack<E> stack) {
    Queue<E> queue = new LinkedQueue<E>();
    while (!stack.isEmpty())
        queue.enqueue(stack.pop());
    while (!queue.isEmpty())
        stack.push(queue.dequeue());
}`,Ci=`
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
}`,Di=`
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
}`,Pi=`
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
}`;function _o(e,t){if(!G(t)||!e.heap.has(t.r))return null;const n=e.heap.get(t.r);if(n.k==="coll"||n.k==="arr")return n.k==="coll"&&/^(Stack|ArrayList|list|Vector)$|^(stack|vector)</.test(n.c)?{kind:"list",id:t.r}:null;if(n.k!=="obj")return null;const s=Zs(n),i=s.filter(l=>G(l[1])&&e.heap.has(l[1].r)&&e.heap.get(l[1].r).k==="arr"),a=l=>s.find(r=>l.test(r[0])&&ze(r[1])&&/^(int|Integer|long|short)$/.test(r[1].t))?.[0];if(i.length===1&&!a(/^(front|rear)$/i)){const l=a(/^(depth|size|count|n|length)$/i);if(l)return{kind:"array",id:t.r,elems:i[0][1].r,count:l};const r=a(/^top$/i);if(r)return{kind:"array",id:t.r,elems:i[0][1].r,count:r,topIndex:!0}}const o=s.find(l=>/^(top|head|first)$/i.test(l[0])&&(l[1]===null||G(l[1])));if(o&&(/stack/i.test(n.c)||/^top$/i.test(o[0]))&&!s.some(l=>/^(rear|last|tail)$/i.test(l[0]))){const l=o[1]===null?Ma:ka(e,o[1]);return l?{kind:"linked",id:t.r,top:o[0],size:s.find(r=>/^(size|count|length|n)$/i.test(r[0]))?.[0]??null,node:l}:null}return null}class qt{constructor(t,n){this.r=t,this.s=n}r;s;size(){const{r:t,s:n}=this;if(n.kind==="list")return t.heap.cells(n.id).length;if(n.kind==="array")return Rt(t,n.id,n.count)+(n.topIndex?1:0);let s=0;for(let i=t.heap.field(n.id,n.top);G(i)&&s<1e4;i=t.heap.field(i.r,n.node.next))s++;return s}peek(){const{r:t,s:n}=this;if(!this.size())throw new Re("SIM_EMPTY_STACK");if(n.kind==="list")return t.heap.cells(n.id).at(-1)??null;if(n.kind==="array")return t.heap.cell(n.elems,this.size()-1);const s=t.heap.field(n.id,n.top);return t.heap.field(s.r,n.node.elem)}push(t){const{r:n,s}=this;if(s.kind==="list")n.heap.cells(s.id).push(t),n.heap.get(s.id).n=n.heap.cells(s.id).length;else if(s.kind==="array"){const i=this.size();if(i>=n.heap.cells(s.elems).length)throw new Re("SIM_FULL");n.heap.setCell(s.elems,i,t),Pt(n,s.id,s.count,Rt(n,s.id,s.count)+1)}else n.heap.setField(s.id,s.top,Os(n,s.node,t,n.heap.field(s.id,s.top))),s.size&&Pt(n,s.id,s.size,Rt(n,s.id,s.size)+1)}pop(){const{r:t,s:n}=this,s=this.peek();if(n.kind==="list")t.heap.cells(n.id).pop(),t.heap.get(n.id).n=t.heap.cells(n.id).length;else if(n.kind==="array")Pt(t,n.id,n.count,Rt(t,n.id,n.count)-1),t.heap.setCell(n.elems,this.size(),null);else{const i=t.heap.field(n.id,n.top);n.size&&Pt(t,n.id,n.size,Rt(t,n.id,n.size)-1),t.heap.setField(n.id,n.top,t.heap.field(i.r,n.node.next))}return s}topNode(){return this.s.kind==="linked"?this.r.heap.field(this.s.id,this.s.top):null}clear(){for(;this.size();)this.pop()}}const an=e=>e.kind==="array"?xo:e.kind==="linked"?yo:vo,xs=e=>({t:"char",v:e}),un=e=>Number.isInteger(e)?e.toFixed(1):String(e),ji=e=>({t:"Double",v:un(e)});function ys(e){if(!ze(e))throw new Re("SIM_NEEDS_TEXT");return e.v}const Ys={push:{args:1,usage:"value",code:an,run:(e,t,[n])=>{const s=an(t),i=new qt(e,t);e.frame(1,e.say("SIM_PUSH",{value:e.text(n)}),{nodes:t.kind==="linked"&&i.topNode()?[{name:"top",v:i.topNode()}]:[]}),i.push(n),e.frame(t.kind==="array"?s.at("elems[depth++] = x;"):t.kind==="linked"?s.at("top = new SLLNode<E>(x, top);"):s.at("stack.push(x);"),e.say("SIM_PUSHED",{value:e.text(n),n:i.size()}),{nodes:t.kind==="linked"?[{name:"top",v:i.topNode()}]:[]})}},pop:{args:0,usage:"",code:an,run:(e,t)=>{const n=an(t),s=new qt(e,t);if(e.frame(t.kind==="list"?n.at("stack.pop();"):n.at("public E pop()"),e.say("SIM_POP"),{nodes:t.kind==="linked"&&s.topNode()?[{name:"top",v:s.topNode()}]:[]}),!s.size()){e.frame(t.kind==="list"?n.at("stack.pop();"):n.at("throw new NoSuchElementException();"),e.say("SIM_EMPTY_STACK"));return}const i=s.pop();e.emitted.push(e.text(i)),e.frame(t.kind==="array"?n.at("elems[depth] = null;"):t.kind==="linked"?n.at("top = top.succ;"):n.at("stack.pop();"),e.say("SIM_POPPED",{value:e.text(i),n:s.size()}),{nodes:t.kind==="linked"&&s.topNode()?[{name:"top",v:s.topNode()}]:[]})}},peek:{args:0,usage:"",code:an,run:(e,t)=>{const n=an(t),s=new qt(e,t);if(!s.size()){e.frame(t.kind==="list"?n.at("stack.peek();"):n.at("throw new NoSuchElementException();",n.at("public E peek()")),e.say("SIM_EMPTY_STACK"));return}const i=s.peek();e.emitted.push(e.text(i)),e.frame(t.kind==="array"?n.at("return elems[depth - 1];"):t.kind==="linked"?n.at("return top.element;"):n.at("stack.peek();"),e.say("SIM_PEEK",{value:e.text(i)}),{nodes:t.kind==="linked"?[{name:"top",v:s.topNode()}]:[]})}},reverse:{args:0,usage:"",code:()=>oe(Oi),run:(e,t)=>{const n=oe(Oi),s=new qt(e,t),i=e.heap.add({k:"coll",c:"LinkedQueue",n:0,e:[]});e.set("queue",{r:i});const a=()=>e.heap.cells(i);for(e.frame(n.at("Queue<E> queue = new LinkedQueue<E>();"),e.say("SIM_REVERSE_STACK"));s.size();){const o=s.pop();a().push(o),e.heap.get(i).n=a().length,e.frame(n.at("queue.enqueue(stack.pop());"),e.say("SIM_STACK_TO_QUEUE",{value:e.text(o)}))}for(;a().length;){const o=a().shift();e.heap.get(i).n=a().length,s.push(o),e.frame(n.at("stack.push(queue.dequeue());"),e.say("SIM_QUEUE_TO_STACK",{value:e.text(o)}))}e.unset("queue"),e.frame(n.lines.length,e.say("SIM_END"))}},"evaluate-postfix":{args:1,usage:'"3 4 + 2 *"',code:()=>oe(Ci),run:(e,t,[n])=>{const s=oe(Ci),i=ys(n),a=new qt(e,t),o=a.size()>0;a.clear(),e.frame(s.at("LinkedStack<Double> stack"),e.say(o?"SIM_STACK_EMPTIED":"SIM_POSTFIX",{expr:i}),{watch:[["izraz",i]]});const l=u=>({watch:[["izraz",`${i.slice(0,u)}⟦${i[u]??""}⟧${i.slice(u+1)}`]]}),r=u=>Number(e.text(u));for(let u=0;u<i.length;u++){const h=i[u];if(h===" ")continue;if(/\d/.test(h)){a.push(ji(Number(h))),e.frame(s.at("stack.push((double) c - '0');"),e.say("SIM_PUSH_NUMBER",{value:h}),l(u));continue}if(a.size()<2){e.emitted.push("null"),e.frame(s.at('System.out.println("Nevaliden vlez - nedostasuva operand'),e.say("SIM_MISSING_OPERAND",{i:u}),l(u));return}const f=a.pop(),y=a.pop(),x=r(y),S=r(f),I=h==="+"?x+S:h==="*"||h==="x"?x*S:h==="-"?x-S:h==="/"?x/S:NaN;if(e.frame(s.at("Double pretposleden_broj = stack.pop();"),e.say("SIM_POP_TWO",{a:un(x),b:un(S),op:h}),l(u)),Number.isNaN(I)){e.frame(s.at("switch (c) {"),e.say("SIM_UNKNOWN_OP",{op:h}),l(u));continue}a.push(ji(I));const k=h==="+"?"case '+':":h==="*"?"case '*':":h==="x"?"case 'x':":h==="-"?"case '-':":"case '/':";e.frame(s.at(k)+1,e.say("SIM_PUSH_RESULT",{a:un(x),b:un(S),op:h,value:un(I)}),l(u))}if(a.size()!==1){e.emitted.push("null"),e.frame(s.at('System.out.println("Nevaliden vlez - nedostasuva operator");'),e.say("SIM_MISSING_OPERATOR"));return}const c=a.pop();e.emitted.push(e.text(c)),e.frame(s.at("r = stack.pop();"),e.say("SIM_POSTFIX_RESULT",{value:e.text(c)}))}},"check-brackets":{args:1,usage:'"(a+b)*[c]"',code:()=>oe(Di),run:(e,t,[n])=>{const s=oe(Di),i=ys(n),a=new qt(e,t);a.clear();const o=c=>({watch:[["izraz",`${i.slice(0,c)}⟦${i[c]??""}⟧${i.slice(c+1)}`]]});e.frame(s.at("LinkedStack<Character> stack"),e.say("SIM_BRACKETS",{expr:i}),{watch:[["izraz",i]]});const l={")":"(","]":"[","}":"{"};for(let c=0;c<i.length;c++){const u=i[c];if(u!==" "){if("({[".includes(u))a.push(xs(u)),e.frame(s.at("stack.push(c);"),e.say("SIM_PUSH_BRACKET",{value:u}),o(c));else if(")}]".includes(u)){if(!a.size()){e.emitted.push("false"),e.frame(s.at("if (stack.isEmpty()) return false;"),e.say("SIM_BRACKET_NO_OPEN",{value:u}),o(c));return}const h=e.text(a.pop());if(h!==l[u]){e.emitted.push("false"),e.frame(s.at("return false;",s.at("char t = stack.pop();")),e.say("SIM_BRACKET_MISMATCH",{a:h,b:u}),o(c));return}e.frame(s.at("char t = stack.pop();"),e.say("SIM_BRACKET_MATCH",{a:h,b:u}),o(c))}}}const r=a.size()===0;e.emitted.push(String(r)),e.frame(s.at("return stack.isEmpty();"),e.say(r?"SIM_BRACKETS_OK":"SIM_BRACKETS_OPEN",{n:a.size()}))}},"infix-to-postfix":{args:1,usage:'"(a+b)*c"',code:()=>oe(Pi),run:(e,t,[n])=>{const s=oe(Pi),i=ys(n),a=new qt(e,t);a.clear();const o=u=>"+-".includes(u)?1:"*/x".includes(u)?2:u==="^"?3:0;let l="";const r=()=>{e.emitted.length=0,e.emitted.push(...l.split(""))},c=u=>({watch:[["izraz",`${i.slice(0,u)}⟦${i[u]??""}⟧${i.slice(u+1)}`],["postfix",l||'""']]});e.frame(s.at("LinkedStack<Character> stack"),e.say("SIM_INFIX",{expr:i}),c(-1));for(let u=0;u<i.length;u++){const h=i[u];if(h!==" ")if(/[\p{L}\p{N}]/u.test(h))l+=h,r(),e.frame(s.at("postfix += c;"),e.say("SIM_OPERAND_OUT",{value:h}),c(u));else if(h==="(")a.push(xs(h)),e.frame(s.at("stack.push(c);"),e.say("SIM_PUSH_BRACKET",{value:h}),c(u));else if(h===")"){for(;a.size()&&e.text(a.peek())!=="(";)l+=e.text(a.pop()),r(),e.frame(s.at("postfix += stack.pop();"),e.say("SIM_OPERATOR_OUT",{value:l.at(-1)}),c(u));a.size()&&a.pop(),e.frame(s.at("stack.pop();",s.at("} else if (c == ')') {")),e.say("SIM_DROP_BRACKET"),c(u))}else{for(;a.size()&&o(e.text(a.peek()))>=o(h);){const f=e.text(a.pop());l+=f,r(),e.frame(s.at("postfix += stack.pop();",s.at("priority(stack.peek()) >= priority(c)")-1),e.say("SIM_PRIORITY_OUT",{value:f,op:h}),c(u))}a.push(xs(h)),e.frame(s.at("stack.push(c);",s.at("priority(stack.peek()) >= priority(c)")),e.say("SIM_PUSH_OPERATOR",{value:h}),c(u))}}for(;a.size();)l+=e.text(a.pop()),r(),e.frame(s.at("postfix += stack.pop();",s.at("while (!stack.isEmpty())",s.at("stack.push(c);",s.at("priority(stack.peek()) >= priority(c)")))),e.say("SIM_OPERATOR_OUT",{value:l.at(-1)}),c(i.length));e.frame(s.at("return postfix;"),e.say("SIM_POSTFIX_DONE",{value:l}),c(i.length))}}};function ko(e,t){if(!G(t)||!e.heap.has(t.r))return null;const n=e.heap.get(t.r);if(n.k==="coll")return/Deque|^LinkedList$|^deque$|^deque<|^queue<|Queue$|^list$|^ArrayList$/.test(n.c)&&!/^Priority/.test(n.c)?{kind:"list",id:t.r,deque:/Deque|^LinkedList$|^deque/.test(n.c)}:null;if(n.k!=="obj")return null;const s=Zs(n),i=h=>s.find(f=>h.test(f[0]))?.[0],a=h=>s.find(f=>h.test(f[0])&&ze(f[1]))?.[0],o=s.filter(h=>G(h[1])&&e.heap.has(h[1].r)&&e.heap.get(h[1].r).k==="arr"),l=a(/^front$/i),r=a(/^rear$/i);if(o.length===1&&l&&r)return{kind:"array",id:t.r,elems:o[0][1].r,front:l,rear:r,length:a(/^(length|size|count|n)$/i)??null};const c=s.find(h=>/^(front|head|first)$/i.test(h[0])&&(h[1]===null||G(h[1]))),u=s.find(h=>/^(rear|tail|last)$/i.test(h[0])&&(h[1]===null||G(h[1])));if(c&&u&&(/queue/i.test(n.c)||/^front$/i.test(c[0]))){const h=c[1]===null?Ma:ka(e,c[1]);return!h||i(/^(pred|prev)$/i)?null:{kind:/priority/i.test(n.c)?"priority":"linked",id:t.r,front:c[0],rear:u[0],length:a(/^(length|size|count|n)$/i)??null,node:h}}return null}const Ht=e=>e.kind==="array"?Eo:e.kind==="linked"?So:e.kind==="priority"?bo:Fn;function Pe(e,t,n={}){if(t.kind!=="linked"&&t.kind!=="priority")return{nodes:[]};const s={front:e.heap.field(t.id,t.front),rear:e.heap.field(t.id,t.rear),...n};return{nodes:Object.entries(s).filter(([,i])=>G(i)).map(([i,a])=>({name:i,v:a}))}}function et(e,t){if(t.kind==="list")return e.heap.cells(t.id).length;if(t.length)return Rt(e,t.id,t.length);if(t.kind==="array")return e.heap.cells(t.elems).filter(s=>s!==null).length;let n=0;for(let s=e.heap.field(t.id,t.front);G(s)&&n<1e4;s=e.heap.field(s.r,t.node.next))n++;return n}function _n(e,t,n){t.length&&Pt(e,t.id,t.length,Rt(e,t.id,t.length)+n)}const Xs={enqueue:{args:1,usage:"value",code:Ht,run:(e,t,[n])=>{const s=Ht(t),i=e.text(n);if(t.kind==="list"){e.heap.cells(t.id).push(n),e.heap.get(t.id).n=e.heap.cells(t.id).length,e.frame(s.at("queue.add(x);"),e.say("SIM_ENQUEUED",{value:i,n:et(e,t)}));return}if(t.kind==="array"){const c=e.heap.cells(t.elems).length;if(e.frame(1,e.say("SIM_ENQUEUE",{value:i})),et(e,t)===c){e.frame(s.at("throw new NoSuchElementException();"),e.say("SIM_QUEUE_FULL"));return}const u=Rt(e,t.id,t.rear);e.heap.setCell(t.elems,u,n),Pt(e,t.id,t.rear,u+1),e.frame(s.at("elems[rear++] = x;"),e.say("SIM_PUT_AT",{value:i,i:u})),u+1===c&&(Pt(e,t.id,t.rear,0),e.frame(s.at("if (rear == elems.length) rear = 0;"),e.say("SIM_WRAP",{what:"rear"}))),_n(e,t,1),e.frame(s.at("length++;"),e.say("SIM_ENQUEUED",{value:i,n:et(e,t)}));return}if(t.kind==="linked"){const c=Os(e,t.node,n,null);e.frame(s.at("SLLNode<E> latest"),e.say("SIM_NEW_NODE",{value:i}),Pe(e,t,{latest:c}));const u=e.heap.field(t.id,t.rear);u!==null?(e.heap.setField(u.r,t.node.next,c),e.frame(s.at("rear.succ = latest;"),e.say("SIM_SET",{what:"rear.succ",to:i}),Pe(e,t,{latest:c})),e.heap.setField(t.id,t.rear,c),e.frame(s.at("rear = latest;"),e.say("SIM_SET",{what:"rear",to:i}),Pe(e,t))):(e.heap.setField(t.id,t.front,c),e.heap.setField(t.id,t.rear,c),e.frame(s.at("front = rear = latest;"),e.say("SIM_SET",{what:"front = rear",to:i}),Pe(e,t))),_n(e,t,1),e.frame(s.at("length++;"),e.say("SIM_ENQUEUED",{value:i,n:et(e,t)}),Pe(e,t));return}const a=t.node.next,o=t.node.elem,l=Os(e,t.node,n,null);let r=e.heap.field(t.id,t.front);if(e.frame(s.at("SLLNode<E> latest"),e.say("SIM_NEW_NODE",{value:i}),Pe(e,t,{latest:l,previous:r})),et(e,t)===0||r===null)e.heap.setField(t.id,t.front,l),e.heap.setField(t.id,t.rear,l),e.frame(s.at("front = rear = latest;"),e.say("SIM_SET",{what:"front = rear",to:i}),Pe(e,t));else if(Ge(e.heap,n,e.heap.field(r.r,o))<0)e.heap.setField(l.r,a,r),e.frame(s.at("latest.succ = front;"),e.say("SIM_SMALLEST_FIRST",{value:i}),Pe(e,t,{latest:l})),e.heap.setField(t.id,t.front,l),e.frame(s.at("front = latest;"),e.say("SIM_SET",{what:"front",to:i}),Pe(e,t));else{let c=!0;for(;e.heap.field(r.r,a)!==null;){const u=e.heap.field(r.r,a);if(Ge(e.heap,n,e.heap.field(u.r,o))<0){e.heap.setField(l.r,a,u),e.heap.setField(r.r,a,l),c=!1,e.frame(s.at("previous.succ = latest;"),e.say("SIM_INSERT_BEFORE",{value:i,before:e.text(e.heap.field(u.r,o))}),Pe(e,t,{latest:l,previous:r}));break}r=u,e.frame(s.at("previous = previous.succ;"),e.say("SIM_WALK_PREVIOUS",{value:e.text(e.heap.field(u.r,o))}),Pe(e,t,{latest:l,previous:r}))}c&&(e.heap.setField(e.heap.field(t.id,t.rear).r,a,l),e.heap.setField(t.id,t.rear,l),e.frame(s.at("rear = latest;",s.at("if (is_latest_max){")),e.say("SIM_LARGEST_LAST",{value:i}),Pe(e,t)))}_n(e,t,1),e.frame(s.at("length++;"),e.say("SIM_ENQUEUED",{value:i,n:et(e,t)}),Pe(e,t))}},dequeue:{args:0,usage:"",code:Ht,run:(e,t)=>{const n=Ht(t);if(!et(e,t)){e.frame(t.kind==="list"?n.at("queue.poll();"):n.at("throw new NoSuchElementException();",n.at("dequeue")),e.say("SIM_EMPTY_QUEUE"));return}if(t.kind==="list"){const a=e.heap.cells(t.id).shift();e.heap.get(t.id).n=e.heap.cells(t.id).length,e.emitted.push(e.text(a)),e.frame(n.at("queue.poll();"),e.say("SIM_DEQUEUED",{value:e.text(a),n:et(e,t)}));return}if(t.kind==="array"){const a=e.heap.cells(t.elems).length,o=Rt(e,t.id,t.front),l=e.heap.cell(t.elems,o);e.frame(n.at("E frontmost = elems[front];"),e.say("SIM_FRONTMOST",{value:e.text(l),i:o})),e.heap.setCell(t.elems,o,null),Pt(e,t.id,t.front,o+1),e.frame(n.at("elems[front++] = null;"),e.say("SIM_FREED",{i:o})),o+1===a&&(Pt(e,t.id,t.front,0),e.frame(n.at("if (front == elems.length) front = 0;"),e.say("SIM_WRAP",{what:"front"}))),_n(e,t,-1),e.emitted.push(e.text(l)),e.frame(n.at("return frontmost;"),e.say("SIM_DEQUEUED",{value:e.text(l),n:et(e,t)}));return}const s=e.heap.field(t.id,t.front),i=e.heap.field(s.r,t.node.elem);e.frame(n.at("E frontmost = front.element;"),e.say("SIM_FRONTMOST_NODE",{value:e.text(i)}),Pe(e,t)),e.heap.setField(t.id,t.front,e.heap.field(s.r,t.node.next)),e.frame(n.at("front = front.succ;"),e.say("SIM_SET",{what:"front",to:e.text(e.heap.field(t.id,t.front)===null?null:e.heap.field(e.heap.field(t.id,t.front).r,t.node.elem))}),Pe(e,t)),e.heap.field(t.id,t.front)===null&&(e.heap.setField(t.id,t.rear,null),e.frame(n.at("rear = null;"),e.say("SIM_SET",{what:"rear",to:"null"}),Pe(e,t))),_n(e,t,-1),e.emitted.push(e.text(i)),e.frame(n.at("return frontmost;"),e.say("SIM_DEQUEUED",{value:e.text(i),n:et(e,t)}),Pe(e,t))}},peek:{args:0,usage:"",code:Ht,run:(e,t)=>{const n=Ht(t);if(!et(e,t)){e.frame(t.kind==="list"?n.at("queue.peek();"):n.at("throw new NoSuchElementException();",n.at("peek")),e.say("SIM_EMPTY_QUEUE"));return}const s=t.kind==="list"?e.heap.cells(t.id)[0]:t.kind==="array"?e.heap.cell(t.elems,Rt(e,t.id,t.front)):e.heap.field(e.heap.field(t.id,t.front).r,t.node.elem);e.emitted.push(e.text(s)),e.frame(t.kind==="list"?n.at("queue.peek();"):t.kind==="array"?n.at("return elems[front];"):n.at("return front.element;"),e.say("SIM_PEEK",{value:e.text(s)}),Pe(e,t))}},"enqueue-front":{args:1,usage:"value",deque:!0,code:Ht,run:(e,t,[n])=>{e.heap.cells(t.id).unshift(n),e.heap.get(t.id).n=e.heap.cells(t.id).length,e.frame(Fn.at("deque.addFirst(x);"),e.say("SIM_ENQUEUED_FRONT",{value:e.text(n),n:et(e,t)}))}},"dequeue-rear":{args:0,usage:"",deque:!0,code:Ht,run:(e,t)=>{if(!et(e,t))return e.frame(Fn.at("deque.pollLast();"),e.say("SIM_EMPTY_QUEUE"));const n=e.heap.cells(t.id).pop();e.heap.get(t.id).n=e.heap.cells(t.id).length,e.emitted.push(e.text(n)),e.frame(Fn.at("deque.pollLast();"),e.say("SIM_DEQUEUED",{value:e.text(n),n:et(e,t)}))}}},Mo={append:"push",postfix:"evaluate-postfix",evaluatepostfix:"evaluate-postfix",evalpostfix:"evaluate-postfix",brackets:"check-brackets",checkbrackets:"check-brackets",balanced:"check-brackets",infixtopostfix:"infix-to-postfix",top:"peek"},wo={add:"enqueue",offer:"enqueue",poll:"dequeue",remove:"dequeue",addfirst:"enqueue-front",offerfirst:"enqueue-front",polllast:"dequeue-rear",removelast:"dequeue-rear",front:"peek"},Cs=e=>e&&Array.isArray(e.f)?e.f:[],Io=["info","element","elem","data","value","val","item","key","content"];function Vi(e,t){const n=Cs(t),s=c=>n.find(u=>c.test(u[0]))?.[0],i=Io.map(c=>n.find(u=>u[0].toLowerCase()===c)?.[0]).find(Boolean),a=s(/^left$/i),o=s(/^right$/i);if(a&&o)return{kind:"binary",left:a,right:o,elem:i??n.find(c=>c[0]!==a&&c[0]!==o)?.[0]??"info",height:s(/^(height|h|ht)$/i)??null,parent:s(/^parent$/i)??null};const l=s(/^(first_?child|child|firstson|leftmostchild)$/i),r=s(/^(sibling|next_?sibling|right_?sibling|brother)$/i);return l&&r?{kind:"nary",left:l,right:r,elem:i??"element",height:null,parent:s(/^parent$/i)??null}:null}function Hi(e,t,n){if(!G(t)||!e.heap.has(t.r))return null;const s=e.heap.get(t.r);if(s.k!=="obj")return null;const i=Vi(e,s),a=c=>({c:c.c,f:Cs(c).map(u=>[u[0],null,u[2]])});if(i){if(i.kind!==n)return null;const c=e.heap.add({k:"obj",c:i.kind==="nary"?"SLLTree":i.height?"AVLTree":"BinarySearchTree",f:[["root",t,s.c]]});return{...i,holder:c,root:"root",template:a(s),avl:i.height!==null}}const o=Cs(s).find(c=>/^(root|top|tree)$/i.test(c[0])&&(c[1]===null||G(c[1])));if(!o)return null;if(o[1]===null){const c=/avl/i.test(s.c);return n==="nary"?/sll|tree/i.test(s.c)&&!/binary|avl|btree|bst/i.test(s.c)?{kind:"nary",holder:t.r,root:o[0],left:"firstChild",right:"sibling",elem:"element",height:null,parent:"parent",template:{c:"SLLNode",f:[["parent",null,"SLLNode"],["sibling",null,"SLLNode"],["firstChild",null,"SLLNode"],["element",null,"E"]]},avl:!1}:null:{kind:"binary",holder:t.r,root:o[0],left:"left",right:"right",elem:"info",height:c?"height":null,parent:null,template:c?{c:"AVLNode",f:[["info",null,"E"],["left",null,"AVLNode"],["right",null,"AVLNode"],["height",null,"int"]]}:{c:"BNode",f:[["info",null,"E"],["left",null,"BNode"],["right",null,"BNode"]]},avl:c}}const l=e.heap.get(o[1].r),r=Vi(e,l);return!r||r.kind!==n?null:{...r,holder:t.r,root:o[0],template:a(l),avl:r.height!==null||/avl/i.test(s.c)}}class Ve{constructor(t,n){this.r=t,this.s=n}r;s;get root(){return this.r.heap.field(this.s.holder,this.s.root)}set root(t){this.r.heap.setField(this.s.holder,this.s.root,t)}left(t){return G(t)?this.r.heap.field(t.r,this.s.left):null}right(t){return G(t)?this.r.heap.field(t.r,this.s.right):null}setLeft(t,n){if(!G(t))throw new Re("SIM_NULL_POINTER");this.r.heap.setField(t.r,this.s.left,n)}setRight(t,n){if(!G(t))throw new Re("SIM_NULL_POINTER");this.r.heap.setField(t.r,this.s.right,n)}info(t){return G(t)?this.r.heap.field(t.r,this.s.elem):null}setInfo(t,n){G(t)&&this.r.heap.setField(t.r,this.s.elem,n)}text(t){return G(t)?this.r.text(this.info(t)):"null"}height(t){if(!G(t)||!this.s.height)return-1;const n=this.r.heap.field(t.r,this.s.height);return ze(n)?Number(n.v):0}setHeight(t,n){G(t)&&this.s.height&&this.r.heap.setField(t.r,this.s.height,{t:"int",v:String(n)})}make(t){const n=this.s.template.f.map(([s,,i])=>[s,s===this.s.elem?t:s===this.s.height?{t:"int",v:"0"}:null,i]);return{r:this.r.heap.add({k:"obj",c:this.s.template.c,f:n})}}rings(t){return{nodes:Object.entries(t).filter(([,n])=>G(n)).map(([n,s])=>({name:n,v:s}))}}same(t,n){return t===null&&n===null||G(t)&&G(n)&&t.r===n.r}}const Wt=oe(`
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
}`),wa=oe(`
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
}`),Bn=oe(`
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
}`),Ui=oe(`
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
}`),Fi=oe(`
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
}`),Rn=oe(`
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
}`),Ut=oe(`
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
}`);function To(e,t){const{r:n}=e,s=Wt,i=n.text(t),a=l=>{if(l===null){const c=e.make(t);return n.frame(s.at("t = new BNode<E>(x, null, null);"),n.say("SIM_TREE_NEW",{value:i}),e.rings({t:c})),c}const r=Ge(n.heap,t,e.info(l));if(r<0){n.frame(s.at("} else if (x.compareTo(t.info) < 0) {"),n.say("SIM_GO_LEFT_OF",{value:i,node:e.text(l)}),e.rings({t:l}));const c=e.left(l);e.setLeft(l,a(c)),e.same(c,e.left(l))||n.frame(s.at("t.left = insert(x, t.left);"),n.say("SIM_SET",{what:`${e.text(l)}.left`,to:e.text(e.left(l))}),e.rings({t:l}))}else if(r>0){n.frame(s.at("} else if (x.compareTo(t.info) > 0) {"),n.say("SIM_GO_RIGHT_OF",{value:i,node:e.text(l)}),e.rings({t:l}));const c=e.right(l);e.setRight(l,a(c)),e.same(c,e.right(l))||n.frame(s.at("t.right = insert(x, t.right);"),n.say("SIM_SET",{what:`${e.text(l)}.right`,to:e.text(e.right(l))}),e.rings({t:l}))}else n.frame(s.at("} else;  // Duplicate; do nothing"),n.say("SIM_DUPLICATE",{value:i}),e.rings({t:l}));return l},o=e.root;n.frame(s.at("root = insert(x, root);"),n.say("SIM_TREE_INSERT",{value:i}),e.rings({root:o})),e.root=a(o),e.same(o,e.root)||n.frame(s.at("root = insert(x, root);"),n.say("SIM_SET",{what:"root",to:e.text(e.root)})),n.frame(s.at("return t;"),n.say("SIM_END"))}function Lo(e,t,n,s){const{r:i}=e;let a=n;for(;G(a);){if(e.left(a)===null)return i.frame(t.at("return t;",s),i.say("SIM_MIN_IS",{value:e.text(a)}),e.rings({min:a})),a;i.frame(t.at("return findMin(t.left);"),i.say("SIM_GO_LEFT_MIN",{node:e.text(a)}),e.rings({t:a})),a=e.left(a)}return null}function No(e,t){const{r:n}=e,s=Wt,i=l=>s.at(l,s.at("private BNode<E> remove(")),a=(l,r)=>{const c=n.text(l);if(r===null)return n.frame(i("return t;   // Item not found"),n.say("SIM_TREE_NOT_FOUND",{value:c})),r;const u=Ge(n.heap,l,e.info(r));if(u<0){n.frame(i("if (x.compareTo(t.info) < 0) {"),n.say("SIM_GO_LEFT_OF",{value:c,node:e.text(r)}),e.rings({t:r}));const h=e.left(r);e.setLeft(r,a(l,h)),e.same(h,e.left(r))||n.frame(i("t.left = remove(x, t.left);"),n.say("SIM_SET",{what:`${e.text(r)}.left`,to:e.text(e.left(r))}),e.rings({t:r}))}else if(u>0){n.frame(i("} else if (x.compareTo(t.info) > 0) {"),n.say("SIM_GO_RIGHT_OF",{value:c,node:e.text(r)}),e.rings({t:r}));const h=e.right(r);e.setRight(r,a(l,h)),e.same(h,e.right(r))||n.frame(i("t.right = remove(x, t.right);"),n.say("SIM_SET",{what:`${e.text(r)}.right`,to:e.text(e.right(r))}),e.rings({t:r}))}else if(e.left(r)!==null&&e.right(r)!==null){n.frame(i("} else if (t.left != null && t.right != null) {"),n.say("SIM_TWO_CHILDREN",{value:e.text(r)}),e.rings({t:r}));const h=Lo(e,s,e.right(r),s.at("private BNode<E> findMin("));e.setInfo(r,e.info(h)),n.frame(i("t.info = findMin(t.right).info;"),n.say("SIM_COPY_MIN",{value:e.text(r)}),e.rings({t:r,min:h}));const f=e.right(r);e.setRight(r,a(e.info(r),f)),e.same(f,e.right(r))||n.frame(i("t.right = remove(t.info, t.right);"),n.say("SIM_SET",{what:`${e.text(r)}.right`,to:e.text(e.right(r))}),e.rings({t:r}))}else{const h=e.left(r)!==null?e.left(r):e.right(r);return n.frame(e.left(r)!==null?i("return t.left;"):i("return t.right;"),n.say(h===null?"SIM_REMOVE_LEAF":"SIM_REMOVE_ONE",{value:e.text(r),child:e.text(h)}),e.rings({t:r})),h}return r},o=e.root;n.frame(s.at("root = remove(x, root);"),n.say("SIM_TREE_REMOVE",{value:n.text(t)}),e.rings({root:o})),e.root=a(t,o),e.same(o,e.root)||n.frame(s.at("root = remove(x, root);"),n.say("SIM_SET",{what:"root",to:e.text(e.root)})),n.frame(s.at("private BNode<E> findMin(")-2,n.say("SIM_END"))}class Bi{constructor(t){this.t=t}t;get r(){return this.t.r}L(t,n=0){return wa.at(t,n)}update(t,n){const{t:s}=this,i=Math.max(s.height(s.left(t)),s.height(s.right(t)))+1;i!==s.height(t)?(s.setHeight(t,i),this.r.frame(n,this.r.say("SIM_HEIGHT",{value:s.text(t),h:i}),s.rings({t}))):s.setHeight(t,i)}rotateLeftChild(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> rotateWithLeftChild("),a=n.left(t);return s.frame(this.L("AVLNode<E> k1 = k2.left;",i),s.say("SIM_ROTATE_RIGHT",{k2:n.text(t),k1:n.text(a)}),n.rings({k2:t,k1:a})),n.setLeft(t,n.right(a)),s.frame(this.L("k2.left = k1.right;",i),s.say("SIM_SET",{what:`${n.text(t)}.left`,to:n.text(n.left(t))}),n.rings({k2:t,k1:a})),n.setRight(a,t),s.frame(this.L("k1.right = k2;",i),s.say("SIM_SET",{what:`${n.text(a)}.right`,to:n.text(t)}),n.rings({k2:t,k1:a})),n.setHeight(t,Math.max(n.height(n.left(t)),n.height(n.right(t)))+1),n.setHeight(a,Math.max(n.height(n.left(a)),n.height(t))+1),s.frame(this.L("k1.height = max(height(k1.left), k2.height) + 1;",i),s.say("SIM_HEIGHTS",{a:n.text(t),ha:n.height(t),b:n.text(a),hb:n.height(a)}),n.rings({k1:a})),a}rotateRightChild(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> rotateWithRightChild("),a=n.right(t);return s.frame(this.L("AVLNode<E> k2 = k1.right;",i),s.say("SIM_ROTATE_LEFT",{k1:n.text(t),k2:n.text(a)}),n.rings({k1:t,k2:a})),n.setRight(t,n.left(a)),s.frame(this.L("k1.right = k2.left;",i),s.say("SIM_SET",{what:`${n.text(t)}.right`,to:n.text(n.right(t))}),n.rings({k1:t,k2:a})),n.setLeft(a,t),s.frame(this.L("k2.left = k1;",i),s.say("SIM_SET",{what:`${n.text(a)}.left`,to:n.text(t)}),n.rings({k1:t,k2:a})),n.setHeight(t,Math.max(n.height(n.left(t)),n.height(n.right(t)))+1),n.setHeight(a,Math.max(n.height(n.right(a)),n.height(t))+1),s.frame(this.L("k2.height = max(height(k2.right), k1.height) + 1;",i),s.say("SIM_HEIGHTS",{a:n.text(t),ha:n.height(t),b:n.text(a),hb:n.height(a)}),n.rings({k2:a})),a}doubleLeft(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> doubleWithLeftChild(");return s.frame(this.L("k3.left = rotateWithRightChild(k3.left);",i),s.say("SIM_DOUBLE_LEFT",{value:n.text(t)}),n.rings({k3:t})),n.setLeft(t,this.rotateRightChild(n.left(t))),this.rotateLeftChild(t)}doubleRight(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> doubleWithRightChild(");return s.frame(this.L("k1.right = rotateWithLeftChild(k1.right);",i),s.say("SIM_DOUBLE_RIGHT",{value:n.text(t)}),n.rings({k1:t})),n.setRight(t,this.rotateLeftChild(n.right(t))),this.rotateRightChild(t)}balance(t){return G(t)?this.t.height(this.t.left(t))-this.t.height(this.t.right(t)):0}insert(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> insert("),a=r=>this.L(r,i),o=s.text(t),l=r=>{if(r===null){const u=n.make(t);return s.frame(a("t = new AVLNode<E>(x, null, null);"),s.say("SIM_TREE_NEW",{value:o}),n.rings({t:u})),u}const c=Ge(s.heap,t,n.info(r));return c<0?(s.frame(a("} else if (x.compareTo(t.info) < 0) {"),s.say("SIM_GO_LEFT_OF",{value:o,node:n.text(r)}),n.rings({t:r})),n.setLeft(r,l(n.left(r))),n.height(n.left(r))-n.height(n.right(r))===2&&(s.frame(a("if (height(t.left) - height(t.right) == 2) {"),s.say("SIM_UNBALANCED",{value:n.text(r),l:n.height(n.left(r)),r:n.height(n.right(r))}),{...n.rings({t:r}),watch:[["height(t.left)",n.height(n.left(r))],["height(t.right)",n.height(n.right(r))]]}),r=Ge(s.heap,t,n.info(n.left(r)))<0?this.rotateLeftChild(r):this.doubleLeft(r))):c>0?(s.frame(a("} else if (x.compareTo(t.info) > 0) {"),s.say("SIM_GO_RIGHT_OF",{value:o,node:n.text(r)}),n.rings({t:r})),n.setRight(r,l(n.right(r))),n.height(n.right(r))-n.height(n.left(r))===2&&(s.frame(a("if (height(t.right) - height(t.left) == 2) {"),s.say("SIM_UNBALANCED",{value:n.text(r),l:n.height(n.left(r)),r:n.height(n.right(r))}),{...n.rings({t:r}),watch:[["height(t.left)",n.height(n.left(r))],["height(t.right)",n.height(n.right(r))]]}),r=Ge(s.heap,t,n.info(n.right(r)))>0?this.rotateRightChild(r):this.doubleRight(r))):s.frame(a(";  // Duplicate; do nothing"),s.say("SIM_DUPLICATE",{value:o}),n.rings({t:r})),this.update(r,a("t.height = max(height(t.left), height(t.right)) + 1;")),r};s.frame(this.L("root = insert(x, root);"),s.say("SIM_TREE_INSERT",{value:o})),n.root=l(n.root),s.frame(this.L("root = insert(x, root);"),s.say("SIM_AVL_DONE",{value:n.text(n.root)}))}remove(t){const{t:n,r:s}=this,i=this.L("private AVLNode<E> remove("),a=l=>this.L(l,i),o=(l,r)=>{const c=s.text(l);if(r===null)return s.frame(a("return t;"),s.say("SIM_TREE_NOT_FOUND",{value:c})),r;const u=Ge(s.heap,l,n.info(r));if(u<0)s.frame(a("if (x.compareTo(t.info) < 0)"),s.say("SIM_GO_LEFT_OF",{value:c,node:n.text(r)}),n.rings({t:r})),n.setLeft(r,o(l,n.left(r)));else if(u>0)s.frame(a("else if (x.compareTo(t.info) > 0)"),s.say("SIM_GO_RIGHT_OF",{value:c,node:n.text(r)}),n.rings({t:r})),n.setRight(r,o(l,n.right(r)));else if(n.left(r)===null||n.right(r)===null){const f=n.left(r)!==null?n.left(r):n.right(r);s.frame(a(f===null?"t = null;":"t = tmp;"),s.say(f===null?"SIM_REMOVE_LEAF":"SIM_REMOVE_ONE",{value:n.text(r),child:n.text(f)}),n.rings({t:r})),r=f}else{let f=n.right(r);for(;n.left(f)!==null;)f=n.left(f);s.frame(a("tmp = findMin(t.right);"),s.say("SIM_TWO_CHILDREN_MIN",{value:n.text(r),min:n.text(f)}),n.rings({t:r,tmp:f})),n.setInfo(r,n.info(f)),s.frame(a("t.info = tmp.info;"),s.say("SIM_COPY_MIN",{value:n.text(r)}),n.rings({t:r})),n.setRight(r,o(n.info(r),n.right(r)))}if(r===null)return r;this.update(r,a("t.height = max(height(t.left), height(t.right)) + 1;"));const h=this.balance(r);return h>1||h<-1?(s.frame(a("int balance = getBalance(t);"),s.say("SIM_BALANCE",{value:n.text(r),b:h}),{...n.rings({t:r}),watch:[["balance",h]]}),h>1&&this.balance(n.left(r))>=0?this.rotateLeftChild(r):h>1?this.doubleLeft(r):this.balance(n.right(r))<=0?this.rotateRightChild(r):this.doubleRight(r)):r};s.frame(this.L("root = remove(x, root);"),s.say("SIM_TREE_REMOVE",{value:s.text(t)})),n.root=o(t,n.root),s.frame(this.L("root = remove(x, root);"),s.say("SIM_AVL_DONE",{value:n.text(n.root)}))}}const Ki=e=>e.avl?wa:Wt;function $o(e,t){const{r:n}=e,s=Wt,i=l=>s.at(l,s.at("private BNode<E> find(")),a=n.text(t);let o=e.root;for(n.frame(s.at("private BNode<E> find("),n.say("SIM_TREE_FIND",{value:a}),e.rings({t:o}));G(o);){const l=Ge(n.heap,t,e.info(o));if(l===0){n.visited.push(o),n.emitted.push(e.text(o)),n.frame(i("return t;    // Match"),n.say("SIM_FIND_OK",{value:a}),e.rings({t:o}));return}n.visited.push(o),n.frame(l<0?i("return find(x, t.left);"):i("return find(x, t.right);"),n.say(l<0?"SIM_GO_LEFT_OF":"SIM_GO_RIGHT_OF",{value:a,node:e.text(o)}),e.rings({t:o})),o=l<0?e.left(o):e.right(o)}n.emitted.push("null"),n.frame(i("return null;"),n.say("SIM_TREE_NOT_FOUND",{value:a}))}function Gi(e,t){const{r:n}=e,s=Wt,i=s.at(t?"private BNode<E> findMax(":"private BNode<E> findMin("),a=l=>s.at(l,i);let o=e.root;if(o===null){n.emitted.push("null"),n.frame(a("return null;"),n.say("SIM_TREE_EMPTY"));return}for(;G(o);){n.visited.push(o);const l=t?e.right(o):e.left(o);if(l===null){n.emitted.push(e.text(o)),n.frame(a("return t;"),n.say(t?"SIM_MAX_IS":"SIM_MIN_IS",{value:e.text(o)}),e.rings({t:o}));return}n.frame(a(t?"return findMax(t.right);":"return findMin(t.left);"),n.say(t?"SIM_GO_RIGHT_MAX":"SIM_GO_LEFT_MIN",{node:e.text(o)}),e.rings({t:o})),o=l}}function vs(e,t){const{r:n}=e,s=Bn,i=`${t}R`,a=s.at(`public void ${i}(`),o=c=>s.at(c,a),l=c=>{n.visited.push(c),n.emitted.push(e.text(c)),n.frame(o('System.out.print(n.info.toString()+" ");'),n.say("SIM_VISIT",{value:e.text(c)}),e.rings({n:c}))},r=(c,u)=>{G(c)&&(n.frame(o("if (n != null) {"),n.say("SIM_CALL",{call:`${i}(${e.text(c)})`}),{...e.rings({n:c}),watch:[["depth",u]]}),t==="preorder"&&l(c),r(e.left(c),u+1),t==="inorder"&&l(c),r(e.right(c),u+1),t==="postorder"&&l(c))};r(e.root,0),n.frame(s.lines.length,n.say("SIM_TRAVERSAL_DONE",{order:n.emitted.join(" ")}))}const Qs={insert:{args:1,usage:"value",code:Ki,run:(e,t,[n])=>t.avl?new Bi(new Ve(e,t)).insert(n):To(new Ve(e,t),n)},remove:{args:1,usage:"value",code:Ki,run:(e,t,[n])=>t.avl?new Bi(new Ve(e,t)).remove(n):No(new Ve(e,t),n)},find:{args:1,usage:"value",code:()=>Wt,run:(e,t,[n])=>$o(new Ve(e,t),n)},"find-min":{args:0,usage:"",code:()=>Wt,run:(e,t)=>Gi(new Ve(e,t),!1)},"find-max":{args:0,usage:"",code:()=>Wt,run:(e,t)=>Gi(new Ve(e,t),!0)},inorder:{args:0,usage:"",code:()=>Bn,run:(e,t)=>vs(new Ve(e,t),"inorder")},preorder:{args:0,usage:"",code:()=>Bn,run:(e,t)=>vs(new Ve(e,t),"preorder")},postorder:{args:0,usage:"",code:()=>Bn,run:(e,t)=>vs(new Ve(e,t),"postorder")},"inorder-nonrecursive":{args:0,usage:"",code:()=>Ui,run:(e,t)=>{const n=new Ve(e,t),s=Ui,i=e.heap.add({k:"coll",c:"ArrayStack",n:0,e:[]});e.set("s",{r:i});const a=()=>e.heap.cells(i),o=()=>e.heap.get(i).n=a().length;let l=n.root;for(e.frame(s.at("BNode<E> p = root;"),e.say("SIM_START_AT",{value:n.text(l)}),n.rings({p:l}));;){for(;G(l);)a().push(l),o(),e.frame(s.at("s.push(p);"),e.say("SIM_PUSH_NODE",{value:n.text(l)}),n.rings({p:l})),l=n.left(l);if(!a().length){e.frame(s.at("break;"),e.say("SIM_TRAVERSAL_DONE",{order:e.emitted.join(" ")}));break}l=a().at(-1),e.visited.push(l),e.emitted.push(n.text(l)),e.frame(s.at('System.out.print(p.info.toString()+" ");'),e.say("SIM_VISIT",{value:n.text(l)}),n.rings({p:l})),a().pop(),o(),l=n.right(l),e.frame(s.at("p = p.right;"),e.say(G(l)?"SIM_GO_RIGHT_SUB":"SIM_NO_RIGHT"),n.rings({p:l}))}}},"level-order":{args:0,usage:"",code:()=>Fi,run:(e,t)=>{const n=new Ve(e,t),s=Fi,i=e.heap.add({k:"coll",c:"LinkedQueue",n:0,e:[]});e.set("q",{r:i});const a=()=>e.heap.cells(i),o=()=>e.heap.get(i).n=a().length;for(n.root!==null&&(a().push(n.root),o(),e.frame(s.at("q.enqueue(root);"),e.say("SIM_ENQUEUE_NODE",{value:n.text(n.root)}),n.rings({root:n.root})));a().length;){const l=a().shift();o(),e.visited.push(l),e.emitted.push(n.text(l)),e.frame(s.at('System.out.print(n.info.toString() + " ");'),e.say("SIM_VISIT",{value:n.text(l)}),n.rings({n:l}));for(const[r,c]of[["left",n.left(l)],["right",n.right(l)]])c!==null&&(a().push(c),o(),e.frame(s.at(`q.enqueue(n.${r});`),e.say("SIM_ENQUEUE_NODE",{value:n.text(c)}),n.rings({n:l})))}e.frame(s.lines.length,e.say("SIM_TRAVERSAL_DONE",{order:e.emitted.join(" ")}))}},mirror:{args:0,usage:"",code:()=>Rn,run:(e,t)=>{const n=new Ve(e,t),s=Rn,i=o=>s.at(o,s.at("void mirrorR(")),a=o=>{if(!G(o))return;a(n.left(o)),a(n.right(o));const l=n.left(o);n.setLeft(o,n.right(o)),n.setRight(o,l),e.frame(i("node.right = tmp;"),e.say("SIM_SWAP_CHILDREN",{value:n.text(o)}),n.rings({node:o}))};e.frame(s.at("void mirrorR("),e.say("SIM_BEGIN")),a(n.root),e.frame(s.lines.length,e.say("SIM_END"))}},...Object.fromEntries(["leaves","inside-nodes","depth"].map(e=>[e,{args:0,usage:"",code:()=>Rn,run:(t,n)=>{const s=new Ve(t,n),i=Rn,a=e==="leaves"?"leavesR":e==="depth"?"depthR":"insideNodesR",o=i.at(`int ${a}(`),l=u=>i.at(u,o),r=u=>{if(!G(u))return 0;if(s.left(u)===null&&s.right(u)===null){const S=e==="leaves"?1:0;return t.frame(e==="leaves"?l("return 1;"):i.at("return 0;",l("if ((node.left == null)&&(node.right == null))")),t.say("SIM_LEAF_RETURNS",{value:s.text(u),n:S,call:a}),s.rings({node:u})),S}const f=r(s.left(u)),y=r(s.right(u)),x=e==="leaves"?f+y:e==="depth"?1+Math.max(f,y):f+y+1;return t.visited.push(u),t.frame(l(e==="leaves"?"return (leavesR(node.left) + leavesR(node.right));":e==="depth"?"return (1 + Math.max(":"return insideNodesR(node.left)"),t.say("SIM_NODE_RETURNS",{value:s.text(u),n:x,call:a}),s.rings({node:u})),x},c=r(s.root);t.emitted.push(String(c)),t.frame(o,t.say("SIM_RESULT",{call:a,n:c}))}}]))};function Wi(e,t){const n=[e.root];for(;n.length;){const s=n.pop();if(!G(s))continue;if(Nt(e.r.heap,e.info(s),t))return s;const i=[];for(let a=e.left(s);G(a)&&i.length<1e3;a=e.right(a))i.push(a);n.push(...i.reverse())}return null}const Ao=(e,t)=>G(t)&&e.s.parent?e.r.heap.field(t.r,e.s.parent):null,qs={"add-child":{args:2,usage:"parent, value",needs:"nary",code:()=>Ut,run:(e,t,[n,s])=>{const i=new Ve(e,t),a=Ut,o=Wi(i,n);if(o===null)throw new Re("SIM_TREE_NOT_FOUND",{value:e.text(n)});const l=i.make(s);e.frame(a.at("SLLNode<E> tmp = new SLLNode<E>(elem);"),e.say("SIM_NEW_NODE",{value:e.text(s)}),i.rings({curr:o,tmp:l})),e.heap.setField(l.r,t.right,i.left(o)),e.frame(a.at("tmp.sibling = curr.firstChild;"),e.say("SIM_SET",{what:"tmp.sibling",to:i.text(i.left(o))}),i.rings({curr:o,tmp:l})),i.setLeft(o,l),e.frame(a.at("curr.firstChild = tmp;"),e.say("SIM_SET",{what:"curr.firstChild",to:i.text(l)}),i.rings({curr:o,tmp:l})),t.parent&&(e.heap.setField(l.r,t.parent,o),e.frame(a.at("tmp.parent = curr;"),e.say("SIM_SET",{what:"tmp.parent",to:i.text(o)}),i.rings({curr:o,tmp:l})))}},remove:{args:1,usage:"value",needs:"nary",code:()=>Ut,run:(e,t,[n])=>{const s=new Ve(e,t),i=Ut,a=c=>i.at(c,i.at("public void remove(")),o=Wi(s,n);if(o===null)throw new Re("SIM_TREE_NOT_FOUND",{value:e.text(n)});const l=Ao(s,o);if(e.frame(a("SLLNode<E> curr = (SLLNode<E>) node;"),e.say("SIM_REMOVE_SUBTREE",{value:s.text(o)}),s.rings({curr:o})),l===null){s.root=null,e.frame(a("root = null;"),e.say("SIM_SET",{what:"root",to:"null"}));return}if(s.same(s.left(l),o)){s.setLeft(l,s.right(o)),e.frame(a("curr.parent.firstChild = curr.sibling;"),e.say("SIM_SET",{what:`${s.text(l)}.firstChild`,to:s.text(s.right(o))}),s.rings({curr:o}));return}let r=s.left(l);for(e.frame(a("SLLNode<E> tmp = curr.parent.firstChild;"),e.say("SIM_WALK",{value:s.text(r)}),s.rings({curr:o,tmp:r}));G(r)&&!s.same(s.right(r),o);)r=s.right(r),e.frame(a("tmp = tmp.sibling;"),e.say("SIM_WALK",{value:s.text(r)}),s.rings({curr:o,tmp:r}));e.heap.setField(r.r,t.right,s.right(o)),e.frame(a("tmp.sibling = curr.sibling;"),e.say("SIM_SET",{what:`${s.text(r)}.sibling`,to:s.text(s.right(o))}),s.rings({curr:o,tmp:r}))}},print:{args:0,usage:"",needs:"nary",code:()=>Ut,run:(e,t)=>{const n=new Ve(e,t),s=Ut,i=o=>s.at(o,s.at("void printTreeRecursive(")),a=(o,l)=>{if(G(o)){e.visited.push(o),e.emitted.push(`${"  ".repeat(l)}${n.text(o)}`),e.frame(i("System.out.println(node.getElement().toString());"),e.say("SIM_PRINT_LEVEL",{value:n.text(o),level:l}),{...n.rings({node:o}),watch:[["level",l]]});for(let r=n.left(o);G(r);r=n.right(r))a(r,l+1)}};a(n.root,0),e.frame(s.at("int countMaxChildrenRecursive(")-2,e.say("SIM_END"))}},"count-max-children":{args:0,usage:"",needs:"nary",code:()=>Ut,run:(e,t)=>{const n=new Ve(e,t),s=Ut,i=l=>s.at(l,s.at("int countMaxChildrenRecursive(")),a=l=>{let r=0;for(let u=n.left(l);G(u);u=n.right(u))r++;e.frame(i("int t = childCount(node);"),e.say("SIM_CHILD_COUNT",{value:n.text(l),n:r}),n.rings({node:l}));let c=r;for(let u=n.left(l);G(u);u=n.right(u))c=Math.max(c,a(u));return e.visited.push(l),c};if(n.root===null)throw new Re("SIM_TREE_EMPTY");const o=a(n.root);e.emitted.push(String(o)),e.frame(i("return t;"),e.say("SIM_RESULT",{call:"countMaxChildren",n:o}))}}},Zi={add:"insert",put:"insert",delete:"remove",search:"find",contains:"find",findmin:"find-min",min:"find-min",findmax:"find-max",max:"find-max","in-order":"inorder","pre-order":"preorder","post-order":"postorder",inordernonrecursive:"inorder-nonrecursive",levelorder:"level-order",bfs:"level-order",insidenodes:"inside-nodes",height:"depth",addchild:"add-child",printtree:"print",countmaxchildren:"count-max-children"},Yi=["array","stack","queue","heap","hash","graph","tree","nary","dll","sll"],Xi={array:Object.keys(Us),stack:Object.keys(Ys),queue:Object.keys(Xs),heap:[...Object.keys(Ks).filter(e=>e!=="remove-top"),"remove-max","remove-min"],hash:Object.keys(Bs),graph:Object.keys(Fs),tree:Object.keys(Qs),nary:Object.keys(qs),dll:Object.keys(Ws),sll:Object.keys(Gs)},Qi={array:Za,stack:Mo,queue:wo,heap:lo,hash:io,graph:Qa,tree:Zi,nary:Zi,dll:Ri,sll:Ri},zo={array:Us,stack:Ys,queue:Xs,heap:Ks,hash:Bs,graph:Fs,tree:Qs,nary:qs,dll:Ws,sll:Gs},Ia=e=>e.trim().toLowerCase().replace(/[\s_]+/g,"-"),Es=e=>Ia(e).replace(/-/g,"");function qi(e,t){const n=zo[e];if(n[t])return t;const s=Qi[e][t]??Qi[e][Es(t)];return s&&n[s]?s:Object.keys(n).find(i=>Es(i)===Es(t))}function Ro(e,t){if(!G(t)||!e.has(t.r))return null;const n=e.get(t.r);return n.k==="arr"||n.k==="coll"&&/list|vector|array|deque|tuple/i.test(n.c)&&!/linked/i.test(n.c)?t.r:null}function Oo(e,t,n){return t===null?n("SIM_SHAPE_NULL"):!G(t)||!e.has(t.r)?n("SIM_SHAPE_VALUE"):n("SIM_SHAPE_OTHER",{cls:e.get(t.r).c})}function Co(e,t){const n=new ns(e.snap.objs),s=new ss(n,t);s.sentinels={...e.snap.sentinels??{}};const i=e.name??t("SIM_TARGET"),a=e.snap.vals[0]&&"v"in e.snap.vals[0]?e.snap.vals[0].v:null,o=Ia(e.algo),l=(g,T,M)=>({algo:o,shape:g,frames:s.frames,code:T,...M?{error:M}:{}}),r=[],c=Ro(n,a);c!==null&&r.push({shape:"array",plan:g=>{const T=Us[g];return{lines:T.code.lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,c,e.args)}}}});const u=_o(s,a);u&&!(G(a)&&/heap/i.test(n.get(a.r).c))&&r.push({shape:"stack",plan:g=>{const T=Ys[g];return{lines:T.code(u).lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,u,e.args)}}}});const h=ko(s,a);h&&r.push({shape:"queue",plan:g=>{const T=Xs[g];return T.deque&&!h.deque?t("SIM_NOT_DEQUE",{algo:o,name:i}):{lines:T.code(h).lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,h,e.args)}}}});const f=ro(s,a,o);f&&r.push({shape:"heap",plan:g=>{const T=Ks[g],M=/max/.test(o),R=/min/.test(o);return M&&f.min||R&&!f.min?t("SIM_HEAP_KIND",{algo:o,name:i,kind:t(f.min?"SIM_MIN_HEAP":"SIM_MAX_HEAP")}):{lines:cn(f).lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,f,e.args)}}}});const y=qa(s,a,s.sentinels);y&&r.push({shape:"hash",plan:g=>{const T=Bs[g];return{lines:Nn(y).lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,y,e)}}}});const x=Xa(s,a);x&&r.push({shape:"graph",plan:g=>{const T=Fs[g];return{lines:T.code.lines,needs:T.args,usage:T.usage,go:()=>{s.set(i,a),T.run(s,x,e.args)}}}});for(const g of["binary","nary"]){const T=g==="binary"?Qs:qs;Hi(new ss(new ns(e.snap.objs),t),a,g)&&r.push({shape:g==="binary"?"tree":"nary",plan:M=>{const R=Hi(s,a,g),V=T[M];return{lines:V.code(R).lines,needs:V.args,usage:V.usage,go:()=>{s.set(i,{r:R.holder}),V.run(s,R,e.args)}}}})}for(const g of[!0,!1]){const T=g?Ws:Gs;r.push({shape:g?"dll":"sll",plan:M=>{const R=$i(s,a,i,g);if(!R)return"";const V=T[M];return{lines:V.code.lines,needs:V.args,usage:V.usage,go:()=>{s.set(i,{r:R.holder}),V.run(s,R,e.args)}}}})}const S=g=>g==="dll"||g==="sll"?$i(new ss(new ns(e.snap.objs),t),a,i,g==="dll")!==null:!0;let I=null,k=null,E="";for(const g of r){const T=qi(g.shape,o);if(!T)continue;const M=g.plan(T);if(typeof M=="string"){E||=M;continue}I=M,k=g.shape;break}if(!I){if(E)return l(null,[],E);const g=Yi.filter(M=>qi(M,o)),T=Yi.filter(M=>r.some(R=>R.shape===M)&&S(M));if(!g.length){const M=T.length?T.flatMap(R=>Xi[R]):Object.values(Xi).flat();return l(null,[],t("SIM_UNKNOWN",{algo:e.algo,list:M.filter((R,V,X)=>X.indexOf(R)===V).join(", ")}))}return l(null,[],t("SIM_SHAPE",{algo:o,need:g.map(M=>t(`SIM_SHAPE_${M.toUpperCase()}`)).join(" / "),name:i,got:T.length?t(`SIM_SHAPE_${T[0].toUpperCase()}`):Oo(n,a,t)}))}if(e.args.length<I.needs)return l(k,I.lines,t("SIM_ARGS",{algo:o,n:I.needs,usage:`simulate(${i}, "${o}", ${I.usage})`}));try{I.go()}catch(g){if(g instanceof Sa)return{...l(k,I.lines,t("SIM_CAPPED",{n:Ea})),capped:!0};if(g instanceof Re){const T=t(g.key,g.params);return s.frames.length&&(s.frames[s.frames.length-1]={...s.frames[s.frames.length-1],caption:T}),l(k,I.lines,T)}throw g}return l(k,I.lines)}const On=38,Ft=22,Cn=6,Ss=34,Do=new Set(["filter","distinct","limit","skip","takeWhile","dropWhile","findFirst","findAny","anyMatch","allMatch","noneMatch"]);function Ji(e,t){if(e.end&&t.none)return"✓";const n=e.v.split(`
`),s=n.length>1?`${n[0]} …`:n[0];return s.length>30?`${s.slice(0,29)}…`:s}function Ds(e,t,n){if(t===0)return e.source;const s=e.ops[t-1];return s&&s.startsWith(`${n}(`)?s:`${n}(…)`}function Po(e,t,n,s){const i=[],a=Math.max(0,...t.filter(k=>!k.end).map(k=>k.s))+1,o=Math.max(a,e.terminal?e.ops.length:0),l=Array.from({length:o},(k,E)=>t.find(g=>!g.end&&g.s===E)?.op??(E===0?"source":e.ops[E-1]?.split("(")[0]??"")),r=[...l.map((k,E)=>Ds(e,E,k)),e.terminal?Ds(e,o,e.terminal):"result"],c=r.length,u=r.map((k,E)=>Math.ceil(Math.max(90,Math.min(220,s(k,"mono")+16),...t.filter(g=>(g.end?c-1:g.s)===E).map(g=>s(Ji(g,e),"mono")+22)))),h=[];u.reduce((k,E,g)=>(h[g]=k,k+E+Ss),10);const f=new Array(c).fill(0),y=t.map(k=>{const E=k.end?c-1:k.s;return{c:E,row:f[E]++}}),x=On+Math.max(1,...f)*(Ft+Cn)+10;r.forEach((k,E)=>{const g=k.length>34?`${k.slice(0,33)}…`:k;i.push({type:"text",x:h[E]+u[E]/2,y:13,text:g,cls:E===c-1?"st-head st-head-result":"st-head",font:"mono",anchor:"middle",title:k}),i.push({type:"rect",x:h[E],y:26,w:u[E],h:0,cls:"st-rule"})});for(let k=1;k<=n&&k<t.length;k++){const E=t[k-1],g=t[k];if(E.end||!g.end&&g.s!==E.s+1||g.end&&E.s!==o-1||!g.end&&l[g.s]==="sorted")continue;const T=y[k-1],M=y[k],R=h[T.c]+u[T.c],V=On+T.row*(Ft+Cn)+Ft/2,X=h[M.c],J=On+M.row*(Ft+Cn)+Ft/2;i.push({type:"edge",d:`M${R},${V} C${R+Ss/2},${V} ${X-Ss/2},${J} ${X},${J}`,cls:"st-link",arrow:!1})}let S;return t.forEach((k,E)=>{if(E>n)return;const{c:g,row:T}=y[E],M=On+T*(Ft+Cn),R=t[E+1],V=!k.end&&E+1<=n&&R&&!(R.s===k.s+1&&!R.end)&&Do.has(l[k.s+1]??"")&&k.s!==o-1,X=E===n;i.push({type:"rect",x:h[g]+6,y:M,w:u[g]-12,h:Ft,r:5,cls:`st-chip${k.end?" st-chip-result":""}${V?" st-chip-dropped":""}${X?" st-chip-now":""}`,title:k.v}),i.push({type:"text",x:h[g]+u[g]/2,y:M+Ft/2,text:Ji(k,e),cls:V?"st-text st-text-dropped":"st-text",font:"mono",anchor:"middle",title:k.v}),X&&(S={x:h[g],y:M})}),{w:h[c-1]+u[c-1]+10,h:x,shapes:i,...S?{focus:S}:{}}}const kn=18,bs=30,_s=26,Mn=8;function ea(e,t){const n=new Map(e.threads.map(o=>[o.id,{state:"new"}])),s=new Map(e.objects.map(o=>[o.id,o.permits])),i=new Map,a=new Set(e.objects.filter(o=>o.type==="Pool").map(o=>o.id));for(const o of e.events.slice(0,t+1)){o.ev==="start"&&o.by!==void 0&&n.get(o.by)?.state==="new"&&n.set(o.by,{state:"running"});const l=n.get(o.th);o.ev==="end"?n.set(o.th,{state:"done"}):o.ev==="acq"?n.set(o.th,{state:"waiting",obj:o.obj,...o.n!==void 0&&o.n>=0&&a.has(o.obj??-1)?{task:o.n}:{}}):o.ev==="join"?n.set(o.th,{state:"waiting",thread:o.text??"?"}):l.state!=="done"&&n.set(o.th,{state:"running"}),o.obj!==void 0&&o.p!==void 0&&s.set(o.obj,o.p),o.obj!==void 0&&o.ev==="got"&&i.set(o.obj,o.th),o.obj!==void 0&&o.ev==="rel"&&i.get(o.obj)===o.th&&i.delete(o.obj)}return{threads:n,permits:s,holder:i}}function ks(e,t){const n=e.threads.find(a=>a.id===t.th)?.name??"?",s=e.objects.find(a=>a.id===t.obj)?.name??"",i=t.p!==void 0?` (${t.p})`:"";return`${n}: ${t.ev}${s?` ${s}`:""}${i}${t.text?` ${t.text}`:""}`}const jo=e=>e>=1e9?`${(e/1e9).toFixed(2)} s`:`${+(e/1e6).toPrecision(3)} ms`;function Vo(e,t,n,s=!1){const i=[],a=Math.ceil(Math.max(60,...e.threads.map(E=>n(E.name,"label")),...e.objects.map(E=>n(E.name,"mono")+12)))+16,o=a+14,l=e.events[0]?.t??0,r=Math.max(1,(e.events.at(-1)?.t??0)-l),c=Math.max(600,Math.min(e.events.length*kn,2e3)),u=s?E=>o+((e.events[Math.max(0,Math.min(E,e.events.length-1))]?.t??l)-l)/r*c:E=>o+E*kn,h=s?18:0,f=new Map(e.threads.map((E,g)=>[E.id,Mn+h+g*bs+bs/2])),y=Mn+h+e.threads.length*bs+14,x=new Map(e.objects.map((E,g)=>[E.id,y+g*_s+_s/2])),S=(s?o+c:u(Math.max(0,e.events.length-1)))+30+kn,I=y+e.objects.length*_s+6,k=e.events.slice(0,t+1);if(s)for(let E=0;E<=5;E++){const g=o+c*E/5;i.push({type:"rect",x:g,y:Mn+h-4,w:0,h:4,cls:"th-split"}),i.push({type:"text",x:g,y:Mn+4,text:jo(r*E/5),cls:"th-axis",font:"small",anchor:"middle"})}for(const E of e.threads){const g=f.get(E.id);i.push({type:"rect",x:a,y:g,w:S-a,h:0,cls:"th-guide"}),i.push({type:"text",x:a-8,y:g,text:E.name,cls:"th-label",font:"label",anchor:"end"})}e.objects.length&&i.push({type:"rect",x:0,y:y-7,w:S,h:0,cls:"th-split"});for(const E of e.objects){const g=x.get(E.id);i.push({type:"text",x:a-8,y:g,text:E.name,cls:"th-sync-label",font:"mono",anchor:"end",title:`${E.type} ${E.name}`}),i.push({type:"text",x:a+4,y:g,text:E.type==="Lock"?"":String(E.permits),cls:"th-permits",font:"small",anchor:"middle"}),i.push({type:"text",x:a-8,y:g+9,text:E.type==="Semaphore"?"":E.type.toLowerCase(),cls:"th-sync-kind",font:"small",anchor:"end"})}for(const E of e.threads){const g=f.get(E.id),T=k.map((X,J)=>({e:X,i:J})).filter(({e:X})=>X.th===E.id),M=k.findIndex(X=>X.ev==="start"&&X.by===E.id);if(!T.length&&M<0)continue;const R=Math.min(T[0]?.i??1/0,M<0?1/0:M),V=T.find(({e:X})=>X.ev==="end")?.i;i.push({type:"rect",x:u(R),y:g,w:u(V??t)-u(R),h:0,cls:"th-run"});for(const{e:X,i:J}of T){if(X.ev==="run"){const xe=T.find(Ne=>Ne.i>J&&Ne.e.ev==="done"&&Ne.e.n===X.n),Se=xe?.i??t,be=e.objects.find(Ne=>Ne.id===X.obj)?.name??"";i.push({type:"rect",x:u(J),y:g-7,w:Math.max(6,u(Se)-u(J)+(xe?0:kn/2)),h:14,r:3,cls:"th-task",title:`task ${X.n} of ${be}`}),u(Se)-u(J)>44&&i.push({type:"text",x:u(J)+5,y:g,text:`task ${X.n}`,cls:"th-hold-text",font:"small"})}if(X.ev!=="acq"&&X.ev!=="join")continue;const Ee=T.find(xe=>xe.i>J),ke=Ee?.i??V??t,pe=X.ev==="join"?X.text??"":e.objects.find(xe=>xe.id===X.obj)?.name??"";i.push({type:"rect",x:u(J),y:g-5,w:Math.max(4,u(ke)-u(J)+(Ee?0:kn)),h:10,r:3,cls:Ee?"th-wait":"th-wait th-wait-open",title:`${E.name} waits for ${pe}`})}}for(const E of e.objects.filter(g=>g.type==="Lock")){const g=x.get(E.id);k.forEach((T,M)=>{if(T.obj!==E.id||T.ev!=="got")return;const R=k.findIndex((J,Ee)=>Ee>M&&J.obj===E.id&&J.ev==="rel"&&J.th===T.th),V=R>=0?R:t,X=e.threads.find(J=>J.id===T.th)?.name??"";i.push({type:"rect",x:u(M),y:g-7,w:Math.max(6,u(V)-u(M)),h:14,r:3,cls:"th-hold",title:`${X} holds ${E.name}`}),u(V)-u(M)>40&&i.push({type:"text",x:u(M)+4,y:g,text:X,cls:"th-hold-text",font:"small"})})}return k.forEach((E,g)=>{const T=e.objects.find(R=>R.id===E.obj);if(!T||T.type==="Lock"||E.p===void 0||E.ev==="acq")return;const M=k.slice(0,g).reverse().find(R=>R.obj===T.id&&R.p!==void 0&&R.ev!=="acq");s&&M&&(M.p===E.p||u(g)-u(k.indexOf(M))<10)||i.push({type:"text",x:u(g),y:x.get(T.id),text:String(E.p),cls:`th-permits${E.p===0&&T.type==="Semaphore"?" th-permits-zero":""}`,font:"small",anchor:"middle",title:ks(e,E)})}),t>=0&&i.push({type:"rect",x:u(t),y:0,w:0,h:I,cls:"th-cursor"}),k.forEach((E,g)=>{const T=f.get(E.th),M=g===t?" th-now":"";if(E.ev==="mark")i.push({type:"rect",x:u(g)-4,y:T-4,w:8,h:8,cls:`th-mark${M}`,title:ks(e,E)});else{if(s&&!M&&E.ev!=="start"&&E.ev!=="end")return;i.push({type:"circle",x:u(g),y:T,r:g===t?5.5:4,cls:`th-dot th-${E.ev}${M}`,title:ks(e,E)})}E.ev==="start"&&E.by!==void 0&&f.has(E.by)&&i.push({type:"edge",d:`M${u(g)},${f.get(E.by)} L${u(g)},${T}`,cls:"th-spawn",arrow:!1})}),{w:S,h:I,shapes:i,focus:{x:u(Math.max(0,t)),y:Mn},sticky:a-2}}const Kn=[{key:"1",ln:()=>0,f:()=>1},{key:"log n",ln:e=>Math.log(Math.log2(e)),f:e=>Math.log2(e)},{key:"n",ln:e=>Math.log(e),f:e=>e},{key:"n log n",ln:e=>Math.log(e)+Math.log(Math.log2(e)),f:e=>e*Math.log2(e)},{key:"n²",ln:e=>2*Math.log(e),f:e=>e*e},{key:"n³",ln:e=>3*Math.log(e),f:e=>e*e*e},{key:"2ⁿ",ln:e=>e*Math.LN2,f:e=>2**e}];function ta(e){const t=e.filter(f=>f.n>=2&&f.y>0&&Number.isFinite(f.y)).slice(-6);if(t.length<3)return null;const n=t.reduce((f,y)=>f+y.n,0)/t.length,s=t.reduce((f,y)=>f+Math.log(y.y),0)/t.length,i=t.reduce((f,y)=>f+(y.n-n)**2,0),a=i>0?t.reduce((f,y)=>f+(y.n-n)*(Math.log(y.y)-s),0)/i:0,o=Math.exp(a),l=Kn.map(f=>{const y=f.key==="2ⁿ",x=y?g=>g*a:f.ln,S=t.map(g=>Math.log(g.y)-x(g.n)),I=S.reduce((g,T)=>g+T,0)/S.length,k=Math.sqrt(S.reduce((g,T)=>g+(T-I)**2,0)/S.length),E=y?o>1.1&&t.length>=4?k*1.25+.01:1/0:k;return{growth:f,error:E,scale:Math.exp(I)}}).filter(f=>Number.isFinite(f.error));if(!l.length)return null;const r=[...l].sort((f,y)=>f.error-y.error),[c,u]=r,h=u&&u.error<.35&&u.error<=c.error*1.5+.03?u.growth:null;return{best:c.growth,base:o,close:h,error:c.error,scale:Object.fromEntries(l.map(f=>[f.growth.key,f.scale]))}}const Ho="http://www.w3.org/2000/svg",na=640,Ms=300,Ae={l:64,r:92,t:14,b:42};function tt(e,t,n){const s=document.createElementNS(Ho,e);for(const[i,a]of Object.entries(t))s.setAttribute(i,String(a));return n!==void 0&&(s.textContent=n),s}function Ps(e){if(e<1e4)return String(Math.round(e*100)/100);for(const[t,n]of[[1e9,"G"],[1e6,"M"],[1e3,"k"]])if(e>=t)return`${(e/t).toPrecision(3).replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,"")}${n}`;return String(e)}function sa(e){return e<1e3?`${Math.round(e)} ns`:e<1e6?`${(e/1e3).toPrecision(3)} µs`:e<1e9?`${(e/1e6).toPrecision(3)} ms`:`${(e/1e9).toPrecision(3)} s`}function Gn(e,t){return e.key==="2ⁿ"?`${t.base.toFixed(2)}ⁿ`:e.key}function ia(e,t=5){if(e<=0)return[0];const n=e/t,s=10**Math.floor(Math.log10(n)),i=[1,2,2.5,5,10].map(o=>o*s).find(o=>o>=n)??n,a=[];for(let o=0;o<=e+i*1e-9;o+=i)a.push(o);return a}function Uo(e,t){const n=e.points.filter(E=>E.y>0||!t),s=tt("svg",{class:"viz-chart",viewBox:`0 0 ${na} ${Ms}`,role:"img","data-timing-chart":t?"log":"linear"});if(!n.length)return s;const i=Math.max(...n.map(E=>E.n)),a=Math.max(1,Math.min(...n.map(E=>E.n))),o=n.map(E=>E.y).filter(E=>E>0),l=Math.max(...n.map(E=>E.y),1e-9)*1.08,r=o.length?Math.min(...o)/1.5:1,c=na-Ae.l-Ae.r,u=Ms-Ae.t-Ae.b,h=t?E=>Ae.l+(i>a?(Math.log2(E)-Math.log2(a))/(Math.log2(i)-Math.log2(a)):.5)*c:E=>Ae.l+E/i*c,f=t?l*1.5:l,y=t?E=>Ae.t+u-(Math.log10(Math.max(E,r))-Math.log10(r))/(Math.log10(f)-Math.log10(r)||1)*u:E=>Ae.t+u-E/f*u,x=tt("g",{class:"viz-chart-grid"}),S=t?Array.from({length:Math.floor(Math.log10(f))-Math.ceil(Math.log10(r))+1},(E,g)=>10**(Math.ceil(Math.log10(r))+g)):ia(f);for(const E of S)x.append(tt("line",{x1:Ae.l,x2:Ae.l+c,y1:y(E),y2:y(E)})),x.append(tt("text",{x:Ae.l-6,y:y(E),"text-anchor":"end",class:"viz-chart-label"},e.format(E)));const I=t?n.map(E=>E.n).filter((E,g,T)=>g%Math.ceil(T.length/8)===0||g===T.length-1):ia(i);for(const E of I)x.append(tt("text",{x:h(E),y:Ae.t+u+16,"text-anchor":"middle",class:"viz-chart-label"},Ps(E)));x.append(tt("line",{x1:Ae.l,x2:Ae.l+c,y1:Ae.t+u,y2:Ae.t+u,class:"viz-chart-axis"})),x.append(tt("text",{x:Ae.l+c/2,y:Ms-6,"text-anchor":"middle",class:"viz-chart-title"},"n")),x.append(tt("text",{x:12,y:Ae.t+u/2,"text-anchor":"middle",class:"viz-chart-title",transform:`rotate(-90 12 ${Ae.t+u/2})`},e.axis)),s.append(x);const k=e.fit;if(k){const E=Kn.indexOf(k.best),g=[Kn[E-1],k.best,Kn[E+1]].filter(M=>!!M),T=[];for(const M of g){const R=k.scale[M.key],V=M.key==="2ⁿ"?xe=>k.base**xe:M.f;if(!R||!Number.isFinite(R))continue;const X=Math.max(2,a),J=[];let Ee=null;for(let xe=0;xe<=80;xe++){const Se=t?2**(Math.log2(X)+(Math.log2(i)-Math.log2(X))*xe/80):X+(i-X)*xe/80,be=R*V(Se);if(!Number.isFinite(be)||be>f||t&&be<r){if(J.length)break;continue}Ee={x:h(Se),y:y(be)},J.push(`${J.length?"L":"M"}${Ee.x.toFixed(1)},${Ee.y.toFixed(1)}`)}if(J.length<2||!Ee)continue;const ke=M===k.best;s.append(tt("path",{d:J.join(" "),class:`viz-chart-ref${ke?" viz-chart-ref-best":""}`,"data-ref":M.key}));const pe=`O(${Gn(M,k)})`;Ee.x<Ae.l+c-70?s.append(tt("text",{x:Ee.x+5,y:Math.max(Ae.t+6,Ee.y),class:`viz-chart-ref-label${ke?" viz-chart-ref-label-best":""}`},pe)):T.push({y:Ee.y,text:pe,best:ke})}T.sort((M,R)=>M.y-R.y);for(let M=1;M<T.length;M++)T[M].y=Math.max(T[M].y,T[M-1].y+13);for(const M of T)s.append(tt("text",{x:Ae.l+c+6,y:M.y,class:`viz-chart-ref-label${M.best?" viz-chart-ref-label-best":""}`},M.text))}s.append(tt("path",{d:n.map((E,g)=>`${g?"L":"M"}${h(E.n).toFixed(1)},${y(E.y).toFixed(1)}`).join(" "),class:"viz-chart-line"}));for(const E of n){const g=tt("circle",{cx:h(E.n),cy:y(E.y),r:4,class:"viz-chart-dot"});g.append(tt("title",{},`n = ${E.n}: ${e.format(E.y)}`)),s.append(g)}return s}function Fo(e){const t=e.points.at(-1)?.n??0;switch(e.stop){case"slow":return b("TIME_STOP_SLOW",{n:t});case"budget":return b("TIME_STOP_BUDGET",{n:t});case"max":return b("TIME_STOP_MAX",{n:t});case"memory":return b("TIME_STOP_MEMORY",{n:t});case"stack":return b("TIME_STOP_STACK",{n:t});case"error":return b("TIME_STOP_ERROR",{n:t,error:e.error??"?"});case"signature":return b("TIME_STOP_SIGNATURE",{fn:e.fn});default:return b("TIME_STOP_KILLED")}}function Bo(e){return w("div",{class:"space-y-6","data-viz-pane":"timing"},...e.map(Ko),w("p",{class:"text-xs text-muted-foreground"},b("TIME_NOTE")))}function Ko(e){const t=e.points.some(E=>E.ticks>0),n={points:e.points.map(E=>({n:E.n,y:E.ns})),fit:null,format:sa,axis:b("TIME_AXIS_TIME")};n.fit=ta(n.points);const s={points:e.points.map(E=>({n:E.n,y:E.ticks})),fit:null,format:Ps,axis:b("TIME_AXIS_TICKS")};s.fit=t?ta(s.points):null;let i=t?"ticks":"time",a=!1;const o=w("p",{class:"text-sm font-semibold text-foreground","data-timing-verdict":""}),l=w("div",{class:"rounded-md border border-border bg-background p-2 overflow-x-auto"}),r=w("div",{class:"flex flex-wrap items-center gap-2"}),c=()=>{const E=i==="ticks"?s:n,g=E.fit;o.textContent=g?g.close?b("TIME_BETWEEN",{a:Gn(g.best,g),b:Gn(g.close,g)}):b("TIME_GROWS",{k:Gn(g.best,g)}):b("TIME_NO_FIT"),o.dataset.timingVerdict=g?g.best.key:"",l.replaceChildren(Uo(E,a)),r.querySelectorAll("button").forEach(T=>{const M=T.dataset.mode===i||T.dataset.scale===(a?"log":"linear");T.setAttribute("aria-pressed",String(M)),T.classList.toggle("viz-toggle-on",M)})},u=(E,g,T)=>w("button",{type:"button",class:`${Te.small} viz-toggle`,...g,onclick:()=>{T(),c()}},E);t&&r.append(u(b("TIME_MODE_TICKS"),{"data-action":"timing-mode","data-mode":"ticks"},()=>i="ticks"),u(b("TIME_MODE_TIME"),{"data-action":"timing-mode","data-mode":"time"},()=>i="time"),w("span",{class:"mx-1 h-5 w-px bg-border"})),r.append(u(b("TIME_SCALE_LINEAR"),{"data-action":"timing-scale","data-scale":"linear"},()=>a=!1),u(b("TIME_SCALE_LOG"),{"data-action":"timing-scale","data-scale":"log"},()=>a=!0));const h=(E,g)=>g>0&&E[g-1]>0?`×${(E[g]/E[g-1]).toFixed(2)}`:"",f=e.points.map(E=>E.ns),y=e.points.map(E=>E.ticks),x=E=>w("td",{class:"px-2 py-1 text-right tabular-nums font-mono"},E),S=E=>w("th",{class:"px-2 py-1 text-right font-medium text-muted-foreground"},E),I=e.points.length?w("div",{class:"max-h-56 overflow-auto rounded-md border border-border w-fit max-w-full"},w("table",{class:"text-xs","data-timing-table":""},w("thead",{class:"bg-muted sticky top-0"},w("tr",null,S("n"),S(b("TIME_AXIS_TIME")),S("×"),...t?[S(b("TIME_COL_TICKS")),S("×")]:[])),w("tbody",null,e.points.map((E,g)=>w("tr",{class:"border-t border-border"},x(String(E.n)),x(sa(E.ns)),x(h(f,g)),...t?[x(Ps(E.ticks)),x(h(y,g))]:[]))))):null,k=w("section",{class:"space-y-2","data-timing":e.fn},w("div",{class:"flex flex-wrap items-baseline gap-x-3 gap-y-1"},w("span",{class:"font-mono text-sm font-semibold text-foreground"},`${e.fn}(n)`),o),e.points.length?r:null,e.points.length?l:null,t?w("p",{class:"text-xs text-muted-foreground","data-timing-source":""},b("TIME_TICKS_NOTE")):null,w("p",{class:`text-xs ${e.stop==="error"||e.stop==="signature"||e.stop==="memory"||e.stop==="stack"?"cr-text-error font-medium":"text-muted-foreground"}`,"data-timing-stop":e.stop??"killed"},Fo(e)),I);return e.points.length?c():o.textContent="",k}const Go=e=>{let t=5381;for(let n=0;n<e.length;n++)t=Math.imul(t,33)^e.charCodeAt(n)|0;return(t>>>0).toString(36)},ws=e=>`${e.fn}\0${e.args.map(t=>t[2]??t[1]).join("\0")}`,Ln=40,aa=66,Is=12,oa=28,Wo=10,Zo=44,Yo=(e,t)=>e.length>t?`${e.slice(0,t-1)}…`:e;function Js(e,t=Zo){return Yo(`${e.fn}(${e.args.map(([,n])=>n).join(", ")})`,t)}function js(e){return e.end===void 0?"":e.err!==void 0?`✗ ${e.err}`:e.none?"→ ✓":`→ ${e.ret??""}`}function Xo(e,t,n=new Set){const s=new Map,i=[],a=new Map,o=new Map;for(const I of e)o.set(ws(I),(o.get(ws(I))??0)+1);const l=new Map,r=new Map;let c=0;for(const I of e){const k=ws(I),E=a.get(k);E!==void 0?c++:a.set(k,I.id);const g=l.get(I.parent)??(n.has(I.parent)&&s.has(I.parent)?I.parent:void 0);if(g!==void 0){l.set(I.id,g),r.set(g,(r.get(g)??0)+1);continue}const T=s.get(I.parent),M=Js(I),R=Math.ceil(Math.max(t(M,"mono"),t(js(I),"small")+30,24))+Wo*2,V={call:I,x:0,y:0,w:R,depth:T?T.depth+1:0,children:[],same:o.get(k)??1,key:k};E!==void 0&&(V.repeatOf=E),s.set(I.id,V),(T?T.children:i).push(V)}for(const[I,k]of r)s.get(I).folded=k;const u=new Map,h=[...s.values()];for(let I=h.length-1;I>=0;I--){const k=h[I],E=k.children.reduce((g,T)=>g+u.get(T),0)+Is*Math.max(0,k.children.length-1);u.set(k,Math.max(k.w,E))}let f=0;const y=[];let x=0;for(const I of i)y.push([I,x]),x+=u.get(I)+oa;for(;y.length;){const[I,k]=y.pop(),E=u.get(I);I.x=k+E/2,I.y=I.depth*aa,f=Math.max(f,I.depth);const g=I.children.reduce((M,R)=>M+u.get(R),0)+Is*Math.max(0,I.children.length-1);let T=k+(E-g)/2;for(const M of I.children)y.push([M,T]),T+=u.get(M)+Is}const S=[];for(const I of e)S[I.at]={call:I,end:!1},I.end!==void 0&&(S[I.end]={call:I,end:!0});return{nodes:h,byId:s,w:Math.max(40,x-oa)+4,h:f*aa+Ln+6,depth:h.length?f+1:0,repeated:c,events:S.filter(I=>I!==void 0),shownAs:l}}function Qo(e,t){const n=e.events[t],s=n?n.end?n.call.end:n.call.at:-1,i=n?e.shownAs.get(n.call.id)??n.call.id:-1,a=[],o=[];let l;for(const r of e.nodes){const c=r.call;if(c.at>s)continue;const u=c.end===void 0||c.end>s,h=i===c.id,f=e.byId.get(c.parent);if(f){const g=f.y+Ln,T=r.y,M=(g+T)/2;o.push({type:"edge",d:`M${f.x},${g} C${f.x},${M} ${r.x},${M} ${r.x},${T}`,cls:`viz-edge viz-call-edge${u?" viz-call-edge-live":""}`,arrow:!1})}const y=!u,x=["viz-call",u?"viz-call-live":"",h?"viz-call-now":"",r.repeatOf!==void 0?"viz-call-repeat":""].filter(Boolean).join(" "),S=c.args.map(([g,T])=>`${g} = ${T}`).join(", "),I=`#${c.id} ${c.fn}(${S})${y?` ${js(c)}`:""}${r.repeatOf!==void 0?` · same as #${r.repeatOf}`:""}${r.same>1?` · ×${r.same}`:""}`,k=r.same>1?`call:${Go(r.key)}`:void 0;if(a.push({type:"rect",x:r.x-r.w/2,y:r.y,w:r.w,h:Ln,cls:`${x}${r.folded?" viz-call-folded":""}`,r:6,title:I,call:c.id,...k?{link:k}:{}}),a.push({type:"text",x:r.x,y:r.y+13,text:Js(c),cls:"viz-call-text",font:"mono",anchor:"middle",title:I,call:c.id}),y){const g=js(c);a.push({type:"text",x:r.x,y:r.y+29,text:g,cls:c.err!==void 0?"viz-call-err":"viz-call-ret",font:"small",anchor:"middle",title:I,call:c.id})}[r.same>1&&r.repeatOf===void 0?`×${r.same}`:"",r.folded?`+${r.folded}`:""].filter(Boolean).forEach((g,T)=>{const M=r.x+r.w/2-4-T*26;a.push({type:"rect",x:M-22,y:r.y+Ln-9,w:22,h:13,r:6,cls:g.startsWith("+")?"viz-call-badge viz-call-badge-fold":"viz-call-badge",call:c.id}),a.push({type:"text",x:M-11,y:r.y+Ln-2.5,text:g,cls:"viz-call-badge-text",font:"small",anchor:"middle",call:c.id})}),h&&(l={x:r.x,y:r.y})}return{w:e.w,h:e.h,shapes:[...o,...a],...l?{focus:l}:{}}}const Fe=e=>typeof e=="object"&&e!==null&&typeof e.r=="number",Jt=e=>typeof e=="object"&&e!==null&&typeof e.t=="string",qo=["info","element","elem","data","value","val","item","key","content"],Ts=5e3,Jo=20;function Ta(e){const t=[];for(const n of e.vals){if(!("check"in n))continue;const s=/\(([^]*)\)\s*$/.exec(n.name??"")?.[1]?.trim()??"";t.push(er(e,n.check,s))}return t}function er(e,t,n){const s={kind:t.kind,what:n,problems:[],nodes:new Map,cells:new Map},i=new tr(e,s);return t.kind==="bst"||t.kind==="avl"?i.tree(t.v,t.kind==="avl"):t.kind==="heap"||t.kind==="minheap"?i.heap(t.v,t.kind==="minheap"):i.list(t.v),s}class tr{constructor(t,n){this.snap=t,this.r=n}snap;r;obj(t){return this.snap.objs[String(t)]}fields(t){return t&&Array.isArray(t.f)?t.f:[]}field(t,n){return this.fields(t).find(s=>n.test(s[0]))}problem(t,n){this.r.problems.length<Jo&&this.r.problems.push({key:t,params:n})}mark(t,n){const s=this.r.nodes.get(t);(s===void 0||!s.includes(n))&&this.r.nodes.set(t,s?`${s} ${n}`:n)}text(t){if(t==null)return"null";if(Jt(t))return t.v;const n=this.obj(t.r);if(!n)return"?";const s=this.field(n,/^key$/i);return s&&Jt(s[1])?s[1].v:n.s??n.c}label(t){const n=this.fields(t);for(const s of qo){const i=n.find(a=>a[0].toLowerCase()===s);if(i)return i[1]}return n.find(s=>Jt(s[1]))?.[1]??null}compare(t,n){const s=this.text(t),i=this.text(n),a=Number(s),o=Number(i);return s.trim()!==""&&i.trim()!==""&&Number.isFinite(a)&&Number.isFinite(o)?a-o:s<i?-1:s>i?1:0}sides(t){const n=this.fields(t),s=n.find(o=>/^left$/i.test(o[0])),i=n.find(o=>/^right$/i.test(o[0]));if(s&&i)return[s[0],i[0]];const a=n.filter(o=>!/^(parent|up|father)$/i.test(o[0])&&(o[2]===t.c||Fe(o[1])&&this.obj(o[1].r)?.c===t.c));return a.length===2?[a[0][0],a[1][0]]:null}rootOf(t){if(!Fe(t))return t===null?null:void 0;const n=this.obj(t.r);if(!n||n.k!=="obj")return;if(this.sides(n))return t;const s=this.field(n,/^(root|top|head|tree)$/i);if(s&&(s[1]===null||Fe(s[1])&&this.obj(s[1].r)&&this.sides(this.obj(s[1].r))))return s[1]}tree(t,n){const s=this.rootOf(t);if(s===void 0){this.r.missing=!0;return}if(s===null)return;const i=new Set;let a=null;const o=r=>this.field(r,/^(height|h|ht)$/i),l=(r,c,u,h)=>{if(!Fe(r))return-1;const f=this.obj(r.r);if(!f||h>Ts)return-1;if(i.has(r.r))return this.mark(r.r,"↺"),this.problem("CHECK_TREE_TWICE",{value:this.text(this.label(f))}),-1;i.add(r.r);const y=this.label(f);c&&this.compare(y,c.v)<=0&&(this.mark(r.r,">"),this.problem("CHECK_BST_RIGHT",{value:this.text(y),bound:c.text})),u&&this.compare(y,u.v)>=0&&(this.mark(r.r,"<"),this.problem("CHECK_BST_LEFT",{value:this.text(y),bound:u.text}));const x=this.sides(f),S=x?this.fields(f).find(M=>M[0]===x[0])[1]:null,I=x?this.fields(f).find(M=>M[0]===x[1])[1]:null,k={v:y,text:this.text(y)},E=l(S,c,k,h+1),g=l(I,k,u,h+1),T=Math.max(E,g)+1;if(n){const M=E-g;Math.abs(M)>1&&(this.mark(r.r,`bf=${M}`),this.problem("CHECK_AVL_BALANCE",{value:k.text,bf:M,left:E+1,right:g+1}));const R=o(f);if(R&&Jt(R[1])&&Number.isFinite(Number(R[1].v))){const V=Number(R[1].v);a===null&&T===0&&(a=V===1?1:0);const X=T+(a??0);a!==null&&V!==X&&(this.mark(r.r,`${R[0]}=${V}≠${X}`),this.problem("CHECK_AVL_HEIGHT",{value:k.text,field:R[0],stored:V,real:X}))}}return T};n&&(a=this.findLeafHeight(s)),l(s,null,null,0)}findLeafHeight(t){const n=[t],s=new Set;for(;n.length&&s.size<Ts;){const i=n.pop();if(!Fe(i)||s.has(i.r))continue;s.add(i.r);const a=this.obj(i.r);if(!a)continue;const o=this.sides(a),l=o?o.map(r=>this.fields(a).find(c=>c[0]===r)[1]):[];if(l.every(r=>!Fe(r))){const r=this.field(a,/^(height|h|ht)$/i);if(r&&Jt(r[1]))return Number(r[1].v)===1?1:0}n.push(...l)}return null}heap(t,n){if(!Fe(t)){this.r.missing=t!==null;return}let s=t.r,i=this.obj(s),a=null;if(i?.k==="obj"){const h=this.fields(i).filter(y=>Fe(y[1])&&["arr","coll"].includes(this.obj(y[1].r)?.k??""));if(h.length!==1){this.r.missing=!0;return}const f=this.field(i,/^(size|length|count|n|used|numelements|len)$/i);f&&Jt(f[1])&&Number.isFinite(Number(f[1].v))&&(a=Number(f[1].v)),s=h[0][1].r,i=this.obj(s)}if(!i||i.k!=="arr"&&i.k!=="coll"){this.r.missing=!0;return}this.r.heapArray=s;const o=Array.isArray(i.e)?i.e:[],l=Math.min(o.length,a??o.length),r=l>1&&o[0]===null&&o.slice(1,l).every(h=>h!==null),c=r?2:1,u=new Map;for(let h=c;h<l;h++){const f=Math.floor(r?h/2:(h-1)/2);if(o[h]===null||o[f]===null)continue;const y=this.compare(o[h],o[f]);(n?y<0:y>0)&&(u.set(h,n?"<":">"),this.problem(n?"CHECK_MINHEAP":"CHECK_HEAP",{i:h,value:this.text(o[h]),p:f,parent:this.text(o[f])}))}u.size&&this.r.cells.set(s,u)}list(t){if(t===null)return;if(!Fe(t)){this.r.missing=!0;return}let n=this.obj(t.r),s,i=t;if(n&&n.k==="obj"&&!this.nextField(n)){const h=this.field(n,/^(first|head|front|top|start)$/i);if(!h){this.r.missing=!0;return}s=n,i=h[1],n=Fe(i)?this.obj(i.r):void 0}if(i===null){this.checkCount(s,0,null);return}if(!n||n.k!=="obj"||!Fe(i)){this.r.missing=!0;return}const a=this.nextField(n);if(!a){this.r.missing=!0;return}const o=this.fields(n).find(h=>/^(pred|prev|previous|back)$/i.test(h[0]))?.[0]??null,l=new Map;let r=i,c=null,u=null;for(;Fe(r)&&l.size<Ts;){const h=this.obj(r.r);if(!h)break;if(l.has(r.r)){this.mark(r.r,"↺"),u!==null&&this.mark(u,"↺"),this.problem("CHECK_LIST_CYCLE",{value:this.text(this.label(h)),n:l.size});return}if(l.set(r.r,l.size),o){const f=this.fields(h).find(x=>x[0]===o)?.[1];(c===null?f===null:Fe(f)&&f.r===c)||(this.mark(r.r,`${o}✗`),this.problem(c===null?"CHECK_LIST_FIRST_PREV":"CHECK_LIST_PREV",{value:this.text(this.label(h)),prev:o,before:c===null?"":this.text(this.label(this.obj(c)))}))}c=r.r,u=r.r,r=this.fields(h).find(f=>f[0]===a)?.[1]??null}this.checkCount(s,l.size,u)}nextField(t){const n=this.fields(t).filter(a=>a[2]===t.c||Fe(a[1])&&this.obj(a[1].r)?.c===t.c),s=n.find(a=>/^(succ|next|link|nxt|successor)$/i.test(a[0]));if(s)return s[0];const i=n.filter(a=>!/^(pred|prev|previous|back|parent)$/i.test(a[0]));return i.length===1?i[0][0]:null}checkCount(t,n,s){if(!t)return;const i=this.field(t,/^(size|length|count|n|len)$/i);i&&Jt(i[1])&&Number(i[1].v)!==n&&this.problem("CHECK_LIST_SIZE",{field:i[0],stored:i[1].v,real:n});const a=this.field(t,/^(last|tail|rear|end)$/i);a&&((s===null?a[1]===null:Fe(a[1])&&a[1].r===s)||(Fe(a[1])&&this.mark(a[1].r,`${a[0]}✗`),this.problem("CHECK_LIST_LAST",{field:a[0],value:this.text(Fe(a[1])?this.label(this.obj(a[1].r)):null),last:s===null?"null":this.text(this.label(this.obj(s)))})))}}const K=22,Bt=20,De=8,ra=46,Ls=16,ot=26,ye=14,on=15,rn=15,mt=4,nr=24,la=40,fe=16,wn=56,Dn=12,Pn=8,Ns=30,jn=600,sr=40,ir=24,ar=64,or=400,le=e=>typeof e=="object"&&e!==null&&typeof e.r=="number",je=e=>typeof e=="object"&&e!==null&&typeof e.t=="string",hn=(e,t=nr)=>e.length>t?`${e.slice(0,t-1)}…`:e;function At(e,t=!1){if(e==null)return"null";if(!je(e))return"•";const n=e.t==="String"||e.t==="str"||e.t==="string"?`"${e.v}"`:e.t==="char"||e.t==="Character"?`'${e.v}'`:String(e.v);return t?n:hn(n)}const $s=e=>je(e)?`${e.t}: ${At(e,!0)}`:void 0,ca=(e,t)=>JSON.stringify(e)===JSON.stringify(t),rr={height:"h",balance:"bf",balancefactor:"bf",count:"n"},lr=["info","element","elem","data","value","val","item","key","content"],La=new Set(["parent","up","father"]),cr=new Set(["pred","prev","previous","back"]),ur=["succ","next","link","nxt","successor"];function hr(e){const t=new Map(e.map(l=>[l.toLowerCase(),l])),n=e.find(l=>/^(first_?child|child|firstson|leftmostchild)$/i.test(l)),s=e.find(l=>/^(sibling|next_?sibling|right_?sibling|brother)$/i.test(l));if(n&&s)return{kind:"nary",child:n,sibling:s};const i=e.filter(l=>!La.has(l.toLowerCase()));if(t.has("left")&&t.has("right"))return{kind:"binary",left:t.get("left"),right:t.get("right")};const a=i.find(l=>cr.has(l.toLowerCase()))??null,o=i.filter(l=>l!==a);if(o.length===1)return{kind:"list",next:o[0],prev:a};if(o.length===2&&!a){const l=o.find(r=>ur.includes(r.toLowerCase()));return l?{kind:"list",next:l,prev:o.find(r=>r!==l)}:{kind:"binary",left:o[0],right:o[1]}}return null}function dr(e,t,n,s={}){const i=e.objs,a=d=>i[String(d)],o=d=>t?.objs[String(d)],l=d=>t&&!o(d)?" viz-new":"",r=(d,m,p)=>t&&p&&!ca(d,m)?" viz-changed":"",c=d=>Array.isArray(d.e)?d.e:[],u=d=>d&&Array.isArray(d.f)?d.f:[],h=(d,m="mono")=>n(d,m),f=new Map;for(const d of Object.values(i)){if(d.k!=="obj")continue;const m=f.get(d.c)??new Set;for(const p of u(d))(p[2]===d.c||le(p[1])&&i[String(p[1].r)]?.c===d.c)&&m.add(p[0]);f.set(d.c,m)}const y=new Map,x=d=>!d||d.k!=="obj"?null:(y.has(d.c)||y.set(d.c,hr([...f.get(d.c)??[]])),y.get(d.c)),S=(d,m)=>u(d).find(p=>p[0]===m)?.[1],I=d=>{if(!le(d))return null;const m=a(d.r);if(!m||m.k!=="obj")return null;const p=u(m),v=A=>p.find(j=>A.test(j[0])&&je(j[1]))?.[1],_=v(/^(from|fromvertex|fromnode|src|source|u|start|begin)$/i),L=v(/^(to|tovertex|tonode|dest|destination|target|v|end)$/i);if(!_||!L)return null;const $=v(/^(weight|w|cost|dist|distance|len|length|price)$/i);return[_.v,L.v,$?$.v:null]},k=new Map,E=d=>{if(!le(d))return null;if(k.has(d.r))return k.get(d.r);const m=a(d.r);let p=null;const v=I(d);if(v)p=`${v[0]}–${v[1]}${v[2]!==null?` (${v[2]})`:""}`;else if(m&&m.k==="obj"&&!x(m)){const _=u(m),L=_.every($=>!le($[1]));L&&m.s!==void 0?p=m.s:L&&_.length>0&&_.length<=3&&(p=`${m.c}{${_.map($=>`${$[0]}=${At($[1])}`).join(", ")}}`)}return k.set(d.r,p),p},g=d=>le(d)?e.sentinels?.[String(d.r)]??null:null,T=d=>{if(!le(d))return At(d);const m=g(d);if(m!==null)return hn(m);const p=E(d);return p===null?null:hn(p)},M=d=>le(d)?g(d)!==null?`static ${g(d)}`:E(d)??void 0:$s(d),R=new Map;for(const[d,m]of Object.entries(i)){if(m.k!=="obj")continue;const p=u(m),v=p.filter(C=>le(C[1])&&a(C[1].r)?.k==="arr");if(v.length!==1)continue;const _=v[0][1].r,L=a(_),$=L.n??c(L).length,A=new Map;for(const C of p)je(C[1])&&/^(int|Integer|long|Long|short)$/.test(C[1].t)&&Number.isFinite(Number(C[1].v))&&A.set(C[0].toLowerCase(),Number(C[1].v));const j={marks:[],heap:/heap/i.test(m.c)},H=["length","size","count","n","used","numelements","num","len"].find(C=>A.has(C));if(A.has("front")&&A.has("rear")){const C=A.get("front"),Z=A.get("rear"),ne=H?A.get(H):null;j.live=se=>ne!==null?$>0&&((se-C)%$+$)%$<ne:C<=Z?se>=C&&se<Z:se>=C||se<Z,j.marks.push({name:"front",i:C},{name:"rear",i:Z}),$>=3&&$<=ir&&(j.ring={front:C,rear:Z})}else if(A.has("depth")){const C=A.get("depth");j.live=Z=>Z<C,j.marks.push({name:"top",i:C-1})}else if(A.has("top")){const C=A.get("top");j.live=Z=>Z<=C,j.marks.push({name:"top",i:C})}else if(H){const C=A.get(H);j.live=Z=>Z<C}(j.live||j.marks.length||j.heap)&&R.set(_,j)}for(const[d,m]of Object.entries(i)){if(m.k!=="coll")continue;const p=m.n??c(m).length,v={marks:[],heap:/^Priority(Blocking)?Queue$|^priority_queue</.test(m.c)};(m.c==="Stack"||/^stack</.test(m.c))&&p>0?v.marks.push({name:"top",i:p-1}):/^queue</.test(m.c)&&p>0?v.marks.push(...p>1?[{name:"front",i:0},{name:"back",i:p-1}]:[{name:"front",i:0}]):/Deque$|^LinkedList$|^deque$/.test(m.c)&&p>0&&v.marks.push(...p>1?[{name:"first",i:0},{name:"last",i:p-1}]:[{name:"first",i:0}]),(v.marks.length||v.heap)&&R.set(Number(d),v)}const V=new Map;for(const d of Object.values(i))for(const m of u(d))le(m[1])&&!V.has(m[1].r)&&V.set(m[1].r,{o:d,field:m[0]});const X=new Map;for(const d of e.vals)"v"in d&&le(d.v)&&d.name&&X.set(d.v.r,d.name);const J=(d,m)=>{const p=V.get(d);return p&&(/graph/i.test(p.o.c)||m.test(p.field))||m.test(X.get(d)??"")},Ee=d=>je(d)?d.v:T(d)??"?",ke=new Map;for(const[d,m]of R)m.marks.length&&ke.set(d,[...m.marks]);const pe=[],xe=new Map,Se=new Map;e.vals.forEach(d=>{if(!("at"in d)&&!("cell"in d)&&!("range"in d))return;const m=e.vals[d.target],v=("id"in d&&typeof d.id=="number"?d.id:null)??(m&&"v"in m&&le(m.v)?m.v.r:null),_=v===null?void 0:a(v);"range"in d?v!==null&&_&&(_.k==="arr"||_.k==="coll")&&!ct(_)?Se.set(v,[...Se.get(v)??[],d.range]):pe.push(d):"cell"in d?v!==null&&_&&ct(_)?xe.set(v,[...xe.get(v)??[],d.cell]):pe.push(d):v!==null&&_&&(_.k==="arr"||_.k==="coll")?ke.set(v,[...ke.get(v)??[],...d.at]):pe.push(d)});const be=e.vals.flatMap(d=>"node"in d?d.node:[]),Ne=new Map,st=new Map;for(const d of be){const m=d.name??"?";le(d.v)?Ne.set(d.v.r,[...Ne.get(d.v.r)??[],m]):je(d.v)&&st.set(d.v.v,[...st.get(d.v.v)??[],m])}for(const d of e.heaps??[]){const m=R.get(d);m?m.heap=!0:R.set(d,{marks:[],heap:!0})}const gt=new Map,_t=new Map;for(const d of Ta(e)){for(const[m,p]of d.nodes)gt.set(m,gt.has(m)?`${gt.get(m)} ${p}`:p);for(const[m,p]of d.cells)_t.set(m,new Map([..._t.get(m)??[],...p]));if(d.heapArray!==void 0){const m=R.get(d.heapArray);m?m.heap=!0:R.set(d.heapArray,{marks:[],heap:!0})}}const rt=new Map,Zt=new Set,Ot=[],lt=new Set;function ct(d){const m=v=>v.k==="arr"||v.k==="coll"&&/^(list|tuple|ndarray)$/.test(v.c);if(!m(d)||!c(d).length||c(d).length>la)return null;const p=[];for(const v of c(d)){if(!le(v))return null;const _=a(v.r);if(!_||!m(_)||c(_).length>la||c(_).some(le))return null;p.push(_)}return p}const it=new Map,Me=new Map,ut=[];function Xe(d,m,p,v,_){const L=le(d)?`r:${d.r}`:je(d)?`v:${d.v}`:null;L&&ut.push({type:"rect",x:m,y:p,w:v,h:_,cls:"viz-link-zone viz-link-cell",link:L})}function kt(d,m){const p=d.i<0||d.i>=m,v=d.name!==null&&d.name!==String(d.i)?d.name:"";return{text:p?v?`${v}=${d.i}`:String(d.i):v||String(d.i),out:p}}function Oe(d){const m=it.get(d);if(m)return m;const p=a(d);let v;const _=x(p);if(!p)v=Yt(d);else if(_?.kind==="binary"||_?.kind==="nary")v=ja(d,_);else if(_?.kind==="list")v=Va(d,_);else if(p.k==="obj")v=fn(d,p);else if(p.k==="map")v=me(Pa(d,p),ve(p));else{const L=ct(p);L?v=me(Da(d,p,L),Mt(d,L)):$e(d,p)?v=tn(d,p):c(p).some($=>le($)&&T($)===null)?v=me(Ca(d,p),at(d,p)??Ct(d,p)):v=me(Ra(d,p),jt(p)??at(d,p)??Q(d,p)??te(d,p))}return it.set(d,v),v}function xt(d){return{w:h(d,"small")+4,h:14,draw:(m,p,v)=>v.push({type:"text",x:m,y:p+7,text:d,cls:"viz-summary",font:"small"})}}const Be=d=>V.get(d)?.o.c??"",Qe=d=>{if(!le(d))return null;const m=a(d.r);if(!m||m.k!=="obj")return null;const p=S(m,u(m).find(_=>/^key$/i.test(_[0]))?.[0]??"");if(p===void 0)return null;const v=u(m).find(_=>/^(value|val|element|elem|data|info)$/i.test(_[0]))?.[1];return{key:p,value:v}};function $e(d,m){if(m.k!=="arr"&&!(m.k==="coll"&&m.c==="list")||!c(m).length)return!1;const p=c(m);return(/OBHT|open|probing|linear|hashtable/i.test(Be(d))||p.some(_=>g(_)!==null))&&p.every(_=>_===null||g(_)!==null||Qe(_)!==null)&&p.some(_=>Qe(_)!==null||g(_)!==null)}function tn(d,m){const p=c(m),v=wt(m),_=p.map(z=>{const P=g(z);if(z===null)return{key:"",value:"",state:"empty"};if(P!==null)return{key:hn(P),value:"",state:"former"};const B=Qe(z);return{key:T(B.key)??"•",value:B.value===void 0?"":T(B.value)??"•",state:"used"}}),L=_.filter(z=>z.state==="used").length,$=_.filter(z=>z.state==="former").length,A=`n=${L}${$?` · former ${$}`:""} · m=${p.length} · α=${(L/p.length).toFixed(2)}`,j=Math.max(h(String(p.length-1),"small")+10,20),H=Math.max(ot,..._.map(z=>h(z.key)+12)),C=_.some(z=>z.value)?Math.max(ot,..._.map(z=>h(z.value)+12)):0,Z=ke.get(d)??[],ne=Z.length?Math.max(...Z.map(z=>h(`◀ ${kt(z,p.length).text}`,"small")))+8:0,se=j+H+C,ue=Math.max(se+ne,h(v,"small")+4,h(A,"small")+4),W=ye+p.length*K+18,ee=o(d);return{id:d,w:ue,h:W,slots:[],draw:(z,P,B)=>{B.push({type:"text",x:z,y:P+ye/2,text:v,cls:"viz-class-small",font:"small"}),_.forEach((Y,ie)=>{const O=P+ye+ie*K,F=ee?c(ee):[],N=r(p[ie],F[ie],ee!==void 0&&ie<F.length),D=_t.get(d)?.has(ie)?" viz-cell-bad":"",U=Y.state==="used"?"":Y.state==="former"?" viz-former":" viz-stale";B.push({type:"text",x:z+j-6,y:O+K/2,text:String(ie),cls:"viz-index",font:"small",anchor:"end"}),B.push({type:"rect",x:z+j,y:O,w:H+C,h:K,cls:`viz-cell${N}${U}${D}`,title:M(p[ie])??Y.state}),C&&Y.state==="used"&&B.push({type:"rect",x:z+j+H,y:O,w:0,h:K,cls:"viz-line"}),Y.state!=="used"?B.push({type:"text",x:z+j+(H+C)/2,y:O+K/2,text:Y.state==="empty"?"—":Y.key,cls:"viz-null",font:"mono",anchor:"middle"}):(B.push({type:"text",x:z+j+H/2,y:O+K/2,text:Y.key,cls:"viz-value",font:"mono",anchor:"middle"}),C&&Y.value&&B.push({type:"text",x:z+j+H+C/2,y:O+K/2,text:Y.value,cls:"viz-value",font:"mono",anchor:"middle"})),Xe(p[ie],z+j,O,H+C,K)});const ce=new Map;for(const Y of Z){const ie=Math.max(-1,Math.min(Y.i,p.length)),O=ce.get(ie)??0;ce.set(ie,O+1);const F=kt(Y,p.length);B.push({type:"text",x:z+se+6,y:P+ye+(ie<0?-.5:ie)*K+K/2+O*11,text:`◀ ${F.text}`,cls:F.out?"viz-mark viz-mark-out":"viz-mark",font:"small"})}B.push({type:"text",x:z,y:P+ye+p.length*K+10,text:A,cls:"viz-summary",font:"small"})}}}function Ct(d,m){if(m.k!=="arr"&&!(m.k==="coll"&&m.c==="list")||!/CBHT|chain|hash|bucket/i.test(`${Be(d)} ${V.get(d)?.field??""} ${X.get(d)??""}`))return null;const p=c(m);let v=0,_=0;for(const L of p){if(L===null)continue;if(!le(L))return null;const $=x(a(L.r));if($?.kind!=="list")return null;let A=0;const j=new Set;for(let H=L;le(H)&&!j.has(H.r)&&A<jn;H=S(a(H.r),$.next))j.add(H.r),A++;v+=A,_=Math.max(_,A)}return xt(`n=${v} · m=${p.length} · α=${(v/Math.max(1,p.length)).toFixed(2)} · max ${_}`)}function Q(d,m){const p=R.get(d);if(!p?.ring)return null;const v=c(m),_=v.length,L=v.map(se=>se===null?"":hn(T(se)??"•",6)),$=Math.max(fe,...L.map(se=>h(se)/2+6)),A=Math.max(64,_*(2*$+14)/(2*Math.PI)),j=Math.max(h("front, rear","small"),40)+8,H=A+$+j,C=A+$+16,{front:Z,rear:ne}=p.ring;return{w:2*H,h:2*(A+$)+30,draw:(se,ue,W)=>{W.push({type:"circle",x:se+H,y:ue+C,r:A,cls:"viz-ring-line"});for(let ee=0;ee<_;ee++){const z=2*Math.PI*ee/_-Math.PI/2,P=se+H+A*Math.cos(z),B=ue+C+A*Math.sin(z),ce=p.live?p.live(ee):!0;pn(P,B,L[ee],`viz-node${ce?"":" viz-stale"}`,M(v[ee]),W);const Y=se+H+(A-$-9)*Math.cos(z),ie=ue+C+(A-$-9)*Math.sin(z);W.push({type:"text",x:Y,y:ie,text:String(ee),cls:"viz-index",font:"small",anchor:"middle"});const O=[ee===Z?"front":"",ee===ne?"rear":""].filter(Boolean).join(", ");if(O){const F=se+H+(A+$+6)*Math.cos(z),N=ue+C+(A+$+6)*Math.sin(z);W.push({type:"text",x:F,y:N,text:O,cls:"viz-mark",font:"small",anchor:Math.cos(z)>.3?"start":Math.cos(z)<-.3?"end":"middle"})}}}}}function te(d,m){const p=V.get(d),v=`${p?.field??""} ${X.get(d)??""}`,_=/union|disjoint|dsu|^uf$|find|partition/i.test(p?.o.c??"");if(!/\b(parent|parents|par|root|roots|leader|uf)\b/i.test(v)&&!(_&&/\b(p|id|ids)\b/i.test(v)))return null;const L=c(m),$=L.length;if($<2||$>ar||(m.n??$)>$)return null;const A=[];for(const z of L){if(!je(z)||!/^-?\d+$/.test(z.v))return null;const P=Number(z.v);if(P>=$)return null;A.push(P)}const j=z=>A[z]===z||A[z]<0;for(let z=0;z<$;z++){let P=z;for(let B=0;B<=$&&!j(P);B++)P=A[P];if(!j(P))return null}const H=Array.from({length:$},()=>[]);for(let z=0;z<$;z++)j(z)||H[A[z]].push(z);const C=[...Array($).keys()].filter(j);C.length;const Z=Math.max(2*fe+8,h(String($-1))+18),ne=new Map;let se=0,ue=0;const W=(z,P)=>{if(ue=Math.max(ue,P),!H[z].length)return ne.set(z,{x:se++*Z+Z/2,d:P}),ne.get(z).x;const B=H[z].map(ce=>W(ce,P+1));return ne.set(z,{x:(B[0]+B[B.length-1])/2,d:P}),ne.get(z).x};for(const z of C)W(z,0),se+=.4;const ee=wn-10;return{w:se*Z,h:ue*ee+2*fe+4,draw:(z,P,B)=>{const ce=Y=>({px:z+ne.get(Y).x,py:P+fe+ne.get(Y).d*ee});for(let Y=0;Y<$;Y++){if(j(Y))continue;const ie=ce(Y),O=ce(A[Y]);B.push({type:"edge",d:`M${ie.px},${ie.py-fe} L${O.px},${O.py+fe}`,cls:"viz-edge viz-tree-edge"})}for(let Y=0;Y<$;Y++){const{px:ie,py:O}=ce(Y);pn(ie,O,String(Y),`viz-node${j(Y)?" viz-root":""}`,j(Y)?`root ${Y}${A[Y]<0?` (${A[Y]})`:""}`:`${Y} → ${A[Y]}`,B)}}}}function me(d,m){if(!m)return d;const p=12;return{...d,w:Math.max(d.w,m.w),h:d.h+p+m.h,draw:(v,_,L)=>{d.draw(v,_,L),m.draw(v,_+d.h+p,L)}}}function de(d,m,p=!1){if(!d.length||!m.length||d.length>sr||m.length>or)return null;const v=(P,B)=>`${P}\0${B}`,_=new Map(m.map(P=>[v(P.from,P.to),P])),L=p||m.every(P=>P.from===P.to||_.get(v(P.to,P.from))?.w===P.w),$=[],A=new Set;for(const P of m){const B=L?v(...[P.from,P.to].sort()):v(P.from,P.to);A.has(B)||(A.add(B),$.push(P))}const j=d.map(P=>hn(P,14)),H=j.map(P=>Math.max(fe,(h(P)+14)/2));for(const P of d)Zt.add(P);const C=Math.max(...H),Z=d.length===1?0:Math.max(56,d.length*(2*C+22)/(2*Math.PI)),ne=$.some(P=>P.w!==null),se=C+(ne?22:12),ue=2*(Z+se),W=2*(Z+se),ee=new Map(d.map((P,B)=>[P,B])),z=P=>({cx:ue/2+Z*Math.cos(-Math.PI/2+2*Math.PI*P/d.length),cy:W/2+Z*Math.sin(-Math.PI/2+2*Math.PI*P/d.length)});return{w:ue,h:W,draw:(P,B,ce)=>{const Y=[];for(const ie of $){const O=ee.get(ie.from),F=ee.get(ie.to);if(O===void 0||F===void 0)continue;const N=z(O),D=z(F);let U,re;if(O===F){const q=B+N.cy-fe;ce.push({type:"edge",d:`M${P+N.cx-6},${q} C${P+N.cx-24},${q-30} ${P+N.cx+24},${q-30} ${P+N.cx+6},${q}`,cls:"viz-edge viz-graph-edge",arrow:!L}),U=P+N.cx,re=q-26}else{const q=D.cx-N.cx,ae=D.cy-N.cy,he=Math.hypot(q,ae)||1,we=q/he,_e=ae/he,Ie=vt=>Math.min(Math.abs(we)>1e-6?H[vt]/Math.abs(we):1/0,Math.abs(_e)>1e-6?fe/Math.abs(_e):1/0),ft=P+N.cx+we*Ie(O),yt=B+N.cy+_e*Ie(O),Tt=P+D.cx-we*(Ie(F)+1),Lt=B+D.cy-_e*(Ie(F)+1),He=!L&&_.has(v(ie.to,ie.from))?14:0,Ue=(ft+Tt)/2-_e*He,We=(yt+Lt)/2+we*He;ce.push({type:"edge",d:He?`M${ft},${yt} Q${Ue},${We} ${Tt},${Lt}`:`M${ft},${yt} L${Tt},${Lt}`,cls:"viz-edge viz-graph-edge",arrow:!L}),U=He?(ft+Tt)/4+Ue/2:(ft+Tt)/2,re=He?(yt+Lt)/4+We/2:(yt+Lt)/2}if(ie.w!==null){const q=h(ie.w,"small")+6;Y.push({type:"rect",x:U-q/2,y:re-7,w:q,h:14,r:3,cls:"viz-weight-bg"}),Y.push({type:"text",x:U,y:re,text:ie.w,cls:"viz-weight",font:"small",anchor:"middle"})}}ce.push(...Y),d.forEach((ie,O)=>{const F=z(O);pn(P+F.cx,B+F.cy,j[O],"viz-node viz-vertex",ie,ce),Ot.push({label:ie,cx:P+F.cx,cy:B+F.cy,half:H[O]})})}}}function ve(d){const m=c(d).filter(L=>Array.isArray(L)&&L.length===2);if(!m.length||m.some(L=>!je(L[0])))return null;const p=m.map(L=>L[0].v),v=new Set(p),_=[];for(const[L,$]of m){if($===null)continue;const A=le($)?a($.r):void 0;if(!A)return null;if(A.k==="coll"||A.k==="arr")for(const j of c(A)){if(!je(j)||!v.has(j.v))return null;_.push({from:L.v,to:j.v,w:null})}else if(A.k==="map")for(const j of c(A)){if(!Array.isArray(j)||!je(j[0])||!v.has(j[0].v)||!je(j[1]))return null;_.push({from:L.v,to:j[0].v,w:j[1].v})}else return null}return de(p,_)}function Mt(d,m){const p=m.length;if(m.some(H=>c(H).length!==p)||!J(d,/matri|adj|graph/i))return null;const v=m.map(H=>c(H).map(C=>je(C)?Number(C.v):NaN));if(v.some(H=>H.some(C=>!Number.isFinite(C)&&!Number.isNaN(C))))return null;const _=V.get(d)?.o;let L=p,$=Array.from({length:p},(H,C)=>String(C));if(_)for(const H of u(_)){je(H[1])&&/^(num_?vertices|n|size|vertexcount|nodes|count)$/i.test(H[0])&&Number(H[1].v)>=0&&Number(H[1].v)<=p&&(L=Number(H[1].v));const C=le(H[1])&&H[1].r!==d?a(H[1].r):void 0;C&&C.k==="arr"&&c(C).length>=p&&!c(C).some(Z=>le(Z)&&T(Z)===null)&&($=$.map((Z,ne)=>c(C)[ne]===null||c(C)[ne]===void 0?Z:Ee(c(C)[ne])))}const A=v.some(H=>H.some(C=>C!==0&&C!==1)),j=[];for(let H=0;H<L;H++)for(let C=0;C<L;C++)v[H][C]!==0&&!Number.isNaN(v[H][C])&&j.push({from:$[H],to:$[C],w:A?String(v[H][C]):null});return de($.slice(0,L),j)}function at(d,m){const p=c(m);if(!p.length||!J(d,/adj|graph|neighbo|edges/i))return null;const v=[];for(const[_,L]of p.entries()){if(L===null)continue;const $=le(L)?a(L.r):void 0;if(!$||$.k!=="coll"&&$.k!=="arr")return null;for(const A of c($)){const j=je(A)?Number(A.v):NaN;if(!Number.isInteger(j)||j<0||j>=p.length)return null;v.push({from:String(_),to:String(j),w:null})}}return de(p.map((_,L)=>String(L)),v)}function jt(d){const m=c(d);if(!m.length)return null;const p=[],v=[];for(const L of m){if(L===null)continue;const $=I(L);if(!$)return null;p.push({from:$[0],to:$[1],w:$[2]});for(const A of[$[0],$[1]])v.includes(A)||v.push(A)}return v.every(L=>/^-?\d+$/.test(L))&&v.sort((L,$)=>Number(L)-Number($)),de(v,p,!0)}function Yt(d){const m=h("…")+De*2;return{id:d,w:m,h:K,slots:[],draw:(p,v,_)=>{_.push({type:"rect",x:p,y:v,w:m,h:K,cls:"viz-box viz-cut",title:"not in this snapshot (limit)"}),_.push({type:"text",x:p+m/2,y:v+K/2,text:"…",cls:"viz-muted",font:"mono",anchor:"middle"})}}}function wt(d){const m=d.k==="obj"||d.k==="arr"?"":` (${d.n??c(d).length})`,p=d.c.replace(/^(List|Set|Map)(12|N|1)$/,"$1").replace(/^(Unmodifiable|Synchronized|Checked)(Random(Access)?)?/,"");return`${d.k==="arr"?d.c.replace(/\[\]$/,`[${d.n??c(d).length}]`):p}${m}`}function fn(d,m){const p=u(m),v=m.s!==void 0?`${m.c}  ${m.s}`:m.c,_=p.map(Z=>T(Z[1])),L=Math.max(0,...p.map(Z=>h(String(Z[0]),"label"))),$=Math.max(16,..._.map(Z=>Z===null?16:h(Z))),A=Math.max(h(v,"label")+De*2,L+$+De*3,60),j=Bt+Math.max(1,p.length)*K,H=o(d),C=[];return p.forEach((Z,ne)=>{le(Z[1])&&_[ne]===null&&C.push({x:A-De-4,y:Bt+ne*K+K/2,target:Z[1].r})}),{id:d,w:A,h:j,slots:C,draw:(Z,ne,se)=>{se.push({type:"rect",x:Z,y:ne,w:A,h:j,cls:`viz-box${l(d)}`,title:m.c}),se.push({type:"rect",x:Z+1,y:ne+1,w:A-2,h:Bt-1,cls:"viz-head"}),se.push({type:"text",x:Z+De,y:ne+Bt/2,text:v,cls:"viz-class",font:"label",title:m.s}),p.length||se.push({type:"text",x:Z+De,y:ne+Bt+K/2,text:"{ }",cls:"viz-muted",font:"mono"}),p.forEach((ue,W)=>{const ee=ne+Bt+W*K,z=u(H).find(B=>B[0]===ue[0]);r(ue[1],z?.[1],z!==void 0)&&se.push({type:"rect",x:Z+1,y:ee,w:A-2,h:K,cls:"viz-row-changed"}),W>0&&se.push({type:"rect",x:Z,y:ee,w:A,h:0,cls:"viz-line"}),se.push({type:"text",x:Z+De,y:ee+K/2,text:String(ue[0]),cls:"viz-field",font:"label",title:`${ue[2]} ${ue[0]}`}),_[W]===null?se.push({type:"dot",x:Z+A-De-4,y:ee+K/2,cls:"viz-dot"}):se.push({type:"text",x:Z+A-De,y:ee+K/2,text:_[W],cls:ue[1]===null?"viz-null":"viz-value",font:"mono",anchor:"end",title:M(ue[1])})})}}}function Ra(d,m){const p=c(m),v=R.get(d),_=(m.n??p.length)>p.length,L=p.map(N=>T(N)??"•"),$=L.map(N=>Math.max(ot,h(N)+10));_&&$.push(ot);const A=wt(m),j=$.reduce((N,D)=>N+D,0),H=ke.get(d)??[],C=m.n??p.length,Z=[];$.reduce((N,D)=>(Z.push(N+D/2),N+D),0);const ne=$.reduce((N,D)=>N+D,0),se=H.map(N=>{const D=Math.max(-1,Math.min(N.i,p.length)),U=kt(N,C),re=`▲ ${U.text}`,q=h(re,"small"),ae=D<0?"end":D>=p.length?"start":"middle",he=D<0?-4:D>=p.length?p.length?ne+4:ot+4:Z[D],we=ae==="middle"?he-q/2:ae==="start"?he:he-q;return{text:re,out:U.out,anchor:ae,xRel:he,from:we,to:we+q,level:0}}),ue=(Se.get(d)??[]).map(N=>{const D=Math.max(0,N.lo),U=Math.min(p.length-1,N.hi),re=N.hi<N.lo||U<D,q=re?0:Z[D]-$[D]/2,ae=re?0:Z[U]+$[U]/2,he=N.label&&N.label!==`${N.lo}..${N.hi}`?`${N.label} `:"";return{left:q,right:ae,empty:re,out:N.lo<0||N.hi>=C,title:`${he}[${N.lo}..${N.hi}]`,text:`${he}[${N.lo}..${N.hi}]${N.hi<N.lo?" ∅":""}`}});for(const N of ue){const D=h(N.text,"small"),U=N.empty?p.length?ne+4:ot+4:(N.left+N.right)/2,re=N.empty?"start":"middle",q=re==="middle"?U-D/2:U;se.push({text:N.text,out:N.out,anchor:re,xRel:U,from:q,to:q+D,level:0})}se.sort((N,D)=>N.from-D.from);const W=[];for(const N of se){let D=W.findIndex(U=>U+4<=N.from);D<0&&(D=W.length),W[D]=N.to,N.level=D}const ee=W.length*on,z=se.some(N=>N.anchor==="end")?Math.max(...se.filter(N=>N.anchor==="end").map(N=>N.to-N.from))+14:0,P=m.k==="arr"||/list|deque|queue|stack|vector|tuple|ndarray|^array$/i.test(m.c),B=ye+K+(P?ye:4)+ee,ce=v?.heap?p.reduce((N,D,U)=>D!==null&&(!v.live||v.live(U))?U+1:N,0):0,Y=ce>1?Oa(p.slice(0,ce),L):null,ie=Math.max(j+z,h(A,"small")+4,ot,Y?Y.w:0),O=B+(Y?Y.h+10:0),F=o(d);return{id:d,w:ie,h:O,slots:[],draw:(N,D,U)=>{const re=N+z;U.push({type:"text",x:re,y:D+ye/2,text:A,cls:"viz-class-small",font:"small"});let q=re;$.forEach((ae,he)=>{const we=D+ye,_e=p[he],Ie=F?c(F):[],ft=he<p.length?r(_e,Ie[he],F!==void 0&&he<Ie.length)||(F&&he>=Ie.length?" viz-changed":""):"",yt=he<p.length&&v?.live&&!v.live(he)?" viz-stale":"",Tt=_t.get(d)?.get(he);U.push({type:"rect",x:q,y:we,w:ae,h:K,cls:`viz-cell${ft}${yt}${he===0?l(d):""}${Tt?" viz-cell-bad":""}`,title:he<p.length?Tt?`✗ ${M(_e)??L[he]}`:M(_e):`${C-p.length} more`}),U.push({type:"text",x:q+ae/2,y:we+K/2,text:he<p.length?L[he]:"…",cls:`${he<p.length&&_e!==null&&g(_e)===null?"viz-value":"viz-null"}${yt?" viz-stale-text":""}`,font:"mono",anchor:"middle"}),he<p.length&&Xe(_e,q,we,ae,K),P&&he<p.length&&U.push({type:"text",x:q+ae/2,y:we+K+ye/2+1,text:String(he),cls:"viz-index",font:"small",anchor:"middle"}),q+=ae}),p.length||U.push({type:"rect",x:re,y:D+ye,w:ot,h:K,cls:"viz-cell viz-empty",title:"empty"});for(const ae of ue)ae.empty||U.push({type:"rect",x:re+ae.left+1,y:D+ye-3,w:ae.right-ae.left-2,h:K+6,r:4,cls:"viz-range",title:ae.title});for(const ae of se){const he=D+ye+K+(P?ye:4)+ae.level*on+on/2;U.push({type:"text",x:re+ae.xRel,y:he,text:ae.text,cls:ae.out?"viz-mark viz-mark-out":"viz-mark",font:"small",anchor:ae.anchor})}Y&&Y.draw(N,D+B+10,U,ae=>(F?r(p[ae],c(F)[ae],ae<c(F).length):"")+(_t.get(d)?.has(ae)?" viz-node-bad":""))}}}function Oa(d,m){const p=d.length,v=C=>Math.floor(Math.log2(C+1)),_=[];let L=0;const $=C=>{C>=p||d[C]===null||($(2*C+1),_[C]=L++,$(2*C+2))};$(0);const j=Math.max(2*fe,...m.slice(0,p).map(C=>h(C)+14))+10,H=Math.max(0,..._.map((C,Z)=>_[Z]===void 0?0:v(Z)));return{w:L*j,h:(H+1)*wn-(wn-2*fe-Dn),draw:(C,Z,ne,se)=>{const ue=W=>({cx:C+_[W]*j+j/2,cy:Z+v(W)*wn+fe});for(let W=1;W<p;W++){if(_[W]===void 0)continue;const ee=ue(Math.floor((W-1)/2)),z=ue(W);ne.push({type:"edge",d:`M${ee.cx},${ee.cy+fe} L${z.cx},${z.cy-fe}`,cls:"viz-edge viz-tree-edge"})}for(let W=0;W<p;W++){if(_[W]===void 0)continue;const{cx:ee,cy:z}=ue(W);pn(ee,z,m[W],`viz-node${se(W)}`,M(d[W]),ne),ne.push({type:"text",x:ee,y:z+fe+7,text:String(W),cls:"viz-index",font:"small",anchor:"middle"})}}}}function pn(d,m,p,v,_,L){const $=h(p);$<=2*fe-8?L.push({type:"circle",x:d,y:m,r:fe,cls:v,title:_}):L.push({type:"rect",x:d-$/2-7,y:m-fe,w:$+14,h:2*fe,r:fe,cls:v,title:_}),L.push({type:"text",x:d,y:m,text:p,cls:"viz-node-text",font:"mono",anchor:"middle"})}function Ca(d,m){const p=c(m),v=R.get(d),_=(m.n??p.length)>p.length,L=m.n??p.length,$=m.k==="arr"||/list|deque|queue|stack|vector|tuple|ndarray|^array$/i.test(m.c),A=wt(m),j=$?Math.max(h(String(Math.max(0,p.length-1)),"small")+8,18):6,H=ke.get(d)??[],C=H.length?Math.max(...H.map(B=>h(`${kt(B,L).text} ▶`,"small")))+6:0,Z=p.map(B=>T(B)),ne=Math.max(ot,...Z.map(B=>B===null?20:h(B)+10)),se=Math.max(C+j+ne,h(A,"small")+4),ue=p.length+(_?1:0),W=ye+Math.max(1,ue)*K,ee=se-ne,z=[];p.forEach((B,ce)=>{le(B)&&Z[ce]===null&&z.push({x:ee+ne/2,y:ye+ce*K+K/2,target:B.r})});const P=o(d);return{id:d,w:se,h:W,slots:z,draw:(B,ce,Y)=>{if(Y.push({type:"text",x:B,y:ce+ye/2,text:A,cls:"viz-class-small",font:"small"}),p.forEach((O,F)=>{const N=ce+ye+F*K,D=P?c(P):[],U=r(O,D[F],P!==void 0&&F<D.length)||(P&&F>=D.length?" viz-changed":""),re=v?.live&&!v.live(F)?" viz-stale":"";Y.push({type:"rect",x:B+ee,y:N,w:ne,h:K,cls:`viz-cell${U}${re}${F===0?l(d):""}`,title:M(O)}),Z[F]===null?Y.push({type:"dot",x:B+ee+ne/2,y:N+K/2,cls:"viz-dot"}):Y.push({type:"text",x:B+ee+ne/2,y:N+K/2,text:Z[F],cls:`${O===null?"viz-null":"viz-value"}${re?" viz-stale-text":""}`,font:"mono",anchor:"middle"}),Xe(O,B+ee,N,ne,K),$&&Y.push({type:"text",x:B+ee-4,y:N+K/2,text:String(F),cls:"viz-index",font:"small",anchor:"end"})}),_){const O=ce+ye+p.length*K;Y.push({type:"rect",x:B+ee,y:O,w:ne,h:K,cls:"viz-cell",title:`${L-p.length} more`}),Y.push({type:"text",x:B+ee+ne/2,y:O+K/2,text:"…",cls:"viz-null",font:"mono",anchor:"middle"})}p.length||Y.push({type:"rect",x:B+ee,y:ce+ye,w:ne,h:K,cls:"viz-cell viz-empty",title:"empty"});for(const O of Se.get(d)??[]){const F=Math.max(0,O.lo),N=Math.min(p.length-1,O.hi);O.hi>=O.lo&&N>=F&&Y.push({type:"rect",x:B+ee-3,y:ce+ye+F*K+1,w:ne+6,h:(N-F+1)*K-2,r:4,cls:"viz-range",title:`${O.label&&O.label!==`${O.lo}..${O.hi}`?`${O.label} `:""}[${O.lo}..${O.hi}]`})}const ie=new Map;for(const O of H){const F=Math.max(-1,Math.min(O.i,p.length)),N=ie.get(F)??0;ie.set(F,N+1);const D=kt(O,L),U=ce+ye+(F<0?-.5:F)*K+K/2+N*11;Y.push({type:"text",x:B+ee-j,y:U,text:`${D.text} ▶`,cls:D.out?"viz-mark viz-mark-out":"viz-mark",font:"small",anchor:"end"})}}}}function Da(d,m,p){c(m).forEach(z=>le(z)&&lt.add(z.r));const v=Math.max(0,...p.map(z=>c(z).length)),_=p.map(z=>c(z).map(P=>At(P))),L=Array.from({length:v},(z,P)=>Math.max(ot,..._.map(B=>B[P]!==void 0?h(B[P])+10:0))),$=Math.max(h(String(p.length-1),"small")+8,18),A=`${m.c.replace(/(\[\])+$/,"")}[${p.length}][${v}]`,j=Math.max($+L.reduce((z,P)=>z+P,0),h(A,"small")+4),H=xe.get(d)??[],C=H.map(z=>`■ ${z.label&&z.label!==`${z.r}, ${z.c}`?`${z.label} = `:""}(${z.r}, ${z.c})${z.r<0||z.r>=p.length||z.c<0||z.c>=v?" ✗":""}`),Z=C.length*on,ne=Math.max(j,...C.map(z=>h(z,"small")+4)),se=ye*2+p.length*K+(Z?Z+4:0),ue=new Set(H.map(z=>z.r)),W=new Set(H.map(z=>z.c)),ee=(o(d)?c(o(d)):[]).map(z=>le(z)?o(z.r):void 0);return{id:d,w:ne,h:se,slots:[],draw:(z,P,B)=>{B.push({type:"text",x:z,y:P+ye/2,text:A,cls:"viz-class-small",font:"small"});let ce=z+$;L.forEach((ie,O)=>{B.push({type:"text",x:ce+ie/2,y:P+ye+ye/2,text:String(O),cls:W.has(O)?"viz-mark":"viz-index",font:"small",anchor:"middle"}),ce+=ie});const Y=[];p.forEach((ie,O)=>{const F=P+ye*2+O*K;B.push({type:"text",x:z+$-4,y:F+K/2,text:String(O),cls:ue.has(O)?"viz-mark":"viz-index",font:"small",anchor:"end"});let N=z+$;L.forEach((D,U)=>{const re=c(ie)[U];if(re!==void 0){const q=ee[O],ae=r(re,q?c(q)[U]:void 0,q!==void 0&&U<c(q).length);B.push({type:"rect",x:N,y:F,w:D,h:K,cls:`viz-cell${ae}`,title:$s(re)}),B.push({type:"text",x:N+D/2,y:F+K/2,text:At(re),cls:re===null?"viz-null":"viz-value",font:"mono",anchor:"middle"})}H.some(q=>q.r===O&&q.c===U)&&Y.push({x:N,y:F,w:D}),N+=D})});for(const ie of Y)B.push({type:"rect",x:ie.x,y:ie.y,w:ie.w,h:K,cls:"viz-cell-mark"});C.forEach((ie,O)=>B.push({type:"text",x:z,y:P+ye*2+p.length*K+4+O*on+on/2,text:ie,cls:ie.endsWith("✗")?"viz-mark viz-mark-out":"viz-mark",font:"small"}))}}}function Pa(d,m){const p=c(m).filter(W=>Array.isArray(W)&&W.length===2),v=(m.n??p.length)>p.length,_=wt(m),L=p.map(W=>T(W[0])),$=p.map(W=>T(W[1])),A=Math.max(ot,...L.map(W=>W===null?20:h(W)+10)),j=Math.max(ot,...$.map(W=>W===null?20:h(W)+10)),H=Math.max(A+j,h(_,"small")+4),C=p.length+(v?1:0),Z=ye+Math.max(1,C)*K,ne=[];p.forEach((W,ee)=>{le(W[1])&&$[ee]===null&&ne.push({x:A+j/2,y:ye+ee*K+K/2,target:W[1].r}),le(W[0])&&L[ee]===null&&ne.push({x:A/2,y:ye+ee*K+K/2,target:W[0].r})});const se=o(d),ue=se?c(se).filter(W=>Array.isArray(W)):[];return{id:d,w:H,h:Z,slots:ne,draw:(W,ee,z)=>{if(z.push({type:"text",x:W,y:ee+ye/2,text:_,cls:"viz-class-small",font:"small"}),p.forEach((P,B)=>{const ce=ee+ye+B*K,Y=ue.find(F=>ca(F[0],P[0])),ie=t&&se?Y?r(P[1],Y[1],!0):" viz-changed":"",O=(F,N,D,U,re)=>{z.push({type:"rect",x:D,y:ce,w:U,h:K,cls:`viz-cell${re?" viz-key":ie}${B===0?l(d):""}`,title:M(F)}),N===null?z.push({type:"dot",x:D+U/2,y:ce+K/2,cls:"viz-dot"}):z.push({type:"text",x:D+U/2,y:ce+K/2,text:N,cls:F===null?"viz-null":"viz-value",font:"mono",anchor:"middle"})};O(P[0],L[B],W,A,!0),O(P[1],$[B],W+A,j,!1)}),v){const P=ee+ye+p.length*K;z.push({type:"rect",x:W,y:P,w:A+j,h:K,cls:"viz-cell",title:`${(m.n??0)-p.length} more`}),z.push({type:"text",x:W+(A+j)/2,y:P+K/2,text:"…",cls:"viz-null",font:"mono",anchor:"middle"})}!p.length&&!v&&z.push({type:"rect",x:W,y:ee+ye,w:A+j,h:K,cls:"viz-cell viz-empty",title:"empty"})}}}function ti(d,m){const p=u(d).filter(A=>!m.has(A[0])&&!La.has(A[0].toLowerCase())),v=p.find(A=>lr.includes(A[0].toLowerCase()))??p.find(A=>T(A[1])!==null)??p[0],_=v?T(v[1]):"",L=[],$=[];v&&_===null&&$.push(v[1]);for(const A of p){if(A===v)continue;const j=T(A[1]);j===null?$.push(A[1]):L.length<2&&L.push(`${rr[A[0].toLowerCase()]??A[0]}=${j}`)}return{label:_??"•",raw:v&&je(v[1])?v[1].v:null,title:v?M(v[1]):void 0,badges:L,arrows:$}}function ja(d,m){const p=a(d).c,v=new Set(m.kind==="binary"?[m.left,m.right]:[m.child,m.sibling]),_=new Set,L=new Map,$=[],A=O=>le(O)&&a(O.r)?.c===p&&!_.has(O.r)&&!Me.has(O.r)&&_.size<jn,j=[d];for(_.add(d);j.length;){const O=j.shift(),F=a(O),N=[],D=U=>{if(U==null)return N.push(null);le(U)&&A(U)?(_.add(U.r),j.push(U.r),N.push(U.r)):(le(U)&&$.push({from:O,target:U.r}),N.push(null))};if(m.kind==="binary")D(S(F,m.left)),D(S(F,m.right));else{let U=S(F,m.child),re=0;for(;le(U)&&re++<jn;){if(!A(U)){$.push({from:O,target:U.r});break}const q=U.r;_.add(q),j.push(q),N.push(q),U=S(a(q),m.sibling)}}L.set(O,N)}for(const O of _)Me.set(O,d);const H=new Map([..._].map(O=>[O,ti(a(O),v)]));for(const[O,F]of H)F.raw!==null&&rt.set(O,F.raw);const C=Math.max(2*fe,...[...H.values()].map(O=>h(O.label)+14)),Z=Math.max(0,...[...H.values()].flatMap(O=>O.badges.map(F=>h(F,"small")+5))),ne=C+Z+12,se=wn,ue=new Map;let W=0,ee=0;const z=(O,F)=>{ee=Math.max(ee,F);const N=L.get(O)??[];if(m.kind==="binary"){const[q,ae]=N;q!=null&&z(q,F+1);const he=W++;return ue.set(O,{x:he,depth:F}),ae!=null&&z(ae,F+1),he}const D=N.filter(q=>q!==null);if(!D.length){const q=W++;return ue.set(O,{x:q,depth:F}),q}const U=D.map(q=>z(q,F+1)),re=(U[0]+U[U.length-1])/2;return ue.set(O,{x:re,depth:F}),re};z(d,0);const P=Math.max(W,1)*ne,B=ee*se+2*fe,ce=O=>({cx:ue.get(O).x*ne+(ne-Z)/2,cy:ue.get(O).depth*se+fe}),Y=new Map;for(const O of _){const{cx:F,cy:N}=ce(O),D=Math.max(fe,(h(H.get(O).label)+14)/2);Y.set(O,{x:F-D,y:N-fe,w:D*2,h:fe*2,node:!0})}const ie=[];for(const O of _){const{cx:F,cy:N}=ce(O);for(const D of H.get(O).arrows)le(D)&&ie.push({x:F+fe-3,y:N+fe-3,target:D.r})}for(const O of $){const{cx:F,cy:N}=ce(O.from);ie.push({x:F,y:N+fe,target:O.target})}return{id:d,w:P,h:B,slots:ie,members:Y,draw:(O,F,N)=>{for(const[D,U]of L){const re=ce(D);U.forEach((q,ae)=>{if(q===null)return;const he=ce(q);N.push({type:"edge",d:`M${O+re.cx+(m.kind==="binary"?ae===0?-6:6:0)},${F+re.cy+fe-1} L${O+he.cx},${F+he.cy-fe}`,cls:"viz-edge viz-tree-edge"})})}for(const D of _){const{cx:U,cy:re}=ce(D),q=H.get(D),ae=o(D),he=l(D)||r(u(a(D)),u(ae),ae!==void 0);pn(O+U,F+re,q.label,`viz-node${he}`,q.title?`${a(D).c}: ${q.title}`:a(D).c,N);const we=Math.max(fe,(h(q.label)+14)/2);q.badges.forEach((_e,Ie)=>N.push({type:"text",x:O+U+we+3,y:F+re+(Ie-(q.badges.length-1)/2)*Dn,text:_e,cls:"viz-badge",font:"small",anchor:"start"}))}}}}function Va(d,m){const p=a(d).c,v=[],_=new Map;let L=d;for(;L!==null&&v.length<jn;){v.push(L),_.set(L,v.length-1);const N=S(a(L),m.next),D=le(N)?N.r:null;L=D!==null&&a(D)?.c===p&&!_.has(D)&&!Me.has(D)?D:null}for(const N of v)Me.set(N,d);const $=new Set([m.next,...m.prev?[m.prev]:[]]),A=v.map(N=>ti(a(N),$));v.forEach((N,D)=>A[D].raw!==null&&rt.set(N,A[D].raw));const j=Math.max(ot,...A.map(N=>h(N.label)+12)),H=16,C=j+H+(m.prev?H:0),Z=A.some(N=>N.badges.length),ne=K+6+(Z?Dn:0),se=ne+(m.prev?26:18),ue=Math.min(Pn,v.length),W=N=>({x:N%Pn*(C+Ns),y:Math.floor(N/Pn)*se}),ee=Math.ceil(v.length/Pn),z=S(a(v[v.length-1]),m.next)===null,P=ue*(C+Ns)-Ns+(z?30:0),B=(ee-1)*se+ne,ce=new Map(v.map((N,D)=>[N,{...W(D),w:C,h:K+6,below:D>0}])),Y=[],ie=C-H/2,O=H/2,F=m.prev?H:0;return v.forEach((N,D)=>{const U=W(D),re=a(N),q=S(re,m.next);if(le(q)&&!(D+1<v.length&&v[D+1]===q.r)&&!_.has(q.r)&&Y.push({x:U.x+ie,y:U.y+(K+6)/2,target:q.r}),m.prev){const ae=S(re,m.prev);le(ae)&&!_.has(ae.r)&&Y.push({x:U.x+O,y:U.y+(K+6)/2,target:ae.r})}for(const ae of A[D].arrows)le(ae)&&Y.push({x:U.x+F+j/2,y:U.y+K+6,target:ae.r})}),{id:d,w:Math.max(P,C),h:B,slots:Y,members:ce,draw:(N,D,U)=>{const re=[];v.forEach((q,ae)=>{const he=W(ae),we=N+he.x,_e=D+he.y,Ie=K+6,ft=a(q),yt=o(q),Tt=l(q)||r(u(ft),u(yt),yt!==void 0);U.push({type:"rect",x:we,y:_e,w:C,h:Ie,cls:`viz-box${Tt}`,title:ft.c}),m.prev&&U.push({type:"rect",x:we+H,y:_e,w:0,h:Ie,cls:"viz-vline"}),U.push({type:"rect",x:we+C-H,y:_e,w:0,h:Ie,cls:"viz-vline"}),U.push({type:"text",x:we+F+j/2,y:_e+Ie/2,text:A[ae].label,cls:"viz-value",font:"mono",anchor:"middle",title:A[ae].title}),A[ae].badges.forEach((He,Ue)=>U.push({type:"text",x:we+C/2,y:_e+Ie+7+Ue*Dn,text:He,cls:"viz-badge",font:"small",anchor:"middle"}));const Lt=S(ft,m.next);if(Lt==null)U.push({type:"text",x:we+ie,y:_e+Ie/2,text:"/",cls:"viz-null",font:"mono",anchor:"middle",title:"null"}),ae===v.length-1&&U.push({type:"text",x:we+C+6,y:_e+Ie/2,text:"null",cls:"viz-null",font:"small"});else{U.push({type:"dot",x:we+ie,y:_e+Ie/2,cls:"viz-dot"});const He=le(Lt)?_.get(Lt.r):void 0;if(He!==void 0){const Ue=W(He),We=we+ie,vt=_e+Ie/2;if(He===ae+1&&Ue.y===he.y)re.push({type:"edge",d:`M${We},${vt} L${N+Ue.x},${vt}`,cls:"viz-edge"});else if(He===ae+1){const Dt=D+Ue.y+Ie/2,Et=_e+Ie+(se-Ie)/2;re.push({type:"edge",d:`M${We},${vt} C${We+24},${vt} ${We+24},${Et} ${We},${Et} L${N+Ue.x+10},${Et} C${N+Ue.x-18},${Et} ${N+Ue.x-18},${Dt} ${N+Ue.x},${Dt}`,cls:"viz-edge"})}else{const Dt=N+Ue.x+C/2,Et=D+Ue.y,Sn=Math.min(_e,Et)-22;re.push({type:"edge",d:`M${We},${vt} C${We+30},${vt} ${We+30},${Sn} ${(We+Dt)/2},${Sn} S${Dt},${Et-16} ${Dt},${Et}`,cls:"viz-edge viz-edge-back"})}}}if(m.prev){const He=S(ft,m.prev);if(He==null)U.push({type:"text",x:we+O,y:_e+Ie/2,text:"/",cls:"viz-null",font:"mono",anchor:"middle",title:"null"});else{U.push({type:"dot",x:we+O,y:_e+Ie/2,cls:"viz-dot"});const Ue=le(He)?_.get(He.r):void 0;if(Ue!==void 0){const We=W(Ue),vt=we+O,Dt=_e+Ie/2,Et=N+We.x+C-6,Sn=D+We.y+Ie,hi=Math.max(Dt,Sn)+14;re.push({type:"edge",d:`M${vt},${Dt} C${vt},${hi} ${Et},${hi} ${Et},${Sn}`,cls:"viz-edge viz-edge-prev"})}}}}),U.push(...re)}}}const ht=[],It=[],ni=(d,m)=>d.name??`#${m+1}`;e.frames?(e.frames.forEach((d,m)=>{It.push({head:d.name?`${d.name}()`:"global"});const p=t?.frames?.[m]?.name===d.name?t.frames[m].vals:[];d.vals.forEach((v,_)=>It.push({entry:v,label:ni(v,_),before:p.find(L=>L.name===v.name)}))}),e.event==="return"&&It.push({entry:{name:"return",v:e.ret??null},label:"↩ return",ret:!0})):e.vals.forEach((d,m)=>{if(("at"in d||"cell"in d||"range"in d)&&!pe.includes(d)||"node"in d||"watch"in d||"check"in d)return;const p=t?.vals[m];It.push({entry:d,label:ni(d,m),before:p&&p.name===d.name?p:void 0})});const si=It.filter(d=>"entry"in d),ii=d=>"at"in d?d.at.map(m=>`${m.name??"?"} = ${m.i}`).join(", "):"cell"in d?`${d.cell.label?`${d.cell.label} = `:""}(${d.cell.r}, ${d.cell.c})`:"range"in d?`${d.range.label&&d.range.label!==`${d.range.lo}..${d.range.hi}`?`${d.range.label} = `:""}[${d.range.lo}..${d.range.hi}]`:"node"in d||"watch"in d||"check"in d||le(d.v)?"":At(d.v),mn=Math.max(0,...si.map(d=>h(d.label,"label")),...It.map(d=>"head"in d?h(d.head,"label")-30:0),...be.map(d=>h(d.name??"?","label"))),gn=Math.max(20,...si.map(({entry:d})=>"v"in d&&le(d.v)?20:h(ii(d))+12),...be.map(d=>le(d.v)?20:h(At(d.v))+12)),Xn=It.length||be.length?mn+gn+De*3:0,Ha=Xn?Xn+ra:0,qe=new Map;let xn=0,dt=0,Qn=Xn;const ai=d=>qe.has(d)||Me.has(d)||lt.has(d);function oi(d,m,p,v){const _=Oe(d);qe.set(d,{x:m,y:p}),Qn=Math.max(Qn,m+_.w);let L=p,$=p+_.h;if(v<2e3)for(const A of _.slots){if(ai(A.target))continue;const j=oi(A.target,m+_.w+ra,L,v+1);$=Math.max($,j),L=j+Ls}return $}const ri=[],li=(d,m)=>{const p=m*(K+4);if(dt=Math.max(dt,p+K),"head"in d){ht.push({type:"rect",x:De,y:p+K-2,w:mn+gn+De,h:0,cls:"viz-line"}),ht.push({type:"text",x:De,y:p+K/2,text:d.head,cls:"viz-frame",font:"label"});return}const{entry:v,label:_,before:L}=d,$=t&&L&&"v"in v&&"v"in L&&!le(v.v)?r(v.v,L.v,!0):t&&e.frames&&!L&&!d.ret?" viz-changed":"";if(ht.push({type:"text",x:De,y:p+K/2,text:_,cls:d.ret?"viz-name viz-return":d.node?"viz-name viz-node-name":"viz-name",font:"label",title:d.node?`SeisViz.node(${_})`:_}),ht.push({type:"rect",x:De*2+mn,y:p,w:gn,h:K,cls:`viz-var${$}`,title:"v"in v?$s(v.v):void 0}),"v"in v&&le(v.v)){const A=De*2+mn+gn/2;ht.push({type:"dot",x:A,y:p+K/2,cls:"viz-dot"}),ri.push({x:A,y:p+K/2,target:v.v.r}),ai(v.v.r)||(xn=Math.max(xn,p),xn=oi(v.v.r,Ha,xn,0)+Ls*1.5)}else{const A="v"in v?v.v:null;ht.push({type:"text",x:De*2+mn+gn/2,y:p+K/2,text:ii(v),cls:"at"in v||"cell"in v||"range"in v?"viz-mark":A===null?"viz-null":"viz-value",font:"mono",anchor:"middle"})}};It.forEach(li);const Ua=new Set([...rt.entries()].filter(([d])=>Me.has(d)&&qe.has(Me.get(d))).map(([,d])=>d)),ci=be.filter(d=>le(d.v)?!qe.has(d.v.r)&&!(Me.has(d.v.r)&&qe.has(Me.get(d.v.r))):!je(d.v)||!(Ua.has(d.v.v)||Zt.has(d.v.v)));ci.forEach((d,m)=>{const p={entry:{name:d.name,v:d.v},label:d.name??"?",node:!0};It.push(p),li(p,It.length-1)}),dt=Math.max(dt,xn-Ls*1.5);for(const[d,m]of qe)Oe(d).draw(m.x,m.y,ht);const yn=[];let An=0;const qn=(d,m,p)=>{if(ht.push({type:"rect",x:d.x-mt,y:d.y-mt,w:d.w+2*mt,h:d.h+2*mt,r:m?d.h/2+mt:6,cls:"viz-node-mark",title:p.join(", ")}),!p.length)return;const v=p.join(", "),_=h(v,"small")+10,L=d.y-mt-3-rn;yn.push({type:"rect",x:d.x+d.w/2-_/2,y:L,w:_,h:rn,r:4,cls:"viz-node-tag-bg"}),yn.push({type:"text",x:d.x+d.w/2,y:L+rn/2,text:v,cls:"viz-node-tag",font:"small",anchor:"middle"}),An=Math.min(An,L)},Xt=d=>{const m=Me.get(d);if(m!==void 0&&qe.has(m)){const v=Oe(m).members?.get(d),_=qe.get(m);if(v)return{...v,x:_.x+v.x,y:_.y+v.y}}const p=qe.get(d);return p?{x:p.x,y:p.y,w:Oe(d).w,h:Oe(d).h}:null},Fa=new Set(ci.flatMap(d=>le(d.v)?[d.v.r]:[]));for(const[d,m]of Ne){const p=Xt(d);p&&qn(p,!!p.node,Fa.has(d)?[]:m)}if(st.size){for(const[d,m]of rt){const p=st.get(m);if(!p||Ne.has(d))continue;const v=Xt(d);v&&Me.has(d)&&qn(v,!!v.node,p)}for(const d of Ot){const m=st.get(d.label);m&&qn({x:d.cx-d.half,y:d.cy-fe,w:2*d.half,h:2*fe},!0,m)}}for(const[d,m]of gt){const p=Xt(d);if(!p)continue;ht.push({type:"rect",x:p.x-mt,y:p.y-mt,w:p.w+2*mt,h:p.h+2*mt,r:p.node?p.h/2+mt:6,cls:"viz-check-bad",title:m});const v=h(m,"small")+10,_=p.y+p.h+mt+2;yn.push({type:"rect",x:p.x+p.w/2-v/2,y:_,w:v,h:rn,r:4,cls:"viz-check-tag-bg"}),yn.push({type:"text",x:p.x+p.w/2,y:_+rn/2,text:m,cls:"viz-check-tag",font:"small",anchor:"middle"}),dt=Math.max(dt,_+rn)}const Jn=d=>{const m=Me.get(d);if(m!==void 0&&qe.has(m)){const v=Oe(m).members?.get(d),_=qe.get(m);if(v)return{...v,x:_.x+v.x,y:_.y+v.y}}const p=qe.get(d);return p?{x:p.x,y:p.y,w:Oe(d).w,h:Oe(d).h}:null},vn=[];let es=0;const ts=(d,m,p,v="viz-edge")=>{const _=Jn(p);if(_)if(_.below){const L=_.x+_.w/2,$=_.y+_.h,A=Math.max(m,$)+26;vn.push({type:"edge",d:`M${d},${m} C${d+40},${A} ${L},${A+6} ${L},${$}`,cls:v}),es=Math.max(es,A+8)}else if(_.x>d+8){const L=_.node?_.y+_.h/2:_.y+Math.min(_.h/2,Bt/2+2),$=_.x,A=Math.max(18,($-d)/2);vn.push({type:"edge",d:`M${d},${m} C${d+A},${m} ${$-A},${L} ${$},${L}`,cls:v})}else if(_.y>m+12){const L=_.x+Math.min(_.w/2,16);vn.push({type:"edge",d:`M${d},${m} C${d},${(m+_.y)/2} ${L},${(m+_.y)/2} ${L},${_.y}`,cls:v})}else{const L=_.x+Math.min(16,_.w/2),$=_.y-2,A=Math.min(m,$)-26;vn.push({type:"edge",d:`M${d},${m} C${d+36},${m} ${d+36},${A} ${(d+L)/2},${A} S${L},${$-18} ${L},${$}`,cls:`${v} viz-edge-back`})}};for(const d of ri)ts(d.x,d.y,d.target);for(const[d,m]of qe)for(const p of Oe(d).slots)ts(m.x+p.x,m.y+p.y,p.target);if(s.ghosts&&t){let d=0;for(const[m,p]of Object.entries(i)){const v=t.objs[m];if(!v||p.k!=="obj"||v.k!=="obj"||d>=60)continue;const _=Number(m),L=Jn(_);if(L)for(const $ of u(v)){if(!le($[1]))continue;const A=u(p).find(C=>C[0]===$[0]);if(!A||le(A[1])&&A[1].r===$[1].r||$[1].r===_||!Jn($[1].r))continue;const j=L.node?L.x+L.w/2:L.x+L.w,H=L.node?L.y+L.h:L.y+Math.min(L.h/2,Bt/2+2);ts(j,H,$[1].r,"viz-edge viz-ghost"),d++}}}const ui=[];if(e.visited?.length){const d=new Set,m=new Set;for(const v of e.visited)le(v)?d.add(v.r):je(v)&&m.add(v.v);const p=(v,_,L)=>ui.push({type:"rect",x:v.x-2,y:v.y-2,w:v.w+4,h:v.h+4,r:_?v.h/2+2:5,cls:"viz-visited",title:L});for(const v of d){const _=Xt(v);_&&p(_,!!_.node,"visited")}if(m.size){for(const[v,_]of rt){if(!m.has(_)||d.has(v)||!Me.has(v))continue;const L=Xt(v);L&&p(L,!!L.node,"visited")}for(const v of Ot)m.has(v.label)&&p({x:v.cx-v.half,y:v.cy-fe,w:2*v.half,h:2*fe},!0,"visited")}}const Ba=new Set(ut.map(d=>d.type==="rect"?d.link:void 0).filter(d=>!!d)),En=[];for(const d of Ba)if(d.startsWith("r:")){const m=Number(d.slice(2)),p=Xt(m);p&&En.push({type:"rect",x:p.x-3,y:p.y-3,w:p.w+6,h:p.h+6,r:p.node?p.h/2+3:5,cls:"viz-link-zone viz-link-node",link:d})}else{const m=d.slice(2);for(const[p,v]of rt){if(v!==m||!Me.has(p))continue;const _=Xt(p);_&&En.push({type:"rect",x:_.x-3,y:_.y-3,w:_.w+6,h:_.h+6,r:_.node?_.h/2+3:5,cls:"viz-link-zone viz-link-node",link:d})}for(const p of Ot)p.label===m&&En.push({type:"rect",x:p.cx-p.half-3,y:p.cy-fe-3,w:2*p.half+6,h:2*fe+6,r:fe+3,cls:"viz-link-zone viz-link-node",link:d})}const Ka=new Set(En.map(d=>d.type==="rect"?d.link:"")),Ga=[...ut.filter(d=>d.type==="rect"&&Ka.has(d.link)),...En];for(const[d,m]of qe)dt=Math.max(dt,m.y+Oe(d).h);if(dt=Math.max(dt,es),ht.push(...ui,...vn,...yn,...Ga),An<0){const d=-An+2;for(const m of ht)m.type==="edge"?m.d=m.d.replace(/(-?[\d.]+),(-?[\d.]+)/g,(p,v,_)=>`${v},${Number(_)+d}`):m.y+=d;dt+=d}return{w:Math.ceil(Qn+De),h:Math.ceil(dt+De),shapes:ht}}const ei="http://www.w3.org/2000/svg";let fr=0;const pr={mono:"12px",label:"12px",small:"10.5px"};function Na(){const e=document.createElement("canvas").getContext("2d"),t=getComputedStyle(document.documentElement),n=`${t.getPropertyValue("--font-mono").trim()||"ui-monospace"}, ui-monospace, monospace`,s=`${t.getPropertyValue("--font-sans").trim()||"system-ui"}, ui-sans-serif, system-ui, sans-serif`,i=new Map;return(a,o)=>{const l=`${o}\0${a}`;let r=i.get(l);return r===void 0&&(e?(e.font=`${o==="label"?"600 ":""}${pr[o]} ${o==="mono"?n:s}`,r=e.measureText(a).width):r=a.length*(o==="small"?6:7.4),i.set(l,r)),r}}function St(e,t){const n=document.createElementNS(ei,e);for(const[s,i]of Object.entries(t))n.setAttribute(s,String(i));return n}const As=(e,t)=>{if(t){const n=document.createElementNS(ei,"title");n.textContent=t,e.appendChild(n)}return e},Kt=34,mr=["fill","fill-opacity","stroke","stroke-width","stroke-dasharray","stroke-opacity","opacity","font-family","font-size","font-weight","font-style","display","visibility","paint-order","dominant-baseline"];function gr(e,t){const n=e.cloneNode(!0),s=[e,...e.querySelectorAll("*")],i=[n,...n.querySelectorAll("*")];s.forEach((u,h)=>{if(u.tagName==="title"||u.tagName==="defs"||u.tagName==="marker")return;const f=getComputedStyle(u);i[h].setAttribute("style",mr.map(y=>`${y}:${f.getPropertyValue(y)}`).join(";")),i[h].removeAttribute("class")}),n.querySelectorAll("marker path").forEach(u=>u.setAttribute("style",`fill:${getComputedStyle(e.querySelector("marker path")??e).getPropertyValue("fill")}`)),n.querySelectorAll("title").forEach(u=>u.remove());const[a,o,l,r]=(e.getAttribute("viewBox")??"0 0 100 100").split(" ").map(Number);n.setAttribute("xmlns",ei),n.setAttribute("width",String(l)),n.setAttribute("height",String(r)),n.removeAttribute("data-viz-svg");const c=St("rect",{x:a,y:o,width:l,height:r,style:`fill:${t&&t!=="rgba(0, 0, 0, 0)"?t:"#ffffff"}`});return n.insertBefore(c,n.firstChild),{text:new XMLSerializer().serializeToString(n),w:l,h:r}}function ua(e,t){const n=St("svg",{class:"viz-svg",viewBox:`0 ${-Kt} ${Math.max(e.w,40)} ${e.h+Kt}`,role:"img","data-viz-svg":""}),s=St("defs",{}),i=St("marker",{id:t,viewBox:"0 0 10 10",refX:9,refY:5,markerWidth:7,markerHeight:7,orient:"auto-start-reverse"});i.appendChild(St("path",{d:"M0,0 L10,5 L0,10 z",class:"viz-arrowhead"})),s.appendChild(i),n.appendChild(s);for(const a of e.shapes)if(a.type==="rect")a.w===0||a.h===0?n.appendChild(St("line",{x1:a.x,y1:a.y,x2:a.x+a.w,y2:a.y+a.h,class:a.cls})):n.appendChild(As(St("rect",{x:a.x,y:a.y,width:a.w,height:a.h,class:a.cls,...a.r?{rx:a.r,ry:a.r,style:`rx: ${a.r}px; ry: ${a.r}px`}:{},...a.link?{"data-link":a.link}:{},...a.call!==void 0?{"data-call":a.call}:{}}),a.title));else if(a.type==="circle")n.appendChild(As(St("circle",{cx:a.x,cy:a.y,r:a.r,class:a.cls}),a.title));else if(a.type==="text"){const o=St("text",{x:a.x,y:a.y,class:`${a.cls} f-${a.font}`,"text-anchor":a.anchor??"start",...a.call!==void 0?{"data-call":a.call}:{}});o.textContent=a.text,n.appendChild(As(o,a.title))}else a.type==="dot"?n.appendChild(St("circle",{cx:a.x,cy:a.y,r:3.5,class:a.cls})):n.appendChild(St("path",{d:a.d,class:a.cls,...a.arrow===!1?{}:{"marker-end":`url(#${t})`}}));return n}function Vs(e){if(!e?.length)return null;const t=a=>a.kind==="no_public"||a.kind==="trace_skipped",n=e.filter(a=>!t(a)),s=e.filter(t),i=a=>w("li",null,b(`CODE_JAVA_NOTE_${a.kind.toUpperCase()}`,{name:a.text}));return w("div",{class:"space-y-2","data-java-notes":""},n.length?Zn("error",b("CODE_JAVA_FIXED"),w("div",{class:"space-y-1 text-sm text-foreground"},w("ul",{class:"list-disc pl-5 space-y-0.5"},n.map(i)),w("p",{class:"text-xs text-muted-foreground"},b("CODE_JAVA_FIXED_MOODLE"))),{"data-java-fixed":""}):null,s.length?Zn("error",b("CODE_JAVA_HINT"),w("ul",{class:"list-disc pl-5 space-y-0.5 text-sm text-foreground"},s.map(i)),{"data-java-hint":""}):null)}function ol(){return w("details",{class:"rounded-md border border-border bg-muted/40 px-3 py-2","data-viz-help":""},w("summary",{class:"cursor-pointer text-xs font-medium text-foreground select-none"},b("VIZ_HELP_TITLE")),w("div",{class:"space-y-2 pt-2 text-xs text-muted-foreground"},w("p",null,b("VIZ_HELP_TEXT")),Gt("SeisViz.show(tree);                      // "+b("VIZ_HELP_EX1")+`
SeisViz.show("after insert", list, n);   // `+b("VIZ_HELP_EX2")+`
SeisViz.show(arr, SeisViz.at(lo, hi));    // `+b("VIZ_HELP_EX3")+`
SeisViz.show(dp, SeisViz.cell(i, j));     // `+b("VIZ_HELP_EX4")+`
SeisViz.show(root, SeisViz.node(curr, prev));  // `+b("VIZ_HELP_EX5")+`
SeisViz.show(arr, SeisViz.range(lo, hi));  // `+b("VIZ_HELP_EX6")+`
SeisViz.show(tree, SeisViz.watch("balance", bf));  // `+b("VIZ_HELP_EX7")+`
SeisViz.visit(node);                      // `+b("VIZ_HELP_EX8")+`
SeisViz.emit(node.value);                 // `+b("VIZ_HELP_EX9")+`
SeisViz.showIf(i == n - 1, arr);          // `+b("VIZ_HELP_EX10")+`
SeisViz.show(root, SeisViz.checkBST(root));  // `+b("VIZ_HELP_EX11")+`
SeisViz.simulate(arr, "merge-sort");      // `+b("VIZ_HELP_EX12")),w("p",null,b("VIZ_HELP_PYTHON")),w("p",null,b("VIZ_HELP_CPP")),Gt(`struct Node {
    int val;
    Node* next;
    SEIS_FIELDS(val, next);   // `+b("VIZ_HELP_CPP_EX1")+`
};
...
SeisViz::show(head, v, SeisViz::at(i));`),w("p",null,b("VIZ_HELP_TRACE")),Gt(`@SeisTrace
static int fib(int n) { … }        // Java

@SeisTrace
def fib(n): …                       # Python

long fib(int n) {                   // C++
    SEIS_TRACE(n);
    …
}`),w("p",null,b("VIZ_HELP_TIME")),Gt(`@SeisTime
static void sorting(int n) {
    int[] a = SeisTime.randomArray(n);   // `+b("VIZ_HELP_TIME_EX1")+`
    SeisTime.start();                    // `+b("VIZ_HELP_TIME_EX2")+`
    bubbleSort(a);                       // `+b("VIZ_HELP_TIME_EX3")+`
}

@SeisTime
def sorting(n):
    a = SeisTime.random_list(n)
    SeisTime.start()
    bubble_sort(a)`),w("p",null,b("VIZ_HELP_THREADS")),w("p",null,b("VIZ_HELP_LIMITS"))))}function xr(e,t,n){const s=e.snapshots,i=e.steps??[],a=e.calls??[],o=e.timings??[],l=e.threads?.events.length?e.threads:null,r=e.streams?.pipelines.length?e.streams:null,c=e.sims??[],u=t&&t.status!=="ok",h=t?w("p",{class:`text-sm font-semibold ${u?"cr-text-error":"text-muted-foreground"}`,"data-run-status":t.status},`${b(`CODE_STATUS_${t.status==="ok"?"FINISHED":t.status.toUpperCase()}`)} · ${t.timeMs} ms`):null,f=t?.stderr?w("div",{"data-viz-stderr":""},w("p",{class:Te.hint},b("CODE_STDERR")),Gt(t.stderr)):null;if(!s.length&&!i.length&&!a.length&&!o.length&&!l&&!r&&!c.length)return w("section",{class:`${Te.card} p-4 space-y-3`,"data-viz":"empty"},w("p",{class:"text-sm font-semibold text-foreground"},b("VIZ_TITLE")),w("p",{class:"text-sm text-muted-foreground","data-viz-empty":""},e.full?b("VIZ_FULL"):b("VIZ_NONE")),h,t?w("div",null,w("p",{class:Te.hint},b("CODE_OUTPUT")),Gt(t.stdout)):null,f);const y=[];c.length&&!s.length&&y.push({key:"sims",label:b("VIZ_TAB_SIMS",{n:c.length}),pane:ha(c,t,n)}),s.length&&y.push({key:"snapshots",label:b("VIZ_TAB_SNAPSHOTS",{n:s.length}),pane:dn(Hs(s,"snapshots",e),t,n)}),a.length&&y.push({key:"calls",label:b("VIZ_TAB_CALLS",{n:a.length}),pane:dn(vr(a,e),t,n)}),i.length&&y.push({key:"steps",label:b("VIZ_TAB_STEPS",{n:i.length}),pane:dn(Hs(i,"steps",e),t,n)}),l&&y.push({key:"threads",label:b("VIZ_TAB_THREADS",{n:l.threads.length}),pane:dn(Er(l,t),t,n)}),r&&y.push({key:"streams",label:b("VIZ_TAB_STREAMS",{n:r.pipelines.length}),pane:Sr(r,t,n)}),o.length&&y.push({key:"timing",label:b("VIZ_TAB_TIMING"),pane:Bo(o)}),c.length&&s.length&&y.push({key:"sims",label:b("VIZ_TAB_SIMS",{n:c.length}),pane:ha(c,t,n)});const x=y.length>1?w("div",{class:"flex flex-wrap gap-1 border-b border-border",role:"tablist","data-viz-tabs":""}):null,S=R=>{for(const V of y)V.pane.hidden=V.key!==R;x?.querySelectorAll("[data-viz-tab]").forEach(V=>{const X=V.dataset.vizTab===R;V.setAttribute("aria-selected",String(X)),V.className=`-mb-px px-3 py-1.5 text-sm border-b-2 ${X?"border-primary text-foreground font-semibold":"border-transparent text-muted-foreground hover:text-foreground"}`})};for(const R of y)x?.append(w("button",{type:"button",role:"tab","data-viz-tab":R.key,onclick:()=>{S(R.key),M.classList.contains("viz-present")&&I(!0)}},R.label));S(y[0].key);const I=R=>M.querySelectorAll("[data-viz-pane]").forEach(V=>V.dispatchEvent(new CustomEvent("viz-present",{detail:R}))),k=R=>{M.classList.contains("viz-present")!==R&&(M.classList.toggle("viz-present",R),g.style.display=R?"none":"",T.style.display=R?"":"none",R?(M.requestFullscreen?.().catch(()=>{}),document.addEventListener("keydown",E),requestAnimationFrame(()=>{I(!0),M.querySelector("[data-viz-pane]:not([hidden]) [data-viz-canvas]")?.focus()})):(document.removeEventListener("keydown",E),document.fullscreenElement===M&&document.exitFullscreen?.().catch(()=>{}),I(!1)))},E=R=>{R.key==="Escape"&&k(!1)},g=w("button",{type:"button",class:Te.small,"data-action":"viz-present",title:b("VIZ_PRESENT_HINT"),onclick:()=>k(!0)},`⛶ ${b("VIZ_PRESENT")}`),T=w("button",{type:"button",class:Te.small,"data-action":"viz-present-exit",style:"display: none",onclick:()=>k(!1)},b("VIZ_PRESENT_EXIT")),M=w("section",{class:`${Te.card} p-4 space-y-3`,"data-viz":String(s.length||i.length||a.length||o.length||l?.events.length||r?.pipelines.length||c.length||0),"data-viz-steps":String(i.length),"data-viz-calls":String(a.length),"data-viz-timings":String(o.length)},w("div",{class:"flex flex-wrap items-center justify-between gap-2"},w("p",{class:"text-sm font-semibold text-foreground"},b("VIZ_TITLE")),w("div",{class:"flex gap-2"},g,T)),x,...y.map(R=>R.pane),h,f);return document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&M.classList.contains("viz-present")&&M.isConnected&&k(!1)}),M}function yr(e){const t=[],n=s=>t[s]??=JSON.stringify([e[s].vals,e[s].objs,e[s].visited??null,e[s].emitted??null]);return s=>s===0||n(s)!==n(s-1)}function Hs(e,t,n){const s=t==="steps";let i=!0;const a=h=>{const f=w("button",{type:"button",class:`${Te.small} viz-toggle viz-toggle-on`,"data-action":"viz-ghosts","aria-pressed":"true",title:b("VIZ_GHOSTS_HINT"),onclick:()=>{i=!i,f.setAttribute("aria-pressed",String(i)),f.classList.toggle("viz-toggle-on",i),h()}},b("VIZ_GHOSTS"));return f},o=h=>h.vals.flatMap(f=>"watch"in f?[f.watch]:[]),l=!s&&e.some(h=>o(h).length>0||h.vals.some(f=>"check"in f)),r=!s&&e.some(h=>h.emitted?.length);return{...s?{}:{controls:a},...l?{above:h=>{const f=o(e[h]),y=Ta(e[h]);if(!f.length&&!y.length)return null;const x=h>0?o(e[h-1]):[],S=f.length?w("div",{class:"flex flex-wrap gap-1.5","data-viz-watches":""},f.map(I=>{const k=da(e[h],I.v),E=x.find(T=>T.label===I.label),g=h>0&&(!E||da(e[h-1],E.v)!==k);return w("span",{class:`viz-watch${g?" viz-watch-changed":""}`,"data-viz-watch":I.label},w("span",{class:"viz-watch-label"},I.label),w("span",{class:"viz-watch-value"},k))})):null;return w("div",{class:"space-y-1.5"},S,y.length?Mr(y):null)}}:{},...r?{below:h=>{const f=e[h].emitted??[],y=h>0?e[h-1].emitted?.length??0:0;return w("div",{class:"viz-emit","data-viz-emitted":String(f.length)},w("span",{class:"viz-emit-label"},b("VIZ_EMITTED")),f.length?f.map((x,S)=>w("span",{class:`viz-emit-item${S>=y?" viz-emit-new":""}`},x)):w("span",{class:"text-muted-foreground"},"—"))}}:{},kind:t,length:e.length,changed:yr(e),counter:h=>b(s?"VIZ_STEP_COUNTER":"VIZ_COUNTER",{n:h+1,total:e.length}),caption:h=>e[h].event==="return"?b("VIZ_STEP_RETURN",{fn:e[h].fn??"",value:wr(e[h])}):e[h].caption??"",line:h=>e[h].line,out:h=>e[h].out,scene:(h,f)=>dr(e[h],h>0?e[h-1]:null,f,{ghosts:i}),notes:h=>{const f=e[h],y=h===e.length-1;return[f.error?w("p",{class:"text-xs font-medium text-destructive","data-viz-error":""},b("VIZ_SNAPSHOT_ERROR",{error:f.error})):null,f.cut?w("p",{class:"text-xs text-muted-foreground","data-viz-cut":""},b("VIZ_CUT")):null,y&&!s&&n.full?w("p",{class:"text-xs text-muted-foreground","data-viz-full":""},b("VIZ_FULL")):null,y&&s&&(n.stepsCut||n.full)?w("p",{class:"text-xs text-muted-foreground","data-viz-steps-cut":""},b("VIZ_STEPS_CUT")):null]},keys:b(s?"VIZ_STEPS_KEYS":"VIZ_KEYS"),outputLabel:b(s?"VIZ_STEPS_OUTPUT":"VIZ_OUTPUT"),sliderLabel:b(s?"VIZ_STEP":"VIZ_SNAPSHOT")}}function vr(e,t){let n=null;const s=new Set,i=f=>n??=Xo(e,f,s),a=new Set(e.map(f=>f.parent));let o=null;const l=()=>{o&&(o.disabled=s.size===0)},r=()=>n?.events??[],c=e.reduce((f,y)=>f+(y.end===void 0?1:2),0),u=f=>{const y=r()[f];if(!y)return"";const x=y.call,S=Js(x,60);return y.end?x.err!==void 0?b("TRACE_THREW",{call:S,error:x.err}):x.none?b("TRACE_RETURNED_VOID",{call:S}):b("TRACE_RETURNED",{call:S,value:x.ret??""}):b("TRACE_CALLED",{call:S})},h=w("p",{class:"text-xs text-muted-foreground","data-trace-summary":""});return{kind:"calls",length:c,counter:f=>b("TRACE_COUNTER",{n:f+1,total:c}),caption:u,line:f=>r()[f]?.call.line??-1,out:f=>{const y=r()[f];return y?y.end?y.call.endOut??0:y.call.out:0},scene:(f,y)=>{const x=i(y);return h.textContent=b(x.repeated?"TRACE_SUMMARY_REPEATED":"TRACE_SUMMARY",{calls:e.length,depth:x.depth,repeated:x.repeated}),Qo(x,f)},notes:f=>[f===c-1&&(t.callsCut||t.full)?w("p",{class:"text-xs text-muted-foreground","data-trace-cut":""},b("TRACE_CUT")):null],keys:`${b("TRACE_KEYS")} ${b("TRACE_KEYS_MORE")}`,outputLabel:b("VIZ_STEPS_OUTPUT"),sliderLabel:b("TRACE_EVENT"),summary:h,click:f=>{const y=Number(f.closest("[data-call]")?.getAttribute("data-call"));return!y||!a.has(y)&&!s.has(y)?!1:(s.has(y)?s.delete(y):s.add(y),n=null,l(),!0)},controls:f=>(o=w("button",{type:"button",class:Te.small,"data-action":"trace-unfold",title:b("TRACE_UNFOLD_HINT"),disabled:!0,onclick:()=>{s.clear(),n=null,l(),f()}},b("TRACE_UNFOLD")),o)}}function Er(e,t){const n=x=>e.threads.find(S=>S.id===x)?.name??"?",s=x=>e.objects.find(S=>S.id===x),i=x=>s(x)?.name??"?",a=x=>{if(x.p===void 0)return"";const S=s(x.obj)?.type;return b(S==="Queue"?"TH_SIZE":S==="Pool"?"TH_QUEUED":"TH_FREE",{p:x.p})},o=x=>{const S=e.events[x],I={thread:n(S.th),obj:i(S.obj),free:a(S),n:S.n??0,other:S.text??""},k=s(S.obj)?.type;switch(S.ev){case"start":return b("TH_EV_START",{by:n(S.by),thread:n(S.th)});case"end":return b("TH_EV_END",I);case"acq":return k==="Pool"?b(S.n!==void 0&&S.n>=0?"TH_EV_WAIT_TASK":"TH_EV_WAIT_POOL",I):b(k==="Queue"?"TH_EV_WAIT_QUEUE":"TH_EV_ACQ",I);case"got":return k==="Pool"?b(S.n!==void 0&&S.n>=0?"TH_EV_GOT_TASK":"TH_EV_GOT_POOL",I):b("TH_EV_GOT",I);case"fail":return b(k==="Queue"?"TH_EV_FAIL_QUEUE":"TH_EV_FAIL",I);case"rel":return b("TH_EV_REL",I);case"put":return b("TH_EV_PUT",I);case"take":return b("TH_EV_TAKE",I);case"submit":return b("TH_EV_SUBMIT",I);case"run":return b("TH_EV_RUN",I);case"done":return b("TH_EV_DONE",I);case"join":return b("TH_EV_JOIN",I);case"joined":return b("TH_EV_JOINED",I);default:return b("TH_EV_MARK",{thread:n(S.th),text:S.text??""})}},l=x=>x.thread!==void 0?b("TH_STATE_JOIN",{thread:x.thread}):x.task!==void 0?b("TH_STATE_TASK",{n:x.task,obj:i(x.obj)}):b("TH_STATE_WAITING",{obj:i(x.obj)}),r=ea(e,e.events.length-1).threads,c=e.threads.filter(x=>r.get(x.id)?.state==="waiting"),u=c.length?w("p",{class:"text-sm font-medium cr-text-error","data-threads-stuck":String(c.length)},b(t&&t.status!=="ok"?"TH_STUCK_STOPPED":"TH_STUCK",{threads:c.map(x=>`${x.name} (${l(r.get(x.id))})`).join(", ")})):null,h=x=>{const S=ea(e,x),I=(g,T={})=>w("tr",{class:"border-t border-border",...T},g.map(M=>w("td",{class:"px-2 py-1"},M))),k=g=>{const T=S.threads.get(g);return T.state==="waiting"?l(T):b(`TH_STATE_${T.state.toUpperCase()}`)},E=g=>g.type==="Lock"?S.holder.has(g.id)?b("TH_HELD_BY",{thread:n(S.holder.get(g.id))}):b("TH_LOCK_FREE"):b(g.type==="Queue"?"TH_VALUE_QUEUE":g.type==="Pool"?"TH_VALUE_POOL":"TH_VALUE_FREE",{p:S.permits.get(g.id)??g.permits});return w("div",{class:"flex flex-wrap gap-3 text-xs","data-threads-state":""},w("table",{class:"rounded-md border border-border"},w("thead",{class:"bg-muted"},w("tr",null,w("th",{class:"px-2 py-1 text-left font-medium"},b("TH_COL_THREAD")),w("th",{class:"px-2 py-1 text-left font-medium"},b("TH_COL_STATE")))),w("tbody",null,e.threads.map(g=>I([g.name,k(g.id)],{"data-thread-state":S.threads.get(g.id).state})))),e.objects.length?w("table",{class:"rounded-md border border-border"},w("thead",{class:"bg-muted"},w("tr",null,w("th",{class:"px-2 py-1 text-left font-medium"},b("TH_COL_OBJECT")),w("th",{class:"px-2 py-1 text-left font-medium"},b("TH_COL_FREE")),w("th",{class:"px-2 py-1 text-left font-medium"},b("TH_COL_WAITING")))),w("tbody",null,e.objects.map(g=>I([w("span",{class:"font-mono"},g.name),E(g),e.threads.filter(T=>S.threads.get(T.id)?.state==="waiting"&&S.threads.get(T.id)?.obj===g.id).map(T=>T.name).join(", ")],{"data-object":g.name})))):null)};let f=!1;const y=x=>{const S=w("button",{type:"button",class:`${Te.small} viz-toggle`,"data-action":"threads-real-time","aria-pressed":"false",title:b("TH_REAL_TIME_HINT"),onclick:()=>{f=!f,S.setAttribute("aria-pressed",String(f)),S.classList.toggle("viz-toggle-on",f),x()}},b("TH_REAL_TIME"));return S};return{kind:"threads",length:e.events.length,counter:x=>b("TRACE_COUNTER",{n:x+1,total:e.events.length}),caption:o,line:()=>-1,out:x=>e.events[x].out,scene:(x,S)=>Vo(e,x,S,f),notes:x=>[h(x),x===e.events.length-1&&e.cut?w("p",{class:"text-xs text-muted-foreground"},b("TH_CUT")):null],keys:b("TH_KEYS"),outputLabel:b("VIZ_STEPS_OUTPUT"),sliderLabel:b("TRACE_EVENT"),summary:u,controls:y,...c.length?{start:e.events.length-1}:{}}}function Sr(e,t,n){const s=[];for(const y of e.pipelines){const x=s.find(S=>S.line===y.line&&S.source===y.source);x?x.runs.push(y):s.push({line:y.line,source:y.source,runs:[y]})}s.sort((y,x)=>Number(y.runs.every(S=>S.parent))-Number(x.runs.every(S=>S.parent)));const i=new Map,a=w("div",{class:"space-y-3"}),o=w("div",{class:"flex flex-wrap items-center gap-1.5","data-stream-runs":""}),l=w("p",{class:"text-xs text-muted-foreground","data-stream-parent":""}),r=`${Te.badge} border-border text-foreground hover:bg-muted cursor-pointer aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:border-primary`,c=(y,x)=>{const S=y.runs[x];let I=i.get(S.id);I||(I=u(S),i.set(S.id,I)),a.replaceChildren(I),o.querySelectorAll("button").forEach((E,g)=>E.setAttribute("aria-pressed",String(g===x)));const k=S.parent?e.pipelines.find(E=>E.id===S.parent.id):void 0;l.textContent=k?b("ST_RAN_FOR",{value:Wn(S.parent.value)||"…",line:k.line,source:k.source}):"",l.hidden=!k},u=y=>dn(_r(y,e.events.filter(x=>x.p===y.id),e),t,n),h=y=>{const x=s[y];f?.querySelectorAll("button").forEach((S,I)=>S.setAttribute("aria-pressed",String(I===y))),o.replaceChildren(...x.runs.length>1?[w("span",{class:"text-xs text-muted-foreground"},b("ST_RUNS",{n:x.runs.length})),...x.runs.map((S,I)=>w("button",{type:"button",class:r,"data-stream-run":String(I+1),onclick:()=>c(x,I)},String(I+1)))]:[]),o.hidden=x.runs.length<2,c(x,0)},f=s.length>1?w("div",{class:"flex flex-wrap gap-1.5","data-stream-chips":""},s.map((y,x)=>w("button",{type:"button",class:r,"data-stream":String(y.line),onclick:()=>h(x)},`${b("VIZ_LINE",{line:y.line})}: ${y.source.length>40?`${y.source.slice(0,39)}…`:y.source}${y.runs.length>1?` · ${y.runs.length}×`:""}`))):null;return h(0),w("div",{class:"space-y-3","data-viz-pane":"streams"},f,o,l,a)}function ha(e,t,n){const s=new Map,i=w("div",{class:"space-y-3"}),a=`${Te.badge} border-border text-foreground hover:bg-muted cursor-pointer aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:border-primary`,o=c=>{let u=s.get(c);u||(u=br(e[c],t,n),s.set(c,u)),i.replaceChildren(u),r?.querySelectorAll("button").forEach((h,f)=>h.setAttribute("aria-pressed",String(f===c)))},l=c=>`${c.name??"?"} · ${c.algo}${c.args.length?` (${c.args.map(u=>At(u)).join(", ")})`:""}`,r=e.length>1?w("div",{class:"flex flex-wrap gap-1.5","data-sim-chips":""},e.map((c,u)=>w("button",{type:"button",class:a,"data-sim":String(u+1),title:b("VIZ_LINE",{line:c.line}),onclick:()=>o(u)},l(c)))):null;return o(0),w("div",{class:"space-y-3","data-viz-pane":"sims"},r,i)}function br(e,t,n){let s;try{s=Co(e,(c,u)=>b(c,u))}catch(c){s={algo:e.algo,shape:null,frames:[],code:[],error:b("SIM_FAILED",{error:String(c)})}}const i=s.error?w("p",{class:"text-sm font-medium text-destructive","data-sim-error":""},s.error):null;if(!s.frames.length)return w("div",{class:"space-y-2","data-sim-pane":s.algo},i);const a=s.frames,o=Hs(a,"snapshots",{full:!1}),l=c=>{if(!s.code.length)return null;const u=a[c].line,h=w("pre",{class:"sim-code","data-sim-code":""},s.code.map((f,y)=>w("div",{class:y+1===u?"sim-line sim-line-now":"sim-line","data-sim-line":String(y+1)},w("span",{class:"sim-line-no"},String(y+1)),f||" ")));return requestAnimationFrame(()=>{const f=h.querySelector(".sim-line-now");f&&h.isConnected&&(h.scrollTop=Math.max(0,f.offsetTop-h.clientHeight/2))}),w("div",null,w("p",{class:Te.hint},b("SIM_CODE")),h)},r={...o,kind:"sim",foreignLines:!0,counter:c=>b("SIM_COUNTER",{n:c+1,total:a.length}),caption:c=>a[c].caption??"",line:()=>e.line,below:c=>w("div",{class:"space-y-2"},o.below?.(c)??null,l(c)),notes:c=>[c===a.length-1?i:null],keys:b("SIM_KEYS")};return w("div",{"data-sim-pane":s.algo},dn(r,t,n))}const Wn=e=>{const[t,...n]=e.split(`
`);return n.length?`${t} …`:t};function _r(e,t,n){const s=a=>{const o=t[a];return o?o.end?e.none?b("ST_EV_DONE",{op:e.terminal??o.op}):b("ST_EV_RESULT",{op:e.terminal??o.op,value:Wn(o.v)}):o.s===0?b("ST_EV_SOURCE",{value:Wn(o.v)}):b("ST_EV_STAGE",{value:Wn(o.v),op:Ds(e,o.s,o.op)}):""},i=Math.max(1,t.length);return{kind:"stream",length:i,counter:a=>b("TRACE_COUNTER",{n:a+1,total:i}),caption:s,line:()=>e.line,out:a=>t[a]?.out??0,scene:(a,o)=>Po(e,t,t.length?a:-1,o),notes:a=>[t.length?null:w("p",{class:"text-xs text-muted-foreground"},b("ST_NONE")),a===i-1&&e.result===void 0&&!e.none?w("p",{class:"text-xs text-muted-foreground","data-stream-unfinished":""},b("ST_NO_RESULT")):null,a===i-1&&n.cut?w("p",{class:"text-xs text-muted-foreground"},b("ST_CUT")):null],keys:b("ST_KEYS"),outputLabel:b("VIZ_STEPS_OUTPUT"),sliderLabel:b("TRACE_EVENT")}}function dn(e,t,n){const s=Na(),i=`viz-arrow-${++fr}`,a=new TextEncoder().encode(t?.stdout??""),o=new TextDecoder,l=e.length;let r=0,c=1,u={w:0,h:0};const h=w("span",{class:"text-sm font-semibold text-foreground tabular-nums","data-viz-counter":""}),f=w("span",{class:"text-sm text-foreground","data-viz-caption":""}),y=w("button",{type:"button",class:Te.link,"data-action":"viz-line"}),x=w("input",{type:"range",min:0,max:Math.max(0,l-1),step:1,value:0,class:"w-full accent-[var(--primary)]","aria-label":e.sliderLabel,"data-viz-slider":""}),S=w("div",{class:"viz-scrub","data-viz-scrub":"",hidden:!0}),I=w("div",{class:"relative flex flex-1 min-w-[8rem] items-center"},x,S),k=w("div",{class:"overflow-auto rounded-md border border-border bg-background p-3 max-h-[36rem] min-h-[6rem]","data-viz-canvas":"",tabindex:"0","aria-label":b("VIZ_DRAWING")}),E=w("div",{class:"space-y-1"}),g=w("div",{"data-viz-above":""}),T=w("div",{"data-viz-below":""}),M=w("span",{class:"viz-out-done"}),R=w("span",{class:"viz-out-later"}),V=w("pre",{class:"rounded-md bg-muted border border-border p-2 text-xs leading-relaxed font-mono whitespace-pre-wrap break-words overflow-auto max-h-48","data-viz-output":""},M,R),X=w("span",{class:"text-xs text-muted-foreground tabular-nums w-10 text-center","data-viz-zoom":""}),J=Q=>{r=Math.max(0,Math.min(l-1,Q)),x.value=String(r);const te=e.scene(r,s);u={w:Math.max(te.w,40),h:te.h+Kt},h.textContent=e.counter(r),f.textContent=e.caption(r);const me=e.line(r);y.textContent=b("VIZ_LINE",{line:me}),y.hidden=me<1;const de=ua(te,i),ve=te.sticky?ua(te,`${i}-pin`):null;ve&&(ve.setAttribute("viewBox",`0 ${-Kt} ${te.sticky} ${te.h+Kt}`),ve.setAttribute("aria-hidden","true"),ve.removeAttribute("data-viz-svg"),ve.classList.add("viz-pinned"));const Mt=()=>{if(de.setAttribute("width",String(Math.round(Math.max(te.w,40)*c))),de.setAttribute("height",String(Math.round((te.h+Kt)*c))),ve&&(ve.setAttribute("width",String(Math.round(te.sticky*c))),ve.setAttribute("height",String(Math.round((te.h+Kt)*c)))),X.textContent=`${Math.round(c*100)}%`,te.focus){const wt=te.focus.x*c,fn=(te.focus.y+Kt)*c;(wt<k.scrollLeft+40||wt>k.scrollLeft+k.clientWidth-40)&&(k.scrollLeft=wt-k.clientWidth/2),(fn<k.scrollTop+20||fn>k.scrollTop+k.clientHeight-60)&&(k.scrollTop=fn-k.clientHeight/2)}};k.replaceChildren(ve?w("div",{class:"viz-pin-grid"},de,ve):de),Mt(),k.refit=Mt,E.replaceChildren(...e.notes(r).filter(wt=>wt!==null));const at=e.above?.(r)??null,jt=e.below?.(r)??null;g.replaceChildren(...at?[at]:[]),T.replaceChildren(...jt?[jt]:[]),g.hidden=!at,T.hidden=!jt,_t();const Yt=o.decode(a.slice(0,Math.min(e.out(r),a.length)));M.textContent=Yt,R.textContent=(t?.stdout??"").slice(Yt.length)},Ee=Q=>{c=Math.max(.25,Math.min(2.5,Q)),k.refit?.()};x.addEventListener("input",()=>J(Number(x.value))),x.addEventListener("pointermove",Q=>{if(l<2)return;const te=x.getBoundingClientRect(),me=Math.max(0,Math.min(1,(Q.clientX-te.left)/te.width)),de=Math.round(me*(l-1)),ve=e.caption(de);S.textContent=ve?`${e.counter(de)} · ${ve}`:e.counter(de),S.dataset.vizScrub=String(de),S.hidden=!1,S.style.left=`${Math.max(0,Math.min(te.width,Q.clientX-te.left))}px`}),x.addEventListener("pointerleave",()=>S.hidden=!0);const ke=(Q,te)=>{for(let me=Q+te;me>=0&&me<l;me+=te)if(!e.changed||e.changed(me))return me;return Q},pe=!e.foreignLines&&n.code?n.code.replace(/\s+$/,""):"",xe=pe?pe.split(`
`):[];let Se=xe.length>0&&(()=>{try{return localStorage.getItem("seishub-viz-code")!=="0"}catch{return!0}})();const be=w("pre",{class:"viz-code","data-viz-code":""}),Ne=w("div",{class:"viz-code-wrap","data-viz-code-wrap":""},w("p",{class:Te.hint},b("VIZ_CODE_HINT")),be);let st=!1;const gt=()=>{const Q=new Map;for(let te=0;te<l;te++)Q.set(e.line(te),(Q.get(e.line(te))??0)+1);be.replaceChildren(...xe.map((te,me)=>{const de=Q.get(me+1)??0;return w("div",{class:`viz-code-line${de?" viz-code-has":""}`,"data-code-line":String(me+1),title:de?b("VIZ_CODE_LINE_HINT",{n:de}):""},w("span",{class:"viz-code-no"},String(me+1)),w("span",{class:"viz-code-count"},de?`×${de}`:""),te||" ")})),st=!0},_t=()=>{if(!Se||!xe.length)return;st||gt();const Q=e.line(r);be.querySelectorAll(".viz-code-now").forEach(me=>me.classList.remove("viz-code-now"));const te=be.querySelector(`[data-code-line="${Q}"]`);te&&(te.classList.add("viz-code-now"),requestAnimationFrame(()=>{if(!be.isConnected)return;const me=te.offsetTop,de=me+te.offsetHeight;(me<be.scrollTop||de>be.scrollTop+be.clientHeight)&&(be.scrollTop=Math.max(0,me-be.clientHeight/2))}))};be.addEventListener("click",Q=>{const te=Q.target.closest("[data-code-line]");if(!te)return;const me=Number(te.dataset.codeLine);let de=-1;for(let ve=r+1;ve<l&&de<0;ve++)e.line(ve)===me&&(de=ve);for(let ve=0;ve<=r&&de<0;ve++)e.line(ve)===me&&(de=ve);if(de<0){te.classList.add("viz-code-none"),window.setTimeout(()=>te.classList.remove("viz-code-none"),600);return}J(de)});const rt=xe.length?w("button",{type:"button",class:`${Te.small} viz-toggle${Se?" viz-toggle-on":""}`,"data-action":"viz-code","aria-pressed":String(Se),title:b("VIZ_CODE_TOGGLE_HINT"),onclick:()=>{Se=!Se;try{localStorage.setItem("seishub-viz-code",Se?"1":"0")}catch{}rt.setAttribute("aria-pressed",String(Se)),rt.classList.toggle("viz-toggle-on",Se),Ne.hidden=!Se,tn.classList.toggle("viz-with-code",Se),_t()}},b("VIZ_CODE_TOGGLE")):null;Ne.hidden=!Se;const Zt=Q=>`seishub-${e.kind}-${r+1}.${Q}`,Ot=(Q,te)=>{const me=URL.createObjectURL(Q),de=w("a",{href:me,download:te});document.body.append(de),de.click(),de.remove(),window.setTimeout(()=>URL.revokeObjectURL(me),2e3)},lt=()=>{const Q=k.querySelector("svg[data-viz-svg]");return Q?gr(Q,getComputedStyle(k).backgroundColor):null},ct=()=>{const Q=lt();Q&&Ot(new Blob([Q.text],{type:"image/svg+xml"}),Zt("svg"))},it=()=>{const Q=lt();if(!Q)return;const te=new Image;te.onload=()=>{const de=w("canvas",{width:Math.ceil(Q.w*2),height:Math.ceil(Q.h*2)}),ve=de.getContext("2d");ve&&(ve.scale(2,2),ve.drawImage(te,0,0,Q.w,Q.h),de.toBlob(Mt=>Mt&&Ot(Mt,Zt("png")),"image/png"))},te.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(Q.text)}`};let Me="";const ut=Q=>{Q!==Me&&(Me=Q,k.querySelectorAll(".viz-linked").forEach(te=>te.classList.remove("viz-linked")),Q&&k.querySelectorAll(`[data-link="${CSS.escape(Q)}"]`).forEach(te=>te.classList.add("viz-linked")))};k.addEventListener("pointermove",Q=>{const te=k.querySelector("svg[data-viz-svg]"),me=te?.querySelectorAll("rect[data-link]");if(!te||!me?.length)return;const de=te.getScreenCTM();if(!de)return;const ve=new DOMPoint(Q.clientX,Q.clientY).matrixTransform(de.inverse());let Mt="";for(const at of me){const jt=Number(at.getAttribute("x")),Yt=Number(at.getAttribute("y"));if(ve.x>=jt&&ve.x<=jt+Number(at.getAttribute("width"))&&ve.y>=Yt&&ve.y<=Yt+Number(at.getAttribute("height"))&&(Mt=at.dataset.link??"",at.classList.contains("viz-link-cell")))break}ut(Mt)}),k.addEventListener("pointerleave",()=>ut("")),k.addEventListener("click",Q=>{e.click?.(Q.target)&&J(r)});let Xe=0,kt=1;const Oe=w("button",{type:"button",class:Te.small,"data-action":"viz-play",title:b("VIZ_PLAY"),"aria-label":b("VIZ_PLAY"),onclick:()=>Xe?xt():Be()},"⏵"),xt=()=>{window.clearInterval(Xe),Xe=0,Oe.textContent="⏵",Oe.title=b("VIZ_PLAY"),Oe.setAttribute("aria-label",b("VIZ_PLAY"))},Be=()=>{if(l<2)return;r>=l-1&&J(0),Oe.textContent="⏸",Oe.title=b("VIZ_PAUSE"),Oe.setAttribute("aria-label",b("VIZ_PAUSE"));const Q=()=>{if(!Ct.isConnected||Ct.hidden||r>=l-1)return xt();J(r+1)};window.clearInterval(Xe),Xe=window.setInterval(Q,800/kt)},Qe=w("select",{class:"h-8 rounded-md border border-border bg-background px-1 text-xs text-foreground","aria-label":b("VIZ_SPEED"),title:b("VIZ_SPEED"),"data-viz-speed":""},[.5,1,2,4].map(Q=>w("option",{value:String(Q),selected:Q===1},`${Q}×`)));Qe.addEventListener("change",()=>{kt=Number(Qe.value),Xe&&Be()}),y.addEventListener("click",()=>n.showLine(e.line(r)));const $e=(Q,te,me,de)=>w("button",{type:"button",class:Te.small,title:te,"aria-label":te,"data-action":me,onclick:de},Q);k.addEventListener("keydown",Q=>{if(Q.key===" ")Xe?xt():Be();else if(Q.key==="ArrowLeft"&&Q.shiftKey)J(ke(r,-1));else if(Q.key==="ArrowRight"&&Q.shiftKey)J(ke(r,1));else if(Q.key==="ArrowLeft")J(r-1);else if(Q.key==="ArrowRight")J(r+1);else if(Q.key==="Home")J(0);else if(Q.key==="End")J(l-1);else return;Q.preventDefault()});const tn=w("div",{class:`viz-drawing-row${Se?" viz-with-code":""}`},k,xe.length?Ne:null),Ct=w("div",{class:"space-y-3","data-viz-pane":e.kind},w("div",{class:"flex flex-wrap items-center gap-x-3 gap-y-1"},h,y,f),w("div",{class:"flex flex-wrap items-center gap-2"},$e("⇤",b("VIZ_FIRST"),"viz-first",()=>J(0)),$e("«",b("VIZ_PREV_CHANGE"),"viz-prev-change",()=>J(ke(r,-1))),$e("◀",b("VIZ_PREVIOUS"),"viz-prev",()=>J(r-1)),I,$e("▶",b("VIZ_NEXT"),"viz-next",()=>J(r+1)),$e("»",b("VIZ_NEXT_CHANGE"),"viz-next-change",()=>J(ke(r,1))),$e("⇥",b("VIZ_LAST"),"viz-last",()=>J(l-1)),Oe,Qe,w("span",{class:"mx-1 h-5 w-px bg-border"}),e.controls?.(()=>J(r))??null,$e("−",b("VIZ_ZOOM_OUT"),"viz-zoom-out",()=>Ee(c/1.25)),X,$e("+",b("VIZ_ZOOM_IN"),"viz-zoom-in",()=>Ee(c*1.25)),$e("⤢",b("VIZ_ZOOM_FIT"),"viz-zoom-fit",()=>{const Q=k.querySelector("svg"),te=Number(Q?.getAttribute("viewBox")?.split(" ")[2]??0);te&&Ee(Math.min(1,(k.clientWidth-24)/te))}),w("span",{class:"mx-1 h-5 w-px bg-border"}),$e("SVG",b("VIZ_EXPORT_SVG"),"viz-export-svg",ct),$e("PNG",b("VIZ_EXPORT_PNG"),"viz-export-png",it),rt),g,tn,T,e.summary??null,E,w("p",{class:"text-xs text-muted-foreground"},`${e.keys} ${b("VIZ_KEYS_MORE")}`),w("div",null,w("p",{class:Te.hint},e.outputLabel),V));return Ct.addEventListener("viz-present",Q=>{if(!Q.detail)return Ee(1);Ct.hidden||requestAnimationFrame(()=>Ee(Math.min((k.clientWidth-24)/u.w,(k.clientHeight-24)/u.h)))}),J(e.start??0),Ct}const kr={bst:"BST",avl:"AVL",heap:"max-heap",minheap:"min-heap",list:"list"};function Mr(e){return w("div",{class:"space-y-1","data-viz-checks":""},e.map(t=>{const n=kr[t.kind]+(t.what?` ${t.what}`:""),s=t.missing?"missing":t.problems.length?"bad":"ok",i=s==="ok"?b("CHECK_OK",{check:n}):s==="missing"?b("CHECK_MISSING",{check:n}):b("CHECK_BAD",{check:n,n:t.problems.length});return w("div",{class:`viz-check viz-check-${s}`,"data-viz-check":t.kind,"data-state":s},w("span",{class:"font-semibold"},i),t.problems.length?w("ul",{class:"list-disc pl-5"},t.problems.slice(0,6).map(a=>w("li",null,b(a.key,a.params)))):null,t.problems.length>6?w("p",null,b("CHECK_MORE",{n:t.problems.length-6})):null)}))}function da(e,t){if(t&&typeof t=="object"&&"r"in t){const n=e.objs[String(t.r)];return n?.s??n?.c??"object"}return At(t)}function wr(e){const t=e.ret??null;return t&&typeof t=="object"&&"r"in t?e.objs[String(t.r)]?.c??"object":At(t)}const Ir=/[A-Za-z_$À-￿]/,Tr=/[A-Za-z0-9_$À-￿]/,Lr=[">>>=","<<=",">>=",">>>","...","->","::","++","--","&&","||","==","!=","<=",">=","+=","-=","*=","/=","%=","&=","|=","^=","<<",">>"];function $a(e){const t=[];let n=0,s=1;const i=e.length,a=(o,l)=>{for(let r=o;r<l;r++)e[r]===`
`&&s++};for(;n<i;){const o=e[n];if(o===`
`){s++,n++;continue}if(o===" "||o==="	"||o==="\r"||o==="\f"){n++;continue}if(o==="/"&&e[n+1]==="/"){for(;n<i&&e[n]!==`
`;)n++;continue}if(o==="/"&&e[n+1]==="*"){const u=e.indexOf("*/",n+2),h=u<0?i:u+2;a(n,h),n=h;continue}const l=n,r=s;if(o==='"'&&e.startsWith('"""',n)){const u=e.indexOf('"""',n+3);let h=u<0?i:u+3;for(;u>=0&&h<i&&e[h-4]==="\\";){const f=e.indexOf('"""',h-2);if(f<0){h=i;break}h=f+3}a(n,h),n=h,t.push({kind:"str",text:e.slice(l,n),start:l,end:n,line:r});continue}if(o==='"'||o==="'"){for(n++;n<i&&e[n]!==o&&e[n]!==`
`;)n+=e[n]==="\\"?2:1;e[n]===o&&n++,t.push({kind:o==='"'?"str":"chr",text:e.slice(l,n),start:l,end:n,line:r});continue}if(Ir.test(o)){for(;n<i&&Tr.test(e[n]);)n++;t.push({kind:"id",text:e.slice(l,n),start:l,end:n,line:r});continue}if(/[0-9]/.test(o)||o==="."&&/[0-9]/.test(e[n+1]??"")){for(;n<i&&/[0-9A-Za-z_.]/.test(e[n]);)(e[n]==="e"||e[n]==="E"||e[n]==="p"||e[n]==="P")&&(e[n+1]==="+"||e[n+1]==="-")&&n++,n++;t.push({kind:"num",text:e.slice(l,n),start:l,end:n,line:r});continue}const c=Lr.find(u=>e.startsWith(u,n))??o;n+=c.length,t.push({kind:"op",text:c,start:l,end:n,line:r})}return t}function Yn(e,t,n,s){let i=0;for(let a=t;a<e.length;a++)if(e[a].kind==="op"){if(e[a].text===n)i++;else if(e[a].text===s&&--i===0)return a}return e.length-1}function Nr(e){const t=$a(e),n=[],s=[];for(const r of fa(t,"SeisTime")){const c=$r(t,r);c?s.push(c):n.push([t[r].start,t[r+1].end])}const i=r=>s.some(([c,u])=>t[r].start>=c&&t[r].start<u);n.push(...s);const a=[];for(let r=0;r+3<t.length;r++){if(t[r].text!=="SeisViz"&&t[r].text!=="SeisTime"&&t[r].text!=="SeisThreads"||t[r+1].text!=="."||t[r+3].text!=="("||i(r))continue;const c=t[r-1]?.text,u=Yn(t,r+3,"(",")");t[u].text!==")"||t[u+1]?.text!==";"||(c===")"||c==="else"?a.push([t[r].start,t[u].end]):(r===0||c===";"||c==="{"||c==="}")&&n.push([t[r].start,t[u+1].end]),r=u+1)}for(const r of fa(t)){let c=t[r+1].end;for(;e[c]===" "||e[c]==="	";)c++;n.push([t[r].start,c])}let o=e;for(const[r,c]of[...a].sort((u,h)=>h[0]-u[0]))o=o.slice(0,r)+o.slice(c);const l=r=>a.filter(([,c])=>c<=r).reduce((c,[u,h])=>c+(h-u),0);return Aa(o,n.map(([r,c])=>[r-l(r),c-l(c)]))}function Aa(e,t){if(t.sort((i,a)=>i[0]-a[0]),!t.length)return e;let n="",s=0;for(const[i,a]of t){const o=e.lastIndexOf(`
`,i-1)+1;let l=e.indexOf(`
`,a);l<0&&(l=e.length),o>=s&&!e.slice(o,i).trim()&&!e.slice(a,l).trim()?(n+=e.slice(s,o),s=l<e.length?l+1:l):(n+=e.slice(s,i),s=a)}return n+e.slice(s)}function fa(e,t="SeisTrace"){const n=[];for(let s=0;s+1<e.length;s++)e[s].text==="@"&&e[s+1].text===t&&e[s+2]?.text!=="("&&e[s+2]?.text!=="."&&e[s-1]?.text!=="."&&n.push(s);return n}function $r(e,t){let n=0;for(let s=t+2;s<e.length;s++){const i=e[s].text;if(i==="(")n++;else if(i===")")n--;else{if(n===0&&(i===";"||i==="}"||i==="="))return null;if(n===0&&i==="{"){const a=Yn(e,s,"{","}");return e[a].text==="}"?[e[t].start,e[a].end]:null}}}return null}const Ar=/^(\s*)(?:SeisViz\s*\.\s*(?:show|show_if|showIf|at|cell|node|range|watch|visit|emit|simulate)|SeisTime\s*\.\s*(?:tick|start)|SeisThreads\s*\.\s*mark)\s*\(/,zr=/^\s*@\s*SeisTime\s*(#.*)?$/,Rr=/^\s*@\s*(SeisTrace|seis_trace)\s*(#.*)?$/,In=e=>/^\s*/.exec(e)[0].length;function pa(e){let t=null;for(let n=0;n<e.length;n++){const s=e[n];if(t)s==="\\"?n++:s===t&&(t=null);else if(s==="'"||s==='"')t=s;else if(s==="#")return e.slice(0,n).trimEnd()}return e.trimEnd()}function Or(e,t,n){let s=0,i=null,a=!1;for(let o=t;o<e.length;o++){const l=e[o];for(let r=o===t?n:0;r<l.length;r++){const c=l[r];if(i){c==="\\"?r++:(a?l.startsWith(i.repeat(3),r):c===i)&&(a&&(r+=2),i=null);continue}if(c==="#")break;if(c==="'"||c==='"')a=l.startsWith(c.repeat(3),r),i=c,a&&(r+=2);else if(c==="("||c==="["||c==="{")s++;else if((c===")"||c==="]"||c==="}")&&(s--,s===0))return[o,r+1]}}return null}function Cr(e){const t=e.split(`
`),n=[],s=new Set;for(let a=0;a<t.length;a++){if(Rr.test(t[a]))continue;if(zr.test(t[a])){let r=a+1;for(;r<t.length&&/^\s*@/.test(t[r]);)r++;if(r<t.length&&/^\s*(async\s+)?def\b/.test(t[r])){const c=In(t[r]);let u=r;for(let h=r+1;h<t.length;h++)if(t[h].trim()){if(In(t[h])<=c)break;u=h}a=u;continue}continue}const o=Ar.exec(t[a]),l=o?Or(t,a,o[1].length):null;if(!o||!l||pa(t[l[0]].slice(l[1])).replace(/^\s*;?\s*$/,"")!==""){n.push(t[a]);continue}n.length&&s.add(n.length-1),a=l[0]}const i=[];return n.forEach((a,o)=>{if(i.push(a),!s.has(o)||!pa(a).endsWith(":"))return;const l=n.slice(o+1).find(r=>r.trim()!==""&&!r.trim().startsWith("#"));if(l===void 0||In(l)<=In(a)){const r=/^\s+/.exec(t.find(c=>/^\s+\S/.test(c))??"    ")?.[0]??"    ";i.push(`${" ".repeat(In(a))}${r.includes("	")?"	":" ".repeat(Math.min(r.length,8))}pass`)}}),i.join(`
`)}function Dr(e){const t=[];for(let n=0;n+3<e.length;n++){if(e[n].text!=="SeisViz"||e[n+1].text!=="::"||e[n+3]?.text!=="("||e[n-1]?.text==="::")continue;const s=e[n+2].text;if(!["show","at","cell","node","range","watch","visit","emit","showIf","simulate"].includes(s))continue;const i=Yn(e,n+3,"(",")");e[i]?.text===")"&&t.push({at:n,fn:s,open:n+3,close:i})}return t}function Pr(e){const t=$a(e),n=[],s=[];for(const o of Dr(t)){const l=t[o.at-1]?.text;t[o.close+1]?.text===";"&&(l===")"||l==="else"?s.push([t[o.at].start,t[o.close].end]):(o.at===0||l===";"||l==="{"||l==="}")&&n.push([t[o.at].start,t[o.close+1].end]))}for(let o=0;o+1<t.length;o++){if(t[o].text!=="SEIS_FIELDS"&&t[o].text!=="SEIS_TRACE"||t[o+1].text!=="(")continue;const l=Yn(t,o+1,"(",")");t[l]?.text===")"&&n.push([t[o].start,t[l+(t[l+1]?.text===";"?1:0)].end])}let i=e;for(const[o,l]of[...s].sort((r,c)=>c[0]-r[0]))i=i.slice(0,o)+i.slice(l);const a=o=>s.filter(([,l])=>l<=o).reduce((l,[r,c])=>l+(c-r),0);return Aa(i,n.map(([o,l])=>[o-a(o),l-a(l)]))}const Vn=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/\n/g,"&#10;"),za=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function zs(e){let t=za(e.text);return e.italic&&(t=`<i>${t}</i>`),e.underline&&(t=`<u>${t}</u>`),t}const jr="swimlane;fontStyle=1;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=0;marginBottom=0;whiteSpace=wrap;html=1;",Vr="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;whiteSpace=wrap;html=1;fontFamily=Courier New;",Hr="line;strokeWidth=1;fillColor=none;align=left;verticalAlign=middle;spacingTop=-1;spacingLeft=3;spacingRight=3;rotatable=0;labelPosition=right;points=[];portConstraint=eastwest;strokeColor=inherit;",Ur={extends:"endArrow=block;endSize=14;endFill=0;html=1;edgeStyle=orthogonalEdgeStyle;rounded=0;",implements:"endArrow=block;endSize=14;endFill=0;dashed=1;html=1;edgeStyle=orthogonalEdgeStyle;rounded=0;",assoc:"endArrow=open;endSize=12;html=1;rounded=0;"};function Fr(e,t){const n=['<mxCell id="0"/>','<mxCell id="1" parent="0"/>'],s=new Map;let i=2;for(const a of e.boxes){const o=`c${i++}`;s.set(a.cls.name,o);const l=a.parts[0],r=l.lines.map(h=>h.kind==="name"?zs(h):`<span style="font-weight:normal;font-size:10px">${zs(h)}</span>`).join("<br>"),c=a.cls.kind==="abstract"||a.cls.kind==="interface";n.push(`<mxCell id="${o}" value="${Vn(r)}" style="${jr}startSize=${Math.round(l.h)};${c?"fontStyle=3;":""}" vertex="1" parent="1"><mxGeometry x="${Math.round(a.x)}" y="${Math.round(a.y)}" width="${Math.round(a.w)}" height="${Math.round(a.h)}" as="geometry"/></mxCell>`);let u=l.h;for(const h of a.parts.slice(1)){n.push(`<mxCell id="c${i++}" value="" style="${Hr}" vertex="1" parent="${o}"><mxGeometry y="${Math.round(u)}" width="${Math.round(a.w)}" height="8" as="geometry"/></mxCell>`);const f=h.lines.map(zs).join("<br>");n.push(`<mxCell id="c${i++}" value="${Vn(f)}" style="${Vr}" vertex="1" parent="${o}"><mxGeometry y="${Math.round(u+2)}" width="${Math.round(a.w)}" height="${Math.max(8,Math.round(h.h-2))}" as="geometry"/></mxCell>`),u+=h.h}}for(const a of e.edges){const o=s.get(a.relation.from),l=s.get(a.relation.to);if(!o||!l)continue;const r=a.relation.kind==="assoc"?`${a.relation.label??""}  ${a.relation.many?"*":"0..1"}`:"",c=o===l?"edgeStyle=orthogonalEdgeStyle;exitX=1;exitY=0.25;entryX=1;entryY=0.5;":"";n.push(`<mxCell id="e${i++}" value="${Vn(za(r))}" style="${Ur[a.relation.kind]}${c}" edge="1" parent="1" source="${o}" target="${l}"><mxGeometry relative="1" as="geometry"/></mxCell>`)}return`<mxfile host="SeisHub" type="device"><diagram name="${Vn(t)}" id="seishub-classes"><mxGraphModel dx="${Math.round(e.w)}" dy="${Math.round(e.h)}" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="${Math.max(850,Math.round(e.w+40))}" pageHeight="${Math.max(1100,Math.round(e.h+40))}" math="0" shadow="0"><root>${n.join("")}</root></mxGraphModel></diagram></mxfile>
`}const ma=17,Br=10,Hn=6,Kr=56,ga=84,Gr=1150,Wr={interface:"«interface»",enum:"«enumeration»",record:"«record»",abstract:"«abstract»"},Zr=e=>`${e.vis} ${e.name}${e.type?`: ${e.type}`:""}`,Yr=e=>`${e.vis} ${e.name}(${e.params.map(([t,n])=>n?`${t}: ${n}`:t).join(", ")})${e.ctor||!e.ret?"":`: ${e.ret}`}`;function Xr(e,t,n){const s=[];let i=Hn;const a=[],o=(f,y)=>{f.push({...y,y:i+ma/2}),i+=ma},l=e.stereotype?`«${e.stereotype}»`:Wr[e.kind];l&&o(a,{text:l,kind:"stereo"}),o(a,{text:`${e.name}${e.generics??""}`,kind:"name",italic:e.kind==="abstract"||e.kind==="interface"}),e.external.length&&o(a,{text:`↑ ${e.external.join(", ")}`,kind:"external"}),i+=Hn,s.push({kind:"header",h:i,lines:a});const r=[],c=(f,y)=>{r.push(i);const x=i;i+=y.length?Hn/2:0;const S=[];for(const I of y)o(S,I);i+=y.length?Hn/2:8,s.push({kind:f,h:i-x,lines:S})};e.literals?.length&&c("literals",e.literals.map(f=>({text:f,kind:"literal"}))),n.fields&&c("fields",e.fields.map(f=>({text:Zr(f),kind:"field",underline:f.static}))),n.methods&&c("methods",e.methods.map(f=>({text:Yr(f),kind:"method",italic:f.abstract,underline:f.static})));const u=s.flatMap(f=>f.lines),h=Math.ceil(Math.max(90,...u.map(f=>t(f.text,f.kind==="name"?"label":f.kind==="stereo"||f.kind==="external"?"small":"mono"))))+Br*2;return{cls:e,x:0,y:0,w:h,h:i,lines:u,separators:r,parts:s}}function Un(e,t,n){const s=e.x+e.w/2,i=e.y+e.h/2,a=t-s,o=n-i;if(!a&&!o)return[s,i];const l=Math.min(a?e.w/2/Math.abs(a):1/0,o?e.h/2/Math.abs(o):1/0);return[s+a*l,i+o*l]}function xa(e,t,n){const s=e.classes.map(M=>Xr(M,t,n)),i=new Map(s.map(M=>[M.cls.name,M])),a=new Map(s.map(M=>[M,[]]));for(const M of e.relations){if(M.kind==="assoc")continue;const R=i.get(M.from),V=i.get(M.to);R&&V&&R!==V&&a.get(R).push(V)}const o=new Map,l=(M,R)=>{if(o.has(M))return o.get(M);if(R.has(M))return 0;R.add(M);const V=Math.max(-1,...a.get(M).map(X=>l(X,R)))+1;return o.set(M,V),V};for(const M of s)l(M,new Set);const r=[];for(const M of s)(r[o.get(M)]??=[]).push(M);const c=new Map(s.map(M=>[M,[]])),u=new Set;for(const M of e.relations){if(M.kind!=="assoc")continue;const R=i.get(M.from),V=i.get(M.to);!R||!V||(R===V?u.add(R):(c.get(R).push(V),c.get(V).push(R)))}const h=M=>Kr+(u.has(M)?70:0),f=M=>{const R=new Set(M),V=[];for(const X of M){if(!R.has(X))continue;const J=[X];for(R.delete(X);J.length;){const Ee=J.shift();V.push(Ee);for(const ke of c.get(Ee))R.has(ke)&&(R.delete(ke),J.push(ke))}}return V},y=[];for(const M of r.filter(Boolean)){const R=pe=>s.some(xe=>a.get(xe).includes(pe)),X=[...f(M).filter(pe=>!R(pe)),...f(M).filter(R)].map((pe,xe)=>{const Se=a.get(pe).filter(be=>y.some(Ne=>Ne.includes(be)));return{box:pe,i:xe,key:Se.length?Se.reduce((be,Ne)=>be+Ne.x+Ne.w/2,0)/Se.length:null}}).sort((pe,xe)=>pe.key!==null&&xe.key!==null?pe.key-xe.key:pe.i-xe.i).map(pe=>pe.box);let J=[],Ee=0;for(const pe of X)J.length&&Ee+h(J.at(-1))+pe.w>Gr&&(y.push(J),J=[],Ee=0),Ee+=(J.length?h(J.at(-1)):0)+pe.w,J.push(pe);J.length&&y.push(J);let ke=0;for(const pe of y.at(-1))pe.x=ke,ke+=pe.w+h(pe)}const x=y.map(M=>M.reduce((R,V,X)=>R+V.w+(X<M.length-1?h(V):0),0)),S=Math.max(0,...x);let I=20;y.forEach((M,R)=>{let V=20+(S-x[R])/2;for(const X of M)X.x=V,X.y=I,V+=X.w+h(X);I+=Math.max(...M.map(X=>X.h))+ga});const k=[],E=new Map;for(const M of e.relations){const R=i.get(M.from),V=i.get(M.to);if(!R||!V)continue;if(M.kind!=="assoc"){const xt=R.x+R.w/2,Be=V.x+V.w/2,Qe=V.y+V.h;if(R.y>V.y+V.h){const $e=R.y-ga/2;k.push({relation:M,d:`M${xt},${R.y} V${$e} H${Be} V${Qe}`,labels:[]})}else{const[$e,tn]=Un(R,Be,V.y+V.h/2),[Ct,Q]=Un(V,xt,R.y+R.h/2);k.push({relation:M,d:`M${$e},${tn} L${Ct},${Q}`,labels:[]})}continue}const X=M.many?"*":"0..1";if(R===V){const xt=E.get(R.cls.name)??0;E.set(R.cls.name,xt+1);const Be=R.x+R.w,Qe=R.y+14+xt*26,$e=Qe+18;k.push({relation:M,d:`M${Be},${Qe} C${Be+46},${Qe-6} ${Be+46},${$e+6} ${Be},${$e}`,labels:[{x:Be+40,y:(Qe+$e)/2,text:M.label??"",anchor:"start",kind:"role"},{x:Be+6,y:$e+9,text:X,anchor:"start",kind:"many"}]});continue}const J=[R.cls.name,V.cls.name].sort().join("\0"),Ee=E.get(J)??0;E.set(J,Ee+1);const ke=R.x+R.w/2,pe=R.y+R.h/2,xe=V.x+V.w/2,Se=V.y+V.h/2,be=Math.hypot(xe-ke,Se-pe)||1,Ne=(Ee%2?1:-1)*Math.ceil(Ee/2)*16,st=-(Se-pe)/be*Ne,gt=(xe-ke)/be*Ne,[_t,rt]=Un(R,xe+st,Se+gt),[Zt,Ot]=Un(V,ke+st,pe+gt),lt=_t+st,ct=rt+gt,it=Zt+st,Me=Ot+gt,ut=(it-lt)/(Math.hypot(it-lt,Me-ct)||1),Xe=(Me-ct)/(Math.hypot(it-lt,Me-ct)||1),kt=Math.abs(ut)>Math.abs(Xe),Oe=Me>V.y+1&&Me<V.y+V.h-1;k.push({relation:M,d:`M${lt},${ct} L${it},${Me}`,labels:[kt?{x:(lt+it)/2,y:(ct+Me)/2-9,text:M.label??"",anchor:"middle",kind:"role"}:{x:(lt+it)/2+7,y:(ct+Me)/2,text:M.label??"",anchor:"start",kind:"role"},Oe?{x:it-ut*14,y:Me+10,text:X,anchor:ut>0?"end":"start",kind:"many"}:{x:it+(ut>=0?5:-5),y:Me-Xe*12,text:X,anchor:ut>=0?"start":"end",kind:"many"}]})}const g=Math.max(0,...s.map(M=>M.x+M.w))+(e.relations.some(M=>M.kind==="assoc"&&M.from===M.to)?110:20),T=Math.max(0,...s.map(M=>M.y+M.h))+24;return{w:g,h:T,boxes:s,edges:k}}const Qr="http://www.w3.org/2000/svg";let qr=0;function Ye(e,t,n){const s=document.createElementNS(Qr,e);for(const[i,a]of Object.entries(t))s.setAttribute(i,String(a));return n!==void 0&&(s.textContent=n),s}function Jr(e,t){if(e.line)return e.line;const n=e.name.split(".").at(-1).replace(/[$]/g,"\\$"),s=new RegExp(`\\b(class|interface|enum|record)\\s+${n}\\b`).exec(t);return s?t.slice(0,s.index).split(`
`).length:-1}function el(e,t,n){const s=Ye("svg",{class:"uml-svg",viewBox:`0 0 ${Math.max(e.w,40)} ${Math.max(e.h,40)}`,role:"img","data-uml-svg":""}),i=Ye("defs",{}),a=Ye("marker",{id:`${t}-tri`,viewBox:"0 0 14 14",refX:13,refY:7,markerWidth:14,markerHeight:14,markerUnits:"userSpaceOnUse",orient:"auto"});a.append(Ye("path",{d:"M1,1 L13,7 L1,13 z",class:"uml-head-hollow"}));const o=Ye("marker",{id:`${t}-open`,viewBox:"0 0 12 12",refX:11,refY:6,markerWidth:12,markerHeight:12,markerUnits:"userSpaceOnUse",orient:"auto"});o.append(Ye("path",{d:"M1,1 L11,6 L1,11",class:"uml-head-open"})),i.append(a,o),s.append(i);for(const l of e.edges){const r=l.relation.kind;s.append(Ye("path",{d:l.d,class:`uml-edge uml-edge-${r}`,"marker-end":`url(#${t}-${r==="assoc"?"open":"tri"})`,"data-uml-edge":`${l.relation.from}>${l.relation.to}`}));for(const c of l.labels)c.text&&s.append(Ye("text",{x:c.x,y:c.y,"text-anchor":c.anchor,class:`uml-edge-label uml-edge-${c.kind}`},c.text))}for(const l of e.boxes){const r=Ye("g",{class:"uml-class",transform:`translate(${l.x},${l.y})`,"data-uml-class":l.cls.name,tabindex:0,role:"button"});r.append(Ye("title",{},b("UML_FIND_CLASS",{name:l.cls.name}))),r.append(Ye("rect",{width:l.w,height:l.h,rx:4,class:"uml-box"})),r.append(Ye("rect",{width:l.w,height:l.parts[0].h,rx:4,class:"uml-head"})),r.append(Ye("rect",{y:l.parts[0].h-4,width:l.w,height:4,class:"uml-head"}));for(const c of l.separators)r.append(Ye("line",{x1:0,x2:l.w,y1:c,y2:c,class:"uml-sep"}));for(const c of l.lines){const u=c.kind==="stereo"||c.kind==="name"||c.kind==="external",h=Ye("text",{x:u?l.w/2:10,y:c.y,"text-anchor":u?"middle":"start",class:`uml-${c.kind}${c.italic?" uml-italic":""}${c.underline?" uml-underline":""}`},c.text);r.append(h)}r.addEventListener("click",()=>n(l.cls)),r.addEventListener("keydown",c=>{c.key==="Enter"&&n(l.cls)}),s.append(r)}return s}function tl(e,t){const n=w("p",{class:"text-sm font-semibold text-foreground"},b("UML_TITLE"));if(!e.classes.length)return w("section",{class:`${Te.card} p-4 space-y-2`,"data-uml":"empty"},n,w("p",{class:"text-sm text-muted-foreground","data-uml-empty":""},b("UML_NONE")));const s=`uml-${++qr}`,i=Na(),a={fields:!0,methods:!0};let o=1,l=xa(e,i,a);const r=w("div",{class:"overflow-auto rounded-md border border-border bg-background p-3 max-h-[40rem]","data-uml-canvas":""}),c=w("span",{class:"text-xs text-muted-foreground tabular-nums w-10 text-center"}),u=g=>{const T=Jr(g,t.code);T>0&&t.showLine(T)},h=()=>{l=xa(e,i,a);const g=el(l,s,u);g.setAttribute("width",String(Math.round(l.w*o))),g.setAttribute("height",String(Math.round(l.h*o))),c.textContent=`${Math.round(o*100)}%`,r.replaceChildren(g),y.forEach(T=>{const M=a[T.dataset.umlToggle];T.setAttribute("aria-pressed",String(M)),T.classList.toggle("viz-toggle-on",M)})},f=(g,T)=>w("button",{type:"button",class:`${Te.small} viz-toggle`,"data-uml-toggle":g,onclick:()=>{a[g]=!a[g],h()}},T),y=[f("fields",b("UML_FIELDS")),f("methods",b("UML_METHODS"))],x=(g,T,M,R)=>w("button",{type:"button",class:Te.small,title:T,"aria-label":T,"data-action":M,onclick:R},g),S=g=>{o=Math.max(.25,Math.min(2.5,g)),h()},I=w("button",{type:"button",class:Te.button,"data-action":"uml-drawio",title:b("UML_DRAWIO_HINT"),onclick:()=>{const g=new Blob([Fr(l,t.fileName)],{type:"application/xml"}),T=URL.createObjectURL(g),M=w("a",{href:T,download:`${t.fileName}.drawio`});document.body.append(M),M.click(),M.remove(),setTimeout(()=>URL.revokeObjectURL(T),1e4)}},b("UML_DRAWIO")),k=e.classes.length,E=w("section",{class:`${Te.card} p-4 space-y-3`,"data-uml":String(k)},w("div",{class:"flex flex-wrap items-center justify-between gap-2"},n,I),w("div",{class:"flex flex-wrap items-center gap-2"},...y,w("span",{class:"mx-1 h-5 w-px bg-border"}),x("−",b("VIZ_ZOOM_OUT"),"uml-zoom-out",()=>S(o/1.25)),c,x("+",b("VIZ_ZOOM_IN"),"uml-zoom-in",()=>S(o*1.25)),x("⤢",b("VIZ_ZOOM_FIT"),"uml-zoom-fit",()=>S(Math.min(1,(r.clientWidth-24)/Math.max(l.w,1))))),r,w("p",{class:"text-xs text-muted-foreground"},b("UML_LEGEND")),w("p",{class:"text-xs text-muted-foreground"},b("UML_KEYS")));return h(),requestAnimationFrame(()=>{r.clientWidth>0&&l.w>r.clientWidth-24&&S(Math.max(.5,(r.clientWidth-24)/l.w))}),E}const rl=new Set(["java","python","cpp"]),ll=new Set(["java","python"]),nl=(e,t)=>e==="python"?Cr(t):e==="java"?Nr(t):e==="cpp"?Pr(t):t;function cl(e,t){if(!t.length||t.length===1&&!t[0].input.trim())return null;const n=t.map((i,a)=>w("button",{type:"button",class:`${Te.badge} border-border text-foreground hover:bg-muted cursor-pointer aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:border-primary`,"data-example-chip":String(a),title:b("CODE_USE_EXAMPLE_HINT"),onclick:()=>{e.value=i.input,e.dispatchEvent(new Event("input"))}},b("CODE_USE_EXAMPLE",{n:a+1}))),s=()=>n.forEach((i,a)=>i.setAttribute("aria-pressed",String(e.value===t[a].input)));return e.addEventListener("input",s),s(),w("div",{class:"flex flex-wrap gap-1.5","data-example-chips":""},n)}function ul(e){return t=>{const n=e.value.split(`
`);if(t<1||t>n.length)return;const s=n.slice(0,t-1).reduce((a,o)=>a+o.length+1,0);e.focus(),e.setSelectionRange(s,s+n[t-1].length);const i=parseFloat(getComputedStyle(e).lineHeight)||20;e.scrollTop=Math.max(0,(t-4)*i),e.scrollIntoView({behavior:"smooth",block:"nearest"})}}function hl(e,t=()=>"java"){return w("button",{type:"button",class:Te.button,"data-action":"copy-moodle",title:b("VIZ_COPY_HINT"),onclick:async()=>{try{await navigator.clipboard.writeText(nl(t(),e())),di(b("VIZ_COPIED"))}catch{di(b("CREATOR_ACTION_FAILED"),"error")}}},b("VIZ_COPY"))}async function dl(e,t){if(!t.code.trim())return zt(e,w("p",{class:"text-sm font-medium text-destructive"},b("CODE_EMPTY_CODE")));zt(e,w("p",{class:"text-sm text-muted-foreground","data-running":""},b("CODE_RUNNING")));try{const n=await ya(`/code/problems/${encodeURIComponent(t.problemKey)}/visualize`,{method:"POST",body:{language:t.language,code:t.code,input:t.input},timeoutMs:12e4});if(n.compileError!==null||!n.viz)return zt(e,Vs(n.notes),Zn("error",b("CODE_COMPILE_ERROR"),Gt(n.compileError??""),{"data-compile-error":""}));zt(e,Vs(n.notes),xr(n.viz,n.run,{showLine:t.showLine,code:t.code})),e.scrollIntoView({behavior:"smooth",block:"nearest"})}catch(n){zt(e,w("p",{class:"text-sm font-medium text-destructive","data-error":""},va(n)))}}async function fl(e,t){if(!t.code.trim())return zt(e,w("p",{class:"text-sm font-medium text-destructive"},b("CODE_EMPTY_CODE")));zt(e,w("p",{class:"text-sm text-muted-foreground","data-running":""},b("UML_READING")));try{const n=await ya(`/code/problems/${encodeURIComponent(t.problemKey)}/uml`,{method:"POST",body:{language:t.language,code:t.code},timeoutMs:6e4});if(n.compileError!==null||!n.uml)return zt(e,Vs(n.notes),Zn("error",b("CODE_COMPILE_ERROR"),Gt(n.compileError??""),{"data-compile-error":""}));zt(e,tl(n.uml,{code:t.code,fileName:`${t.problemKey}-classes`,showLine:t.showLine})),e.scrollIntoView({behavior:"smooth",block:"nearest"})}catch(n){zt(e,w("p",{class:"text-sm font-medium text-destructive","data-error":""},va(n)))}}export{ll as U,rl as V,xr as a,dl as b,hl as c,fl as d,cl as e,Vs as j,ul as l,tl as u,ol as v};
