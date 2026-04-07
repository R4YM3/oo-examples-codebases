import time
from datetime import datetime


while True:
    print(f"[worker] python processed job at {datetime.utcnow().isoformat()}Z", flush=True)
    time.sleep(6)
