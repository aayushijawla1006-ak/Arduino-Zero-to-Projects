# Analog Input & PWM Output
← [Digital I/O](digital-input-output.md) · [Next →](conditional-statements.md)

| Function | Range | Meaning |
|---|---|---|
| `analogRead(A0)` | 0–1023 | Voltage 0–5 V measured by 10-bit ADC |
| `analogWrite(pin, v)` | v = 0–255 | PWM duty cycle on ~ pins only |
| `map(v, 0,1023, 0,255)` | — | Rescale between ranges |

analogWrite is **not** true analog voltage: it switches fast; eyes and motors average it.
**Practice:** potentiometer (Module 11) → LED brightness; then invert the mapping.
