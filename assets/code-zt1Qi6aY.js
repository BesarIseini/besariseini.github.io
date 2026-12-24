import{c as F,b as j,t,s as ve,d as G,i as Pe,e as $e,A as Be}from"./accountUi-BCGUYXVc.js";import{t as He}from"./analytics-BlJnDava.js";import{c as J}from"./courseNameById-BlpFf-i5.js";import{h as e,c as l,s as xe,m as o,t as Se}from"./Courses-BrxFYtpt.js";import{s as Ye}from"./htmlGuard-CRsq0c8Z.js";import{C as ee,p as M,r as Ee,e as re,b as ye,c as we,a as Le,s as qe,t as se,f as Fe,g as Ge,h as Ke,R as fe,i as Ne,j as Xe}from"./rView-T84Wb_A_.js";import{c as oe,a as _e,v as Te,f as le,V as Oe,U as Ce,j as N,i as ke,b as Ae,u as Ie,l as De,r as Qe}from"./runAround-bv-t9zEe.js";import"./markdown-C_GIcaEB.js";const te=[{id:"bst-node",language:"java",input:"",code:`import java.util.*;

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
`},{id:"sh-states",language:"bash",input:`Proto Recv-Q Send-Q Local Address      Foreign Address    State
tcp        0      0 0.0.0.0:22         0.0.0.0:*          LISTEN
tcp        0      0 10.0.0.4:51512     10.0.0.9:443       ESTABLISHED
tcp        0      0 10.0.0.4:51514     10.0.0.9:443       ESTABLISHED
udp        0      0 0.0.0.0:68         0.0.0.0:*
`,code:`#!/bin/bash
# How many TCP connections are in each state, the most common first.
grep '^tcp' | awk '{ print $6 }' | sort | uniq -c | sort -k1,1nr -k2,2 | awk '{ printf "%-15s %s\\n", $2, $1 }'
`},{id:"sh-files",language:"bash",input:"",code:`#!/bin/bash
# Files, permissions and a loop. Every run starts in an empty folder.
mkdir logs
for i in 1 2 3; do
  seq "$i" > "logs/day$i.log"
done
chmod o-r logs/day2.log
ls -l logs | awk 'NR > 1 { print $1, $NF }'

total=0
for file in logs/*.log; do
  lines=$(wc -l < "$file")
  if [ "$(stat -c %a "$file" | cut -c3)" -ge 4 ]; then
    total=$((total + lines))
  fi
done
echo "Lines in files everyone can read: $total"
`}],We=s=>`PLAY_EX_${s.toUpperCase().replace(/-/g,"_")}`,ie=["java","python","cpp","c","bash"],ne="seishub-play-language",Z=s=>`seishub-play:${s}`,Y="seishub-play-input",Ze=2e3,he={java:`import java.util.*;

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
`,bash:`#!/bin/bash

for name in SeisHub FINKI; do
  echo "Hello, $name!"
done
`};function L(s,n){try{if(n===void 0)return localStorage.getItem(s);localStorage.setItem(s,n)}catch{}return null}const je=s=>ie.includes(s),be=s=>btoa(String.fromCharCode(...s)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Je=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),n=>n.charCodeAt(0));async function Ve(s,n){return new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(n)).arrayBuffer())}async function et(s){const n=new TextEncoder().encode(JSON.stringify({l:s.language,c:s.code,i:s.input||void 0}));return typeof CompressionStream=="function"?`z${be(await Ve(n,new CompressionStream("deflate-raw")))}`:`j${be(n)}`}async function tt(s){try{const n=Je(s.slice(1)),h=s[0]==="z"?await Ve(n,new DecompressionStream("deflate-raw")):s[0]==="j"?n:null;if(!h)return null;const u=JSON.parse(new TextDecoder().decode(h));return!je(u.l)||typeof u.c!="string"?null:{language:u.l,code:u.c,input:typeof u.i=="string"?u.i:""}}catch{return null}}async function nt(s,n){const h=F(),u=await(async()=>{const a=new URLSearchParams(n).get("s");return a?tt(a):null})();new URLSearchParams(n).get("s")&&!u&&j(t("PLAY_SHARE_BROKEN"),"error");let f=u?.language??(je(L(ne))?L(ne):"java"),y=!1,r=null;const m=a=>L(Z(a))??he[a];u&&(r={language:f,code:m(u.language),input:L(Y)??""},r.language=u.language);const g=oe(u?.code??m(f),a=>{L(Z(f),a),T.style.display="none",r=null},"min-h-[26rem]"),w=e("textarea",{class:`${l.textarea} ${l.mono}`,rows:3,spellcheck:"false","data-custom-input":"","aria-label":t("CODE_CUSTOM_INPUT"),value:u?.input??L(Y)??""});w.addEventListener("input",()=>L(Y,w.value)),u&&L(Z(u.language),u.code);const _=e("div",{class:"space-y-2","data-run-result":"","aria-live":"polite"}),b=e("div",{class:"space-y-3","data-viz-result":"","aria-live":"polite"}),O=[],C=(a,d,c,U)=>{const S=e("button",{type:"button",class:c?l.primary:l.button,"data-action":a,onclick:U},d);return O.push(S),S},k=async(a,d)=>{if(y)return null;if(!g.value.trim())return j(t("CODE_EMPTY_CODE"),"error"),null;y=!0,O.forEach(c=>c.disabled=!0),o(d,e("p",{class:"text-sm text-muted-foreground","data-running":""},t("CODE_RUNNING")));try{return await G(`/code/play/${a}`,{method:"POST",body:{language:f,code:g.value,input:w.value},timeoutMs:12e4})}catch(c){return o(d,e("p",{class:"text-sm font-medium text-destructive","data-error":""},re(c))),null}finally{y=!1,O.forEach(c=>c.disabled=!1)}},E=a=>ye("error",t("CODE_COMPILE_ERROR"),[we(a,{language:f,showLine:A}),M(a)],{"data-compile-error":""}),A=De(g),$=async()=>{o(b);const a=w.value,d=await k("run",_);if(!d)return;if(d.compileError!==null)return o(_,N(d.notes),E(d.compileError));const c=d.run,U=c.status==="ok"?"none":"error";o(_,N(d.notes),e("p",{class:`text-sm font-semibold cr-text-${U}`,"data-run-status":c.status},`${t(`CODE_STATUS_${c.status==="ok"?"FINISHED":c.status.toUpperCase()}`)} · ${c.timeMs} ms`),Ee(c,{language:f,showLine:A}),e("div",null,e("p",{class:l.hint},t("CODE_OUTPUT")),M(c.stdout,"data-run-output")),ke(a,c.stdout,c.input,c.status),c.stderr?e("div",null,e("p",{class:l.hint},t("CODE_STDERR")),M(c.stderr)):null)},K=async()=>{o(_);const a=g.value,d=w.value,c=await k("visualize",b);if(c){if(c.compileError!==null||!c.viz)return o(b,N(c.notes),E(c.compileError??""));o(b,N(c.notes),Ae(c.viz,c.run,{showLine:A,code:a,input:d})),b.scrollIntoView({behavior:"smooth",block:"nearest"})}},X=async()=>{o(_);const a=await k("uml",b);if(a){if(a.compileError!==null||!a.uml)return o(b,N(a.notes),E(a.compileError??""));o(b,Ie(a.uml,{code:g.value,fileName:"playground-classes",showLine:A})),b.scrollIntoView({behavior:"smooth",block:"nearest"})}},V=async()=>{const a=`${location.origin}${location.pathname}#/play?s=${await et({language:f,code:g.value,input:w.value})}`;try{await navigator.clipboard.writeText(a),j(a.length>Ze?t("PLAY_SHARE_LONG",{n:a.length}):t("PLAY_SHARE_DONE"))}catch{window.prompt(t("PLAY_SHARE"),a)}},B=C("run",t("CODE_RUN"),!0,()=>{$()}),z=C("visualize",t("VIZ_BUTTON"),!1,()=>{K()}),x=C("uml",t("UML_BUTTON"),!1,()=>{X()}),H=e("span",{class:"text-xs text-muted-foreground","data-language-note":""}),Q=()=>{z.style.display=Oe.has(f)?"":"none",x.style.display=Ce.has(f)?"":"none",H.textContent=t(`CODE_NOTE_${f.toUpperCase()}`)},W=xe(ie.map(a=>({value:a,label:ee[a]})),f,a=>I(a)),I=(a,d)=>{f=a,L(ne,a),W.value=a,g.value=d??m(a),d!==void 0&&L(Z(a),d),Q(),o(_),o(b)};Q();const R=e("select",{class:`${l.input} w-auto`,"data-play-examples":"","aria-label":t("PLAY_EXAMPLES")},e("option",{value:""},t("PLAY_EXAMPLES")),ie.map(a=>e("optgroup",{label:ee[a]},te.filter(d=>d.language===a).map(d=>e("option",{value:d.id},t(We(d.id)))))));R.addEventListener("change",()=>{const a=te.find(c=>c.id===R.value);if(R.value="",!a)return;const d=m(a.language);d.trim()&&d!==he[a.language]&&!te.some(c=>c.code===d)&&!window.confirm(t("PLAY_EXAMPLE_REPLACE"))||(I(a.language,a.code),w.value=a.input,L(Y,a.input))});const T=e("div",{class:"rounded-xl border border-border bg-muted/40 p-3 flex flex-wrap items-center justify-between gap-3","data-play-shared":""},e("p",{class:"text-sm text-foreground"},t("PLAY_SHARED_OPENED")),e("button",{type:"button",class:l.small,"data-action":"play-restore",onclick:()=>{r&&(I(r.language,r.code),w.value=r.input,L(Y,r.input),r=null,T.style.display="none")}},t("PLAY_SHARED_RESTORE")));T.style.display=u?"":"none",u&&history.replaceState(null,"","#/play"),g.addEventListener("keydown",a=>{a.key==="Enter"&&(a.ctrlKey||a.metaKey)&&(a.preventDefault(),$())}),o(s,e("div",{class:"max-w-5xl mx-auto space-y-5","data-page":"playground"},e("a",{class:l.link,href:"#/"},`← ${t("CODE_ALL_PROBLEMS")}`),e("div",{class:"space-y-1"},e("h1",{class:"text-2xl font-bold text-foreground"},t("PLAY_TITLE")),e("p",{class:"text-sm text-muted-foreground"},t("PLAY_TEXT"))),T,e("div",{class:`${l.card} overflow-hidden`},e("div",{class:"flex flex-wrap items-center gap-3 border-b border-border bg-muted px-3 py-2"},e("div",{class:"w-36"},W),R,H,e("span",{class:"flex-1"}),e("button",{type:"button",class:l.small,"data-action":"play-share",title:t("PLAY_SHARE_HINT"),onclick:()=>{V()}},t("PLAY_SHARE"))),le(g)),e("div",null,e("p",{class:l.hint},t("CODE_CUSTOM_INPUT")),w),h?e("div",{class:"space-y-2"},e("div",{class:"flex flex-wrap items-center gap-3"},B,z,x,_e(()=>g.value,()=>f),e("span",{class:"text-xs text-muted-foreground"},t("PLAY_LIMITS"))),Te()):e("div",{class:"rounded-xl border border-border bg-muted p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("PLAY_LOGIN_HINT")),e("button",{type:"button",class:l.primary,"data-action":"login",onclick:async()=>{await ve()||j(t("ACCOUNT_UNAVAILABLE"),"error")}},t("ACCOUNT_LOGIN_DISCORD"))),_,b))}Ye(!0);const P=document.getElementById("code-root"),at={easy:"border-success/40 text-success",medium:"border-warning/40 text-foreground",hard:"border-destructive/40 text-destructive"},ze=s=>e("span",{class:`${l.badge} ${at[s]??""}`},t(`CODE_DIFFICULTY_${s.toUpperCase()}`));function Re(s,n,...h){return e("div",{class:`${l.card} p-8 text-center space-y-3 max-w-xl mx-auto`},e("h2",{class:"text-xl font-semibold text-foreground"},s),e("p",{class:"text-sm text-muted-foreground"},n),h.length?e("div",{class:"flex justify-center gap-2 pt-2"},h):null)}const ce=()=>e("button",{type:"button",class:l.primary,"data-action":"login",onclick:async()=>{await ve()||j(t("ACCOUNT_UNAVAILABLE"),"error")}},t("ACCOUNT_LOGIN_DISCORD"));async function st(){const[{problems:s},n]=await Promise.all([Le("/code/problems"),F()?G("/code/me").catch(()=>null):Promise.resolve(null)]),h=new Set(n?.solved??[]),u=new Set(n?.tried??[]),f=[...new Set(s.map(r=>r.courseId))].sort((r,m)=>J(r).localeCompare(J(m))),y=r=>e("li",null,e("a",{href:`#/p/${r.key}`,class:`${l.card} p-4 flex flex-wrap items-center gap-3 hover:bg-muted/40 transition-colors`,"data-problem":r.key,"data-solved":String(h.has(r.key))},e("span",{class:`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${h.has(r.key)?"bg-success text-success-foreground":u.has(r.key)?"border-2 border-warning text-foreground":"border border-border text-muted-foreground"}`,title:h.has(r.key)?t("CODE_SOLVED"):u.has(r.key)?t("CODE_TRIED"):""},h.has(r.key)?"✓":u.has(r.key)?"…":""),e("span",{class:"flex-1 min-w-[10rem]"},e("span",{class:"block font-semibold text-foreground"},se(r.title,r.defaultLanguage)),e("span",{class:"block text-sm text-muted-foreground"},[Se(r.courseId,r.topicId)??r.topic,r.allowed.map(m=>ee[m]).join(", "),r.author?t("SELECTION_BY_AUTHOR",{name:r.author}):null].filter(Boolean).join(" · "))),ze(r.difficulty)));o(P,e("div",{class:"flex flex-wrap items-end justify-between gap-3"},e("div",null,e("h1",{class:"text-2xl font-bold text-foreground"},t("CODE_TITLE")),e("p",{class:"text-sm text-muted-foreground mt-1"},t("CODE_SUBTITLE"))),e("div",{class:"flex flex-wrap gap-2"},e("a",{class:l.button,href:"#/play","data-action":"playground"},t("PLAY_TITLE")),e("a",{class:l.button,href:"#/r","data-action":"r-console"},t("R_CONSOLE")),e("a",{class:l.button,href:"./creator.html","data-action":"write"},t("CODE_WRITE_PROBLEM")))),F()?null:e("div",{class:"rounded-xl border border-border bg-muted/40 p-4 mt-6 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("CODE_LOGIN_HINT")),ce()),s.length===0?e("div",{class:"pt-8"},Re(t("CODE_EMPTY_TITLE"),t("CODE_EMPTY_TEXT"))):f.map(r=>{const m=s.filter(g=>g.courseId===r);return e("section",{class:"pt-8","data-course":r},e("h2",{class:l.heading},`${J(r)} `,e("span",{class:"text-sm font-normal text-muted-foreground"},t("CODE_SOLVED_OF",{solved:m.filter(g=>h.has(g.key)).length,total:m.length}))),e("ul",{class:"space-y-2 pt-3"},m.map(y)))}))}async function it(s){const n=await Le(`/code/problems/${encodeURIComponent(s)}`),h=F(),u=h?(await G(`/code/problems/${s}/solution`).catch(()=>({solution:null}))).solution:null,f=n.defaultLanguage??"en",y=i=>`seishub-code:${s}:${i}`,r=i=>{try{return localStorage.getItem(y(i))}catch{return null}};let m=u&&n.allowed.includes(u.language)?u.language:n.allowed[0],g=u?.solved??!1,w=!1;const _=i=>r(i)??(u?.language===i?u.code:n.starter?.[i]??""),b=oe(_(m),i=>{try{localStorage.setItem(y(m),i)}catch{}}),O=e("textarea",{class:`${l.textarea} ${l.mono}`,rows:3,spellcheck:"false","data-custom-input":"","aria-label":t("CODE_CUSTOM_INPUT"),value:n.examples[0]?.input??""}),C=Qe(n,O),k=e("div",{class:"space-y-3","data-results":"","aria-live":"polite"}),E=e("div",{class:"space-y-2","data-run-result":"","aria-live":"polite"}),A=e("span",{class:`${l.badge} cr-badge-pass`,"data-solved-badge":""},`✓ ${t("CODE_SOLVED")}`),$=()=>A.style.display=g?"":"none";$();const K=[],X=(i,v,p)=>{w=i,K.forEach(D=>D.disabled=i),i&&o(v,e("p",{class:"text-sm text-muted-foreground","data-running":""},t("CODE_RUNNING")))},V=async(i,v,p)=>{if(w)return null;if(!b.value.trim())return j(t("CODE_EMPTY_CODE"),"error"),null;X(!0,p);try{return await G(`/code/problems/${s}/${i}`,{method:"POST",body:{language:m,code:b.value,...v},timeoutMs:12e4})}catch(D){return o(p,e("p",{class:"text-sm font-medium text-destructive","data-error":""},re(D))),null}finally{X(!1,p)}},B=()=>({language:m,showLine:I}),z=i=>ye("error",t("CODE_COMPILE_ERROR"),[we(i,B()),M(i)],{"data-compile-error":""}),x=n.checks,H=async()=>{const i=x?"":O.value,v=await V("run",{input:i,...x?{}:C.body()},E);if(!v)return;if(o(S),v.r)return o(E,Ne(v.r));if(v.compileError!==null)return o(E,N(v.notes),z(v.compileError));const p=v.run,D=p.status==="ok"?"none":"error";o(E,N(v.notes),e("p",{class:`text-sm font-semibold cr-text-${D}`,"data-run-status":p.status},`${t(`CODE_STATUS_${p.status==="ok"?"FINISHED":p.status.toUpperCase()}`)} · ${p.timeMs} ms`),Ee(p,B()),e("div",null,e("p",{class:l.hint},t("CODE_OUTPUT")),M(p.stdout,"data-run-output")),ke(i,p.stdout,p.input,p.status),p.stderr?e("div",null,e("p",{class:l.hint},t("CODE_STDERR")),M(p.stderr)):null)},Q=async()=>{x&&o(E);const i=await V("check",{},k);i&&(i.solved&&(g=!0,$()),o(k,N(i.notes),...Xe(i,x,f,B())),k.scrollIntoView({behavior:"smooth",block:"nearest"}))},W=async()=>{o(E);const i=b.value,v=O.value,p=await V("visualize",{input:v,...C.body()},S);if(p){if(p.compileError!==null||!p.viz)return o(S,N(p.notes),z(p.compileError??""));o(S,N(p.notes),Ae(p.viz,p.run,{showLine:I,code:i,input:v})),S.scrollIntoView({behavior:"smooth",block:"nearest"})}},I=De(b),R=async()=>{o(E);const i=await V("uml",{},S);if(i){if(i.compileError!==null||!i.uml)return o(S,N(i.notes),z(i.compileError??""));o(S,Ie(i.uml,{code:b.value,fileName:`${n.key}-classes`,showLine:I})),S.scrollIntoView({behavior:"smooth",block:"nearest"})}},T=(i,v,p,D)=>{const ge=e("button",{type:"button",class:p?l.primary:l.button,"data-action":i,onclick:D},v);return K.push(ge),ge},a=n.environment==="ml",d=i=>t(a?"CODE_NOTE_PYTHON_ML":`CODE_NOTE_${i.toUpperCase()}`),c=()=>!a&&Oe.has(m),U=e("span",{class:"text-xs text-muted-foreground","data-language-note":""},d(m)),S=e("div",{class:"space-y-3","data-viz-result":"","aria-live":"polite"}),ue=T("uml",t("UML_BUTTON"),!1,()=>{R()}),de=e("div",{class:"space-y-2","data-viz-tools":""},e("div",{class:"flex flex-wrap items-center gap-3"},T("visualize",t("VIZ_BUTTON"),!1,()=>{W()}),ue,_e(()=>b.value,()=>m),e("span",{class:"text-xs text-muted-foreground"},t("VIZ_HINT"))),Te()),pe=e("span",{class:"text-muted-foreground font-normal","data-viz-summary":""},` · ${t("VIZ_BUTTON")}`),me=()=>{de.style.display=c()?"":"none",pe.style.display=c()?"":"none",ue.style.display=Ce.has(m)?"":"none"};me();const Me=qe(se(n.statement,f),n.statementFormat);o(P,e("div",{class:"max-w-5xl mx-auto space-y-5"},e("a",{class:l.link,href:"#/"},`← ${t("CODE_ALL_PROBLEMS")}`),e("div",{class:"space-y-1"},e("div",{class:"flex flex-wrap items-center gap-3"},e("h1",{class:"text-2xl font-bold text-foreground"},se(n.title,f)),ze(n.difficulty),A),e("p",{class:"text-sm text-muted-foreground"},[J(n.courseId),Se(n.courseId,n.topicId)??n.topic,n.author?t("SELECTION_BY_AUTHOR",{name:n.author}):null].filter(Boolean).join(" · "))),e("section",{class:`${l.card} p-5 space-y-4`,"data-section":"task"},Me,x?e("div",{class:"space-y-2","data-section":"checks"},e("p",{class:"text-sm font-semibold text-foreground"},t("R_WHAT_IS_CHECKED")),Fe(x,f)):Ge(n.examples),Ke(n.files),e("p",{class:"text-xs text-muted-foreground"},x?t("R_LIMITS",{ms:n.timeLimitMs,mb:n.memoryLimitMb}):t("CODE_LIMITS",{ms:n.timeLimitMs,mb:n.memoryLimitMb,tests:n.testCount,hidden:n.testCount-n.examples.length}))),e("section",{class:"space-y-3","data-section":"answer"},e("div",{class:`${l.card} overflow-hidden`},e("div",{class:"flex flex-wrap items-center gap-3 border-b border-border bg-muted px-3 py-2"},e("span",{class:"text-sm font-semibold text-foreground"},t("CODE_ANSWER")),e("div",{class:"w-36"},xe(n.allowed.map(i=>({value:i,label:ee[i]})),m,i=>{m=i,b.value=_(i),U.textContent=d(i),me(),o(S)})),U),le(b)),h?e("div",{class:"flex flex-wrap items-center gap-3"},T("check",t("CODE_CHECK"),!0,()=>{Q()}),x?T("run",t("R_RUN"),!1,()=>{H()}):null,e("span",{class:"text-xs text-muted-foreground"},t(x?"R_SOLVE_RULE":"CODE_SOLVE_RULE"))):e("div",{class:"rounded-xl border border-border bg-muted p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("CODE_LOGIN_HINT")),ce()),k,x?E:null,h&&!x?e("details",{class:`${l.card} px-4 py-3`,"data-section":"try"},e("summary",{class:"cursor-pointer text-sm font-medium text-foreground select-none"},t("CODE_TRY_INPUT"),pe),e("div",{class:"space-y-3 pt-3"},e("div",null,e("div",{class:"flex flex-wrap items-center gap-2 mb-1"},e("p",{class:`${l.hint} mt-0`},t("CODE_CUSTOM_INPUT")),C.chips),O),C.extra,e("div",{class:"flex flex-wrap items-center gap-3"},T("run",t("CODE_RUN"),!1,()=>{H()}),e("span",{class:"text-xs text-muted-foreground"},t("CODE_RUN_HINT"))),E,de,S)):null)))}const ae="seishub-r-console",rt=`# Write R code and press Run (or Ctrl+Enter).
# Plots appear below the output.
x <- c(2.6, 4, 5, 6.7, 3.34)
mean(x)
sd(x)
hist(rnorm(100))
`;function q(s,n){try{if(n===void 0)return localStorage.getItem(s);n===null?localStorage.removeItem(s):localStorage.setItem(s,n)}catch{}return null}async function ot(){const s=F(),n=q(fe);n!==null&&q(fe,null);const h=n??q(ae)??rt;n!==null&&q(ae,n);const u=oe(h,g=>q(ae,g),"min-h-[22rem]"),f=e("div",{class:"space-y-2","data-run-result":"","aria-live":"polite"});let y=!1;const r=e("button",{type:"button",class:l.primary,"data-action":"run"},t("R_RUN")),m=async()=>{if(!y){if(!u.value.trim())return void j(t("CODE_EMPTY_CODE"),"error");y=!0,r.disabled=!0,o(f,e("p",{class:"text-sm text-muted-foreground","data-running":""},t("CODE_RUNNING")));try{o(f,Ne(await G("/code/r/run",{method:"POST",body:{code:u.value},timeoutMs:6e4})))}catch(g){o(f,e("p",{class:"text-sm font-medium text-destructive","data-error":""},re(g)))}finally{y=!1,r.disabled=!1}}};r.onclick=()=>{m()},u.addEventListener("keydown",g=>{g.key==="Enter"&&(g.ctrlKey||g.metaKey)&&(g.preventDefault(),m())}),o(P,e("div",{class:"max-w-5xl mx-auto space-y-5","data-page":"r-console"},e("a",{class:l.link,href:"#/"},`← ${t("CODE_ALL_PROBLEMS")}`),e("div",{class:"space-y-1"},e("h1",{class:"text-2xl font-bold text-foreground"},t("R_CONSOLE")),e("p",{class:"text-sm text-muted-foreground"},t("R_CONSOLE_TEXT"))),e("div",{class:`${l.card} overflow-hidden`},e("div",{class:"flex flex-wrap items-center gap-3 border-b border-border bg-muted px-3 py-2"},e("span",{class:"text-sm font-semibold text-foreground"},"R"),e("span",{class:"text-xs text-muted-foreground"},t("CODE_NOTE_R"))),le(u)),s?e("div",{class:"flex flex-wrap items-center gap-3"},r,e("span",{class:"text-xs text-muted-foreground"},t("R_CONSOLE_LIMITS"))):e("div",{class:"rounded-xl border border-border bg-muted p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("R_LOGIN_HINT")),ce()),f))}async function Ue(){const s=location.hash.replace(/^#\/?/,"");o(P,e("p",{class:"text-sm text-muted-foreground py-10 text-center"},t("CREATOR_LOADING")));try{const n=s.match(/^p\/([a-z0-9-]{1,80})$/);n?await it(n[1]):s==="r"?await ot():s==="play"||s.startsWith("play?")?await nt(P,s.slice(5)):await st()}catch(n){const h=n instanceof Be&&n.status===404;o(P,Re(h?t("CODE_NOT_FOUND"):t("CREATOR_LOAD_FAILED"),h?t("CODE_NOT_FOUND_TEXT"):t("ACCOUNT_UNAVAILABLE"),e("a",{class:l.button,href:"#/"},t("CODE_ALL_PROBLEMS"))))}window.scrollTo(0,0)}await Pe;await $e();window.addEventListener("hashchange",()=>{Ue()});Ue();He("view",{page:"code"});
