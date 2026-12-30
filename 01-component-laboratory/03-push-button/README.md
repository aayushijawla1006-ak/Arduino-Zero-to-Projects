# 03 · Push Button Controlling LED

**Difficulty:** Beginner · **Estimated time:** ~40 minutes *(estimate)* · **Level 1 — Component Laboratory** · **Code:** Blocks

← [Previous](../02-dc-motor/README.md) · [All modules](../README.md) · [Next →](../04-servo-motor/README.md)

## Learning objectives
- Explain what a push button does and where it is used.
- Identify its pins and wire it safely with a pull-down resistor.
- Run Aayushi's Tinkercad simulation and predict its behaviour.
- Spot why a program without a `forever` loop runs only once — and fix it.

## A · Introduction
- 🔘 A push button is the simplest input: a human decision turned into **HIGH** or **LOW**.
- 🎮 Every keypad, doorbell and game controller starts here.
- 💡 In Aayushi's build, your finger decides: **press = LED ON, release = LED OFF**.

## B · Internal working
- Pressing bridges two contacts inside the button.
- A **pull-down resistor** gives the input pin a defined resting level (LOW), so it never "floats" and reads random values.
- Press → pin connects to 5 V → reads **HIGH (1)**. Release → pull-down wins → reads **LOW (0)**.

## C · Component identification
- 🔘 Push button: 4 legs — opposite pairs connect when pressed.
- 💡 Red LED: anode (+) is the longer leg; cathode (−) goes toward GND through a resistor.
- 🧱 2 × 1 kΩ resistors — one protects the LED, one is the button's pull-down.
- 🎛️ Arduino Uno R3 — no breadboard in this build; everything wires straight to the board.

## D · Circuit connections — Aayushi's build
<a href="circuit.png"><img src="circuit.png" width="100%" alt="Push Button + LED — complete circuit: Arduino Uno, red LED on pin 12, push button on pin 10, two 1 kΩ resistors, all wires visible"></a>

| Part | Connection | Why |
|---|---|---|
| 💡 LED anode (+) | **D12** | Arduino switches the LED from pin 12 |
| 💡 LED cathode (−) | 1 kΩ resistor → **GND** | Resistor limits LED current |
| 🔘 Push button | **5 V** → button → **D10** | Press sends 5 V (HIGH) into pin 10 |
| 🧱 Pull-down | 1 kΩ from **D10** side → **GND** | Resting state stays LOW, never floating |

- ⚡ Logic: **press = pin 10 HIGH = LED ON** · **release = pin 10 LOW = LED OFF**
- ✅ Verified build: Uno, red LED, push button, 2 × 1 kΩ, no breadboard.

<details><summary>🎨 Extra help — starter diagram (different pins, same idea)</summary>

<a href="starter-circuit.svg"><img src="starter-circuit.svg" width="100%" alt="Starter diagram: push button with pull-down resistor, LED with resistor — press = LED on"></a>

This animated diagram was made earlier as a learning aid. It uses different pin numbers (button pin 2, LED pin 8) — Aayushi's actual build above uses **button D10, LED D12**. Follow the screenshot for her circuit.
</details>

## E · Code — copy it, run it, change it

**Aayushi's blocks, exactly as built:**

<a href="blocks.png"><img src="blocks.png" width="100%" alt="Blocks: set button to read digital pin 10; if button = 1 then set pin 12 HIGH else set pin 12 LOW"></a>

1. `set button to read digital pin 10`
2. `if button = 1 then set pin 12 to HIGH`
3. `else set pin 12 to LOW`

> 🐛 **Honest teaching point — no `forever` loop:** as built, these blocks sit outside any loop, so the program checks the button **once** when the simulation starts and then stops. Press the button after that and nothing changes. This is one of the most common beginner bugs in all of Arduino — and spotting it here means you'll never ship it again.

**Fixed version — wrap it in `forever` (labelled fix, not in her original blocks):**

1. `forever`
2. &nbsp;&nbsp;`set button to read digital pin 10`
3. &nbsp;&nbsp;`if button = 1 then set pin 12 to HIGH else set pin 12 to LOW`

**Equivalent copyable code (fixed version, with the loop):**

```cpp
// Equivalent of Aayushi's blocks, with the forever/loop fix added.
const int buttonPin = 10;
const int ledPin = 12;

void setup() {
  pinMode(buttonPin, INPUT);
  pinMode(ledPin, OUTPUT);
}

void loop() {  // <-- the loop her blocks are missing
  int buttonState = digitalRead(buttonPin);
  if (buttonState == HIGH) {
    digitalWrite(ledPin, HIGH);
  } else {
    digitalWrite(ledPin, LOW);
  }
}
```

## F · How to test
- ▶️ Open the [Tinkercad simulation](https://www.tinkercad.com/things/bBATPJyMIsE-push-button-control-led?sharecode=61MYYp4BIUYOGDJh__NFi9CX8CcNfzlKf8wFU_NHrdM) and press **Start Simulation**.
- 🔍 First, test it **as built**: the LED state is decided once at start. Pressing later does nothing — that's the missing-loop bug, live.
- 🔧 Then add the `forever` block around everything and restart: now **press = on, release = off**, every time.

## G · Troubleshooting — five classic mistakes
1. **Button works only once (or not at all)** — code not inside `forever` / `loop()`. ← *this module's real bug*
2. LED flickers untouched — floating input, no pull-down/pull-up resistor.
3. LED always on — button wired across the always-connected leg pair.
4. Press does nothing — input pin in code ≠ wired pin (here: button **D10**, LED **D12**).
5. LED inverted — pull-up wiring reads LOW when pressed; invert the condition.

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

**MCQ 3. `digitalRead(10)` returns…**
- A. 0–1023
- B. HIGH or LOW
- C. Voltage
- D. PWM

<details><summary>Answer</summary>

**B** — Digital inputs are two-state.
</details>

**Think 1. The blocks look correct, yet the button stops responding. Why?**

<details><summary>Answer</summary>

No `forever` loop: the check runs once at start. Wrap the blocks in `forever` (or the code in `loop()`) so the button is read continuously.
</details>

**Think 2. Pull-up vs pull-down: what changes in code?**

<details><summary>Answer</summary>

Pressed level flips (LOW vs HIGH), so the condition inverts.
</details>

**Debugging challenge. Your LED turns ON when released and OFF when pressed. Cause?**

<details><summary>Answer</summary>

Pull-up wiring (or an inverted condition). Swap the condition or the resistor side — then note which you chose.
</details>

## I · Mini challenge
- 🔧 Add the `forever` loop and prove press = on, release = off.
- 🚀 Stretch: make it a **toggle** — one press = on, next press = off (the LED must remember its state).

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/bBATPJyMIsE-push-button-control-led?sharecode=61MYYp4BIUYOGDJh__NFi9CX8CcNfzlKf8wFU_NHrdM)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [digitalRead() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalread/)
- [digitalWrite() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalwrite)
- 🎬 **Watch:** ▶ [Push Button Control LED — Block Coding](https://www.youtube.com/watch?v=HB9fo06zjM4) — 7:30 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Push Button LED — Code](https://www.youtube.com/watch?v=zQWgQ7_mTmQ) — 5:15 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain Push Button Controlling LED to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with 3 questions for me.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I found the missing-`forever` bug and fixed it.
- [ ] I answered the knowledge check.
- [ ] I attempted the mini challenge.

← [Previous](../02-dc-motor/README.md) · [Next →](../04-servo-motor/README.md)
