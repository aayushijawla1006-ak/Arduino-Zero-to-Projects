# 🛠️ Mini Challenges — Learn by Doing

> **Reading builds knowledge. Building builds skill.**
> Climb the ladder: 🟢 tweak **one** component → 🟡 add a **situation** → 🟠 integrate **two** components → 🏠 upgrade the **Smart Home**.

- 🔁 Every challenge starts from a circuit you already simulated — copy it, then change it
- ✅ A challenge is done only when the **Verify** check passes in simulation
- 🚀 Finished early? Do the **Stretch** twist before moving up

```mermaid
flowchart LR
    A["🟢 LEVEL A<br/>Tweak 1 component"] --> B["🟡 LEVEL B<br/>Add a situation"]
    B --> C["🟠 LEVEL C<br/>Integrate 2 components"]
    C --> D["🏠 SMART HOME<br/>Upgrade the final boss"]
    style A fill:#14532d,stroke:#4ade80,color:#ffffff
    style B fill:#713f12,stroke:#facc15,color:#ffffff
    style C fill:#7c2d12,stroke:#fb923c,color:#ffffff
    style D fill:#0b2a52,stroke:#39c2d7,color:#ffffff
```

---

## 🟢 Level A — Tweak One Component

*One circuit, one change. Learn what every number in the code actually does.*

### A1 · 🚦 Traffic-Light Blink
- 🎯 **Goal:** turn the 3-LED blinker into a real traffic light
- 🔨 **Build:** red ON 2 s → yellow ON 0.5 s → green ON 2 s → repeat; only one LED on at a time
- 🌪️ **Twist:** add a pedestrian phase — all red for 3 s every cycle
- ✅ **Verify:** correct order and timing for 3 full cycles
- 🚀 **Stretch:** make green blink 3 times before turning yellow
- 📍 **Start:** [Module 01 · LED Blinking](../01-component-laboratory/01-led-blinking/README.md)

### A2 · 🎚️ Threshold Hunter
- 🎯 **Goal:** find the exact LDR reading where "dark" begins in your simulation
- 🔨 **Build:** print LDR values, slowly cover the sensor, note the flip point, set it as your threshold
- 🌪️ **Twist:** LED must not flicker near the threshold — add a small gap between ON and OFF values
- ✅ **Verify:** you can state your threshold number and the light switches cleanly
- 🚀 **Stretch:** two thresholds — dim = LED half-bright (PWM), dark = full bright
- 📍 **Start:** [Module 07 · Automatic Street Light](../01-component-laboratory/07-ldr-street-light/README.md)

### A3 · 🦾 Servo Dance
- 🎯 **Goal:** precise angle control, not just open/close
- 🔨 **Build:** servo stops at 0° → 45° → 90° → 135° → 180° → back down, 1 s at each stop
- 🌪️ **Twist:** sweep smoothly between angles instead of jumping
- ✅ **Verify:** every stop is clean, no jitter, full range covered
- 🚀 **Stretch:** button press steps to the next angle, one press at a time
- 📍 **Start:** [Module 04 · Servo + Push Button](../01-component-laboratory/04-servo-motor/README.md)

### A4 · 🌫️ Gas Baseline
- 🎯 **Goal:** alarms need a baseline, not a guessed number
- 🔨 **Build:** record the normal MQ-2 reading for 30 s, set alarm threshold = baseline + 100, LED on above it
- 🌪️ **Twist:** raise gas slowly — alarm must trigger once and stay, not flicker
- ✅ **Verify:** normal air = LED off, raised gas = LED on, every time
- 🚀 **Stretch:** print `SAFE` / `DANGER` with the live value on Serial
- 📍 **Start:** [Module 05 · Gas & Smoke Detector](../01-component-laboratory/05-gas-sensor/README.md)

### A5 · ⚙️ Motor Speed Control
- 🎯 **Goal:** a motor has speeds, not just ON/OFF
- 🔨 **Build:** run the DC motor at PWM 80 → 160 → 255, 2 s each, then reverse direction
- 🌪️ **Twist:** ramp speed up slowly like a real vehicle starting
- ✅ **Verify:** three visibly different speeds, clean reversal
- 🚀 **Stretch:** fix the Module 02 pin mismatch first, then explain why it mattered
- 📍 **Start:** [Module 02 · DC Motor](../01-component-laboratory/02-dc-motor/README.md) · [Module 09 · Motor Driver](../01-component-laboratory/09-motor-driver/README.md)

