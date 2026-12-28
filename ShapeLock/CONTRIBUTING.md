# Contributing to ShapeLock

## Welcome and Introduction

Welcome to **ShapeLock**. Start with the [player guide](README.md) and try a round. You are welcome to develop multiple features, levels, graphics, controls, tests and documentation improvements. Proposals beyond the catalogue are welcome too.

## Understanding the Game

Trace the first triangle from its initial square to its outline. Then rotate the bar three times to experience the symmetry exception.

## Understanding Existing Game Mechanics

A movable button owns a position and an angle. A goal is decorative and does not occupy a square. Selection transfers when a valid placement locks.

## Contribution Opportunities

The following proposals describe possible future work. Difficulty estimates refer to technical complexity. Suggested files are starting points and may change with the design.

| Contribution title | Problem description | Expected outcome | Suggested files | Difficulty |
| --- | --- | --- | --- | --- |
| Board contrast | Dotted goals fade on dim displays. | Increase outline separation while retaining the piece palette. | style.css | Beginner |
| Control legend | The ring around the selected piece is unexplained. | Describe selection and locking beside the board. | index.html | Beginner |
| Symmetry examples | The bar exception can surprise players. | Illustrate equivalent turns with coordinate examples. | README.md | Beginner |
| Compact pad | Small landscape windows split the pad from the board. | Keep movement buttons reachable without covering goals. | style.css | Beginner |
| Lock feedback | The next selection replaces the previous message. | Report the last lock alongside the new selection. | script.js | Beginner |
| Shape patterns | Color alone can make goals hard to track. | Add consistent hatch patterns to each piece and outline. | style.css | Beginner |
| Practice layout | New players meet rotation immediately. | Draft a solvable warmup with horizontal slides. | script.js | Beginner |
| Rotation animation | Angle changes appear instant. | Animate turns clockwise including the wrap to zero. | script.js | Intermediate |
| Undo movement | An accidental turn costs another move. | Restore positions, locks and counters from snapshots. | script.js | Intermediate |
| Redo history | Replaying an undone route is tedious. | Restore valid future states and discard divergent history. | script.js | Intermediate |
| Progress saving | Refresh discards completed layouts. | Validate and restore a versioned LocalStorage record. | script.js | Intermediate |
| Keyboard selection | Switching pieces requires reaching a button. | Cycle through unlocked shapes without moving them. | script.js | Intermediate |
| Swipe movement | Direction buttons require repeated taps. | Translate intentional swipes into bounded grid steps. | script.js | Intermediate |
| New symmetry class | Quarter-turn invariant pieces are absent. | Add a square with correct placement at every orientation. | script.js | Intermediate |
| Level picker | Replay requires clearing earlier boards. | Provide direct navigation with clear score semantics. | script.js | Intermediate |
| Efficiency score | Long routes earn the same points. | Offer an optional rating based on accepted actions. | script.js | Intermediate |
| Limited moves | There is no action budget. | Offer achievable limits and explain exhausted attempts. | script.js | Intermediate |
| Input tests | Repeated keys can conceal boundary errors. | Verify arrow repeats, blocked moves and completed locks. | script.js | Intermediate |
| State separation | DOM references complicate snapshots. | Separate serializable piece state from element references. | script.js | Intermediate |
| Rendering costs | Larger future boards may redraw unnecessarily. | Measure and reduce DOM writes during rapid movement. | script.js | Intermediate |
| Puzzle validator | A legal layout can still trap a piece. | Search placement orders and return a playable witness. | script.js | Advanced |
| Level editor | Editing tuples is error prone. | Create a visual layout builder with coordinate checks. | script.js | Advanced |
| Puzzle generation | Fixed puzzles become familiar. | Generate varied layouts with verified solutions. | script.js | Advanced |
| Drag placement | Pointer movement may skip occupied cells. | Validate every traversed cell during dragging. | script.js | Advanced |
| Hint search | Players may block their intended route. | Suggest a legal next action from the current configuration. | script.js | Advanced |

## Local Development Setup

Open `ShapeLock/index.html` directly in a current browser. No installation or server is needed. You can also use VS Code Live Server. Establish the baseline with the unchanged game before editing. Keep relative paths valid when opening from disk.

## Understanding the Folder Structure

| File | Responsibility |
| --- | --- |
| `index.html` | The instructions, level heading, board container, movement pad and round actions. |
| `style.css` | Grid lines, selection borders, translation transitions and narrow-screen controls. |
| `script.js` | The script creates pieces, handles movement and checks progress. |
| `assets/favicon.svg` | The icon combines a bar, triangle and base in a violet tile. |
| `README.md` | Player guide, design notes, and reproducible gameplay checks. |
| `CONTRIBUTING.md` | Development workflow, review expectations, and a catalogue of proposed changes. |

