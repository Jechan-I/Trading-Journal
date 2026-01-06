import React, { useState } from 'react'
import { uid } from '../utils/uid'

const empty = () => ({
  date: new Date().toISOString().slice(0,10),
  instrument: '',
  direction: 'Long',
  entryPrice: '',
  exitPrice: '',
  size: '',
  stopLoss: '',
  takeProfit: '',
  notes: ''
})

export default function JournalForm({ onAdd }){
  const [form, setForm] = useState(empty())
  const [error, setError] = useState('')

  function update(k, v){ setForm(f => ({...f, [k]: v})) }

  function computePL(entryPrice, exitPrice, size, direction){
    const e = Number(entryPrice)
    const x = Number(exitPrice)
    const s = Number(size) || 1
    if(Number.isFinite(e) && Number.isFinite(x)){
      const raw = (x - e) * s * (direction === 'Short' ? -1 : 1)
      return Math.round(raw * 100) / 100
    }
    return null
  }

  function handleSubmit(e){
    e.preventDefault()
    setError('')
    if(!form.instrument) return setError('Instrument required')
    if(!form.entryPrice || !form.exitPrice) return setError('Entry and Exit prices required')

    const pl = computePL(form.entryPrice, form.exitPrice, form.size || 1, form.direction)

    const entry = {
      id: uid(),
      ...form,
      entryPrice: Number(form.entryPrice),
      exitPrice: Number(form.exitPrice),
      size: Number(form.size) || 1,
      pl,
      createdAt: Date.now()
    }

    onAdd(entry)
    setForm(empty())
  }

  return (
    <div className="card">
      <h3>Add trade</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <input type="date" value={form.date} onChange={e=>update('date', e.target.value)} />
          <input placeholder="Instrument (AAPL, EURUSD)" value={form.instrument} onChange={e=>update('instrument', e.target.value)} />
        </div>

        <div className="form-row">
          <select value={form.direction} onChange={e=>update('direction', e.target.value)}>
            <option>Long</option>
            <option>Short</option>
          </select>
          <input className="small" placeholder="Size" value={form.size} onChange={e=>update('size', e.target.value)} />
        </div>

        <div className="form-row">
          <input placeholder="Entry price" value={form.entryPrice} onChange={e=>update('entryPrice', e.target.value)} />
          <input placeholder="Exit price" value={form.exitPrice} onChange={e=>update('exitPrice', e.target.value)} />
        </div>

        <div className="form-row">
          <input placeholder="Stop loss" value={form.stopLoss} onChange={e=>update('stopLoss', e.target.value)} />
          <input placeholder="Take profit" value={form.takeProfit} onChange={e=>update('takeProfit', e.target.value)} />
        </div>

        <div style={{marginBottom:8}}>
          <textarea placeholder="Notes" rows="3" value={form.notes} onChange={e=>update('notes', e.target.value)} style={{width:'100%',borderRadius:6}}/>
        </div>

        {error && <div style={{color:'crimson',marginBottom:8}}>{error}</div>}

        <div style={{display:'flex',gap:8}}>
          <button type="submit">Add trade</button>
        </div>
      </form>
    </div>
  )
}
