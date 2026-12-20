# Data Visualisation Gallery

An interactive gallery of eight data visualisations built from scratch in p5.js. There are no charting libraries: every bar, line, pie slice and waffle square is drawn by hand from CSV data.

![UCL top scorers](docs/ucl-goals.png)

## Visualisations

| Visualisation | Chart type | Data |
|---------------|-----------|------|
| Technology diversity: race | Pie chart with a company selector | Ethnic make-up of staff at major tech companies (2018) |
| Technology diversity: gender | Stacked bar chart | Male/female split at major tech companies (2018) |
| Type of food eaten | Waffle charts, one per weekday, with a category filter | Survey of meals eaten across a week |
| Pay gap by job (2017) | Scatter/bubble chart | UK hourly pay gap by occupation |
| Pay gap 1997–2017 | Line chart over time | UK hourly pay gap, all employees |
| Climate change | Animated line chart with start/end year sliders | Global surface temperature anomaly |
| Nutrients 1974–2016 | Multi-series line chart with year range sliders | UK household nutrient intake |
| UCL top scorers | Colour-coded bar chart with a pie chart | Champions League top scorer per season, 2000/01–2021/22 |

![Waffle charts of food eaten per day](docs/waffle.png)

## Run it

p5.js is included in `lib/`. Serve the folder so the browser can load the CSV files:

```bash
python3 -m http.server 8000
# open http://localhost:8000 and pick a visualisation from the menu
```

## How it works

- `gallery.js` keeps a list of visualisation objects and builds the menu. Selecting one calls its `setup()`, and switching away calls `destroy()` to remove its controls.
- Each visualisation is a constructor function with `preload()`, `setup()`, `draw()` and an optional `destroy()`. Data loads in `preload()` with `loadTable()`.
- `helper-functions.js` holds shared utilities for data processing (sum, mean, string-to-number conversion) and for drawing axes and tick labels.
- `waffle.js` and `box.js` are reusable classes for the waffle charts. `pie-chart.js` is used by the diversity and UCL charts.

## Data sources

The CSV files in `data/` are public datasets supplied with the course (ONS Annual Survey of Hours and Earnings, NASA GISTEMP, DEFRA Family Food, company diversity reports). Raw source files are kept next to them where available. The UCL scorer data was compiled from public records.

## What I learned

- Turning raw tables into visual encodings: choosing chart types, scales and colours
- Writing reusable, object-based chart components in plain JavaScript
- Managing UI controls (dropdowns, sliders) that belong to one visualisation at a time

## Background

Built for the Introduction to Programming II module of my BSc Computer Science (University of London). The gallery framework and starter versions of some charts came from the course template. I completed those and built the rest of the visualisations and the reusable chart components.
