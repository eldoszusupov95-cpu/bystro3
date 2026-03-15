import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { FOODS, RESTAURANTS } from '../data/foods.jsx'
import FoodCard from '../components/FoodCard.jsx'
import RestCard from '../components/RestCard.jsx'

export default function SearchPage() {
  const nav = useNavigate()
  const { t } = useApp()
  const [q, setQ] = useState('')
  const ql = q.toLowerCase().trim()
  const foods = ql ? FOODS.filter(f => f.name.toLowerCase().includes(ql) || f.rest.toLowerCase().includes(ql)) : []
  const rests = ql ? RESTAURANTS.filter(r => r.name.toLowerCase().includes(ql)) : []

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--bg)', overflow:'hidden' }}>
      <div style={{ background:'var(--card)', padding:'11px 15px', display:'flex', alignItems:'center', gap:10, borderBottom:'1px solid var(--bd)', flexShrink:0 }}>
        <button onClick={() => nav(-1)} style={backBtn}>←</button>
        <div style={{ flex:1, background:'#f3f4f6', borderRadius:50, padding:'9px 14px', display:'flex', alignItems:'center', gap:8 }}>
          <span>🔍</span>
          <input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder={t('searchPh')}
            style={{ flex:1, border:'none', outline:'none', fontSize:14, background:'transparent', color:'var(--ink)' }} />
          {q && <span onClick={()=>setQ('')} style={{ cursor:'pointer', color:'var(--mu)', fontSize:16 }}>✕</span>}
        </div>
      </div>
      <div style={{ flex:1, overflowY:'auto', paddingBottom:12 }}>
        {!ql && <Empty icon="🔍" text={t('searchEmpty')} />}
        {ql && rests.length === 0 && foods.length === 0 && <Empty icon="😔" text={t('searchNone')} />}
        {rests.length > 0 && <><SH>{t('rests')}</SH>{rests.map(r=><RestCard key={r.id} rest={r}/>)}</>}
        {foods.length > 0 && (
          <><SH>{t('foods')}</SH>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, padding:'0 14px' }}>
            {foods.map(f=><FoodCard key={f.id} food={f}/>)}
          </div></>
        )}
      </div>
    </div>
  )
}
const Empty = ({icon,text}) => <div style={{ padding:'40px 16px', textAlign:'center', color:'var(--mu)' }}><div style={{ fontSize:48, marginBottom:10 }}>{icon}</div><p>{text}</p></div>
const SH = ({children}) => <div style={{ padding:'14px 14px 8px', fontSize:15, fontWeight:800 }}>{children}</div>
const backBtn = { width:34, height:34, borderRadius:'50%', border:'1.5px solid var(--bd)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', fontSize:17, flexShrink:0, background:'var(--bg)', color:'var(--ink)' }
