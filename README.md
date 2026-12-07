# 3-Row SUV Builder

A personal comparison tool for shopping 3-row SUVs. It's a static site with no build step, served by GitHub Pages.

## How it works

- **Build:** mark specs and features as *Nice to have* or *Must have*. These cover budget, powertrain, seating, space, towing, interior, exterior, tech, safety and colors. For each vehicle the site finds the cheapest trim that meets every must-have, then ranks vehicles by how many nice-to-haves they cover. Vehicles that miss only one or two must-haves are listed as "close calls" with the reasons.
- **Compare:** see up to 4 vehicle/trim combos side by side, with the best value in each row highlighted.
- **All vehicles:** a sortable, searchable table of every trim.
- **My list:** favorites, ratings, dealer quotes and test-drive notes. These are saved in your browser's localStorage; use Export/Import to move them between devices.
- **Share:** copies a link that encodes your current build.

## Updating the data

All vehicle data is in [`data/vehicles.js`](data/vehicles.js). Each trim inherits from the trim before it (or from the trim named in `base`), so you only list what changes (`adds` / `removes`). Open the browser console after editing: it warns about unknown feature keys or missing base trims.

Figures are approximate. Verify prices and specs with the manufacturer or dealer.

## Run locally

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```
