# Profit Maximization in the Textile Industry

Application of Linear Programming to Weekly Production Planning in a Garment Factory

Operations Research (1): Practical Exam Project

| Team member | ID | Department |
| --- | --- | --- |
| (name 1) |  |  |
| (name 2) |  |  |
| (name 3) |  |  |
| (name 4) |  |  |
| (name 5) |  |  |

## 1. Problem description

A medium-sized garment factory makes three products: shirts, trousers and jackets. Every week the manager has to decide how many pieces of each product to make. The manager cannot simply make whichever product has the biggest profit, because fabric and working hours in each section are limited and all three products share them.

A jacket gives the highest profit per piece, but it also uses the most fabric and sewing time. A shirt earns less, but it is cheap to make. So the question is how to mix the three products so that total weekly profit is as large as possible without using more than the factory has.

The four limited resources are:

- Fabric: 2,400 meters per week.
- Cutting section: 500 working hours per week.
- Sewing section: 1,000 working hours per week.
- Packaging section: 300 working hours per week.

The goal is to find the weekly quantity of each product that gives the maximum total profit.

Assumptions: the numbers in this project are realistic estimates we chose for a mid-size factory. They are not taken from a real company. We also assume that everything produced is sold, that profit per piece is constant, and that pieces can be treated as continuous quantities (the optimal answer turns out to be whole numbers anyway).

| Resource | Shirt | Trousers | Jacket | Weekly capacity |
| --- | --- | --- | --- | --- |
| Fabric (m) | 1.5 | 2.0 | 3.5 | 2,400 |
| Cutting (h) | 0.2 | 0.3 | 0.6 | 500 |
| Sewing (h) | 0.5 | 0.8 | 1.5 | 1,000 |
| Packaging (h) | 0.1 | 0.1 | 0.2 | 300 |
| **Profit per piece (EGP)** | **12** | **16** | **30** |  |

## 2. Mathematical model

### Decision variables

- x1 = number of shirts produced per week
- x2 = number of trousers produced per week
- x3 = number of jackets produced per week

### Objective function

Maximize total weekly profit, in EGP:

Maximize Z = 12·x1 + 16·x2 + 30·x3

### Constraints

- Fabric: 1.5·x1 + 2.0·x2 + 3.5·x3 ≤ 2400
- Cutting: 0.2·x1 + 0.3·x2 + 0.6·x3 ≤ 500
- Sewing: 0.5·x1 + 0.8·x2 + 1.5·x3 ≤ 1000
- Packaging: 0.1·x1 + 0.1·x2 + 0.2·x3 ≤ 300
- Non-negativity: x1, x2, x3 ≥ 0

### Why the Simplex Method?

The model has three decision variables, and the Graphical Method only works well with two. All constraints are of the ≤ type with positive right-hand sides, so the slack variables give us an easy starting solution. We therefore use the Simplex Method.

## 3. Mathematical solution

### Step 1: Standard form

We add one slack variable to each constraint (s1 for fabric, s2 for cutting, s3 for sewing, s4 for packaging):

- 1.5·x1 + 2.0·x2 + 3.5·x3 + s1 = 2400
- 0.2·x1 + 0.3·x2 + 0.6·x3 + s2 = 500
- 0.5·x1 + 0.8·x2 + 1.5·x3 + s3 = 1000
- 0.1·x1 + 0.1·x2 + 0.2·x3 + s4 = 300
- Z − 12·x1 − 16·x2 − 30·x3 = 0

### Step 2: Initial tableau

We start with the four slack variables in the basis, which means the factory produces nothing and Z = 0.

| Basis | x1 | x2 | x3 | s1 | s2 | s3 | s4 | RHS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| s1 | 3/2 | 2 | 7/2 | 1 | 0 | 0 | 0 | 2400 |
| s2 | 1/5 | 3/10 | 3/5 | 0 | 1 | 0 | 0 | 500 |
| s3 | 1/2 | 4/5 | 3/2 | 0 | 0 | 1 | 0 | 1000 |
| s4 | 1/10 | 1/10 | 1/5 | 0 | 0 | 0 | 1 | 300 |
| **Z** | −12 | −16 | −30 | 0 | 0 | 0 | 0 | 0 |

### Step 3: Iteration 1

The most negative value in the Z row is −30, so x3 enters. The minimum ratio test is:

- s1: 2400 / 3.5 = 685.7
- s2: 500 / 0.6 = 833.3
- s3: 1000 / 1.5 = 666.7 (smallest)
- s4: 300 / 0.2 = 1500

So s3 leaves, and the pivot element is 3/2.

| Basis | x1 | x2 | x3 | s1 | s2 | s3 | s4 | RHS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| s1 | 1/3 | 2/15 | 0 | 1 | 0 | −7/3 | 0 | 200/3 |
| s2 | 0 | −1/50 | 0 | 0 | 1 | −2/5 | 0 | 100 |
| x3 | 1/3 | 8/15 | 1 | 0 | 0 | 2/3 | 0 | 2000/3 |
| s4 | 1/30 | −1/150 | 0 | 0 | 0 | −2/15 | 1 | 500/3 |
| **Z** | −2 | 0 | 0 | 0 | 0 | 20 | 0 | 20000 |

Z has already improved from 0 to 20,000, but x1 still has a negative value (−2) in the Z row, so we can improve further.

### Step 4: Iteration 2

x1 enters. The ratios are:

- s1: (200/3) / (1/3) = 200 (smallest)
- x3: (2000/3) / (1/3) = 2000
- s4: (500/3) / (1/30) = 5000

So s1 leaves, and the pivot element is 1/3.

