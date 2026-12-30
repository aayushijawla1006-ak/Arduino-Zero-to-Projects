# Blocks → C++ Conversion Examples
← [Level 5](README.md)

| Block logic | Arduino C++ | Explanation |
|---|---|---|
| set pin 11 HIGH | `digitalWrite(11, HIGH);` | Digital output |
| read pin 3 | `digitalRead(3)` | Digital input |
| read A0 | `analogRead(A0)` | Analog input 0–1023 |
| set pin 11 brightness v | `analogWrite(11, v);` | PWM 0–255 |
| if button = 1 … else … | `if (button == 1) { } else { }` | Condition |
| wait 2 seconds | `delay(2000);` | Milliseconds |
| repeat forever | `void loop() { }` | The loop itself |
| print to serial | `Serial.println(x);` | After Serial.begin(9600) |
| map 0–1023 to 30–255 | `map(v,0,1023,30,255)` | Module 11, verbatim idea |

**Why blocks first?** Logic without syntax errors. **Why C++ next?** Libraries, functions, non-blocking timing, and every real job description.
**Exercise:** rewrite Module 11 (potentiometer) in Text mode; compare behaviour. Then Module 04 (servo).
