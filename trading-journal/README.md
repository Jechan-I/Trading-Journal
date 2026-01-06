# Trading Journal (React + Classic CSS)

Minimal trading journal built with React and classic CSS. Designed to be part of your portfolio — local-first, easy to read, and extendable.

Features
- Add trades with date, instrument, direction, entry/exit prices, size, stop, TP, notes
- Per-trade P/L calculation
- Persistent storage in localStorage
- Basic stats (total trades, win rate, total & average P/L)

Run locally

```powershell
cd D:\CP\Portfolio-projects\trading-journal
npm install
npm run dev
```

Contract (for reviewers)
- Input: trade entries (shape: {id,date,instrument,direction,entryPrice,exitPrice,size,stopLoss,takeProfit,notes,pl})
- Output: list of entries saved in localStorage, summary stats
- Error modes: validation for required fields; storage errors logged to console

Next steps / enhancements you can add
- CSV export / import (available from the app: export your trades as CSV or import a CSV; import supports append or replace)
- Edit trades inline
- Charts of equity curve and per-instrument performance
	- Charts of equity curve and per-instrument performance (Equity curve implemented using Chart.js)
- Authentication and server-backed storage

License: MIT
