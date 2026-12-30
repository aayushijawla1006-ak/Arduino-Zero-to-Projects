# 09 · DC Motor with Motor Driver (L293D)

**Difficulty:** Intermediate · **Estimated time:** ~55 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Previous](../08-pir-sensor/README.md) · [All modules](../README.md) · [Next →](../10-lcd-display/README.md)

## Learning objectives
- Explain what this component does and where it is used.
- Identify its pins and wire it safely.
- Run Aayushi's Tinkercad simulation and predict its behaviour.
- Debug the five classic mistakes below.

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

## H · Knowledge check

**MCQ 1. An H-bridge controls…**
- A. Brightness
- B. Motor direction
- C. Distance
- D. Temperature

<details><summary>Answer</summary>

**B** — It routes current either way through the motor.
</details>

**MCQ 2. Inputs here are…**
- A. D9/D10
- B. D6/D7
- C. A0/A1
- D. D3/D4

<details><summary>Answer</summary>

**B** — Verified blocks.
</details>

**MCQ 3. Direction changes every…**
- A. 200 ms
- B. 2 s
- C. 10 s
- D. Never

<details><summary>Answer</summary>

**B** — Verified wait blocks.
</details>

**Think 1. Why separate motor supply from logic supply in real builds?**

<details><summary>Answer</summary>

Motors draw surges and noise that reset microcontrollers.
</details>

**Think 2. How would you add speed control?**

<details><summary>Answer</summary>

PWM on the enable pin (analogWrite) — duty cycle sets average voltage.
</details>

**Debugging challenge. Motor spins one way and never reverses, though blocks alternate. Suspects?**

<details><summary>Answer</summary>

One input wire (D6 or D7) not actually reaching the driver, or a dead driver channel.
</details>

## I · Mini challenge
Add PWM speed ramp-up before each direction change.

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/9Fk9RTF3Q6W-dc-motor-with-driver?sharecode=_yC8glXyuCV6Zn2tUB0BuiD0u3QUlbwtyVOKKrVEC14)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [digitalWrite() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalwrite)
- 🎬 **Watch:** ▶ [DC Motor Control with L293D Driver IC — Block Coding](https://www.youtube.com/watch?v=KTEZGv4A0ZY) — 7:23 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Arduino Car Control with L293D — Block Coding](https://www.youtube.com/watch?v=4EXVWAPThxc) — 11:14 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain DC Motor with Motor Driver (L293D) to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with 3 questions for me.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I answered the knowledge check.
- [ ] I attempted the mini challenge.

← [Previous](../08-pir-sensor/README.md) · [Next →](../10-lcd-display/README.md)
