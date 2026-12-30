# What Is Arduino?
← [Electronics Basics](electronics-basics.md) · [Next: Breadboard Guide →](breadboard-guide.md)

## Microcontroller, simply
A tiny computer on a chip that reads inputs, makes decisions, and controls outputs — forever, in a loop.

## Arduino Uno
The board used in every experiment here. Key parts: USB port, power pins (5 V, 3.3 V, GND), digital pins 0–13, analog inputs A0–A5, reset button, built-in LED on pin 13.

## Pins, the only table you need today
| Pin type | Direction | Values | Example in this course |
|---|---|---|---|
| Digital output | Arduino → world | HIGH (5 V) / LOW (0 V) | LED on pin 11 |
| Digital input | World → Arduino | HIGH / LOW | PIR on pin 7 |
| Analog input | World → Arduino | 0–1023 | LDR on A0 |
| PWM output (~ pins) | Arduino → world | 0–255 duty cycle | LED brightness pin 11 |

PWM is rapid switching, not true analog voltage — Module 11 shows why that still works.
