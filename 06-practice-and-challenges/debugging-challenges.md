# Debugging Challenges

Method: halve the system. Verify input (serial print) before blaming output; verify output with a known blink before blaming input.

1. Button LED flickers untouched → floating input.
2. Servo jitters → power supply.
3. Gas alarm never fires → no threshold exists yet.
4. Motor reverses in code, not in circuit → pin mismatch.
5. Everything works alone, fails together → pin sharing, blocking delay, or power.
