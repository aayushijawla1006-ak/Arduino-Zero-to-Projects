<div align="center">

<img src="assets/banner/banner.svg" width="100%" alt="ARDUINO: ZERO TO PROJECTS — From your first LED to building intelligent electronic systems">

# ⚡ Arduino: Zero to Projects ⚡

### 💡 *First LED today. Intelligent systems tomorrow.* 🤖

> **No hardware. No kit. No cost. Just you, a browser, and eleven real circuits waiting to be conquered.**

![Modules](https://img.shields.io/badge/%F0%9F%A7%AA_modules-11-1256a0?style=for-the-badge)
![Simulations](https://img.shields.io/badge/%E2%96%B6%EF%B8%8F_Tinkercad_simulations-12-39c2d7?style=for-the-badge)
![Levels](https://img.shields.io/badge/%F0%9F%8F%86_levels-0_to_5-0b2a52?style=for-the-badge)
![Hardware](https://img.shields.io/badge/%F0%9F%92%B8_hardware_needed-none-2ea44f?style=for-the-badge)
![Code](https://img.shields.io/badge/%F0%9F%93%8B_code-copyable-orange?style=for-the-badge)

### [🚀 START AT LEVEL 0](00-getting-started/README.md) &nbsp;·&nbsp; [🧪 ENTER THE LAB](01-component-laboratory/README.md) &nbsp;·&nbsp; [🎮 PLAY & LEARN](docs/index.html) &nbsp;·&nbsp; [🏠 FINAL BOSS: SMART HOME](04-integrated-projects/smart-home-monitoring-system/README.md)

</div>

---

## 🗺️ The whole course — one mindmap

> [!TIP]
> **Read it like a game map.** 🌱 Spawn → 🧪 collect components → 💻 learn spells (code) → 🔗 combine powers → 🏠 build the Smart Home → 🏆 graduate to real C++.

```mermaid
mindmap
  root((⚡ ZERO TO PROJECTS ⚡))
    )🌱 LEVEL 0 SPAWN POINT(
      [🔋 Voltage = push]
      [🌊 Current = flow]
      [🧱 Resistance = control]
      [🍞 Breadboard decoded]
      [📌 Every Uno pin]
    {{🧪 LEVEL 1 COMPONENT LAB}}
      (💡 LED — first light!)
      (🔘 Button — you decide)
      (⚙️ Motors — spin & steer)
      (👁️ PIR — motion sense)
      (📏 Ultrasonic — echo eyes)
      (🌗 LDR — darkness sense)
      (🌫️ MQ-2 — gas nose)
      (🎛️ Pot — analog dial)
      (🖥️ LCD — make it talk)
    )💻 LEVEL 2 CODE SPELLS(
      [▶️ setup → loop]
      [🔛 Digital ON / OFF]
      [🎚️ Analog 0–1023]
      [🌈 PWM brightness]
      [🖨️ Serial monitor]
    {{🔗 LEVEL 3 COMBINE POWERS}}
      (🧠 Thresholds)
      (⚖️ Decisions)
      (🐛 Debug a system)
    ((🏠 LEVEL 4 SMART HOME))
      (🌗 Auto light)
      (👁️ Motion watch)
      (🌫️ Gas guard)
      (🚪 Servo door)
      (💬 LCD greeting)
    )🏆 LEVEL 5 REAL C++(
      [🧩 Blocks → code]
      [👀 Side by side]
      [🚀 Internship-ready]
```

### 🌈 The same map, in colour — your power-up route

```mermaid
flowchart LR
    L0["🌱 LEVEL 0<br/><b>SPAWN</b><br/>basics"] --> L1["🧪 LEVEL 1<br/><b>LAB</b><br/>11 components"]
    L1 --> L2["💻 LEVEL 2<br/><b>CODE</b><br/>spells"]
    L2 --> L3["🔗 LEVEL 3<br/><b>COMBINE</b><br/>systems"]
    L3 --> L4["🏠 LEVEL 4<br/><b>SMART HOME</b><br/>final boss"]
    L4 --> L5["🏆 LEVEL 5<br/><b>C++</b><br/>level up"]
    classDef green fill:#d9f7e3,stroke:#2ea44f,stroke-width:3px,color:#0b2a52
    classDef blue fill:#d7f1fa,stroke:#1256a0,stroke-width:3px,color:#0b2a52
    classDef purple fill:#e9ddff,stroke:#8250df,stroke-width:3px,color:#0b2a52
    classDef orange fill:#ffe8cc,stroke:#e8590c,stroke-width:3px,color:#0b2a52
    classDef navy fill:#0b2a52,stroke:#39c2d7,stroke-width:3px,color:#ffffff
    classDef gold fill:#fff3bf,stroke:#f08c00,stroke-width:3px,color:#0b2a52
    class L0 green
    class L1 blue
    class L2 purple
    class L3 orange
    class L4 navy
    class L5 gold
```

| 🎮 Level | ⚡ Superpower you unlock | 🎯 First click |
|---|---|---|
| 🌱 **0 · Spawn** | Explain voltage, current, resistance like a pro | [Getting Started](00-getting-started/README.md) |
| 🧪 **1 · Lab** | Wire + code 11 real components | [Component Laboratory](01-component-laboratory/README.md) |
| 💻 **2 · Code** | Write `setup()` / `loop()` without copying | [Programming](02-arduino-programming/README.md) |
| 🔗 **3 · Combine** | Make sensors talk to each other | [Integration](03-circuit-integration/README.md) |
| 🏠 **4 · Smart Home** | One system: light + motion + gas + door + LCD | [Smart Home](04-integrated-projects/smart-home-monitoring-system/README.md) |
| 🏆 **5 · C++** | Turn your blocks into real Arduino code | [Blocks to C++](05-blocks-to-cpp/README.md) |

---

## 🎯 Where do I start? *(30-second test)*

```mermaid
flowchart TD
    A{"🤔 Be honest —<br/>what is your level today?"}
    A -->|"😶 Electronics? Never touched it"| B["🌱 LEVEL 0<br/><b>Spawn here</b>"]
    A -->|"🔋 Voltage & current make sense"| C["🧪 LEVEL 1<br/><b>Enter the Lab</b>"]
    A -->|"🔌 I can wire sensors already"| D["🔗 LEVEL 3<br/><b>Combine powers</b>"]
    A -->|"🏠 Show me the final boss"| E["🏠 LEVEL 4<br/><b>Smart Home</b>"]
    B --> C --> F["💻 LEVEL 2<br/><b>Code spells</b>"] --> D --> E --> G["🏆 LEVEL 5<br/><b>Real C++</b>"]
    classDef q fill:#0b2a52,stroke:#39c2d7,stroke-width:3px,color:#ffffff
    classDef a fill:#e8f6fa,stroke:#39c2d7,stroke-width:2px,color:#0b2a52
    classDef b fill:#fff3bf,stroke:#f08c00,stroke-width:3px,color:#0b2a52
    class A q
    class B,C,D,F a
    class E,G b
```

## 🧭 Pick your character

| 🎭 If you are… | 🛣️ Your route | 👉 First click |
|---|---|---|
| 🌱 **Total beginner** | 0 → 1 → 2 → 3 → 4 → 5, no skipping | [Getting Started](00-getting-started/README.md) |
| 🧪 **Hands-on learner** | Circuits first, theory when stuck | [Component Lab](01-component-laboratory/README.md) |
| 💻 **Coder, new to hardware** | Level 2 speedrun, then every sensor | [Programming](02-arduino-programming/README.md) |
| 🏠 **Project hunter** | Peek at the boss, then earn it | [Smart Home](04-integrated-projects/smart-home-monitoring-system/README.md) |
| 🎮 **Quiz lover** | Play first, learn from wrong answers | [Interactive Website](docs/index.html) |

---

## ✨ Why this course hits different

> [!IMPORTANT]
> **Most tutorials hide the struggle. This one teaches from it.** Real experiments, real bugs, real fixes — documented honestly.

- 🖼️ **Complete circuits, always** — full Arduino, every component, all wires in frame. *Nothing cropped. Ever.*
- 📋 **Copyable code** — never a code screenshot. Copy → paste → run → change **one** number → predict → repeat.
- 🧩 **Clean blocks** — tidy block screenshots + equivalent C++ beside them.
- 🐛 **Real bugs kept as lessons** — wrong pin, silent LED, empty canvas. You debug them like an engineer.
- 💸 **Zero cost** — free Tinkercad simulations. No kit, no shipping, no excuses.
- ✅ **Honest labels** — original vs fixed vs created-for-learning, always marked.

## 🔁 Every module = one power loop

```mermaid
flowchart LR
    A["👀 SEE<br/>complete circuit"] --> B["🧠 UNDERSTAND<br/>inside story"]
    B --> C["▶️ SIMULATE<br/>press Start"]
    C --> D["📋 COPY<br/>paste the code"]
    D --> E["🔧 BREAK IT<br/>change one value"]
    E --> F["❓ TEST<br/>quiz + debug"]
    F --> G["🏆 LEVEL UP<br/>next module"]
    classDef s1 fill:#d9f7e3,stroke:#2ea44f,stroke-width:2px,color:#0b2a52
    classDef s2 fill:#d7f1fa,stroke:#1256a0,stroke-width:2px,color:#0b2a52
    classDef s3 fill:#0b2a52,stroke:#39c2d7,stroke-width:2px,color:#ffffff
    classDef s4 fill:#fff3bf,stroke:#f08c00,stroke-width:2px,color:#0b2a52
    class A,B s1
    class C,D s2
    class E,F s4
    class G s3
```

---

## 🧪 Level 1 · The Component Laboratory

> [!TIP]
> 👇 **Every card = the complete circuit.** Click the image to open the module. Click **▶ Simulate** to run it live in Tinkercad.

<table>
<tr>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/01-led-blinking/README.md"><img src="01-component-laboratory/01-led-blinking/circuit.png" width="400" alt="LED Blinking — complete circuit"></a>
<br><b>💡 01 · LED Blinking</b> &nbsp;<code>Text C++</code>
<br><b>Three colours. Three speeds. First light!</b>
<br>⚡ Superpower: output pins + timing
<br><a href="01-component-laboratory/01-led-blinking/README.md">📖 Read module</a> · <a href="https://www.tinkercad.com/things/c0jDq9I8WaG-blink-led?sharecode=tb1hXSAR2NPY1x-9afyBjIgBBvFbA9yMljZ7p3A0c_8">▶ Simulate</a>
</td>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/02-dc-motor/README.md"><img src="01-component-laboratory/02-dc-motor/circuit.png" width="400" alt="DC Motor — complete circuit"></a>
<br><b>⚙️ 02 · DC Motor</b> &nbsp;<code>Text C++</code>
<br><b>Spin it. Reverse it. Hunt the bug.</b>
<br>⚡ Superpower: direction control + debugging
<br><a href="01-component-laboratory/02-dc-motor/README.md">📖 Read module</a> · <a href="https://www.tinkercad.com/things/9MhzYprteAd-dc-motor?sharecode=v2_8fbj4tpFE5uawecLwHA-XuEwqtA1vglFN89tf8ko">▶ Simulate</a>
</td>
</tr>
<tr>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/03-push-button/README.md"><img src="01-component-laboratory/03-push-button/circuit.png" width="400" alt="Push Button + LED — complete circuit"></a>
<br><b>🔘 03 · Push Button + LED</b> &nbsp;<code>Rebuild</code>
<br><b>Empty canvas. Your hands. Build it.</b>
<br>⚡ Superpower: digital input
<br><a href="01-component-laboratory/03-push-button/README.md">📖 Read module</a> · <a href="https://www.tinkercad.com/things/bBATPJyMIsE-push-button-control-led?sharecode=61MYYp4BIUYOGDJh__NFi9CX8CcNfzlKf8wFU_NHrdM">▶ Simulate</a>
</td>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/04-servo-motor/README.md"><img src="01-component-laboratory/04-servo-motor/circuit.png" width="400" alt="Servo + Push Button — complete circuit"></a>
<br><b>🎯 04 · Servo + Push Button</b> &nbsp;<code>Blocks</code>
<br><b>Press → 90°. Release → 0°. Precision!</b>
<br>⚡ Superpower: angle control
<br><a href="01-component-laboratory/04-servo-motor/README.md">📖 Read module</a> · <a href="https://www.tinkercad.com/things/7g9gTDh792z-push-button-control-servo-motor?sharecode=Bvehz_KyLVzI-nZ3MJEePe3XZKw1NDKdzmXeo9qhoE8">▶ Simulate</a>
</td>
</tr>
<tr>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/05-gas-sensor/README.md"><img src="01-component-laboratory/05-gas-sensor/circuit.png" width="400" alt="Gas & Smoke (MQ-2) — complete circuit"></a>
<br><b>🌫️ 05 · Gas & Smoke (MQ-2)</b> &nbsp;<code>Blocks</code>
<br><b>Give your Arduino a nose.</b>
<br>⚡ Superpower: analog sensing
<br><a href="01-component-laboratory/05-gas-sensor/README.md">📖 Read module</a> · <a href="https://www.tinkercad.com/things/4MhITNXosI7-gas-and-smoke-sensor?sharecode=slhLJ9gJc2kdhL_atpr6ge8t6HUEnfaMToHOZAWwFcU">▶ Simulate</a>
</td>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/06-ultrasonic-sensor/README.md"><img src="01-component-laboratory/06-ultrasonic-sensor/circuit.png" width="400" alt="Ultrasonic (HC-SR04) — complete circuit"></a>
<br><b>📏 06 · Ultrasonic (HC-SR04)</b> &nbsp;<code>Text C++</code>
<br><b>See with sound, like a bat.</b>
<br>⚡ Superpower: distance measurement
<br><a href="01-component-laboratory/06-ultrasonic-sensor/README.md">📖 Read module</a> · <a href="https://www.tinkercad.com/things/82whhRoqQiM-ultrasonic-sensor-for-distance-measurement?sharecode=F7NSRG3mrbBu8qKsrM5OC2usXAXIdIgYpBBk6BW0lQc">▶ Simulate</a>
</td>
</tr>
<tr>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/07-ldr-street-light/README.md"><img src="01-component-laboratory/07-ldr-street-light/circuit.png" width="400" alt="Automatic Street Light — complete circuit"></a>
<br><b>🌗 07 · Automatic Street Light</b> &nbsp;<code>Text C++</code>
<br><b>Darkness falls. Light wakes up.</b>
<br>⚡ Superpower: light sensing + thresholds
<br><a href="01-component-laboratory/07-ldr-street-light/README.md">📖 Read module</a> · <a href="https://www.tinkercad.com/things/2KJtifQDAIB-automatic-street-light?sharecode=BLCZkitQMhHuc7x08DI2SQelHLupHMMxCN5PbFjVWTY">▶ Simulate</a>
</td>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/08-pir-sensor/README.md"><img src="01-component-laboratory/08-pir-sensor/circuit.png" width="400" alt="PIR Motion Detector — complete circuit"></a>
<br><b>👁️ 08 · PIR Motion Detector</b> &nbsp;<code>Text C++</code>
<br><b>Motion → green. Stillness → red.</b>
<br>⚡ Superpower: motion detection
<br><a href="01-component-laboratory/08-pir-sensor/README.md">📖 Read module</a> · <a href="https://www.tinkercad.com/things/bOS6c39B35c-pir-motion-detector?sharecode=eeh51vyMSG_2zV9-SIxnD4GHA1vQ4RrtbO9af8c_RFM">▶ Simulate</a>
</td>
</tr>
<tr>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/09-motor-driver/README.md"><img src="01-component-laboratory/09-motor-driver/circuit.png" width="400" alt="Motor Driver (L293D) — complete circuit"></a>
<br><b>🔋 09 · Motor Driver (L293D)</b> &nbsp;<code>Blocks</code>
<br><b>Small pins, big motor. Here's the bridge.</b>
<br>⚡ Superpower: H-bridge driving
<br><a href="01-component-laboratory/09-motor-driver/README.md">📖 Read module</a> · <a href="https://www.tinkercad.com/things/9Fk9RTF3Q6W-dc-motor-with-driver?sharecode=_yC8glXyuCV6Zn2tUB0BuiD0u3QUlbwtyVOKKrVEC14">▶ Simulate</a>
</td>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/10-lcd-display/README.md"><img src="01-component-laboratory/10-lcd-display/circuit.png" width="400" alt="16×2 LCD Display — complete circuit"></a>
<br><b>🖥️ 10 · 16×2 LCD Display</b> &nbsp;<code>Text C++</code>
<br><b>Make your circuit talk back.</b>
<br>⚡ Superpower: text display
<br><a href="01-component-laboratory/10-lcd-display/README.md">📖 Read module</a> · <a href="https://www.tinkercad.com/things/8t5sepS73Ql-16x2-lcd?sharecode=8Lyty398WOkmm85ypYRC5f9aCBcuI7mwoldIVzOdJiI">▶ Simulate</a>
</td>
</tr>
<tr>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/11-potentiometer/README.md"><img src="01-component-laboratory/11-potentiometer/circuit.png" width="400" alt="Potentiometer — complete circuit"></a>
<br><b>🎛️ 11 · Potentiometer</b> &nbsp;<code>Blocks</code>
<br><b>Turn the knob. Rule the brightness.</b>
<br>⚡ Superpower: `map()` + PWM
<br><a href="01-component-laboratory/11-potentiometer/README.md">📖 Read module</a> · <a href="https://www.tinkercad.com/things/coaSvLcDpya-potentiometer?sharecode=bS63e0996dqfhQavDdre1leabCL3BpYgq071ovfB5S4">▶ Simulate</a>
</td>
<td align="center" width="50%" valign="middle">
<h3>🏅 All eleven conquered?</h3>
<b>You now own every building block<br/>of the final boss.</b>
<br><br>
<a href="#-level-4--the-smart-home"><b>🏠 Face the Smart Home ↓</b></a>
</td>
</tr>
</table>

<details>
<summary>🔍 <b>Honest notes — the fine print, no hiding</b></summary>

- 🎛️ Code modes are genuinely mixed: some **Text C++**, some **Blocks** — that's real learning, not a script.
- 📭 Module 03's shared canvas was empty → it became a **rebuild guide** with starter code created for learning, labelled as such.
- 🔧 Module 04's LED blocks were **added in a copy**; the module documents exactly what changed.
- 🚫 Originals are never altered. Ever.

</details>

---

## 🏠 Level 4 · The Smart Home

### 🌙 *Dark outside. Someone moves. Gas rises. The house reacts.*

<div align="center">

<a href="04-integrated-projects/smart-home-monitoring-system/README.md"><img src="04-integrated-projects/smart-home-monitoring-system/circuit.png" width="760" alt="Multi-Sensor Smart Home Monitoring System — complete circuit"></a>

### [📖 Read the project](04-integrated-projects/smart-home-monitoring-system/README.md) &nbsp;·&nbsp; [▶ Simulate it live](https://www.tinkercad.com/things/j2nBKdFDOFA-multi-sensor-smart-home-monitoring-system?sharecode=1d7zg58IcJM6XY9qPIFBYHqIAecliBQyu4PtRoV5OdU) &nbsp;·&nbsp; <code>Blocks</code>

</div>

```mermaid
flowchart LR
    LDR["🌗 LDR<br/>dark outside?"] --> OR{"💡 LED ON if<br/><b>dark OR motion</b>"}
    PIR["👁️ PIR<br/>someone moving?"] --> OR
    GAS["🌫️ Gas sensor<br/>reading rises"] --> SERVO{"🚪 Servo door<br/>gas high → open 90°"}
    LCD["🖥️ LCD greets you<br/><b>Hey · Aayushi Kumari</b>"]
    classDef sense fill:#e8f6fa,stroke:#39c2d7,stroke-width:2px,color:#0b2a52
    classDef decide fill:#0b2a52,stroke:#39c2d7,stroke-width:3px,color:#ffffff
    classDef greet fill:#fff3bf,stroke:#f08c00,stroke-width:2px,color:#0b2a52
    class LDR,PIR,GAS sense
    class OR,SERVO decide
    class LCD greet
```

| 🧩 Subsystem | 🎓 You built it in | ⚡ Its job |
|---|---|---|
| 🌗 Auto lighting | Module 07 · LDR | Wakes when darkness falls |
| 👁️ Motion detection | Module 08 · PIR | Spots movement instantly |
| 🌫️ Gas monitoring | Module 05 · MQ-2 | Keeps a nose on the air |
| 🚪 Servo door | Module 04 · Servo | Opens on sensor command |
| 🖥️ LCD display | Module 10 · LCD | Greets: **Hey / Aayushi Kumari** |

- 💡 **Dark OR motion → LED on.** Two sensors, one smart decision — traced step by step in the project page.
- 🔜 **Next upgrade:** live sensor values dancing on the LCD.
- ⚠️ Educational Tinkercad simulation only — **not** a certified home security system.

---

## 🎮 Practice — play to learn

> [!TIP]
> **Wrong answers teach faster than right ones.** Guess first, peek later.

- 🎯 [Interactive website](docs/index.html) — quizzes with instant explanations
- 🕵️ **Circuit Detective** · 🔮 **Predict the Output** · 📌 **Pin Matching** · 🔎 **Search**
- 📈 Progress saved in your browser — this device only, no fake sync

<details>
<summary>❓ <b>60-second quiz — think first, then click</b></summary>

**Q1.** 💡 LED wired to pin 11, code says `digitalWrite(10, HIGH)`. What happens?
- A) LED glows · B) Nothing · C) Arduino resets

**Q2.** 🌗 LDR reading drops from 800 → 200. Brighter or darker?

**Q3.** 🎛️ Potentiometer gives 0–1023, PWM needs 0–255. Which function converts?

<details>
<summary>✅ <b>Answers — no peeking before guessing!</b></summary>

- **Q1: B** — wrong pin, LED never gets power. This exact bug lives in Module 02. 🐛
- **Q2: Darker** — less light, lower reading, street light turns ON (Module 07). 🌙
- **Q3: `map()`** — Module 11 maps 0–1023 → 30–255. 🎚️

</details>
</details>

- 📝 Reading arena: [MCQs](06-practice-and-challenges/mcqs.md) · [Circuit puzzles](06-practice-and-challenges/circuit-puzzles.md) · [Debugging](06-practice-and-challenges/debugging-challenges.md) · [Modifications](06-practice-and-challenges/modification-challenges.md)

## ✅ Your progress checklist

> [!NOTE]
> Tick them in your fork. **One tick = one real skill**, not one video watched.

- [ ] 🌱 **Level 0** — I can explain voltage, current, resistance
- [ ] 🧪 **Level 1** — all 11 components wired and simulated by me
- [ ] 💻 **Level 2** — I write `setup()` / `loop()` without copying
- [ ] 🔗 **Level 3** — two sensors working together
- [ ] 🏠 **Level 4** — Smart Home understood end to end
- [ ] 🏆 **Level 5** — my blocks translated to C++

## 📚 Resources — your backup squad

- 📖 [Official documentation](07-learning-resources/official-documentation.md) — Arduino references first, always
- 🤖 [Copyable AI tutor prompts](07-learning-resources/ai-learning-prompts.md) — learn any component step by step
- 🎬 [YouTube learning library](07-learning-resources/youtube-resources.md) — only verified links listed

<details>
<summary>🗂️ <b>Repository map — click to open</b></summary>

```
00-getting-started/          🌱 Level 0 — electronics, Uno, breadboard, Tinkercad
01-component-laboratory/     🧪 Level 1 — 11 modules: circuit, copyable code, quiz
02-arduino-programming/      💻 Level 2 — core functions, I/O, PWM, serial
03-circuit-integration/      🔗 Level 3 — combining components
04-integrated-projects/      🏠 Level 4 — Multi-Sensor Smart Home
05-blocks-to-cpp/            🏆 Level 5 — side-by-side conversion
06-practice-and-challenges/  🎮 MCQs, puzzles, debugging, modifications
07-learning-resources/       📚 Official docs, AI prompts, videos
docs/                        🌐 Interactive website (GitHub Pages)
assets/                      🎨 Banner and diagrams
```

</details>

---

## 🤝 Contributing

- 👀 Start with [CONTRIBUTING.md](CONTRIBUTING.md)
- 🔬 **Corrections with evidence win** — a simulation, a datasheet, a screenshot
- 🐛 Found a bug in a circuit? That's a contribution, not an embarrassment

## ✍️ Author & attribution

- 👩‍💻 Created by **Aayushi** ([@aayushijawla1-dev](https://github.com/aayushijawla1-dev))
- 🧪 **Her work:** the Tinkercad experiments linked throughout
- 🤖 **AI-assisted:** documentation, quizzes, website — verified against her actual circuits
- 🌐 **External:** Arduino docs and linked videos belong to their creators
- 🔍 Unreadable resistor values / wire ends are marked as such — never invented

## 📜 License

- ⚖️ Final license is Aayushi's choice
- 📄 Draft MIT text for code: [LICENSE-MIT-DRAFT.md](LICENSE-MIT-DRAFT.md)
- 📚 Documentation licensing still to be decided

---

<div align="center">

## 🚀 Zero is not a disadvantage.<br/>Zero is the starting line.

### [🌱 Start at Level 0](00-getting-started/README.md) &nbsp;·&nbsp; [🧪 Enter the Lab](01-component-laboratory/README.md) &nbsp;·&nbsp; [🎮 Play & Learn](docs/index.html)

*💡 Every expert was once a noob who pressed Start.* ▶️

</div>
