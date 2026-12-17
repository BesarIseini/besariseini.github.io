import{c as G,b as k,t,s as fe,d as q,i as De,e as je,A as Ve}from"./accountUi-FHuVURHO.js";import{t as ze}from"./analytics-us5O3erL.js";import{c as J}from"./courseNameById-CCEj6wKx.js";import{h as e,c,s as he,m as l,t as be}from"./Courses-DlmiCwLS.js";import{s as Re}from"./htmlGuard-D4Jgit7v.js";import{C as ee,p as I,e as oe,b as xe,a as ve,s as Ue,t as se,c as Me,d as Be,R as pe,r as Se,f as Pe}from"./rView-CL_7dyqX.js";import{c as le,a as Ee,v as ye,f as ce,V as ie,U as we,j as y,b as Le,u as _e,l as Ne,e as $e}from"./vizTools-DFY-e2hK.js";import"./markdown-C_GIcaEB.js";const te=[{id:"bst-node",language:"java",input:"",code:`import java.util.*;

public class Main {
    static class BNode { int info; BNode left, right; BNode(int i) { info = i; } }

    static BNode insert(BNode root, int x) {
        if (root == null) return new BNode(x);
        BNode curr = root, parent = null;
        while (curr != null) {
            SeisViz.show("looking for " + x, root, SeisViz.node(curr, parent));
            parent = curr;
            curr = x < curr.info ? curr.left : curr.right;
        }
        if (x < parent.info) parent.left = new BNode(x); else parent.right = new BNode(x);
        return root;
    }

    public static void main(String[] args) {
        BNode root = null;
        for (int x : new int[]{8, 3, 10, 1, 6}) root = insert(root, x);
        Map<Integer, List<Integer>> adj = new TreeMap<>();
        adj.put(1, List.of(2, 3)); adj.put(2, List.of(3)); adj.put(3, List.of(1));
        SeisViz.show(adj, SeisViz.node(2));
        SeisViz.show(root, SeisViz.node(6, 99));
        BNode lonely = new BNode(42);
        SeisViz.show(root, SeisViz.node(lonely));
        System.out.println("done");
    }
}
`},{id:"insertion-sort",language:"java",input:"",code:`public class Main {
    public static void main(String[] args) {
        int[] a = {5, 2, 4, 6, 1, 3};
        for (int i = 1; i < a.length; i++) {
            int x = a[i], j = i - 1;
            while (j >= 0 && a[j] > x) {
                a[j + 1] = a[j];
                j--;
            }
            a[j + 1] = x;
            SeisViz.show("after pass " + i, a, SeisViz.at(i));
        }
    }
}
`},{id:"binary-search",language:"java",input:"",code:`public class Main {
    public static void main(String[] args) {
        int[] a = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
        int key = 23, lo = 0, hi = a.length - 1;
        while (lo <= hi) {
            int mid = (lo + hi) / 2;
            SeisViz.show("looking for " + key, a, SeisViz.range(lo, hi), SeisViz.at(mid), SeisViz.watch("a[mid]", a[mid]));
            if (a[mid] == key) break;
            if (a[mid] < key) lo = mid + 1; else hi = mid - 1;
        }
        // Only the passes that swapped something (showIf).
        int[] b = {4, 1, 3, 2};
        int last = b.length - 1;
        for (int i = 0; i < b.length; i++) {
            boolean swapped = false;
            for (int j = 0; j + 1 < b.length - i; j++)
                if (b[j] > b[j + 1]) { int t = b[j]; b[j] = b[j + 1]; b[j + 1] = t; swapped = true; }
            int done = last - i;
            SeisViz.showIf(swapped, "bubble pass " + (i + 1), b, SeisViz.range(done, last));
        }
    }
}
`},{id:"tree-bfs",language:"java",input:"",code:`import java.util.*;

public class Main {
    static class Node { int info; Node left, right; Node(int i) { info = i; } }
    static class LNode { int info; LNode next; LNode(int i, LNode n) { info = i; next = n; } }

    public static void main(String[] args) {
        Node root = new Node(8);
        root.left = new Node(3);
        root.right = new Node(10);
        root.left.left = new Node(1);
        root.left.right = new Node(6);
        // Level order: hover a queue cell to see its node in the tree; visited nodes turn green, the output grows.
        Queue<Node> queue = new LinkedList<>();
        queue.add(root);
        while (!queue.isEmpty()) {
            Node n = queue.poll();
            SeisViz.visit(n);
            SeisViz.emit(n.info);
            if (n.left != null) queue.add(n.left);
            if (n.right != null) queue.add(n.right);
            SeisViz.show("took " + n.info, root, queue);
        }
        // Removing the middle node of a list: the old link stays dashed for one snapshot.
        LNode head = new LNode(1, new LNode(2, new LNode(3, null)));
        SeisViz.show("before", head);
        head.next = head.next.next;
        SeisViz.show("after head.next = head.next.next", head);
    }
}
`},{id:"simulate",language:"java",input:"",code:`import java.util.*;

public class Main {
    static class SLLNode<E> { E element; SLLNode<E> succ; SLLNode(E e, SLLNode<E> s) { element = e; succ = s; } }
    static class SLL<E> { SLLNode<E> first; }

    public static void main(String[] args) {
        Integer[] a = {38, 27, 43, 3, 9, 82, 10};
        // The course's algorithms, step by step on a copy (a stays as it is). Pick a call in the chips.
        SeisViz.simulate(a, "merge-sort");
        SeisViz.simulate(a, "quick-sort");
        SeisViz.simulate(a, "heap-sort");
        Arrays.sort(a);
        SeisViz.simulate(a, "binary-search", 43);

        SLL<Integer> list = new SLL<>();
        list.first = new SLLNode<>(1, new SLLNode<>(2, new SLLNode<>(3, new SLLNode<>(4, null))));
        SeisViz.simulate(list, "insert-after", 9, 2);
        SeisViz.simulate(list, "delete", 3);
        SeisViz.simulate(list, "mirror");
    }
}
`},{id:"simulate-ds",language:"java",input:"",code:`import java.util.*;

public class Main {
    static class SLLNode<E> { E element; SLLNode<E> succ; SLLNode(E e, SLLNode<E> s) { element = e; succ = s; } }
    static class LinkedStack<E> { SLLNode<E> top; int size; }
    static class ArrayQueue<E> { Object[] elems; int length, front, rear;
        ArrayQueue(int n) { elems = new Object[n]; } }
    static class Heap<E extends Comparable<E>> { Comparable[] elements; int size;
        Heap(int n) { elements = new Comparable[n]; } }
    static class MapEntry<K, E> { K key; E value; MapEntry(K k, E v) { key = k; value = v; }
        public String toString() { return "<" + key + "," + value + ">"; } }
    static class CBHT<K, E> {
        SLLNode<MapEntry<K, E>>[] buckets;
        @SuppressWarnings("unchecked") CBHT(int m) { buckets = (SLLNode<MapEntry<K, E>>[]) new SLLNode[m]; }
        private int hash(K key) { return Math.abs(key.hashCode()) % buckets.length; }
        void insert(K key, E val) { int b = hash(key); buckets[b] = new SLLNode<>(new MapEntry<>(key, val), buckets[b]); }
    }

    public static void main(String[] args) {
        // The course's stacks, queues, heaps and hash tables, step by step on copies. Pick a call in the chips.
        SeisViz.simulate(new LinkedStack<Double>(), "evaluate-postfix", "5 9 + 2 * 6 5 * +");
        SeisViz.simulate(new LinkedStack<Character>(), "infix-to-postfix", "(a+b)*c-d/e");

        ArrayQueue<Integer> q = new ArrayQueue<>(4);
        q.elems[2] = 7; q.elems[3] = 8; q.front = 2; q.rear = 0; q.length = 2;
        SeisViz.simulate(q, "enqueue", 9);

        Heap<Integer> heap = new Heap<>(8);
        for (int x : new int[]{9, 7, 8, 3, 5}) heap.elements[heap.size++] = x;
        SeisViz.simulate(heap, "insert", 10);
        SeisViz.simulate(heap, "remove-max");

        CBHT<String, Integer> table = new CBHT<>(5);
        for (String name : new String[]{"ana", "bob", "cat", "dan"}) table.insert(name, name.length());
        SeisViz.simulate(table, "insert", "eve", 3);
        SeisViz.simulate(table, "delete", "cat");
    }
}
`},{id:"simulate-trees",language:"java",input:"",code:`import java.util.*;

public class Main {
    static class BNode<E> { E info; BNode<E> left, right; BNode(E i) { info = i; } }
    static class BinarySearchTree<E extends Comparable<E>> {
        BNode<E> root;
        void insert(E x) { root = insert(x, root); }
        BNode<E> insert(E x, BNode<E> t) {
            if (t == null) return new BNode<>(x);
            if (x.compareTo(t.info) < 0) t.left = insert(x, t.left);
            else if (x.compareTo(t.info) > 0) t.right = insert(x, t.right);
            return t;
        }
    }
    static class AVLNode<E> { E info; AVLNode<E> left, right; int height; AVLNode(E i) { info = i; } }
    static class AVLTree<E> { AVLNode<E> root; }
    static class AdjacencyListGraph<T> {
        Map<T, Map<T, Integer>> adjacencyList = new HashMap<>();
        void addEdge(T a, T b, int w) {
            adjacencyList.computeIfAbsent(a, k -> new HashMap<>()).put(b, w);
            adjacencyList.computeIfAbsent(b, k -> new HashMap<>()).put(a, w);
        }
    }

    public static void main(String[] args) {
        // The course's trees and graphs, step by step on copies. Pick a call in the chips.
        BinarySearchTree<Integer> bst = new BinarySearchTree<>();
        for (int x : new int[]{8, 3, 10, 1, 6, 14, 4, 7}) bst.insert(x);
        SeisViz.simulate(bst, "insert", 5);
        SeisViz.simulate(bst, "remove", 3);
        SeisViz.simulate(bst, "inorder");
        SeisViz.simulate(bst, "level-order");

        // 1 → 2 leaning right: inserting 3 makes 1 unbalanced (a rotation).
        AVLTree<Integer> avl = new AVLTree<>();
        avl.root = new AVLNode<>(1);
        avl.root.height = 1;
        avl.root.right = new AVLNode<>(2);
        SeisViz.simulate(avl, "insert", 3);

        AdjacencyListGraph<String> g = new AdjacencyListGraph<>();
        g.addEdge("A", "B", 4); g.addEdge("A", "C", 1); g.addEdge("C", "B", 2);
        g.addEdge("B", "D", 5); g.addEdge("C", "D", 8);
        SeisViz.simulate(g, "bfs", "A");
        SeisViz.simulate(g, "dfs", "A");
        SeisViz.simulate(g, "dijkstra", "A");
    }
}
`},{id:"fib-trace",language:"java",input:"",code:`public class Main {
    @SeisTrace
    static int fib(int n) {
        if (n < 2) return n;
        return fib(n - 1) + fib(n - 2);
    }

    public static void main(String[] args) {
        System.out.println(fib(5));
    }
}
`},{id:"too-slow",language:"java",input:`4 5
1 4 2 3
`,code:`import java.util.*;

public class Main {
    static long pairsSlow(int[] a, int k) {
        long count = 0;
        for (int i = 0; i < a.length; i++)
            for (int j = i + 1; j < a.length; j++) {
                SeisTime.tick();
                if (a[i] + a[j] == k) count++;
            }
        return count;
    }

    static long pairsFast(int[] a, int k) {
        Map<Integer, Integer> seen = new HashMap<>();
        long count = 0;
        for (int x : a) {
            SeisTime.tick();
            count += seen.getOrDefault(k - x, 0);
            seen.merge(x, 1, Integer::sum);
        }
        return count;
    }

    @SeisTime
    static void slow(int n) {
        int[] a = SeisTime.randomArray(n);
        SeisTime.start();
        pairsSlow(a, n);
    }

    @SeisTime
    static void fast(int n) {
        int[] a = SeisTime.randomArray(n);
        SeisTime.start();
        pairsFast(a, n);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(pairsFast(a, k));
    }
}
`},{id:"semaphore",language:"java",input:"",code:`import java.util.concurrent.Semaphore;

public class Main {
    static Semaphore mutex = new Semaphore(1);
    static int counter = 0;

    public static void main(String[] args) throws InterruptedException {
        Runnable work = () -> {
            for (int i = 0; i < 3; i++) {
                try {
                    mutex.acquire();
                    counter++;
                    SeisThreads.mark("counter = " + counter);
                    mutex.release();
                } catch (InterruptedException e) {
                    return;
                }
            }
        };
        Thread a = new Thread(work), b = new Thread(work);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(counter);
    }
}
`},{id:"deadlock",language:"java",input:"",code:`import java.util.concurrent.Semaphore;

public class Main {
    static final int N = 3;
    static Semaphore[] forks = new Semaphore[N];

    public static void main(String[] args) {
        for (int i = 0; i < N; i++) forks[i] = new Semaphore(1);
        for (int i = 0; i < N; i++) {
            final int id = i;
            new Thread(() -> {
                try {
                    int left = id, right = (id + 1) % N;
                    forks[left].acquire();
                    Thread.sleep(50);
                    forks[right].acquire();
                    SeisThreads.mark("eating");
                    forks[right].release();
                    forks[left].release();
                } catch (InterruptedException e) { }
            }, "philosopher " + i).start();
        }
    }
}
`},{id:"streams",language:"java",input:"",code:`import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<String> words = List.of("stream", "map", "filter", "java", "lambda");
        List<String> result = words.stream()
                .filter(w -> w.length() > 4)
                .map(String::toUpperCase)
                .sorted()
                .collect(Collectors.toList());
        System.out.println(result);
    }
}
`},{id:"shapes",language:"java",input:"",code:`import java.util.*;

interface Shape { double area(); }

abstract class Figure implements Shape {
    protected String name;
    Figure(String name) { this.name = name; }
    public abstract double area();
    public String toString() { return name + " " + area(); }
}

class Circle extends Figure {
    private double r;
    Circle(double r) { super("circle"); this.r = r; }
    public double area() { return Math.PI * r * r; }
}

class Rectangle extends Figure {
    private double a, b;
    Rectangle(double a, double b) { super("rectangle"); this.a = a; this.b = b; }
    public double area() { return a * b; }
}

class Drawing {
    private List<Figure> figures = new ArrayList<>();
    private Figure largest;
    void add(Figure f) { figures.add(f); if (largest == null || f.area() > largest.area()) largest = f; }
    static Drawing empty() { return new Drawing(); }
}

public class Main {
    public static void main(String[] args) {
        Drawing d = Drawing.empty();
        d.add(new Circle(1));
        d.add(new Rectangle(2, 3));
    }
}
`},{id:"gcd-steps",language:"python",input:"",code:`def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

print(gcd(48, 18))
`},{id:"list-reverse",language:"python",input:"",code:`class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt

# Build 1 -> 2 -> 3 -> 4, then reverse it, with prev, curr and nxt pointed at on every step.
head = None
for v in [4, 3, 2, 1]:
    head = Node(v, head)

prev, curr = None, head
while curr:
    nxt = curr.next
    SeisViz.show("before relinking", head, SeisViz.node(prev, curr, nxt))
    curr.next = prev
    prev, curr = curr, nxt
SeisViz.show("reversed", prev)
`},{id:"memo",language:"python",input:"",code:`@SeisTrace
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

memo = {}

@SeisTrace
def fib_memo(n):
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib_memo(n - 1) + fib_memo(n - 2)
    return memo[n]

print(fib(6), fib_memo(6))
`},{id:"bfs-graph",language:"python",input:"",code:`from collections import deque

graph = {1: [2, 3], 2: [4], 3: [4, 5], 4: [6], 5: [6], 6: []}

visited = {1}
queue = deque([1])
order = []
while queue:
    u = queue.popleft()
    order.append(u)
    SeisViz.show(f"visiting {u}", graph, queue, order, SeisViz.node(u))
    for v in graph[u]:
        if v not in visited:
            visited.add(v)
            queue.append(v)
print(order)
`},{id:"sort-time",language:"python",input:"",code:`def bubble_sort(a):
    for i in range(len(a)):
        for j in range(len(a) - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]

@SeisTime
def sorting(n):
    a = SeisTime.random_list(n)   # the input (not timed)
    SeisTime.start()              # timing starts here
    bubble_sort(a)                # the work being timed
`},{id:"cpp-tree",language:"cpp",input:"",code:`#include <iostream>
#include <string>
using namespace std;

struct Node {
    int val;
    Node* left;
    Node* right;
    SEIS_FIELDS(val, left, right);
};

Node* insert(Node* root, int x) {
    if (!root) return new Node{x, nullptr, nullptr};
    Node* curr = root;
    while (true) {
        SeisViz::show("inserting", root, x, SeisViz::node(curr));
        Node*& next = x < curr->val ? curr->left : curr->right;
        if (!next) {
            next = new Node{x, nullptr, nullptr};
            return root;
        }
        curr = next;
    }
}

int main() {
    Node* root = nullptr;
    for (int x : {50, 30, 70, 20, 40, 60}) root = insert(root, x);
    SeisViz::show(root);
    cout << "done" << endl;
}
`},{id:"c-sum",language:"c",input:`5
1 2 3 4 5
`,code:`#include <stdio.h>

int main() {
    int n;
    long long sum = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        sum += x;
    }
    printf("%lld\\n", sum);
    return 0;
}
`}],He=s=>`PLAY_EX_${s.toUpperCase().replace(/-/g,"_")}`,re=["java","python","cpp","c"],ne="seishub-play-language",Z=s=>`seishub-play:${s}`,H="seishub-play-input",Ye=2e3,me={java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] a = {5, 2, 4, 1, 3};
        Arrays.sort(a);
        SeisViz.show("sorted", a);
        System.out.println(Arrays.toString(a));
    }
}
`,python:`a = [5, 2, 4, 1, 3]
a.sort()
SeisViz.show("sorted", a)
print(a)
`,cpp:`#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> a = {5, 2, 4, 1, 3};
    sort(a.begin(), a.end());
    SeisViz::show("sorted", a);
    for (int x : a) cout << x << ' ';
    cout << endl;
}
`,c:`#include <stdio.h>

