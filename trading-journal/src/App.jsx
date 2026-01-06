import React, { useEffect, useState } from 'react'
import JournalForm from './components/JournalForm'
import JournalList from './components/JournalList'
import Stats from './components/Stats'
import CSVControls from './components/CSVControls'
import EquityChart from './components/EquityChart'
import { loadEntries, saveEntries } from './utils/storage'

export default function App() {
  const [entries, setEntries] = useState([])

  useEffect(() => {
    const existing = loadEntries()
    setEntries(existing)
  }, [])

  useEffect(() => {
    saveEntries(entries)
  }, [entries])

  function addEntry(entry) {
    setEntries(prev => [entry, ...prev])
  }

  function updateEntry(id, updated) {
    setEntries(prev => prev.map(e => (e.id === id ? { ...e, ...updated } : e)))
  }

  function deleteEntry(id) {
    setEntries(prev => prev.filter(e => e.id !== id))
  }

  function importEntries(newEntries, mode = 'append'){
    if(mode === 'replace'){
      setEntries(newEntries)
    }else{
      // append: keep existing, but ensure no id collisions
      const existingIds = new Set(entries.map(e => e.id))
      const filtered = newEntries.filter(ne => !existingIds.has(ne.id))
      setEntries(prev => [...filtered, ...prev])
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Trading Journal</h1>
        <p className="subtitle">Organized trade tracking for your portfolio</p>
      </header>

      <main className="container">
        <section className="left">
          <JournalForm onAdd={addEntry} />
          <Stats entries={entries} />
          <CSVControls entries={entries} onImport={importEntries} />
        </section>

        <section className="right">
          <EquityChart entries={entries} />
          <div style={{height:16}} />
          <JournalList entries={entries} onDelete={deleteEntry} onUpdate={updateEntry} />
        </section>
      </main>

      <footer className="footer">Made for portfolio — simple, local, exportable</footer>
    </div>
  )
}
