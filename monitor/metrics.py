import time

import psutil

from .config import SAMPLE_INTERVAL_S


def collect_metrics():
    cpu = psutil.cpu_percent(interval=SAMPLE_INTERVAL_S)
    freq = psutil.cpu_freq()
    return {
        "cpu": cpu,
        "memory": psutil.virtual_memory().percent,
        "disk": psutil.disk_usage("/").percent,
        "network": psutil.net_io_counters()._asdict(),
        "swap": psutil.swap_memory().percent,
        "cpu_freq": freq.current if freq else 0,
        "cpu_cores": psutil.cpu_count(logical=False) or 0,
        "cpu_threads": psutil.cpu_count(logical=True) or 0,
        "load_avg": psutil.getloadavg(),
        "uptime": int(time.time() - psutil.boot_time()),
        "sampled_at": time.time(),
    }
