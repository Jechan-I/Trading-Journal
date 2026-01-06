import React from 'react'
import EntryCard from './EntryCard'

export default function JournalList({ entries, onDelete, onUpdate }){
  return (
    <div>
      <h2 style={{marginTop:0}}>Trades</h2>
      {entries.length === 0 && <div className="card">No trades yet — add your first trade on the left.</div>}

      {entries.map(e => (
        <EntryCard key={e.id} entry={e} onDelete={onDelete} onUpdate={onUpdate} />
      ))}
    </div>
  )
}
