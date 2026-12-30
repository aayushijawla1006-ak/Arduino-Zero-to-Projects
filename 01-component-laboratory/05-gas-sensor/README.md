# 05 · Gas and Smoke Detector (MQ-2) — Raw Readings

**Difficulty:** Beginner+ · **Estimated time:** ~40 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Previous](../04-servo-motor/README.md) · [All modules](../README.md) · [Next →](../06-ultrasonic-sensor/README.md)

## Learning objectives
- Explain how the MQ-2's resistance change becomes a 0–1023 reading on A0.
- Record a clean-air baseline before choosing any threshold.
- State why simulation numbers are not ppm and not a safety reading.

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
Open the [Tinkercad simulation](https://www.tinkercad.com/things/4MhITNXosI7-gas-and-smoke-sensor?sharecode=slhLJ9gJc2kdhL_atpr6ge8t6HUEnfaMToHOZAWwFcU) and press **Start Simulation**, open Serial Monitor, change the gas concentration slider in Tinkercad and watch numbers move.

## G · Troubleshooting — five classic mistakes
1. Readings never change — analog wire not on A0, or slider untouched.
2. Readings jump wildly — loose GND/divider connection.
3. Alarm never triggers — there is no threshold code yet; that arrives in the Level 4 Smart Home.
4. Real sensor reads nonsense at first — MQ-2 needs warm-up.
5. Treating sim numbers as real ppm — they are uncalibrated; never claim safety readings.

## H · Verify by doing
Prove it in the simulation:

- [ ] Open Serial Monitor, move the gas slider, and record the lowest (clean-air) and highest readings you see.
- [ ] Confirm the original blocks only print — no threshold, LED or alarm fires at any value.
- [ ] Pick a threshold from your recorded baseline (not from thin air) and justify it in one sentence.

## I · Mini challenge
Record clean-air baseline, then add an LED that lights above a threshold you justify from your readings.

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/4MhITNXosI7-gas-and-smoke-sensor?sharecode=slhLJ9gJc2kdhL_atpr6ge8t6HUEnfaMToHOZAWwFcU)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [analogRead() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/analog-io/analogread/)
- 🎬 **Watch:** ▶ [Gas & Smoke Detector — Block Coding](https://www.youtube.com/watch?v=ddQUlrxESEU) — 5:42 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Gas Detector with Gas Sensor & LED — Block Coding](https://www.youtube.com/watch?v=cHQgAc_J-u8) — 8:58 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Gas Sensor — Gas Leakage Detector](https://www.youtube.com/watch?v=dHBh7_6NGBE) — 9:16 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain Gas and Smoke Detector (MQ-2) to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with one change I should try in the simulation.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I completed every Section H verify-by-doing check in the simulation.
- [ ] I attempted the mini challenge.

← [Previous](../04-servo-motor/README.md) · [Next →](../06-ultrasonic-sensor/README.md)
