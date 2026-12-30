# Fictional phone production

Account for every held-phone and close-up insert, not only obvious chat macros. For each phone beat, track fictional contact, direction, time, battery, signal, charging, call or app state and the actor holding it. Use locally drawn UI, never actual messages, account records or downloaded screenshots.

## API

`assets/phone/phone_ui.js` exports `validatePhoneState(state)`, `drawPhoneScreen(texture, stateOrKey, registry)` and optional `buildPhoneProp(group, helpers, options)`. See `examples/phone-states.json` and `examples/phone-state.schema.json`.

The core renderer uses a portrait canvas of 1024×2009 or equivalent ratio at least 360 pixels wide. Rendering sets `texture.needsUpdate=true`. It validates a fictional state before drawing and refuses unreadable text rather than overflowing a screen.

```js
import { drawPhoneScreen } from './assets/phone/phone_ui.js';
const image = document.createElement('canvas');
image.width = 1024; image.height = 2009;
drawPhoneScreen({ image }, {
  app: 'chat', style: 'native', time: '08:42', battery: 67,
  signal: 3, wifi: true, name: 'Studio · Group',
  messages: [{ direction: 'in', sender: 'Jo', time: '08:40', body: 'Rehearsal is still on.' }]
});
```

Optional `buildPhoneProp` accepts engine helpers `{THREE,box,mesh,canvasTex,toon}` to make a physical screen, bezel and body layered in 3D. The engine and these helpers are external; this repository contains no third-party engine or project-specific model assets. Use the canvas texture directly with other engines.

Use named chat style options only where appropriate to a fictional story. Draw status icons, timestamps, incoming/outgoing bubbles, voice notes, attachments and read markers consistently. Preserve the same phone size/texture and actor contact across shots. Proprietary service names describe familiar interface conventions only; not affiliated or endorsed. No service logos or downloaded screenshots are included.

## QA

- Inspect each relevant camera at native resolution: text readable where story-critical, no floating battery label, orientation and crop intentional, finger grip connects to the actual device.
- Keep a fictional beat registry and reject invalid times, battery, unsupported states, stale textures or overlong messages.
- Test a front and three-quarter prop view in the external engine, plus all required Canvas 2D states.
- This repository's browser demo and tests exercise only the supplied fictional texture renderer and state validation. A full film, rig, soundtrack or 3D integration is not included.
