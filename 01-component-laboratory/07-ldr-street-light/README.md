# 07 · Automatic Street Light (LDR)

**Difficulty:** Beginner+ · **Estimated time:** ~40 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Previous](../06-ultrasonic-sensor/README.md) · [All modules](../README.md) · [Next →](../08-pir-sensor/README.md)

## Learning objectives
- Explain the LDR voltage divider and why darkness lowers the A0 reading here.
- Find the exact serial value where the LED flips at threshold 512.
- Explain flicker at dusk and what hysteresis fixes.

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

## H · Verify by doing
Prove it in the simulation:

- [ ] Drag the light slider slowly and note the serial value where the LED switches — it should cross 512.
- [ ] Change 512 to 300 in a copy, predict whether the light now waits for deeper darkness, then run.
- [ ] Hover at the flip point and observe flicker; that is the problem Section I's hysteresis solves.

## I · Mini challenge
Add hysteresis: on below 450, off above 580.

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/2KJtifQDAIB-automatic-street-light?sharecode=BLCZkitQMhHuc7x08DI2SQelHLupHMMxCN5PbFjVWTY)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [analogRead() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/analog-io/analogread/)
- 🎬 **Watch:** ▶ [Automatic Street Light with LDR — Block Coding](https://www.youtube.com/watch?v=7AZ7Aky9IWI) — 7:12 · EAZYTRONIC
- 🎬 **Watch:** ▶ [LDR Value Print in LCD — Street Light System](https://www.youtube.com/watch?v=Ye9Kny545D8) — 10:43 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain Automatic Street Light (LDR) to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with one change I should try in the simulation.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I completed every Section H verify-by-doing check in the simulation.
- [ ] I attempted the mini challenge.

← [Previous](../06-ultrasonic-sensor/README.md) · [Next →](../08-pir-sensor/README.md)
