# Contributing to GravityShift

Thank you for working with the JIT ACM Student Chapter. Start by playing **Play Game** and reading the [game rules](README.md#play). Compare the behavior you observe with the source and current repository activity.

## Understand the simulation

How can a platformer make the ceiling as reliable as the floor? The motor needs a signed vertical acceleration, predictable stopping distances and contact resolution on both faces of a moving surface. The player reads the next safe surface before committing to a crossing.

Reactor Entry has three crystals, Inverted Chamber has five and Unstable Core has six. The HUD names the room and shows the collected count and acceleration direction. Horizontal momentum survives a flip. Release the movement key to brake. A spike hit briefly suspends play, then restores the robot at the entrance. A manual restart also restores the crystals.

Follow an input from [input.js](js/input.js) through the accumulator in [main.js](js/main.js) to [game.js](js/game.js). Compare the state before and after an update with the picture produced by [renderer.js](js/renderer.js). The [module table](README.md#directory) identifies the file responsible for each calculation.

## Working locally

Fork [the official repository](https://github.com/jitacm/15-days-dev-game-development) on GitHub. Replace YOUR-USERNAME with your account. From the directory where you keep projects, run these commands after the game folder has been published.

```bash
git clone https://github.com/YOUR-USERNAME/15-days-dev-game-development.git
cd 15-days-dev-game-development
cd GravityShift
code .
```

With the extracted archive, open the **GravityShift** folder directly in VS Code. Install Live Server from Extensions if necessary. Open index.html, right-click and select **Open with Live Server**. HTTP lets the browser resolve ES modules and fetch JSON under the same origin. Opening the file directly can trigger local-file restrictions.

Configuration files for this game are [level1](levels/level1.json) · [level2](levels/level2.json) · [level3](levels/level3.json). Preserve the current field names, units and array ordering. Check the browser console for loading errors before investigating movement.

## Reporting behavior

Search existing issues and open pull requests by game name, screen and relevant function. Add new evidence to an existing discussion when it already covers the behavior. Avoid duplicate reports and overlapping pull requests.

A reproducible report names the game, commit, browser version, OS, viewport, input device, starting state and any relevant saved preferences. Give ordered inputs, the expected and observed result, frequency and relevant console output. Remove private data from captures. For GravityShift, include surface orientation, support and velocity.

## Implementation conventions

- Use semantic HTML buttons with accessible labels, visible focus and keyboard activation. Keep instructions consistent with the actual controls.
- Keep layout in CSS. Preserve the 16:9 field, readable HUD, touch targets, reduced-motion behavior and contrast against the #22d3ee accent.
- Use browser ES modules, descriptive identifiers and small functions with explicit inputs. Keep mutable state inside the session. Explain non-obvious mathematics in comments.
- Register listeners once. Let the existing animation loop own scheduling. Use seconds for elapsed time and update gameplay only during active simulation.
- Draw in logical coordinates. Save and restore Canvas transforms and opacity. Use canvas bounds for pointer conversion. Keep art aligned to interactive geometry at every display density.
- Review [the physics module](js/physics.js) alongside collision handling. With positive y downward, vᵧ ← clamp(vᵧ + sign × 1350 × Δt, −620, 620) and y ← y + vᵧ × Δt. From rest, one downward tick adds 11.25 units/s and moves 0.09375 units. Horizontal velocity approaches ±215 or zero by at most 1600 × Δt. Each axis resolves separately. A floor at 480 stops a half-height 15 body at 465. A supported rider receives the vertical displacement of its lift before integration.
- Keep the render pass free from state changes. Reuse decoded images, bound temporary effects, discard expired entities and avoid starting additional audio loops on restart.
- Store original or permitted assets locally. Document origin, authorship, license terms and modifications. Check relative URLs from the game directory. Keep artwork independent of collision geometry.

## Verification before review

Open [the test page](tests/index.html) through Live Server. Read each assertion and review the [manual checks](README.md#verification). Test both normal and boundary behavior. Record the actual outcome and identify anything you could not verify.

| Area | Method |
| --- | --- |
| Game rules | Collect every mint crystal, then enter the green portal. Spikes reboot G-17 at the entrance. Collected energy stays banked. Violet platforms move vertically. |
| Keyboard | A / D or ← / → move. Space reverses gravity. Test held keys, quick taps, release, Escape, R and focus loss. |
| Touch | Exercise ←, →, Flip. Check pointer cancellation and rotation while playing. |
| Layout | Compare 1920 × 1080, 1440 × 900, 1366 × 768, 1280 × 720, 1024 × 768, 768 × 1024, 390 × 844 and 360 × 800. |
| Compatibility | Record the Chrome, Firefox, Safari, Edge and mobile versions actually used. Check audio after interaction and storage with persistence unavailable. |
| Lifecycle | Repeat start, pause, resume and reset. Compare timing before and after tab switching. Inspect memory and listener counts during repeated play. |

## Branches and submission

Use a short lowercase branch name describing the change. Follow the repository convention when one exists. Keep related edits together, avoid unrelated formatting churn and avoid artificially splitting a coherent change. Write imperative commit summaries that explain what changed.

From the GravityShift directory, replace the sample branch description and commit summary with your own wording. Create the branch before editing.

```bash
git switch -c gravityshift/short-description
```

Run the simulation tests and play the affected sequence. Review the diff before staging related files.

```bash
git status --short
git diff
git add -p .
git diff --cached
git commit -m "GravityShift - describe the verified behavior"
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
