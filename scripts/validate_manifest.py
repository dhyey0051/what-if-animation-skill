"""Validate a contiguous frame-accurate episode plan, using the standard library."""
import json
import sys
from pathlib import Path

def validate(plan):
    for key in ("fps", "width", "height", "total_frames"):
        if type(plan.get(key)) is not int or plan[key] <= 0:
            raise ValueError(f"{key} must be a positive integer")
    seen_scenes, seen_shots = set(), set()
    cursor = 0
    for scene in plan["scenes"]:
        sid = scene["id"]
        if sid in seen_scenes or scene["start_frame"] != cursor:
            raise ValueError(f"Duplicate or discontinuous scene: {sid}")
        seen_scenes.add(sid)
        for shot in scene["shots"]:
            cid = shot["id"]
            if (cid in seen_shots or type(shot["start_frame"]) is not int or
                    type(shot["end_frame"]) is not int or shot["start_frame"] != cursor or
                    shot["end_frame"] <= cursor or not shot.get("camera") or not shot.get("action")):
                raise ValueError(f"Invalid shot: {cid}")
            seen_shots.add(cid)
            cursor = shot["end_frame"]
        if cursor != scene["end_frame"]:
            raise ValueError(f"Scene boundary mismatch: {sid}")
    if not seen_shots or cursor != plan["total_frames"]:
        raise ValueError("Missing or incorrect final frame")
    return {"scenes":len(seen_scenes),"shots":len(seen_shots),"frames":cursor,
            "duration_seconds":cursor/plan["fps"]}

if __name__ == "__main__":
    print(json.dumps(validate(json.loads(Path(sys.argv[1]).read_text())), indent=2))
