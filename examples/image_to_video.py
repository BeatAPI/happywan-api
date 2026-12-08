"""Image-to-video example for HappyWan via BeatAPI (happywan)."""
import json
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "python"))
from client import DEFAULT_MODEL, create_task, wait_for_task

if __name__ == "__main__":
    first_frame = os.environ.get("FIRST_FRAME_URL", "https://example.com/first-frame.png")
    payload = {
        "model": DEFAULT_MODEL,
        "prompt": "Gentle dolly-in camera movement with natural wind and soft golden-hour light shift.",
        "images": [first_frame],
        "duration": 5,
        "resolution": "720p",
        "aspect_ratio": "16:9",
    }
    task = create_task(payload)
    print("Submitted:", task["id"])
    print(json.dumps(wait_for_task(task["id"]), indent=2))
