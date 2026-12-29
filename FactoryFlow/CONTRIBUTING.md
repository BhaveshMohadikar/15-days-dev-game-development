# Contributing to FactoryFlow

## Welcome and Introduction

Welcome to **FactoryFlow**. Start with the [player guide](README.md) and try a round. You are welcome to develop multiple features, levels, graphics, controls, tests and documentation improvements. Proposals beyond the catalogue are welcome too.

## Understanding the Game

Buy both recipes, start the press first and sell each finished item separately. Track cash alongside ingredients and unsold output.

## Understanding Existing Game Mechanics

A job consumes its full recipe immediately. Each machine has an independent deadline. A sale changes both quantity and balance.

## Contribution Opportunities

The following proposals describe possible future work. Difficulty estimates refer to technical complexity. Suggested files are starting points and may change with the design.

| Contribution title | Problem description | Expected outcome | Suggested files | Difficulty |
| --- | --- | --- | --- | --- |
| Recipe reference | Recipes are separated from the purchase controls. | Add an ingredient reference beside stock counts. | index.html | Beginner |
| Dock layout | Long product names can crowd the sell buttons. | Keep prices and quantities legible on narrow screens. | style.css | Beginner |
| Profit examples | Players may treat all sale revenue as profit. | Show purchase costs and net income across multiple runs. | README.md | Beginner |
| Status contrast | Busy and idle labels share a small display. | Reinforce state with text and distinct outlines. | style.css | Beginner |
| Stock names | Quantities have limited context when read separately. | Associate each output with its product or material name. | script.js | Beginner |
| Station artwork | Both stations have similar casings. | Give the press and mold recognizable original silhouettes. | script.js | Beginner |
| Empty inventory help | New players may miss the need to sell stock. | Explain when a sale becomes available. | index.html | Beginner |
| Loss examples | Zero coins can still permit production. | Document a viable and a blocked zero-balance scenario. | README.md | Beginner |
| New product | The dock carries two product lines. | Add a priced recipe with a profitable test cycle. | machines.js + script.js | Intermediate |
| New material | Both recipes share a narrow ingredient set. | Introduce a resource and show where it is consumed. | machines.js + script.js | Intermediate |
| Bulk purchasing | Repeated single-unit clicks slow restocking. | Validate total cost before committing a batch. | script.js | Intermediate |
| Machine upgrades | Production duration never changes. | Trade currency for clearly measured speed improvements. | script.js | Intermediate |
| Maintenance | Machines operate indefinitely. | Introduce service costs with clear operating states. | script.js | Intermediate |
| Warehouse limits | Inventory grows without constraints. | Enforce capacity before purchases and output completion. | script.js | Intermediate |
| Supplier choices | Unit prices are always fixed. | Compare vendors with transparent effective costs. | script.js | Intermediate |
| Energy budget | Production consumes material alone. | Reserve energy at job start and show remaining capacity. | script.js | Intermediate |
| Recycling | Excess ingredients can leave a factory stuck. | Recover limited value through a documented exchange. | script.js | Intermediate |
| Order board | Players sell without customer requirements. | Introduce orders that verify requested quantities. | script.js | Intermediate |
| Sales report | Balance hides sources of income. | Separate purchase expense and sales revenue by item. | script.js | Intermediate |
| Persistent preferences | Display choices would disappear on reload. | Validate stored preferences through LocalStorage. | script.js | Intermediate |
| Production history | Completed batches leave no audit trail. | Record machine, product, duration and completed quantity. | script.js | Intermediate |
| Pause jobs | An interruption cannot suspend deadlines. | Preserve remaining milliseconds independently for each station. | script.js | Intermediate |
| Motion preference | Rotating gears may distract players. | Honor reduced motion while keeping progress readable. | script.js | Intermediate |
| Progress efficiency | Status text is rewritten between second changes. | Measure and reduce unnecessary DOM writes. | script.js | Intermediate |
| Deadline tests | Background tabs delay frame callbacks. | Verify simultaneous completions pay exactly once. | script.js | Intermediate |
| Inventory tests | Invalid transactions could create negative stock. | Test insufficient funds, missing metal and empty sales. | script.js | Intermediate |
| Transaction layer | Inventory mutation is coupled to controls. | Extract testable state transitions with explicit outcomes. | script.js | Intermediate |
| Job queues | Busy stations reject additional work. | Schedule future batches with clear reservation rules. | script.js | Advanced |
| Saved sessions | A browser restart loses active jobs. | Restore stock and deadlines without duplicate production. | script.js | Advanced |
| Conveyor model | Output moves directly to the dock. | Animate transport with arrival and blocked-lane rules. | script.js | Advanced |
| Multiple warehouses | Global stock cannot represent local shortages. | Route goods between stores with balanced transfers. | script.js | Advanced |
| Market model | Demand never affects sale prices. | Calculate bounded price changes and show current quotes. | script.js | Advanced |
| Workforce scheduling | Production ignores available operators. | Allocate workers across stations and handle shift changes. | script.js | Advanced |
| Economic reachability | An affordable purchase can still be strategically useless. | Analyze whether remaining cash and stock permit profitable recovery. | script.js | Advanced |
| Factory expansion | The fixed floor has no placement constraints. | Validate new machine footprints against existing equipment. | script.js | Advanced |

## Local Development Setup

