# Showroom

A personal car-shopping builder and comparison tool. The first category is 3-row SUVs; more categories can be added. It's a static site with no build step, served by GitHub Pages.

## How it works

- **Build:** mark specs and features as *Nice to have* or *Must have*. These cover budget, powertrain, seating, space, towing, interior, exterior, tech, safety and colors. For each vehicle the site finds the cheapest trim that meets every must-have, then ranks vehicles by how many nice-to-haves they cover. Vehicles that miss only one or two must-haves are listed as "close calls" with the reasons.
- **Compare:** see up to 4 vehicle/trim combos side by side, with the best value in each row highlighted.
- **All vehicles:** a sortable, searchable table of every trim.
- **My list:** favorites, ratings, dealer quotes and test-drive notes. These are saved in your browser's localStorage; use Export/Import to move them between devices.
- **Share:** copies a link that encodes your current build.

## Data

Each category has its own folder under `data/` with two files:

- `base.js`: baseline estimates for every vehicle. This file defines the category (its segments, feature list and colors).
- `official.js`: values confirmed on manufacturer websites, with the source URLs and the date they were checked. These override the estimates.

On the site, any value that still comes from the estimates is marked **≈**, and each vehicle is labeled *Official data*, *Partly official* or *Estimates*.

Trims inherit from the trim before them (or from the one named in `base`), so you only list what changes (`adds` / `removes`). In `official.js`, `like` names the estimated trim to borrow unconfirmed fields from. Open the browser console after editing: it warns about unknown feature keys or trim names that don't match.

### Adding a category

Copy `data/suv-3row/base.js` to a new folder, change the `id`, `label`, `segments` and `featureGroups`, list its vehicles, and add a `<script>` tag for it in `index.html`. Once there's more than one category, a category picker appears next to the Showroom heading. Slider ranges are worked out from the data automatically.

Photos are linked from manufacturer websites rather than stored in this repo.

## Run locally

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```
