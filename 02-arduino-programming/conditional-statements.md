# Conditions, Functions, Serial & Delay
← [Analog](analog-input.md) · [Next: Level 3 →](../03-circuit-integration/README.md)

```cpp
if (distance < 15) { /* close */ }
else if (distance <= 30) { /* mid */ }
else { /* far */ }
if (motion && dark) { /* both true */ }   // && = AND, || = OR
```
**Functions** package repeated work: `void blink(int pin, int ms) { ... }`
**Serial:** `Serial.begin(9600);` in setup; `Serial.print(x);` / `Serial.println(x);` to debug — used in Modules 05–07.
**delay(ms)** pauses everything (blocking); `delayMicroseconds(us)` for sensor pulses (Module 06 trig).
**Practice:** print a sensor value only when it changes by more than 10.
