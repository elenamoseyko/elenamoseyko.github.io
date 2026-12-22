// Pairs of [proposed approvals, disagreements] for integer cutoffs from 40% to 100%.
// Calculated from the project's synthetic docs/replay.json. No case data is needed here.
(() => {
  const n = 557
  const counts = [[487,121],[481,120],[477,116],[471,114],[467,112],[462,109],[458,109],[449,105],[440,100],[438,100],[429,93],[421,89],[417,86],[415,84],[406,79],[402,77],[393,73],[385,71],[378,67],[375,65],[370,62],[360,59],[349,55],[340,50],[333,50],[324,47],[318,46],[312,44],[293,37],[291,36],[279,33],[269,29],[263,28],[260,27],[253,24],[245,23],[233,20],[225,17],[215,16],[211,15],[206,14],[192,12],[173,12],[164,11],[153,9],[145,8],[133,7],[123,7],[114,7],[103,6],[91,4],[78,4],[64,4],[50,2],[37,2],[22,1],[15,1],[12,1],[6,0],[1,0],[0,0]]
  const get = id => document.getElementById("pa-" + id)
  const slider = get("cutoff")
  const launch = get("launch")
  const demo = new URL(launch.href)
  function render() {
    const score = slider.valueAsNumber
    const [proposed, errors] = counts[score - 40]
    const threshold = score + "%"
    slider.style.setProperty("--fill", (score - 40) / 60 * 100 + "%")
    slider.setAttribute("aria-valuetext", threshold)
    get("value").textContent = threshold
    get("automation").textContent = (100 * proposed / n).toFixed(1) + "%"
    get("precision").textContent = proposed ? (100 * (proposed - errors) / proposed).toFixed(1) + "%" : "—"
    get("errors").textContent = errors
    get("sample").textContent = (n - proposed) + " of " + n + " synthetic requests go to human review." +
      (proposed ? "" : " Precision is undefined without proposed approvals.")
    demo.searchParams.set("threshold", score)
    launch.href = demo.href
  }
  slider.disabled = false
  slider.addEventListener("input", render)
  window.addEventListener("pageshow", render)
  render()
})()
