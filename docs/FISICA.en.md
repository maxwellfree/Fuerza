# Geometric model and external moments · English

## What the model represents

The atlas reconstructs 120 poses per cycle from the figure’s trajectories. It calculates six geometric angles: elbow flexion, knee flexion, hip angle, arm orientation relative to vertical, ankle angle, and trunk orientation relative to vertical. An angle is shown only when its range exceeds 3° during that cycle. These are coordinates of the animated model, not clinical measurements, and they do not by themselves describe a joint’s full three-dimensional motion.

For each pose, the app separately estimates the external gravitational moment about seven axes: wrist, elbow, shoulder, ankle, knee, hip, and trunk relative to the hip. Moments are not summed across joints. Each contribution follows:

```text
τ = r × (m g)
```

`r` runs from the joint to the segment’s center of mass; `m g` is its weight. The displayed value is the absolute magnitude of the moment projected onto an approximate local axis. It is expressed in N·m and changes with posture, assumed segment mass, and configured load.

## Assumptions

- Gravity: 9.8066 m/s², vertically downward.
- Segment centers of mass are approximated with fixed fractions of segment length.
- Reference masses: upper arm 1.864572 kg; forearm 1.534315 kg; hand 0.44 kg; thigh 7 kg; lower leg 3.3 kg; foot 1 kg; trunk 30 kg.
- Local axes use cross products between adjacent segments. A global fallback axis is used when an almost straight pose does not define an axis reliably.
- Load application point varies by exercise: hand/forearm, leg, knee, or trunk region. Mass and distance can be adjusted when supported by the exercise type.

## Limitations

This is a static external estimate of gravity. It does not calculate internal muscle moments, tendon or joint forces, acceleration, inertia, real-world technique, ground reaction, or pulley, cable, machine, and support forces. Therefore, it is not muscle force and does not predict injury, perceived effort, or a safe load.

For machine and supported exercises, omitting those forces can make the real result very different. The values illustrate how geometry and gravity affect the figure under these assumptions; they are not a training prescription.

## Implementation

`transferir.js` builds angles and poses; `biomecanica.js` calculates external moments (`momentosArticulares15`); `atlas.js` presents cards and curves synchronized with the animation.
