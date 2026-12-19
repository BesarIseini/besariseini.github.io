import{c as q,b as A,t,s as fe,d as K,i as je,e as Ve,A as ze}from"./accountUi-B2s3gEgy.js";import{t as Re}from"./analytics-ZFJGC9VB.js";import{c as J}from"./courseNameById-CxhZNN99.js";import{h as e,c as l,s as he,m as o,t as be}from"./Courses-N4zp_z-0.js";import{s as Ue}from"./htmlGuard-DgfjshGb.js";import{C as ee,p as j,e as oe,b as xe,a as ve,s as Me,t as se,c as Be,d as Pe,R as pe,r as Se,f as $e}from"./rView-CfrW48Xx.js";import{c as le,a as Ee,v as ye,f as ce,V as ie,U as we,j as L,i as Le,b as _e,u as Ne,l as Te,e as He}from"./vizTools-D5tK71xC.js";import"./markdown-C_GIcaEB.js";const te=[{id:"bst-node",language:"java",input:"",code:`import java.util.*;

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
`}],Ye=s=>`PLAY_EX_${s.toUpperCase().replace(/-/g,"_")}`,re=["java","python","cpp","c"],ne="seishub-play-language",Z=s=>`seishub-play:${s}`,Y="seishub-play-input",Ge=2e3,me={java:`import java.util.*;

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
`};function w(s,a){try{if(a===void 0)return localStorage.getItem(s);localStorage.setItem(s,a)}catch{}return null}const Oe=s=>re.includes(s),ge=s=>btoa(String.fromCharCode(...s)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),qe=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),a=>a.charCodeAt(0));async function Ce(s,a){return new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(a)).arrayBuffer())}async function Ke(s){const a=new TextEncoder().encode(JSON.stringify({l:s.language,c:s.code,i:s.input||void 0}));return typeof CompressionStream=="function"?`z${ge(await Ce(a,new CompressionStream("deflate-raw")))}`:`j${ge(a)}`}async function Fe(s){try{const a=qe(s.slice(1)),h=s[0]==="z"?await Ce(a,new DecompressionStream("deflate-raw")):s[0]==="j"?a:null;if(!h)return null;const c=JSON.parse(new TextDecoder().decode(h));return!Oe(c.l)||typeof c.c!="string"?null:{language:c.l,code:c.c,input:typeof c.i=="string"?c.i:""}}catch{return null}}async function Xe(s,a){const h=q(),c=await(async()=>{const n=new URLSearchParams(a).get("s");return n?Fe(n):null})();new URLSearchParams(a).get("s")&&!c&&A(t("PLAY_SHARE_BROKEN"),"error");let f=c?.language??(Oe(w(ne))?w(ne):"java"),E=!1,i=null;const m=n=>w(Z(n))??me[n];c&&(i={language:f,code:m(c.language),input:w(Y)??""},i.language=c.language);const g=le(c?.code??m(f),n=>{w(Z(f),n),C.style.display="none",i=null},"min-h-[26rem]"),y=e("textarea",{class:`${l.textarea} ${l.mono}`,rows:3,spellcheck:"false","data-custom-input":"","aria-label":t("CODE_CUSTOM_INPUT"),value:c?.input??w(Y)??""});y.addEventListener("input",()=>w(Y,y.value)),c&&w(Z(c.language),c.code);const _=e("div",{class:"space-y-2","data-run-result":"","aria-live":"polite"}),b=e("div",{class:"space-y-3","data-viz-result":"","aria-live":"polite"}),T=[],z=(n,d,u,D)=>{const H=e("button",{type:"button",class:u?l.primary:l.button,"data-action":n,onclick:D},d);return T.push(H),H},O=async(n,d)=>{if(E)return null;if(!g.value.trim())return A(t("CODE_EMPTY_CODE"),"error"),null;E=!0,T.forEach(u=>u.disabled=!0),o(d,e("p",{class:"text-sm text-muted-foreground","data-running":""},t("CODE_RUNNING")));try{return await K(`/code/play/${n}`,{method:"POST",body:{language:f,code:g.value,input:y.value},timeoutMs:12e4})}catch(u){return o(d,e("p",{class:"text-sm font-medium text-destructive","data-error":""},oe(u))),null}finally{E=!1,T.forEach(u=>u.disabled=!1)}},v=n=>xe("error",t("CODE_COMPILE_ERROR"),j(n),{"data-compile-error":""}),R=Te(g),U=async()=>{o(b);const n=y.value,d=await O("run",_);if(!d)return;if(d.compileError!==null)return o(_,L(d.notes),v(d.compileError));const u=d.run,D=u.status==="ok"?"none":"error";o(_,L(d.notes),e("p",{class:`text-sm font-semibold cr-text-${D}`,"data-run-status":u.status},`${t(`CODE_STATUS_${u.status==="ok"?"FINISHED":u.status.toUpperCase()}`)} · ${u.timeMs} ms`),e("div",null,e("p",{class:l.hint},t("CODE_OUTPUT")),j(u.stdout,"data-run-output")),Le(n,u.stdout,u.input,u.status),u.stderr?e("div",null,e("p",{class:l.hint},t("CODE_STDERR")),j(u.stderr)):null)},F=async()=>{o(_);const n=g.value,d=y.value,u=await O("visualize",b);if(u){if(u.compileError!==null||!u.viz)return o(b,L(u.notes),v(u.compileError??""));o(b,L(u.notes),_e(u.viz,u.run,{showLine:R,code:n,input:d})),b.scrollIntoView({behavior:"smooth",block:"nearest"})}},X=async()=>{o(_);const n=await O("uml",b);if(n){if(n.compileError!==null||!n.uml)return o(b,L(n.notes),v(n.compileError??""));o(b,Ne(n.uml,{code:g.value,fileName:"playground-classes",showLine:R})),b.scrollIntoView({behavior:"smooth",block:"nearest"})}},I=async()=>{const n=`${location.origin}${location.pathname}#/play?s=${await Ke({language:f,code:g.value,input:y.value})}`;try{await navigator.clipboard.writeText(n),A(n.length>Ge?t("PLAY_SHARE_LONG",{n:n.length}):t("PLAY_SHARE_DONE"))}catch{window.prompt(t("PLAY_SHARE"),n)}},M=z("run",t("CODE_RUN"),!0,()=>{U()}),S=z("visualize",t("VIZ_BUTTON"),!1,()=>{F()}),B=z("uml",t("UML_BUTTON"),!1,()=>{X()}),W=e("span",{class:"text-xs text-muted-foreground","data-language-note":""}),Q=()=>{S.style.display=ie.has(f)?"":"none",B.style.display=we.has(f)?"":"none",W.textContent=t(`CODE_NOTE_${f.toUpperCase()}`)},P=he(re.map(n=>({value:n,label:ee[n]})),f,n=>$(n)),$=(n,d)=>{f=n,w(ne,n),P.value=n,g.value=d??m(n),d!==void 0&&w(Z(n),d),Q(),o(_),o(b)};Q();const N=e("select",{class:`${l.input} w-auto`,"data-play-examples":"","aria-label":t("PLAY_EXAMPLES")},e("option",{value:""},t("PLAY_EXAMPLES")),re.map(n=>e("optgroup",{label:ee[n]},te.filter(d=>d.language===n).map(d=>e("option",{value:d.id},t(Ye(d.id)))))));N.addEventListener("change",()=>{const n=te.find(u=>u.id===N.value);if(N.value="",!n)return;const d=m(n.language);d.trim()&&d!==me[n.language]&&!te.some(u=>u.code===d)&&!window.confirm(t("PLAY_EXAMPLE_REPLACE"))||($(n.language,n.code),y.value=n.input,w(Y,n.input))});const C=e("div",{class:"rounded-xl border border-border bg-muted/40 p-3 flex flex-wrap items-center justify-between gap-3","data-play-shared":""},e("p",{class:"text-sm text-foreground"},t("PLAY_SHARED_OPENED")),e("button",{type:"button",class:l.small,"data-action":"play-restore",onclick:()=>{i&&($(i.language,i.code),y.value=i.input,w(Y,i.input),i=null,C.style.display="none")}},t("PLAY_SHARED_RESTORE")));C.style.display=c?"":"none",c&&history.replaceState(null,"","#/play"),g.addEventListener("keydown",n=>{n.key==="Enter"&&(n.ctrlKey||n.metaKey)&&(n.preventDefault(),U())}),o(s,e("div",{class:"max-w-5xl mx-auto space-y-5","data-page":"playground"},e("a",{class:l.link,href:"#/"},`← ${t("CODE_ALL_PROBLEMS")}`),e("div",{class:"space-y-1"},e("h1",{class:"text-2xl font-bold text-foreground"},t("PLAY_TITLE")),e("p",{class:"text-sm text-muted-foreground"},t("PLAY_TEXT"))),C,e("div",{class:`${l.card} overflow-hidden`},e("div",{class:"flex flex-wrap items-center gap-3 border-b border-border bg-muted px-3 py-2"},e("div",{class:"w-36"},P),N,W,e("span",{class:"flex-1"}),e("button",{type:"button",class:l.small,"data-action":"play-share",title:t("PLAY_SHARE_HINT"),onclick:()=>{I()}},t("PLAY_SHARE"))),ce(g)),e("div",null,e("p",{class:l.hint},t("CODE_CUSTOM_INPUT")),y),h?e("div",{class:"space-y-2"},e("div",{class:"flex flex-wrap items-center gap-3"},M,S,B,Ee(()=>g.value,()=>f),e("span",{class:"text-xs text-muted-foreground"},t("PLAY_LIMITS"))),ye()):e("div",{class:"rounded-xl border border-border bg-muted p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("PLAY_LOGIN_HINT")),e("button",{type:"button",class:l.primary,"data-action":"login",onclick:async()=>{await fe()||A(t("ACCOUNT_UNAVAILABLE"),"error")}},t("ACCOUNT_LOGIN_DISCORD"))),_,b))}Ue(!0);const V=document.getElementById("code-root"),We={easy:"border-success/40 text-success",medium:"border-warning/40 text-foreground",hard:"border-destructive/40 text-destructive"},ke=s=>e("span",{class:`${l.badge} ${We[s]??""}`},t(`CODE_DIFFICULTY_${s.toUpperCase()}`));function Ae(s,a,...h){return e("div",{class:`${l.card} p-8 text-center space-y-3 max-w-xl mx-auto`},e("h2",{class:"text-xl font-semibold text-foreground"},s),e("p",{class:"text-sm text-muted-foreground"},a),h.length?e("div",{class:"flex justify-center gap-2 pt-2"},h):null)}const ue=()=>e("button",{type:"button",class:l.primary,"data-action":"login",onclick:async()=>{await fe()||A(t("ACCOUNT_UNAVAILABLE"),"error")}},t("ACCOUNT_LOGIN_DISCORD"));async function Qe(){const[{problems:s},a]=await Promise.all([ve("/code/problems"),q()?K("/code/me").catch(()=>null):Promise.resolve(null)]),h=new Set(a?.solved??[]),c=new Set(a?.tried??[]),f=[...new Set(s.map(i=>i.courseId))].sort((i,m)=>J(i).localeCompare(J(m))),E=i=>e("li",null,e("a",{href:`#/p/${i.key}`,class:`${l.card} p-4 flex flex-wrap items-center gap-3 hover:bg-muted/40 transition-colors`,"data-problem":i.key,"data-solved":String(h.has(i.key))},e("span",{class:`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${h.has(i.key)?"bg-success text-success-foreground":c.has(i.key)?"border-2 border-warning text-foreground":"border border-border text-muted-foreground"}`,title:h.has(i.key)?t("CODE_SOLVED"):c.has(i.key)?t("CODE_TRIED"):""},h.has(i.key)?"✓":c.has(i.key)?"…":""),e("span",{class:"flex-1 min-w-[10rem]"},e("span",{class:"block font-semibold text-foreground"},se(i.title,i.defaultLanguage)),e("span",{class:"block text-sm text-muted-foreground"},[be(i.courseId,i.topicId)??i.topic,i.allowed.map(m=>ee[m]).join(", "),i.author?t("SELECTION_BY_AUTHOR",{name:i.author}):null].filter(Boolean).join(" · "))),ke(i.difficulty)));o(V,e("div",{class:"flex flex-wrap items-end justify-between gap-3"},e("div",null,e("h1",{class:"text-2xl font-bold text-foreground"},t("CODE_TITLE")),e("p",{class:"text-sm text-muted-foreground mt-1"},t("CODE_SUBTITLE"))),e("div",{class:"flex flex-wrap gap-2"},e("a",{class:l.button,href:"#/play","data-action":"playground"},t("PLAY_TITLE")),e("a",{class:l.button,href:"#/r","data-action":"r-console"},t("R_CONSOLE")),e("a",{class:l.button,href:"./creator.html","data-action":"write"},t("CODE_WRITE_PROBLEM")))),q()?null:e("div",{class:"rounded-xl border border-border bg-muted/40 p-4 mt-6 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("CODE_LOGIN_HINT")),ue()),s.length===0?e("div",{class:"pt-8"},Ae(t("CODE_EMPTY_TITLE"),t("CODE_EMPTY_TEXT"))):f.map(i=>{const m=s.filter(g=>g.courseId===i);return e("section",{class:"pt-8","data-course":i},e("h2",{class:l.heading},`${J(i)} `,e("span",{class:"text-sm font-normal text-muted-foreground"},t("CODE_SOLVED_OF",{solved:m.filter(g=>h.has(g.key)).length,total:m.length}))),e("ul",{class:"space-y-2 pt-3"},m.map(E)))}))}async function Ze(s){const a=await ve(`/code/problems/${encodeURIComponent(s)}`),h=q(),c=h?(await K(`/code/problems/${s}/solution`).catch(()=>({solution:null}))).solution:null,f=a.defaultLanguage??"en",E=r=>`seishub-code:${s}:${r}`,i=r=>{try{return localStorage.getItem(E(r))}catch{return null}};let m=c&&a.allowed.includes(c.language)?c.language:a.allowed[0],g=c?.solved??!1,y=!1;const _=r=>i(r)??(c?.language===r?c.code:a.starter?.[r]??""),b=le(_(m),r=>{try{localStorage.setItem(E(m),r)}catch{}}),T=e("textarea",{class:`${l.textarea} ${l.mono}`,rows:3,spellcheck:"false","data-custom-input":"","aria-label":t("CODE_CUSTOM_INPUT"),value:a.examples[0]?.input??""}),z=He(T,a.examples),O=e("div",{class:"space-y-3","data-results":"","aria-live":"polite"}),v=e("div",{class:"space-y-2","data-run-result":"","aria-live":"polite"}),R=e("span",{class:`${l.badge} cr-badge-pass`,"data-solved-badge":""},`✓ ${t("CODE_SOLVED")}`),U=()=>R.style.display=g?"":"none";U();const F=[],X=(r,x,p)=>{y=r,F.forEach(k=>k.disabled=r),r&&o(x,e("p",{class:"text-sm text-muted-foreground","data-running":""},t("CODE_RUNNING")))},I=async(r,x,p)=>{if(y)return null;if(!b.value.trim())return A(t("CODE_EMPTY_CODE"),"error"),null;X(!0,p);try{return await K(`/code/problems/${s}/${r}`,{method:"POST",body:{language:m,code:b.value,...x},timeoutMs:12e4})}catch(k){return o(p,e("p",{class:"text-sm font-medium text-destructive","data-error":""},oe(k))),null}finally{X(!1,p)}},M=r=>xe("error",t("CODE_COMPILE_ERROR"),j(r),{"data-compile-error":""}),S=a.checks,B=async()=>{const r=S?"":T.value,x=await I("run",{input:r},v);if(!x)return;if(o(n),x.r)return o(v,Se(x.r));if(x.compileError!==null)return o(v,L(x.notes),M(x.compileError));const p=x.run,k=p.status==="ok"?"none":"error";o(v,L(x.notes),e("p",{class:`text-sm font-semibold cr-text-${k}`,"data-run-status":p.status},`${t(`CODE_STATUS_${p.status==="ok"?"FINISHED":p.status.toUpperCase()}`)} · ${p.timeMs} ms`),e("div",null,e("p",{class:l.hint},t("CODE_OUTPUT")),j(p.stdout,"data-run-output")),Le(r,p.stdout,p.input,p.status),p.stderr?e("div",null,e("p",{class:l.hint},t("CODE_STDERR")),j(p.stderr)):null)},W=async()=>{S&&o(v);const r=await I("check",{},O);r&&(r.solved&&(g=!0,U()),o(O,L(r.notes),...$e(r,S,f)),O.scrollIntoView({behavior:"smooth",block:"nearest"}))},Q=async()=>{o(v);const r=b.value,x=T.value,p=await I("visualize",{input:x},n);if(p){if(p.compileError!==null||!p.viz)return o(n,L(p.notes),M(p.compileError??""));o(n,L(p.notes),_e(p.viz,p.run,{showLine:P,code:r,input:x})),n.scrollIntoView({behavior:"smooth",block:"nearest"})}},P=Te(b),$=async()=>{o(v);const r=await I("uml",{},n);if(r){if(r.compileError!==null||!r.uml)return o(n,L(r.notes),M(r.compileError??""));o(n,Ne(r.uml,{code:b.value,fileName:`${a.key}-classes`,showLine:P})),n.scrollIntoView({behavior:"smooth",block:"nearest"})}},N=(r,x,p,k)=>{const de=e("button",{type:"button",class:p?l.primary:l.button,"data-action":r,onclick:k},x);return F.push(de),de},C=e("span",{class:"text-xs text-muted-foreground","data-language-note":""},t(`CODE_NOTE_${m.toUpperCase()}`)),n=e("div",{class:"space-y-3","data-viz-result":"","aria-live":"polite"}),d=N("uml",t("UML_BUTTON"),!1,()=>{$()}),u=e("div",{class:"space-y-2","data-viz-tools":""},e("div",{class:"flex flex-wrap items-center gap-3"},N("visualize",t("VIZ_BUTTON"),!1,()=>{Q()}),d,Ee(()=>b.value,()=>m),e("span",{class:"text-xs text-muted-foreground"},t("VIZ_HINT"))),ye()),D=e("span",{class:"text-muted-foreground font-normal","data-viz-summary":""},` · ${t("VIZ_BUTTON")}`),H=()=>{u.style.display=ie.has(m)?"":"none",D.style.display=ie.has(m)?"":"none",d.style.display=we.has(m)?"":"none"};H();const De=Me(se(a.statement,f),a.statementFormat);o(V,e("div",{class:"max-w-5xl mx-auto space-y-5"},e("a",{class:l.link,href:"#/"},`← ${t("CODE_ALL_PROBLEMS")}`),e("div",{class:"space-y-1"},e("div",{class:"flex flex-wrap items-center gap-3"},e("h1",{class:"text-2xl font-bold text-foreground"},se(a.title,f)),ke(a.difficulty),R),e("p",{class:"text-sm text-muted-foreground"},[J(a.courseId),be(a.courseId,a.topicId)??a.topic,a.author?t("SELECTION_BY_AUTHOR",{name:a.author}):null].filter(Boolean).join(" · "))),e("section",{class:`${l.card} p-5 space-y-4`,"data-section":"task"},De,S?e("div",{class:"space-y-2","data-section":"checks"},e("p",{class:"text-sm font-semibold text-foreground"},t("R_WHAT_IS_CHECKED")),Be(S,f)):Pe(a.examples),e("p",{class:"text-xs text-muted-foreground"},S?t("R_LIMITS",{ms:a.timeLimitMs,mb:a.memoryLimitMb}):t("CODE_LIMITS",{ms:a.timeLimitMs,mb:a.memoryLimitMb,tests:a.testCount,hidden:a.testCount-a.examples.length}))),e("section",{class:"space-y-3","data-section":"answer"},e("div",{class:`${l.card} overflow-hidden`},e("div",{class:"flex flex-wrap items-center gap-3 border-b border-border bg-muted px-3 py-2"},e("span",{class:"text-sm font-semibold text-foreground"},t("CODE_ANSWER")),e("div",{class:"w-36"},he(a.allowed.map(r=>({value:r,label:ee[r]})),m,r=>{m=r,b.value=_(r),C.textContent=t(`CODE_NOTE_${r.toUpperCase()}`),H(),o(n)})),C),ce(b)),h?e("div",{class:"flex flex-wrap items-center gap-3"},N("check",t("CODE_CHECK"),!0,()=>{W()}),S?N("run",t("R_RUN"),!1,()=>{B()}):null,e("span",{class:"text-xs text-muted-foreground"},t(S?"R_SOLVE_RULE":"CODE_SOLVE_RULE"))):e("div",{class:"rounded-xl border border-border bg-muted p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("CODE_LOGIN_HINT")),ue()),O,S?v:null,h&&!S?e("details",{class:`${l.card} px-4 py-3`,"data-section":"try"},e("summary",{class:"cursor-pointer text-sm font-medium text-foreground select-none"},t("CODE_TRY_INPUT"),D),e("div",{class:"space-y-3 pt-3"},e("div",null,e("div",{class:"flex flex-wrap items-center gap-2 mb-1"},e("p",{class:`${l.hint} mt-0`},t("CODE_CUSTOM_INPUT")),z),T),e("div",{class:"flex flex-wrap items-center gap-3"},N("run",t("CODE_RUN"),!1,()=>{B()}),e("span",{class:"text-xs text-muted-foreground"},t("CODE_RUN_HINT"))),v,u,n)):null)))}const ae="seishub-r-console",Je=`# Write R code and press Run (or Ctrl+Enter).
# Plots appear below the output.
x <- c(2.6, 4, 5, 6.7, 3.34)
mean(x)
sd(x)
hist(rnorm(100))
`;function G(s,a){try{if(a===void 0)return localStorage.getItem(s);a===null?localStorage.removeItem(s):localStorage.setItem(s,a)}catch{}return null}async function et(){const s=q(),a=G(pe);a!==null&&G(pe,null);const h=a??G(ae)??Je;a!==null&&G(ae,a);const c=le(h,g=>G(ae,g),"min-h-[22rem]"),f=e("div",{class:"space-y-2","data-run-result":"","aria-live":"polite"});let E=!1;const i=e("button",{type:"button",class:l.primary,"data-action":"run"},t("R_RUN")),m=async()=>{if(!E){if(!c.value.trim())return void A(t("CODE_EMPTY_CODE"),"error");E=!0,i.disabled=!0,o(f,e("p",{class:"text-sm text-muted-foreground","data-running":""},t("CODE_RUNNING")));try{o(f,Se(await K("/code/r/run",{method:"POST",body:{code:c.value},timeoutMs:6e4})))}catch(g){o(f,e("p",{class:"text-sm font-medium text-destructive","data-error":""},oe(g)))}finally{E=!1,i.disabled=!1}}};i.onclick=()=>{m()},c.addEventListener("keydown",g=>{g.key==="Enter"&&(g.ctrlKey||g.metaKey)&&(g.preventDefault(),m())}),o(V,e("div",{class:"max-w-5xl mx-auto space-y-5","data-page":"r-console"},e("a",{class:l.link,href:"#/"},`← ${t("CODE_ALL_PROBLEMS")}`),e("div",{class:"space-y-1"},e("h1",{class:"text-2xl font-bold text-foreground"},t("R_CONSOLE")),e("p",{class:"text-sm text-muted-foreground"},t("R_CONSOLE_TEXT"))),e("div",{class:`${l.card} overflow-hidden`},e("div",{class:"flex flex-wrap items-center gap-3 border-b border-border bg-muted px-3 py-2"},e("span",{class:"text-sm font-semibold text-foreground"},"R"),e("span",{class:"text-xs text-muted-foreground"},t("CODE_NOTE_R"))),ce(c)),s?e("div",{class:"flex flex-wrap items-center gap-3"},i,e("span",{class:"text-xs text-muted-foreground"},t("R_CONSOLE_LIMITS"))):e("div",{class:"rounded-xl border border-border bg-muted p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("R_LOGIN_HINT")),ue()),f))}async function Ie(){const s=location.hash.replace(/^#\/?/,"");o(V,e("p",{class:"text-sm text-muted-foreground py-10 text-center"},t("CREATOR_LOADING")));try{const a=s.match(/^p\/([a-z0-9-]{1,80})$/);a?await Ze(a[1]):s==="r"?await et():s==="play"||s.startsWith("play?")?await Xe(V,s.slice(5)):await Qe()}catch(a){const h=a instanceof ze&&a.status===404;o(V,Ae(h?t("CODE_NOT_FOUND"):t("CREATOR_LOAD_FAILED"),h?t("CODE_NOT_FOUND_TEXT"):t("ACCOUNT_UNAVAILABLE"),e("a",{class:l.button,href:"#/"},t("CODE_ALL_PROBLEMS"))))}window.scrollTo(0,0)}await je;await Ve();window.addEventListener("hashchange",()=>{Ie()});Ie();Re("view",{page:"code"});
