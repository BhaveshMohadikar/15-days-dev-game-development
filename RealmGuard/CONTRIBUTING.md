# Contributing to RealmGuard

Thank you for working with the JIT ACM Student Chapter. Start by playing **Begin Defense** and reading the [game rules](README.md#play). Compare the behavior you observe with the source and current repository activity.

## Understand the simulation

How can a defense simulation keep targeting, projectile arrival and payment consistent? A shot can outlive its target. Each tick therefore resolves movement, fire, impacts and cleanup in order, and the economy pays only on a live-to-dead transition.

Start with 250 gold and 20 health. The first preparation lasts 12 seconds and the next four last seven seconds each. The HUD combines tower statistics, budget, castle health, wave and enemy count. Circle highlights identify valid sites. Projectiles follow live targets until impact. Five cleared waves win. Zero health ends the defense immediately.

Follow an input from [input.js](js/input.js) through the accumulator in [main.js](js/main.js) to [game.js](js/game.js). Compare the state before and after an update with the picture produced by [renderer.js](js/renderer.js). The [module table](README.md#directory) identifies the file responsible for each calculation.

## Working locally

Fork [the official repository](https://github.com/jitacm/15-days-dev-game-development) on GitHub. Replace YOUR-USERNAME with your account. From the directory where you keep projects, run these commands after the game folder has been published.

```bash
git clone https://github.com/YOUR-USERNAME/15-days-dev-game-development.git
cd 15-days-dev-game-development
cd RealmGuard
code .
```

With the extracted archive, open the **RealmGuard** folder directly in VS Code. Install Live Server from Extensions if necessary. Open index.html, right-click and select **Open with Live Server**. HTTP lets the browser resolve ES modules and fetch JSON under the same origin. Opening the file directly can trigger local-file restrictions.

Configuration files for this game are [battlefield](data/battlefield.json) · [towers](data/towers.json) · [enemies](data/enemies.json) · [waves](data/waves.json). Preserve the current field names, units and array ordering. Check the browser console for loading errors before investigating movement.

## Reporting behavior

Search existing issues and open pull requests by game name, screen and relevant function. Add new evidence to an existing discussion when it already covers the behavior. Avoid duplicate reports and overlapping pull requests.

A reproducible report names the game, commit, browser version, OS, viewport, input device, starting state and any relevant saved preferences. Give ordered inputs, the expected and observed result, frequency and relevant console output. Remove private data from captures. For RealmGuard, include wave, tower type, site and gold before and after the action.

## Implementation conventions

- Use semantic HTML buttons with accessible labels, visible focus and keyboard activation. Keep instructions consistent with the actual controls.
- Keep layout in CSS. Preserve the 16:9 field, readable HUD, touch targets, reduced-motion behavior and contrast against the #ffd466 accent.
- Use browser ES modules, descriptive identifiers and small functions with explicit inputs. Keep mutable state inside the session. Explain non-obvious mathematics in comments.
- Register listeners once. Let the existing animation loop own scheduling. Use seconds for elapsed time and update gameplay only during active simulation.
- Draw in logical coordinates. Save and restore Canvas transforms and opacity. Use canvas bounds for pointer conversion. Keep art aligned to interactive geometry at every display density.
- Review [the targeting module](js/targeting.js) alongside collision handling. Range uses √(dx² + dy²). A target offset by (90,120) is exactly 150 units away and inside archer range. Among eligible enemies, the greatest accumulated travel wins. A shot advances by speed × Δt along its normalized target vector. At 410 units/s it covers about 3.42 units per tick. A 0.7 second cooldown takes about 84 ticks. Buying an archer and defeating a crawler changes 250 gold to 250 − 75 + 10 = 185.
- Keep the render pass free from state changes. Reuse decoded images, bound temporary effects, discard expired entities and avoid starting additional audio loops on restart.
- Store original or permitted assets locally. Document origin, authorship, license terms and modifications. Check relative URLs from the game directory. Keep artwork independent of collision geometry.

## Verification before review

Open [the test page](tests/index.html) through Live Server. Read each assertion and review the [manual checks](README.md#verification). Test both normal and boundary behavior. Record the actual outcome and identify anything you could not verify.

| Area | Method |
| --- | --- |
| Game rules | Select a tower, then tap a gold circle to build. Tap a tower to inspect its range. Kills earn gold. Escapes cost castle health. Protect at least one health through five waves. The first wave starts after 12 seconds. |
| Keyboard | 1–3 select towers. A / D cycle sites. Enter builds. Mouse or touch selects a tower and a site. Test held keys, quick taps, release, Escape, R and focus loss. |
| Touch | Exercise Archer 75, Cannon 125, Magic 150. Check pointer cancellation and rotation while playing. |
| Layout | Compare 1920 × 1080, 1440 × 900, 1366 × 768, 1280 × 720, 1024 × 768, 768 × 1024, 390 × 844 and 360 × 800. |
| Compatibility | Record the Chrome, Firefox, Safari, Edge and mobile versions actually used. Check audio after interaction and storage with persistence unavailable. |
| Lifecycle | Repeat start, pause, resume and reset. Compare timing before and after tab switching. Inspect memory and listener counts during repeated play. |

## Branches and submission

Use a short lowercase branch name describing the change. Follow the repository convention when one exists. Keep related edits together, avoid unrelated formatting churn and avoid artificially splitting a coherent change. Write imperative commit summaries that explain what changed.

From the RealmGuard directory, replace the sample branch description and commit summary with your own wording. Create the branch before editing.

```bash
git switch -c realmguard/short-description
```

Run the simulation tests and play the affected sequence. Review the diff before staging related files.

```bash
git status --short
git diff
git add -p .
git diff --cached
git commit -m "RealmGuard - describe the verified behavior"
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
