![OrbitRescue illustrated banner](assets/images/banner.jpg)

# OrbitRescue

**Space rescue simulator** · Game Development · JIT ACM Student Chapter · 15 Days Dev Challenge 2026

_Bring three signals home._

## Contents

[Overview](#overview) · [Problem statement](#problem-statement) · [Story](#story) · [Play](#play) · [Controls](#controls) · [Setup](#setup) · [Architecture](#architecture) · [Directory](#directory) · [Mathematics](#mathematics) · [Game data](#game-data) · [Design](#design) · [Verification](#verification) · [Troubleshooting](#troubleshooting) · [Git workflow](#git-workflow) · [Credits](#credits)

## Overview

The flight begins at rest with 45 seconds of engine burn. Heading is clockwise from north. The HUD shows elapsed time, home distance, rescue count, fuel and speed in world units per second. Yellow rings mark crew. The cyan station ring turns green after pickup three. The camera follows 32 percent of ship displacement. Losing contact beyond ±550 horizontally or ±310 vertically ends the mission.

## Problem statement

How does a pilot approach a moving flight objective with no automatic brakes? The ship integrates thrust and two gravity vectors, while rescue and docking use separate distance checks. Planning the return velocity is part of each pickup.

## Story

Asterion has gone silent. Three crew signals remain. Launch from the orbital station, bring the astronauts aboard and dock safely.

## Play

Select **Launch Mission** to begin. The menu also includes **Mission Briefing**.

Use short thrusts. Turn against your cyan velocity line and thrust to slow down. Interact within 52 units of each beacon, then within 60 of home at speed 85 or lower. Avoid rocks, planets and the red boundary. Empty fuel ends flight.

Restart rebuilds the current session from its original configuration. Fastest completion time per scenario and sound preference are saved locally under `OrbitRescue`. A dash means there is no saved result.

## Controls

| Input | Action |
| --- | --- |
| Keyboard | A / D or ← / → rotate. W or ↑ thrusts. Space rescues or docks. |
| Escape / R | Pause or resume / restart |
| Mouse | Click menu choices, sound, pause or restart. Use the lower controls as an alternative to keys. |
| Touch | ↶, Thrust, ↷, Rescue / Dock. Hold movement buttons and tap actions. |
| Menu | Tab between buttons and activate with Enter. Return via Back or the pause menu. |

## Setup

Fork [the official repository](https://github.com/jitacm/15-days-dev-game-development) on GitHub. Replace YOUR-USERNAME with your account. From the directory where you keep projects, run these commands after the game folder has been published.

```bash
git clone https://github.com/YOUR-USERNAME/15-days-dev-game-development.git
cd 15-days-dev-game-development
cd OrbitRescue
code .
```

With the extracted archive, open the **OrbitRescue** folder directly in VS Code. Install Live Server from Extensions if necessary. Open index.html, right-click and select **Open with Live Server**. HTTP lets the browser resolve ES modules and fetch JSON under the same origin. Opening the file directly can trigger local-file restrictions.

## Architecture

| Technology | Purpose in OrbitRescue |
| --- | --- |
| HTML5 and CSS3 | Menu, responsive field, HUD and controls |
| ES modules and JSON | Separate configuration from mutable play state |
| Canvas 2D and SVG | Composite the background, sprites and feedback |
| Pointer Events and keyboard events | Track held directions and discrete actions |
| Web Audio and LocalStorage | Synthesize short cues after interaction and remember preferences |
| requestAnimationFrame | Schedule a single render loop with fixed simulation steps |

```mermaid
flowchart TD
  Load[Decode assets and load JSON] --> Menu
  Menu --> Play
  Play --> Pause
  Pause --> Play
  Pause --> Menu
  Play --> Result
  Result --> Play
  Result --> Menu
```

**boot** decodes the manifest and loads data before showing the menu. **start** copies a configuration into **create**. Plain objects hold each session. **frame** caps elapsed time at 80 ms, consumes queued actions and calls **update** every 1/120 second of simulation. **draw** composites the scene, and **status** supplies the HUD. **transition** clears held input and the accumulator. Audio envelopes decay independently. Storage failures leave the current session usable.

## Directory

```text
OrbitRescue/
  README.md
  CONTRIBUTING.md
  assets/
    audio/
      README.md
    backgrounds/
      menu.webp
      world.webp
    characters/
      crew.svg
      hero.svg
      portrait.webp
    effects/
      dust.svg
    favicon.svg
    icons/
      pause.svg
      restart.svg
    images/
      banner.jpg
      victory.webp
    logo.svg
    objects/
      planet.svg
      rock.svg
      station.svg
  css/
    hud.css
    responsive.css
    style.css
  data/
    solar-system.json
  index.html
  js/
    art.js
    asteroids.js
    audio.js
    camera.js
    collision.js
    game.js
    gravity.js
    input.js
    main.js
    particles.js
    physics.js
    planets.js
    renderer.js
    rescue.js
    settings.js
    spacecraft.js
    storage.js
  tests/
    index.html
    run.js
```

The entry page links the shared layout within this folder, its theme and responsive overrides. The tests page runs run.js. Backgrounds supply the title and field, images supply the banner and completion view, characters and objects supply the sprites, and the icons and effects folders supply control graphics and motion. The audio note describes synthesis.

| JavaScript module | Responsibility |
| --- | --- |
| [art.js](js/art.js) | Canvas primitives, sprite transforms and coordinate helpers |
| [asteroids.js](js/asteroids.js) | Rotate rocky sprites at their world centers |
| [audio.js](js/audio.js) | Noise ambience, event envelopes and volume routing |
| [camera.js](js/camera.js) | Compute world-to-screen offset |
| [collision.js](js/collision.js) | Check circular hull impact |
| [game.js](js/game.js) | Construct the session and apply the ordered rules for one tick |
| [gravity.js](js/gravity.js) | Sum softened accelerations |
| [input.js](js/input.js) | Keyboard and captured pointers mapped into game actions |
| [main.js](js/main.js) | Boot, menus, fixed clock, progress and state changes |
| [particles.js](js/particles.js) | Age and remove exhaust particles |
| [physics.js](js/physics.js) | Integrate acceleration and velocity |
| [planets.js](js/planets.js) | Draw the atmospheric rim and body |
| [renderer.js](js/renderer.js) | Draw the current scene without changing gameplay |
| [rescue.js](js/rescue.js) | Validate pickups, return distance and safe speed |
| [settings.js](js/settings.js) | Define controls, asset manifest and validated JSON loading |
| [spacecraft.js](js/spacecraft.js) | Rotate, consume fuel and calculate engine force |
| [storage.js](js/storage.js) | Read and save preferences with in-memory fallback |

## Mathematics

Each body supplies acceleration M / (r² + 400) along its normalized offset, with G absorbed into M. At r = 100, mass 30000 gives about 2.885 units/s². Thrust adds 110 × (cos θ, sin θ). At θ = −π/2 this adds (0, −110). Sum the vectors, update velocity by aΔt and then position by the new velocity times Δt. Releasing thrust leaves momentum intact. One second of burn costs one fuel unit.

The following implementation comes from [the gravity module](js/gravity.js). Sum softened accelerations.

```js
export function gravity(p, bodies) {
  let x = 0,
    y = 0;
  for (const b of bodies) {
    const dx = b.x - p.x,
      dy = b.y - p.y;
    const r = Math.max(1, Math.hypot(dx, dy));
    const force = b.mass / (r * r + 400);
    x += force * dx / r;
    y += force * dy / r;
  }
  return {
    x,
    y
  };
}
```

## Game data

[solar-system](data/solar-system.json)

The station is the origin. Planets carry x, y, radius r and mass. Rocks are [x, y, radius]. Crew are center pairs. Array position identifies a body independently of its current distance. The configuration defines two planets, six rocks, three crew, fuel and the docking threshold. Screen space is 960 × 540 with positive x to the right and positive y down. Pointer coordinates are converted from the displayed canvas bounds. The backing store scales with device density.

## Design

Orange exhaust contrasts with blue dust and a cyan velocity vector. Rotating debris, pulsing rescue signals and a moving star layer show relative motion. The interface accent is `#62cbff`. System sans-serif labels accompany the illustrated menu. Monospaced HUD values limit text movement during play.

## Verification

Serve [tests/index.html](tests/index.html) alongside the game. Check the PASS lines and browser console. The suite imports the same game modules used during play. The table describes manual checks and expected outcomes.

| ID | Check | Action | Expected result |
| --- | --- | --- | --- |
| OR-01 | Rotation | Turn without thrust | Fuel stays constant |
| OR-02 | Burn | Thrust one second | Fuel falls by about one |
| OR-03 | Coast | Release thrust | Craft continues travelling |
| OR-04 | Impact | Contact a planet | Flight ends |
| OR-05 | Signal | Interact outside pickup range | HUD asks for a closer approach |
| OR-06 | Rescue | Interact inside yellow ring | Crew count increases |
| OR-07 | Docking | Dock above speed limit with all crew | Slowdown warning appears |
| OR-08 | Return | Dock safely with full crew | Success screen opens |
| OR-09 | Start | Use the main play button | Game HUD and field appear |
| OR-10 | Instructions | Open help and return | Menu remains usable |
| OR-11 | Pause | Press Escape during motion | Simulation freezes |
| OR-12 | Resume | Use Resume | Movement continues without catch-up |
| OR-13 | Reset | Press R during play | Initial state returns |
| OR-14 | Sound | Mute and reload on the same origin | Mute persists when storage is available |
| OR-15 | Rotation | Change viewport orientation | Field preserves its proportions |
| OR-16 | Touch | Tap the lower action controls | Matching keyboard action occurs |
| OR-17 | Focus | Switch tabs while playing | Pause screen appears |

### Browser compatibility

Target current Chrome, Edge, Firefox and Safari, including mobile Chrome and Safari. Simulation checks ran in a JavaScript runtime. Desktop browsers and physical mobile devices have not been visually verified. On narrow screens, landscape orientation can give a wider view.

## Troubleshooting

- **Loading or JSON error.** Use the HTTP address from Live Server. Inspect the first failed request in Network and check path capitalization and valid JSON.
- **Missing artwork.** Keep assets beside index.html. Check that SVG and WebP requests return images and reload without cache.
- **Silent output.** Activate a menu button, enable sound and check browser media permissions.
- **Keys appear inactive.** Resume, click the field to return focus and release held keys before trying again.
- **Unexpected scale.** Reset browser zoom, resize the window and check support for Canvas 2D and ResizeObserver.
- **Lost settings.** Use the same host and port and allow site storage. A private session can discard saved values.

## Git workflow

From the OrbitRescue directory, replace the sample branch description and commit summary with your own wording. Create the branch before editing.

```bash
git switch -c orbitrescue/short-description
```

Run the simulation tests and play the affected sequence. Review the diff before staging related files.

```bash
git status --short
git diff
git add -p .
git diff --cached
git commit -m "OrbitRescue - describe the verified behavior"
git push -u origin HEAD
```

Stage new files explicitly by path. Open a pull request from the pushed branch to the official repository’s default branch. **The pull request is the submission.**

Read [CONTRIBUTING.md](CONTRIBUTING.md) for testing, review and submission guidance.

## Credits

Prepared for the JIT ACM Student Chapter’s 15 Days Dev Challenge 2026, 25 December 2026 – 8 January 2027. Menu, environment, portrait, banner and victory artwork use original AI-generated illustrations. The local SVGs and Canvas graphics were authored for this game. Web Audio generates effects and ambience without recorded music. No separate asset license is asserted here. Consult the repository license and maintainers before redistribution.
