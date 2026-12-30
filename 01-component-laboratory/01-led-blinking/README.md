# 01 · LED Blinking — Three Colours, Three Speeds

**Difficulty:** Beginner · **Estimated time:** ~30 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Level 0](../../00-getting-started/README.md) · [All modules](../README.md) · [Next →](../02-dc-motor/README.md)

## Learning objectives
- Predict the order and speed of the three colours from the `for` loops and delays.
- Wire each LED anode/cathode correctly with a series resistor.
- Change one delay and predict the new pattern before running it.

## A · Introduction
An LED (light-emitting diode) turns electrical energy into light. It is the simplest output device: Arduino decides, LED shows. Indicators, traffic lights and status lamps are all this idea scaled up.

## B · Internal working
Current flowing one way through a semiconductor junction releases photons. The resistor in series limits that current so the LED is not destroyed — think of it as a narrow section of pipe limiting water flow.

## C · Component identification
- Anode (+) — longer leg
- Cathode (−) — shorter leg, flat edge on rim
- Series resistor — always use one with an LED on 5 V

## D · Circuit connections (verified from Aayushi's copied project)
<a href="circuit.png"><img src="circuit.png" width="100%" alt="Complete Tinkercad circuit: Arduino Uno, red/green/yellow LEDs, resistors and all wires"></a>

> 📸 Complete circuit — full Arduino, all components and wires visible. Click to view full-size.

- Red LED anode → pin 11, cathode → resistor → GND
- Green LED anode → pin 8, cathode → resistor → GND
- Yellow LED anode → pin 4, cathode → resistor → GND
- No breadboard in this build; resistor values were not readable in the capture

## E · Code — copy it, run it, change it

Text-mode Arduino C++, transcribed exactly from Aayushi's copied project — copy it, run it, change it.

```cpp
const int green=8;
const int red=11;
const int yellow=4;

void setup() {
  pinMode(red,OUTPUT);
  pinMode(green,OUTPUT);
  pinMode(yellow,OUTPUT);
}

void loop() {
//different blicnking speeds

  digitalWrite(red,LOW);
  digitalWrite(yellow,LOW);
//green 5 times blink
  for (int g=0;g<5;g++) {
    digitalWrite(green,HIGH);
    delay(300);
    digitalWrite(green,LOW);
    delay(300);
  }

  digitalWrite(green,LOW);

  digitalWrite(yellow,LOW);

  //red 5 times blink
  for (int r=0;r<5;r++) {
    digitalWrite(red,HIGH);
    delay(200);
    digitalWrite(red,LOW);
    delay(200);
  }
  digitalWrite(green,LOW);
  digitalWrite(red,LOW);

  //yellow 5 times blink
  for (int y=0;y<5;y++) {
    digitalWrite(yellow,HIGH);
    delay(100);
    digitalWrite(yellow,LOW);
    delay(100);
  }

}
```

**Read it as a story:** green blinks 5× slowly (300 ms), red 5× faster (200 ms), yellow 5× fastest (100 ms) — then `loop()` repeats the whole pattern.

## F · How to test
Open the [Tinkercad simulation](https://www.tinkercad.com/things/c0jDq9I8WaG-blink-led?sharecode=tb1hXSAR2NPY1x-9afyBjIgBBvFbA9yMljZ7p3A0c_8) and press **Start Simulation**: green flashes slowly five times, red faster, yellow fastest, then the pattern repeats forever.

## G · Troubleshooting — five classic mistakes
1. LED never lights — polarity reversed; swap legs.
2. LED very dim — resistor too large, or pin not set OUTPUT.
3. Nothing blinks — `delay()` missing, changes too fast to see.
4. Only one colour works — check that pin number in code matches the wire.
5. LED burnt in real life — no series resistor.

## H · Verify by doing
Prove it in the simulation:

- [ ] Run it: green 5× at 300 ms → red 5× at 200 ms → yellow 5× at 100 ms, then repeat.
- [ ] Change yellow's `delay(100)` to `delay(30)`, predict first, then run — near-steady flicker proves delay sets visible speed.
- [ ] Point at the line that turns each LED off; if green stayed on, that `LOW` line is your first suspect.

## I · Mini challenge
Add a fourth colour sequence, or make all three chase each other (one on at a time).

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/c0jDq9I8WaG-blink-led?sharecode=tb1hXSAR2NPY1x-9afyBjIgBBvFbA9yMljZ7p3A0c_8)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [digitalWrite() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalwrite)
- 🎬 **Watch:** ▶ [Blink LED with Arduino — Block Coding](https://www.youtube.com/watch?v=2JT7P92GKAg) — 9:04 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain LED Blinking to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with one change I should try in the simulation.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I completed every Section H verify-by-doing check in the simulation.
- [ ] I attempted the mini challenge.

← [Level 0](../../00-getting-started/README.md) · [Next →](../02-dc-motor/README.md)
