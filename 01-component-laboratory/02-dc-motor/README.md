# 02 · DC Motor — Spin and Reverse

**Difficulty:** Beginner · **Estimated time:** ~35 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Previous](../01-led-blinking/README.md) · [All modules](../README.md) · [Next →](../03-push-button/README.md)

## Learning objectives
- Explain what this component does and where it is used.
- Identify its pins and wire it safely.
- Run Aayushi's Tinkercad simulation and predict its behaviour.
- Debug the five classic mistakes below.

## A · Introduction
A DC motor converts electrical energy into rotation: fans, wheels, pumps. Unlike an LED it is a hungry, inductive load — which is why Module 09 exists.

## B · Internal working
Current through coils in a magnetic field creates torque. Reverse the current direction and the motor reverses. Two Arduino pins at opposite levels create that direction; swapping them reverses it.

## C · Component identification
- Two motor leads — polarity decides direction
- No +/− marking matters for learning: swap leads, direction swaps

## D · Circuit connections (verified from Aayushi's copied project)
<a href="circuit.png"><img src="circuit.png" width="100%" alt="Genuine Tinkercad capture of this circuit"></a>

> 📸 Complete circuit — full Arduino, all components and wires visible. Click to view full-size.

- Motor black lead → pin 9 (as wired)
- Motor red lead → pin 8
- No driver, no breadboard in this build
**Real debugging lesson (verified):** the wire is on pin 9 but the code drives pin 10. This is the single most common beginner bug — code and circuit disagreeing. It is kept here deliberately as a lesson, not hidden.
## E · Code — copy it, run it, change it

Text-mode Arduino C++, transcribed exactly from Aayushi's copied project.

```cpp
int IN1 = 10;
int IN2 = 8;

void setup() {

  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
}


void loop() {
  digitalWrite(IN1, HIGH);
  digitalWrite(IN2, LOW);



  delay(1000);
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, HIGH);
  delay(1000);
}
```

> ⚠️ **Real bug, kept on purpose:** the code drives pin **10** (`IN1`), but in the verified circuit the motor's black lead lands on pin **9**. Code and wiring disagree, so one direction may never be driven. Fix either the wire (→ pin 10) or the code (`IN1 = 9`) — and notice how you found it: by comparing code against circuit, pin by pin.

## F · How to test
Open the [Tinkercad simulation](https://www.tinkercad.com/things/9MhzYprteAd-dc-motor?sharecode=v2_8fbj4tpFE5uawecLwHA-XuEwqtA1vglFN89tf8ko) and press **Start Simulation**. Start simulation and watch direction change each second — then read the debugging note below before judging the result.

## G · Troubleshooting — five classic mistakes
1. Motor still — code pin and wire pin disagree (see bug note).
2. Motor only hums — supply too weak for a real motor; use a driver.
3. Arduino resets — motor current/noise; real builds need a driver + separate supply.
4. Motor spins one way only — one pin never changes state.
5. Sparks/noise in real life — inductive kickback; driver boards handle this.

## H · Knowledge check

**MCQ 1. Reversing a DC motor requires…**
- A. More voltage
- B. Reversing current direction
- C. A bigger resistor
- D. PWM only

<details><summary>Answer</summary>

**B** — Torque direction follows current direction.
</details>

**MCQ 2. Why is driving a motor directly from Arduino pins risky in real life?**
- A. Motors are loud
- B. Current draw can exceed pin limits
- C. Motors need AC
- D. Pins are analog

<details><summary>Answer</summary>

**B** — A pin supplies ~20 mA safely; motors want far more.
</details>

**MCQ 3. IN1=HIGH, IN2=LOW vs IN1=LOW, IN2=HIGH gives…**
- A. Same direction
- B. Opposite directions
- C. Motor off
- D. Short circuit

<details><summary>Answer</summary>

**B** — Opposite polarity, opposite spin.
</details>

**Think 1. What does a motor driver add that two pins cannot?**

<details><summary>Answer</summary>

Current capacity, protection, and safe direction/speed control (Module 09).
</details>

**Think 2. Why alternate every 1000 ms instead of 10 ms?**

<details><summary>Answer</summary>

A real motor needs time to spin up; rapid reversal just judders.
</details>

**Debugging challenge. Code says IN1=10 but the motor lead is on pin 9. What happens and what is the fix?**

<details><summary>Answer</summary>

Pin 10 toggles with nothing connected; the motor sees only pin 8 changing, so clean reversal fails. Fix wire to pin 10 or change IN1 to 9 — one source of truth.
</details>

## I · Mini challenge
Fix the pin mismatch, then make the motor run 2 s forward, pause 1 s, 2 s reverse.

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/9MhzYprteAd-dc-motor?sharecode=v2_8fbj4tpFE5uawecLwHA-XuEwqtA1vglFN89tf8ko)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [digitalWrite() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalwrite)
- 🎬 **Watch:** ▶ [DC Motor Operate with Arduino — Block Coding](https://www.youtube.com/watch?v=omqyCXT-zRk) — 3:41 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Arduino Interface with BO Motor](https://www.youtube.com/watch?v=t3prKfqIrI8) — 5:35 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain DC Motor to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with 3 questions for me.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I answered the knowledge check.
- [ ] I attempted the mini challenge.

← [Previous](../01-led-blinking/README.md) · [Next →](../03-push-button/README.md)
