import { fetchData } from "./api.js";
import { createChart } from "./charts.js";
import { setStatus } from "./status.js";
import { POLL_INTERVAL_MS, RETRY_INTERVAL_MS } from "./config.js";

document.addEventListener("DOMContentLoaded", () => {
  const updateCpuChart = createChart("cpu-chart", "CPU Usage", "cpu-value");
  const updateMemoryChart = createChart(
    "memory-chart",
    "Memory Usage",
    "memory-value",
  );
  const updateDiskChart = createChart("disk-chart", "Disk Usage", "disk-value");
  const updateSwapChart = createChart("swap-chart", "Swap Usage", "swap-value");
  const updateCpuFreqChart = createChart(
    "cpu-freq-chart",
    "CPU Frequency",
    "cpu-freq-value",
    [0, 7000],
  );
  const updateCpuCoresChart = createChart(
    "cpu-cores-chart",
    "CPU Cores",
    "cpu-cores-value",
    [0, 16],
  );
  const updateCpuThreadsChart = createChart(
    "cpu-threads-chart",
    "CPU Threads",
    "cpu-threads-value",
    [0, 32],
  );
  const updateLoadAvgChart = createChart(
    "load-avg-chart",
    "Load Average",
    "load-avg-value",
    [0, 10],
  );
  const updateUptimeChart = createChart(
    "uptime-chart",
    "Uptime (s)",
    "uptime-value",
    [0, 100000],
  );

  async function updateData() {
    let delay = POLL_INTERVAL_MS;

    try {
      const data = await fetchData();

      updateCpuChart(data.cpu);
      updateMemoryChart(data.memory);
      updateDiskChart(data.disk);
      updateSwapChart(data.swap);
      updateCpuFreqChart(data.cpu_freq);
      updateCpuCoresChart(data.cpu_cores);
      updateCpuThreadsChart(data.cpu_threads);
      updateLoadAvgChart(
        Array.isArray(data.load_avg) ? data.load_avg[0] : undefined,
      );
      updateUptimeChart(data.uptime);

      setStatus(null);
    } catch (error) {
      console.error("Failed to update system resource data:", error);
      setStatus(error.message || "request failed");
      delay = RETRY_INTERVAL_MS;
    } finally {
      setTimeout(updateData, delay);
    }
  }

  updateData();
});