int main() {
    printf("Hello, FINKI!\\n");
    return 0;
}
`};function E(s,a){try{if(a===void 0)return localStorage.getItem(s);localStorage.setItem(s,a)}catch{}return null}const Te=s=>re.includes(s),ge=s=>btoa(String.fromCharCode(...s)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Ge=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),a=>a.charCodeAt(0));async function Oe(s,a){return new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(a)).arrayBuffer())}async function qe(s){const a=new TextEncoder().encode(JSON.stringify({l:s.language,c:s.code,i:s.input||void 0}));return typeof CompressionStream=="function"?`z${ge(await Oe(a,new CompressionStream("deflate-raw")))}`:`j${ge(a)}`}async function Ke(s){try{const a=Ge(s.slice(1)),f=s[0]==="z"?await Oe(a,new DecompressionStream("deflate-raw")):s[0]==="j"?a:null;if(!f)return null;const u=JSON.parse(new TextDecoder().decode(f));return!Te(u.l)||typeof u.c!="string"?null:{language:u.l,code:u.c,input:typeof u.i=="string"?u.i:""}}catch{return null}}async function Fe(s,a){const f=G(),u=await(async()=>{const n=new URLSearchParams(a).get("s");return n?Ke(n):null})();new URLSearchParams(a).get("s")&&!u&&k(t("PLAY_SHARE_BROKEN"),"error");let m=u?.language??(Te(E(ne))?E(ne):"java"),S=!1,r=null;const d=n=>E(Z(n))??me[n];u&&(r={language:m,code:d(u.language),input:E(H)??""},r.language=u.language);const p=le(u?.code??d(m),n=>{E(Z(m),n),C.style.display="none",r=null},"min-h-[26rem]"),w=e("textarea",{class:`${c.textarea} ${c.mono}`,rows:3,spellcheck:"false","data-custom-input":"","aria-label":t("CODE_CUSTOM_INPUT"),value:u?.input??E(H)??""});w.addEventListener("input",()=>E(H,w.value)),u&&E(Z(u.language),u.code);const L=e("div",{class:"space-y-2","data-run-result":"","aria-live":"polite"}),h=e("div",{class:"space-y-3","data-viz-result":"","aria-live":"polite"}),N=[],j=(n,o,b,Q)=>{const P=e("button",{type:"button",class:b?c.primary:c.button,"data-action":n,onclick:Q},o);return N.push(P),P},T=async(n,o)=>{if(S)return null;if(!p.value.trim())return k(t("CODE_EMPTY_CODE"),"error"),null;S=!0,N.forEach(b=>b.disabled=!0),l(o,e("p",{class:"text-sm text-muted-foreground","data-running":""},t("CODE_RUNNING")));try{return await q(`/code/play/${n}`,{method:"POST",body:{language:m,code:p.value,input:w.value},timeoutMs:12e4})}catch(b){return l(o,e("p",{class:"text-sm font-medium text-destructive","data-error":""},oe(b))),null}finally{S=!1,N.forEach(b=>b.disabled=!1)}},x=n=>xe("error",t("CODE_COMPILE_ERROR"),I(n),{"data-compile-error":""}),V=Ne(p),z=async()=>{l(h);const n=await T("run",L);if(!n)return;if(n.compileError!==null)return l(L,y(n.notes),x(n.compileError));const o=n.run,b=o.status==="ok"?"none":"error";l(L,y(n.notes),e("p",{class:`text-sm font-semibold cr-text-${b}`,"data-run-status":o.status},`${t(`CODE_STATUS_${o.status==="ok"?"FINISHED":o.status.toUpperCase()}`)} · ${o.timeMs} ms`),e("div",null,e("p",{class:c.hint},t("CODE_OUTPUT")),I(o.stdout,"data-run-output")),o.stderr?e("div",null,e("p",{class:c.hint},t("CODE_STDERR")),I(o.stderr)):null)},K=async()=>{l(L);const n=p.value,o=await T("visualize",h);if(o){if(o.compileError!==null||!o.viz)return l(h,y(o.notes),x(o.compileError??""));l(h,y(o.notes),Le(o.viz,o.run,{showLine:V,code:n})),h.scrollIntoView({behavior:"smooth",block:"nearest"})}},F=async()=>{l(L);const n=await T("uml",h);if(n){if(n.compileError!==null||!n.uml)return l(h,y(n.notes),x(n.compileError??""));l(h,_e(n.uml,{code:p.value,fileName:"playground-classes",showLine:V})),h.scrollIntoView({behavior:"smooth",block:"nearest"})}},A=async()=>{const n=`${location.origin}${location.pathname}#/play?s=${await qe({language:m,code:p.value,input:w.value})}`;try{await navigator.clipboard.writeText(n),k(n.length>Ye?t("PLAY_SHARE_LONG",{n:n.length}):t("PLAY_SHARE_DONE"))}catch{window.prompt(t("PLAY_SHARE"),n)}},R=j("run",t("CODE_RUN"),!0,()=>{z()}),v=j("visualize",t("VIZ_BUTTON"),!1,()=>{K()}),U=j("uml",t("UML_BUTTON"),!1,()=>{F()}),X=e("span",{class:"text-xs text-muted-foreground","data-language-note":""}),W=()=>{v.style.display=ie.has(m)?"":"none",U.style.display=we.has(m)?"":"none",X.textContent=t(`CODE_NOTE_${m.toUpperCase()}`)},M=he(re.map(n=>({value:n,label:ee[n]})),m,n=>B(n)),B=(n,o)=>{m=n,E(ne,n),M.value=n,p.value=o??d(n),o!==void 0&&E(Z(n),o),W(),l(L),l(h)};W();const _=e("select",{class:`${c.input} w-auto`,"data-play-examples":"","aria-label":t("PLAY_EXAMPLES")},e("option",{value:""},t("PLAY_EXAMPLES")),re.map(n=>e("optgroup",{label:ee[n]},te.filter(o=>o.language===n).map(o=>e("option",{value:o.id},t(He(o.id)))))));_.addEventListener("change",()=>{const n=te.find(b=>b.id===_.value);if(_.value="",!n)return;const o=d(n.language);o.trim()&&o!==me[n.language]&&!te.some(b=>b.code===o)&&!window.confirm(t("PLAY_EXAMPLE_REPLACE"))||(B(n.language,n.code),w.value=n.input,E(H,n.input))});const C=e("div",{class:"rounded-xl border border-border bg-muted/40 p-3 flex flex-wrap items-center justify-between gap-3","data-play-shared":""},e("p",{class:"text-sm text-foreground"},t("PLAY_SHARED_OPENED")),e("button",{type:"button",class:c.small,"data-action":"play-restore",onclick:()=>{r&&(B(r.language,r.code),w.value=r.input,E(H,r.input),r=null,C.style.display="none")}},t("PLAY_SHARED_RESTORE")));C.style.display=u?"":"none",u&&history.replaceState(null,"","#/play"),p.addEventListener("keydown",n=>{n.key==="Enter"&&(n.ctrlKey||n.metaKey)&&(n.preventDefault(),z())}),l(s,e("div",{class:"max-w-5xl mx-auto space-y-5","data-page":"playground"},e("a",{class:c.link,href:"#/"},`← ${t("CODE_ALL_PROBLEMS")}`),e("div",{class:"space-y-1"},e("h1",{class:"text-2xl font-bold text-foreground"},t("PLAY_TITLE")),e("p",{class:"text-sm text-muted-foreground"},t("PLAY_TEXT"))),C,e("div",{class:`${c.card} overflow-hidden`},e("div",{class:"flex flex-wrap items-center gap-3 border-b border-border bg-muted px-3 py-2"},e("div",{class:"w-36"},M),_,X,e("span",{class:"flex-1"}),e("button",{type:"button",class:c.small,"data-action":"play-share",title:t("PLAY_SHARE_HINT"),onclick:()=>{A()}},t("PLAY_SHARE"))),ce(p)),e("div",null,e("p",{class:c.hint},t("CODE_CUSTOM_INPUT")),w),f?e("div",{class:"space-y-2"},e("div",{class:"flex flex-wrap items-center gap-3"},R,v,U,Ee(()=>p.value,()=>m),e("span",{class:"text-xs text-muted-foreground"},t("PLAY_LIMITS"))),ye()):e("div",{class:"rounded-xl border border-border bg-muted p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("PLAY_LOGIN_HINT")),e("button",{type:"button",class:c.primary,"data-action":"login",onclick:async()=>{await fe()||k(t("ACCOUNT_UNAVAILABLE"),"error")}},t("ACCOUNT_LOGIN_DISCORD"))),L,h))}Re(!0);const D=document.getElementById("code-root"),Xe={easy:"border-success/40 text-success",medium:"border-warning/40 text-foreground",hard:"border-destructive/40 text-destructive"},Ce=s=>e("span",{class:`${c.badge} ${Xe[s]??""}`},t(`CODE_DIFFICULTY_${s.toUpperCase()}`));function ke(s,a,...f){return e("div",{class:`${c.card} p-8 text-center space-y-3 max-w-xl mx-auto`},e("h2",{class:"text-xl font-semibold text-foreground"},s),e("p",{class:"text-sm text-muted-foreground"},a),f.length?e("div",{class:"flex justify-center gap-2 pt-2"},f):null)}const ue=()=>e("button",{type:"button",class:c.primary,"data-action":"login",onclick:async()=>{await fe()||k(t("ACCOUNT_UNAVAILABLE"),"error")}},t("ACCOUNT_LOGIN_DISCORD"));async function We(){const[{problems:s},a]=await Promise.all([ve("/code/problems"),G()?q("/code/me").catch(()=>null):Promise.resolve(null)]),f=new Set(a?.solved??[]),u=new Set(a?.tried??[]),m=[...new Set(s.map(r=>r.courseId))].sort((r,d)=>J(r).localeCompare(J(d))),S=r=>e("li",null,e("a",{href:`#/p/${r.key}`,class:`${c.card} p-4 flex flex-wrap items-center gap-3 hover:bg-muted/40 transition-colors`,"data-problem":r.key,"data-solved":String(f.has(r.key))},e("span",{class:`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${f.has(r.key)?"bg-success text-success-foreground":u.has(r.key)?"border-2 border-warning text-foreground":"border border-border text-muted-foreground"}`,title:f.has(r.key)?t("CODE_SOLVED"):u.has(r.key)?t("CODE_TRIED"):""},f.has(r.key)?"✓":u.has(r.key)?"…":""),e("span",{class:"flex-1 min-w-[10rem]"},e("span",{class:"block font-semibold text-foreground"},se(r.title,r.defaultLanguage)),e("span",{class:"block text-sm text-muted-foreground"},[be(r.courseId,r.topicId)??r.topic,r.allowed.map(d=>ee[d]).join(", "),r.author?t("SELECTION_BY_AUTHOR",{name:r.author}):null].filter(Boolean).join(" · "))),Ce(r.difficulty)));l(D,e("div",{class:"flex flex-wrap items-end justify-between gap-3"},e("div",null,e("h1",{class:"text-2xl font-bold text-foreground"},t("CODE_TITLE")),e("p",{class:"text-sm text-muted-foreground mt-1"},t("CODE_SUBTITLE"))),e("div",{class:"flex flex-wrap gap-2"},e("a",{class:c.button,href:"#/play","data-action":"playground"},t("PLAY_TITLE")),e("a",{class:c.button,href:"#/r","data-action":"r-console"},t("R_CONSOLE")),e("a",{class:c.button,href:"./creator.html","data-action":"write"},t("CODE_WRITE_PROBLEM")))),G()?null:e("div",{class:"rounded-xl border border-border bg-muted/40 p-4 mt-6 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("CODE_LOGIN_HINT")),ue()),s.length===0?e("div",{class:"pt-8"},ke(t("CODE_EMPTY_TITLE"),t("CODE_EMPTY_TEXT"))):m.map(r=>{const d=s.filter(p=>p.courseId===r);return e("section",{class:"pt-8","data-course":r},e("h2",{class:c.heading},`${J(r)} `,e("span",{class:"text-sm font-normal text-muted-foreground"},t("CODE_SOLVED_OF",{solved:d.filter(p=>f.has(p.key)).length,total:d.length}))),e("ul",{class:"space-y-2 pt-3"},d.map(S)))}))}async function Qe(s){const a=await ve(`/code/problems/${encodeURIComponent(s)}`),f=G(),u=f?(await q(`/code/problems/${s}/solution`).catch(()=>({solution:null}))).solution:null,m=a.defaultLanguage??"en",S=i=>`seishub-code:${s}:${i}`,r=i=>{try{return localStorage.getItem(S(i))}catch{return null}};let d=u&&a.allowed.includes(u.language)?u.language:a.allowed[0],p=u?.solved??!1,w=!1;const L=i=>r(i)??(u?.language===i?u.code:a.starter?.[i]??""),h=le(L(d),i=>{try{localStorage.setItem(S(d),i)}catch{}}),N=e("textarea",{class:`${c.textarea} ${c.mono}`,rows:3,spellcheck:"false","data-custom-input":"","aria-label":t("CODE_CUSTOM_INPUT"),value:a.examples[0]?.input??""}),j=$e(N,a.examples),T=e("div",{class:"space-y-3","data-results":"","aria-live":"polite"}),x=e("div",{class:"space-y-2","data-run-result":"","aria-live":"polite"}),V=e("span",{class:`${c.badge} cr-badge-pass`,"data-solved-badge":""},`✓ ${t("CODE_SOLVED")}`),z=()=>V.style.display=p?"":"none";z();const K=[],F=(i,g,O)=>{w=i,K.forEach($=>$.disabled=i),i&&l(g,e("p",{class:"text-sm text-muted-foreground","data-running":""},t("CODE_RUNNING")))},A=async(i,g,O)=>{if(w)return null;if(!h.value.trim())return k(t("CODE_EMPTY_CODE"),"error"),null;F(!0,O);try{return await q(`/code/problems/${s}/${i}`,{method:"POST",body:{language:d,code:h.value,...g},timeoutMs:12e4})}catch($){return l(O,e("p",{class:"text-sm font-medium text-destructive","data-error":""},oe($))),null}finally{F(!1,O)}},R=i=>xe("error",t("CODE_COMPILE_ERROR"),I(i),{"data-compile-error":""}),v=a.checks,U=async()=>{const i=await A("run",{input:v?"":N.value},x);if(!i)return;if(l(n),i.r)return l(x,Se(i.r));if(i.compileError!==null)return l(x,y(i.notes),R(i.compileError));const g=i.run,O=g.status==="ok"?"none":"error";l(x,y(i.notes),e("p",{class:`text-sm font-semibold cr-text-${O}`,"data-run-status":g.status},`${t(`CODE_STATUS_${g.status==="ok"?"FINISHED":g.status.toUpperCase()}`)} · ${g.timeMs} ms`),e("div",null,e("p",{class:c.hint},t("CODE_OUTPUT")),I(g.stdout,"data-run-output")),g.stderr?e("div",null,e("p",{class:c.hint},t("CODE_STDERR")),I(g.stderr)):null)},X=async()=>{v&&l(x);const i=await A("check",{},T);i&&(i.solved&&(p=!0,z()),l(T,y(i.notes),...Pe(i,v,m)),T.scrollIntoView({behavior:"smooth",block:"nearest"}))},W=async()=>{l(x);const i=h.value,g=await A("visualize",{input:N.value},n);if(g){if(g.compileError!==null||!g.viz)return l(n,y(g.notes),R(g.compileError??""));l(n,y(g.notes),Le(g.viz,g.run,{showLine:M,code:i})),n.scrollIntoView({behavior:"smooth",block:"nearest"})}},M=Ne(h),B=async()=>{l(x);const i=await A("uml",{},n);if(i){if(i.compileError!==null||!i.uml)return l(n,y(i.notes),R(i.compileError??""));l(n,_e(i.uml,{code:h.value,fileName:`${a.key}-classes`,showLine:M})),n.scrollIntoView({behavior:"smooth",block:"nearest"})}},_=(i,g,O,$)=>{const de=e("button",{type:"button",class:O?c.primary:c.button,"data-action":i,onclick:$},g);return K.push(de),de},C=e("span",{class:"text-xs text-muted-foreground","data-language-note":""},t(`CODE_NOTE_${d.toUpperCase()}`)),n=e("div",{class:"space-y-3","data-viz-result":"","aria-live":"polite"}),o=_("uml",t("UML_BUTTON"),!1,()=>{B()}),b=e("div",{class:"space-y-2","data-viz-tools":""},e("div",{class:"flex flex-wrap items-center gap-3"},_("visualize",t("VIZ_BUTTON"),!1,()=>{W()}),o,Ee(()=>h.value,()=>d),e("span",{class:"text-xs text-muted-foreground"},t("VIZ_HINT"))),ye()),Q=e("span",{class:"text-muted-foreground font-normal","data-viz-summary":""},` · ${t("VIZ_BUTTON")}`),P=()=>{b.style.display=ie.has(d)?"":"none",Q.style.display=ie.has(d)?"":"none",o.style.display=we.has(d)?"":"none"};P();const Ie=Ue(se(a.statement,m),a.statementFormat);l(D,e("div",{class:"max-w-5xl mx-auto space-y-5"},e("a",{class:c.link,href:"#/"},`← ${t("CODE_ALL_PROBLEMS")}`),e("div",{class:"space-y-1"},e("div",{class:"flex flex-wrap items-center gap-3"},e("h1",{class:"text-2xl font-bold text-foreground"},se(a.title,m)),Ce(a.difficulty),V),e("p",{class:"text-sm text-muted-foreground"},[J(a.courseId),be(a.courseId,a.topicId)??a.topic,a.author?t("SELECTION_BY_AUTHOR",{name:a.author}):null].filter(Boolean).join(" · "))),e("section",{class:`${c.card} p-5 space-y-4`,"data-section":"task"},Ie,v?e("div",{class:"space-y-2","data-section":"checks"},e("p",{class:"text-sm font-semibold text-foreground"},t("R_WHAT_IS_CHECKED")),Me(v,m)):Be(a.examples),e("p",{class:"text-xs text-muted-foreground"},v?t("R_LIMITS",{ms:a.timeLimitMs,mb:a.memoryLimitMb}):t("CODE_LIMITS",{ms:a.timeLimitMs,mb:a.memoryLimitMb,tests:a.testCount,hidden:a.testCount-a.examples.length}))),e("section",{class:"space-y-3","data-section":"answer"},e("div",{class:`${c.card} overflow-hidden`},e("div",{class:"flex flex-wrap items-center gap-3 border-b border-border bg-muted px-3 py-2"},e("span",{class:"text-sm font-semibold text-foreground"},t("CODE_ANSWER")),e("div",{class:"w-36"},he(a.allowed.map(i=>({value:i,label:ee[i]})),d,i=>{d=i,h.value=L(i),C.textContent=t(`CODE_NOTE_${i.toUpperCase()}`),P(),l(n)})),C),ce(h)),f?e("div",{class:"flex flex-wrap items-center gap-3"},_("check",t("CODE_CHECK"),!0,()=>{X()}),v?_("run",t("R_RUN"),!1,()=>{U()}):null,e("span",{class:"text-xs text-muted-foreground"},t(v?"R_SOLVE_RULE":"CODE_SOLVE_RULE"))):e("div",{class:"rounded-xl border border-border bg-muted p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("CODE_LOGIN_HINT")),ue()),T,v?x:null,f&&!v?e("details",{class:`${c.card} px-4 py-3`,"data-section":"try"},e("summary",{class:"cursor-pointer text-sm font-medium text-foreground select-none"},t("CODE_TRY_INPUT"),Q),e("div",{class:"space-y-3 pt-3"},e("div",null,e("div",{class:"flex flex-wrap items-center gap-2 mb-1"},e("p",{class:`${c.hint} mt-0`},t("CODE_CUSTOM_INPUT")),j),N),e("div",{class:"flex flex-wrap items-center gap-3"},_("run",t("CODE_RUN"),!1,()=>{U()}),e("span",{class:"text-xs text-muted-foreground"},t("CODE_RUN_HINT"))),x,b,n)):null)))}const ae="seishub-r-console",Ze=`# Write R code and press Run (or Ctrl+Enter).
# Plots appear below the output.
x <- c(2.6, 4, 5, 6.7, 3.34)
mean(x)
sd(x)
hist(rnorm(100))
`;function Y(s,a){try{if(a===void 0)return localStorage.getItem(s);a===null?localStorage.removeItem(s):localStorage.setItem(s,a)}catch{}return null}async function Je(){const s=G(),a=Y(pe);a!==null&&Y(pe,null);const f=a??Y(ae)??Ze;a!==null&&Y(ae,a);const u=le(f,p=>Y(ae,p),"min-h-[22rem]"),m=e("div",{class:"space-y-2","data-run-result":"","aria-live":"polite"});let S=!1;const r=e("button",{type:"button",class:c.primary,"data-action":"run"},t("R_RUN")),d=async()=>{if(!S){if(!u.value.trim())return void k(t("CODE_EMPTY_CODE"),"error");S=!0,r.disabled=!0,l(m,e("p",{class:"text-sm text-muted-foreground","data-running":""},t("CODE_RUNNING")));try{l(m,Se(await q("/code/r/run",{method:"POST",body:{code:u.value},timeoutMs:6e4})))}catch(p){l(m,e("p",{class:"text-sm font-medium text-destructive","data-error":""},oe(p)))}finally{S=!1,r.disabled=!1}}};r.onclick=()=>{d()},u.addEventListener("keydown",p=>{p.key==="Enter"&&(p.ctrlKey||p.metaKey)&&(p.preventDefault(),d())}),l(D,e("div",{class:"max-w-5xl mx-auto space-y-5","data-page":"r-console"},e("a",{class:c.link,href:"#/"},`← ${t("CODE_ALL_PROBLEMS")}`),e("div",{class:"space-y-1"},e("h1",{class:"text-2xl font-bold text-foreground"},t("R_CONSOLE")),e("p",{class:"text-sm text-muted-foreground"},t("R_CONSOLE_TEXT"))),e("div",{class:`${c.card} overflow-hidden`},e("div",{class:"flex flex-wrap items-center gap-3 border-b border-border bg-muted px-3 py-2"},e("span",{class:"text-sm font-semibold text-foreground"},"R"),e("span",{class:"text-xs text-muted-foreground"},t("CODE_NOTE_R"))),ce(u)),s?e("div",{class:"flex flex-wrap items-center gap-3"},r,e("span",{class:"text-xs text-muted-foreground"},t("R_CONSOLE_LIMITS"))):e("div",{class:"rounded-xl border border-border bg-muted p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("R_LOGIN_HINT")),ue()),m))}async function Ae(){const s=location.hash.replace(/^#\/?/,"");l(D,e("p",{class:"text-sm text-muted-foreground py-10 text-center"},t("CREATOR_LOADING")));try{const a=s.match(/^p\/([a-z0-9-]{1,80})$/);a?await Qe(a[1]):s==="r"?await Je():s==="play"||s.startsWith("play?")?await Fe(D,s.slice(5)):await We()}catch(a){const f=a instanceof Ve&&a.status===404;l(D,ke(f?t("CODE_NOT_FOUND"):t("CREATOR_LOAD_FAILED"),f?t("CODE_NOT_FOUND_TEXT"):t("ACCOUNT_UNAVAILABLE"),e("a",{class:c.button,href:"#/"},t("CODE_ALL_PROBLEMS"))))}window.scrollTo(0,0)}await De;await je();window.addEventListener("hashchange",()=>{Ae()});Ae();ze("view",{page:"code"});
