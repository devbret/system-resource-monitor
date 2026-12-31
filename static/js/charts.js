export function createChart(id, title, valueId, yDomain = [0, 100]) {
  const margin = { top: 40, right: 20, bottom: 40, left: 60 };
  const width = 600 - margin.left - margin.right;
  const height = 400 - margin.top - margin.bottom;

  const svg = d3
    .select(`#${id}`)
    .append("svg")
    .attr("width", width + margin.left + margin.right)
    .attr("height", height + margin.top + margin.bottom)
    .append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  svg
    .append("text")
    .attr("x", width / 2)
    .attr("y", -10)
    .attr("text-anchor", "middle")
    .style("font-size", "24px")
    .style("font-weight", "bold")
    .text(title);

  const data = [{ time: 0, value: 0 }];

  const x = d3.scaleLinear().domain([0, 50]).range([0, width]);
  const y = d3.scaleLinear().domain(yDomain).range([height, 0]);

  const line = d3
    .line()
    .x((d) => x(d.time))
    .y((d) => y(d.value))
    .curve(d3.curveMonotoneX);

  const xAxis = d3
    .axisBottom(x)
    .ticks(10)
    .tickSize(-height)
    .tickFormat((d) => d);

  const yAxis = d3
    .axisLeft(y)
    .ticks(10)
    .tickSize(-width)
    .tickFormat((d) => d);

  svg
    .append("g")
    .attr("transform", `translate(0,${height})`)
    .call(xAxis)
    .selectAll(".tick line")
    .style("stroke", "gold")
    .style("stroke-width", 0.5);

  svg
    .append("g")
    .call(yAxis)
    .selectAll(".tick line")
    .style("stroke", "gold")
    .style("stroke-width", 0.5);

  const path = svg
    .append("path")
    .datum(data)
    .attr("fill", "none")
    .attr("stroke", "magenta")
    .attr("stroke-width", 2)
    .attr("d", line);

  function updateChart(newValue) {
    if (typeof newValue !== "number" || !Number.isFinite(newValue)) {
      return;
    }

    if (data.length >= 50) {
      data.shift();
      data.forEach((d) => d.time--);
    }

    data.push({ time: data.length, value: newValue });
    path.datum(data).attr("d", line);

    document.getElementById(valueId).innerText =
      `Current Value: ${newValue.toFixed(2)}`;
  }

  return updateChart;
}
