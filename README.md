<div align="center">

<img src="assets/banner/banner.svg" width="100%" alt="ARDUINO: ZERO TO PROJECTS — From your first LED to building intelligent electronic systems">

# Arduino: Zero to Projects

**From your first LED to building intelligent electronic systems.**

A complete, simulation-first Arduino course built from real experiments —
every circuit complete in frame, every line of code copyable, every bug kept as a lesson.

**[Start at Level 0](00-getting-started/README.md)** &nbsp;·&nbsp; **[Component Laboratory](01-component-laboratory/README.md)** &nbsp;·&nbsp; **[Interactive Website](docs/index.html)** &nbsp;·&nbsp; **[Smart Home Project](04-integrated-projects/smart-home-monitoring-system/README.md)**

<sub>11 component modules · 12 Tinkercad simulations · Levels 0–5 · Arduino Uno · Blocks + C++ · No hardware needed</sub>

</div>

---

## Why this exists

Most Arduino tutorials show you a finished circuit and code to copy. This one shows you the **learning itself**: eleven real Tinkercad experiments by a beginner, verified wire by wire and documented honestly — including the mistakes. A pin mismatch in Module 02. An LED wired but never driven in Module 04. An empty canvas in Module 03. Each one became a debugging lesson instead of being hidden.

You need no hardware. Every circuit runs in Tinkercad, free, in your browser.

## How to use it

| Step | Do this |
|---|---|
| **1 · Read** | One module at a time. Plain English first, technical depth second, knowledge check at the end. |
| **2 · Simulate** | Click **▶ Simulate**, press Start, change values, break things safely. |
| **3 · Copy & change** | Every module's code is copyable text — never a screenshot. Paste it, run it, modify one number, predict before you press Start. |
| **4 · Test yourself** | Quizzes, Circuit Detective and debugging challenges in the [practice section](06-practice-and-challenges/README.md) and on the [interactive website](docs/index.html). |

## The journey

```mermaid
flowchart LR
    L0["LEVEL 0<br/>Electronics basics"] --> L1["LEVEL 1<br/>Component laboratory"]
    L1 --> L2["LEVEL 2<br/>Arduino programming"]
    L2 --> L3["LEVEL 3<br/>Circuit integration"]
    L3 --> L4["LEVEL 4<br/>Smart Home project"]
    L4 --> L5["LEVEL 5<br/>Blocks to C++"]
    style L0 fill:#e8f6fa,stroke:#39c2d7,stroke-width:2px,color:#0b2a52
    style L1 fill:#d7f1fa,stroke:#1256a0,stroke-width:2px,color:#0b2a52
    style L2 fill:#e8f6fa,stroke:#39c2d7,stroke-width:2px,color:#0b2a52
    style L3 fill:#d7f1fa,stroke:#1256a0,stroke-width:2px,color:#0b2a52
    style L4 fill:#0b2a52,stroke:#39c2d7,stroke-width:2px,color:#ffffff
    style L5 fill:#1256a0,stroke:#7ee0f2,stroke-width:2px,color:#ffffff
```

| Level | What you gain | Start |
|---|---|---|
| **0 · Basics** | Voltage, current, resistance — what they actually mean; the breadboard; every Uno pin | [Getting Started](00-getting-started/README.md) |
| **1 · Component Lab** | Eleven components, one at a time: circuit, code, test, troubleshoot, quiz | [Component Laboratory](01-component-laboratory/README.md) |
| **2 · Programming** | `setup()`/`loop()`, digital & analog I/O, PWM, serial — each function properly | [Programming](02-arduino-programming/README.md) |
| **3 · Integration** | Sensors working together: thresholds, decisions, debugging a system | [Integration](03-circuit-integration/README.md) |
| **4 · Smart Home** | Five subsystems combined into one monitoring system | [Smart Home](04-integrated-projects/smart-home-monitoring-system/README.md) |
| **5 · Blocks → C++** | Your own block logic translated to Arduino C++, side by side | [Blocks to C++](05-blocks-to-cpp/README.md) |

## Level 1 · The Component Laboratory

Every screenshot below is the complete circuit — full Arduino, every component, all wires. Click one to open its module.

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

> **Honest notes.** Code modes are genuinely mixed: some experiments are Text C++, some are Blocks, and Module 03's shared canvas was empty, so it is a rebuild guide with starter code created for learning — labelled as such. Where a fix was made in a copied project (Module 04's LED blocks), the module documents exactly what changed and why. Originals are never altered.

