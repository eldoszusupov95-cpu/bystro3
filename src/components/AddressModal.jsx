import React from 'react'
import { useApp } from '../context/AppContext.jsx'

export default function AddressModal({ open, onClose, onSelect }) {
  const { t } = useApp()
  if (!open) return null
  const addrs = [
    { icon:'🏠', name: t('addrHome'), sub:'ул. Торобека, 53' },
    { icon:'💼', name: t('addrWork'), sub:'пр. Чуй, 144' },
    { icon:'➕', name: t('addrNew'),  sub:'' },
  ]
  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.45)', zIndex:200, display:'flex', alignItems:'flex-end', animation:'fadeOv .2s' }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:'var(--card)', borderRadius:'24px 24px 0 0', padding:'18px 18px 28px', width:'100%', animation:'slideUp .3s cubic-bezier(.34,1.56,.64,1)' }}>
        <div style={{ width:38, height:4, borderRadius:2, background:'var(--bd)', margin:'0 auto 14px' }} />
        <div style={{ fontSize:16, fontWeight:900, marginBottom:14 }}>{t('addrModal')}</div>
        {addrs.map((a, i) => (
          <div key={i} onClick={() => { onSelect(a.sub || a.name); onClose() }}
            style={{ display:'flex', alignItems:'center', gap:11, padding:12, borderRadius:12, border:`1.5px solid ${i===0?'var(--g)':'var(--bd)'}`, background: i===0?'var(--gl)':'var(--bg)', marginBottom:9, cursor:'pointer' }}>
            <div style={{ width:34, height:34, borderRadius:9, background:'var(--card)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, border:'1px solid var(--bd)' }}>{a.icon}</div>
            <div><div style={{ fontSize:13, fontWeight:800 }}>{a.name}</div>{a.sub && <div style={{ fontSize:11, color:'var(--mu)', marginTop:2 }}>{a.sub}</div>}</div>
            <div style={{ marginLeft:'auto', color:'var(--mu)', fontSize:14 }}>›</div>
          </div>
        ))}
        <button onClick={onClose} style={{ width:'100%', padding:13, borderRadius:50, border:'none', background:'var(--g)', color:'#fff', fontSize:15, fontWeight:800, cursor:'pointer', marginTop:4 }}>{t('addrOk')}</button>
      </div>
    </div>
  )
}
