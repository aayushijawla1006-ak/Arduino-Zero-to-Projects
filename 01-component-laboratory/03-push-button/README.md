# 03 · Push Button Controlling LED — Rebuild Module

**Difficulty:** Beginner · **Estimated time:** ~40 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Previous](../02-dc-motor/README.md) · [All modules](../README.md) · [Next →](../04-servo-motor/README.md)

## Learning objectives
- Explain what this component does and where it is used.
- Identify its pins and wire it safely.
- Run Aayushi's Tinkercad simulation and predict its behaviour.
- Debug the five classic mistakes below.

## A · Introduction
A push button is the simplest input: a human decision turned into HIGH or LOW. Every keypad, doorbell and game controller starts here.

## B · Internal working
Pressing bridges two contacts. A pull-down (or pull-up) resistor gives the pin a defined resting level so it never 'floats' and reads random values.

## C · Component identification
- 4 legs — opposite pairs connect when pressed
- One side → 5 V (or GND), other side → input pin + resistor to GND (pull-down)

## D · Circuit connections — rebuild starter
<a href="starter-circuit.svg"><img src="starter-circuit.svg" width="100%" alt="Rebuild starter diagram: push button to pin 2 with 10 kΩ pull-down to GND, LED with resistor to pin 8 — press = LED on"></a>

> 🎨 **This is a starter diagram, not a screenshot** — it shows the circuit *you* are about to build.

- 🔘 Button: one side → **5 V**, other side → **pin 2**, with a **10 kΩ pull-down** resistor from pin 2 to **GND**
- 💡 LED: **pin 8** → resistor → LED anode (+); LED cathode (−) → **GND**
- ⚡ Logic: **press = pin 2 HIGH = LED ON** · release = LOW = LED OFF
- ⚠️ Verified status: the shared Tinkercad canvas for this project is **empty** — 'No programmable components in this circuit.' There is no button, LED or code to document yet. This module is therefore a **rebuild-from-scratch guide**, not a completed experiment.

<details><summary>📭 Evidence — the shared canvas as received (empty)</summary>

<a href="circuit.png"><img src="circuit.png" width="100%" alt="The shared Tinkercad canvas — genuinely empty, nothing built yet"></a>

`circuit.png` is kept as honest evidence of the empty canvas — it is **not** the circuit to build. Build the starter diagram above instead.
</details>

## E · Code — copy it, run it, change it

> ⚠️ **Honest status:** the shared project canvas is empty — no circuit, no blocks, no code. Everything below was **created for learning; it is not present in the shared project.** Build it yourself; that is the module.

**Block recipe (build these blocks in Tinkercad):**

1. `forever`
2. &nbsp;&nbsp;`if` **read digital pin 2** `= 1` → **set pin 8 to HIGH**
3. &nbsp;&nbsp;`else` → **set pin 8 to LOW**

**Equivalent copyable code (created for learning):**

```cpp
// Starter code created for this rebuild module.
// It is NOT present in the shared (empty) project.
const int buttonPin = 2;
const int ledPin = 8;

void setup() {
  pinMode(buttonPin, INPUT);
  pinMode(ledPin, OUTPUT);
}

void loop() {
  int buttonState = digitalRead(buttonPin);
  digitalWrite(ledPin, buttonState);
}
```

Wire it as described in Section D (button → pin 2 with 10 kΩ pull-down to GND; LED + resistor → pin 8), then press = on, release = off.

## F · How to test
Open the [Tinkercad simulation](https://www.tinkercad.com/things/bBATPJyMIsE-push-button-control-led?sharecode=61MYYp4BIUYOGDJh__NFi9CX8CcNfzlKf8wFU_NHrdM) and press **Start Simulation**. After rebuilding: LED follows your finger — press = on, release = off.

## G · Troubleshooting — five classic mistakes
1. LED flickers untouched — floating input, no pull-down/pull-up resistor.
2. LED always on — button wired across the always-connected leg pair.
3. Press does nothing — input pin in code ≠ wired pin.
4. LED inverted — pull-up wiring reads LOW when pressed; invert logic.
5. Button works once — code not in `loop()`.

## H · Knowledge check

**MCQ 1. A floating input pin reads…**
- A. Always LOW
- B. Always HIGH
- C. Random values
- D. 0 V exactly

<details><summary>Answer</summary>

**C** — Nothing defines its voltage, so noise decides.
</details>

**MCQ 2. A pull-down resistor connects the input pin to…**
- A. 5 V
- B. GND
- C. The LED
- D. A0

<details><summary>Answer</summary>

**B** — Resting state = LOW; press = HIGH.
</details>

**MCQ 3. `digitalRead(2)` returns…**
- A. 0–1023
- B. HIGH or LOW
- C. Voltage
- D. PWM

<details><summary>Answer</summary>

**B** — Digital inputs are two-state.
</details>

**Think 1. Why document an empty project instead of hiding it?**

<details><summary>Answer</summary>

Honest portfolios show gaps and rebuilds; claiming a finished experiment that does not exist would be fabrication.
</details>

**Think 2. Pull-up vs pull-down: what changes in code?**

<details><summary>Answer</summary>

Pressed level flips (LOW vs HIGH), so the condition inverts.
</details>

**Debugging challenge. Your rebuilt LED turns ON when released and OFF when pressed. Cause?**

<details><summary>Answer</summary>

Pull-up wiring (or inverted condition). Swap the condition or the resistor side — then note which you chose.
</details>

## I · Mini challenge
Rebuild it, screenshot circuit + code, and replace this module's placeholder images with your verified build.

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/bBATPJyMIsE-push-button-control-led?sharecode=61MYYp4BIUYOGDJh__NFi9CX8CcNfzlKf8wFU_NHrdM)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [digitalWrite() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalwrite)
- 🎬 **Watch:** ▶ [Push Button Control LED — Block Coding](https://www.youtube.com/watch?v=HB9fo06zjM4) — 7:30 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Push Button LED — Code](https://www.youtube.com/watch?v=zQWgQ7_mTmQ) — 5:15 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain Push Button Controlling LED to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with 3 questions for me.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I answered the knowledge check.
- [ ] I attempted the mini challenge.

← [Previous](../02-dc-motor/README.md) · [Next →](../04-servo-motor/README.md)
