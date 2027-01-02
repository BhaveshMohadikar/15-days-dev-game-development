# Contributing to OrbitRescue

Thank you for working with the JIT ACM Student Chapter. Start by playing **Launch Mission** and reading the [game rules](README.md#play). Compare the behavior you observe with the source and current repository activity.

## Understand the simulation

How does a pilot approach a moving flight objective with no automatic brakes? The ship integrates thrust and two gravity vectors, while rescue and docking use separate distance checks. Planning the return velocity is part of each pickup.

The flight begins at rest with 45 seconds of engine burn. Heading is clockwise from north. The HUD shows elapsed time, home distance, rescue count, fuel and speed in world units per second. Yellow rings mark crew. The cyan station ring turns green after pickup three. The camera follows 32 percent of ship displacement. Losing contact beyond ±550 horizontally or ±310 vertically ends the mission.

Follow an input from [input.js](js/input.js) through the accumulator in [main.js](js/main.js) to [game.js](js/game.js). Compare the state before and after an update with the picture produced by [renderer.js](js/renderer.js). The [module table](README.md#directory) identifies the file responsible for each calculation.

## Working locally

Fork [the official repository](https://github.com/jitacm/15-days-dev-game-development) on GitHub. Replace YOUR-USERNAME with your account. From the directory where you keep projects, run these commands after the game folder has been published.

```bash
git clone https://github.com/YOUR-USERNAME/15-days-dev-game-development.git
cd 15-days-dev-game-development
cd OrbitRescue
code .
```

With the extracted archive, open the **OrbitRescue** folder directly in VS Code. Install Live Server from Extensions if necessary. Open index.html, right-click and select **Open with Live Server**. HTTP lets the browser resolve ES modules and fetch JSON under the same origin. Opening the file directly can trigger local-file restrictions.

Configuration files for this game are [solar-system](data/solar-system.json). Preserve the current field names, units and array ordering. Check the browser console for loading errors before investigating movement.

## Reporting behavior

Search existing issues and open pull requests by game name, screen and relevant function. Add new evidence to an existing discussion when it already covers the behavior. Avoid duplicate reports and overlapping pull requests.

A reproducible report names the game, commit, browser version, OS, viewport, input device, starting state and any relevant saved preferences. Give ordered inputs, the expected and observed result, frequency and relevant console output. Remove private data from captures. For OrbitRescue, include heading, speed, fuel and distance from home.

## Implementation conventions

- Use semantic HTML buttons with accessible labels, visible focus and keyboard activation. Keep instructions consistent with the actual controls.
- Keep layout in CSS. Preserve the 16:9 field, readable HUD, touch targets, reduced-motion behavior and contrast against the #62cbff accent.
- Use browser ES modules, descriptive identifiers and small functions with explicit inputs. Keep mutable state inside the session. Explain non-obvious mathematics in comments.
- Register listeners once. Let the existing animation loop own scheduling. Use seconds for elapsed time and update gameplay only during active simulation.
- Draw in logical coordinates. Save and restore Canvas transforms and opacity. Use canvas bounds for pointer conversion. Keep art aligned to interactive geometry at every display density.
- Review [the gravity module](js/gravity.js) alongside collision handling. Each body supplies acceleration M / (r² + 400) along its normalized offset, with G absorbed into M. At r = 100, mass 30000 gives about 2.885 units/s². Thrust adds 110 × (cos θ, sin θ). At θ = −π/2 this adds (0, −110). Sum the vectors, update velocity by aΔt and then position by the new velocity times Δt. Releasing thrust leaves momentum intact. One second of burn costs one fuel unit.
- Keep the render pass free from state changes. Reuse decoded images, bound temporary effects, discard expired entities and avoid starting additional audio loops on restart.
- Store original or permitted assets locally. Document origin, authorship, license terms and modifications. Check relative URLs from the game directory. Keep artwork independent of collision geometry.

## Verification before review

Open [the test page](tests/index.html) through Live Server. Read each assertion and review the [manual checks](README.md#verification). Test both normal and boundary behavior. Record the actual outcome and identify anything you could not verify.

| Area | Method |
| --- | --- |
| Game rules | Use short thrusts. Turn against your cyan velocity line and thrust to slow down. Interact within 52 units of each beacon, then within 60 of home at speed 85 or lower. Avoid rocks, planets and the red boundary. Empty fuel ends flight. |
| Keyboard | A / D or ← / → rotate. W or ↑ thrusts. Space rescues or docks. Test held keys, quick taps, release, Escape, R and focus loss. |
| Touch | Exercise ↶, Thrust, ↷, Rescue / Dock. Check pointer cancellation and rotation while playing. |
| Layout | Compare 1920 × 1080, 1440 × 900, 1366 × 768, 1280 × 720, 1024 × 768, 768 × 1024, 390 × 844 and 360 × 800. |
| Compatibility | Record the Chrome, Firefox, Safari, Edge and mobile versions actually used. Check audio after interaction and storage with persistence unavailable. |
| Lifecycle | Repeat start, pause, resume and reset. Compare timing before and after tab switching. Inspect memory and listener counts during repeated play. |

## Branches and submission

Use a short lowercase branch name describing the change. Follow the repository convention when one exists. Keep related edits together, avoid unrelated formatting churn and avoid artificially splitting a coherent change. Write imperative commit summaries that explain what changed.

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

Review the final file list on GitHub and confirm it contains only intended files. Use this description format.

```markdown
## Context
Observed behavior, motivation and related discussion

## Implementation
Relevant functions, state transitions and gameplay reasoning

## Verification
Inputs, expected and observed results, browser versions and limitations

## Visual evidence
Before and after screenshots for visual changes or a short recording for timing-sensitive behavior

## Attribution
Asset sources, tool assistance and verification performed
```

## Authorship and review

Submit original work you can explain and independently test. Use AI tools sparingly. Verify any assistance against the game rules, review generated code line by line and acknowledge material assistance. Never upload secrets or private data.

Respond to reviewer questions with evidence and discuss disagreements respectfully. Push related revisions to the same branch, rerun affected checks and summarize the outcome. Treat classmates and maintainers with patience, credit their work and keep discussion about the code.
