"""Validate declared native samples and render receipts, not output pixels/files.

This reader does no file writes or render/encode. SHA values and decode booleans
are reported external evidence, never independently verified by this validator.
"""
import argparse
import json
import re
from pathlib import Path

_DIGEST = re.compile(r"[0-9a-f]{64}")


def require(condition, message):
    if not condition:
        raise ValueError(message)


def positive(obj, field):
    value = obj.get(field)
    require(type(value) is int and value > 0, f"{field} must be a positive integer")
    return value


def digest(value):
    return isinstance(value, str) and _DIGEST.fullmatch(value) is not None


def validate(plan):
    require(isinstance(plan, dict), "contract must be an object")
    require(type(plan.get("schema_version")) is int and plan["schema_version"] == 1,
            "schema_version must be 1")
    require(plan.get("evaluation_policy") == "cut_local_hold", "unsupported sample policy")
    state = plan.get("state")
    require(state in ("planned", "rendering", "technical_complete", "reviewed"),
            "invalid state")
    native = positive(plan, "native_fps")
    delivery = positive(plan, "delivery_fps")
    width, height, total = (positive(plan, k) for k in ("width", "height", "total_frames"))
    require(native <= delivery, "native rate exceeds delivery rate")
    audio = plan.get("audio")
    require(isinstance(audio, dict), "audio missing")
    sample_rate, sample_count = positive(audio, "sample_rate"), positive(audio, "sample_count")
    require(sample_count * delivery == total * sample_rate,
            "audio sample count does not match exact video duration")
    source = plan.get("source_sha256")
    profile = plan.get("profile_sha256")
    require((source is None and profile is None and state == "planned") or
            (digest(source) and digest(profile)), "lock source and render profile SHA-256")
    shots = plan.get("shots")
    require(isinstance(shots, list) and shots, "shots must be a nonempty list")
    seen, cursor, planned, verified = set(), 0, 0, 0
    verified_frames = 0
    for shot in shots:
        require(isinstance(shot, dict), "shot must be an object")
        sid = shot.get("id")
        require(isinstance(sid, str) and sid.strip() and sid not in seen, "invalid/duplicate shot id")
        seen.add(sid)
        start, end = shot.get("start_frame"), shot.get("end_frame")
        require(type(start) is int and type(end) is int and start == cursor and end > start,
                f"{sid}: invalid or discontinuous interval")
        count = end - start
        samples = (count * native + delivery - 1) // delivery
        require(positive(shot, "native_samples") == samples, f"{sid}: native sample count mismatch")
        cursor, planned = end, planned + samples
        rec = shot.get("receipt")
        if rec is None:
            continue
        require(isinstance(rec, dict), f"{sid}: receipt must be an object")
        require(state != "planned", f"{sid}: plan cannot claim receipts")
        require(rec.get("source_sha256") == source and rec.get("profile_sha256") == profile,
                f"{sid}: mismatched render revision")
        require(digest(rec.get("clip_sha256")), f"{sid}: invalid clip hash")
        require(rec.get("decoded_ok") is True, f"{sid}: missing full decode result")
        require(positive(rec, "decoded_frames") == count, f"{sid}: wrong decoded frame count")
        require(positive(rec, "width") == width and positive(rec, "height") == height,
                f"{sid}: wrong decoded dimensions")
        require(positive(rec, "delivery_fps") == delivery, f"{sid}: wrong decoded rate")
        require(positive(rec, "native_samples_checked") == samples, f"{sid}: native samples unchecked")
        verified, verified_frames = verified + 1, verified_frames + count
    require(cursor == total, "final frame boundary mismatch")
    review = plan.get("review")
    require(isinstance(review, dict), "review status missing")
    keys = ("structural", "visual", "listening")
    require(all(review.get(k) in ("not_tested", "partial", "pass", "fail") for k in keys),
            "invalid review status")
    final = plan.get("final_receipt")
    completed = state in ("technical_complete", "reviewed")
    require(completed or final is None, "unfinished contract cannot claim a final receipt")
    require(state == "reviewed" or (review["visual"] != "pass" and review["listening"] != "pass"),
            "final visual/listening pass requires reviewed state")
    if completed:
        require(verified == len(shots), "every shot needs a valid receipt")
        require(isinstance(final, dict), "completed render missing final receipt")
        require(final.get("source_sha256") == source and final.get("profile_sha256") == profile,
                "final receipt revision mismatch")
        require(digest(final.get("file_sha256")) and final.get("decoded_ok") is True,
                "missing final checksum or complete decode")
        require(positive(final, "decoded_frames") == total, "incorrect final frame count")
        require(positive(final, "width") == width and positive(final, "height") == height,
                "incorrect final dimensions")
        require(positive(final, "delivery_fps") == delivery, "incorrect final frame rate")
        require(positive(final, "audio_sample_count") == sample_count and
                positive(final, "audio_sample_rate") == sample_rate,
                "final audio timeline mismatch")
        require(review["structural"] == "pass", "structural gate not passed")
    if state == "reviewed":
        require(all(review[k] == "pass" for k in keys), "visual/listening review not complete")
    return {
        "state": state,
        "shots": len(shots),
        "receipted_shots": verified,
        "planned_native_samples": planned,
        "receipted_delivery_frames": verified_frames,
        "delivery_frames": total,
        "duration_seconds": total / delivery,
        "review": {k: review[k] for k in keys},
        "evidence_scope": "contract records only; no artifact, pixel, audio or aesthetic verification"
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("contract", type=Path)
    args = parser.parse_args()
    try:
        result = validate(json.loads(args.contract.read_text(encoding="utf-8")))
    except (ValueError, OSError) as exc:
        parser.exit(1, f"Invalid render contract: {exc}\n")
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
