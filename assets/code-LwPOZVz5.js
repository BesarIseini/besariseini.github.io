import{c as F,b as D,t,s as he,d as G,i as ze,e as Ue,A as Me}from"./accountUi-1ELcMP9r.js";import{t as $e}from"./analytics-D45yfILs.js";import{c as J}from"./courseNameById-DSuIWrb-.js";import{h as e,c,s as be,m as l,t as xe}from"./Courses-COm4Bax0.js";import{s as Be}from"./htmlGuard-DBUq7A0P.js";import{C as ee,p as U,r as ve,e as oe,b as Se,c as Ee,a as ye,s as Pe,t as se,f as He,g as Ye,h as qe,R as me,i as we,j as Fe}from"./rView-D9TU1wwV.js";import{c as le,a as Le,v as Ne,f as ce,V as ie,U as _e,j as L,i as Te,b as Oe,u as Ce,l as ke,r as Ge}from"./runAround-8Pci-923.js";import"./markdown-C_GIcaEB.js";const te=[{id:"bst-node",language:"java",input:"",code:`import java.util.*;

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
`}],Ke=s=>`PLAY_EX_${s.toUpperCase().replace(/-/g,"_")}`,re=["java","python","cpp","c","bash"],ne="seishub-play-language",Z=s=>`seishub-play:${s}`,Y="seishub-play-input",Xe=2e3,ge={java:`import java.util.*;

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
`};function w(s,n){try{if(n===void 0)return localStorage.getItem(s);localStorage.setItem(s,n)}catch{}return null}const Ae=s=>re.includes(s),fe=s=>btoa(String.fromCharCode(...s)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Qe=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),n=>n.charCodeAt(0));async function Ie(s,n){return new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(n)).arrayBuffer())}async function We(s){const n=new TextEncoder().encode(JSON.stringify({l:s.language,c:s.code,i:s.input||void 0}));return typeof CompressionStream=="function"?`z${fe(await Ie(n,new CompressionStream("deflate-raw")))}`:`j${fe(n)}`}async function Ze(s){try{const n=Qe(s.slice(1)),h=s[0]==="z"?await Ie(n,new DecompressionStream("deflate-raw")):s[0]==="j"?n:null;if(!h)return null;const d=JSON.parse(new TextDecoder().decode(h));return!Ae(d.l)||typeof d.c!="string"?null:{language:d.l,code:d.c,input:typeof d.i=="string"?d.i:""}}catch{return null}}async function Je(s,n){const h=F(),d=await(async()=>{const a=new URLSearchParams(n).get("s");return a?Ze(a):null})();new URLSearchParams(n).get("s")&&!d&&D(t("PLAY_SHARE_BROKEN"),"error");let f=d?.language??(Ae(w(ne))?w(ne):"java"),E=!1,r=null;const m=a=>w(Z(a))??ge[a];d&&(r={language:f,code:m(d.language),input:w(Y)??""},r.language=d.language);const g=le(d?.code??m(f),a=>{w(Z(f),a),_.style.display="none",r=null},"min-h-[26rem]"),y=e("textarea",{class:`${c.textarea} ${c.mono}`,rows:3,spellcheck:"false","data-custom-input":"","aria-label":t("CODE_CUSTOM_INPUT"),value:d?.input??w(Y)??""});y.addEventListener("input",()=>w(Y,y.value)),d&&w(Z(d.language),d.code);const N=e("div",{class:"space-y-2","data-run-result":"","aria-live":"polite"}),b=e("div",{class:"space-y-3","data-viz-result":"","aria-live":"polite"}),T=[],O=(a,o,u,z)=>{const H=e("button",{type:"button",class:u?c.primary:c.button,"data-action":a,onclick:z},o);return T.push(H),H},C=async(a,o)=>{if(E)return null;if(!g.value.trim())return D(t("CODE_EMPTY_CODE"),"error"),null;E=!0,T.forEach(u=>u.disabled=!0),l(o,e("p",{class:"text-sm text-muted-foreground","data-running":""},t("CODE_RUNNING")));try{return await G(`/code/play/${a}`,{method:"POST",body:{language:f,code:g.value,input:y.value},timeoutMs:12e4})}catch(u){return l(o,e("p",{class:"text-sm font-medium text-destructive","data-error":""},oe(u))),null}finally{E=!1,T.forEach(u=>u.disabled=!1)}},S=a=>Se("error",t("CODE_COMPILE_ERROR"),[Ee(a,{language:f,showLine:k}),U(a)],{"data-compile-error":""}),k=ke(g),$=async()=>{l(b);const a=y.value,o=await C("run",N);if(!o)return;if(o.compileError!==null)return l(N,L(o.notes),S(o.compileError));const u=o.run,z=u.status==="ok"?"none":"error";l(N,L(o.notes),e("p",{class:`text-sm font-semibold cr-text-${z}`,"data-run-status":u.status},`${t(`CODE_STATUS_${u.status==="ok"?"FINISHED":u.status.toUpperCase()}`)} · ${u.timeMs} ms`),ve(u,{language:f,showLine:k}),e("div",null,e("p",{class:c.hint},t("CODE_OUTPUT")),U(u.stdout,"data-run-output")),Te(a,u.stdout,u.input,u.status),u.stderr?e("div",null,e("p",{class:c.hint},t("CODE_STDERR")),U(u.stderr)):null)},K=async()=>{l(N);const a=g.value,o=y.value,u=await C("visualize",b);if(u){if(u.compileError!==null||!u.viz)return l(b,L(u.notes),S(u.compileError??""));l(b,L(u.notes),Oe(u.viz,u.run,{showLine:k,code:a,input:o})),b.scrollIntoView({behavior:"smooth",block:"nearest"})}},X=async()=>{l(N);const a=await C("uml",b);if(a){if(a.compileError!==null||!a.uml)return l(b,L(a.notes),S(a.compileError??""));l(b,Ce(a.uml,{code:g.value,fileName:"playground-classes",showLine:k})),b.scrollIntoView({behavior:"smooth",block:"nearest"})}},j=async()=>{const a=`${location.origin}${location.pathname}#/play?s=${await We({language:f,code:g.value,input:y.value})}`;try{await navigator.clipboard.writeText(a),D(a.length>Xe?t("PLAY_SHARE_LONG",{n:a.length}):t("PLAY_SHARE_DONE"))}catch{window.prompt(t("PLAY_SHARE"),a)}},B=O("run",t("CODE_RUN"),!0,()=>{$()}),V=O("visualize",t("VIZ_BUTTON"),!1,()=>{K()}),v=O("uml",t("UML_BUTTON"),!1,()=>{X()}),P=e("span",{class:"text-xs text-muted-foreground","data-language-note":""}),Q=()=>{V.style.display=ie.has(f)?"":"none",v.style.display=_e.has(f)?"":"none",P.textContent=t(`CODE_NOTE_${f.toUpperCase()}`)},W=be(re.map(a=>({value:a,label:ee[a]})),f,a=>A(a)),A=(a,o)=>{f=a,w(ne,a),W.value=a,g.value=o??m(a),o!==void 0&&w(Z(a),o),Q(),l(N),l(b)};Q();const R=e("select",{class:`${c.input} w-auto`,"data-play-examples":"","aria-label":t("PLAY_EXAMPLES")},e("option",{value:""},t("PLAY_EXAMPLES")),re.map(a=>e("optgroup",{label:ee[a]},te.filter(o=>o.language===a).map(o=>e("option",{value:o.id},t(Ke(o.id)))))));R.addEventListener("change",()=>{const a=te.find(u=>u.id===R.value);if(R.value="",!a)return;const o=m(a.language);o.trim()&&o!==ge[a.language]&&!te.some(u=>u.code===o)&&!window.confirm(t("PLAY_EXAMPLE_REPLACE"))||(A(a.language,a.code),y.value=a.input,w(Y,a.input))});const _=e("div",{class:"rounded-xl border border-border bg-muted/40 p-3 flex flex-wrap items-center justify-between gap-3","data-play-shared":""},e("p",{class:"text-sm text-foreground"},t("PLAY_SHARED_OPENED")),e("button",{type:"button",class:c.small,"data-action":"play-restore",onclick:()=>{r&&(A(r.language,r.code),y.value=r.input,w(Y,r.input),r=null,_.style.display="none")}},t("PLAY_SHARED_RESTORE")));_.style.display=d?"":"none",d&&history.replaceState(null,"","#/play"),g.addEventListener("keydown",a=>{a.key==="Enter"&&(a.ctrlKey||a.metaKey)&&(a.preventDefault(),$())}),l(s,e("div",{class:"max-w-5xl mx-auto space-y-5","data-page":"playground"},e("a",{class:c.link,href:"#/"},`← ${t("CODE_ALL_PROBLEMS")}`),e("div",{class:"space-y-1"},e("h1",{class:"text-2xl font-bold text-foreground"},t("PLAY_TITLE")),e("p",{class:"text-sm text-muted-foreground"},t("PLAY_TEXT"))),_,e("div",{class:`${c.card} overflow-hidden`},e("div",{class:"flex flex-wrap items-center gap-3 border-b border-border bg-muted px-3 py-2"},e("div",{class:"w-36"},W),R,P,e("span",{class:"flex-1"}),e("button",{type:"button",class:c.small,"data-action":"play-share",title:t("PLAY_SHARE_HINT"),onclick:()=>{j()}},t("PLAY_SHARE"))),ce(g)),e("div",null,e("p",{class:c.hint},t("CODE_CUSTOM_INPUT")),y),h?e("div",{class:"space-y-2"},e("div",{class:"flex flex-wrap items-center gap-3"},B,V,v,Le(()=>g.value,()=>f),e("span",{class:"text-xs text-muted-foreground"},t("PLAY_LIMITS"))),Ne()):e("div",{class:"rounded-xl border border-border bg-muted p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("PLAY_LOGIN_HINT")),e("button",{type:"button",class:c.primary,"data-action":"login",onclick:async()=>{await he()||D(t("ACCOUNT_UNAVAILABLE"),"error")}},t("ACCOUNT_LOGIN_DISCORD"))),N,b))}Be(!0);const M=document.getElementById("code-root"),et={easy:"border-success/40 text-success",medium:"border-warning/40 text-foreground",hard:"border-destructive/40 text-destructive"},De=s=>e("span",{class:`${c.badge} ${et[s]??""}`},t(`CODE_DIFFICULTY_${s.toUpperCase()}`));function je(s,n,...h){return e("div",{class:`${c.card} p-8 text-center space-y-3 max-w-xl mx-auto`},e("h2",{class:"text-xl font-semibold text-foreground"},s),e("p",{class:"text-sm text-muted-foreground"},n),h.length?e("div",{class:"flex justify-center gap-2 pt-2"},h):null)}const ue=()=>e("button",{type:"button",class:c.primary,"data-action":"login",onclick:async()=>{await he()||D(t("ACCOUNT_UNAVAILABLE"),"error")}},t("ACCOUNT_LOGIN_DISCORD"));async function tt(){const[{problems:s},n]=await Promise.all([ye("/code/problems"),F()?G("/code/me").catch(()=>null):Promise.resolve(null)]),h=new Set(n?.solved??[]),d=new Set(n?.tried??[]),f=[...new Set(s.map(r=>r.courseId))].sort((r,m)=>J(r).localeCompare(J(m))),E=r=>e("li",null,e("a",{href:`#/p/${r.key}`,class:`${c.card} p-4 flex flex-wrap items-center gap-3 hover:bg-muted/40 transition-colors`,"data-problem":r.key,"data-solved":String(h.has(r.key))},e("span",{class:`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${h.has(r.key)?"bg-success text-success-foreground":d.has(r.key)?"border-2 border-warning text-foreground":"border border-border text-muted-foreground"}`,title:h.has(r.key)?t("CODE_SOLVED"):d.has(r.key)?t("CODE_TRIED"):""},h.has(r.key)?"✓":d.has(r.key)?"…":""),e("span",{class:"flex-1 min-w-[10rem]"},e("span",{class:"block font-semibold text-foreground"},se(r.title,r.defaultLanguage)),e("span",{class:"block text-sm text-muted-foreground"},[xe(r.courseId,r.topicId)??r.topic,r.allowed.map(m=>ee[m]).join(", "),r.author?t("SELECTION_BY_AUTHOR",{name:r.author}):null].filter(Boolean).join(" · "))),De(r.difficulty)));l(M,e("div",{class:"flex flex-wrap items-end justify-between gap-3"},e("div",null,e("h1",{class:"text-2xl font-bold text-foreground"},t("CODE_TITLE")),e("p",{class:"text-sm text-muted-foreground mt-1"},t("CODE_SUBTITLE"))),e("div",{class:"flex flex-wrap gap-2"},e("a",{class:c.button,href:"#/play","data-action":"playground"},t("PLAY_TITLE")),e("a",{class:c.button,href:"#/r","data-action":"r-console"},t("R_CONSOLE")),e("a",{class:c.button,href:"./creator.html","data-action":"write"},t("CODE_WRITE_PROBLEM")))),F()?null:e("div",{class:"rounded-xl border border-border bg-muted/40 p-4 mt-6 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("CODE_LOGIN_HINT")),ue()),s.length===0?e("div",{class:"pt-8"},je(t("CODE_EMPTY_TITLE"),t("CODE_EMPTY_TEXT"))):f.map(r=>{const m=s.filter(g=>g.courseId===r);return e("section",{class:"pt-8","data-course":r},e("h2",{class:c.heading},`${J(r)} `,e("span",{class:"text-sm font-normal text-muted-foreground"},t("CODE_SOLVED_OF",{solved:m.filter(g=>h.has(g.key)).length,total:m.length}))),e("ul",{class:"space-y-2 pt-3"},m.map(E)))}))}async function nt(s){const n=await ye(`/code/problems/${encodeURIComponent(s)}`),h=F(),d=h?(await G(`/code/problems/${s}/solution`).catch(()=>({solution:null}))).solution:null,f=n.defaultLanguage??"en",E=i=>`seishub-code:${s}:${i}`,r=i=>{try{return localStorage.getItem(E(i))}catch{return null}};let m=d&&n.allowed.includes(d.language)?d.language:n.allowed[0],g=d?.solved??!1,y=!1;const N=i=>r(i)??(d?.language===i?d.code:n.starter?.[i]??""),b=le(N(m),i=>{try{localStorage.setItem(E(m),i)}catch{}}),T=e("textarea",{class:`${c.textarea} ${c.mono}`,rows:3,spellcheck:"false","data-custom-input":"","aria-label":t("CODE_CUSTOM_INPUT"),value:n.examples[0]?.input??""}),O=Ge(n,T),C=e("div",{class:"space-y-3","data-results":"","aria-live":"polite"}),S=e("div",{class:"space-y-2","data-run-result":"","aria-live":"polite"}),k=e("span",{class:`${c.badge} cr-badge-pass`,"data-solved-badge":""},`✓ ${t("CODE_SOLVED")}`),$=()=>k.style.display=g?"":"none";$();const K=[],X=(i,x,p)=>{y=i,K.forEach(I=>I.disabled=i),i&&l(x,e("p",{class:"text-sm text-muted-foreground","data-running":""},t("CODE_RUNNING")))},j=async(i,x,p)=>{if(y)return null;if(!b.value.trim())return D(t("CODE_EMPTY_CODE"),"error"),null;X(!0,p);try{return await G(`/code/problems/${s}/${i}`,{method:"POST",body:{language:m,code:b.value,...x},timeoutMs:12e4})}catch(I){return l(p,e("p",{class:"text-sm font-medium text-destructive","data-error":""},oe(I))),null}finally{X(!1,p)}},B=()=>({language:m,showLine:A}),V=i=>Se("error",t("CODE_COMPILE_ERROR"),[Ee(i,B()),U(i)],{"data-compile-error":""}),v=n.checks,P=async()=>{const i=v?"":T.value,x=await j("run",{input:i,...v?{}:O.body()},S);if(!x)return;if(l(o),x.r)return l(S,we(x.r));if(x.compileError!==null)return l(S,L(x.notes),V(x.compileError));const p=x.run,I=p.status==="ok"?"none":"error";l(S,L(x.notes),e("p",{class:`text-sm font-semibold cr-text-${I}`,"data-run-status":p.status},`${t(`CODE_STATUS_${p.status==="ok"?"FINISHED":p.status.toUpperCase()}`)} · ${p.timeMs} ms`),ve(p,B()),e("div",null,e("p",{class:c.hint},t("CODE_OUTPUT")),U(p.stdout,"data-run-output")),Te(i,p.stdout,p.input,p.status),p.stderr?e("div",null,e("p",{class:c.hint},t("CODE_STDERR")),U(p.stderr)):null)},Q=async()=>{v&&l(S);const i=await j("check",{},C);i&&(i.solved&&(g=!0,$()),l(C,L(i.notes),...Fe(i,v,f,B())),C.scrollIntoView({behavior:"smooth",block:"nearest"}))},W=async()=>{l(S);const i=b.value,x=T.value,p=await j("visualize",{input:x,...O.body()},o);if(p){if(p.compileError!==null||!p.viz)return l(o,L(p.notes),V(p.compileError??""));l(o,L(p.notes),Oe(p.viz,p.run,{showLine:A,code:i,input:x})),o.scrollIntoView({behavior:"smooth",block:"nearest"})}},A=ke(b),R=async()=>{l(S);const i=await j("uml",{},o);if(i){if(i.compileError!==null||!i.uml)return l(o,L(i.notes),V(i.compileError??""));l(o,Ce(i.uml,{code:b.value,fileName:`${n.key}-classes`,showLine:A})),o.scrollIntoView({behavior:"smooth",block:"nearest"})}},_=(i,x,p,I)=>{const pe=e("button",{type:"button",class:p?c.primary:c.button,"data-action":i,onclick:I},x);return K.push(pe),pe},a=e("span",{class:"text-xs text-muted-foreground","data-language-note":""},t(`CODE_NOTE_${m.toUpperCase()}`)),o=e("div",{class:"space-y-3","data-viz-result":"","aria-live":"polite"}),u=_("uml",t("UML_BUTTON"),!1,()=>{R()}),z=e("div",{class:"space-y-2","data-viz-tools":""},e("div",{class:"flex flex-wrap items-center gap-3"},_("visualize",t("VIZ_BUTTON"),!1,()=>{W()}),u,Le(()=>b.value,()=>m),e("span",{class:"text-xs text-muted-foreground"},t("VIZ_HINT"))),Ne()),H=e("span",{class:"text-muted-foreground font-normal","data-viz-summary":""},` · ${t("VIZ_BUTTON")}`),de=()=>{z.style.display=ie.has(m)?"":"none",H.style.display=ie.has(m)?"":"none",u.style.display=_e.has(m)?"":"none"};de();const Re=Pe(se(n.statement,f),n.statementFormat);l(M,e("div",{class:"max-w-5xl mx-auto space-y-5"},e("a",{class:c.link,href:"#/"},`← ${t("CODE_ALL_PROBLEMS")}`),e("div",{class:"space-y-1"},e("div",{class:"flex flex-wrap items-center gap-3"},e("h1",{class:"text-2xl font-bold text-foreground"},se(n.title,f)),De(n.difficulty),k),e("p",{class:"text-sm text-muted-foreground"},[J(n.courseId),xe(n.courseId,n.topicId)??n.topic,n.author?t("SELECTION_BY_AUTHOR",{name:n.author}):null].filter(Boolean).join(" · "))),e("section",{class:`${c.card} p-5 space-y-4`,"data-section":"task"},Re,v?e("div",{class:"space-y-2","data-section":"checks"},e("p",{class:"text-sm font-semibold text-foreground"},t("R_WHAT_IS_CHECKED")),He(v,f)):Ye(n.examples),qe(n.files),e("p",{class:"text-xs text-muted-foreground"},v?t("R_LIMITS",{ms:n.timeLimitMs,mb:n.memoryLimitMb}):t("CODE_LIMITS",{ms:n.timeLimitMs,mb:n.memoryLimitMb,tests:n.testCount,hidden:n.testCount-n.examples.length}))),e("section",{class:"space-y-3","data-section":"answer"},e("div",{class:`${c.card} overflow-hidden`},e("div",{class:"flex flex-wrap items-center gap-3 border-b border-border bg-muted px-3 py-2"},e("span",{class:"text-sm font-semibold text-foreground"},t("CODE_ANSWER")),e("div",{class:"w-36"},be(n.allowed.map(i=>({value:i,label:ee[i]})),m,i=>{m=i,b.value=N(i),a.textContent=t(`CODE_NOTE_${i.toUpperCase()}`),de(),l(o)})),a),ce(b)),h?e("div",{class:"flex flex-wrap items-center gap-3"},_("check",t("CODE_CHECK"),!0,()=>{Q()}),v?_("run",t("R_RUN"),!1,()=>{P()}):null,e("span",{class:"text-xs text-muted-foreground"},t(v?"R_SOLVE_RULE":"CODE_SOLVE_RULE"))):e("div",{class:"rounded-xl border border-border bg-muted p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("CODE_LOGIN_HINT")),ue()),C,v?S:null,h&&!v?e("details",{class:`${c.card} px-4 py-3`,"data-section":"try"},e("summary",{class:"cursor-pointer text-sm font-medium text-foreground select-none"},t("CODE_TRY_INPUT"),H),e("div",{class:"space-y-3 pt-3"},e("div",null,e("div",{class:"flex flex-wrap items-center gap-2 mb-1"},e("p",{class:`${c.hint} mt-0`},t("CODE_CUSTOM_INPUT")),O.chips),T),O.extra,e("div",{class:"flex flex-wrap items-center gap-3"},_("run",t("CODE_RUN"),!1,()=>{P()}),e("span",{class:"text-xs text-muted-foreground"},t("CODE_RUN_HINT"))),S,z,o)):null)))}const ae="seishub-r-console",at=`# Write R code and press Run (or Ctrl+Enter).
# Plots appear below the output.
x <- c(2.6, 4, 5, 6.7, 3.34)
mean(x)
sd(x)
hist(rnorm(100))
`;function q(s,n){try{if(n===void 0)return localStorage.getItem(s);n===null?localStorage.removeItem(s):localStorage.setItem(s,n)}catch{}return null}async function st(){const s=F(),n=q(me);n!==null&&q(me,null);const h=n??q(ae)??at;n!==null&&q(ae,n);const d=le(h,g=>q(ae,g),"min-h-[22rem]"),f=e("div",{class:"space-y-2","data-run-result":"","aria-live":"polite"});let E=!1;const r=e("button",{type:"button",class:c.primary,"data-action":"run"},t("R_RUN")),m=async()=>{if(!E){if(!d.value.trim())return void D(t("CODE_EMPTY_CODE"),"error");E=!0,r.disabled=!0,l(f,e("p",{class:"text-sm text-muted-foreground","data-running":""},t("CODE_RUNNING")));try{l(f,we(await G("/code/r/run",{method:"POST",body:{code:d.value},timeoutMs:6e4})))}catch(g){l(f,e("p",{class:"text-sm font-medium text-destructive","data-error":""},oe(g)))}finally{E=!1,r.disabled=!1}}};r.onclick=()=>{m()},d.addEventListener("keydown",g=>{g.key==="Enter"&&(g.ctrlKey||g.metaKey)&&(g.preventDefault(),m())}),l(M,e("div",{class:"max-w-5xl mx-auto space-y-5","data-page":"r-console"},e("a",{class:c.link,href:"#/"},`← ${t("CODE_ALL_PROBLEMS")}`),e("div",{class:"space-y-1"},e("h1",{class:"text-2xl font-bold text-foreground"},t("R_CONSOLE")),e("p",{class:"text-sm text-muted-foreground"},t("R_CONSOLE_TEXT"))),e("div",{class:`${c.card} overflow-hidden`},e("div",{class:"flex flex-wrap items-center gap-3 border-b border-border bg-muted px-3 py-2"},e("span",{class:"text-sm font-semibold text-foreground"},"R"),e("span",{class:"text-xs text-muted-foreground"},t("CODE_NOTE_R"))),ce(d)),s?e("div",{class:"flex flex-wrap items-center gap-3"},r,e("span",{class:"text-xs text-muted-foreground"},t("R_CONSOLE_LIMITS"))):e("div",{class:"rounded-xl border border-border bg-muted p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("R_LOGIN_HINT")),ue()),f))}async function Ve(){const s=location.hash.replace(/^#\/?/,"");l(M,e("p",{class:"text-sm text-muted-foreground py-10 text-center"},t("CREATOR_LOADING")));try{const n=s.match(/^p\/([a-z0-9-]{1,80})$/);n?await nt(n[1]):s==="r"?await st():s==="play"||s.startsWith("play?")?await Je(M,s.slice(5)):await tt()}catch(n){const h=n instanceof Me&&n.status===404;l(M,je(h?t("CODE_NOT_FOUND"):t("CREATOR_LOAD_FAILED"),h?t("CODE_NOT_FOUND_TEXT"):t("ACCOUNT_UNAVAILABLE"),e("a",{class:c.button,href:"#/"},t("CODE_ALL_PROBLEMS"))))}window.scrollTo(0,0)}await ze;await Ue();window.addEventListener("hashchange",()=>{Ve()});Ve();$e("view",{page:"code"});
