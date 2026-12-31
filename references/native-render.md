# Verified native animation and resumable Blender rendering

This is a portable implementation and evidence contract for your own renderer and original project. The repository does not include a Blender scene builder, private cast/set assets, a render farm, source footage or model weights. Test in the available engine; Blender is an optional path, not the only supported renderer.

## Freeze the input revision before GPU work

Prepare a minimal portable project containing the exact locked shot plan, actor/set builder or authored scene files, original prop textures, original mix and other required assets. Keep media/reference corpus, unlicensed assets, private notes/paths, credentials, model weights and unrelated files outside the bundle. Use a relative-path manifest with byte length/SHA-256 of each member. Inspect the member paths before extraction; use a fresh dedicated output directory.

A render revision must bind **all render-relevant inputs**, including the plan, animation/rig and set sources, shader/material/texture and renderer scripts, audio revision, renderer version/profile/settings and resolution/sample/delivery rates. A same-named file or matching frame count is not enough. Any changed source enters a new render revision; reuse an untouched encoded segment only after reproducibly verifying its exact source dependency fingerprint, frame boundaries, settings, checksum and decode. Never blend mismatched output revisions.

## Verify renderer support and throughput

On an authorized machine read actual Blender version, renderer support, GPU device/driver/memory, available disk and FFmpeg/ffprobe. Run in a project-only background process. Avoid unrelated installation, active GUI disruption or model inference on a device reserved for rendering. Do not claim remote availability or exact GPU use solely from a preferred setting.

Blender engine identifiers differ across versions: a production test used `BLENDER_EEVEE_NEXT` in an older 4.x configuration but the installed 5.3 build accepted `BLENDER_EEVEE`. Instead of assuming a universal identifier, inspect or try only supported EEVEE identifiers in the actual isolated render scene and verify the successful assignment. Handle unsupported properties explicitly; never silently substitute Workbench or CPU output for a required GPU final. If Cycles GPU is selected, enumerate authorized available backends/devices, disable unwanted CPU devices, confirm actual renderer output and fail closed on unavailable acceleration. Verify image quality as well as successful process exit.

A proof consists of actual target-resolution frames from at least a phone/prop close-up and a character/action shot, followed by a short contiguous true-native sequence. Check frame sizes, subject/prop clarity and lighting. Compare cold-start vs sustained time, representative complexity and motion samples. Estimate completion from measured sustained throughput × remaining native frames plus per-shot setup, encoding, retries and review; report range and update from observed progress, not GPU brand or theoretical TFLOPS.

## Native samples are not delivery FPS

Use half-open intervals `[start_frame, end_frame)` on the delivery timeline; unique contiguous cuts start at zero and end at the expected total. Define the native evaluation cadence and exact sampling/hold/interpolation policy before rendering. A 660-second true 24 FPS render needs 15,840 rendered native positions. A 30 FPS encoded stream can contain held/interpolated states, so report planned native positions, newly rendered samples, reused verified samples, and delivered frames distinctly. Even different opaque file hashes do not prove meaningful motion; actual images and pose progression require review.

The optional [render contract](../examples/native-render-contract.json) uses one precise policy: integer native rate at or below integer delivery rate, cut-local zero-order hold, sample count per shot = ceil(delivery-frame-count × native-rate / delivery-rate). For true-native mode both rates are equal. The sample contract is an invented short **unrendered plan**, not evidence of generated footage. It has no fake receipts.

```bash
python scripts/validate_render_contract.py examples/native-render-contract.json
python -m unittest discover -s tests -p 'test_*.py'
```

## Per-shot batch, interruption and delivery

- Build set/cast once per shot where supported, then evaluate the real animation at each required native frame. Write each generated frame atomically with its exact shot-local index. On cancellation, never kill unrelated processes; checkpoint progress.
- Verify complete native indices and decode/check dimensions before encoding. Use compatible video settings (codec/profile, stream parameters, frame rate, dimensions, pixel format and color handling) across all segments; verify actual encoded counts/duration and full decoder success. A successful process exit or existence of an MP4 alone is insufficient.
- Seal each valid segment with source and render profile digests, clip hash, exact native/sample and delivery counts, technical inspection and warnings. Resume only recorded valid segments whose bytes/settings still verify. Remove only verified generated intermediates that you can safely recreate, never supplied assets.
- Assemble in manifest order and mux the separately frozen audio. Confirm exact end frame, duration, audio sample timeline/stream duration and complete decoded stream; container duration alone does not prove counts or sync. Keep source, logs and receipts distinct from output master. Document whether actual playback was available.
- Independently watch the result and inspect actual first/middle/last frames per shot plus dense consecutive native windows around the story-critical reveal, eye/contact, fall, foot and handoff moments. Verify focal crop, phone legibility, eyeline and occlusion (a successful ray check can miss adjacent geometry). Structural and technical tests are not a claim of artistic quality, perfect mesh collision, direct hearing or audience reaction.

The validator checks contract data, count arithmetic and evidence completeness only; it does **not** open movies or verify their hashes/decodes/visual quality. Checked receipts must still come from actual external tools and independent review. An intentionally empty or partially completed contract is a valid plan, not a completed movie.
