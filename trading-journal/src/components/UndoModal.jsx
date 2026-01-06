import React from 'react'

export default function UndoModal({ visible, message = 'Change saved', onUndo, onClose }){
  if(!visible) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div style={{fontWeight:600,marginBottom:8}}>{message}</div>
        <div style={{color:'#374151',marginBottom:12}}>You can undo this action for a short time.</div>
        <div className="modal-actions">
          <button className="small-btn" onClick={onClose} style={{background:'#fff',color:'#374151',border:'1px solid #e5e7eb'}}>Close</button>
          <button className="small-btn" onClick={onUndo}>Undo</button>
        </div>
      </div>
    </div>
  )
}
