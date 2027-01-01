import{e as $,b as V,t,h as e,c,s as we,m as l,l as ve,i as J,j as He,k as Ye,A as Ge}from"./accountUi-DSFpkebf.js";import{t as Ke}from"./analytics-DYp0BBhY.js";import{c as ae}from"./courseNameById-CepqAPME.js";import{t as Se}from"./Courses-CHNKZcPc.js";import{u as qe,a as Fe}from"./universities-Cag6SlAl.js";import{s as Je}from"./htmlGuard-mm2PEN0G.js";import{C as ce,p as M,r as Ee,e as ue,b as _e,c as Le,a as Ne,s as We,t as oe,f as Xe,g as Qe,h as Ze,R as he,i as Te,j as et}from"./rView-BnSBJP50.js";import{c as de,a as Oe,f as pe,V as Ce,b as ke,v as Ae,U as Ie,j as L,i as De,d as je,u as Ve,l as ze,r as tt}from"./runAround-BBw-V2nF.js";import"./markdown-D-VPar6v.js";const se=[{id:"bst-node",language:"java",input:"",code:`import java.util.*;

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
`},{id:"ai-search",language:"python-ai",input:"",code:`from searching_framework import *


class Warehouse(Problem):
    """A robot goes from S to G; # are shelves."""

    def __init__(self, rows):
        self.rows = rows
        find = lambda c: next((x, y) for y, row in enumerate(rows) for x, cell in enumerate(row) if cell == c)
        super().__init__(find("S"), find("G"))

    def successor(self, state):
        x, y = state
        moves = {}
        for name, dx, dy in (("right", 1, 0), ("left", -1, 0), ("down", 0, 1), ("up", 0, -1)):
            nx, ny = x + dx, y + dy
            if 0 <= ny < len(self.rows) and 0 <= nx < len(self.rows[0]) and self.rows[ny][nx] != "#":
                moves[name] = (nx, ny)
        return moves

    def actions(self, state):
        return self.successor(state).keys()

    def result(self, state, action):
        return self.successor(state)[action]

    def h(self, node):
        x, y = node.state
        gx, gy = self.goal
        return abs(x - gx) + abs(y - gy)


rows = ["S..#.",
        ".#...",
        ".#.#.",
        "...#G"]
warehouse = Warehouse(rows)

# The same problem three times: pick a search in the chips and compare how many nodes each one takes out.
for search in (breadth_first_graph_search, depth_first_graph_search, astar_search):
    path = search(warehouse)
    print(search.__name__, len(path.solution()), path.solution())
`},{id:"ai-heuristic",language:"python-ai",input:"",code:`from searching_framework import Problem, astar_search

ROADS = {
    "A": {"B": 2, "C": 5}, "B": {"D": 7, "C": 2}, "C": {"D": 2}, "D": {"E": 3}, "E": {},
}
# Is this heuristic admissible? A* doesn't find the cheapest way here. Visualize says where it goes wrong.
H = {"A": 7, "B": 5, "C": 12, "D": 3, "E": 0}


class Map(Problem):
    def successor(self, state):
        return {"to " + city: city for city in ROADS[state]}

    def actions(self, state):
        return self.successor(state).keys()

    def result(self, state, action):
        return self.successor(state)[action]

    def path_cost(self, cost, state1, action, state2):
        return cost + ROADS[state1][state2]

    def h(self, node):
        return H[node.state]


end = astar_search(Map("A", "E"))
print([node.state for node in end.path()], end.path_cost)
`},{id:"ai-csp",language:"python-ai",input:"",code:`from constraint import *

# Three talks, each in its own hour; John's comes before Jane's, and the big hall is free from 11.
problem = Problem(BacktrackingSolver())
problem.addVariables(["John", "Jane", "Kate"], [9, 10, 11, 12])
problem.addVariable("Kate's hall", ["small", "big"])


def before(john, jane):
    return john < jane


def big_hall(hour, hall):
    return hall == "small" or hour >= 11


def not_small(hall):
    return hall != "small"


problem.addConstraint(AllDifferentConstraint(), ["John", "Jane", "Kate"])
problem.addConstraint(before, ["John", "Jane"])
problem.addConstraint(big_hall, ["Kate", "Kate's hall"])
problem.addConstraint(not_small, ["Kate's hall"])
print(problem.getSolution())
`},{id:"ai-tree",language:"python-ai",input:"",code:`from sklearn.preprocessing import OrdinalEncoder
from sklearn.tree import DecisionTreeClassifier

# weather, temperature, wind, did they play outside?
data = [
    ["sunny", "hot", "weak", "no"], ["sunny", "hot", "strong", "no"], ["cloudy", "hot", "weak", "yes"],
    ["rain", "mild", "weak", "yes"], ["rain", "cool", "weak", "yes"], ["rain", "cool", "strong", "no"],
    ["cloudy", "cool", "strong", "yes"], ["sunny", "mild", "weak", "no"], ["sunny", "cool", "weak", "yes"],
    ["rain", "mild", "strong", "no"], ["cloudy", "mild", "strong", "yes"], ["sunny", "mild", "strong", "yes"],
]
encoder = OrdinalEncoder()
encoder.fit([row[:-1] for row in data])

# Something is wrong with this split: Visualize points at it.
train, test = data[:9], data[6:]
model = DecisionTreeClassifier(criterion="entropy", random_state=0)
model.fit(encoder.transform([row[:-1] for row in train]), [row[-1] for row in train])

guesses = model.predict(encoder.transform([row[:-1] for row in test]))
right = sum(guess == row[-1] for guess, row in zip(guesses, test))
print("accuracy:", right / len(test))
`},{id:"ai-genetic",language:"python-ai",input:"",code:`import pygad

# The best things to carry in a bag of 20 kg.
weights = [4, 7, 1, 3, 6, 5, 9, 2]
values = [10, 13, 3, 7, 12, 8, 15, 4]


def fitness(ga, solution, index):
    weight = sum(w * x for w, x in zip(weights, solution))
    return float(sum(v * x for v, x in zip(values, solution))) if weight <= 20 else 0.0


ga = pygad.GA(num_generations=40, num_parents_mating=4, fitness_func=fitness, sol_per_pop=12, num_genes=8,
              gene_space=[0, 1], gene_type=int, random_seed=2)
ga.run()
solution, best, _ = ga.best_solution()
print([int(x) for x in solution], best)
`}],nt=s=>`PLAY_EX_${s.toUpperCase().replace(/-/g,"_")}`,le=["java","python","cpp","c","bash","python-ai"],te=s=>s==="python-ai"?{language:"python",environment:"ml"}:{language:s},be=s=>s==="python-ai"?"Python (AI)":ce[s],re="seishub-play-language",ne=s=>`seishub-play:${s}`,q="seishub-play-input",at=2e3,ye={java:`import java.util.*;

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
`,"python-ai":`from searching_framework import Problem, breadth_first_graph_search


class Jugs(Problem):
    """Two jugs (5 and 3 litres): get exactly 4 litres in the first one."""

    def successor(self, state):
        a, b = state
        pour_ab, pour_ba = min(a, 3 - b), min(b, 5 - a)
        return {
            "fill 5": (5, b), "fill 3": (a, 3), "empty 5": (0, b), "empty 3": (a, 0),
            "5 to 3": (a - pour_ab, b + pour_ab), "3 to 5": (a + pour_ba, b - pour_ba),
        }

    def actions(self, state):
        return self.successor(state).keys()

    def result(self, state, action):
        return self.successor(state)[action]

    def goal_test(self, state):
        return state[0] == 4


print(breadth_first_graph_search(Jugs((0, 0))).solution())
`};function _(s,a){try{if(a===void 0)return localStorage.getItem(s);localStorage.setItem(s,a)}catch{}return null}const Re=s=>le.includes(s),xe=s=>btoa(String.fromCharCode(...s)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),st=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),a=>a.charCodeAt(0));async function Pe(s,a){return new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(a)).arrayBuffer())}async function rt(s){const a=new TextEncoder().encode(JSON.stringify({l:s.language,c:s.code,i:s.input||void 0}));return typeof CompressionStream=="function"?`z${xe(await Pe(a,new CompressionStream("deflate-raw")))}`:`j${xe(a)}`}async function it(s){try{const a=st(s.slice(1)),h=s[0]==="z"?await Pe(a,new DecompressionStream("deflate-raw")):s[0]==="j"?a:null;if(!h)return null;const d=JSON.parse(new TextDecoder().decode(h));return!Re(d.l)||typeof d.c!="string"?null:{language:d.l,code:d.c,input:typeof d.i=="string"?d.i:""}}catch{return null}}async function ot(s,a){const h=$(),d=await(async()=>{const n=new URLSearchParams(a).get("s");return n?it(n):null})();new URLSearchParams(a).get("s")&&!d&&V(t("PLAY_SHARE_BROKEN"),"error");let p=d?.language??(Re(_(re))?_(re):"java"),E=!1,x=null;const b=n=>_(ne(n))??ye[n];d&&(x={language:p,code:b(d.language),input:_(q)??""},x.language=d.language);const g=de(d?.code??b(p),n=>{_(ne(p),n),D.style.display="none",x=null},"min-h-[26rem]"),i=e("textarea",{class:`${c.textarea} ${c.mono}`,rows:3,spellcheck:"false","data-custom-input":"","aria-label":t("CODE_CUSTOM_INPUT"),value:d?.input??_(q)??""});i.addEventListener("input",()=>_(q,i.value)),d&&_(ne(d.language),d.code);const y=e("div",{class:"space-y-2","data-run-result":"","aria-live":"polite"}),f=e("div",{class:"space-y-3","data-viz-result":"","aria-live":"polite"}),T=[],O=(n,o,u,B)=>{const K=e("button",{type:"button",class:u?c.primary:c.button,"data-action":n,onclick:B},o);return T.push(K),K},C=async(n,o)=>{if(E)return null;if(!g.value.trim())return V(t("CODE_EMPTY_CODE"),"error"),null;E=!0,T.forEach(u=>u.disabled=!0),l(o,e("p",{class:"text-sm text-muted-foreground","data-running":""},t("CODE_RUNNING")));try{return await J(`/code/play/${n}`,{method:"POST",body:{...te(p),code:g.value,input:i.value},timeoutMs:12e4})}catch(u){return l(o,e("p",{class:"text-sm font-medium text-destructive","data-error":""},ue(u))),null}finally{E=!1,T.forEach(u=>u.disabled=!1)}},S=n=>_e("error",t("CODE_COMPILE_ERROR"),[Le(n,{language:te(p).language,showLine:A}),M(n)],{"data-compile-error":""}),A=ze(g),H=async()=>{l(f);const n=i.value,o=await C("run",y);if(!o)return;if(o.compileError!==null)return l(y,L(o.notes),S(o.compileError));const u=o.run,B=u.status==="ok"?"none":"error";l(y,L(o.notes),e("p",{class:`text-sm font-semibold cr-text-${B}`,"data-run-status":u.status},`${t(`CODE_STATUS_${u.status==="ok"?"FINISHED":u.status.toUpperCase()}`)} · ${u.timeMs} ms`),Ee(u,{language:te(p).language,showLine:A}),e("div",null,e("p",{class:c.hint},t("CODE_OUTPUT")),M(u.stdout,"data-run-output")),De(n,u.stdout,u.input,u.status),u.stderr?e("div",null,e("p",{class:c.hint},t("CODE_STDERR")),M(u.stderr)):null)},W=async()=>{l(y);const n=g.value,o=i.value,u=await C("visualize",f);if(u){if(u.compileError!==null||!u.viz)return l(f,L(u.notes),S(u.compileError??""));l(f,L(u.notes),je(u.viz,u.run,{showLine:A,code:n,input:o,ai:p==="python-ai"})),f.scrollIntoView({behavior:"smooth",block:"nearest"})}},X=async()=>{l(y);const n=await C("uml",f);if(n){if(n.compileError!==null||!n.uml)return l(f,L(n.notes),S(n.compileError??""));l(f,Ve(n.uml,{code:g.value,fileName:"playground-classes",showLine:A})),f.scrollIntoView({behavior:"smooth",block:"nearest"})}},z=async()=>{const n=`${location.origin}${location.pathname}#/play?s=${await rt({language:p,code:g.value,input:i.value})}`;try{await navigator.clipboard.writeText(n),V(n.length>at?t("PLAY_SHARE_LONG",{n:n.length}):t("PLAY_SHARE_DONE"))}catch{window.prompt(t("PLAY_SHARE"),n)}},Y=O("run",t("CODE_RUN"),!0,()=>{H()}),R=O("visualize",t("VIZ_BUTTON"),!1,()=>{W()}),v=O("uml",t("UML_BUTTON"),!1,()=>{X()}),G=Oe(()=>g.value,()=>te(p).language),Q=e("div"),Z=e("span",{class:"text-xs text-muted-foreground","data-play-limits":""}),P=e("span",{class:"text-xs text-muted-foreground","data-language-note":""}),ee=()=>{const n=p==="python-ai";R.style.display=n||Ce.has(p)?"":"none",G.style.display=n?"none":"",Q.replaceChildren(n?ke():Ae()),Z.textContent=t(n?"PLAY_LIMITS_AI":"PLAY_LIMITS"),v.style.display=Ie.has(p)?"":"none",P.textContent=t(n?"PLAY_NOTE_PYTHON_AI":`CODE_NOTE_${p.toUpperCase()}`)},k=we(le.map(n=>({value:n,label:be(n)})),p,n=>N(n)),N=(n,o)=>{p=n,_(re,n),k.value=n,g.value=o??b(n),o!==void 0&&_(ne(n),o),ee(),l(y),l(f)};ee();const I=e("select",{class:`${c.input} w-auto`,"data-play-examples":"","aria-label":t("PLAY_EXAMPLES")},e("option",{value:""},t("PLAY_EXAMPLES")),le.map(n=>e("optgroup",{label:be(n)},se.filter(o=>o.language===n).map(o=>e("option",{value:o.id},t(nt(o.id)))))));I.addEventListener("change",()=>{const n=se.find(u=>u.id===I.value);if(I.value="",!n)return;const o=b(n.language);o.trim()&&o!==ye[n.language]&&!se.some(u=>u.code===o)&&!window.confirm(t("PLAY_EXAMPLE_REPLACE"))||(N(n.language,n.code),i.value=n.input,_(q,n.input))});const D=e("div",{class:"rounded-xl border border-border bg-muted/40 p-3 flex flex-wrap items-center justify-between gap-3","data-play-shared":""},e("p",{class:"text-sm text-foreground"},t("PLAY_SHARED_OPENED")),e("button",{type:"button",class:c.small,"data-action":"play-restore",onclick:()=>{x&&(N(x.language,x.code),i.value=x.input,_(q,x.input),x=null,D.style.display="none")}},t("PLAY_SHARED_RESTORE")));D.style.display=d?"":"none",d&&history.replaceState(null,"","#/play"),g.addEventListener("keydown",n=>{n.key==="Enter"&&(n.ctrlKey||n.metaKey)&&(n.preventDefault(),H())}),l(s,e("div",{class:"max-w-5xl mx-auto space-y-5","data-page":"playground"},e("a",{class:c.link,href:"#/"},`← ${t("CODE_ALL_PROBLEMS")}`),e("div",{class:"space-y-1"},e("h1",{class:"text-2xl font-bold text-foreground"},t("PLAY_TITLE")),e("p",{class:"text-sm text-muted-foreground"},t("PLAY_TEXT"))),D,e("div",{class:`${c.card} overflow-hidden`},e("div",{class:"flex flex-wrap items-center gap-3 border-b border-border bg-muted px-3 py-2"},e("div",{class:"w-36"},k),I,P,e("span",{class:"flex-1"}),e("button",{type:"button",class:c.small,"data-action":"play-share",title:t("PLAY_SHARE_HINT"),onclick:()=>{z()}},t("PLAY_SHARE"))),pe(g)),e("div",null,e("p",{class:c.hint},t("CODE_CUSTOM_INPUT")),i),h?e("div",{class:"space-y-2"},e("div",{class:"flex flex-wrap items-center gap-3"},Y,R,v,G,Z),h.codeRunner===!1?e("p",{class:"text-sm text-foreground","data-banner":"no-runner"},t("CODE_NOT_ALLOWED")):null,Q):e("div",{class:"rounded-xl border border-border bg-muted p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("PLAY_LOGIN_HINT")),e("button",{type:"button",class:c.primary,"data-action":"login",onclick:async()=>{await ve()||V(t("ACCOUNT_UNAVAILABLE"),"error")}},t("ACCOUNT_LOGIN"))),y,f))}Je(!0);const U=document.getElementById("code-root"),lt={easy:"border-success/40 text-success",medium:"border-warning/40 text-foreground",hard:"border-destructive/40 text-destructive"},Be=s=>e("span",{class:`${c.badge} ${lt[s]??""}`},t(`CODE_DIFFICULTY_${s.toUpperCase()}`));function Me(s,a,...h){return e("div",{class:`${c.card} p-8 text-center space-y-3 max-w-xl mx-auto`},e("h2",{class:"text-xl font-semibold text-foreground"},s),e("p",{class:"text-sm text-muted-foreground"},a),h.length?e("div",{class:"flex justify-center gap-2 pt-2"},h):null)}const ct=(s="")=>$()?.codeRunner===!1?e("div",{class:`rounded-xl border border-border bg-muted/40 p-4 ${s}`,"data-banner":"no-runner"},e("p",{class:"text-sm text-foreground"},t("CODE_NOT_ALLOWED"))):null,me=()=>e("button",{type:"button",class:c.primary,"data-action":"login",onclick:async()=>{await ve()||V(t("ACCOUNT_UNAVAILABLE"),"error")}},t("ACCOUNT_LOGIN"));async function ut(){const[{problems:s},a]=await Promise.all([Ne("/code/problems"),$()?J("/code/me").catch(()=>null):Promise.resolve(null)]),h=new Set(a?.solved??[]),d=new Set(a?.tried??[]),p=[...new Set(s.map(i=>i.courseId))].sort((i,y)=>ae(i).localeCompare(ae(y))),E=i=>e("li",null,e("a",{href:`#/p/${i.key}`,class:`${c.card} p-4 flex flex-wrap items-center gap-3 hover:bg-muted/40 transition-colors`,"data-problem":i.key,"data-solved":String(h.has(i.key))},e("span",{class:`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${h.has(i.key)?"bg-success text-success-foreground":d.has(i.key)?"border-2 border-warning text-foreground":"border border-border text-muted-foreground"}`,title:h.has(i.key)?t("CODE_SOLVED"):d.has(i.key)?t("CODE_TRIED"):""},h.has(i.key)?"✓":d.has(i.key)?"…":""),e("span",{class:"flex-1 min-w-[10rem]"},e("span",{class:"block font-semibold text-foreground"},oe(i.title,i.defaultLanguage)),e("span",{class:"block text-sm text-muted-foreground"},[Se(i.courseId,i.topicId)??i.topic,i.allowed.map(y=>ce[y]).join(", "),i.author?t("SELECTION_BY_AUTHOR",{name:i.author}):null].filter(Boolean).join(" · "))),Be(i.difficulty))),x=i=>{const y=s.filter(f=>f.courseId===i);return e("section",{class:"pt-8","data-course":i},e("h2",{class:c.heading},`${ae(i)} `,e("span",{class:"text-sm font-normal text-muted-foreground"},t("CODE_SOLVED_OF",{solved:y.filter(f=>h.has(f.key)).length,total:y.length}))),e("ul",{class:"space-y-2 pt-3"},y.map(E)))},b=e("div",null),g=()=>{const i=qe(p),y=Fe(p,g),f=document.activeElement?.closest("[data-university]")?.dataset.university;l(b,y?e("div",{class:"pt-6"},y):null,p.filter(i).map(x)),f&&b.querySelector(`[data-university="${CSS.escape(f)}"]`)?.focus()};g(),l(U,e("div",{class:"flex flex-wrap items-end justify-between gap-3"},e("div",null,e("h1",{class:"text-2xl font-bold text-foreground"},t("CODE_TITLE")),e("p",{class:"text-sm text-muted-foreground mt-1"},t("CODE_SUBTITLE"))),e("div",{class:"flex flex-wrap gap-2"},e("a",{class:c.button,href:"#/play","data-action":"playground"},t("PLAY_TITLE")),e("a",{class:c.button,href:"#/r","data-action":"r-console"},t("R_CONSOLE")),e("a",{class:c.button,href:"./creator.html","data-action":"write"},t("CODE_WRITE_PROBLEM")))),$()?null:e("div",{class:"rounded-xl border border-border bg-muted/40 p-4 mt-6 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("CODE_LOGIN_HINT")),me()),ct("mt-6"),s.length===0?e("div",{class:"pt-8"},Me(t("CODE_EMPTY_TITLE"),t("CODE_EMPTY_TEXT"))):b)}async function dt(s){const a=await Ne(`/code/problems/${encodeURIComponent(s)}`),h=$(),d=h?(await J(`/code/problems/${s}/solution`).catch(()=>({solution:null}))).solution:null,p=a.defaultLanguage??"en",E=r=>`seishub-code:${s}:${r}`,x=r=>{try{return localStorage.getItem(E(r))}catch{return null}};let b=d&&a.allowed.includes(d.language)?d.language:a.allowed[0],g=d?.solved??!1,i=!1;const y=r=>x(r)??(d?.language===r?d.code:a.starter?.[r]??""),f=de(y(b),r=>{try{localStorage.setItem(E(b),r)}catch{}}),T=e("textarea",{class:`${c.textarea} ${c.mono}`,rows:3,spellcheck:"false","data-custom-input":"","aria-label":t("CODE_CUSTOM_INPUT"),value:a.examples[0]?.input??""}),O=tt(a,T),C=e("div",{class:"space-y-3","data-results":"","aria-live":"polite"}),S=e("div",{class:"space-y-2","data-run-result":"","aria-live":"polite"}),A=e("span",{class:`${c.badge} cr-badge-pass`,"data-solved-badge":""},`✓ ${t("CODE_SOLVED")}`),H=()=>A.style.display=g?"":"none";H();const W=[],X=(r,w,m)=>{i=r,W.forEach(j=>j.disabled=r),r&&l(w,e("p",{class:"text-sm text-muted-foreground","data-running":""},t("CODE_RUNNING")))},z=async(r,w,m)=>{if(i)return null;if(!f.value.trim())return V(t("CODE_EMPTY_CODE"),"error"),null;X(!0,m);try{return await J(`/code/problems/${s}/${r}`,{method:"POST",body:{language:b,code:f.value,...w},timeoutMs:12e4})}catch(j){return l(m,e("p",{class:"text-sm font-medium text-destructive","data-error":""},ue(j))),null}finally{X(!1,m)}},Y=()=>({language:b,showLine:P}),R=r=>_e("error",t("CODE_COMPILE_ERROR"),[Le(r,Y()),M(r)],{"data-compile-error":""}),v=a.checks,G=async()=>{const r=v?"":T.value,w=await z("run",{input:r,...v?{}:O.body()},S);if(!w)return;if(l(o),w.r)return l(S,Te(w.r));if(w.compileError!==null)return l(S,L(w.notes),R(w.compileError));const m=w.run,j=m.status==="ok"?"none":"error";l(S,L(w.notes),e("p",{class:`text-sm font-semibold cr-text-${j}`,"data-run-status":m.status},`${t(`CODE_STATUS_${m.status==="ok"?"FINISHED":m.status.toUpperCase()}`)} · ${m.timeMs} ms`),Ee(m,Y()),e("div",null,e("p",{class:c.hint},t("CODE_OUTPUT")),M(m.stdout,"data-run-output")),De(r,m.stdout,m.input,m.status),m.stderr?e("div",null,e("p",{class:c.hint},t("CODE_STDERR")),M(m.stderr)):null)},Q=async()=>{v&&l(S);const r=await z("check",{},C);r&&(r.solved&&(g=!0,H()),l(C,L(r.notes),...et(r,v,p,Y())),C.scrollIntoView({behavior:"smooth",block:"nearest"}))},Z=async()=>{l(S);const r=f.value,w=T.value,m=await z("visualize",{input:w,...O.body()},o);if(m){if(m.compileError!==null||!m.viz)return l(o,L(m.notes),R(m.compileError??""));l(o,L(m.notes),je(m.viz,m.run,{showLine:P,code:r,input:w,ai:N})),o.scrollIntoView({behavior:"smooth",block:"nearest"})}},P=ze(f),ee=async()=>{l(S);const r=await z("uml",{},o);if(r){if(r.compileError!==null||!r.uml)return l(o,L(r.notes),R(r.compileError??""));l(o,Ve(r.uml,{code:f.value,fileName:`${a.key}-classes`,showLine:P})),o.scrollIntoView({behavior:"smooth",block:"nearest"})}},k=(r,w,m,j)=>{const ge=e("button",{type:"button",class:m?c.primary:c.button,"data-action":r,onclick:j},w);return W.push(ge),ge},N=a.environment==="ml",I=r=>t(N?"CODE_NOTE_PYTHON_ML":`CODE_NOTE_${r.toUpperCase()}`),D=()=>Ce.has(b),n=e("span",{class:"text-xs text-muted-foreground","data-language-note":""},I(b)),o=e("div",{class:"space-y-3","data-viz-result":"","aria-live":"polite"}),u=k("uml",t("UML_BUTTON"),!1,()=>{ee()}),B=e("div",{class:"space-y-2","data-viz-tools":""},e("div",{class:"flex flex-wrap items-center gap-3"},k("visualize",t("VIZ_BUTTON"),!1,()=>{Z()}),u,N?null:Oe(()=>f.value,()=>b),e("span",{class:"text-xs text-muted-foreground"},t(N?"AI_HINT":"VIZ_HINT"))),N?ke():Ae()),K=e("span",{class:"text-muted-foreground font-normal","data-viz-summary":""},` · ${t("VIZ_BUTTON")}`),fe=()=>{B.style.display=D()?"":"none",K.style.display=D()?"":"none",u.style.display=!N&&Ie.has(b)?"":"none"};fe();const $e=We(oe(a.statement,p),a.statementFormat);l(U,e("div",{class:"max-w-5xl mx-auto space-y-5"},e("a",{class:c.link,href:"#/"},`← ${t("CODE_ALL_PROBLEMS")}`),e("div",{class:"space-y-1"},e("div",{class:"flex flex-wrap items-center gap-3"},e("h1",{class:"text-2xl font-bold text-foreground"},oe(a.title,p)),Be(a.difficulty),A),e("p",{class:"text-sm text-muted-foreground"},[ae(a.courseId),Se(a.courseId,a.topicId)??a.topic,a.author?t("SELECTION_BY_AUTHOR",{name:a.author}):null].filter(Boolean).join(" · "))),e("section",{class:`${c.card} p-5 space-y-4`,"data-section":"task"},$e,v?e("div",{class:"space-y-2","data-section":"checks"},e("p",{class:"text-sm font-semibold text-foreground"},t("R_WHAT_IS_CHECKED")),Xe(v,p)):Qe(a.examples),Ze(a.files),e("p",{class:"text-xs text-muted-foreground"},v?t("R_LIMITS",{ms:a.timeLimitMs,mb:a.memoryLimitMb}):t("CODE_LIMITS",{ms:a.timeLimitMs,mb:a.memoryLimitMb,tests:a.testCount,hidden:a.testCount-a.examples.length}))),e("section",{class:"space-y-3","data-section":"answer"},e("div",{class:`${c.card} overflow-hidden`},e("div",{class:"flex flex-wrap items-center gap-3 border-b border-border bg-muted px-3 py-2"},e("span",{class:"text-sm font-semibold text-foreground"},t("CODE_ANSWER")),e("div",{class:"w-36"},we(a.allowed.map(r=>({value:r,label:ce[r]})),b,r=>{b=r,f.value=y(r),n.textContent=I(r),fe(),l(o)})),n),pe(f)),h?e("div",{class:"flex flex-wrap items-center gap-3"},k("check",t("CODE_CHECK"),!0,()=>{Q()}),v?k("run",t("R_RUN"),!1,()=>{G()}):null,e("span",{class:"text-xs text-muted-foreground"},t(v?"R_SOLVE_RULE":"CODE_SOLVE_RULE"))):e("div",{class:"rounded-xl border border-border bg-muted p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("CODE_LOGIN_HINT")),me()),C,v?S:null,h&&!v?e("details",{class:`${c.card} px-4 py-3`,"data-section":"try"},e("summary",{class:"cursor-pointer text-sm font-medium text-foreground select-none"},t("CODE_TRY_INPUT"),K),e("div",{class:"space-y-3 pt-3"},e("div",null,e("div",{class:"flex flex-wrap items-center gap-2 mb-1"},e("p",{class:`${c.hint} mt-0`},t("CODE_CUSTOM_INPUT")),O.chips),T),O.extra,e("div",{class:"flex flex-wrap items-center gap-3"},k("run",t("CODE_RUN"),!1,()=>{G()}),e("span",{class:"text-xs text-muted-foreground"},t("CODE_RUN_HINT"))),S,B,o)):null)))}const ie="seishub-r-console",pt=`# Write R code and press Run (or Ctrl+Enter).
# Plots appear below the output.
x <- c(2.6, 4, 5, 6.7, 3.34)
mean(x)
sd(x)
hist(rnorm(100))
`;function F(s,a){try{if(a===void 0)return localStorage.getItem(s);a===null?localStorage.removeItem(s):localStorage.setItem(s,a)}catch{}return null}async function mt(){const s=$(),a=F(he);a!==null&&F(he,null);const h=a??F(ie)??pt;a!==null&&F(ie,a);const d=de(h,g=>F(ie,g),"min-h-[22rem]"),p=e("div",{class:"space-y-2","data-run-result":"","aria-live":"polite"});let E=!1;const x=e("button",{type:"button",class:c.primary,"data-action":"run"},t("R_RUN")),b=async()=>{if(!E){if(!d.value.trim())return void V(t("CODE_EMPTY_CODE"),"error");E=!0,x.disabled=!0,l(p,e("p",{class:"text-sm text-muted-foreground","data-running":""},t("CODE_RUNNING")));try{l(p,Te(await J("/code/r/run",{method:"POST",body:{code:d.value},timeoutMs:6e4})))}catch(g){l(p,e("p",{class:"text-sm font-medium text-destructive","data-error":""},ue(g)))}finally{E=!1,x.disabled=!1}}};x.onclick=()=>{b()},d.addEventListener("keydown",g=>{g.key==="Enter"&&(g.ctrlKey||g.metaKey)&&(g.preventDefault(),b())}),l(U,e("div",{class:"max-w-5xl mx-auto space-y-5","data-page":"r-console"},e("a",{class:c.link,href:"#/"},`← ${t("CODE_ALL_PROBLEMS")}`),e("div",{class:"space-y-1"},e("h1",{class:"text-2xl font-bold text-foreground"},t("R_CONSOLE")),e("p",{class:"text-sm text-muted-foreground"},t("R_CONSOLE_TEXT"))),e("div",{class:`${c.card} overflow-hidden`},e("div",{class:"flex flex-wrap items-center gap-3 border-b border-border bg-muted px-3 py-2"},e("span",{class:"text-sm font-semibold text-foreground"},"R"),e("span",{class:"text-xs text-muted-foreground"},t("CODE_NOTE_R"))),pe(d)),s?e("div",{class:"flex flex-wrap items-center gap-3"},x,e("span",{class:"text-xs text-muted-foreground"},t("R_CONSOLE_LIMITS"))):e("div",{class:"rounded-xl border border-border bg-muted p-4 flex flex-wrap items-center justify-between gap-3","data-banner":"login"},e("p",{class:"text-sm text-foreground"},t("R_LOGIN_HINT")),me()),p))}async function Ue(){const s=location.hash.replace(/^#\/?/,"");l(U,e("p",{class:"text-sm text-muted-foreground py-10 text-center"},t("CREATOR_LOADING")));try{const a=s.match(/^p\/([a-z0-9-]{1,80})$/);a?await dt(a[1]):s==="r"?await mt():s==="play"||s.startsWith("play?")?await ot(U,s.slice(5)):await ut()}catch(a){const h=a instanceof Ge&&a.status===404;l(U,Me(h?t("CODE_NOT_FOUND"):t("CREATOR_LOAD_FAILED"),h?t("CODE_NOT_FOUND_TEXT"):t("ACCOUNT_UNAVAILABLE"),e("a",{class:c.button,href:"#/"},t("CODE_ALL_PROBLEMS"))))}window.scrollTo(0,0)}await He;await Ye();window.addEventListener("hashchange",()=>{Ue()});Ue();Ke("view",{page:"code"});
