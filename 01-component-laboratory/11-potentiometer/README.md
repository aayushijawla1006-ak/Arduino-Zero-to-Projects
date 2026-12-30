# 11 · Potentiometer — Analog Input to PWM Brightness

**Difficulty:** Beginner+ · **Estimated time:** ~40 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Previous](../10-lcd-display/README.md) · [All modules](../README.md) · [Next: Programming →](../../02-arduino-programming/README.md)

## Learning objectives
- Explain what this component does and where it is used.
- Identify its pins and wire it safely.
- Run Aayushi's Tinkercad simulation and predict its behaviour.
- Debug the five classic mistakes below.

## A · Introduction
A potentiometer is a variable resistor you turn by hand: volume knobs, dimmers, joystick axes. It is the friendliest analog input there is.

## B · Internal working
The wiper slides along a resistive track, picking a voltage between GND and 5 V. Arduino reads 0–1023 on A0; `map()` rescales that to PWM 0–255 for LED brightness.

## C · Component identification
- Outer leg → 5 V
- Wiper (middle) → A0
- Outer leg → GND
- LED anode → pin 11 (PWM) via resistor

## D · Circuit connections (verified from Aayushi's copied project)
<a href="circuit.png"><img src="circuit.png" width="100%" alt="Genuine Tinkercad capture of this circuit"></a>

> 📸 Complete circuit — full Arduino, all components and wires visible. Click to view full-size.

- Potentiometer 5 V / wiper A0 / GND
- Yellow LED → pin 11 via resistor to GND

## E · Code — copy it, run it, change it

Blocks project. The clean blocks view:

<a href="blocks.png"><img src="blocks.png" width="520" alt="Clean Tinkercad code blocks: read potentiometer on A0, map to brightness, set pin 11"></a>

*Clean blocks-only view — click to zoom.*

**Equivalent Arduino C++** (faithful to the blocks):

```cpp
void setup() {
  Serial.begin(9600);
  pinMode(11, OUTPUT);
}

void loop() {
  int potValue = analogRead(A0);
  int brightness = map(potValue, 0, 1023, 30, 255);
  Serial.println(brightness);
  analogWrite(11, brightness);   // PWM brightness on pin 11
}
```

**Notice the floor of 30:** brightness maps to 30–255, not 0–255, so the LED never goes fully dark. Deliberate or accidental — either way, it is a design choice hiding in one number.

## F · How to test
Open the [Tinkercad simulation](https://www.tinkercad.com/things/coaSvLcDpya-potentiometer?sharecode=bS63e0996dqfhQavDdre1leabCL3BpYgq071ovfB5S4) and press **Start Simulation**. Turn the knob in simulation: LED brightness follows smoothly; serial shows both values.

## G · Troubleshooting — five classic mistakes
1. Brightness jumps full on/off — LED on non-PWM pin or digitalWrite used.
2. Reading stuck at 0/1023 — wiper not on A0.
3. LED never fully off — map floor is 30, by design here.
4. Reversed control — outer legs swapped.
5. Flickery reading — loose wiper connection.

## H · Knowledge check

**MCQ 1. analogRead range is…**
- A. 0–255
- B. 0–1023
- C. HIGH/LOW
- D. 0–5

<details><summary>Answer</summary>

**B** — 10-bit ADC.
</details>

**MCQ 2. analogWrite range is…**
- A. 0–1023
- B. 0–255
- C. 0–100
- D. HIGH/LOW

<details><summary>Answer</summary>

**B** — 8-bit PWM duty.
</details>

**MCQ 3. `map()` does what?**
- A. Moves pins
- B. Rescales a value between ranges
- C. Draws a map
- D. Reads serial

<details><summary>Answer</summary>

**B** — Linear rescaling.
</details>

**Think 1. Why is analogWrite not true analog voltage?**

<details><summary>Answer</summary>

It is fast digital switching (PWM); average effect looks analog to eyes/motors.
</details>

**Think 2. Why map to 30–255 instead of 0–255?**

<details><summary>Answer</summary>

Keeps a visible minimum glow — or a bug, depending on intent. Decide consciously.
</details>

**Debugging challenge. Knob works but LED snaps between off and full. Cause?**

<details><summary>Answer</summary>

Brightness written with digitalWrite, or LED on a non-PWM pin.
</details>

## I · Mini challenge
Control servo angle (Module 04) with the potentiometer instead of LED brightness.

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/coaSvLcDpya-potentiometer?sharecode=bS63e0996dqfhQavDdre1leabCL3BpYgq071ovfB5S4)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [digitalWrite() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalwrite)
- 🎬 **Watch:** ▶ [Servo with Potentiometer — Servo Motor Code](https://www.youtube.com/watch?v=pS8iDSiKTWM) — 5:35 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain Potentiometer to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with 3 questions for me.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I answered the knowledge check.
- [ ] I attempted the mini challenge.

← [Previous](../10-lcd-display/README.md) · [Next: Programming →](../../02-arduino-programming/README.md)
