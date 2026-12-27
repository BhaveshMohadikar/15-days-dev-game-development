# Contributing to TargetTap

## Welcome and Introduction

Welcome to **TargetTap**. Start with the [player guide](README.md) and try a round. You are welcome to develop multiple features, levels, graphics, controls, tests and documentation improvements. Proposals beyond the catalogue are welcome too.

## Understanding the Game

Play a round with deliberate misses. Compare the accuracy percentage with the point total to understand why two results can diverge.

## Understanding Existing Game Mechanics

The target is stationary until a successful press. The boundary belongs to the higher scoring adjacent ring. The deadline also applies between frames.

## Contribution Opportunities

The following proposals describe possible future work. Difficulty estimates refer to technical complexity. Suggested files are starting points and may change with the design.

| Contribution title | Problem description | Expected outcome | Suggested files | Difficulty |
| --- | --- | --- | --- | --- |
| Ring legend | Ring values lack a spatial diagram. | Add an original labeled disk matching the actual regions. | index.html | Beginner |
| Meter alignment | Changing digit widths can shift the readout. | Keep all four counters stable at narrow widths. | style.css | Beginner |
| Example rounds | High accuracy can mask outer hits. | Compare equal hit counts with different precision totals. | README.md | Beginner |
| Contrast palette | Cool rings can blend on low brightness. | Offer stronger outlines with distinguishable boundaries. | style.css | Beginner |
| Start guidance | Players may aim before starting. | Explain precisely when the thirty seconds begin. | index.html | Beginner |
| Compact results | Long result text competes with the replay button. | Keep both readable in short landscape windows. | style.css | Beginner |
| Attempt tally | Players must add hits and misses mentally. | Display attempts consistently with the accuracy denominator. | script.js | Beginner |
| Reaction times | The game records points without response latency. | Measure time between visible target and successful press. | script.js | Intermediate |
| Average latency | Individual reaction times provide little context. | Show a session mean with an empty-state rule. | script.js | Intermediate |
| Duration selection | A fixed round cannot suit every practice session. | Validate selectable lengths and display the chosen duration. | script.js | Intermediate |
| Personal records | Closing the page loses a best run. | Keep comparable LocalStorage records by settings. | script.js | Intermediate |
| Shrinking rings | The radius never changes. | Keep scoring thresholds synchronized with visible size. | script.js | Intermediate |
| Bonus disk | Every hit has identical reward potential. | Introduce a clearly marked occasional bonus with documented values. | script.js | Intermediate |
| Combo chain | Repeated precision has no separate recognition. | Track consecutive center hits and reset on a miss. | script.js | Intermediate |
| Target timeout | A stationary disk can stay indefinitely. | Replace expired disks once and define the miss rule. | script.js | Intermediate |
| Reduced motion | The appearance fade may distract players. | Honor motion preferences while preserving timing. | script.js | Intermediate |
| Deadline tests | A delayed frame can hide cutoff errors. | Exercise inputs immediately before and after expiration. | script.js | Intermediate |
| Pointer parity | Touch and stylus events vary by browser. | Test primary presses and suppress unintended duplicate credit. | script.js | Intermediate |
| Geometry module | Ring logic and field drawing share configuration implicitly. | Extract reusable radial thresholds and test boundaries. | script.js | Intermediate |
| Redraw budget | Fast presses can trigger redundant paint work. | Measure canvas draws while preserving immediate feedback. | script.js | Intermediate |
| Reflecting targets | Moving disks could escape at corners. | Reflect velocity and keep full circles inside the field. | script.js | Advanced |
| Multiple targets | Overlapping disks create ambiguous hits. | Resolve simultaneous targets with deterministic hit priority. | script.js | Advanced |
| Precision heatmap | A total hides directional aiming errors. | Plot normalized offsets relative to each target center. | script.js | Advanced |
| Shape challenges | Radial distance cannot classify arbitrary shapes. | Add polygon hit testing with consistent edge rules. | script.js | Advanced |
| Alternating rounds | Friends cannot compare equivalent runs. | Offer local turns using the same sequence and independent totals. | script.js | Advanced |

## Local Development Setup

Open `TargetTap/index.html` directly in a current browser. No installation or server is needed. You can also use VS Code Live Server. Establish the baseline with the unchanged game before editing. Keep relative paths valid when opening from disk.

## Understanding the Folder Structure

| File | Responsibility |
| --- | --- |
| `index.html` | The four performance meters, timer, canvas, results panel and round buttons. |
| `style.css` | The navy dotted field, high-contrast meters, welcome overlay and responsive proportions. |
| `script.js` | The script manages the deadline, hits and rendering. |
| `assets/favicon.svg` | The icon uses a cyan outline and orange center. |
| `README.md` | Player guide, design notes, and reproducible gameplay checks. |
| `CONTRIBUTING.md` | Development workflow, review expectations, and a catalogue of proposed changes. |

## HTML Development Guidelines

Keep the interactive field separate from the result panel. The replay action should never forward a pointer press into a new round.

## CSS Development Guidelines

Maintain the canvas aspect ratio across the square breakpoint. Verify meter widths with three-digit totals and 100% accuracy.

## JavaScript Coding Guidelines

