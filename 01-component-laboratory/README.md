# 🧪 Level 1 — Component Laboratory

> **Eleven real experiments. One path. Click any box to jump in.** 👇
> Every module: 👀 explanation → 🖼️ complete circuit → 📋 copyable code → ▶️ simulate → 🐛 troubleshooting → ✅ verify by doing → 🏆 challenge.

## 🗺️ Your path — click a module

```mermaid
flowchart TD
    START(["🚀 START HERE<br/>Level 1 · Component Lab"]) --> M01

    M01["💡 01 · LED Blinking<br/>Three colours, three speeds<br/>🌱 Beginner · ~30 min"]
    M02["⚙️ 02 · DC Motor<br/>Spin and reverse<br/>🌱 Beginner · ~35 min"]
    M03["🔘 03 · Push Button + LED<br/>Press = light · spot the bug<br/>🌱 Beginner · ~40 min"]
    M04["🎯 04 · Servo + Push Button<br/>Press → 90° · Release → 0°<br/>🌿 Beginner+ · ~45 min"]
    M05["🌫️ 05 · Gas & Smoke MQ-2<br/>Raw readings first<br/>🌿 Beginner+ · ~40 min"]
    M06["📏 06 · Ultrasonic HC-SR04<br/>Distance from sound<br/>🔥 Intermediate · ~50 min"]
    M07["🌗 07 · Street Light LDR<br/>Darkness switches it on<br/>🌿 Beginner+ · ~40 min"]
    M08["👁️ 08 · PIR Motion<br/>Motion → green · Still → red<br/>🌿 Beginner+ · ~40 min"]
    M09["🚗 09 · Motor Driver L293D<br/>Real power for motors<br/>🔥 Intermediate · ~55 min"]
    M10["🖥️ 10 · LCD 16×2<br/>Make Arduino talk<br/>🔥 Intermediate · ~50 min"]
    M11["🎛️ 11 · Potentiometer<br/>Analog in → PWM brightness<br/>🌿 Beginner+ · ~40 min"]

    M01 --> M02 --> M03 --> M04 --> M05 --> M06
    M06 --> M07 --> M08 --> M09 --> M10 --> M11
    M11 --> NEXT(["💻 NEXT<br/>Level 2 · Arduino Programming"])

    click M01 "01-led-blinking/README.md" "Open Module 01 LED Blinking"
    click M02 "02-dc-motor/README.md" "Open Module 02 DC Motor"
    click M03 "03-push-button/README.md" "Open Module 03 Push Button"
    click M04 "04-servo-motor/README.md" "Open Module 04 Servo Motor"
    click M05 "05-gas-sensor/README.md" "Open Module 05 Gas Sensor"
    click M06 "06-ultrasonic-sensor/README.md" "Open Module 06 Ultrasonic Sensor"
    click M07 "07-ldr-street-light/README.md" "Open Module 07 LDR Street Light"
    click M08 "08-pir-sensor/README.md" "Open Module 08 PIR Sensor"
    click M09 "09-motor-driver/README.md" "Open Module 09 Motor Driver"
    click M10 "10-lcd-display/README.md" "Open Module 10 LCD Display"
    click M11 "11-potentiometer/README.md" "Open Module 11 Potentiometer"
    click NEXT "../02-arduino-programming/README.md" "Go to Level 2 Arduino Programming"

    classDef startEnd fill:#0b2a52,stroke:#39c2d7,stroke-width:3px,color:#ffffff
    classDef output fill:#fff3cd,stroke:#f59e0b,stroke-width:2px,color:#7c4a03
    classDef motor fill:#e0e7ff,stroke:#6366f1,stroke-width:2px,color:#312e81
    classDef sensor fill:#d1fae5,stroke:#10b981,stroke-width:2px,color:#064e3b
    classDef display fill:#fce7f3,stroke:#ec4899,stroke-width:2px,color:#831843

    class START,NEXT startEnd
    class M01,M03 output
    class M02,M04,M09 motor
    class M05,M06,M07,M08,M11 sensor
    class M10 display
```

### 🎨 Colour code

- 🟡 **Yellow = Outputs** — LED, button-controlled LED
- 🟣 **Purple = Motors** — DC motor, servo, motor driver
- 🟢 **Green = Inputs & sensors** — gas, ultrasonic, LDR, PIR, potentiometer
- 🩷 **Pink = Display** — LCD
- 🌱 Beginner · 🌿 Beginner+ · 🔥 Intermediate · times are estimates

