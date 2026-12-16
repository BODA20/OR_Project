const P = ['Shirts', 'Trousers', 'Jackets'],
  R = [
    ['Fabric', 'm'],
    ['Cutting', 'h'],
    ['Sewing', 'h'],
    ['Packaging', 'h'],
  ];
const DEF = {
  c: [12, 16, 30],
  A: [
    [1.5, 2, 3.5],
    [0.2, 0.3, 0.6],
    [0.5, 0.8, 1.5],
    [0.1, 0.1, 0.2],
  ],
  b: [2400, 500, 1000, 300],
};
const $ = (id) => document.getElementById(id);
function build(d) {
  let h =
    '<tr><th>Resource</th>' +
    P.map((p) => `<th class="n">${p}</th>`).join('') +
    '<th class="n">Capacity</th></tr>';
  h +=
    '<tr><td><b>Profit per unit (EGP)</b></td>' +
    d.c
      .map(
        (v, j) =>
          `<td class="n"><input id="c${j}" type="number" step="any" value="${v}"></td>`,
      )
      .join('') +
    '<td></td></tr>';
  R.forEach((r, i) => {
    h +=
      `<tr><td>${r[0]} (${r[1]})</td>` +
      d.A[i]
        .map(
          (v, j) =>
            `<td class="n"><input id="a${i}_${j}" type="number" step="any" value="${v}"></td>`,
        )
        .join('') +
      `<td class="n"><input id="b${i}" type="number" step="any" value="${d.b[i]}"></td></tr>`;
  });
  $('inp').innerHTML = h;
}
function reset() {
  build(DEF);
  run();
}
const nm = (j, n) => (j < n ? 'x' + (j + 1) : 's' + (j - n + 1));
function fr(x) {
  if (Math.abs(x) < 1e-9) return '0';
  for (let d = 1; d <= 1000; d++) {
    const t = x * d;
    if (Math.abs(t - Math.round(t)) < 1e-7)
      return Math.round(t) + (d > 1 ? '/' + d : '');
  }
  return x.toFixed(3);
}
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
function read() {
  return {
    c: P.map((_, j) => +$('c' + j).value),
    A: R.map((_, i) => P.map((_, j) => +$(`a${i}_${j}`).value)),
    b: R.map((_, i) => +$('b' + i).value),
  };
}
function fail(text) {
  $('msg').textContent = text;
  $('msg').style.display = 'block';
  $('out').style.display = 'none';
}
function run() {
  const inputs = [...document.querySelectorAll('#inp input')];
  if (inputs.some((e) => e.value === '' || +e.value < 0)) {
    fail('Please fill every field with a number that is zero or more.');
    return;
  }
  const d = read(),
    s = simplex(d.c, d.A, d.b);
  if (s.unbounded) {
    fail('Unbounded model: profit can increase without limit. Check the data.');
    return;
  }
  $('msg').style.display = 'none';
  $('out').style.display = 'block';
  const tot = s.x.reduce((a, b) => a + b, 0),
    used = d.A.map((r) => r.reduce((a, v, j) => a + v * s.x[j], 0));
  $('kpis').innerHTML =
    `<div class="kpi hl"><small>Maximum weekly profit</small><b>${s.Z.toLocaleString('en', { maximumFractionDigits: 2 })} EGP</b></div>
 <div class="kpi"><small>Total units produced</small><b>${tot.toLocaleString('en', { maximumFractionDigits: 2 })}</b></div>
 <div class="kpi"><small>Bottleneck resources</small><b>${used.filter((u, i) => d.b[i] - u < 1e-6).length} of ${R.length}</b></div>
 <div class="kpi"><small>Simplex iterations</small><b>${s.its.length - 1}</b></div>`;
  $('plan').innerHTML =
    '<tr><th>Product</th><th class="n">Units</th><th class="n">Profit / unit</th><th class="n">Profit contribution</th><th>Share of profit</th></tr>' +
    P.map((p, j) => {
      const pc = d.c[j] * s.x[j];
      return `<tr><td><b>${p}</b></td><td class="n">${fr(s.x[j])}</td><td class="n">${d.c[j]}</td><td class="n">${fr(pc)}</td><td><div class="bar"><i style="width:${s.Z ? (pc / s.Z) * 100 : 0}%"></i></div></td></tr>`;
    }).join('');
  $('res').innerHTML =
    '<tr><th>Resource</th><th class="n">Used</th><th class="n">Available</th><th class="n">Slack</th><th>Utilization</th><th class="n">Shadow price</th><th>Status</th></tr>' +
    R.map((r, i) => {
      const sl = d.b[i] - used[i],
        u = d.b[i] ? (used[i] / d.b[i]) * 100 : 0,
        bd = sl < 1e-6;
      return `<tr><td><b>${r[0]}</b> (${r[1]})</td><td class="n">${fr(used[i])}</td><td class="n">${d.b[i]}</td><td class="n">${fr(Math.max(sl, 0))}</td><td><div class="bar ${bd ? 'full' : ''}"><i style="width:${Math.min(u, 100)}%"></i></div></td><td class="n">${fr(s.shadow[i])}</td><td><span class="pill ${bd ? 'b' : 's'}">${bd ? 'Binding' : 'Has slack'}</span></td></tr>`;
    }).join('');
  let ins = '';
  R.forEach((r, i) => {
    const unit = r[1] == 'm' ? 'meter' : 'hour';
    if (s.shadow[i] > 1e-9)
      ins += `<div class="insight">One extra ${unit} of <b>${r[0].toLowerCase()}</b> would raise weekly profit by <b>${fr(s.shadow[i])} EGP</b>.</div>`;
  });
  P.forEach((p, j) => {
    if (s.x[j] < 1e-9 && s.red[j] > 1e-9)
      ins += `<div class="insight"><b>${p}</b> are not produced. Their profit per unit would have to rise by more than <b>${fr(s.red[j])} EGP</b> before they become worth making.</div>`;
  });
  $('ins').innerHTML = ins;
  $('its').innerHTML = s.its
    .map((t, k) => {
      const cols = [...Array(s.n + s.m).keys()].map((j) => nm(j, s.n));
      let h = `<details ${k == s.its.length - 1 ? 'open' : ''}><summary>${t.note}</summary><div class="scroll"><table class="tb"><tr><th>Basis</th>${cols.map((c) => `<th>${c}</th>`).join('')}<th>RHS</th></tr>`;
      t.T.forEach((r, i) => {
        h +=
          `<tr><td>${nm(t.basis[i], s.n)}</td>` +
          r
            .map(
              (v, j) =>
                `<td class="${t.pv && t.pv[0] == i && t.pv[1] == j ? 'pv' : ''}">${fr(v)}</td>`,
            )
            .join('') +
          '</tr>';
      });
      h +=
        '<tr class="z"><td>Z</td>' +
        t.z.map((v) => `<td>${fr(v)}</td>`).join('') +
        '</tr></table></div></details>';
      return h;
    })
    .join('');
}
build(DEF);
run();
