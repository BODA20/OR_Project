# M6: Trim the documentation

Done after M5. The documentation had grown past what `requirements.md` asks for. Each part now maps to one required section, and nothing else.

1. **Team:** Department is `CS` for all four members.
2. **Problem description:** the resource list repeated the data table; it is removed. Assumptions shortened.
3. **Mathematical solution:** Step 8 (shadow price ranges) removed; it is not required. The trousers explanation stays only in the Conclusion.
4. **Source code:** only `simplex()` from `main.js`, copied exactly (this replaces M2 item 6, which put the whole file). The rest of `main.js` builds the page and is on the laptop. Two screenshots (plan, tableaux) show that the code's results match the hand solution; the input screenshot is removed.
5. **Conclusion:** three short points and one limitation.
6. **Team guide:** add how the objective and the constraints are built, since every member must know how the model was built.

## Done when

- The `simplex()` block is identical to `main.js` (compare by script).
- All numbers still match the program: 200 / 0 / 600, Z = 20,400, shadow prices 6, 0, 6, 0.
