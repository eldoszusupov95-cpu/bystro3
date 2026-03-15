import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'

export default function WhatsAppModal({ open, onClose, summary }) {
  const { waNum, setWaNum, toast, t } = useApp()
  const [num, setNum] = useState(waNum || '')
  const [err, setErr] = useState('')

  if (!open) return null

  function send() {
    const clean = num.replace(/\D/g,'')
    if (clean.length < 9) { setErr('Номерди туура жазыңыз'); return }
    setErr('')
    setWaNum(num)
    const phone = clean.startsWith('996') ? clean : '996' + clean.replace(/^0/,'')
    const msg = encodeURIComponent(`🛵 Быстро — Буйрутма кабыл алынды!\n──────────────\n${summary}\n──────────────\n⏱ Жеткирүү: ~20 мин\n✅ Рахмат! Быстро.kg`)
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank')
    toast(t('waSent'))
    onClose()
  }

  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.5)', zIndex:350, display:'flex', alignItems:'flex-end', animation:'fadeOv .2s' }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:'var(--bg)', borderRadius:'24px 24px 0 0', padding:'18px 18px 32px', width:'100%', animation:'slideUp .3s cubic-bezier(.34,1.56,.64,1)' }}>
        <div style={{ width:38, height:4, borderRadius:2, background:'var(--bd)', margin:'0 auto 14px' }} />
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:16 }}>
          <div style={{ width:46, height:46, borderRadius:'50%', background:'linear-gradient(135deg,#25D366,#128C7E)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>📱</div>
          <div>
            <div style={{ fontSize:16, fontWeight:900 }}>{t('waTitle')}</div>
            <div style={{ fontSize:12, color:'var(--mu)', marginTop:2 }}>{t('waSub')}</div>
          </div>
        </div>

        {/* Order preview */}
        <div style={{ background:'linear-gradient(135deg,#e8f5e9,#c8e6c9)', borderRadius:12, padding:'10px 13px', marginBottom:14, border:'1px solid #a5d6a7' }}>
          <div style={{ fontSize:11, fontWeight:800, color:'#1b5e20', marginBottom:4 }}>📋 Буйрутма:</div>
          <div style={{ fontSize:12, color:'#2e7d32', whiteSpace:'pre-line', lineHeight:1.7 }}>{summary}</div>
        </div>

        <div style={{ marginBottom:12 }}>
          <div style={{ display:'flex', gap:8 }}>
            <div style={{ background:'var(--bg)', border:'1.5px solid var(--bd)', borderRadius:10, padding:'11px 12px', fontSize:12, fontWeight:700, display:'flex', alignItems:'center', gap:4, whiteSpace:'nowrap', flexShrink:0 }}>🇰🇬 +996</div>
            <input autoFocus value={num} onChange={e=>setNum(e.target.value)} placeholder={t('waPh')} type="tel"
              onKeyDown={e=>e.key==='Enter'&&send()}
              style={{ flex:1, padding:'11px 13px', borderRadius:10, border:`1.5px solid ${err?'var(--r)':'var(--bd)'}`, background:'var(--bg)', fontSize:14, color:'var(--ink)', outline:'none' }}
            />
          </div>
          {err && <div style={{ fontSize:11, color:'var(--r)', marginTop:4 }}>{err}</div>}
        </div>

        <button onClick={send} style={{ width:'100%', padding:14, borderRadius:50, border:'none', background:'linear-gradient(135deg,#25D366,#128C7E)', color:'#fff', fontSize:15, fontWeight:900, cursor:'pointer', boxShadow:'0 5px 18px rgba(37,211,102,.4)', marginBottom:10 }}>
          📱 WhatsApp аркылуу жөнөтүү
        </button>
        <button onClick={onClose} style={{ width:'100%', padding:12, borderRadius:50, border:'1.5px solid var(--bd)', background:'transparent', color:'var(--mu)', fontSize:14, fontWeight:700, cursor:'pointer' }}>
          {t('waSkip')}
        </button>
      </div>
    </div>
  )
}
