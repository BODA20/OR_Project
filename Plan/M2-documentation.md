# M2: Documentation fixes

File: `Research/Profit Maximization in a Garment Factory - Operations Research (1) Project.md`. Do this after M1. Keep the student-level plain English and the six required sections.

1. **Problem description:** add one sentence that garment manufacturing is part of the textile (textile and apparel) industry. In the assumptions, add that profit per piece is the selling price minus the normal cost of materials and labour.
2. **Wrong claim in Conclusion:** jackets do *not* earn the most per sewing hour.

   | Product | EGP per meter of fabric | EGP per sewing hour |
   |---|---|---|
   | Shirt | 8 | 24 |
   | Trousers | 8 | 20 |
   | Jacket | 8.57 | 20 |

   Say: jackets give 18,000 of the 20,400 EGP and earn the most per meter of fabric; the best mix comes from both binding constraints together, not from one ratio.
3. **Why no trousers:** at shadow prices 6 and 6, one pair uses `2(6) + 0.8(6) = 16.8` EGP of resources but earns 16. Profit must rise by more than 0.8 EGP.
4. **Shadow price ranges:** add a short Step 8 to the Mathematical Solution. Rule: new RHS = current RHS + Δ × (that slack's column in the final tableau) must stay ≥ 0, with basis (x1, s2, x3, s4) = (200, 100, 600, 160).
   - Fabric: column (3, 0, −1, −1/10) → 2,333.33 to 3,000 m.
   - Sewing: column (−7, −2/5, 3, 1/10) → 800 to 1,028.57 h.
5. **Overtime advice:** 6 EGP is profit *above* the normal cost. So extra fabric or sewing time pays off only if the extra cost over the normal price is below 6 EGP, and only inside the ranges above.
6. **Source code section:** replace the shortened snippet with the full final `Code/main.js`, copied exactly. Name the real files: `index.html` (page), `main.js` (solver and results), `style.css` (design).
7. **Program output:** delete the typed "Output of the program" block (the program never prints it). Leave a place for screenshots, added in M3.
8. **SciPy:** delete the sentence about `linprog`. No such script exists.
9. **References:** Hillier & Lieberman 11th ed. (2021); Taha 10th ed. (2017); Winston 4th ed. (2004); Dantzig (1963). Ask the user which ones the team really used and drop the rest.

Not doing: demand constraints or new resources (they would change the whole solution). It stays listed as a limitation.

## Done when

- Every number matches the program's output.
- The code block is identical to `main.js` (compare by script).

Commit: `docs: fix conclusion, add sensitivity ranges, sync source code`
