import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'

const LABELS = ['😞 Жаман','😕 Жакшы эмес','😐 Орточо','😊 Жакшы','🤩 Мыкты!']

export default function RatingModal({ open, onClose }) {
  const { toast, t } = useApp()
  const [stars,   setStars]   = useState(0)
  const [hovered, setHovered] = useState(0)
  const [comment, setComment] = useState('')
  const [sent,    setSent]    = useState(false)

  if (!open) return null

  function send() {
    if (!stars) { toast('⭐ Жылдызча тандаңыз!'); return }
    setSent(true)
    toast(t('ratingThanks'))
    setTimeout(() => { setSent(false); setStars(0); setComment(''); onClose() }, 1500)
  }

  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.5)', zIndex:400, display:'flex', alignItems:'center', justifyContent:'center', padding:20, animation:'fadeOv .25s' }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:'var(--card)', borderRadius:24, padding:'28px 22px', width:'100%', maxWidth:340, textAlign:'center', animation:'popIn .4s cubic-bezier(.34,1.56,.64,1)' }}>
        {sent ? (
          <>
            <div style={{ fontSize:60, marginBottom:14 }}>🎉</div>
            <div style={{ fontSize:18, fontWeight:900 }}>{t('ratingThanks')}</div>
          </>
        ) : (
          <>
            <div style={{ fontSize:20, fontWeight:900, marginBottom:5 }}>{t('ratingTitle')}</div>
            <div style={{ fontSize:13, color:'var(--mu)', marginBottom:18 }}>{t('ratingQ')}</div>
            <div style={{ display:'flex', justifyContent:'center', gap:8, marginBottom:10 }}>
              {[1,2,3,4,5].map(s => (
                <span key={s} onClick={()=>setStars(s)}
                  onMouseEnter={()=>setHovered(s)} onMouseLeave={()=>setHovered(0)}
                  style={{ fontSize:36, cursor:'pointer', transition:'transform .15s', transform:(hovered||stars)>=s?'scale(1.2)':'scale(1)', filter:(hovered||stars)>=s?'none':'grayscale(1)', userSelect:'none' }}>
                  ⭐
                </span>
              ))}
            </div>
            {(stars||hovered)>0 && <div style={{ fontSize:13, fontWeight:700, color:'var(--g)', marginBottom:12 }}>{LABELS[(stars||hovered)-1]}</div>}
            <textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Комментарий..."
              style={{ width:'100%', padding:'10px 13px', borderRadius:12, border:'1.5px solid var(--bd)', background:'var(--bg)', fontSize:13, color:'var(--ink)', outline:'none', resize:'none', minHeight:70, marginBottom:14, fontFamily:'Inter,sans-serif' }} />
            <button onClick={send} style={{ width:'100%', padding:13, borderRadius:50, border:'none', background:stars?'var(--g)':'var(--bd)', color:stars?'#fff':'var(--mu)', fontSize:14, fontWeight:900, cursor:stars?'pointer':'default', marginBottom:10 }}>{t('ratingSend')}</button>
            <button onClick={onClose} style={{ width:'100%', padding:11, borderRadius:50, border:'1.5px solid var(--bd)', background:'transparent', color:'var(--mu)', fontSize:13, fontWeight:700, cursor:'pointer' }}>{t('ratingClose')}</button>
          </>
        )}
      </div>
    </div>
  )
}
