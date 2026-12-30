# 08 · PIR Motion Detector

**Difficulty:** Beginner+ · **Estimated time:** ~40 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Previous](../07-ldr-street-light/README.md) · [All modules](../README.md) · [Next →](../09-motor-driver/README.md)

## Learning objectives
- Explain what this component does and where it is used.
- Identify its pins and wire it safely.
- Run Aayushi's Tinkercad simulation and predict its behaviour.
- Debug the five classic mistakes below.

## A · Introduction
A PIR (passive infrared) sensor detects moving warm bodies — security lights, automatic doors, occupancy sensing. 'Passive' means it emits nothing; it watches infrared change.

## B · Internal working
A pyroelectric element behind a Fresnel lens sees zones of infrared. A warm body crossing zones creates a changing signal, and the module outputs digital HIGH.

## C · Component identification
- VCC → 5 V
- OUT (signal) → pin 7
- GND → GND

## D · Circuit connections (verified from Aayushi's copied project)
<a href="circuit.png"><img src="circuit.png" width="100%" alt="Genuine Tinkercad capture of this circuit"></a>

> 📸 Complete circuit — full Arduino, all components and wires visible. Click to view full-size.

- PIR signal → pin 7, 5 V, GND
- Red LED → pin 9, green LED → pin 8, each via resistor to GND

## E · Code — copy it, run it, change it

Text-mode Arduino C++, transcribed exactly from Aayushi's copied project.

```cpp
int motionStatus;

void setup() {
  Serial.begin(9600);
  pinMode(8, OUTPUT);
  pinMode(9, OUTPUT);
}

void loop() {

  motionStatus = digitalRead(7);

  if (motionStatus) {
    digitalWrite(8, HIGH);
    digitalWrite(9, LOW);
  }

  else {
    digitalWrite(8, LOW);
    digitalWrite(9, HIGH);
  }
}
```

**The idea:** PIR on pin 7 reports motion as a simple HIGH/LOW. Motion → green (pin 8) on, red (pin 9) off. Stillness → the reverse. Two LEDs, one decision.

## F · How to test
Open the [Tinkercad simulation](https://www.tinkercad.com/things/bOS6c39B35c-pir-motion-detector?sharecode=eeh51vyMSG_2zV9-SIxnD4GHA1vQ4RrtbO9af8c_RFM) and press **Start Simulation**. Trigger motion in the simulation: green lights. Stop: red returns. Two LEDs make state unmissable.

## G · Troubleshooting — five classic mistakes
1. Always HIGH — sensor retriggering / simulated motion left on.
2. Never triggers — OUT wire not on pin 7.
3. Both LEDs on — outputs not set as opposite pairs in both branches.
4. Real PIR triggers randomly — warm-up time, sunlight, heaters nearby.
5. Reading analog pin for a digital sensor — PIR OUT is digital here.

## H · Knowledge check

**MCQ 1. PIR detects…**
- A. Sound
- B. Moving infrared change
- C. Gas
- D. Light level

<details><summary>Answer</summary>

**B** — Warm bodies crossing lens zones.
</details>

**MCQ 2. Signal pin in this build…**
- A. D8
- B. D9
- C. D7
- D. A0

<details><summary>Answer</summary>

**C** — Verified D7.
</details>

**MCQ 3. Green LED on means…**
- A. No motion
- B. Motion detected
- C. Error
- D. Low battery

<details><summary>Answer</summary>

**B** — Per verified code.
</details>

**Think 1. Why two LEDs instead of one?**

<details><summary>Answer</summary>

Positive indication of both states; 'LED off' alone could mean broken.
</details>

**Think 2. Why can't PIR see through glass well?**

<details><summary>Answer</summary>

Glass blocks the infrared wavelengths PIR uses.
</details>

**Debugging challenge. Red and green both stay on. Which code shape causes this?**

<details><summary>Answer</summary>

Setting one LED without clearing the other in a branch.
</details>

## I · Mini challenge
Add a 5-second hold: green stays on 5 s after last motion.

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/bOS6c39B35c-pir-motion-detector?sharecode=eeh51vyMSG_2zV9-SIxnD4GHA1vQ4RrtbO9af8c_RFM)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [digitalWrite() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalwrite)
- 🎬 **Watch:** ▶ [Motion Detection using PIR — Block Coding](https://www.youtube.com/watch?v=bmMZ73-ygGU) — 4:08 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Motion Detector with LED & PIR — Block Coding](https://www.youtube.com/watch?v=xJh_OB7PaOs) — 9:27 · EAZYTRONIC
- 🎬 **Watch:** ▶ [PIR Motion Sensor Tutorial](https://www.youtube.com/watch?v=PHpY_2R8O08) — 7:34 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain PIR Motion Detector to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with 3 questions for me.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I answered the knowledge check.
- [ ] I attempted the mini challenge.

← [Previous](../07-ldr-street-light/README.md) · [Next →](../09-motor-driver/README.md)