## HTML Development Guidelines

Keep the move pad in logical reading order. Give a new polygon button an accessible name without exposing a future solution.

## CSS Development Guidelines

Test the six-cell grid with fractional widths. Keep transforms inside their own square and the active outline distinct from a locked background.

## JavaScript Coding Guidelines

Pass integer displacements into movePiece. Route alternative inputs through the same collision checks. Keep level tuples in the documented order.

## Game Logic Development

Verify identity, coordinates and the rotation period before locking. A refused move must leave both the counter and selected piece unchanged.

## Game Physics Guidelines

Collision is based on grid occupancy. Transparent parts of the drawing do not let two shapes share a cell. Test all four boundaries.

## Animation Development

CSS moves the button after the model updates. Repeated input must use the new coordinates even when the previous transition is still visible.

## Canvas Rendering Guidelines

The board uses SVG inside buttons. If proposing a canvas renderer, derive the square size from the field and retain named selection controls.

## New Level Development

List starts, goals and required turns. Verify that all pieces of the layout are in range, then replay a complete lock order without moving locked pieces.

## Original Game Asset Guidelines

Use a shared 100-unit viewBox. Check that rotated vertices and stroke widths stay within it and that a dotted copy matches the solid figure.

## UI/UX Improvements

Distinguish selection, incorrect orientation and completion. Ensure the Next Level action does not conceal the last result.

## Performance Optimization

Measure changes during key repeat. Moving a piece should not require creating every outline again.

## Accessibility Improvements

Test navigation with Tab, activation with Enter and movement with arrows. Explain any new shortcuts beside the existing ones.

## Bug Reporting

Include the browser version, operating system, viewport and input method. Record the layout number, shape name, starting cell, turn count and blocked square. Provide numbered steps, the expected result, the actual outcome and whether it repeats after restarting. Remove personal data from logs and recordings.

## Documentation Guidelines

Update the [rules](README.md#game-rules) and [scoring examples](README.md#scoring-system) when behavior changes. Explain new object properties, units and reset behavior. Use relative links and keep proposed work separate from available controls.

## Gameplay Testing Requirements

| Action or setup | Expected result |
| --- | --- |
| Try moving left from column zero. | The move counter stays unchanged. |
| Reach the triangle goal without turning. | The piece remains movable. |
| Turn the bar three times before reaching its vertical target. | The half-turn equivalence is accepted. |
| Restart after a lock on level two. | The score returns to 200 and current moves reset. |
| Finish the third board. | The final score is 900 and motion stops. |

Repeat the changed interaction after at least two resets. Try narrow, tablet and desktop widths. Record which checks were simulated and which ran in a browser. Report any remaining gaps.

## GitHub Contribution Workflow

Fork [the game development repository](https://github.com/jitacm/15-days-dev-game-development) using your GitHub account. Replace YOUR-USERNAME with your account name. The commands below illustrate a branch for a proposed change.

```bash
git clone https://github.com/YOUR-USERNAME/15-days-dev-game-development.git
cd 15-days-dev-game-development/ShapeLock
git switch -c feature/shapelock-level-editor
```

Implement your changes, exercise the scenarios above, and inspect the diff. Stage the intended files from the game directory. The example stages the current folder, so check for local files before committing.

```bash
git status --short
git diff
git add .
git diff --cached
git commit -m "feat: add a puzzle layout editor"
git push -u origin feature/shapelock-level-editor
```

Open a pull request from your branch to the default branch of [jitacm/15-days-dev-game-development](https://github.com/jitacm/15-days-dev-game-development). Verify the destination and changed paths. Respond to maintainer feedback, push revisions to the same branch and report the results of any repeated checks.

## Branch Naming Guidelines

Use descriptive lowercase branch names such as `feature/shapelock-level-editor`, `fix/shapelock-restart` or `docs/shapelock-rules`. Prefer a description that reviewers can connect to the proposal.

## Commit Message Guidelines

Use an action verb and explain the effect. Examples include `feat: add a puzzle layout editor`, `docs: clarify ShapeLock controls` and `refactor: separate ShapeLock rendering from state updates`. Explain subtle changes to timing or arithmetic in the commit body.

## Pull Request Guidelines

Describe the player problem, changes and any related issues. Include steps for recreating the result, before and after values, tested environments and known limitations. For ShapeLock, call out the layout number, shape name, starting cell, turn count and blocked square when relevant. Include visual evidence for changes that are easier to review in motion.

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
