# Electronics Basics
← [Level 0](README.md) · [Next: Arduino Introduction →](arduino-introduction.md)

## What is electronics?
Controlling the flow of electricity to sense, decide and act. A torch, a phone and a robot are the same idea at different scales.

## Electricity, simply
Think water in pipes: **voltage** is pressure (volts, V), **current** is flow rate (amperes, A), **resistance** is pipe narrowness (ohms, Ω). Technically: Ohm's law, `V = I × R`.

## AC vs DC
**DC** flows one way (batteries, Arduino 5 V). **AC** reverses direction many times per second (wall sockets). Arduino projects in this course are DC.

## Conductors & insulators
Conductors (copper wire) let current pass. Insulators (plastic coating) block it — that is why wires are coated.

## Resistor
Limits current and divides voltage. Colour bands encode its value. With an LED on 5 V, a series resistor is not optional.

## LED
A diode that emits light when current flows anode (+) → cathode (−). Longer leg = anode.

## Positive, negative, ground
Current leaves +, does work, returns to −/GND. Every circuit must be a complete loop. GND is the shared 0 V reference.

<details><summary>Quick check: bigger resistor → LED brighter or dimmer?</summary>

Dimmer — more resistance, less current (`I = V/R`).
</details>
