# Integration Basics
← [Level 3](README.md) · [Next: Smart Home →](../04-integrated-projects/smart-home-monitoring-system/README.md)

One component working ≠ five components working together. Integration adds:
- **Pin budgeting** — every sensor/output needs its own pin; sharing an output pin means subsystems overwrite each other (the Smart Home's pin-2 lesson).
- **Thresholds from data** — print raw values first (Module 05), then decide limits.
- **Blocking delays** — a 25-second blink loop starves every other sensor (Module 06 trade-off).
- **Power** — servos + motors + LCD together can brown-out a weak 5 V rail in real hardware.
- **State thinking** — decide outputs from *all* inputs in one place, instead of each subsystem writing pins independently.

```mermaid
flowchart TD
  S[Sense: LDR, PIR, gas, ultrasonic] --> D[Decide: thresholds + logic]
  D --> A[Act: LED, servo, motor]
  D --> R[Report: LCD + Serial]
  A --> S
```
**Debugging rule:** disable subsystems one at a time until the fault isolates. Never debug five new things at once.
