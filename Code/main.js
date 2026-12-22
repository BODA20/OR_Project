// Garment Factory Profit Optimizer
// Solves the weekly production plan with the Simplex Method and shows the results.

// ---------- Data ----------

const PRODUCTS = ['Shirts', 'Trousers', 'Jackets'];

// Each resource: [name, unit]
const RESOURCES = [
  ['Fabric', 'm'],
  ['Cutting', 'h'],
  ['Sewing', 'h'],
  ['Packaging', 'h'],
];

// The model from the documentation:
// profit = profit per unit of each product (objective function)
// usage = how much of each resource one unit uses (one row per resource)
// capacity = weekly amount available of each resource
const DEFAULT_DATA = {
  profit: [12, 16, 30],
  usage: [
    [1.5, 2, 3.5],
    [0.2, 0.3, 0.6],
    [0.5, 0.8, 1.5],
    [0.1, 0.1, 0.2],
  ],
  capacity: [2400, 500, 1000, 300],
};

// Very small number: values closer to zero than this are treated as zero (rounding errors).
const EPS = 1e-9;

// ---------- Helpers ----------

// Short way to get an element of the page by its id.
function byId(id) {
  return document.getElementById(id);
}

// Name of a tableau column: x1, x2, x3 for products, then s1..s4 for slack variables.
function varName(col, numVars) {
  return col < numVars ? 'x' + (col + 1) : 's' + (col - numVars + 1);
}

// Shows a number as a fraction when possible (0.333... -> 1/3), like the hand solution.
function toFraction(value) {
  if (Math.abs(value) < EPS) return '0';
  for (let denominator = 1; denominator <= 1000; denominator++) {
    const top = value * denominator;
    if (Math.abs(top - Math.round(top)) < 1e-7)
      return Math.round(top) + (denominator > 1 ? '/' + denominator : '');
  }
  return value.toFixed(3);
}

// Formats a number with commas and at most 2 decimals (20400 -> 20,400).
function formatNumber(value) {
  return value.toLocaleString('en', { maximumFractionDigits: 2 });
}

// ---------- Simplex Method ----------

// profit: objective coefficients, usage: constraint rows, capacity: right-hand sides.
// All constraints are <=, so the slack variables give the starting solution.
function simplex(profit, usage, capacity) {
  const numVars = profit.length; // x1..x3
  const numConstraints = capacity.length; // one slack variable for each
  const rhs = numVars + numConstraints; // index of the RHS column

  // Standard form: each row = [usage..., slack columns (1 on its own row), RHS]
  let tableau = usage.map((row, i) => [
    ...row,
    ...capacity.map((_, j) => (i === j ? 1 : 0)),
    capacity[i],
  ]);
  // Z row: Z - 12x1 - 16x2 - 30x3 = 0, so profits are written negative
  let zRow = [...profit.map((p) => -p), ...capacity.map(() => 0), 0];
  // The slack variables start in the basis
  let basis = capacity.map((_, i) => numVars + i);

  // Copy of every tableau, so the page can show each step
  const steps = [];
  function saveStep(note) {
    steps.push({
      tableau: tableau.map((row) => [...row]),
      zRow: [...zRow],
      basis: [...basis],
      note,
      pivot: null, // [row, col] of the pivot used to reach the next tableau
    });
  }
  saveStep('Initial tableau');

  for (let iteration = 1; iteration <= 100; iteration++) {
    // 1. Entering variable: the most negative value in the Z row
    let enterCol = -1;
    let mostNegative = -EPS;
    for (let j = 0; j < rhs; j++)
      if (zRow[j] < mostNegative) {
        mostNegative = zRow[j];
        enterCol = j;
      }
    // No negative value left: the solution is optimal
    if (enterCol < 0) break;

    // 2. Leaving variable: minimum ratio test (RHS / positive column value)
    let leaveRow = -1;
    let minRatio = Infinity;
    for (let i = 0; i < numConstraints; i++)
      if (tableau[i][enterCol] > EPS) {
        const ratio = tableau[i][rhs] / tableau[i][enterCol];
        if (ratio < minRatio - EPS) {
          minRatio = ratio;
          leaveRow = i;
        }
      }
    // No positive value in the column: profit can grow without limit
    if (leaveRow < 0) return { unbounded: true };
    steps[steps.length - 1].pivot = [leaveRow, enterCol];

    // 3. Divide the pivot row by the pivot element, so the pivot becomes 1
    const pivotValue = tableau[leaveRow][enterCol];
    tableau[leaveRow] = tableau[leaveRow].map((v) => v / pivotValue);
    const pivotRow = tableau[leaveRow];

    // 4. Make every other value in the pivot column 0
    //    (new row = old row - factor * pivot row)
    for (let i = 0; i < numConstraints; i++)
      if (i !== leaveRow) {
        const factor = tableau[i][enterCol];
        tableau[i] = tableau[i].map((v, j) => v - factor * pivotRow[j]);
      }
    const zFactor = zRow[enterCol];
    zRow = zRow.map((v, j) => v - zFactor * pivotRow[j]);

    // 5. The entering variable replaces the leaving one in the basis
    const entering = varName(enterCol, numVars);
    const leaving = varName(basis[leaveRow], numVars);
    basis[leaveRow] = enterCol;
    saveStep(`Iteration ${iteration}: ${entering} enters, ${leaving} leaves`);
  }

  // Read the answer: basic variables take their RHS value, the others are 0
  const x = profit.map(() => 0);
  basis.forEach((col, i) => {
    if (col < numVars) x[col] = tableau[i][rhs];
  });
  return {
    x,
    Z: zRow[rhs],
    shadowPrices: zRow.slice(numVars, rhs), // Z row under the slack columns
    reducedCosts: zRow.slice(0, numVars), // Z row under x1..x3
    steps,
    numVars,
    numConstraints,
  };
}

