# 05 · Gas and Smoke Detector (MQ-2) — Raw Readings

**Difficulty:** Beginner+ · **Estimated time:** ~40 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Previous](../04-servo-motor/README.md) · [All modules](../README.md) · [Next →](../06-ultrasonic-sensor/README.md)

## Learning objectives
- Explain what this component does and where it is used.
- Identify its pins and wire it safely.
- Run Aayushi's Tinkercad simulation and predict its behaviour.
- Debug the five classic mistakes below.

## A · Introduction
The MQ-2 senses combustible gases and smoke. It is the nose of this course: gas alarms, kitchen safety, air-quality monitors.

## B · Internal working
A heated sensing element changes resistance when gas molecules react on its surface. A voltage divider turns that resistance change into a voltage Arduino reads as 0–1023. Real MQ-2 sensors need warm-up time and calibration — simulation values are illustrative only.

## C · Component identification
- VCC → 5 V
- GND → GND
- Analog out → A0 (some modules also have digital out)
- Exact sensor pin mapping was not readable in the capture

## D · Circuit connections (verified from Aayushi's copied project)
<a href="circuit.png"><img src="circuit.png" width="100%" alt="Genuine Tinkercad capture of this circuit"></a>

> 📸 Complete circuit — full Arduino, all components and wires visible. Click to view full-size.

- Red leads → 5 V
- Green lead → A0
- Black lead → resistor → GND (divider)

## E · Code — copy it, run it, change it

Blocks project. The clean blocks view:

<a href="blocks.png"><img src="blocks.png" width="520" alt="Clean Tinkercad code blocks: read gas sensor on A0 and print to serial monitor"></a>

*Clean blocks-only view — click to zoom.*

**What the original blocks do — and only this:** read `gas` from A0, print it to serial, repeat. No threshold, no alarm, no LED. That is the correct first stage: observe raw numbers before inventing alarm limits.

**Equivalent Arduino C++** (faithful to the original blocks):

```cpp
void setup() {
  Serial.begin(9600);
}

void loop() {
  int gas = analogRead(A0);
  Serial.println(gas);
}
```

**Improved version — code only, not in the copied project.** Once you know your sensor's clean-air baseline, add a threshold. `400` below is an example value to tune from your own readings, not a safety limit:

```cpp
// Improved example (not in the original blocks)
const int threshold = 400;  // tune from YOUR baseline readings

void setup() {
  Serial.begin(9600);
}

void loop() {
  int gas = analogRead(A0);
  Serial.println(gas);

  if (gas > threshold) {
    Serial.println("WARNING: Gas detected");
  }
  delay(500);
}
```

## F · How to test
Open the [Tinkercad simulation](https://www.tinkercad.com/things/4MhITNXosI7-gas-and-smoke-sensor?sharecode=slhLJ9gJc2kdhL_atpr6ge8t6HUEnfaMToHOZAWwFcU) and press **Start Simulation**. Start simulation, open Serial Monitor, change the gas concentration slider in Tinkercad and watch numbers move.

## G · Troubleshooting — five classic mistakes
1. Readings never change — analog wire not on A0, or slider untouched.
2. Readings jump wildly — loose GND/divider connection.
3. Alarm never triggers — there is no threshold code yet; that is Module 12 territory.
4. Real sensor reads nonsense at first — MQ-2 needs warm-up.
5. Treating sim numbers as real ppm — they are uncalibrated; never claim safety readings.

## H · Knowledge check

**MCQ 1. MQ-2 output here is read as…**
- A. Digital HIGH/LOW
- B. Analog 0–1023
- C. PWM
- D. Serial text

<details><summary>Answer</summary>

**B** — `read A0` gives a 10-bit value.
</details>

**MCQ 2. Before setting an alarm threshold you should first…**
- A. Guess 500
- B. Observe clean-air baseline readings
- C. Add a buzzer
- D. Use delay

<details><summary>Answer</summary>

**B** — Thresholds come from measured baselines.
</details>

**MCQ 3. This project currently has…**
- A. A buzzer alarm
- B. Raw serial readings only
- C. LCD display
- D. Servo door

<details><summary>Answer</summary>

**B** — Verified: print only.
</details>

**Think 1. Why is raw-readings-first good engineering?**

<details><summary>Answer</summary>

You learn the sensor's normal range before deciding what 'danger' means numerically.
</details>

**Think 2. Why must this never be sold as a real gas alarm?**

<details><summary>Answer</summary>

Uncalibrated simulation, no certified sensing, no fail-safe design.
</details>

**Debugging challenge. Serial shows values but nothing warns you at high gas. Bug or missing feature?**

<details><summary>Answer</summary>

Missing feature: no comparison/threshold block exists yet. Add `if gas > threshold`.
</details>

## I · Mini challenge
Record clean-air baseline, then add an LED that lights above a threshold you justify from your readings.

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/4MhITNXosI7-gas-and-smoke-sensor?sharecode=slhLJ9gJc2kdhL_atpr6ge8t6HUEnfaMToHOZAWwFcU)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [digitalWrite() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalwrite)
- 🎬 **Watch:** ▶ [Gas & Smoke Detector — Block Coding](https://www.youtube.com/watch?v=ddQUlrxESEU) — 5:42 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Gas Detector with Gas Sensor & LED — Block Coding](https://www.youtube.com/watch?v=cHQgAc_J-u8) — 8:58 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Gas Sensor — Gas Leakage Detector](https://www.youtube.com/watch?v=dHBh7_6NGBE) — 9:16 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain Gas and Smoke Detector (MQ-2) to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with 3 questions for me.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I answered the knowledge check.
- [ ] I attempted the mini challenge.

← [Previous](../04-servo-motor/README.md) · [Next →](../06-ultrasonic-sensor/README.md)
