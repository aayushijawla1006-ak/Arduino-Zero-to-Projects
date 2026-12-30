<div align="center">

<img src="assets/banner/banner.svg" width="100%" alt="ARDUINO: ZERO TO PROJECTS — From your first LED to building intelligent electronic systems">

# ⚡ Arduino: Zero to Projects ⚡

### *From your first LED 💡 to building intelligent electronic systems 🤖*

![Modules](https://img.shields.io/badge/modules-11-1256a0?style=for-the-badge)
![Simulations](https://img.shields.io/badge/Tinkercad_simulations-12-39c2d7?style=for-the-badge)
![Levels](https://img.shields.io/badge/levels-0_to_5-0b2a52?style=for-the-badge)
![Hardware](https://img.shields.io/badge/hardware_needed-none-2ea44f?style=for-the-badge)

**[🚀 Start at Level 0](00-getting-started/README.md)** &nbsp;·&nbsp; **[🧪 Component Lab](01-component-laboratory/README.md)** &nbsp;·&nbsp; **[🎮 Interactive Website](docs/index.html)** &nbsp;·&nbsp; **[🏠 Smart Home](04-integrated-projects/smart-home-monitoring-system/README.md)**

</div>

---

## 🗺️ The whole course — one mindmap

```mermaid
mindmap
  root((⚡ Arduino Zero to Projects))
    🌱 Level 0 Basics
      Voltage · Current · Resistance
      Breadboard secrets
      Every Uno pin
      Tinkercad setup
    🧪 Level 1 Component Lab
      💡 LED · 🔘 Button
      ⚙️ DC Motor · Servo · L293D
      👁️ PIR · 📏 Ultrasonic · 🌗 LDR
      🌫️ Gas MQ-2 · 🎛️ Potentiometer
      🖥️ LCD 16x2
    💻 Level 2 Programming
      setup and loop
      Digital in · Digital out
      Analog read · PWM
      Serial monitor
    🔗 Level 3 Integration
      Sensors talk together
      Thresholds and decisions
      Debug a whole system
    🏠 Level 4 Smart Home
      Auto light · Motion · Gas
      Servo door · LCD greeting
    🏆 Level 5 Blocks to C++
      Your blocks, real code
      Side by side
```

## 🎯 Where do I start?

```mermaid
flowchart TD
    A{"🤔 What is your level today?"} -->|"Never touched electronics"| B["🌱 LEVEL 0<br/>Basics first"]
    A -->|"I know voltage and current"| C["🧪 LEVEL 1<br/>Component Lab"]
    A -->|"I can wire sensors already"| D["🔗 LEVEL 3<br/>Integration"]
    A -->|"Just show me the final project"| E["🏠 LEVEL 4<br/>Smart Home"]
    B --> C --> F["💻 LEVEL 2<br/>Programming"] --> D --> E --> G["🏆 LEVEL 5<br/>Blocks to C++"]
    style A fill:#0b2a52,stroke:#39c2d7,stroke-width:2px,color:#ffffff
    style B fill:#e8f6fa,stroke:#39c2d7,stroke-width:2px,color:#0b2a52
    style C fill:#d7f1fa,stroke:#1256a0,stroke-width:2px,color:#0b2a52
    style D fill:#e8f6fa,stroke:#39c2d7,stroke-width:2px,color:#0b2a52
    style E fill:#0b2a52,stroke:#39c2d7,stroke-width:2px,color:#ffffff
    style F fill:#d7f1fa,stroke:#1256a0,stroke-width:2px,color:#0b2a52
    style G fill:#1256a0,stroke:#7ee0f2,stroke-width:2px,color:#ffffff
```

## 🧭 Choose your path

| If you are… | Your path | First click |
|---|---|---|
| 🌱 **Total beginner** | Level 0 → 1 → 2 → 3 → 4 → 5 | [Getting Started](00-getting-started/README.md) |
| 🧪 **Hands-on learner** | Jump into circuits, read theory when stuck | [Component Lab](01-component-laboratory/README.md) |
| 💻 **Coder, new to hardware** | Level 2 fast, then every sensor in Level 1 | [Programming](02-arduino-programming/README.md) |
| 🏠 **Project hunter** | Peek at Smart Home, then earn it module by module | [Smart Home](04-integrated-projects/smart-home-monitoring-system/README.md) |
| 🎮 **Quiz lover** | Play first, learn from every wrong answer | [Interactive Website](docs/index.html) |

## ✨ Why this course hits different

- 🖼️ **Complete circuits** — full Arduino, every component, all wires in frame. Nothing cropped.
- 📋 **Copyable code** — never a code screenshot. Copy → paste → run → change one number.
- 🧩 **Clean blocks** — Blocks projects show tidy block screenshots + equivalent C++.
- 🐛 **Real bugs kept** — a pin mismatch, an LED never driven, an empty canvas. Each one is a lesson.
- 💸 **Zero cost** — everything runs free in Tinkercad. No hardware. No kit. Just a browser.
- ✅ **Honest labels** — original vs fixed vs created-for-learning is always marked.

## 🔁 How every module works

```mermaid
flowchart LR
    A["👀 SEE<br/>complete circuit"] --> B["🧠 UNDERSTAND<br/>how it works inside"]
    B --> C["▶️ SIMULATE<br/>press Start in Tinkercad"]
    C --> D["📋 COPY CODE<br/>paste and run"]
    D --> E["🔧 BREAK IT<br/>change one value"]
    E --> F["❓ TEST YOURSELF<br/>quiz + debugging"]
    F --> G["🏆 NEXT MODULE<br/>one level stronger"]
    style A fill:#e8f6fa,stroke:#39c2d7,color:#0b2a52
    style B fill:#d7f1fa,stroke:#1256a0,color:#0b2a52
    style C fill:#0b2a52,stroke:#39c2d7,color:#ffffff
    style D fill:#d7f1fa,stroke:#1256a0,color:#0b2a52
    style E fill:#e8f6fa,stroke:#39c2d7,color:#0b2a52
    style F fill:#d7f1fa,stroke:#1256a0,color:#0b2a52
    style G fill:#1256a0,stroke:#7ee0f2,color:#ffffff
```

## 🧪 Level 1 · The Component Laboratory

> 👇 Every image = the **complete circuit**. Click a card to open its module. Click **▶ Simulate** to run it live.

<table>
<tr>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/01-led-blinking/README.md"><img src="01-component-laboratory/01-led-blinking/circuit.png" width="400" alt="LED Blinking — complete circuit"></a>
<br><b>01 · LED Blinking</b> &nbsp;<code>Text C++</code>
<br>Three colours, three speeds — your first output pins.
<br><a href="01-component-laboratory/01-led-blinking/README.md">Read module</a> · <a href="https://www.tinkercad.com/things/c0jDq9I8WaG-blink-led?sharecode=tb1hXSAR2NPY1x-9afyBjIgBBvFbA9yMljZ7p3A0c_8">▶ Simulate</a>
</td>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/02-dc-motor/README.md"><img src="01-component-laboratory/02-dc-motor/circuit.png" width="400" alt="DC Motor — complete circuit"></a>
<br><b>02 · DC Motor</b> &nbsp;<code>Text C++</code>
<br>Spin and reverse — and hunt a real pin-mismatch bug.
<br><a href="01-component-laboratory/02-dc-motor/README.md">Read module</a> · <a href="https://www.tinkercad.com/things/9MhzYprteAd-dc-motor?sharecode=v2_8fbj4tpFE5uawecLwHA-XuEwqtA1vglFN89tf8ko">▶ Simulate</a>
</td>
</tr>
<tr>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/03-push-button/README.md"><img src="01-component-laboratory/03-push-button/circuit.png" width="400" alt="Push Button + LED — complete circuit"></a>
<br><b>03 · Push Button + LED</b> &nbsp;<code>Rebuild</code>
<br>An empty canvas, rebuilt from scratch by your own hands.
<br><a href="01-component-laboratory/03-push-button/README.md">Read module</a> · <a href="https://www.tinkercad.com/things/bBATPJyMIsE-push-button-control-led?sharecode=61MYYp4BIUYOGDJh__NFi9CX8CcNfzlKf8wFU_NHrdM">▶ Simulate</a>
</td>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/04-servo-motor/README.md"><img src="01-component-laboratory/04-servo-motor/circuit.png" width="400" alt="Servo + Push Button — complete circuit"></a>
<br><b>04 · Servo + Push Button</b> &nbsp;<code>Blocks</code>
<br>Press → 90°. Release → 0°. Precise angle control.
<br><a href="01-component-laboratory/04-servo-motor/README.md">Read module</a> · <a href="https://www.tinkercad.com/things/7g9gTDh792z-push-button-control-servo-motor?sharecode=Bvehz_KyLVzI-nZ3MJEePe3XZKw1NDKdzmXeo9qhoE8">▶ Simulate</a>
</td>
</tr>
<tr>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/05-gas-sensor/README.md"><img src="01-component-laboratory/05-gas-sensor/circuit.png" width="400" alt="Gas & Smoke (MQ-2) — complete circuit"></a>
<br><b>05 · Gas & Smoke (MQ-2)</b> &nbsp;<code>Blocks</code>
<br>Raw analog readings first. Alarms only after baselines.
<br><a href="01-component-laboratory/05-gas-sensor/README.md">Read module</a> · <a href="https://www.tinkercad.com/things/4MhITNXosI7-gas-and-smoke-sensor?sharecode=slhLJ9gJc2kdhL_atpr6ge8t6HUEnfaMToHOZAWwFcU">▶ Simulate</a>
</td>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/06-ultrasonic-sensor/README.md"><img src="01-component-laboratory/06-ultrasonic-sensor/circuit.png" width="400" alt="Ultrasonic (HC-SR04) — complete circuit"></a>
<br><b>06 · Ultrasonic (HC-SR04)</b> &nbsp;<code>Text C++</code>
<br>Distance from sound; the LED reacts by range.
<br><a href="01-component-laboratory/06-ultrasonic-sensor/README.md">Read module</a> · <a href="https://www.tinkercad.com/things/82whhRoqQiM-ultrasonic-sensor-for-distance-measurement?sharecode=F7NSRG3mrbBu8qKsrM5OC2usXAXIdIgYpBBk6BW0lQc">▶ Simulate</a>
</td>
</tr>
<tr>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/07-ldr-street-light/README.md"><img src="01-component-laboratory/07-ldr-street-light/circuit.png" width="400" alt="Automatic Street Light — complete circuit"></a>
<br><b>07 · Automatic Street Light</b> &nbsp;<code>Text C++</code>
<br>The LDR senses darkness; the light switches itself on.
<br><a href="01-component-laboratory/07-ldr-street-light/README.md">Read module</a> · <a href="https://www.tinkercad.com/things/2KJtifQDAIB-automatic-street-light?sharecode=BLCZkitQMhHuc7x08DI2SQelHLupHMMxCN5PbFjVWTY">▶ Simulate</a>
</td>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/08-pir-sensor/README.md"><img src="01-component-laboratory/08-pir-sensor/circuit.png" width="400" alt="PIR Motion Detector — complete circuit"></a>
<br><b>08 · PIR Motion Detector</b> &nbsp;<code>Text C++</code>
<br>Motion → green. Stillness → red.
<br><a href="01-component-laboratory/08-pir-sensor/README.md">Read module</a> · <a href="https://www.tinkercad.com/things/bOS6c39B35c-pir-motion-detector?sharecode=eeh51vyMSG_2zV9-SIxnD4GHA1vQ4RrtbO9af8c_RFM">▶ Simulate</a>
</td>
</tr>
<tr>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/09-motor-driver/README.md"><img src="01-component-laboratory/09-motor-driver/circuit.png" width="400" alt="Motor Driver (L293D) — complete circuit"></a>
<br><b>09 · Motor Driver (L293D)</b> &nbsp;<code>Blocks</code>
<br>Why motors need a driver chip, reversing every 2 s.
<br><a href="01-component-laboratory/09-motor-driver/README.md">Read module</a> · <a href="https://www.tinkercad.com/things/9Fk9RTF3Q6W-dc-motor-with-driver?sharecode=_yC8glXyuCV6Zn2tUB0BuiD0u3QUlbwtyVOKKrVEC14">▶ Simulate</a>
</td>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/10-lcd-display/README.md"><img src="01-component-laboratory/10-lcd-display/circuit.png" width="400" alt="16×2 LCD Display — complete circuit"></a>
<br><b>10 · 16×2 LCD Display</b> &nbsp;<code>Text C++</code>
<br>Sixteen pins, two lines of text, one contrast knob.
<br><a href="01-component-laboratory/10-lcd-display/README.md">Read module</a> · <a href="https://www.tinkercad.com/things/8t5sepS73Ql-16x2-lcd?sharecode=8Lyty398WOkmm85ypYRC5f9aCBcuI7mwoldIVzOdJiI">▶ Simulate</a>
</td>
</tr>
<tr>
<td align="center" width="50%" valign="top">
<a href="01-component-laboratory/11-potentiometer/README.md"><img src="01-component-laboratory/11-potentiometer/circuit.png" width="400" alt="Potentiometer — complete circuit"></a>
<br><b>11 · Potentiometer</b> &nbsp;<code>Blocks</code>
<br>Turn the knob; map 0–1023 to PWM brightness.
<br><a href="01-component-laboratory/11-potentiometer/README.md">Read module</a> · <a href="https://www.tinkercad.com/things/coaSvLcDpya-potentiometer?sharecode=bS63e0996dqfhQavDdre1leabCL3BpYgq071ovfB5S4">▶ Simulate</a>
</td>
<td align="center" width="50%" valign="middle">
<b>Finished all eleven?</b>
<br><br>You now own every building block of the final project.
<br><br><a href="#level-4--the-smart-home">See the Smart Home ↓</a>
</td>
</tr>
</table>

<details>
<summary>🔍 <b>Honest notes — click to open</b></summary>

- 🎛️ Code modes are genuinely mixed: some **Text C++**, some **Blocks**.
- 📭 Module 03's shared canvas was empty → it is a **rebuild guide** with starter code created for learning, labelled as such.
- 🔧 Module 04's LED blocks were **added in a copy**; the module documents exactly what changed.
- 🚫 Originals are never altered. Ever.

</details>

## 🏠 Level 4 · The Smart Home

<div align="center">

<a href="04-integrated-projects/smart-home-monitoring-system/README.md"><img src="04-integrated-projects/smart-home-monitoring-system/circuit.png" width="760" alt="Multi-Sensor Smart Home Monitoring System — complete circuit"></a>

**[📖 Read the project](04-integrated-projects/smart-home-monitoring-system/README.md)** &nbsp;·&nbsp; **[▶ Simulate it live](https://www.tinkercad.com/things/j2nBKdFDOFA-multi-sensor-smart-home-monitoring-system?sharecode=1d7zg58IcJM6XY9qPIFBYHqIAecliBQyu4PtRoV5OdU)** &nbsp;·&nbsp; <code>Blocks</code>

</div>

```mermaid
flowchart LR
    LDR["🌗 LDR<br/>dark outside?"] --> OR{"💡 LED ON if<br/>dark OR motion"}
    PIR["👁️ PIR<br/>someone moving?"] --> OR
    GAS["🌫️ Gas sensor<br/>reading"] --> SERVO{"🚪 Servo door<br/>gas high = open 90°"}
    LCD["🖥️ LCD greets you<br/>Hey · Aayushi Kumari"]
    style OR fill:#0b2a52,stroke:#39c2d7,color:#ffffff
    style SERVO fill:#1256a0,stroke:#7ee0f2,color:#ffffff
    style LDR fill:#e8f6fa,stroke:#39c2d7,color:#0b2a52
    style PIR fill:#e8f6fa,stroke:#39c2d7,color:#0b2a52
    style GAS fill:#d7f1fa,stroke:#1256a0,color:#0b2a52
    style LCD fill:#d7f1fa,stroke:#1256a0,color:#0b2a52
```

| Subsystem | You built it in | Job |
|---|---|---|
| 🌗 Auto lighting | Module 07 · LDR | Reacts to darkness |
| 👁️ Motion detection | Module 08 · PIR | Spots movement |
| 🌫️ Gas monitoring | Module 05 · MQ-2 | Watches gas readings |
| 🚪 Servo door | Module 04 · Servo | Opens on sensor input |
| 🖥️ LCD display | Module 10 · LCD | Greets: **Hey / Aayushi Kumari** |

- 💡 Indicator logic = **dark OR motion** → LED on. Traced step by step in the project page.
- 🔜 Next upgrade: live sensor values on the LCD.
- ⚠️ Educational Tinkercad simulation only — **not** a certified home security system.

## 🎮 Practice — play to learn

- 🎯 [Interactive website](docs/index.html) — quizzes with instant explanations
- 🕵️ Circuit Detective · 🔮 Predict the Output · 📌 Pin matching · 🔎 Search
- 📈 Progress saved in your browser — this device only, no fake sync

<details>
<summary>❓ <b>60-second quiz teaser — think first, then click</b></summary>

**Q1.** LED on pin 11, code says `digitalWrite(10, HIGH)`. What happens?
- A) LED glows · B) Nothing · C) Arduino resets

**Q2.** LDR reading drops from 800 to 200. Brighter or darker?

**Q3.** Potentiometer gives 0–1023, PWM needs 0–255. Which function converts?

<details>
<summary>✅ Answers</summary>

- **Q1: B** — wrong pin, LED never gets power. This exact bug lives in Module 02.
- **Q2: Darker** — less light, lower reading, street light turns ON (Module 07).
- **Q3: `map()`** — Module 11 maps 0–1023 → 30–255.

</details>
</details>

- 📝 Reading version: [MCQs](06-practice-and-challenges/mcqs.md) · [Circuit puzzles](06-practice-and-challenges/circuit-puzzles.md) · [Debugging](06-practice-and-challenges/debugging-challenges.md) · [Modifications](06-practice-and-challenges/modification-challenges.md)

## ✅ Your progress checklist

- [ ] 🌱 Level 0 — I can explain voltage, current, resistance
- [ ] 🧪 Level 1 — all 11 components wired and simulated
- [ ] 💻 Level 2 — I write `setup()` / `loop()` without copying
- [ ] 🔗 Level 3 — two sensors working together
- [ ] 🏠 Level 4 — Smart Home understood end to end
- [ ] 🏆 Level 5 — my blocks translated to C++

## 📚 Resources

- 📖 [Official documentation](07-learning-resources/official-documentation.md) — Arduino references first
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

## 🤝 Contributing

- 👀 See [CONTRIBUTING.md](CONTRIBUTING.md)
- 🔬 Corrections with evidence win: a simulation, a datasheet, a screenshot
- 🐛 Found a bug in a circuit? That is a contribution, not an embarrassment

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

### 🚀 Zero is not a disadvantage. Zero is the starting line.

**[🌱 Start at Level 0](00-getting-started/README.md)** · **[🧪 Component Lab](01-component-laboratory/README.md)** · **[🎮 Interactive Website](docs/index.html)**

</div>