// ---------- Input table ----------

// Builds the editable table of factory data.
function buildInputTable(data) {
  let html =
    '<tr><th>Resource</th>' +
    PRODUCTS.map((p) => `<th class="n">${p}</th>`).join('') +
    '<th class="n">Capacity</th></tr>';

  // Row of profits
  html += '<tr><td><b>Profit per unit (EGP)</b></td>';
  data.profit.forEach((v, j) => {
    html += `<td class="n"><input id="profit${j}" type="number" min="0" step="any" value="${v}"></td>`;
  });
  html += '<td></td></tr>';

  // One row for each resource
  RESOURCES.forEach(([name, unit], i) => {
    html += `<tr><td>${name} (${unit})</td>`;
    data.usage[i].forEach((v, j) => {
      html += `<td class="n"><input id="usage${i}_${j}" type="number" min="0" step="any" value="${v}"></td>`;
    });
    html += `<td class="n"><input id="capacity${i}" type="number" min="0" step="any" value="${data.capacity[i]}"></td></tr>`;
  });

  byId('inputs').innerHTML = html;
}

// Reads the numbers the user typed in the table.
function readInputs() {
  return {
    profit: PRODUCTS.map((_, j) => +byId('profit' + j).value),
    usage: RESOURCES.map((_, i) => PRODUCTS.map((_, j) => +byId(`usage${i}_${j}`).value)),
    capacity: RESOURCES.map((_, i) => +byId('capacity' + i).value),
  };
}

// Puts the default data back and solves again.
function resetData() {
  buildInputTable(DEFAULT_DATA);
  solve();
}

// Shows an error message and hides the results.
function showError(text) {
  byId('message').textContent = text;
  byId('message').style.display = 'block';
  byId('results').style.display = 'none';
}

// ---------- Solve and show results ----------

function solve() {
  // Every field must hold a number that is zero or more
  const fields = [...document.querySelectorAll('#inputs input')];
  if (fields.some((field) => field.value === '' || +field.value < 0)) {
    showError('Please fill every field with a number that is zero or more.');
    return;
  }

  const data = readInputs();
  const result = simplex(data.profit, data.usage, data.capacity);
  if (result.unbounded) {
    showError('Unbounded model: profit can increase without limit. Check the data.');
    return;
  }
  byId('message').style.display = 'none';
  byId('results').style.display = 'block';

  // Amount of each resource used by the optimal plan
  const used = data.usage.map((row) => row.reduce((sum, v, j) => sum + v * result.x[j], 0));
  // A resource is binding (a bottleneck) when it is fully used
  const isBinding = used.map((u, i) => data.capacity[i] - u < 1e-6);
  const totalUnits = result.x.reduce((sum, v) => sum + v, 0);

  showSummary(result, isBinding, totalUnits);
  showPlan(data, result);
  showResources(data, result, used, isBinding);
  showInsights(result);
  showIterations(result);
}

// The four boxes at the top.
function showSummary(result, isBinding, totalUnits) {
  const bottlenecks = isBinding.filter((b) => b).length;
  byId('summary').innerHTML = `
    <div class="kpi hl"><small>Maximum weekly profit</small><b>${formatNumber(result.Z)} EGP</b></div>
    <div class="kpi"><small>Total units produced</small><b>${formatNumber(totalUnits)}</b></div>
    <div class="kpi"><small>Bottleneck resources</small><b>${bottlenecks} of ${RESOURCES.length}</b></div>
    <div class="kpi"><small>Simplex iterations</small><b>${result.steps.length - 1}</b></div>`;
}

