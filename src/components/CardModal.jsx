import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'

const fmtNum = v => v.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim().slice(0,19)
const fmtExp = v => { const d=v.replace(/\D/g,'').slice(0,4); return d.length>2?d.slice(0,2)+'/'+d.slice(2):d }
const cardType = n => { const s=n.replace(/\s/g,''); if(/^4/.test(s))return'visa'; if(/^5[1-5]/.test(s))return'mc'; if(/^3[47]/.test(s))return'amex'; return'other' }
const GRAD = { visa:'linear-gradient(135deg,#1a1f71,#0057a8)', mc:'linear-gradient(135deg,#eb001b,#f79e1b)', amex:'linear-gradient(135deg,#007b5e,#00a67e)', other:'linear-gradient(135deg,#374151,#6b7280)' }
const ICON = { visa:'VISA', mc:'MC', amex:'AMEX', other:'CARD' }

export default function CardModal({ open, onClose }) {
  const { savedCard, saveCard, toast, t } = useApp()
  const [num,  setNum]  = useState(savedCard?.number  || '')
  const [name, setName] = useState(savedCard?.name    || '')
  const [exp,  setExp]  = useState(savedCard?.expiry  || '')
  const [cvv,  setCvv]  = useState('')
  const [flip, setFlip] = useState(false)
  const [err,  setErr]  = useState({})

  if (!open) return null
  const ct = cardType(num)

  function validate() {
    const e = {}
    if (num.replace(/\s/g,'').length !== 16) e.num = t('cardErrNum')
    if (!name.trim())                         e.name = t('cardErrName')
    if (exp.length < 5)                       e.exp = t('cardErrExp')
    if (cvv.length < 3)                       e.cvv = t('cardErrCvv')
    setErr(e); return Object.keys(e).length === 0
  }

  function save() {
    if (!validate()) return
    saveCard({ number:num, name:name.toUpperCase(), expiry:exp, type:ct })
    toast(t('cardSaved'))
    onClose()
  }

  const Label = ({ children }) => <div style={{ fontSize:11, fontWeight:800, color:'var(--mu)', textTransform:'uppercase', letterSpacing:.4, marginBottom:5 }}>{children}</div>
  const Err   = ({ k }) => err[k] ? <div style={{ fontSize:11, color:'var(--r)', marginTop:4 }}>{err[k]}</div> : null
  const Inp   = ({ value, onChange, ph, max, type='text', onFocus:of_, onBlur:ob_ }) => (
    <input value={value} onChange={e=>onChange(e.target.value)} placeholder={ph} maxLength={max} type={type}
      onFocus={of_} onBlur={ob_}
      style={{ width:'100%', padding:'11px 13px', borderRadius:10, border:`1.5px solid var(--bd)`, background:'var(--bg)', fontSize:14, color:'var(--ink)', outline:'none', fontFamily:'Inter,monospace', marginBottom:0, transition:'border-color .18s' }}
      onFocus2={e=>e.target.style.borderColor='var(--g)'} onBlur2={e=>e.target.style.borderColor='var(--bd)'}
    />
  )

  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.5)', zIndex:400, display:'flex', alignItems:'flex-end', animation:'fadeOv .2s' }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:'var(--bg)', borderRadius:'24px 24px 0 0', padding:'18px 18px 32px', width:'100%', animation:'slideUp .3s cubic-bezier(.34,1.56,.64,1)', maxHeight:'90vh', overflowY:'auto' }}>
        <div style={{ width:38, height:4, borderRadius:2, background:'var(--bd)', margin:'0 auto 14px' }} />
        <div style={{ fontSize:17, fontWeight:900, marginBottom:16 }}>{t('cardTitle')}</div>

        {/* Card preview */}
        <div style={{ perspective:1000, marginBottom:20 }}>
          <div style={{
            width:'100%', maxWidth:320, height:170, borderRadius:16,
            background: GRAD[ct], padding:'18px 22px', color:'#fff',
            boxShadow:'0 10px 32px rgba(0,0,0,.3)', margin:'0 auto',
            transform: flip ? 'rotateY(180deg)' : 'rotateY(0)',
            transition:'transform .5s', transformStyle:'preserve-3d', position:'relative',
          }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:18 }}>
              <div style={{ fontSize:11, opacity:.8 }}>Быстро</div>
              <div style={{ fontSize:14, fontWeight:900, letterSpacing:1 }}>{ICON[ct]}</div>
            </div>
            <div style={{ width:38, height:28, borderRadius:4, background:'rgba(255,184,0,.5)', marginBottom:14, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <div style={{ width:22, height:16, borderRadius:3, background:'rgba(255,200,50,.4)', border:'1px solid rgba(255,220,60,.3)' }} />
            </div>
            <div style={{ fontSize:16, fontWeight:700, letterSpacing:3, marginBottom:14, fontFamily:'monospace' }}>
              {(num || '•••• •••• •••• ••••').padEnd(19,'•').slice(0,19)}
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:11 }}>
              <div><div style={{ opacity:.7, fontSize:9 }}>CARD HOLDER</div><div style={{ fontWeight:700 }}>{name || 'YOUR NAME'}</div></div>
              <div><div style={{ opacity:.7, fontSize:9 }}>EXPIRES</div><div style={{ fontWeight:700 }}>{exp || 'MM/YY'}</div></div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div style={{ marginBottom:12 }}>
          <Label>{t('cardNumber')}</Label>
          <Inp value={num} onChange={v=>setNum(fmtNum(v))} ph={t('cardNumPh')} max={19} type="tel" />
          <Err k="num" />
        </div>
        <div style={{ marginBottom:12 }}>
          <Label>{t('cardName')}</Label>
          <Inp value={name} onChange={v=>setName(v.toUpperCase())} ph={t('cardNamePh')} max={26} />
          <Err k="name" />
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:12 }}>
          <div>
            <Label>{t('cardExpiry')}</Label>
            <input value={exp} onChange={e=>setExp(fmtExp(e.target.value))} placeholder={t('cardExpPh')} maxLength={5}
              style={{ width:'100%', padding:'11px 13px', borderRadius:10, border:`1.5px solid ${err.exp?'var(--r)':'var(--bd)'}`, background:'var(--bg)', fontSize:14, color:'var(--ink)', outline:'none', fontFamily:'monospace' }} />
            <Err k="exp" />
          </div>
          <div>
            <Label>{t('cardCvv')}</Label>
            <input value={cvv} onChange={e=>setCvv(e.target.value.replace(/\D/g,'').slice(0,3))} placeholder={t('cardCvvPh')} maxLength={3} type="password"
              onFocus={()=>setFlip(true)} onBlur={()=>setFlip(false)}
              style={{ width:'100%', padding:'11px 13px', borderRadius:10, border:`1.5px solid ${err.cvv?'var(--r)':'var(--bd)'}`, background:'var(--bg)', fontSize:14, color:'var(--ink)', outline:'none' }} />
            <Err k="cvv" />
          </div>
        </div>

        <button onClick={save} style={{ width:'100%', padding:14, borderRadius:50, border:'none', background:'var(--g)', color:'#fff', fontSize:15, fontWeight:900, cursor:'pointer', boxShadow:'0 5px 18px rgba(22,163,74,.42)', marginBottom:10 }}>
          {t('cardSave')}
        </button>
        <button onClick={onClose} style={{ width:'100%', padding:12, borderRadius:50, border:'1.5px solid var(--bd)', background:'transparent', color:'var(--ink2)', fontSize:14, fontWeight:700, cursor:'pointer' }}>
          {t('sucClose')}
        </button>
      </div>
    </div>
  )
}
