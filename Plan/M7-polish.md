# M7: Small polish

Done after M6. Small improvements only: the topic, data, model and answer do not change, and the documentation text changes as little as possible because the team has already studied it.

1. **Code (`Code/main.js`, still one file):** replace one-letter names with clear words (`T` → `tableau`, `m` → `numConstraints`, `fr` → `toFraction`, ...), add short comments that explain each step, and tidy the code (`===`, no unused variables). `index.html` changes only where a function or element name changes. One CSS fix: tableau column headers in lowercase (x1, not X1), like the Basis column.
2. **Check:** run `simplex()` in node with the default data and compare every tableau with the hand solution (200 / 0 / 600, Z = 20,400, shadow prices 6, 0, 6, 0). Open the page in headless Edge and look for display problems.
3. **Documentation, source code:** remove the copied `simplex()` text from Section 4; its intro now says the full code is at the end. After the References, a `Source code` part shows all three files as screenshots under their paths (`Research/images/src-*.png`), split so each image fits one printed page (long lines wrap inside the image). Same change in the `.md` and the `.docx`. Retake `tableaux.png` because of the CSS fix.
4. **Word cover page:** same layout as the Software Engineering 1 cover (October 6 University, Faculty of Information Systems and Computer Science, course line, big title, Team Members table with No. / Name / ID, Academic Year 2026/2027), with the course `Operations Research (1) - Practical Project` and this project's title. Full names as on that cover. The body starts on page 2.
5. **PDF for printing:** export the final `.docx` to `.pdf` in `Research/` (same name), and check that the cover, tables and code image look right in it.
6. **AGENT.md:** fix the WSL path, and say that the code screenshot (not a copied block) must match `main.js`.

## Done when

- Node gives the same tableaux and numbers as Section 3.
- The page shows no display errors with the default data.
- The `.md` and `.docx` end with all three files as images, none of them past the page edge, and the `.docx` opens with the new cover.
- The `.pdf` matches the `.docx`.
