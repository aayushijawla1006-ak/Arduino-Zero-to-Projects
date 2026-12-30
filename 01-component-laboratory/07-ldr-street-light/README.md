# 07 · Automatic Street Light (LDR)

**Difficulty:** Beginner+ · **Estimated time:** ~40 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Previous](../06-ultrasonic-sensor/README.md) · [All modules](../README.md) · [Next →](../08-pir-sensor/README.md)

## Learning objectives
- Explain what this component does and where it is used.
- Identify its pins and wire it safely.
- Run Aayushi's Tinkercad simulation and predict its behaviour.
- Debug the five classic mistakes below.

## A · Introduction
An LDR (light-dependent resistor / photoresistor) senses brightness. Street lights that switch themselves on at dusk are this exact circuit at city scale.

## B · Internal working
More light → lower resistance. In a voltage divider with a fixed resistor, the midpoint voltage moves with brightness; Arduino reads it on A0 as 0–1023 and a threshold decides day vs night.

## C · Component identification
- LDR leg 1 → 5 V
- LDR leg 2 → A0 and fixed resistor → GND (divider)
- LED anode → pin 5 via resistor

## D · Circuit connections (verified from Aayushi's copied project)
<a href="circuit.png"><img src="circuit.png" width="100%" alt="Genuine Tinkercad capture of this circuit"></a>

> 📸 Complete circuit — full Arduino, all components and wires visible. Click to view full-size.

- Yellow LED → pin 5 via resistor to GND
- LDR between 5 V and A0, resistor from A0 to GND

## E · Code — copy it, run it, change it

Text-mode Arduino C++, transcribed exactly from Aayushi's copied project.

```cpp
const int LDR = A0;
const int LED = 5;

int input;

void setup() {
  Serial.begin(9600);
  pinMode(LED, OUTPUT);
}

void loop() {

  input = analogRead(LDR);

  Serial.println(input);

  if (input <= 512) {
    digitalWrite(LED, HIGH);
  }
  else {
    digitalWrite(LED, LOW);
  }

  delay(200);
}
```

**The idea:** the LDR divider turns darkness into a number. At or below the midpoint (512) the "street light" switches on. Try changing 512 and watch when your light decides it is night.

## F · How to test
Open the [Tinkercad simulation](https://www.tinkercad.com/things/2KJtifQDAIB-automatic-street-light?sharecode=BLCZkitQMhHuc7x08DI2SQelHLupHMMxCN5PbFjVWTY) and press **Start Simulation**. Drag the light slider in Tinkercad: cover the sensor (dark) → LED on; bright → off. Note the serial value where it flips.

## G · Troubleshooting — five classic mistakes
1. LED always on/off — threshold far from actual readings; print values first.
2. Readings stuck — divider midpoint not connected to A0.
3. Flicker at dusk — single threshold, no hysteresis (advanced fix).
4. Inverted behaviour — divider legs swapped flips the relationship.
5. LED dim — series resistor too large.

## H · Knowledge check

**MCQ 1. In darkness, LDR resistance…**
- A. Falls
- B. Rises
- C. Vanishes
- D. Becomes capacitance

<details><summary>Answer</summary>

**B** — Less light, higher resistance.
</details>

**MCQ 2. Threshold in this code is…**
- A. 255
- B. 512
- C. 1023
- D. 100

<details><summary>Answer</summary>

**B** — Verified: ≤512 turns LED on.
</details>

**MCQ 3. A0 reading is…**
- A. HIGH/LOW
- B. 0–1023
- C. 0–255
- D. Degrees

<details><summary>Answer</summary>

**B** — 10-bit analog input.
</details>

**Think 1. Why print the value before choosing a threshold?**

<details><summary>Answer</summary>

Thresholds must match your divider's actual numbers, not guesses.
</details>

**Think 2. What is hysteresis and why do street lights need it?**

<details><summary>Answer</summary>

Different on/off thresholds prevent flickering at twilight.
</details>

**Debugging challenge. LED turns ON in bright light and OFF in dark. Two possible causes?**

<details><summary>Answer</summary>

Divider legs swapped, or comparison direction inverted in code.
</details>

## I · Mini challenge
Add hysteresis: on below 450, off above 580.

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/2KJtifQDAIB-automatic-street-light?sharecode=BLCZkitQMhHuc7x08DI2SQelHLupHMMxCN5PbFjVWTY)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [digitalWrite() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalwrite)
- 🎬 **Watch:** ▶ [Automatic Street Light with LDR — Block Coding](https://www.youtube.com/watch?v=7AZ7Aky9IWI) — 7:12 · EAZYTRONIC
- 🎬 **Watch:** ▶ [LDR Value Print in LCD — Street Light System](https://www.youtube.com/watch?v=Ye9Kny545D8) — 10:43 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain Automatic Street Light (LDR) to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with 3 questions for me.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I answered the knowledge check.
- [ ] I attempted the mini challenge.

← [Previous](../06-ultrasonic-sensor/README.md) · [Next →](../08-pir-sensor/README.md)
