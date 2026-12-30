# What If Animation Skill

A practical agent skill for original animated hypothetical stories: **story → cast → acting → world → sound → timed shots → verified render → illustrated packaging**.

This is a public-safe edition of a modular production workflow. It includes original written guidance, production templates and an optional original, data-driven fictional mobile-screen renderer. It is not a channel clone, a downloadable film, a model pack or a full 3D animation engine.

## Quickstart

After the repository has been published:

```bash
git clone https://github.com/dhyey0051/what-if-animation-skill.git
cd what-if-animation-skill
```


1. Give your coding/creative assistant [SKILL.md](SKILL.md) and your own original premise, intended runtime, cast, visual constraints and authorized tools.
2. Read only the relevant [references](references/) module at each stage.
3. Use [the shot-manifest template](examples/shot-manifest.json) and [story template](examples/story-template.md) to plan a testable short proof before rendering a whole episode.
4. For fictional phone props, start a local HTTP server from this folder and open the standalone demo:

```bash
python -m http.server 8000
# Open http://localhost:8000/examples/phone-preview.html
```

Browse 17 fictional device states. No accounts or APIs, no network requests beyond the local demo.

![Standalone fictional scene phone screen](examples/phone-preview.png) The renderer exports the canvas drawing and an optional external 3D-prop adapter.

## Production workflow

| Stage | What the skill specifies | Evidence to review before advancing |
| --- | --- | --- |
| Story | One truthful hypothetical rule, scene goals, dialog, escalation, comic setup/payoff, resolution | Complete script and timed table read |
| Cast | Original identity locks, dimensional anatomy, rig, silhouette, clothing and expressions | Native front/side/rear views, gesture and expression tests |
| Acting | Anticipation, action, recovery, specific gaze, planted feet, object interaction, localized blush | Native motion proof; speaking/listening reaction timing and contact |
| World | Editable original 3D sets, lighting and texture, consistent axes and props | Establishing shots and continuity map |
| Camera | Purposeful inserts, dialogue two-shots, reaction cuts, spatial logic | Frame-accurate shot plan and preview |
| Phone | Fictional mobile data, physical phone, plausible state and readable story text | Canvas tests and 3D prop camera checks |
| Audio | Distinct original/authorized voices, intention, pronunciation, timing, music and effects | Actual voice audition, lip timing, decoded audio and mix |
| Render | Native frames, approved checkpoints, exact delivery duration and decode verification | Per-segment counts/hashes and final stream QA |
| Packaging | Original illustrated avatars, one visual contradiction, mobile-safe hierarchy | Full and 160×90 thumbnail checks; explicit release approval |

Every production stage has a real review gate. Users can provide an existing engine and licensed assets rather than build everything from scratch. Visual and audio references inform general techniques, never direct reproduction of another creator's protected work.

## What has been demonstrated

A private original **12-minute 2.5D narrative production** exercised this workflow from original character creation and staging through dialogue, realistic fictional phone UI, targeted revision, render and final encoded delivery. The finished private master is deliberately not included here. These figures are documented from the actual project manifest and final decoder verification, not estimates:

| Verified production proof | Result |
| --- | ---: |
| Duration | 720.000 seconds |
| Native spatial resolution | 1280 × 720 |
| Delivery frame rate | 30 frames/sec |
| Delivery frame count | 21,600 |
| Contiguous planned cuts | 152 |
| Timed speaking/narration turns | 192 |
| Native rendered sample cadence | 12 samples/sec, cut-local |
| Planned native sample frames | 8,669 |
| Newly rendered native samples | 8,465 |
| Reused non-dialogue cuts | 3, exact original source spans retimed and checked |
| Phone-containing cuts identified | 41 |
| Segment completion gate | 152/152 with exact frame counts |
| Final video/audio | H.264 / AAC 48 kHz stereo, both exactly 720 s |
| Decode gate | Full final video decoded successfully; all 21,600 frames counted |

The production used a 12-samples-per-second motion-rendering schedule with held frames to deliver a nominal 30 fps MP4; it is **not** 30 distinct fully rendered motion frames per second. Three approved non-dialogue cuts were reused from exact packet-matched source spans instead of rerendered. The faster render path was checked on eight exact same-frame comparisons: 33.2–36.4 dB PSNR and 1.06–1.66 mean absolute color difference on a 0–255 scale. This shows visual fidelity to the stock renderer on those sampled frames, not mathematical identity or universal frame quality. Automatic checking also logged 530 left/right head-edge warnings across 12 cuts; these are real limitations, not hidden or described as zero-warning visual results. Full decode proves technical integrity, not flawless framing, acting or artistic quality. The complete movie, original recurring character meshes, environments, voice recordings and score remain outside this repository.

The reusable public phone module is separately tested with 17 invented example states. It supports configurable chat styles, messages, voice notes, fictional attachments, calls, calendar and notices, lock screen, camera/storage, charging, editing, upload, and video state. Its physical phone builder takes external engine helpers, so the standalone demo is **not** an included full 3D rendering engine.

## Included

- Story hooks, escalation, dialogue, comedy and payoff.
- Original character identity locks, pose and expression guidance, motion and hand-contact checks.
- Grounded environments, framing, continuity, speech and cut timing.
- Original/authorized audio and subtitle/cue QA.
- Independent illustrated thumbnail workflow, mobile-size review.
- Browser-native phone canvas, schema, 17 sample states and tests.
- Provenance and quality gates.

## Test

```bash
node --test tests/phone.test.mjs
python scripts/validate_manifest.py examples/shot-manifest.json
```

All 17 canvas screen states were also drawn at 1024×2009 in a real Chromium test, verified as nonblank with zero JavaScript errors. Tests use Node's built-in test runner and Python standard library. The browser demo requires a modern browser with Canvas 2D. External 3D-engine integration depends on your own project.

## Provenance and rights

Only the original generalized workflow, original vector UI code, fictional states and original templates are included. No source-reference recordings, copied characters, original episode artwork/audio/film, third-party kit source or documentation, model weights, service credentials, or private project data are bundled. See [NOTICES.md](NOTICES.md). No open-source license is granted by this package unless the copyright holder separately chooses one.

## Repository layout

```text
SKILL.md                 Agent entry point and production order
references/              Focused story, visual, audio and QA modules
assets/phone/phone_ui.js  Original reusable phone canvas and adapter
examples/                Fictional state registry, schema, demo, templates
scripts/                 Frame-accurate shot manifest validator
tests/                   Dependency-free state validation tests
NOTICES.md               Scope and rights boundary
```

## Limitations and responsible use

- This is a skill and example toolkit, not a turnkey movie generator or pretrained model. It does not supply an animation engine, rig assets, reference corpus, voice model or soundtrack.
- An assistant following the skill still needs approved story, available tools, independently authored or authorized assets and a human review gate.
- The reference-analysis method distinguishes observed evidence from inference. Do not claim a full inspection from isolated previews or reproduce copyrighted reference media.
- Native texture/state tests do not establish integration quality in arbitrary 3D engines. Verify your own engine, rig and camera.
- Publishing a public repository is not the same as publishing a film. No episode media or private workspace data is included. The owner has not selected a reuse license; license pending.
