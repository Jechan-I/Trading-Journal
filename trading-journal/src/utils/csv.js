// Simple CSV utilities: export entries -> CSV string, parse CSV string -> entries array

function escapeCell(v){
  if(v === null || v === undefined) return ''
  const s = String(v)
  if(s.includes(',') || s.includes('"') || s.includes('\n')){
    return '"' + s.replace(/"/g,'""') + '"'
  }
  return s
}

export function entriesToCSV(entries){
  const headers = ['id','date','instrument','direction','entryPrice','exitPrice','size','stopLoss','takeProfit','notes','pl','createdAt']
  const rows = [headers.join(',')]
  for(const e of entries){
    const row = headers.map(h => escapeCell(e[h] ?? '')).join(',')
    rows.push(row)
  }
  return rows.join('\n')
}

// Basic CSV parser that supports quoted fields and newlines inside quotes.
export function parseCSV(text){
  const rows = []
  let i = 0
  const len = text.length
  let cur = ''
  let row = []
  let inQuotes = false

  while(i < len){
    const ch = text[i]
    if(inQuotes){
      if(ch === '"'){
        if(text[i+1] === '"'){
          cur += '"'
          i += 2
          continue
        } else {
          inQuotes = false
          i++
          continue
        }
      } else {
        cur += ch
        i++
        continue
      }
    }

    if(ch === '"'){
      inQuotes = true
      i++
      continue
    }

    if(ch === ','){
      row.push(cur)
      cur = ''
      i++
      continue
    }

    if(ch === '\r'){
      i++
      continue
    }

    if(ch === '\n'){
      row.push(cur)
      rows.push(row)
      row = []
      cur = ''
      i++
      continue
    }

    cur += ch
    i++
  }

  // push last
  if(cur !== '' || row.length){
    row.push(cur)
    rows.push(row)
  }

  if(rows.length === 0) return []

  const headers = rows[0].map(h => h.trim())
  const out = []
  for(let r = 1; r < rows.length; r++){
    const rec = {}
    const cells = rows[r]
    for(let c = 0; c < headers.length; c++){
      rec[headers[c]] = cells[c] ?? ''
    }
    out.push(rec)
  }
  return out
}

export function normalizeImportedEntries(parsed){
  // map fields and coerce types
  return parsed.map(p => {
    const e = {
      id: p.id && p.id !== '' ? String(p.id) : undefined,
      date: p.date || new Date().toISOString().slice(0,10),
      instrument: p.instrument || '',
      direction: p.direction || 'Long',
      entryPrice: p.entryPrice !== '' ? Number(p.entryPrice) : NaN,
      exitPrice: p.exitPrice !== '' ? Number(p.exitPrice) : NaN,
      size: p.size !== '' ? Number(p.size) : 1,
      stopLoss: p.stopLoss || '',
      takeProfit: p.takeProfit || '',
      notes: p.notes || '',
      pl: p.pl !== '' ? Number(p.pl) : NaN,
      createdAt: p.createdAt ? Number(p.createdAt) : Date.now()
    }
    return e
  })
}
