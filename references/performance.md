# Acting and locomotion module

## Performance implementation
- Give actor a verb per shot: resist, conceal, study, attempt, appease, defend, tease, reconsider. Pose intent before facial animation.
- Reserve neutral idle for genuine listening; subtle eye tracking, small weight changes, blink and breathing prevent mannequin poses. Avoid gratuitous head bob, synchronized idle loops and perpetual lip motion.
- Animate anticipation, action, contact, recovery. Use held key poses and asymmetry where they express feeling. Give each character posture and gesture signature rather than skin-color variants of a universal rig.
- For dialogue, block shoulders, hips, hand gesture and gaze before lip syncing. Animate speech only for the speaking character, and preserve reaction time. Track speaker/listener eyelines and visual focus.
- For embarrassment use closed posture, eye avoidance, slower response, small hand activity or a tasteful cheek-color cue suited to model. For fear use an actual spatial retreat or freezing action, not a facial sticker alone. Don't overplay every beat.
- Feet plant with contact IK as appropriate; animate knee flexion and center of mass transfer. No sliding or unreal toe-ground overlap. Run may use exaggerated staging, but inspect stride and speed independently at delivery FPS.
- Props need physically plausible attachments. Lock held hands to animated object when appropriate, preserve pickup/drop continuity, no clipping through furniture. Use separate interaction tests for each complex prop.
- Touch/contact between two characters should use deliberate staging; avoid floating heads, interpenetration and unexplained posture changes.
- For recurring comic reactions, vary intensity and timing; let a held silence or physical prop become a payoff when meaningful (don't leave long dead pauses).

## Motion QA
12–20 second native-resolution acting proof: dialogue, a two-step walk/turn with the camera moving relative to actor, seated interaction, reaction expression, and pickup/place. Compare front/profile and shot-size readability. Review consecutive frames at foot-plant and prop-contact events; do not infer smoothness from one still.
