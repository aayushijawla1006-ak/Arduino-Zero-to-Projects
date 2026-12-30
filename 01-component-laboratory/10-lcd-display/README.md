# 10 · 16×2 LCD Display

**Difficulty:** Intermediate · **Estimated time:** ~50 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Previous](../09-motor-driver/README.md) · [All modules](../README.md) · [Next →](../11-potentiometer/README.md)

## Learning objectives
- Explain what this component does and where it is used.
- Identify its pins and wire it safely.
- Run Aayushi's Tinkercad simulation and predict its behaviour.
- Debug the five classic mistakes below.

## A · Introduction
An LCD is how projects talk back in words: readings, menus, status. 16 characters × 2 rows, driven by the LiquidCrystal library.

## B · Internal working
Arduino sends commands and character codes over 4 data lines (4-bit mode) plus RS (command vs data) and E (enable pulse). A potentiometer sets contrast — the invisible step beginners miss.

## C · Component identification
- RS → pin 6
- E → pin 7
- DB4 → 5, DB5 → 8, DB6 → 4, DB7 → 3
- Potentiometer → contrast (V0); exact visual wiring not readable in capture

## D · Circuit connections (verified from Aayushi's copied project)
<a href="circuit.png"><img src="circuit.png" width="100%" alt="Genuine Tinkercad capture of this circuit"></a>

> 📸 Complete circuit — full Arduino, all components and wires visible. Click to view full-size.

- LCD + potentiometer + resistor (verified components)
- Constructor: `LiquidCrystal(6,7,5,8,4,3)`

## E · Code — copy it, run it, change it

Text-mode Arduino C++, transcribed exactly from Aayushi's copied project.

```cpp
#include "LiquidCrystal.h"
LiquidCrystal lcd(6,7,5,8,4,3);
void setup()
{
  lcd.begin(16,2);
}
void loop()
{
  lcd.setCursor(0,0);
  lcd.print("HEY");
  lcd.setCursor(0,1);
  lcd.print("AAYUSHI");
}
```

**The idea:** `LiquidCrystal lcd(6,7,5,8,4,3)` declares RS=6, E=7, DB4=5, DB5=8, DB6=4, DB7=3. `setCursor(column, row)` positions the text; row 0 shows `HEY`, row 1 shows `AAYUSHI`. Change the strings — the display is yours now.

## F · How to test
Open the [Tinkercad simulation](https://www.tinkercad.com/things/8t5sepS73Ql-16x2-lcd?sharecode=8Lyty398WOkmm85ypYRC5f9aCBcuI7mwoldIVzOdJiI) and press **Start Simulation**. Run simulation: two lines of text appear. Turn the potentiometer and watch contrast fade in/out.

## G · Troubleshooting — five classic mistakes
1. Backlight on, no text — contrast potentiometer at an extreme.
2. Garbled characters — DB4–DB7 order wrong vs constructor.
3. Text on wrong row — setCursor row/column swapped.
4. Only first character — begin(16,2) missing/wrong.
5. Blank after working — wiring disturbed; LCDs hate loose jumpers.

## H · Knowledge check

**MCQ 1. `lcd.begin(16,2)` declares…**
- A. 16 pins, 2 volts
- B. 16 columns, 2 rows
- C. Address 16
- D. Speed

<details><summary>Answer</summary>

**B** — Display geometry.
</details>

**MCQ 2. RS pin distinguishes…**
- A. Rows
- B. Command vs character data
- C. Red vs green
- D. Reset

<details><summary>Answer</summary>

**B** — Register select.
</details>

**MCQ 3. Contrast is set by…**
- A. Code only
- B. Potentiometer on V0
- C. Resistor on DB7
- D. Serial

<details><summary>Answer</summary>

**B** — Classic beginner trap.
</details>

**Think 1. Why 4 data lines instead of 8?**

<details><summary>Answer</summary>

Saves pins; each byte travels as two 4-bit halves.
</details>

**Think 2. What must change to print a sensor value?**

<details><summary>Answer</summary>

lcd.print(variable) after setCursor, plus clearing old digits.
</details>

**Debugging challenge. Backlight glows, screen blank. First thing you touch?**

<details><summary>Answer</summary>

The contrast potentiometer — before rewiring anything.
</details>

## I · Mini challenge
Print your name on row 0 and a live counter on row 1.

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/8t5sepS73Ql-16x2-lcd?sharecode=8Lyty398WOkmm85ypYRC5f9aCBcuI7mwoldIVzOdJiI)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [digitalWrite() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalwrite)
- 🎬 **Watch:** ▶ [Print Your Name in LCD — Text Coding](https://www.youtube.com/watch?v=JkEP_0k0-MI) — 10:48 · EAZYTRONIC
- 🎬 **Watch:** ▶ [LCD with Arduino — Interface LCD](https://www.youtube.com/watch?v=t91pe0hFpkg) — 12:49 · EAZYTRONIC
- 🎬 **Watch:** ▶ [I2C LCD Configuration with Arduino Uno](https://www.youtube.com/watch?v=FSvoH_zhRyc) — 6:07 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain 16×2 LCD Display to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with 3 questions for me.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I answered the knowledge check.
- [ ] I attempted the mini challenge.

← [Previous](../09-motor-driver/README.md) · [Next →](../11-potentiometer/README.md)
