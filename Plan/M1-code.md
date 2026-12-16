# M1: Code fixes

Files in `Code/`. No libraries, no build step: `index.html` must still open offline by double-click. Do not touch the pivoting logic in `simplex()`.

1. **Fractions** (`fr` in `main.js`): the denominator limit is 120, so `-1/150` shows as `-0.007` in Iteration 1, row s4. Raise the limit to 1000.
2. **Wording:** `index.html` says "Daily production planning". Change to "Weekly".
3. **Topic link:** make the header tag in `index.html` say `Operations Research (1) · Profit Maximization in the Textile Industry`.
4. **Invalid input:** an empty field or a negative value currently gives nonsense (cutting capacity -10 gives profit -600). In `run()`, if any input is empty or negative, show a short message and hide the results.
5. **Unbounded:** the old tables stay visible under "Unbounded model". Use the same message element and hide the results.
6. **Units in insights:** "One extra h of cutting" → "One extra hour of cutting" ("meter" for fabric). Table headers keep `m` / `h`.
7. **Reduced cost text:** "rise by about X EGP" → "rise by more than X EGP".

## Done when

- Default data: 200 / 0 / 600, profit 20,400, shadow prices 6, 0, 6, 0, 2 iterations.
- Row s4 of Iteration 1 shows `-1/150`.
- A negative value, an empty field and an unbounded case each show a message and no old results; Reset brings the results back.
- Checked by running `main.js` with node and a small DOM stub (keep the stub outside the repo).

Commit: `fix(code): input validation, fractions and wording`
