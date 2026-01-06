const KEY = 'trading-journal:entries'

export function loadEntries(){
  try{
    const raw = localStorage.getItem(KEY)
    if(!raw) return []
    return JSON.parse(raw)
  }catch(e){
    console.error('loadEntries failed', e)
    return []
  }
}

export function saveEntries(entries){
  try{
    localStorage.setItem(KEY, JSON.stringify(entries))
  }catch(e){
    console.error('saveEntries failed', e)
  }
}