Open `FactoryFlow/index.html` directly in a current browser. No installation or server is needed. You can also use VS Code Live Server. Establish the baseline with the unchanged game before editing. Keep relative paths valid when opening from disk.

## Understanding the Folder Structure

| File | Responsibility |
| --- | --- |
| `index.html` | The factory header, welcome message, materials depot, machine area and shipping dock. |
| `style.css` | The industrial panels, striped crates, gear animation and stacked mobile dashboard. |
| `script.js` | The main script handles purchasing, processing, selling and round evaluation. |
| `assets/favicon.svg` | The factory icon depicts a stepped roof and chimney. |
| `README.md` | Player guide, design notes, and reproducible gameplay checks. |
| `CONTRIBUTING.md` | Development workflow, review expectations, and a catalogue of proposed changes. |
| `machines.js` | Material prices, product recipes, durations, and machine records. |

## HTML Development Guidelines

Keep material quantities next to their trade controls. Label additional progress elements with their station and product names.

## CSS Development Guidelines

Check long material names, small phone widths and four-digit balances. Keep the enabled purchase style distinct from inactive production.

## JavaScript Coding Guidelines

Use the product object referenced by each station. Keep prices and recipes in machines.js and reject mutations when the factory is inactive.

## Game Logic Development

Update cash and stock together. Check for running jobs and unsold products before declaring a blocked session.

## Game Physics Guidelines

No mechanical simulation drives the factory. Treat elapsed time as a production constraint and gear rotation as decoration. Never award output by counting turns.

## Animation Development

Use independent finish times with a shared repaint request. Restart during simultaneous work must invalidate every pending completion.

## Canvas Rendering Guidelines

Current machines use inline SVG and native progress bars. If a canvas floor is proposed, preserve DOM buttons and render from inventory records.

## New Level Development

For new scenarios, specify starting cash, target, material prices and reachable recipes. Include a profitable transaction sequence and a blocked-state test.

## Original Game Asset Guidelines

Draw machine parts inside a fixed viewBox. Keep moving teeth clear of labels and use a stable center for rotating gears.

## UI/UX Improvements

Communicate unavailable recipes, active jobs and empty stock clearly. An affordable purchase may still be a poor investment.

## Performance Optimization

Compare DOM writes with both machines busy and idle. Stop scheduling progress frames once all production has finished.

## Accessibility Improvements

Provide textual progress as well as motion. Ensure stock, price and action remain associated when navigated by keyboard.

## Bug Reporting

Include the browser version, operating system, viewport and input method. Record the cash balance, stock quantities, machines running, remaining time and sale sequence. Provide numbered steps, the expected result, the actual outcome and whether it repeats after restarting. Remove personal data from logs and recordings.

## Documentation Guidelines

Update the [rules](README.md#game-rules) and [scoring examples](README.md#scoring-system) when behavior changes. Explain new object properties, units and reset behavior. Use relative links and keep proposed work separate from available controls.

## Gameplay Testing Requirements

| Action or setup | Expected result |
| --- | --- |
| Buy 100 wood without metal. | The factory stops with zero cash and no usable recipe. |
| Start a station twice rapidly. | One recipe is consumed and one output is produced. |
| Start both machines together. | The box finishes first and the container continues. |
| Reset during production. | No old product appears later. |
| Sell the final unit twice. | Only the first sale increases cash. |

Repeat the changed interaction after at least two resets. Try narrow, tablet and desktop widths. Record which checks were simulated and which ran in a browser. Report any remaining gaps.

## GitHub Contribution Workflow

Fork [the game development repository](https://github.com/jitacm/15-days-dev-game-development) using your GitHub account. Replace YOUR-USERNAME with your account name. The commands below illustrate a branch for a proposed change.

```bash
git clone https://github.com/YOUR-USERNAME/15-days-dev-game-development.git
cd 15-days-dev-game-development/FactoryFlow
git switch -c feature/factoryflow-machine-upgrades
```

Implement your changes, exercise the scenarios above, and inspect the diff. Stage the intended files from the game directory. The example stages the current folder, so check for local files before committing.

```bash
git status --short
git diff
git add .
git diff --cached
git commit -m "feat: implement machine upgrades"
git push -u origin feature/factoryflow-machine-upgrades
```

Open a pull request from your branch to the default branch of [jitacm/15-days-dev-game-development](https://github.com/jitacm/15-days-dev-game-development). Verify the destination and changed paths. Respond to maintainer feedback, push revisions to the same branch and report the results of any repeated checks.

## Branch Naming Guidelines

Use descriptive lowercase branch names such as `feature/factoryflow-machine-upgrades`, `fix/factoryflow-restart` or `docs/factoryflow-rules`. Prefer a description that reviewers can connect to the proposal.

## Commit Message Guidelines

Use an action verb and explain the effect. Examples include `feat: implement machine upgrades`, `docs: clarify FactoryFlow controls` and `refactor: separate FactoryFlow rendering from state updates`. Explain subtle changes to timing or arithmetic in the commit body.

## Pull Request Guidelines

Describe the player problem, changes and any related issues. Include steps for recreating the result, before and after values, tested environments and known limitations. For FactoryFlow, call out the cash balance, stock quantities, machines running, remaining time and sale sequence when relevant. Include visual evidence for changes that are easier to review in motion.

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
