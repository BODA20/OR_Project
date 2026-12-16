# Profit Maximization in the Textile Industry

Application of Linear Programming to Weekly Production Planning in a Garment Factory

Operations Research (1): Practical Exam Project

| Team member | ID | Department |
| --- | --- | --- |
| عمر مصباح الجوهري | 24003289 | CS |
| عبدالرحمن صابر فتوح | 24003409 | CS |
| عمر حسام الدين محمد | 24003268 | CS |
| عمر فتحي ابراهيم | 24005333 | CS |

## 1. Problem description

A garment factory makes three products: shirts, trousers and jackets. Garment manufacturing is part of the textile industry. Every week the factory decides how many pieces of each product to make. All three products share the same limited fabric and working hours, so the goal is to find the mix that gives the largest total weekly profit.

| Resource | Shirt | Trousers | Jacket | Weekly capacity |
| --- | --- | --- | --- | --- |
| Fabric (m) | 1.5 | 2.0 | 3.5 | 2,400 |
| Cutting (h) | 0.2 | 0.3 | 0.6 | 500 |
| Sewing (h) | 0.5 | 0.8 | 1.5 | 1,000 |
| Packaging (h) | 0.1 | 0.1 | 0.2 | 300 |
| **Profit per piece (EGP)** | **12** | **16** | **30** |  |

Assumptions: the numbers are realistic estimates for a mid-size factory, not data from a real company. Profit per piece is the selling price minus the normal cost of materials and labour, and it stays constant. Everything produced is sold. Quantities are treated as continuous; the optimal answer is whole numbers anyway.

## 2. Mathematical model

### Decision variables

- x1 = number of shirts produced per week
- x2 = number of trousers produced per week
- x3 = number of jackets produced per week

### Objective function

Maximize Z = 12·x1 + 16·x2 + 30·x3 (weekly profit in EGP)

### Constraints

- Fabric: 1.5·x1 + 2.0·x2 + 3.5·x3 ≤ 2400
- Cutting: 0.2·x1 + 0.3·x2 + 0.6·x3 ≤ 500
- Sewing: 0.5·x1 + 0.8·x2 + 1.5·x3 ≤ 1000
- Packaging: 0.1·x1 + 0.1·x2 + 0.2·x3 ≤ 300
- Non-negativity: x1, x2, x3 ≥ 0

### Solution method

We use the Simplex Method. The model has three variables, and the Graphical Method works with only two. All constraints are ≤ with positive right-hand sides, so the slack variables give a ready starting solution.

## 3. Mathematical solution

### Step 1: Standard form

We add one slack variable to each constraint (s1 fabric, s2 cutting, s3 sewing, s4 packaging):

- 1.5·x1 + 2.0·x2 + 3.5·x3 + s1 = 2400
- 0.2·x1 + 0.3·x2 + 0.6·x3 + s2 = 500
- 0.5·x1 + 0.8·x2 + 1.5·x3 + s3 = 1000
- 0.1·x1 + 0.1·x2 + 0.2·x3 + s4 = 300
- Z − 12·x1 − 16·x2 − 30·x3 = 0

### Step 2: Initial tableau

The slack variables start in the basis: nothing is produced and Z = 0.

| Basis | x1 | x2 | x3 | s1 | s2 | s3 | s4 | RHS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| s1 | 3/2 | 2 | 7/2 | 1 | 0 | 0 | 0 | 2400 |
| s2 | 1/5 | 3/10 | 3/5 | 0 | 1 | 0 | 0 | 500 |
| s3 | 1/2 | 4/5 | 3/2 | 0 | 0 | 1 | 0 | 1000 |
| s4 | 1/10 | 1/10 | 1/5 | 0 | 0 | 0 | 1 | 300 |
| **Z** | −12 | −16 | −30 | 0 | 0 | 0 | 0 | 0 |

### Step 3: Iteration 1

x3 enters, because −30 is the most negative value in the Z row. Minimum ratio test:

- s1: 2400 / 3.5 = 685.7
- s2: 500 / 0.6 = 833.3
- s3: 1000 / 1.5 = 666.7 (smallest)
- s4: 300 / 0.2 = 1500

s3 leaves, and the pivot element is 3/2.

| Basis | x1 | x2 | x3 | s1 | s2 | s3 | s4 | RHS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| s1 | 1/3 | 2/15 | 0 | 1 | 0 | −7/3 | 0 | 200/3 |
| s2 | 0 | −1/50 | 0 | 0 | 1 | −2/5 | 0 | 100 |
| x3 | 1/3 | 8/15 | 1 | 0 | 0 | 2/3 | 0 | 2000/3 |
| s4 | 1/30 | −1/150 | 0 | 0 | 0 | −2/15 | 1 | 500/3 |
| **Z** | −2 | 0 | 0 | 0 | 0 | 20 | 0 | 20000 |

### Step 4: Iteration 2

x1 enters, because of the −2 in the Z row. Minimum ratio test:

- s1: (200/3) / (1/3) = 200 (smallest)
- x3: (2000/3) / (1/3) = 2000
- s4: (500/3) / (1/30) = 5000

