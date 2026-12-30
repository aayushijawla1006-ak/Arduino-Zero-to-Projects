# 04 · Servo Motor with Push Button

**Difficulty:** Beginner+ · **Estimated time:** ~45 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Previous](../03-push-button/README.md) · [All modules](../README.md) · [Next →](../05-gas-sensor/README.md)

## Learning objectives
- Explain what this component does and where it is used.
- Identify its pins and wire it safely.
- Run Aayushi's Tinkercad simulation and predict its behaviour.
- Debug the five classic mistakes below.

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
- Button read on pin 3 in blocks; one green wire's endpoints were not readable in the capture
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
Open the [Tinkercad simulation](https://www.tinkercad.com/things/7g9gTDh792z-push-button-control-servo-motor?sharecode=Bvehz_KyLVzI-nZ3MJEePe3XZKw1NDKdzmXeo9qhoE8) and press **Start Simulation**. Hold the button: servo swings to 90°. Release: back to 0°. Watch serial values change.

## G · Troubleshooting — five classic mistakes
1. Servo jitters — weak 5 V supply; real servos often need separate power.
2. Servo never moves — signal wire on wrong pin vs code.
3. Servo slams end stops — commanding beyond its range.
4. Button reads random — no pull-down resistor.
5. LED never lights — see note below: it is wired but never driven.

## H · Knowledge check

**MCQ 1. A servo is commanded by…**
- A. Voltage level
- B. Pulse width
- C. Resistance
- D. Current direction

<details><summary>Answer</summary>

**B** — Pulse width encodes target angle.
</details>

**MCQ 2. In this project the button is read on pin…**
- A. 6
- B. 9
- C. 3
- D. A0

<details><summary>Answer</summary>

**C** — Blocks read pin 3.
</details>

**MCQ 3. Servo at 90° means…**
- A. Full speed
- B. Middle position
- C. Off
- D. Reversed

<details><summary>Answer</summary>

**B** — 90° is mid-travel.
</details>

**Think 1. Why print the button value to serial?**

<details><summary>Answer</summary>

You verify the input before blaming the output — debug in halves.
</details>

**Think 2. What would `else` removal cause?**

<details><summary>Answer</summary>

Servo would stay at 90° after first press instead of returning.
</details>

**Debugging challenge. LED is wired to pin 9 but never lights. Is the LED broken?**

<details><summary>Answer</summary>

Not necessarily — no block ever writes pin 9. Wired ≠ programmed; add a set-pin block.
</details>

## I · Mini challenge
Make the LED light exactly when the servo is at 90° — fixing the undriven LED.

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/7g9gTDh792z-push-button-control-servo-motor?sharecode=Bvehz_KyLVzI-nZ3MJEePe3XZKw1NDKdzmXeo9qhoE8)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [digitalWrite() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalwrite)
- 🎬 **Watch:** ▶ [Push Button Control LED & Servo Motor — Block Coding](https://www.youtube.com/watch?v=HFuvQavc7so) — 6:29 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Servo Motor Control — Block Coding](https://www.youtube.com/watch?v=j6UWGfaPzWI) — 4:30 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain Servo Motor with Push Button to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with 3 questions for me.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I answered the knowledge check.
- [ ] I attempted the mini challenge.

← [Previous](../03-push-button/README.md) · [Next →](../05-gas-sensor/README.md)
