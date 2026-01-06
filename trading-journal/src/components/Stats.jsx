import React from 'react'

function summarize(entries){
  const total = entries.length
  const wins = entries.filter(e => Number(e.pl) > 0).length
  const losses = entries.filter(e => Number(e.pl) < 0).length
  const totalPL = entries.reduce((s,e)=>s + (Number(e.pl) || 0), 0)
  const avg = total ? Math.round((totalPL / total) * 100) / 100 : 0
  const winRate = total ? Math.round((wins / total) * 1000) / 10 : 0
  return { total, wins, losses, totalPL, avg, winRate }
}

export default function Stats({ entries }){
  const s = summarize(entries)
  return (
    <div className="card">
      <h3>Stats</h3>
      <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:8}}>
        <div>Total Trades<div style={{fontWeight:600}}>{s.total}</div></div>
        <div>Win rate<div style={{fontWeight:600}}>{s.winRate}%</div></div>
        <div>Wins<div style={{fontWeight:600}}>{s.wins}</div></div>
        <div>Losses<div style={{fontWeight:600}}>{s.losses}</div></div>
        <div>Total P/L<div style={{fontWeight:600}}>{s.totalPL}</div></div>
        <div>Avg P/L<div style={{fontWeight:600}}>{s.avg}</div></div>
      </div>
    </div>
  )
}
