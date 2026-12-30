# 04 · Servo Motor with Push Button

**Difficulty:** Beginner+ · **Estimated time:** ~45 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Previous](../03-push-button/README.md) · [All modules](../README.md) · [Next →](../05-gas-sensor/README.md)

## Learning objectives
- Explain how pulse width commands servo angle (0° vs 90° here).
- Trace button D3 → servo D6, with the red LED on D9 mirroring the press.
- Explain why a wired component does nothing until code drives it.

## A · Introduction
A servo moves to a commanded angle and holds it — robot arms, door locks, steering. It contains a motor, gears and control electronics in one package.

## B · Internal working
Arduino sends a PWM pulse train; pulse width encodes angle (roughly 1 ms = 0°, 2 ms = 180°). The servo's internal controller drives its motor until the shaft matches.

## C · Component identification
- Signal (orange/yellow) → PWM-capable pin
- Power (red) → 5 V
- Ground (brown/black) → GND

## D · Circuit connections (verified from Aayushi's copied project)
<a href="circuit.png"><img src="circuit.png" width="100%" alt="Genuine Tinkercad capture of this circuit"></a>

> 📸 Complete circuit — full Arduino, all components and wires visible. Click to view full-size.

- Servo signal → pin 6, servo GND → GND
- Red LED anode → pin 9 via resistor to GND
- Push button via resistor to GND, red wire to 5 V
- Button read on pin 3 in blocks; one green wire's endpoints (and the servo's power lead) were not readable in the capture, so they are not claimed here

**Real debugging lesson (verified):** in the original, the red LED on pin 9 was wired but no block drove it. The pin-9 blocks were added in the copied project (documented in Section E) — a component in the circuit is not automatically in the program.
## E · Code — copy it, run it, change it

Blocks project. The clean blocks view:

<a href="blocks.png"><img src="blocks.png" width="520" alt="Clean Tinkercad code blocks: read button on pin 3, servo on pin 6 to 90 or 0 degrees, LED on pin 9"></a>

*Clean blocks-only view — click to zoom.*

> 🔧 **Documented fix:** in Aayushi's original blocks the red LED on pin 9 was wired but **never driven**. The two pin-9 blocks (HIGH when pressed, LOW when released) were **added by Muse in the copied project only** — the original is untouched. A component in the circuit is not automatically in the program; that was the lesson, now fixed in the copy.

**Equivalent Arduino C++** (same logic as the blocks above, including the added LED):

```cpp
#include <Servo.h>

Servo servo;
const int buttonPin = 3;
const int servoPin = 6;
const int ledPin = 9;   // LED blocks added in the copy (see note above)

void setup() {
  Serial.begin(9600);
  pinMode(buttonPin, INPUT);
  pinMode(ledPin, OUTPUT);
  servo.attach(servoPin);
}

void loop() {
  int button = digitalRead(buttonPin);
  Serial.println(button);

  if (button == 1) {
    servo.write(90);
    digitalWrite(ledPin, HIGH);
  } else {
    servo.write(0);
    digitalWrite(ledPin, LOW);
  }
}
```

## F · How to test
Open the [Tinkercad simulation](https://www.tinkercad.com/things/7g9gTDh792z-push-button-control-servo-motor?sharecode=Bvehz_KyLVzI-nZ3MJEePe3XZKw1NDKdzmXeo9qhoE8) and press **Start Simulation**. Hold the button: servo swings to 90° and the red LED on pin 9 lights. Release: back to 0°, LED off. Watch serial values change 1 ↔ 0.

## G · Troubleshooting — five classic mistakes
1. Servo jitters — weak 5 V supply; real servos often need separate power.
2. Servo never moves — signal wire on wrong pin vs code.
3. Servo slams end stops — commanding beyond its range.
4. Button reads random — no pull-down resistor.
5. LED never lights — in the original blocks it was wired but never driven (fixed in the copy, Section E); check the pin-9 blocks exist.

## H · Verify by doing
Prove it in the simulation:

- [ ] Hold the button: servo at 90°, LED on D9 lit, serial printing 1. Release: 0°, LED off, serial 0.
- [ ] Change 90 to 45 in a copy, predict the new resting angle, then run.
- [ ] Delete the two pin-9 blocks in a copy and confirm the LED goes dead — wired ≠ driven.

## I · Mini challenge
Invert the LED: lit at 0°, dark at 90°. Then try a middle angle (45°) while the button is held for 2 seconds.

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/7g9gTDh792z-push-button-control-servo-motor?sharecode=Bvehz_KyLVzI-nZ3MJEePe3XZKw1NDKdzmXeo9qhoE8)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [Servo library — official Arduino documentation](https://docs.arduino.cc/libraries/servo/)
- 🎬 **Watch:** ▶ [Push Button Control LED & Servo Motor — Block Coding](https://www.youtube.com/watch?v=HFuvQavc7so) — 6:29 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Servo Motor Control — Block Coding](https://www.youtube.com/watch?v=j6UWGfaPzWI) — 4:30 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain Servo Motor with Push Button to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with one change I should try in the simulation.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I completed every Section H verify-by-doing check in the simulation.
- [ ] I attempted the mini challenge.

← [Previous](../03-push-button/README.md) · [Next →](../05-gas-sensor/README.md)