---

## 🟡 Level B — Add a Situation

*Same components, real-life conditions. `AND`, `OR` and thresholds turn circuits into systems.*

### B1 · 🌙 Night Guard
- 🎯 **Goal:** light that wastes no power
- 🔨 **Build:** LED ON only when **dark AND motion**; all other combinations OFF
- 🌪️ **Twist:** keep the light on for 5 s after the last motion, then switch off
- ✅ **Verify:** bright+motion = OFF · dark+still = OFF · dark+motion = ON
- 🚀 **Stretch:** change AND to OR and explain which situation each version suits
- 📍 **Start:** [Module 07 · LDR](../01-component-laboratory/07-ldr-street-light/README.md) + [Module 08 · PIR](../01-component-laboratory/08-pir-sensor/README.md)

### B2 · 🚨 Two-Speed Gas Alarm
- 🎯 **Goal:** one LED, two messages
- 🔨 **Build:** gas normal = slow heartbeat blink; gas high = fast alarm blink
- 🌪️ **Twist:** middle zone (rising gas) = medium blink — three levels total
- ✅ **Verify:** blink speed clearly changes as you raise/lower gas
- 🚀 **Stretch:** second LED joins only at danger level
- 📍 **Start:** [Module 05 · Gas & Smoke Detector](../01-component-laboratory/05-gas-sensor/README.md)

### B3 · 📏 Parking Sensor
- 🎯 **Goal:** distance zones, like a car reversing
- 🔨 **Build:** far = LED off · near = slow blink · too near = solid ON
- 🌪️ **Twist:** blink faster as the object gets closer — speed follows distance
- ✅ **Verify:** all zones trigger in order as the object moves in and out
- 🚀 **Stretch:** print the zone name (`SAFE` / `NEAR` / `STOP`) on Serial
- 📍 **Start:** [Module 06 · Ultrasonic](../01-component-laboratory/06-ultrasonic-sensor/README.md)

### B4 · 🔘 Toggle Button
- 🎯 **Goal:** the circuit remembers
- 🔨 **Build:** 1st press = LED on, 2nd press = LED off — LED stays after you release
- 🌪️ **Twist:** holding the button must not toggle repeatedly (debounce / edge detection)
- ✅ **Verify:** 10 presses = exactly 5 ON and 5 OFF states
- 🚀 **Stretch:** each press cycles LED brightness: off → dim → bright → off
- 📍 **Start:** [Module 03 · Push Button + LED](../01-component-laboratory/03-push-button/README.md)

---

## 🟠 Level C — Integrate Two Components

*This is where projects are born: one component senses, the other acts or displays.*

### C1 · 🚪 Button Door
- 🎯 **Goal:** input + motion + indicator, all agreeing
- 🔨 **Build:** press button → servo opens 90° **and** LED on; release → servo closes, LED off
- 🌪️ **Twist:** door stays open 3 s after release before closing
- ✅ **Verify:** servo and LED never disagree
- 🚀 **Stretch:** second button closes the door immediately, cancelling the timer
- 📍 **Start:** [Module 04 · Servo + Push Button](../01-component-laboratory/04-servo-motor/README.md)

### C2 · 🖥️ Light Meter
- 🎯 **Goal:** make invisible sensor values visible
- 🔨 **Build:** LCD line 1 = live LDR value, line 2 = `DARK` or `BRIGHT`
- 🌪️ **Twist:** add a third state, `DIM`, with its own value range
- ✅ **Verify:** numbers and word change together as you cover/uncover the LDR
- 🚀 **Stretch:** show a bar of blocks that grows with brightness
- 📍 **Start:** [Module 07 · LDR](../01-component-laboratory/07-ldr-street-light/README.md) + [Module 10 · LCD](../01-component-laboratory/10-lcd-display/README.md)

### C3 · 👁️ Motion Door
- 🎯 **Goal:** a door that opens for people, not buttons
- 🔨 **Build:** PIR detects motion → servo opens 90° for 3 s → closes automatically
- 🌪️ **Twist:** motion during the 3 s resets the timer — door stays open while someone is there
- ✅ **Verify:** opens on motion, never closes on a present person, closes when empty
- 🚀 **Stretch:** only open when it's also dark (add the LDR — three components!)
- 📍 **Start:** [Module 08 · PIR](../01-component-laboratory/08-pir-sensor/README.md) + [Module 04 · Servo](../01-component-laboratory/04-servo-motor/README.md)

