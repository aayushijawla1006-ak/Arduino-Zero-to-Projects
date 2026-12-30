# Level 4 · Multi-Sensor Smart Home Monitoring System
← [Level 3](../../03-circuit-integration/README.md) · **Next →** [Level 5](../../05-blocks-to-cpp/README.md)

> **Educational Tinkercad simulation only — not a real or certified home security system.** Sensor values are simulated and uncalibrated.

▶ [Open Aayushi's simulation](https://www.tinkercad.com/things/j2nBKdFDOFA-multi-sensor-smart-home-monitoring-system?sharecode=1d7zg58IcJM6XY9qPIFBYHqIAecliBQyu4PtRoV5OdU)

<a href="circuit.png"><img src="circuit.png" width="100%" alt="Genuine capture of the integrated circuit"></a>

> 📸 Complete circuit — full Arduino, all components and wires visible. Click to view full-size.

## Problem & objectives
Combine five subsystems learned individually into one monitoring system: automatic lighting, motion detection, gas sensing, a servo door simulation, and an LCD status display.

## Components (verified)
Arduino Uno, breadboard, 16×2 LCD, micro servo, PIR sensor, gas sensor, LDR, 250 kΩ potentiometer (LCD contrast), blue LED, and 5 × 1 kΩ resistors.

## Verified pin map (from block code)
| Subsystem | Pin |
|---|---|
| LDR (light) | A0 |
| PIR (motion) | D3 |
| Gas sensor | A1 |
| Servo (door) | D4 |
| Shared output (light/motion indicator) | D2 |
| LCD RS/E/DB4/DB5/DB6/DB7 | 11 / 9 / 8 / 7 / 6 / 5 |

## How the blocks behave (verified)
1. **Lighting:** LDR ≤ 255 → pin 2 HIGH, else LOW.
2. **Motion:** PIR = 1 → pin 2 HIGH. The else-branch contains only a stray `pir` block — it writes nothing, so it no longer overwrites the LDR result. Net effect: pin 2 is HIGH when it is dark **OR** motion is detected, LOW only when it is light and still. (Earlier version set pin 2 LOW in the else-branch, which silently cancelled the light logic; Aayushi's updated original fixes that in effect, though a single combined decision would still be cleaner — see code note below.)
3. **Gas:** value printed to serial; gas < 150 → servo 0°, else servo 90° (door simulation opens on high gas — discuss: is that the safe direction?).
4. **LCD:** prints `Hey` on row 0 and `Aayushi Kumari` on row 1 — a greeting, not live sensor values yet.

```mermaid
flowchart TD
  LDR[LDR A0] --> C1{<=255?} --> P2[Pin 2]
  PIR[PIR D3] --> C2{motion?} --> P2
  GAS[Gas A1] --> C3{<150?} --> SV[Servo D4: 0 or 90 deg]
  GAS --> SER[Serial print]
  LCD[LCD: Hey / Aayushi Kumari]
```

## The blocks — and the equivalent code

<a href="blocks.png"><img src="blocks.png" width="520" alt="Clean Tinkercad code blocks for the Multi-Sensor Smart Home system"></a>

*Clean blocks-only view — click to zoom.*

> 💡 **How pin 2 really behaves in the updated blocks:** the LDR check writes pin 2 first (HIGH if dark, LOW if light). The PIR check can only force it HIGH on motion — its else-branch holds a stray `pir` block that does nothing. So the indicator ends up ON for darkness **OR** motion, which is the behaviour you want. The code below is faithful to the blocks; the commented one-line version shows the cleaner single-decision way to write the same logic.

**Equivalent Arduino C++** (faithful to Aayushi's updated blocks):

```cpp
#include <LiquidCrystal.h>
#include <Servo.h>

LiquidCrystal lcd(11, 9, 8, 7, 6, 5);  // RS, E, DB4, DB5, DB6, DB7
Servo servo;

void setup() {
  Serial.begin(9600);
  pinMode(2, OUTPUT);   // shared light/motion indicator
  pinMode(3, INPUT);    // PIR
  servo.attach(4);      // door servo
  lcd.begin(16, 2);
}

void loop() {
  int ldr = analogRead(A0);
  int pir = digitalRead(3);
  int gas = analogRead(A1);

  // Lighting first: dark -> indicator ON, light -> OFF.
  if (ldr <= 255) {
    digitalWrite(2, HIGH);
  } else {
    digitalWrite(2, LOW);
  }
  // Motion can only force it ON; no else-write, so the
  // LDR result survives. Net effect: dark OR motion.
  // Cleaner equivalent: digitalWrite(2, (ldr <= 255 || pir == 1) ? HIGH : LOW);
  if (pir == 1) {
    digitalWrite(2, HIGH);
  }

  Serial.println(gas);
  if (gas < 150) {
    servo.write(0);
  } else {
    servo.write(90);
  }

  lcd.setCursor(0, 0);
  lcd.print("Hey");
  lcd.setCursor(0, 1);
  lcd.print("Aayushi Kumari");
}
```

## Testing procedure
Start simulation. Vary light, trigger PIR, raise gas slider **one at a time**, predicting pin 2, servo and serial output *before* each change:

| Test | Expected |
|---|---|
| Dark (LDR ≤ 255), still | Pin 2 HIGH |
| Dark, motion | Pin 2 HIGH |
| Light, motion | Pin 2 HIGH (motion forces it on) |
| Light, still | Pin 2 LOW — the only LOW case |
| Gas < 150 | Servo 0°, gas value on serial |
| Gas ≥ 150 | Servo 90° |
| Always | LCD shows `Hey` / `Aayushi Kumari` (greeting, not live values) |

## Troubleshooting
- Indicator ON in daylight → motion is forcing pin 2 HIGH (by design); check PIR state before blaming the LDR.
- LCD blank or faint → adjust the 250 kΩ potentiometer (contrast); check RS/E/DB4–DB7 wiring against the pin map (11/9/8/7/6/5).
- Servo moves at surprising gas level → threshold 150 vs your observed baseline.
- Subsystems interfere → test one at a time (Level 3 rule).

## Improvements to build next
1. Rewrite pin 2 as one explicit decision (`dark OR motion`) and delete the stray `pir` block — same behaviour, clearer intent.
2. LCD shows real LDR/gas values.
3. Gas alarm LED/buzzer with baseline-justified threshold.
4. Rewrite in Text C++ (Level 5) with non-blocking timing.

## Checklist
- [ ] I can trace each subsystem from sensor to output.
- [ ] I can explain why pin 2 ends up as dark-OR-motion, and how the earlier else-write broke it.
- [ ] I know why this must never be claimed as a real security system.

## 🎬 Watch — automation, door, gas, PIR, LCD
- 🎬 **Watch:** ▶ [IR Remote Control Home Automation](https://www.youtube.com/watch?v=mofAv6-2e08) — 13:58 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Automatic Door Closer — Arduino Door](https://www.youtube.com/watch?v=Qu1hliS0Qv0) — 11:49 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Gas Sensor — Gas Leakage Detector](https://www.youtube.com/watch?v=dHBh7_6NGBE) — 9:16 · EAZYTRONIC
- 🎬 **Watch:** ▶ [PIR Motion Sensor Tutorial](https://www.youtube.com/watch?v=PHpY_2R8O08) — 7:34 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Print Your Name in LCD — Text Coding](https://www.youtube.com/watch?v=JkEP_0k0-MI) — 10:48 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
