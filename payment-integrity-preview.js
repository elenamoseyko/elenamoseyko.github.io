(() => {
  // Each row has [issues, excess in cents] for XGBoost, rules and Isolation Forest.
  // Source: reports/cms.json, 2022 held-out weekly queues, seed 842.
  const results = {
    5: [[260, 39041521], [248, 41312635], [38, 42125326]],
    10: [[507, 84704748], [420, 70468418], [112, 98473729]],
    15: [[690, 119945946], [482, 95546559], [172, 115154449]],
    20: [[784, 134958679], [509, 136994417], [225, 124598836]],
    25: [[835, 147594436], [526, 147947306], [267, 135078174]],
    30: [[869, 159699478], [546, 153373018], [311, 140106499]],
    40: [[943, 194854569], [580, 169085817], [368, 156943729]],
    50: [[993, 202051319], [610, 184518711], [422, 167002742]],
    60: [[1024, 207621922], [649, 203128416], [462, 177708035]],
    75: [[1053, 211281245], [701, 215327128], [510, 185876036]],
    100: [[1107, 252904363], [733, 219747539], [556, 190555089]],
  };
  const totals = [1823, 359577707];
  const capacity = document.getElementById("pi-capacity");
  const options = document.getElementById("pi-options");
  const lines = document.querySelectorAll("#pi-results .pi-line");
  const launch = document.getElementById("pi-launch");
  const url = new URL(launch.href);
  const format = (value, dollars) => dollars
    ? (value / 100).toLocaleString("en-US", {style: "currency", currency: "USD", maximumFractionDigits: 0})
    : value.toLocaleString("en-US");

  function draw() {
    const count = Number(capacity.value);
    const metric = options.querySelector("input:checked").value;
    const column = metric === "captured_cents" ? 1 : 0;
    const total = totals[column];
    const values = results[count];
    lines.forEach((line, i) => {
      const amount = values[i][column];
      line.querySelector("strong").textContent = format(amount, column);
      line.querySelector("i").style.setProperty("--bar", `${100 * amount / total}%`);
    });
    const unit = column ? "in simulated excess" : "simulated issues";
    document.getElementById("pi-total").textContent =
      `${format(count * 52, false)} reviews per method · ${format(total, column)} ${unit}`;
    url.searchParams.set("reviews", count);
    url.searchParams.set("measure", metric);
    launch.href = url.href;
  }
  capacity.disabled = options.disabled = false;
  capacity.addEventListener("change", draw);
  options.addEventListener("change", draw);
  window.addEventListener("pageshow", draw);
  draw();
})();
