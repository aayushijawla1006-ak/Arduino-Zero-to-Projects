# 06 · Ultrasonic Distance Measurement (HC-SR04)

**Difficulty:** Intermediate · **Estimated time:** ~50 minutes *(estimate)* · **Level 1 — Component Laboratory**

← [Previous](../05-gas-sensor/README.md) · [All modules](../README.md) · [Next →](../07-ldr-street-light/README.md)

## Learning objectives
- Explain Trig/Echo timing and `distance = duration / 58.0` (cm).
- Predict LED behaviour in the three zones: <15, 15–30, >30 cm.
- Explain why the 50-blink loop blocks new measurements.

## A · Introduction
The HC-SR04 measures distance with sound: parking sensors, robot obstacle avoidance, liquid levels.

## B · Internal working
Trig fires a 40 kHz burst; Echo stays HIGH for the round-trip time. Distance = time × speed of sound ÷ 2. In code, `duration / 58.0` gives centimetres.

## C · Component identification
- VCC → 5 V
- Trig → pin 9 (output)
- Echo → pin 8 (input)
- GND → GND

## D · Circuit connections (verified from Aayushi's copied project)
<a href="circuit.png"><img src="circuit.png" width="100%" alt="Genuine Tinkercad capture of this circuit"></a>

> 📸 Complete circuit — full Arduino, all components and wires visible. Click to view full-size.

- HC-SR04 VCC 5 V, Trig D9, Echo D8, GND
- Red LED → pin 11 via resistor to GND

## E · Code — copy it, run it, change it

Text-mode Arduino C++, transcribed exactly from Aayushi's copied project — including her commented-out proximity messages.

```cpp
const int trigPin = 9;
const int echoPin = 8;

long duration;
float distance;

void setup() {
  Serial.begin(9600);
  pinMode(11,OUTPUT);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
}

void loop() {

  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);

  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);

  digitalWrite(trigPin, LOW);

  duration = pulseIn(echoPin, HIGH);

  distance = duration / 58.0;

  Serial.println(distance);
  if (distance<15){
    digitalWrite(11,HIGH);
    //Serial.println("VERY CLOSE ");
  }
  else if ((distance>=15)&(distance<30)){
    for (int i=0; i<50;i++){
    digitalWrite(11,HIGH);
      delay(500);
    digitalWrite(11,LOW);
      delay(500);
    }
    //Serial.println("NEARBY ");
  }
  else {//Serial.println("faraway");
    digitalWrite(11,LOW);}
  delay(100);
}
```

**How to read it:** a 10 µs trigger pulse → `pulseIn()` times the echo → `distance = duration / 58.0` (cm). Under 15 cm the LED stays on; 15–30 cm it blinks; beyond that, off. Note the single `&` in the condition — it works here, but `&&` is the operator you normally want for logic.

## F · How to test
Open the [Tinkercad simulation](https://www.tinkercad.com/things/82whhRoqQiM-ultrasonic-sensor-for-distance-measurement?sharecode=F7NSRG3mrbBu8qKsrM5OC2usXAXIdIgYpBBk6BW0lQc) and press **Start Simulation**. Move the simulated obstacle: far = LED off, mid = blinking, close = solid on. Serial prints distance. ⚠️ In the mid zone the blink loop runs 50 × 1 s ≈ **50 seconds** before the next measurement — moving the obstacle mid-blink changes nothing until it finishes. That blocking cost is real, and Level 3 revisits it.

## G · Troubleshooting — classic mistakes
1. Distance always 0 — Trig/Echo swapped.
2. Wild readings — Echo pin not set INPUT.
3. LED logic inverted — comparison direction wrong.
4. Blink blocks sensing — long blink loop delays next measurement (real design trade-off).
5. cm vs inches confusion — /58 is cm, /148 is inches.
6. Distance prints 0 and LED stays on with nothing near — `pulseIn()` timed out (no echo received); 0 means 'no reading', not 'touching'.

## H · Verify by doing
Prove it in the simulation:

- [ ] Move the obstacle through all three zones and match LED state to the serial distance each time.
- [ ] In the 15–30 cm zone, time how long before a moved obstacle is noticed — the 50×1 s blink loop is why.
- [ ] Change `/58.0` to `/148.0` in a copy and confirm serial now reads inches while zones shift.

## I · Mini challenge
Add a second zone colour, or print 'TOO CLOSE' under 10 cm.

## J · Learning links
- ▶ [Aayushi's Tinkercad simulation](https://www.tinkercad.com/things/82whhRoqQiM-ultrasonic-sensor-for-distance-measurement?sharecode=F7NSRG3mrbBu8qKsrM5OC2usXAXIdIgYpBBk6BW0lQc)
- [Arduino Language Reference](https://www.arduino.cc/reference/en/)
- [pulseIn() — official Arduino documentation](https://docs.arduino.cc/language-reference/en/functions/advanced-io/pulsein/)
- 🎬 **Watch:** ▶ [Distance Measure with Ultrasonic Sensor — Block Coding](https://www.youtube.com/watch?v=FT2zIWqtbTI) — 4:32 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Distance Measurement with LED — Block Coding](https://www.youtube.com/watch?v=BFNc6GWERU4) — 10:54 · EAZYTRONIC
- 🎬 **Watch:** ▶ [Ultrasonic Sensor with LED (English)](https://www.youtube.com/watch?v=0O0XP51gtpw) — 11:15 · EAZYTRONIC
- 🎬 More: [YouTube library by module](../../07-learning-resources/youtube-resources.md)
- Copyable AI prompt: `Explain Ultrasonic Distance Measurement (HC-SR04) to me as if I have never studied electronics. Start with appearance, internal working, pins, Arduino connections and real-world uses. Use analogies and end with one change I should try in the simulation.`

## Completion checklist
- [ ] I can explain this component without looking.
- [ ] I ran the simulation and predicted behaviour before pressing start.
- [ ] I completed every Section H verify-by-doing check in the simulation.
- [ ] I attempted the mini challenge.

← [Previous](../05-gas-sensor/README.md) · [Next →](../07-ldr-street-light/README.md)
