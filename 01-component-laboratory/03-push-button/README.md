# 03 · Push Button Controlling LED

**Difficulty:** Beginner · **Estimated time:** ~40 minutes *(estimate)* · **Level 1 — Component Laboratory** · **Code:** Blocks

← [Previous](../02-dc-motor/README.md) · [All modules](../README.md) · [Next →](../04-servo-motor/README.md)

## Learning objectives
- Explain pull-down resistors and floating inputs in your own words.
- Trace press → D10 HIGH → LED on D12, and release → LOW → off.
- Spot why blocks outside a `forever` loop run only once — and fix it.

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

## H · Verify by doing
Prove it in the simulation:

- [ ] Run as built: press after start and confirm nothing changes — the missing `forever`, live.
- [ ] Add `forever`, restart, and prove press = on / release = off ten times in a row.
- [ ] Remove the pull-down in a copy and watch the input misbehave; restore it and explain the difference.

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
- Copyable AI prompt: `Explain Push Button Controlling LED to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with one change I should try in the simulation.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I found the missing-`forever` bug and fixed it.
- [ ] I completed every Section H verify-by-doing check in the simulation.
- [ ] I attempted the mini challenge.

← [Previous](../02-dc-motor/README.md) · [Next →](../04-servo-motor/README.md)
