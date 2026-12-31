"""Synthetic contract-record tests. No media, actual hashes, or claimed render."""
import importlib.util
import json
import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("render_contract", ROOT / "scripts/validate_render_contract.py")
MODULE = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MODULE)
validate = MODULE.validate
# Synthetic digest fixtures deliberately limited to this test; no actual image receipts.
SOURCE, PROFILE, CLIP, FINAL = "a" * 64, "b" * 64, "c" * 64, "d" * 64


def plan():
    return json.loads((ROOT / "examples/native-render-contract.json").read_text(encoding="utf-8"))


def simulated_completed():
    p = plan()
    p.update(state="technical_complete", source_sha256=SOURCE, profile_sha256=PROFILE)
    for shot in p["shots"]:
        shot["receipt"] = dict(source_sha256=SOURCE, profile_sha256=PROFILE,
                               clip_sha256=CLIP, decoded_ok=True,
                               decoded_frames=24, width=1280, height=720,
                               delivery_fps=24, native_samples_checked=24)
    p["review"]["structural"] = "pass"
    p["final_receipt"] = dict(source_sha256=SOURCE, profile_sha256=PROFILE,
                              file_sha256=FINAL, decoded_ok=True, decoded_frames=72,
                              width=1280, height=720, delivery_fps=24,
                              audio_sample_count=144000, audio_sample_rate=48000)
    return p


class NativeContractTests(unittest.TestCase):
    def test_planned_has_no_fake_receipts(self):
        result = validate(plan())
        self.assertEqual((result["planned_native_samples"], result["receipted_shots"]), (72, 0))
        self.assertIn("no artifact", result["evidence_scope"])

    def test_held_rate_uses_cut_local_ceiling(self):
        p = plan()
        p.update(native_fps=12, delivery_fps=30, total_frames=72)
        p["audio"]["sample_count"] = 115200
        for shot in p["shots"]:
            shot["native_samples"] = 10
        self.assertEqual(validate(p)["planned_native_samples"], 30)

    def test_audio_exact_boundary(self):
        p = plan()
        p["audio"]["sample_count"] += 1
        with self.assertRaisesRegex(ValueError, "audio sample count"):
            validate(p)

    def test_gap_rejected(self):
        p = plan()
        p["shots"][1]["start_frame"] += 1
        with self.assertRaisesRegex(ValueError, "discontinuous"):
            validate(p)

    def test_duplicate_id_rejected(self):
        p = plan()
        p["shots"][1]["id"] = p["shots"][0]["id"]
        with self.assertRaisesRegex(ValueError, "duplicate"):
            validate(p)

    def test_native_false_count_rejected(self):
        p = plan()
        p["shots"][0]["native_samples"] -= 1
        with self.assertRaisesRegex(ValueError, "native sample count"):
            validate(p)

    def test_boolean_dimensions_rejected(self):
        p = plan()
        p["width"] = True
        with self.assertRaises(ValueError):
            validate(p)

    def test_render_requires_revision_locks(self):
        p = plan()
        p["state"] = "rendering"
        with self.assertRaisesRegex(ValueError, "lock source"):
            validate(p)

    def test_partial_render_valid_but_not_complete(self):
        p = simulated_completed()
        p["state"] = "rendering"
        p["final_receipt"] = None
        p["shots"][2]["receipt"] = None
        self.assertEqual(validate(p)["receipted_shots"], 2)

    def test_mixed_revision_rejected(self):
        p = simulated_completed()
        p["shots"][1]["receipt"]["source_sha256"] = "f" * 64
        with self.assertRaisesRegex(ValueError, "mismatched render revision"):
            validate(p)

    def test_wrong_decoded_dimensions_rejected(self):
        p = simulated_completed()
        p["shots"][0]["receipt"]["width"] = 640
        with self.assertRaisesRegex(ValueError, "wrong decoded dimensions"):
            validate(p)

    def test_failed_decode_rejected(self):
        p = simulated_completed()
        p["shots"][1]["receipt"]["decoded_ok"] = False
        with self.assertRaisesRegex(ValueError, "missing full decode"):
            validate(p)

    def test_completed_receipt_required_every_shot(self):
        p = simulated_completed()
        p["shots"][2]["receipt"] = None
        with self.assertRaisesRegex(ValueError, "every shot"):
            validate(p)

    def test_completed_records_not_a_quality_pass(self):
        p = simulated_completed()
        result = validate(p)
        self.assertEqual(result["receipted_delivery_frames"], 72)
        self.assertEqual(result["review"]["visual"], "not_tested")
        self.assertEqual(result["review"]["listening"], "not_tested")

    def test_wrong_final_audio_rejected(self):
        p = simulated_completed()
        p["final_receipt"]["audio_sample_count"] -= 1
        with self.assertRaisesRegex(ValueError, "final audio timeline"):
            validate(p)

    def test_unreviewed_quality_status_rejected(self):
        p = simulated_completed()
        p["review"]["visual"] = "pass"
        with self.assertRaisesRegex(ValueError, "reviewed state"):
            validate(p)

    def test_reviewed_requires_listening(self):
        p = simulated_completed()
        p["state"] = "reviewed"
        p["review"]["visual"] = "pass"
        with self.assertRaisesRegex(ValueError, "review not complete"):
            validate(p)

    def test_simulated_full_review_record_valid(self):
        p = simulated_completed()
        p["state"] = "reviewed"
        p["review"].update(visual="pass", listening="pass")
        self.assertEqual(validate(p)["state"], "reviewed")


if __name__ == "__main__":
    unittest.main()
