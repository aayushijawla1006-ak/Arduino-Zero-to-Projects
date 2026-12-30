# Changelog

## Unreleased — 2026-12-31
- Removed the `docs/` folder entirely (Aayushi's decision); README CTAs now point to Mini Challenges.
- Attribution updated to Aayushi's current GitHub account, [@aayushijawla1006-ak](https://github.com/aayushijawla1006-ak), in the root README.
- Root README deduplicated: one mindmap (colour route, level table, and start-here flowchart removed as repeats of the mode picker), repeated sensor/subsystem strips removed from the showcase, and the Mini Challenges section now summarises the ladder and links to the challenge hub instead of copying its tables.
- Removed stale files: `LICENSE-MIT-DRAFT.md` (unapplied draft), the redundant Module 03 starter diagram (different pins from the verified build), and the old MCQ / circuit-puzzle / debugging files in `06-practice-and-challenges/` — their content duplicated module knowledge checks and troubleshooting, and two still described the Smart Home pin-2 overwrite bug that Aayushi's update fixed. The Mini Challenges hub and modification challenges remain.
- CONTRIBUTING rewritten to match the current structure and rules; added `.gitignore` for OS/editor files.

## Unreleased — 2026-12-30
- Initial local build: Levels 0–5, 11 component modules verified against copied Tinkercad projects, Smart Home page.
- Module 03 updated with Aayushi's built Push Button LED project (button D10, LED D12, Blocks); missing-`forever` bug documented with labelled fix.
- Smart Home updated: LCD greets “Hey / Aayushi Kumari” (RS 11, E 9, DB 8/7/6/5) and the indicator follows dark-OR-motion logic; the earlier pin-2 overwrite behaviour is documented as history.
- Known bugs documented as lessons: Module 02 pin mismatch, Module 03 missing `forever` loop, Module 04 originally undriven LED.
