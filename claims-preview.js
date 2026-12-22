// Company ABC, Jan–Dec 2018. Each pair holds enrollment and total paid cents.
// All three providers share the same monthly enrollment across the four plans.
(() => {
  const months = [
    [99097, 267996960],
    [98109, 250294697],
    [97724, 264381389],
    [99265, 268703356],
    [100104, 272680428],
    [99865, 273211548],
    [97986, 256339772],
    [96232, 268663671],
    [96398, 226013680],
    [95933, 267144377],
    [95658, 214857535],
    [95077, 135603239],
  ]
  const measures = {
    pmpm: {
      label: "Average provider PMPM",
      value: ([members, cents]) => cents / 100 / members / 3,
      display: value => "$" + value.toFixed(2)
    },
    paid: {
      label: "Paid claims",
      value: ([, cents]) => cents / 100,
      display: value => "$" + (value / 1e6).toFixed(2) + "M"
    },
    members: {
      label: "Enrollment",
      value: ([members]) => members,
      display: value => Math.round(value).toLocaleString("en-US")
    }
  }
  const get = name => document.getElementById("ci-" + name)
  const options = get("options")
  const chart = get("chart")
  function render() {
    const measure = measures[options.querySelector("input:checked").value]
    const values = months.map(measure.value)
    const prior = values.slice(0, 11).reduce((sum, n) => sum + n, 0) / 11
    const december = values[11]
    const change = (december / prior - 1) * 100
    const peak = Math.max(...values)
    get("change").textContent = (change > 0 ? "+" : change < 0 ? "−" : "") + Math.abs(change).toFixed(1) + "%"
    get("prior").textContent = measure.display(prior)
    get("dec").textContent = measure.display(december)
    const labels = Array.from(chart.children, (bar, i) => {
      bar.style.setProperty("--bar", (100 * values[i] / peak).toFixed(2) + "%")
      bar.title = bar.textContent + " · " + measure.display(values[i])
      return bar.title
    })
    chart.setAttribute("aria-label", measure.label + " in 2018. " + labels.join(", "))
  }
  options.addEventListener("change", render)
  render()
  options.disabled = false
})()
