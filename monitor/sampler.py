import logging
import threading
import time

from .config import SAMPLE_INTERVAL_S
from .metrics import collect_metrics

logger = logging.getLogger(__name__)


class ResourceSampler:
    def __init__(self):
        self._lock = threading.Lock()
        self._ready = threading.Event()
        self._snapshot = None
        self._updated_at = None
        self._thread = None

    def start(self):
        with self._lock:
            if self._thread is not None:
                return
            self._thread = threading.Thread(
                target=self._run, name="resource-sampler", daemon=True
            )
            self._thread.start()

    def _run(self):
        while True:
            try:
                snapshot = collect_metrics()
            except Exception:
                logger.exception("Failed to sample system resources")
                time.sleep(SAMPLE_INTERVAL_S)
                continue
            with self._lock:
                self._snapshot = snapshot
                self._updated_at = time.monotonic()
            self._ready.set()

    def latest(self, timeout=None):
        self._ready.wait(timeout)
        with self._lock:
            if self._snapshot is None:
                return None, None
            return self._snapshot, time.monotonic() - self._updated_at


sampler = ResourceSampler()
