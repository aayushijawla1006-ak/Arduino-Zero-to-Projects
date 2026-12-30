# 09 · DC Motor with Motor Driver (L293D)

**Difficulty:** Intermediate · **Estimated time:** ~55 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Previous](../08-pir-sensor/README.md) · [All modules](../README.md) · [Next →](../10-lcd-display/README.md)

## Learning objectives
- Explain how an L293D H-bridge reverses a motor from D6/D7 logic inputs.
- Contrast this with Module 02's direct pin drive.
- State what you could not verify (exact L293D pin numbers) before rebuilding.

## A · Introduction
A motor driver is the muscle between Arduino's brain and a motor: it supplies real current, protects the board, and reverses direction safely. This fixes Module 02's direct-drive weakness.

## B · Internal working
Inside the L293D, an H-bridge of switches routes supply current through the motor either way. Two logic inputs (here D6/D7) choose direction; enable/PWM can control speed.

## C · Component identification
- Logic inputs ← D6, D7
- Motor outputs → DC motor
- Supply + GND rails on breadboard
- Exact L293D pin numbers were not readable in the capture — verify against the chip datasheet when rebuilding

## D · Circuit connections (verified from Aayushi's copied project)
<a href="circuit.png"><img src="circuit.png" width="100%" alt="Genuine Tinkercad capture of this circuit"></a>

> 📸 Complete circuit — full Arduino, all components and wires visible. Click to view full-size.

- Uno + breadboard + L293D + DC motor
- D6/D7 → driver inputs; 5 V/GND rails; motor → driver outputs

## E · Code — copy it, run it, change it

Blocks project. The clean blocks view:

<a href="blocks.png"><img src="blocks.png" width="520" alt="Clean Tinkercad code blocks: motor driver pins 6 and 7 alternate every two seconds"></a>

*Clean blocks-only view — click to zoom.*

**Equivalent Arduino C++** (faithful to the blocks):

```cpp
void setup() {
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);
}

void loop() {
  digitalWrite(7, LOW);
  digitalWrite(6, HIGH);
  delay(2000);          // spin one way for 2 seconds

  digitalWrite(7, HIGH);
  digitalWrite(6, LOW);
  delay(2000);          // reverse for 2 seconds
}
```

**The idea:** the L293D driver takes two logic inputs; swapping which one is HIGH reverses the motor. Compare Module 02 — same idea, but here the driver chip handles the motor current safely.

## F · How to test
Open the [Tinkercad simulation](https://www.tinkercad.com/things/9Fk9RTF3Q6W-dc-motor-with-driver?sharecode=_yC8glXyuCV6Zn2tUB0BuiD0u3QUlbwtyVOKKrVEC14) and press **Start Simulation**. Watch the motor reverse every 2 s. Compare with Module 02: same idea, safe hardware.

## G · Troubleshooting — five classic mistakes
1. Motor still — driver enable pin not powered/HIGH.
2. Motor weak — motor supply confused with logic supply.
3. One direction only — one input wire loose.
4. Chip hot — motor current beyond driver rating.
5. Arduino resets — shared weak supply, no decoupling.

## H · Verify by doing
Prove it in the simulation:

- [ ] Run it: direction reverses every 2 s, driven by swapping which of D6/D7 is HIGH.
- [ ] Set both inputs HIGH in a copy, predict the result (motor stops/brakes), then run.
- [ ] Point at where motor current flows now vs in Module 02 — that path is the whole lesson.

## I · Mini challenge
Add a stop pause between direction changes (both inputs LOW for 500 ms). Stretch, only if your build wires the L293D enable pin to a PWM pin: ramp speed with `analogWrite` on enable — the enable wiring was not readable in this capture, so check your own circuit first.

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/9Fk9RTF3Q6W-dc-motor-with-driver?sharecode=_yC8glXyuCV6Zn2tUB0BuiD0u3QUlbwtyVOKKrVEC14)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [digitalWrite() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalwrite)
- 🎬 **Watch:** ▶ [DC Motor Control with L293D Driver IC — Block Coding](https://www.youtube.com/watch?v=KTEZGv4A0ZY) — 7:23 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Arduino Car Control with L293D — Block Coding](https://www.youtube.com/watch?v=4EXVWAPThxc) — 11:14 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain DC Motor with Motor Driver (L293D) to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with one change I should try in the simulation.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I completed every Section H verify-by-doing check in the simulation.
- [ ] I attempted the mini challenge.

← [Previous](../08-pir-sensor/README.md) · [Next →](../10-lcd-display/README.md)
