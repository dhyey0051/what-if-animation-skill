# Measured voice, original score and Foley

Keep narrative, voice, music and production choices separate from reference observations. Use original or properly authorized stock voices; never imitate a specific creator's vocal identity. Audition speaking intention, quiet emotion and final payoff against the actual scene. Distinct voice identity, delivery direction, pronunciation and natural pauses matter more than a numerical match to another production.

## Freeze real speech before editing

1. Render original line clips, then measure true utterance durations. Keep role/line ID, approved text, direction, source/permission, actual sample rate and sample count, speed, clip checksum and absolute start/end. Do not rely on estimated words per minute.
2. Fit scene windows and line starts to the measured clips. Preserve deliberate speech-free action/reaction intervals (the reveal, grip, physical consequence, choice, or settle). If a long gap is only accidental under-writing, add original narration that bridges new information or adjust the edit. Don't fill every gap with narration or stretch audio to a target.
3. Drive mouth motion from actual waveform or appropriately timed phoneme data; an RMS-derived envelope is not phoneme-perfect lip sync. Separate narrator-offscreen lines and on-screen speakers; animate listener expressions independently.
4. Maintain a frozen original audio revision with an exact duration/sample count. If the hook is approved, verify reused original opening PCM samples or hashes before re-exporting the rest. Do not silently change approved speech to fix an unrelated shot.

## Score and effects

Use the Sound plugin for original score by default, when available. If the existing original composition workflow uses another method, preserve it; if Sound is unavailable, use an appropriate original or authorized composition method. Never reconstruct, download, copy, extract, or imitate a recognizable source recording, melody, hook, or instrumental phrase.

Cue scoring by scene function: curiosity, playful contrast, escalation, action, vulnerable quiet, relief or closure. A cue ledger records entry/exit, purpose, transition/fade and speech/impact protection. Let some scenes work without score. A single continuous track needlessly flattens the story. Record independent dialogue, score and Foley/ambience stems. Set music and ambience beneath speech; duck with measured attack/release rather than indiscriminate compression. Use Foley from original or authorized sources, timed to actual visible actions, not arbitrary edits. Review a reveal or impact at dense native samples and place the sound at the real contact frame.

## Objective audio QA versus listening

- Confirm exact PCM sample count and duration at the selected sample rate, channel configuration, decode success, peaks/headroom, clipping and actual speech/music/ambience levels. Use exact total duration shared with the shot manifest.
- Run optional re-ASR on the **original final mix** and compare normalized expected text. Log discrepancy examples (numbers, contractions, proper names, omissions). ASR normalization and aligned word spans are estimates, not human listening, pronunciation certification, voice quality or emotion proof. Measure the union of actual speaking clip/sample windows separately from ASR-aligned word span.
- Do not infer source music identity, placements or emotion from RMS, speech occupancy or stills alone.
- Listen to the hook, representative quiet/emotional/action beats, every cut seam where timing changed and the complete final mix. If actual listening is unavailable, explicitly report that gap, do not claim perfect voice or balance, and collect review before final quality approval. A successful audio decode is integrity only.
