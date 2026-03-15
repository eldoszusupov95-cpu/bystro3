import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

const CHATS = [
  { mode:'rider',   av:'🛵', color:'linear-gradient(135deg,#16a34a,#15803d)', nk:'riderName', sk:'riderSub' },
  { mode:'support', av:'🎧', color:'linear-gradient(135deg,#3b82f6,#1d4ed8)', nk:'suppName',  sk:'suppSub'  },
  { mode:'ai',      av:'🤖', color:'linear-gradient(135deg,#7c3aed,#4f46e5)', nk:'aiName',    sk:'aiName'   },
]

export default function ChatList() {
  const nav = useNavigate()
  const { t } = useApp()
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--bg)', overflow:'hidden' }}>
      <div style={{ background:'var(--card)', padding:'11px 15px', borderBottom:'1px solid var(--bd)', flexShrink:0 }}>
        <div style={{ fontSize:16, fontWeight:800 }}>{t('chatTitle')}</div>
      </div>
      <div style={{ flex:1, overflowY:'auto', paddingBottom:0 }}>
        {CHATS.map(ch => (
          <div key={ch.mode} onClick={() => nav(`/chat/${ch.mode}`)}
            style={{ display:'flex', gap:11, alignItems:'center', padding:'13px 15px', borderBottom:'1px solid var(--bd)', cursor:'pointer' }}>
            <div style={{ width:44, height:44, borderRadius:'50%', background:ch.color, display:'flex', alignItems:'center', justifyContent:'center', fontSize:17, flexShrink:0, position:'relative' }}>
              {ch.av}
              <div style={{ position:'absolute', bottom:1, right:1, width:10, height:10, borderRadius:'50%', background:'var(--g)', border:'2px solid var(--card)' }} />
            </div>
            <div>
              <div style={{ fontSize:14, fontWeight:800 }}>{t(ch.nk)}</div>
              <div style={{ fontSize:12, color:'var(--mu)', marginTop:2 }}>{t(ch.sk)}</div>
            </div>
            <div style={{ marginLeft:'auto', color:'var(--mu)', fontSize:17 }}>›</div>
          </div>
        ))}
      </div>
    </div>
  )
}