### C4 · 📏 Distance Display
- 🎯 **Goal:** sensor + display = measuring instrument
- 🔨 **Build:** LCD shows ultrasonic distance in cm, updating live
- 🌪️ **Twist:** below 15 cm, line 2 flashes `TOO CLOSE!`
- ✅ **Verify:** LCD tracks the object smoothly in both directions
- 🚀 **Stretch:** remember and display the minimum distance seen
- 📍 **Start:** [Module 06 · Ultrasonic](../01-component-laboratory/06-ultrasonic-sensor/README.md) + [Module 10 · LCD](../01-component-laboratory/10-lcd-display/README.md)

### C5 · 🎛️ Knob Steering
- 🎯 **Goal:** analog input directly driving analog output
- 🔨 **Build:** potentiometer 0–1023 mapped to servo 0°–180° with `map()`
- 🌪️ **Twist:** add a dead zone in the middle so the servo rests at 90° without jitter
- ✅ **Verify:** full knob turn sweeps the full servo range, both ways
- 🚀 **Stretch:** LCD shows the current angle in degrees
- 📍 **Start:** [Module 11 · Potentiometer](../01-component-laboratory/11-potentiometer/README.md) + [Module 04 · Servo](../01-component-laboratory/04-servo-motor/README.md)

### C6 · 🌫️ Gas Monitor
- 🎯 **Goal:** a safety display a real user could read
- 🔨 **Build:** LCD line 1 = live gas value, line 2 = `SAFE` / `DANGER` at your A4 threshold
- 🌪️ **Twist:** danger also opens the servo "vent" to 90°
- ✅ **Verify:** value, word and vent all flip together at the threshold
- 🚀 **Stretch:** count and display how many danger events happened
- 📍 **Start:** [Module 05 · Gas](../01-component-laboratory/05-gas-sensor/README.md) + [Module 10 · LCD](../01-component-laboratory/10-lcd-display/README.md)

---

## 🏠 Smart Home Upgrades

*You built the final boss. Now make it smarter — one upgrade at a time.*
Start: [Smart Home Monitoring System](../04-integrated-projects/smart-home-monitoring-system/README.md)

### S1 · 🖥️ Live Dashboard
- 🎯 **Goal:** LCD shows real data, not just a greeting
- 🔨 **Build:** rotate LCD screens every 2 s — light value → gas value → motion status
- ✅ **Verify:** all three screens cycle with live, changing values
- 🚀 **Stretch:** danger screen interrupts the rotation immediately

### S2 · 🚨 Emergency Mode
- 🎯 **Goal:** gas danger overrides everything
- 🔨 **Build:** gas high → LED fast-blinks, servo door opens, LCD shows `DANGER`, regardless of light/motion
- ✅ **Verify:** emergency wins in every light/motion combination; normal logic resumes when gas clears
- 🚀 **Stretch:** door stays open until gas is safe for 5 continuous seconds

### S3 · 🌙 Smart Night Mode
- 🎯 **Goal:** behaviour changes with the situation
- 🔨 **Build:** dark + motion = LED on; dark + no motion for 10 s = LED off; bright = LED always off
- ✅ **Verify:** walk through all situations in simulation, in order
- 🚀 **Stretch:** LCD greets only when motion is detected in the dark

### S4 · 🎛️ Manual Override
- 🎯 **Goal:** humans get the final say
- 🔨 **Build:** potentiometer sets the gas threshold live; LCD shows the chosen threshold
- ✅ **Verify:** turning the knob moves the danger flip-point
- 🚀 **Stretch:** button toggles between AUTO and MANUAL light control

---

## ✅ Challenge Tracker

- [ ] 🟢 Level A — all 5 tweaks verified
- [ ] 🟡 Level B — all 4 situations verified
- [ ] 🟠 Level C — all 6 integrations verified
- [ ] 🏠 Smart Home — at least 2 upgrades verified

---

<sub>📚 Older practice files, kept for reference: [MCQs](mcqs.md) · [Circuit puzzles](circuit-puzzles.md) · [Debugging challenges](debugging-challenges.md) · [Modification challenges](modification-challenges.md)</sub>
