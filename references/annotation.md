# Reference annotation protocol

Use only ordinary public metadata/viewer controls or user-authorized copies. Record precise scope. If source playback stalls, mark it unavailable and continue transcript/thumbnail study; don't infer an entire video from a hover sample.

## Evidence units
- Source: ID, URL, title, nominal runtime, access date, rights/provenance, transcript availability, video playback availability, thumbnail observed, duplicate group.
- Transcript row: start_sec, end_sec (next row if approximate), paraphrased beat type, narration/dialogue estimated (human verified if claimed), speaker/role, story state, goal, conflict, outcome, comic setup/payoff, callback ID, clue, emotional change; no copied lines in deliverable.
- Frame sample: source_id, exact timestamp/frame index if available, shot size, camera angle, character visible, head/body profile, depth cue, facial state, pose, prop contact, world anchor, lighting, observation vs inference.
- Motion window: start/end, playback/fps, action, pose stages, foot contact, eye direction, body turn, camera transition, occlusion, artifact, confidence.
- Thumbnail: subject count, emotional pairing, title alignment, focal face/prop, reading scale, composition type, warm/cool main colors, arrows/text function, difference from scene appearance.
- Story summary: 1 sentence hook, establishing timeframe, first visible payoff, escalation sequence, conflict/turn, earned close, one transferable pattern, one risk, explicit unknowns.
- Report each reference with observation status and links; aggregate only observed units. Identify duplicate transcripts before counting unique story samples. Do not treat views as a measure of CTR, retention, revenue or quality.

Future full analysis: inspect ten sparse frames per video plus visual windows around hook, first payoff, midpoint, conflict, reveal and ending; if authorized video files are provided, generate source-frame indices and inspect consecutive windows for motion and actual cut boundaries. Count captions/dialogue density separately from narrator; no claims based only on ASR-tag counts. Annotate audio placement generically only with authorized access; never extract or recreate protected music. Prioritize repeatable patterns supported by at least three distinct references.