// Units of each product and its share of the profit.
function showPlan(data, result) {
  let html =
    '<tr><th>Product</th><th class="n">Units</th><th class="n">Profit / unit</th>' +
    '<th class="n">Profit contribution</th><th>Share of profit</th></tr>';
  PRODUCTS.forEach((product, j) => {
    const contribution = data.profit[j] * result.x[j];
    const share = result.Z ? (contribution / result.Z) * 100 : 0;
    html += `<tr><td><b>${product}</b></td>
      <td class="n">${toFraction(result.x[j])}</td>
      <td class="n">${data.profit[j]}</td>
      <td class="n">${toFraction(contribution)}</td>
      <td><div class="bar"><i style="width:${share}%"></i></div></td></tr>`;
  });
  byId('plan').innerHTML = html;
}

// Used, available, slack and shadow price of each resource.
function showResources(data, result, used, isBinding) {
  let html =
    '<tr><th>Resource</th><th class="n">Used</th><th class="n">Available</th><th class="n">Slack</th>' +
    '<th>Utilization</th><th class="n">Shadow price</th><th>Status</th></tr>';
  RESOURCES.forEach(([name, unit], i) => {
    const slack = Math.max(data.capacity[i] - used[i], 0);
    const utilization = data.capacity[i] ? (used[i] / data.capacity[i]) * 100 : 0;
    const status = isBinding[i]
      ? '<span class="pill b">Binding</span>'
      : '<span class="pill s">Has slack</span>';
    html += `<tr><td><b>${name}</b> (${unit})</td>
      <td class="n">${toFraction(used[i])}</td>
      <td class="n">${data.capacity[i]}</td>
      <td class="n">${toFraction(slack)}</td>
      <td><div class="bar ${isBinding[i] ? 'full' : ''}"><i style="width:${Math.min(utilization, 100)}%"></i></div></td>
      <td class="n">${toFraction(result.shadowPrices[i])}</td>
      <td>${status}</td></tr>`;
  });
  byId('resources').innerHTML = html;
}

// Short sentences that explain the shadow prices and the products not made.
function showInsights(result) {
  let html = '';
  RESOURCES.forEach(([name, unit], i) => {
    const unitName = unit === 'm' ? 'meter' : 'hour';
    if (result.shadowPrices[i] > EPS)
      html += `<div class="insight">One extra ${unitName} of <b>${name.toLowerCase()}</b> would raise weekly profit by <b>${toFraction(result.shadowPrices[i])} EGP</b>.</div>`;
  });
  PRODUCTS.forEach((product, j) => {
    if (result.x[j] < EPS && result.reducedCosts[j] > EPS)
      html += `<div class="insight"><b>${product}</b> are not produced. Their profit per unit would have to rise by more than <b>${toFraction(result.reducedCosts[j])} EGP</b> before they become worth making.</div>`;
  });
  byId('insights').innerHTML = html;
}

// Every Simplex tableau; the last one (optimal) starts open.
function showIterations(result) {
  const { numVars, numConstraints, steps } = result;
  const headers = [];
  for (let j = 0; j < numVars + numConstraints; j++) headers.push(varName(j, numVars));

  byId('iterations').innerHTML = steps
    .map((step, k) => {
      const isLast = k === steps.length - 1;
      let html = `<details ${isLast ? 'open' : ''}><summary>${step.note}</summary><div class="scroll"><table class="tb">`;
      html += `<tr><th>Basis</th>${headers.map((h) => `<th>${h}</th>`).join('')}<th>RHS</th></tr>`;
      step.tableau.forEach((row, i) => {
        html += `<tr><td>${varName(step.basis[i], numVars)}</td>`;
        row.forEach((v, j) => {
          const isPivot = step.pivot && step.pivot[0] === i && step.pivot[1] === j;
          html += `<td class="${isPivot ? 'pv' : ''}">${toFraction(v)}</td>`;
        });
        html += '</tr>';
      });
      html += `<tr class="z"><td>Z</td>${step.zRow.map((v) => `<td>${toFraction(v)}</td>`).join('')}</tr>`;
      return html + '</table></div></details>';
    })
    .join('');
}

// Show the default data and its solution when the page opens.
buildInputTable(DEFAULT_DATA);
solve();