s1 leaves, and the pivot element is 1/3.

| Basis | x1 | x2 | x3 | s1 | s2 | s3 | s4 | RHS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| x1 | 1 | 2/5 | 0 | 3 | 0 | −7 | 0 | 200 |
| s2 | 0 | −1/50 | 0 | 0 | 1 | −2/5 | 0 | 100 |
| x3 | 0 | 2/5 | 1 | −1 | 0 | 3 | 0 | 600 |
| s4 | 0 | −1/50 | 0 | −1/10 | 0 | 1/10 | 1 | 160 |
| **Z** | 0 | 4/5 | 0 | 6 | 0 | 6 | 0 | 20400 |

No negative values remain in the Z row, so this solution is optimal.

### Step 5: Final answer

- x1 = 200 shirts, x2 = 0 trousers, x3 = 600 jackets per week
- Maximum profit Z = 12(200) + 30(600) = 20,400 EGP per week

| Resource | Used | Available | Slack | Status |
| --- | --- | --- | --- | --- |
| Fabric | 1.5(200) + 3.5(600) = 2,400 | 2,400 | 0 | Binding |
| Cutting | 0.2(200) + 0.6(600) = 400 | 500 | 100 | Has slack |
| Sewing | 0.5(200) + 1.5(600) = 1,000 | 1,000 | 0 | Binding |
| Packaging | 0.1(200) + 0.2(600) = 140 | 300 | 160 | Has slack |

### Step 6: Shadow prices

Read from the Z row under the slack columns: fabric 6 EGP per meter, sewing 6 EGP per hour, cutting and packaging 0. As a check, 2400(6) + 1000(6) = 20,400 = Z.

## 4. Source code

The solver is a small web page written in JavaScript that runs offline in any browser: `index.html` is the page, `main.js` holds the solver and the results, and `style.css` is the design. The user can change any value, and the page shows the optimal plan and every tableau. This is the Simplex function from `main.js`:

```javascript
function simplex(c, A, b) {
  const m = b.length,
    n = c.length,
    N = n + m;
  let T = A.map((r, i) => [
    ...r,
    ...Array.from({ length: m }, (_, j) => +(i == j)),
    b[i],
  ]);
  let z = [...c.map((x) => -x), ...Array(m).fill(0), 0],
    basis = Array.from({ length: m }, (_, i) => n + i),
    its = [],
    pv = null;
  const snap = (note) =>
    its.push({
      T: T.map((r) => [...r]),
      z: [...z],
      basis: [...basis],
      note,
      pv,
    });
  snap('Initial tableau');
  for (let k = 0; k < 100; k++) {
    let col = -1,
      mn = -1e-9;
    for (let j = 0; j < N; j++)
      if (z[j] < mn) {
        mn = z[j];
        col = j;
      }
    if (col < 0) break;
    let row = -1,
      best = 1e18;
    for (let i = 0; i < m; i++)
      if (T[i][col] > 1e-9) {
        const r = T[i][N] / T[i][col];
        if (r < best - 1e-12) {
          best = r;
          row = i;
        }
      }
    if (row < 0) return { unbounded: true };
    its[its.length - 1].pv = [row, col];
    const p = T[row][col];
    T[row] = T[row].map((x) => x / p);
    for (let i = 0; i < m; i++)
      if (i != row) {
        const f = T[i][col];
        T[i] = T[i].map((x, j) => x - f * T[row][j]);
      }
    const f = z[col];
    z = z.map((x, j) => x - f * T[row][j]);
    const out = basis[row];
    basis[row] = col;
    pv = null;
    snap(`Iteration ${its.length}: ${nm(col, n)} enters, ${nm(out, n)} leaves`);
  }
  const x = Array(n).fill(0);
  basis.forEach((bj, i) => {
    if (bj < n) x[bj] = T[i][N];
  });
  return {
    x,
    Z: z[N],
    shadow: z.slice(n, n + m),
    red: z.slice(0, n),
    its,
    n,
    m,
  };
}
```

Program output with our data:

![Optimal plan and resource utilization](images/plan.png)

![Simplex tableaux](images/tableaux.png)

The program gives the same tableaux and results as the hand solution in Section 3.

## 5. Conclusion

The best weekly plan is 200 shirts, 600 jackets and no trousers, for a maximum profit of 20,400 EGP.

- Fabric and sewing are the bottlenecks. Both are fully used, and each extra meter of fabric or hour of sewing adds 6 EGP of profit. Cutting and packaging have spare time, so adding more of them brings nothing.
- Trousers are not produced. The fabric and sewing time one pair uses are worth 2(6) + 0.8(6) = 16.8 EGP, more than its 16 EGP profit.
- Jackets bring 18,000 of the 20,400 EGP.

The model ignores market demand. Adding a demand limit for each product would make it more realistic.

## 6. References

1. Hillier, F. S., & Lieberman, G. J. (2021). *Introduction to Operations Research* (11th ed.). McGraw-Hill.
2. Taha, H. A. (2017). *Operations Research: An Introduction* (10th ed.). Pearson.
3. Course lecture notes, Operations Research (1).
