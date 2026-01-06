import React, { useEffect, useMemo, useRef } from 'react'
import Chart from 'chart.js/auto'
import 'chartjs-adapter-date-fns'

function buildSeries(entries){
  const items = [...entries].sort((a,b)=>{
    const da = a.date || new Date(a.createdAt).toISOString().slice(0,10)
    const db = b.date || new Date(b.createdAt).toISOString().slice(0,10)
    if(da === db) return (a.createdAt||0) - (b.createdAt||0)
    return da < db ? -1 : 1
  })

  const points = []
  let acc = 0

  for(const e of items){
    const pl = Number(e.pl) || 0
    acc += pl
    const dateISO = (e.date && e.date.length === 10) ? e.date + 'T00:00:00.000Z' : (e.date || new Date(e.createdAt).toISOString())
    const t = new Date(dateISO).getTime()
    points.push({ x: t, y: acc })
  }

  return points
}

export default function EquityChart({ entries }){
  const canvasRef = useRef(null)
  const chartRef = useRef(null)

  const points = useMemo(()=>buildSeries(entries), [entries])

  useEffect(()=>{
    const ctx = canvasRef.current && canvasRef.current.getContext('2d')
    if(!ctx) return

    if(chartRef.current){
      chartRef.current.data.datasets[0].data = points
      chartRef.current.update()
      return
    }

    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        datasets: [{
          label: 'Equity (cumulative P/L)',
          data: points,
          fill: false,
          borderColor: '#2563eb',
          backgroundColor: '#2563eb',
          tension: 0.2,
          pointRadius: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false } },
        scales: {
          x: { type: 'time', time: { unit: 'day', tooltipFormat: 'PP' }, title: { display: true, text: 'Date' } },
          y: { title: { display: true, text: 'Cumulative P/L' } }
        }
      }
    })

    return ()=>{
      if(chartRef.current){
        chartRef.current.destroy()
        chartRef.current = null
      }
    }
  }, [points])

  return (
    <div className="card" style={{height:260}}>
      <h3 style={{marginTop:0}}>Equity curve</h3>
      {points.length === 0 ? (
        <div style={{color:'#6b7280'}}>No trades yet — add trades to populate the chart.</div>
      ) : (
        <div style={{height:200}}>
          <canvas ref={canvasRef} />
        </div>
      )}
    </div>
  )
}
