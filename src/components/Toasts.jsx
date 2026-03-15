import React from 'react'
import { useApp } from '../context/AppContext.jsx'

export default function Toasts() {
  const { toasts } = useApp()
  return (
    <div style={{
      position:'fixed', top:18, left:'50%', transform:'translateX(-50%)',
      zIndex:9999, display:'flex', flexDirection:'column', gap:6,
      alignItems:'center', pointerEvents:'none',
    }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          background:'var(--ink)', color:'var(--bg)',
          padding:'9px 18px', borderRadius:50,
          fontSize:13, fontWeight:700,
          boxShadow:'0 12px 36px rgba(0,0,0,.18)',
          animation:'popIn .28s cubic-bezier(.34,1.56,.64,1)',
          whiteSpace:'nowrap',
        }}>{t.msg}</div>
      ))}
    </div>
  )
}
