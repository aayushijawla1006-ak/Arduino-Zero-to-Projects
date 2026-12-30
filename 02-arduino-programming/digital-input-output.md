# Digital Input & Output
← [Basics](programming-basics.md) · [Next →](analog-input.md)

| Function | Syntax | Meaning |
|---|---|---|
| pinMode | `pinMode(pin, OUTPUT/INPUT/INPUT_PULLUP)` | Declare pin direction (in setup) |
| digitalWrite | `digitalWrite(pin, HIGH/LOW)` | Drive output pin to 5 V / 0 V |
| digitalRead | `int v = digitalRead(pin);` | Read HIGH/LOW from input pin |

Common errors: forgetting pinMode (LED glows dimly), reading an OUTPUT pin, floating inputs (Module 03).
**Practice:** button on pin 2 lights LED on pin 13 only while pressed.
Official reference: [digitalWrite()](https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalwrite)
