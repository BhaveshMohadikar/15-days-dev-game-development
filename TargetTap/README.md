# TargetTap – Precision and Reflex Challenge

JIT ACM 15 Days Dev Challenge 2026 · Game Development 

## Table of contents

[Project Overview](#project-overview) · [Problem Statement](#problem-statement) · [Project Objectives](#project-objectives) · [Gameplay Overview](#gameplay-overview) · [Existing Features](#existing-features) · [Technology Stack](#technology-stack) · [Programming Concepts Covered](#programming-concepts-covered) · [Project Structure](#project-structure) · [File Descriptions](#file-descriptions) · [Game Architecture](#game-architecture) · [Data Structures](#data-structures) · [Core JavaScript Functions](#core-javascript-functions) · [Game Controls](#game-controls) · [Game Rules](#game-rules) · [Scoring System](#scoring-system) · [How to Run Locally](#how-to-run-locally) · [Gameplay Instructions](#gameplay-instructions) · [Current Limitations](#current-limitations) · [Future Enhancements](#future-enhancements) · [Contribution Opportunities](#contribution-opportunities) · [Testing Guidelines](#testing-guidelines) · [Contribution Guidelines](#contribution-guidelines) · [Browser Compatibility](#browser-compatibility) · [Asset Information and Attribution](#asset-information-and-attribution)

## Project Overview

TargetTap gives reflex players a thirty-second accuracy drill and gives JavaScript learners a compact example of input geometry. Aim at the orange center of a circular target. Faster taps help only if they land where you intend.

## Problem Statement

A tap arrives in viewport pixels, but the target lives in the canvas coordinate system. Treating the two as identical makes scoring drift when the page is resized. A second challenge arises at the deadline. A delayed visual update must never let a late tap earn extra points.

## Project Objectives

- Keep each complete disk inside the field.
- Convert mouse and touch coordinates accurately.
- Separate three concentric scoring zones.
- Count misses without moving the target.
- Compute accuracy safely before the first tap.
- End the session using elapsed time.
- Restart without doubling the countdown.

## Gameplay Overview

A round starts with an empty score and one stationary target. Hit any part of the disk to earn points and move it to another random location. A miss leaves it in place. At zero, the field gives way to a report showing points, hits, misses and accuracy. Play Again starts a new independent attempt.

## Existing Features

- A bright center, dark middle and cyan rim identify the three regions.
- A brief fade introduces each target without changing its hit area.
- Live meters separate precision points from hit frequency.
- A square playfield replaces the wide layout on narrow screens.

## Technology Stack

| Technology | Role in this game |
| --- | --- |
| HTML5 | The four performance meters, timer, canvas, results panel and round buttons. |
| CSS3 | The navy dotted field, high-contrast meters, welcome overlay and responsive proportions. |
| Vanilla JavaScript | The script converts pointer coordinates and measures distance from a center. |
| Canvas 2D and Pointer Events | The canvas paints circles using native arcs and CSS supplies the patterned field. |

## Programming Concepts Covered

The script converts pointer coordinates and measures distance from a center. Variables hold the deadline and totals. A target object contains numeric geometry. A loop draws a color array from the outer ring inward. Conditional statements classify a distance, and DOM updates publish results. The Pythagorean formula `d = √((x − cx)² + (y − cy)²)` works in every direction, including diagonal taps.

## Project Structure

```text
TargetTap/
├── index.html
├── style.css
├── script.js
├── README.md
├── CONTRIBUTING.md
└── assets/
    └── favicon.svg
```

## File Descriptions

| File | Responsibility |
| --- | --- |
| `index.html` | The four performance meters, timer, canvas, results panel and round buttons. |
| `style.css` | The navy dotted field, high-contrast meters, welcome overlay and responsive proportions. |
| `script.js` | The script manages the deadline, hits and rendering. |
| `assets/favicon.svg` | The icon uses a cyan outline and orange center. |
| `README.md` | Player guide, design notes, and reproducible gameplay checks. |
| `CONTRIBUTING.md` | Development workflow, review expectations, and a catalogue of proposed changes. |

## Game Architecture

The script manages the deadline, hits and rendering. Pointer events subtract the field’s bounding rectangle origin and multiply each axis by its internal size divided by its displayed size. A frame callback reads the clock instead of counting frames. The same deadline is checked during input, closing the gap between timer repaints. Starting again cancels the previous request. A resize preserves the relative vertical position within the valid center range.

## Data Structures

```js
const targetExample = { x: 240, y: 155, radius: 58, born: 1025 };
```

The center is measured in drawing units. The radius is constant. The born timestamp controls appearance only. On a wide field the center can range from 58 to 782 horizontally and from 58 to 422 vertically. Sampling inside these margins keeps every edge reachable. A new position may be close to the previous one.

## Core JavaScript Functions

| Function and parameters | Purpose | Returns |
| --- | --- | --- |
| `generateTarget()` | Create geometry and appearance time. | Target object |
| `drawTarget()` | Paint the three disks. | No return value |
| `calculateDistance(x,y)` | Measure from the current center. | Distance in canvas units |
| `calculateScore(distance)` | Classify a radial distance. | 0, 10, 20 or 30 |
| `handlePointerInput(event)` | Process a primary pointer press. | No return value |
| `calculateAccuracy()` | Compute rounded successful attempts. | Integer percent |
| `updateTimer()` | Update tenths and check expiration. | No return value |
| `endGame()` | Freeze the round and show totals. | No return value |

## Game Controls

Select Start Game, then press the primary mouse button or touch the canvas. A press is counted immediately. Dragging a held pointer across the disk does not generate repeated hits. The Restart button abandons the active attempt. Aiming is pointer-based.

## Game Rules

- A center distance up to one third of the radius earns 30.
- Beyond that, distances up to two thirds earn 20.
- The remaining disk, including the perimeter, earns 10.
- Outside taps earn zero and increase misses.
- The round ends automatically after 30 seconds without a pass threshold.

## Scoring System

For a center, middle, outer and miss sequence, the score is `30 + 20 + 10 + 0 = 60`. Accuracy is `100 × hits / (hits + misses)`, rounded to a whole percent. The example gives 75%. With no attempts the displayed value is 0%. A perfect accuracy percentage can still include many outer hits.

## How to Run Locally

Open **TargetTap/index.html** in a modern browser with JavaScript enabled. There is no dependency installation, build step, backend, or internet requirement. Keep the files together so the relative paths still resolve.

For live editing, open the game directory in VS Code and use **Open with Live Server** on `index.html` if the extension is available. Refreshing the page discards the current session. If controls do not respond, check the first console error and verify the script filenames against the tree above.

## Gameplay Instructions

1. Read the ring values below the field.
2. Press Start Game and look for the cyan disk.
3. Aim at the orange center and tap once.
4. Watch for the next position after a hit. After a miss, correct your aim in place.
5. Compare hits and precision points on the result screen.

## Current Limitations

The radius and duration are fixed. There is no per-target reaction metric, stored history or changing difficulty. Backgrounding the tab does not pause the deadline. The result appears when the browser next processes an update.

## Future Enhancements

An optional practice variant could test different shapes or shrinking rings. A reaction-time view would need a clear definition of when a target first becomes visible and what to do with a hidden tab. Historical results should distinguish settings before comparing attempts.

## Contribution Opportunities

**Beginner — Ring legend.** Ring values lack a spatial diagram. Add an original labeled disk matching the actual regions.

**Intermediate — Reaction times.** The game records points without response latency. Measure time between visible target and successful press.

**Advanced — Reflecting targets.** Moving disks could escape at corners. Reflect velocity and keep full circles inside the field.

## Testing Guidelines

| Action or setup | Expected result |
| --- | --- |
| Leave a round untouched. | The result shows zero attempts and zero accuracy. |
| Measure offsets of 0, 26, 48 and 70 units on fresh targets. | Expect 30, 20, 10 and 0 respectively. |
| Restart midway through a round. | There is one fresh countdown and no retained score. |
| Press after expiration. | No additional hit is recorded. |
| Switch from wide to narrow. | The circular target stays inside the field. |

## Contribution Guidelines

See the [contribution guide](CONTRIBUTING.md) for 25 proposed improvements, local Git commands, and review checks. Contributions can span mechanics, visuals, tests, and documentation. New proposals are welcome. When reporting a problem, include the starting state, the exact actions you took, and the result you expected.

## Browser Compatibility

Target current Chrome, Edge, Firefox, and Safari. Check both a narrow touch viewport and a desktop window before reporting compatibility. Test at normal zoom and again with enlarged text. Record browser version, input device, and viewport dimensions when describing layout differences. The field uses pointer events and a monotonic browser clock.

## Asset Information and Attribution

The icon uses a cyan outline and orange center. The canvas paints circles using native arcs and CSS supplies the patterned field. All artwork ships locally. No external font, sprite pack, audio track, or remote image is required.
