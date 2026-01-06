import React, { useState, useEffect, useRef } from 'react'
import UndoModal from './UndoModal'

export default function EntryCard({ entry, onDelete, onUpdate }){
  const [expanded, setExpanded] = useState(false)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ ...entry })
  const [error, setError] = useState('')

  function toggleEdit(){
    setForm({ ...entry })
    setError('')
    setEditing(e => !e)
  }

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

  function handleSave(){
    setError('')
    if(!form.instrument) return setError('Instrument required')
    if(form.entryPrice === '' || form.exitPrice === '') return setError('Entry and Exit prices required')
    const updated = {
      instrument: form.instrument,
      date: form.date,
      direction: form.direction,
      entryPrice: Number(form.entryPrice),
      exitPrice: Number(form.exitPrice),
      size: Number(form.size) || 1,
      stopLoss: form.stopLoss,
      takeProfit: form.takeProfit,
      notes: form.notes,
      pl: computePL(form.entryPrice, form.exitPrice, form.size, form.direction)
    }

    // preserve a copy for undo
    const previous = { ...entry }
    onUpdate(entry.id, updated)
    setEditing(false)

    // show undo modal
    setUndoPrev(previous)
    setUndoVisible(true)
    // start auto-close timer
    if(undoTimerRef.current) clearTimeout(undoTimerRef.current)
    undoTimerRef.current = setTimeout(()=>{
      setUndoVisible(false)
      undoTimerRef.current = null
    }, 6000)
  }

  // Undo modal state
  const [undoVisible, setUndoVisible] = useState(false)
  const [undoPrev, setUndoPrev] = useState(null)
  const undoTimerRef = useRef(null)

  useEffect(()=>{
    return ()=>{
      if(undoTimerRef.current) clearTimeout(undoTimerRef.current)
    }
  },[])

  function handleUndo(){
    if(!undoPrev) return
    onUpdate(entry.id, undoPrev)
    setUndoVisible(false)
    if(undoTimerRef.current) clearTimeout(undoTimerRef.current)
    undoTimerRef.current = null
  }

  return (
    <div className="card entry" style={{borderLeftColor: entry.pl > 0 ? '#10b981' : entry.pl < 0 ? '#ef4444' : 'transparent'}}>
      <div className="meta">
        <div className="left">{entry.instrument} · {entry.direction}</div>
        <div className="right">{entry.date} · P/L: {entry.pl ?? '—'}</div>
      </div>

      {!editing ? (
        <>
          <div className="summary">
            Entry: {entry.entryPrice} · Exit: {entry.exitPrice} · Size: {entry.size}
          </div>

          {expanded && (
            <div style={{marginTop:8}}>
              <div style={{color:'#374151'}}>Stop: {entry.stopLoss || '—'} · TP: {entry.takeProfit || '—'}</div>
              <div style={{marginTop:6,whiteSpace:'pre-wrap'}}>{entry.notes}</div>
            </div>
          )}

          <div style={{display:'flex',justifyContent:'space-between',marginTop:10}}>
            <div className="actions">
              <button className="small-btn" onClick={()=>setExpanded(x=>!x)}>{expanded ? 'Collapse' : 'Details'}</button>
              <button className="small-btn" onClick={toggleEdit}>Edit</button>
            </div>

            <div style={{display:'flex',gap:8}}>
              <button className="small-btn" onClick={()=>onDelete(entry.id)} style={{background:'#fff',color:'#ef4444',border:'1px solid #fee2e2'}}>Delete</button>
            </div>
          </div>
        </>
      ) : (
        <div style={{marginTop:8}}>
          <div className="form-row">
            <input type="date" value={form.date} onChange={e=>update('date', e.target.value)} />
            <input placeholder="Instrument" value={form.instrument} onChange={e=>update('instrument', e.target.value)} />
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

          <div style={{marginTop:8}}>
            <textarea placeholder="Notes" rows="3" value={form.notes} onChange={e=>update('notes', e.target.value)} style={{width:'100%',borderRadius:6}}/>
          </div>

          {error && <div style={{color:'crimson',marginTop:8}}>{error}</div>}

          <div style={{display:'flex',justifyContent:'flex-end',gap:8,marginTop:8}}>
            <button className="small-btn" onClick={()=>setEditing(false)} style={{background:'#fff',color:'#374151',border:'1px solid #e5e7eb'}}>Cancel</button>
            <button className="small-btn" onClick={handleSave}>Save</button>
          </div>
        </div>
      )}
    </div>
  )
}