## 📋 Same path, table form

| # | Module | Level | Time | Run it |
|---|---|---|---|---|
| 01 | 💡 [LED Blinking — Three Colours, Three Speeds](01-led-blinking/README.md) | 🌱 Beginner | ~30 min | [▶ Simulate](https://www.tinkercad.com/things/c0jDq9I8WaG-blink-led?sharecode=tb1hXSAR2NPY1x-9afyBjIgBBvFbA9yMljZ7p3A0c_8) |
| 02 | ⚙️ [DC Motor — Spin and Reverse](02-dc-motor/README.md) | 🌱 Beginner | ~35 min | [▶ Simulate](https://www.tinkercad.com/things/9MhzYprteAd-dc-motor?sharecode=v2_8fbj4tpFE5uawecLwHA-XuEwqtA1vglFN89tf8ko) |
| 03 | 🔘 [Push Button Controlling LED — Press = Light](03-push-button/README.md) | 🌱 Beginner | ~40 min | [▶ Simulate](https://www.tinkercad.com/things/bBATPJyMIsE-push-button-control-led?sharecode=61MYYp4BIUYOGDJh__NFi9CX8CcNfzlKf8wFU_NHrdM) |
| 04 | 🎯 [Servo Motor with Push Button](04-servo-motor/README.md) | 🌿 Beginner+ | ~45 min | [▶ Simulate](https://www.tinkercad.com/things/7g9gTDh792z-push-button-control-servo-motor?sharecode=Bvehz_KyLVzI-nZ3MJEePe3XZKw1NDKdzmXeo9qhoE8) |
| 05 | 🌫️ [Gas and Smoke Detector (MQ-2) — Raw Readings](05-gas-sensor/README.md) | 🌿 Beginner+ | ~40 min | [▶ Simulate](https://www.tinkercad.com/things/4MhITNXosI7-gas-and-smoke-sensor?sharecode=slhLJ9gJc2kdhL_atpr6ge8t6HUEnfaMToHOZAWwFcU) |
| 06 | 📏 [Ultrasonic Distance Measurement (HC-SR04)](06-ultrasonic-sensor/README.md) | 🔥 Intermediate | ~50 min | [▶ Simulate](https://www.tinkercad.com/things/82whhRoqQiM-ultrasonic-sensor-for-distance-measurement?sharecode=F7NSRG3mrbBu8qKsrM5OC2usXAXIdIgYpBBk6BW0lQc) |
| 07 | 🌗 [Automatic Street Light (LDR)](07-ldr-street-light/README.md) | 🌿 Beginner+ | ~40 min | [▶ Simulate](https://www.tinkercad.com/things/2KJtifQDAIB-automatic-street-light?sharecode=BLCZkitQMhHuc7x08DI2SQelHLupHMMxCN5PbFjVWTY) |
| 08 | 👁️ [PIR Motion Detector](08-pir-sensor/README.md) | 🌿 Beginner+ | ~40 min | [▶ Simulate](https://www.tinkercad.com/things/bOS6c39B35c-pir-motion-detector?sharecode=eeh51vyMSG_2zV9-SIxnD4GHA1vQ4RrtbO9af8c_RFM) |
| 09 | 🚗 [DC Motor with Motor Driver (L293D)](09-motor-driver/README.md) | 🔥 Intermediate | ~55 min | [▶ Simulate](https://www.tinkercad.com/things/9Fk9RTF3Q6W-dc-motor-with-driver?sharecode=_yC8glXyuCV6Zn2tUB0BuiD0u3QUlbwtyVOKKrVEC14) |
| 10 | 🖥️ [16×2 LCD Display](10-lcd-display/README.md) | 🔥 Intermediate | ~50 min | [▶ Simulate](https://www.tinkercad.com/things/8t5sepS73Ql-16x2-lcd?sharecode=8Lyty398WOkmm85ypYRC5f9aCBcuI7mwoldIVzOdJiI) |
| 11 | 🎛️ [Potentiometer — Analog Input to PWM Brightness](11-potentiometer/README.md) | 🌿 Beginner+ | ~40 min | [▶ Simulate](https://www.tinkercad.com/things/coaSvLcDpya-potentiometer?sharecode=bS63e0996dqfhQavDdre1leabCL3BpYgq071ovfB5S4) |

---

### 💻 Finished all eleven?

- 🏆 You own every building block of the Smart Home
- **Next →** [Level 2: Arduino Programming](../02-arduino-programming/README.md)
