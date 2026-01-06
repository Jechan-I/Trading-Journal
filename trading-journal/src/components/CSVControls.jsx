import React, { useRef, useState } from 'react'
import { entriesToCSV, parseCSV, normalizeImportedEntries } from '../utils/csv'
import { uid } from '../utils/uid'

export default function CSVControls({ entries, onImport }){
  const fileRef = useRef(null)
  const [mode, setMode] = useState('append') // or 'replace'

  function handleExport(){
    const csv = entriesToCSV(entries)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'trading-journal.csv'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  function handleFile(e){
    const file = e.target.files && e.target.files[0]
    if(!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try{
        const parsed = parseCSV(String(reader.result))
        const normalized = normalizeImportedEntries(parsed).map(item => ({ ...item, id: item.id || uid() }))
        onImport(normalized, mode)
      }catch(err){
        console.error('Import failed', err)
        alert('Failed to parse CSV. See console for details.')
      }
    }
    reader.readAsText(file)
    // reset
    e.target.value = ''
  }

  return (
    <div className="card">
      <h3>CSV</h3>
      <div style={{display:'flex',gap:8,alignItems:'center'}}>
        <button onClick={handleExport}>Export CSV</button>
        <div style={{display:'flex',flexDirection:'column'}}>
          <label style={{fontSize:'0.9rem',color:'#374151'}}>Import mode</label>
          <select value={mode} onChange={e=>setMode(e.target.value)} style={{padding:6,borderRadius:6}}>
            <option value="append">Append</option>
            <option value="replace">Replace</option>
          </select>
        </div>
        <div>
          <input ref={fileRef} type="file" accept="text/csv" onChange={handleFile} />
        </div>
      </div>
      <div style={{marginTop:8,color:'#6b7280',fontSize:'0.9rem'}}>Import expects header row matching exported columns. Use append to keep existing trades.</div>
    </div>
  )
}
