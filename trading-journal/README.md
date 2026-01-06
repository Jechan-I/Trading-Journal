# Trading Journal

A lightweight, local-first trading journal built with React and classic CSS. The app demonstrates clean component structure, local persistence, CSV import/export, inline editing with undo, and an equity curve visualization.

Table of contents
- [Project summary](#project-summary)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Data contract](#data-contract)
- [Run locally (development)](#run-locally-development)
- [Quality notes & edge cases](#quality-notes--edge-cases)
- [Testing & verification](#testing--verification)
- [Next steps / extensibility](#next-steps--extensibility)
- [License](#license)

## Project summary

This trading journal is designed to capture fundamental trade metadata and compute basic analytics. It is intentionally small and focused so an employer can review the code quickly and see practical frontend engineering decisions (state management, validation, data serialization, and charting).

## Features

- Add trades with: date, instrument, direction (Long/Short), entry/exit prices, size, stop loss, take profit, and notes.
- Per-trade P/L calculation (entry/exit × size, direction-aware).
- Inline editing of trades with Save/Cancel and an Undo option after saving.
- Persistent storage in browser `localStorage` (simple utility wrapper in `src/utils/storage.js`).
- CSV export and import (append or replace). The CSV utilities live in `src/utils/csv.js`.
- Equity curve (cumulative P/L) rendered with Chart.js and time-aware x-axis.

## Tech stack

- React 18 (Vite development environment)
- Charting: Chart.js (`chart.js` + `chartjs-adapter-date-fns`)
- Build tooling: Vite
- Styling: Classic CSS (`src/styles.css`) for a compact, portfolio-friendly presentation

## Data contract

Trade entries are stored as plain objects. Example shape:

```json
{
  "id": "string",
  "date": "YYYY-MM-DD",
  "instrument": "string",
  "direction": "Long" | "Short",
  "entryPrice": 123.45,
  "exitPrice": 125.00,
  "size": 1,
  "stopLoss": "",
  "takeProfit": "",
  "notes": "string",
  "pl": 1.55,
  "createdAt": 1672531200000
}
```

All fields are serializable to JSON and are stored together in `localStorage` under a single key. CSV import/export expects a header row matching the export columns.

## Run locally (development)

Open PowerShell and run:

```powershell
cd D:\CP\Portfolio-projects\trading-journal
npm install
npm run dev
```

Visit the local URL printed by Vite (default: `http://localhost:5173`).

## Quality notes & edge cases

- Validation: The UI performs simple validation (instrument required, entry and exit prices required). The app shows inline error messages when validation fails.
- Numeric coercion: Numeric fields are coerced with `Number(...)`. Non-numeric entries can lead to `NaN` — the UI avoids applying those where possible, but adding stricter input constraints is recommended for production.
- Dates: Dates are stored as `YYYY-MM-DD`. The equity chart uses date values at UTC midnight; for intraday timestamps the model and UI would need to accept time components.
- Persistence: `localStorage` is used for simplicity. A server-backed option would require minimal changes (swap storage adapter and add authentication).

## Testing & verification

- Manual checks: add several trades across different dates, export CSV, re-import (append/replace), edit and undo edits; confirm the equity curve updates accordingly.
- Unit tests: none included in this scaffold. Recommended tests: CSV parser edge cases, P/L calculation, and storage adapter behavior.

## Next steps / extensibility

- Server-backed persistence with authentication (REST or GraphQL API).
- Per-instrument multi-series charts and instrument-level performance breakdowns.
- CSV import preview and per-row mapping/conflict resolution UI.
- Export chart as image and provide PDF/PNG report generation.

## License

MIT

---


