# 10 · 16×2 LCD Display

**Difficulty:** Intermediate · **Estimated time:** ~50 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Previous](../09-motor-driver/README.md) · [All modules](../README.md) · [Next →](../11-potentiometer/README.md)

## Learning objectives
- Map `LiquidCrystal(6,7,5,8,4,3)` to RS, E, DB4–DB7 without looking.
- Explain contrast (potentiometer) vs backlight vs data.
- Place text with `setCursor(column, row)` on both rows.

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

**The idea:** `LiquidCrystal lcd(6,7,5,8,4,3)` declares RS=6, E=7, DB4=5, DB5=8, DB6=4, DB7=3. `setCursor(column, row)` positions the text; row 0 shows `HEY`, row 1 shows `AAYUSHI`. Change the strings — the display is yours now. Note `loop()` reprints the same text endlessly; harmless here, but a changing value (Section I's counter) needs a `delay()` and `lcd.clear()` or old characters linger.

## F · How to test
Open the [Tinkercad simulation](https://www.tinkercad.com/things/8t5sepS73Ql-16x2-lcd?sharecode=8Lyty398WOkmm85ypYRC5f9aCBcuI7mwoldIVzOdJiI) and press **Start Simulation**. Two lines of text appear: `HEY` over `AAYUSHI`. Turn the potentiometer and watch contrast fade in/out.

## G · Troubleshooting — five classic mistakes
1. Backlight on, no text — contrast potentiometer at an extreme.
2. Garbled characters — DB4–DB7 order wrong vs constructor.
3. Text on wrong row — setCursor row/column swapped.
4. Only first character — begin(16,2) missing/wrong.
5. Blank after working — wiring disturbed; LCDs hate loose jumpers.

## H · Verify by doing
Prove it in the simulation:

- [ ] Run it: `HEY` on row 0, `AAYUSHI` on row 1. Turn the potentiometer until text fades, then back.
- [ ] Change both strings in a copy and predict exact cursor positions before running.
- [ ] Swap DB4/DB5 in the constructor only, run, and see garbled text — code/wiring mismatch, LCD edition.

## I · Mini challenge
Print your name on row 0 and a live counter on row 1.

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/8t5sepS73Ql-16x2-lcd?sharecode=8Lyty398WOkmm85ypYRC5f9aCBcuI7mwoldIVzOdJiI)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [LiquidCrystal library — official Arduino documentation](https://docs.arduino.cc/libraries/liquidcrystal/)
- 🎬 **Watch:** ▶ [Print Your Name in LCD — Text Coding](https://www.youtube.com/watch?v=JkEP_0k0-MI) — 10:48 · EAZYTRONIC
- 🎬 **Watch:** ▶ [LCD with Arduino — Interface LCD](https://www.youtube.com/watch?v=t91pe0hFpkg) — 12:49 · EAZYTRONIC
- 🎬 **Watch:** ▶ [I2C LCD Configuration with Arduino Uno](https://www.youtube.com/watch?v=FSvoH_zhRyc) — 6:07 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain 16×2 LCD Display to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with one change I should try in the simulation.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I completed every Section H verify-by-doing check in the simulation.
- [ ] I attempted the mini challenge.

← [Previous](../09-motor-driver/README.md) · [Next →](../11-potentiometer/README.md)
