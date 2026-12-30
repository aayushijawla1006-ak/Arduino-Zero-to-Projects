# Programming Basics
← [Level 2](README.md) · [Next →](digital-input-output.md)

**Programming** = writing exact instructions a machine follows literally. Arduino code is C++ with helper functions.

```cpp
void setup() { /* runs once: pin modes, serial start */ }
void loop()  { /* runs forever: sense, decide, act */ }
```
**Variables** store values: `int ledPin = 11;` **Types:** `int` (whole), `float` (decimal), `bool` (true/false), `char`. **Operators:** `+ - * / %`, comparisons `== != < > <= >=`, assignment `=`.
⚠️ `=` assigns, `==` compares. Mixing them is a rite of passage.
**Practice:** declare variables for an LED pin and blink delay; use both in loop.
