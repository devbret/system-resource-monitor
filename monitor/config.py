import logging
import os

HOST = os.environ.get("HOST", "127.0.0.1")
PORT = int(os.environ.get("PORT", "5000"))
SAMPLE_INTERVAL_S = float(os.environ.get("SAMPLE_INTERVAL", "1"))
STALE_AFTER_S = SAMPLE_INTERVAL_S * 5

if SAMPLE_INTERVAL_S <= 0:
    raise SystemExit("SAMPLE_INTERVAL must be a positive number of seconds")

LOG_LEVEL = os.environ.get("LOG_LEVEL", "INFO").upper()
logging.basicConfig(level=LOG_LEVEL)
logging.getLogger("werkzeug").setLevel(LOG_LEVEL)