| Basis | x1 | x2 | x3 | s1 | s2 | s3 | s4 | RHS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| x1 | 1 | 2/5 | 0 | 3 | 0 | −7 | 0 | 200 |
| s2 | 0 | −1/50 | 0 | 0 | 1 | −2/5 | 0 | 100 |
| x3 | 0 | 2/5 | 1 | −1 | 0 | 3 | 0 | 600 |
| s4 | 0 | −1/50 | 0 | −1/10 | 0 | 1/10 | 1 | 160 |
| **Z** | 0 | 4/5 | 0 | 6 | 0 | 6 | 0 | 20400 |

All values in the Z row are now zero or positive, so the solution is optimal.

### Step 5: Reading the final answer

- x1 = 200 shirts per week
- x2 = 0 trousers per week (x2 is non-basic)
- x3 = 600 jackets per week
- s2 = 100 hours of unused cutting time, s4 = 160 hours of unused packaging time
- Maximum profit Z = 12(200) + 16(0) + 30(600) = 2,400 + 18,000 = 20,400 EGP per week

### Step 6: Checking the answer against the constraints

| Resource | Used | Available | Slack | Status |
| --- | --- | --- | --- | --- |
| Fabric | 1.5(200) + 3.5(600) = 2,400 | 2,400 | 0 | Binding |
| Cutting | 0.2(200) + 0.6(600) = 400 | 500 | 100 | Has slack |
| Sewing | 0.5(200) + 1.5(600) = 1,000 | 1,000 | 0 | Binding |
| Packaging | 0.1(200) + 0.2(600) = 140 | 300 | 160 | Has slack |

### Step 7: Shadow prices (from the Z row under the slack columns)

- Fabric: 6 EGP per extra meter
- Sewing: 6 EGP per extra hour
- Cutting and packaging: 0, because we already have unused time there

As a check, the dual objective gives 2400(6) + 1000(6) = 20,400, which equals Z. Also, the value 4/5 under x2 means that trousers would only become worth producing if their profit per piece increased by about 0.8 EGP (from 16 to more than 16.8).

## 4. Source code

We implemented the Simplex Method in JavaScript inside a small web application (file `garment_profit_optimizer.html`). It runs offline in any browser, lets us change the data, and prints every tableau so we can compare it with the hand solution above. The core of the solver is below; the full file also contains the input form and the results screens.

```javascript
function simplex(c, A, b) {
  const m = b.length, n = c.length, N = n + m;
  // build the initial tableau: [A | I | b]
  let T = A.map((r, i) => [...r,
      ...Array.from({length: m}, (_, j) => +(i == j)), b[i]]);
  let z = [...c.map(x => -x), ...Array(m).fill(0), 0];
  let basis = Array.from({length: m}, (_, i) => n + i);

  for (let k = 0; k < 100; k++) {
    // entering variable: most negative value in the Z row
    let col = -1, mn = -1e-9;
    for (let j = 0; j < N; j++) if (z[j] < mn) { mn = z[j]; col = j; }
    if (col < 0) break;                       // optimal

    // leaving variable: minimum ratio test
    let row = -1, best = 1e18;
    for (let i = 0; i < m; i++) if (T[i][col] > 1e-9) {
      const r = T[i][N] / T[i][col];
      if (r < best - 1e-12) { best = r; row = i; }
    }
    if (row < 0) return { unbounded: true };

    // pivot
    const p = T[row][col];
    T[row] = T[row].map(x => x / p);
    for (let i = 0; i < m; i++) if (i != row) {
      const f = T[i][col];
      T[i] = T[i].map((x, j) => x - f * T[row][j]);
    }
    const f = z[col];
    z = z.map((x, j) => x - f * T[row][j]);
    basis[row] = col;
  }

  const x = Array(n).fill(0);
  basis.forEach((bj, i) => { if (bj < n) x[bj] = T[i][N]; });
  return { x, Z: z[N], shadow: z.slice(n, n + m) };
}
```

Output of the program with our data:

```
Shirts = 200, Trousers = 0, Jackets = 600
Maximum weekly profit = 20,400 EGP
Shadow prices: Fabric = 6, Cutting = 0, Sewing = 6, Packaging = 0
```

The program gives exactly the same numbers as the hand solution in Section 3. We also cross-checked the result with the `linprog` function from Python's SciPy library, and it returned the same answer.

## 5. Conclusion

The best weekly plan for the factory is to make 200 shirts and 600 jackets and no trousers, which gives a maximum profit of 20,400 EGP per week.

What the results tell us:

- Fabric and sewing are the bottlenecks. Both are used completely, while cutting (100 hours left) and packaging (160 hours left) do not limit the factory at all.
- Jackets carry the plan. They make up 18,000 of the 20,400 EGP profit, because they earn the most for every hour of sewing and every meter of fabric.
- Trousers are not worth making at current prices. They use a lot of fabric and sewing time compared to what they earn, and their profit per piece would have to rise by about 0.8 EGP before they enter the plan.
- An extra meter of fabric or an extra sewing hour is worth 6 EGP of additional profit. If the manager can buy fabric for less than that, or add a sewing overtime hour at a lower cost, it pays off. Adding cutting or packaging capacity brings no benefit.

A limitation of this model is that it ignores market demand. In real life the factory cannot sell an unlimited number of jackets, so a possible extension is to add demand limits for each product, or to add more resources such as machine breakdown time.

## 6. References

1. Hillier, F. S., & Lieberman, G. J. *Introduction to Operations Research*. McGraw-Hill.
2. Taha, H. A. *Operations Research: An Introduction*. Pearson.
3. Winston, W. L. *Operations Research: Applications and Algorithms*. Cengage Learning.
4. Dantzig, G. B. (1963). *Linear Programming and Extensions*. Princeton University Press.
5. Course lecture notes, Operations Research (1).
