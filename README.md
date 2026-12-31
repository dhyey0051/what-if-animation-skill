# What If Animation Skill — AI-assisted 2.5D storytelling

**An agent skill for creating original animated hypothetical stories**, with procedural scene planning, reusable character and performance guidance, frame-accurate shot manifests, dialogue timing, visual quality assurance, and a practical fictional phone renderer.

The workflow takes an original idea from **story → cast → acting → world → sound → timed shots → verified render → illustrated packaging**. It is designed for AI coding and creative assistants working with an existing animation engine and authorized assets, with reproducible examples and explicit human review gates.

![Actual completed example: original character reactions and lighting inside a coach](gallery/03-coach-reaction-lighting.jpg)

[Quickstart](#quickstart) · [Production workflow](#production-workflow) · [Verified results](#what-has-been-demonstrated) · [Screenshot gallery](#result-gallery--private-production-example-stills) · [Technical case study](#how-the-12-minute-proof-was-created) · [Tests](#test)

**Try the skill** by giving your assistant [SKILL.md](SKILL.md), providing a premise and available tools, and following the relevant modules. The repository includes original production guidance, a shot manifest validator, a standalone Canvas 2D fictional mobile UI and 17 editable demonstration states. It is not a channel clone, a downloadable film, a model pack or a full 3D animation engine.

## V4 workflow update

The long-form production extension includes a causal beat ledger, visible premise-reveal strategy, differentiated original cast and recurring-set continuity, exact same-view camera/phone clue workflow, measured speech and original sound, and a version-aware native Blender rendering checklist. A new dependency-free render contract separates an unrendered plan, partial receipts, technical completion and actual visual/listening review.

- [Long-form direction](references/long-form-production.md)
- [Measured voice, original score and effects](references/measured-audio.md)
- [Native frame checkpoints and GPU pilot](references/native-render.md)
- [Invented plan](examples/native-render-contract.json), [validator](scripts/validate_render_contract.py) and [changelog](CHANGELOG.md)

These are reusable workflow improvements, not a new finished-movie claim or aesthetic benchmark. Existing original case study, screenshots, phone examples and rights boundary remain intact.

## Quickstart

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

![Standalone fictional scene phone screen](examples/phone-preview.png)

The renderer exports the canvas drawing and an optional external 3D-prop adapter.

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

## Result gallery — private production example stills

These six **actual completed-render screenshots**, extracted from the original private 720p master and compressed to web-friendly JPEG, show what the workflow produced. They are not reference-channel images, generated thumbnail illustrations, generic concept art, or claims that the public skill contains the private production engine. All dialogue and in-story names shown on devices are fictional. Only these selected stills are published: the full episode and production assets remain private.

### 1. Original environment, staging and contact shadows
![Original school exterior with characters, transport, set dressing and grounded lighting](gallery/01-school-environment.jpg)

An exterior establishing composition shows original brick architecture, windows, path/road layers, stylized vegetation, practical setting details, character placement and grounded cast shadows. The bus frames the foreground action to establish spatial context.

### 2. Dimensional character rigs and outdoor continuity
![Original articulated lead characters and fictional outdoor scene](gallery/02-forest-performance.jpg)

The leads have recognizable silhouettes, layered hair, different clothing, coordinated scale, facial expression changes and articulated hands. The scene uses procedural trees, signage, path and colored lighting rather than a flat photograph.

### 3. Close character performance and warm lighting
![Coach interior two-shot with warm window illumination and visible emotional reaction](gallery/03-coach-reaction-lighting.jpg)

A close two-shot shows expressive gaze, cheeks and seated poses inside an original 3D coach interior. The repeating seat rows, window light and near/far occlusion create depth. Blush is a localized optional character expression rather than a permanently painted face.

### 4. Story-relevant fictional phone insert
![Native cinematic insert with a fictional group chat and device status bar](gallery/04-fictional-phone-insert.jpg)

This is an actual episode insert, using locally drawn fictional message data, readable status time, network icons, battery, message bubbles, and a physical bezel. The public package provides the generic texture renderer and fictional demonstration states, not the specific episode's message registry.

### 5. Multi-character staging and weather
![Original cast in a rain shelter with cool diffuse lighting](gallery/05-rain-shelter-cast.jpg)

A group shot demonstrates distinct supporting silhouettes, wardrobe, depth, shelter structure, flooring and weather-driven color. The subdued cool outdoor atmosphere contrasts with the warm interior palette.

### 6. Interior model depth and facial expression
![Original character expression and foreground-background depth in a classroom](gallery/06-classroom-character-depth.jpg)

An interior medium shot shows warm material tones, distinct faces, localized blush, clothing, face shading and positional layering around desks and furniture.

## How the 12-minute proof was created

The full private production was a layered filmmaking workflow, not a single prompt or a collection of still pictures. A short pilot established a visual direction before the longer episode. The private implementation used articulated procedural 3D models and sets, a WebGL rendering pipeline, an original scene planner, separate speech timing and compositing, and encoded cut checkpoints. The skill distills transferable decisions and test gates from that work without exposing the original production kit or private project data.

~~~mermaid
flowchart TD
    A[Original what-if premise] --> B[Scene-rich script and character objectives]
    B --> C[Original cast identity and rig approvals]
    B --> D[Dialogue audition and measured utterance timing]
    C --> E[Editable sets, props and lighting]
    D --> F[Scene and frame-accurate shot manifest]
    E --> F
    F --> G[Native motion proof and feedback]
    G --> H[Parallel native shot rendering]
    H --> I[Checkpoint and per-cut decode checks]
    I --> J[Exact-duration assembly and audio mux]
    J --> K[Final decode and representative visual QA]
    K --> L[Independent original illustrated thumbnail]
    G -. targeted corrections .-> C
    K -. repair selected cuts .-> H
~~~

### Stage 1 — From a hypothetical question to a story

We started with an original premise, not a copied script. The story planner created an understandable opening rule, a concrete personal goal, scene objectives and changes in relationships or information. Each scene needed an action as well as dialogue; a shot could not exist solely to fill runtime. Repeated narrative structures such as an awkward misunderstanding, a shared task and a later callback were treated as general storytelling devices.

The sequence was designed to close the central question as one standalone episode, incorporating character-specific dialogue and earned comic beats. The final production had 192 timed narrator/character turns over 720 seconds. The private script was revised through human feedback and timed read-through. The public story template provides the structure, but it does not supply the private plot or lines.

### Stage 2 — Making our characters dimensional and reusable

Rather than presenting static illustration cutouts as 3D animation, original recurring character identity was remapped into articulated geometry. Head volume, layered hairstyles, profile/depth, shoulders and limbs, hands, garment volumes and distinguishing face details were reviewed. Native front, three-quarter, side, rear and expression views helped identify geometry and silhouette issues before committing to a longer render.

The private cast construction used reusable character classes and a common pose interface. Expression controls separated gaze, blink, mouth/talking state, brows, posture and optional cheek blush. Original identity locks ensured the main character and other approved cast retained their visual signature through scene changes. Gesture and profile checks also surfaced user-requested improvements to body anatomy and expressions. Those checks and the design lock procedure are reusable; the original private models and their source are not distributed.

### Stage 3 — Procedural 3D locations and physical continuity

Environment assets were built as editable scene geometry: features such as architecture, seats, doors, railings, paths, interior furniture, vegetation and story signs were composed as separate spatial objects and materials. Camera positioning made their depth readable. Foreground occlusion, patterned surfaces, grounded shadows, contrasting local color and directional lighting created the stylized look.

Separate set/actor placement logic maintained a consistent spatial world. Environmental changes in daylight, rain and warmer evening light made the scenes feel different without reauthoring the cast. Prop placements were connected to character hands or logical locations. The private 3D scenes used actual geometry and a cel-shaded rendering system with outlines, shadow/contact shading and controlled postprocessing. The public repository contains guidance for this architecture, not its scene-builder code or third-party engine.

### Stage 4 — Acting, camera and cut selection

Each moment was blocked for location, cast, face/gesture and story prop. A suitable camera served a purpose: a wide established space; a medium showed body action; a paired close view showed interaction; an insert made a key object readable. Small actor poses, gaze changes, blinks, mouth states and lighting were applied at exact timeline positions.

The production planner organized 108 story beats into 152 contiguous final cuts. Cuts had explicit start/end frame numbers, camera/actor intent and prop continuity. After natural voice rendering, a new measured timeline was computed, preserving shot order and milestones where possible. Shot boundaries are the timing source of truth rather than arbitrary edit spacing. The public manifest validator checks positive dimensions, contiguous frame intervals, unique cut identifiers, and agreed total duration.

### Stage 5 — Voices, mouth timing, music and effects

Distinct original or authorized voice sources were auditioned and assigned by role. The dialogue render measured actual duration rather than relying on script word count. Silence between lines was budgeted, and the speaker timeline was converted to mouth timing so the correct speaking actor could animate while others react. After feedback that voices sounded unnatural, the audio revision used natural performance timing and checked speech intervals before final render.

The production's separate original sound plan included 26 scene-specific music cues and 27 Foley events, with environmental ambience and dialogue ducking. This was designed around changing story emotions rather than a single uninterrupted backing track. The audio/video master was assembled from scene timing and verified to finish at the same 720-second duration. The public skill includes original/authorized audio direction and timing QA, not voice models, recorded dialogue, music, Foley assets or a soundtrack generator.

### Stage 6 — Phone realism as a targeted improvement

The first visual review identified unrealistic phone displays. Rather than rerender every environment or alter approved character geometry, we isolated the phone component and its screen continuity. A physical device body, screen plane and bezel were coupled to a Canvas 2D screen texture. Screen content came from fictional story states instead of real chats or static screenshots.

We identified 41 phone-containing cuts. Status bar time, signal, Wi-Fi, battery, charging, message order/timestamp, contact header, calls and native app-state layouts were designed to be consistent. A macro insert was used where the information mattered; held phones remained part of the character's performance. A separate generic renderer was derived so future stories can specify their own fictional states. Only that reusable renderer and generic fictional sample registry are included here.

### Stage 7 — Rendering with checkpoints, native frame quality, and acceleration

Rendering was performed per cut, not as a single fragile whole-movie job. A manifest supplied exact frame intervals, a source fingerprint, a sample schedule, frame count and cut order. The WebGL scene was evaluated at real 1280 × 720 for the selected motion samples. The pipeline held the relevant native frame on the 30 fps delivery grid and encoded each segment.

This division allowed parallel rendering and selected re-rendering. Three workers processed independent cuts in batches. A GPU-capable local rendering path completed 35 cuts to help finish the final delivery, while the rest were handled in cloud/reuse workflows. The final project reused three approved non-dialogue original source spans only after confirming exact compressed-packet correspondence, duration compatibility, and full decode. The final rendering path used 8,465 newly sampled frames out of 8,669 planned cut-local motion samples. Held samples are explicit; this was not 21,600 distinct new renders.

When the cloud environment interrupted the render, persistent versioned source, cut manifest and verified batch checkpoints made recovery possible. Scene files, approved assets and work-in-progress were isolated rather than overwriting a previously approved master. We reduced expensive postprocessing sample parameters only after checking eight representative same-frame images against the prior stock renderer, preserving scene geometry, lighting, brush shading, contours, phone detail and expressions on those checks.

### Stage 8 — Final assembly and verification

Every segment was checked for its expected frame count, 720p dimensions, codec, delivery timing, source fingerprint, checksum and complete decode. Only then could segments be assembled in manifest order. Imported local-render cut batches were accepted only against the same locked fingerprint and boundaries. The completed 152-cut movie was muxed with separately prepared audio and checked across final seams, exact stream durations and representative phone/character shots.

The final 720-second master was fully decoder-verified with 21,600 video frames; technical verification is not a guarantee that every artistic choice is flawless. Automatic framing checks recorded 530 cropped-edge warnings across 12 cuts, and visual choices should be reviewed in any subsequent revision. The six screenshots above show actual selected output and are not claims of a flawless or automated filmmaking pipeline.

### Stage 9 — Feedback and packaging

The work advanced through preview and revision rather than a single large unattended pass: initial pilot, original model approval, expression refinements, revised screen art, natural voice timing, targeted renders, full QA, and original thumbnail illustration. A reusable thumbnail workflow distinguishes separate purpose-built key art from model-native frames. Phone-scale hierarchy, believable hands, original identity, honest story claims and each visual revision require review. Neither the finished private film, its soundtrack nor production thumbnail source is released here.

## Public renderer: a working example

The public package is small enough to try without a complex installation. After starting the local HTTP server, select one of the 17 example states. Use a JSON registry to drive your own canvas-based device prop.

~~~js
import { drawPhoneScreen, validatePhoneState } from './assets/phone/phone_ui.js';

const storyPhones = {
  rehearsal: {
    app: 'chat',
    style: 'native',
    time: '08:42',
    battery: 67,
    signal: 3,
    wifi: true,
    name: 'Studio · Group',
    messages: [
      { direction: 'in', sender: 'Jo', time: '08:40', body: 'Rehearsal is still on.' }
    ]
  }
};

const canvas = document.createElement('canvas');
canvas.width = 1024;
canvas.height = 2009;

validatePhoneState(storyPhones.rehearsal);
const texture = { image: canvas, needsUpdate: false };
const meta = drawPhoneScreen(texture, 'rehearsal', storyPhones);
document.body.append(canvas);
// meta records app, time and battery; the texture is marked updated.
~~~

For an existing compatible 3D engine, use the optional buildPhoneProp adapter by injecting your own geometric/canvas helpers, or map the generated canvas directly to a screen mesh. Keep the actor's grip and camera framing stable independently of changing screen data.

## What is included versus the private production implementation

| Public in this repository | Kept private / bring your own |
| --- | --- |
| Modular instructions and original workflow templates | Full original screenplay, dialogue, locked character/scene source |
| Shot-manifest validator and sample data | Production planner and full 152-cut timeline |
| Original reusable Canvas 2D phone UI and optional prop-builder interface | Private specific phone registry, original 3D set implementation, third-party engine |
| Fictional demo and node tests | Voice model, recordings, score, Foley, full audio mixer |
| Six selected completed-render screenshots | Full episode video and all original production artwork/film source |
| Quality-check workflow and measured case-study summary | Actual private full rendering system, render farms/workers and asset checkpoints |

This project demonstrates a transferable **production method**, not an automatic service or a downloadable animation engine. The actual episode used substantial original content, human review and coding. For a new video, supply your own creative choices, approved assets and tools.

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
python scripts/validate_render_contract.py examples/native-render-contract.json
python -m unittest discover -s tests -p 'test_*.py'
```

All 17 canvas screen states were also drawn at 1024×2009 in a real Chromium test, verified as nonblank with zero JavaScript errors. Tests use Node's built-in test runner and Python standard library. The browser demo requires a modern browser with Canvas 2D. External 3D-engine integration depends on your own project.

## Provenance and rights

Only the original generalized workflow, original vector UI code, fictional states and original templates are included. Six explicitly authorized original production screenshots are included as examples. No source-reference recordings, copied characters, private episode source artwork/audio/full film, third-party kit source or documentation, model weights, service credentials, or private project data are bundled. See [NOTICES.md](NOTICES.md). No open-source license is granted by this package unless the copyright holder separately chooses one.

## Repository layout

```text
SKILL.md                 Agent entry point and production order
references/              Focused story, visual, audio and QA modules
assets/phone/phone_ui.js  Original reusable phone canvas and adapter
examples/                Fictional state registry, schema, demo, templates
gallery/                 Six authorized, actual completed-render stills
scripts/                 Frame-accurate shot manifest validator
tests/                   Dependency-free state validation tests
NOTICES.md               Scope and rights boundary
```

## Limitations and responsible use

- This is a skill and example toolkit, not a turnkey movie generator or pretrained model. It does not supply an animation engine, rig assets, reference corpus, voice model or soundtrack.
- An assistant following the skill still needs approved story, available tools, independently authored or authorized assets and a human review gate.
- The reference-analysis method distinguishes observed evidence from inference. Do not claim a full inspection from isolated previews or reproduce copyrighted reference media.
- Native texture/state tests do not establish integration quality in arbitrary 3D engines. Verify your own engine, rig and camera.
- Publishing a public repository is not the same as publishing a film. Only the six selected stills are included; no episode video/audio or private workspace data is included. The owner has not selected a reuse license; license pending.