Use the same clock for deadline checks and rendering. Keep coordinate conversion separate from the numerical reward function.

## Game Logic Development

Check active state and expiration before changing attempts. A single primary pointer press must generate at most one classification.

## Game Physics Guidelines

Use Euclidean distance in canvas units. Test cardinal and diagonal offsets just inside, on and outside each ring. Avoid comparing rounded distances.

## Animation Development

The target fade changes opacity only. Do not let its visible radius diverge from the hit radius during a transition.

## Canvas Rendering Guidelines

Account for field offsets and both scale factors. Clear old pixels before drawing a replacement and restore alpha for later drawing.

## New Level Development

The current design is a timed round. For proposed variants, record duration, radius, target count and a repeatable test of reachable spawn positions.

## Original Game Asset Guidelines

Draw any proposed symbols with native shapes. Keep the center distinguishable at small sizes and check contrast against the dotted field.

## UI/UX Improvements

Preserve direct sight of the remaining time. Reserve enough vertical space for the replay control when a high score wraps.

## Performance Optimization

Count paint calls during a stationary target. Keep the deadline accurate even if the browser skips callbacks.

## Accessibility Improvements

Offer clear alternatives to color-coded ring values. Verify text zoom and ensure new menus can be reached using a keyboard.

## Bug Reporting

Include the browser version, operating system, viewport and input method. Record the viewport size, display scale, input device, approximate ring and time remaining. Provide numbered steps, the expected result, the actual outcome and whether it repeats after restarting. Remove personal data from logs and recordings.

## Documentation Guidelines

Update the [rules](README.md#game-rules) and [scoring examples](README.md#scoring-system) when behavior changes. Explain new object properties, units and reset behavior. Use relative links and keep proposed work separate from available controls.

## Gameplay Testing Requirements

| Action or setup | Expected result |
| --- | --- |
| Leave a round untouched. | The result shows zero attempts and zero accuracy. |
| Measure offsets of 0, 26, 48 and 70 units on fresh targets. | Expect 30, 20, 10 and 0 respectively. |
| Restart midway through a round. | There is one fresh countdown and no retained score. |
| Press after expiration. | No additional hit is recorded. |
| Switch from wide to narrow. | The circular target stays inside the field. |

Repeat the changed interaction after at least two resets. Try narrow, tablet and desktop widths. Record which checks were simulated and which ran in a browser. Report any remaining gaps.

## GitHub Contribution Workflow

Fork [the game development repository](https://github.com/jitacm/15-days-dev-game-development) using your GitHub account. Replace YOUR-USERNAME with your account name. The commands below illustrate a branch for a proposed change.

```bash
git clone https://github.com/YOUR-USERNAME/15-days-dev-game-development.git
cd 15-days-dev-game-development/TargetTap
git switch -c feature/targettap-reaction-time
```

Implement your changes, exercise the scenarios above, and inspect the diff. Stage the intended files from the game directory. The example stages the current folder, so check for local files before committing.

```bash
git status --short
git diff
git add .
git diff --cached
git commit -m "feat: measure response time for each successful hit"
git push -u origin feature/targettap-reaction-time
```

Open a pull request from your branch to the default branch of [jitacm/15-days-dev-game-development](https://github.com/jitacm/15-days-dev-game-development). Verify the destination and changed paths. Respond to maintainer feedback, push revisions to the same branch and report the results of any repeated checks.

## Branch Naming Guidelines

Use descriptive lowercase branch names such as `feature/targettap-reaction-time`, `fix/targettap-restart` or `docs/targettap-rules`. Prefer a description that reviewers can connect to the proposal.

## Commit Message Guidelines

Use an action verb and explain the effect. Examples include `feat: measure response time for each successful hit`, `docs: clarify TargetTap controls` and `refactor: separate TargetTap rendering from state updates`. Explain subtle changes to timing or arithmetic in the commit body.

## Pull Request Guidelines

Describe the player problem, changes and any related issues. Include steps for recreating the result, before and after values, tested environments and known limitations. For TargetTap, call out the viewport size, display scale, input device, approximate ring and time remaining when relevant. Include visual evidence for changes that are easier to review in motion.

## Pull Request Checklist

- [ ] The game starts successfully from its own folder.
- [ ] Existing gameplay remains operational.
- [ ] New behavior matches the description.
- [ ] Restart restores the expected initial state.
- [ ] No new JavaScript console errors appear.
- [ ] No duplicate loops or stale callbacks remain.
- [ ] Controls remain responsive.
- [ ] Scoring or balance calculations are accurate.
- [ ] All supplied levels or scenarios remain playable.
- [ ] The layout works at narrow and wide widths.
- [ ] Source code is readable and consistently formatted.
- [ ] Documentation reflects changed behavior.
- [ ] Screenshots or recordings are included where useful.
- [ ] New assets are original or appropriately licensed and credited.
- [ ] No unnecessary dependencies were added.
- [ ] No temporary or editor files are staged.

## Community Conduct

Treat questions and bug reports with respect. Discuss observable behavior and trade-offs, credit collaborators and explain disagreements with reproducible examples. Help new contributors understand review feedback and keep private information out of public discussions.