## Level 4 · The Smart Home

<div align="center">

<a href="04-integrated-projects/smart-home-monitoring-system/README.md"><img src="04-integrated-projects/smart-home-monitoring-system/circuit.png" width="760" alt="Multi-Sensor Smart Home Monitoring System — complete circuit"></a>

**[Read the project](04-integrated-projects/smart-home-monitoring-system/README.md)** &nbsp;·&nbsp; **[▶ Simulate it live](https://www.tinkercad.com/things/j2nBKdFDOFA-multi-sensor-smart-home-monitoring-system?sharecode=1d7zg58IcJM6XY9qPIFBYHqIAecliBQyu4PtRoV5OdU)** &nbsp;·&nbsp; <code>Blocks</code>

</div>

Five subsystems, each one a module you already built:

| Subsystem | Built in | Role |
|---|---|---|
| Automatic lighting | Module 07 · LDR | Responds to darkness |
| Motion detection | Module 08 · PIR | Detects movement |
| Gas monitoring | Module 05 · MQ-2 | Watches gas/smoke readings |
| Door simulation | Modules 04 + 06 · Servo | Opens and closes on sensor input |
| Status display | Module 10 · LCD | Shows system state |

It also contains a real shared-pin bug — two checks writing the same output pin, one silently overwriting the other. The project page shows the original blocks, explains the bug, and gives the fixed-logic code.

> ⚠️ Educational Tinkercad simulation only — **not** a certified home security system.

## Practice

The [interactive website](docs/index.html) turns the course into something you play: MCQ quizzes with instant explanations, Circuit Detective, Predict the Output, pin-matching, search, and progress tracking stored in your browser (this device only — no account, no fake sync).

Prefer reading? Same material in [06-practice-and-challenges](06-practice-and-challenges/README.md): [MCQs](06-practice-and-challenges/mcqs.md) · [Circuit puzzles](06-practice-and-challenges/circuit-puzzles.md) · [Debugging](06-practice-and-challenges/debugging-challenges.md) · [Modifications](06-practice-and-challenges/modification-challenges.md).

## Resources

- [Official documentation](07-learning-resources/official-documentation.md) — Arduino references first
- [Copyable AI tutor prompts](07-learning-resources/ai-learning-prompts.md) — learn any component step by step
- [YouTube learning library](07-learning-resources/youtube-resources.md) — curated per module; only verified links listed

## Repository map

```
00-getting-started/          Level 0 — electronics, Uno, breadboard, Tinkercad
01-component-laboratory/     Level 1 — 11 modules: circuit, copyable code, quiz
02-arduino-programming/      Level 2 — core functions, I/O, PWM, serial
03-circuit-integration/      Level 3 — combining components
04-integrated-projects/      Level 4 — Multi-Sensor Smart Home
05-blocks-to-cpp/            Level 5 — side-by-side conversion
06-practice-and-challenges/  MCQs, puzzles, debugging, modifications
07-learning-resources/       Official docs, AI prompts, videos
docs/                        Interactive website (GitHub Pages)
assets/                      Banner and diagrams
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Corrections with evidence — a reproduced simulation, a datasheet, a screenshot — are especially welcome. Found a bug in a circuit? That is a contribution, not an embarrassment. This repository keeps its bugs visible.

## Author & attribution

Created by **Aayushi** ([@aayushijawla1-dev](https://github.com/aayushijawla1-dev)) as a documented journey from zero electronics upward.

- **Her work:** the Tinkercad experiments and simulations linked throughout.
- **AI-assisted:** documentation, explanations, quizzes, website — verified against her actual circuits.
- **External:** official Arduino documentation and linked videos belong to their creators.
- Resistor values and a few wire endpoints were not readable in captures and are marked as such — never invented.

## License

Final license is Aayushi's choice. A draft MIT text for code is in [LICENSE-MIT-DRAFT.md](LICENSE-MIT-DRAFT.md); documentation licensing is still to be decided. Third-party materials keep their own licenses.

---

<div align="center">

**Zero is not a disadvantage. Zero is the starting line.**

[Start at Level 0](00-getting-started/README.md) · [Component Laboratory](01-component-laboratory/README.md) · [Interactive Website](docs/index.html)

</div>
