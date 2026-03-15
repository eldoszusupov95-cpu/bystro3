import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

export default function TrackPage() {
  const nav = useNavigate()
  const { t } = useApp()
  const steps = [
    { key:'st1', status:'done' },
    { key:'st2', status:'done' },
    { key:'st3', status:'active' },
    { key:'st4', status:'pending' },
  ]
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--bg)' }}>
      {/* Topbar */}
      <div style={{ background:'var(--g)', padding:'11px 15px', display:'flex', alignItems:'center', gap:10, flexShrink:0 }}>
        <button onClick={()=>nav(-1)} style={{ width:34,height:34,borderRadius:'50%',border:'1.5px solid rgba(255,255,255,.3)',background:'rgba(255,255,255,.15)',color:'#fff',cursor:'pointer',fontSize:17,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>←</button>
        <div style={{ fontSize:16, fontWeight:800, color:'#fff' }}>{t('trackTitle')}</div>
      </div>
      {/* Map */}
      <div style={{ height:200, background:'linear-gradient(135deg,#d1fae5,#a7f3d0)', position:'relative', overflow:'hidden', flexShrink:0 }}>
        <div style={{ position:'absolute', inset:0, background:'repeating-linear-gradient(0deg,transparent,transparent 34px,rgba(22,163,74,.1) 34px,rgba(22,163,74,.1) 35px),repeating-linear-gradient(90deg,transparent,transparent 34px,rgba(22,163,74,.1) 34px,rgba(22,163,74,.1) 35px)' }} />
        <div style={{ position:'absolute', top:75, left:'22%', right:'20%', height:2, background:'linear-gradient(90deg,var(--g),#a7f3d0)', borderRadius:2, transform:'rotate(-12deg)' }} />
        {[{e:'🏪',s:{top:50,left:'20%'}},{e:'🛵',s:{top:'45%',left:'49%',transform:'translate(-50%,-50%)'}},{e:'🏠',s:{bottom:35,right:'18%'}}].map((p,i)=>(
          <div key={i} style={{ position:'absolute', fontSize:28, filter:'drop-shadow(0 3px 6px rgba(0,0,0,.25))', ...p.s }}>{p.e}</div>
        ))}
      </div>
      {/* Status bar */}
      <div style={{ background:'var(--g)', padding:'9px 14px', flexShrink:0, textAlign:'center', color:'#fff', fontSize:13, fontWeight:700 }}>{t('trackMsg')}</div>
      {/* Steps */}
      <div style={{ display:'flex', padding:'13px 14px', background:'var(--card)', borderBottom:'1px solid var(--bd)', flexShrink:0 }}>
        {steps.map((s,i)=>(
          <div key={i} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:4, position:'relative' }}>
            {i < steps.length-1 && <div style={{ position:'absolute', top:13, left:'60%', right:'-40%', height:2, background:'var(--bd)', zIndex:0 }} />}
            <div style={{ width:26,height:26,borderRadius:'50%',position:'relative',zIndex:1,display:'flex',alignItems:'center',justifyContent:'center',fontSize:11, border:`2px solid ${s.status!=='pending'?'var(--g)':'var(--bd)'}`, background:s.status!=='pending'?'var(--g)':'var(--card)', color:s.status!=='pending'?'#fff':'var(--mu)', animation:s.status==='active'?'pulse 1s ease-in-out infinite':'none' }}>
              {s.status==='done'?'✓':s.status==='active'?'🛵':'○'}
            </div>
            <div style={{ fontSize:10, color:'var(--mu)', textAlign:'center', maxWidth:52, lineHeight:1.3 }}>{t(s.key)}</div>
          </div>
        ))}
      </div>
      {/* Body */}
      <div style={{ flex:1, overflowY:'auto' }}>
        <div style={{ margin:'12px 14px', background:'var(--card)', borderRadius:14, padding:13, display:'flex', alignItems:'center', gap:12, boxShadow:'var(--s1)', border:'1px solid var(--bd)' }}>
          <div style={{ width:46,height:46,borderRadius:'50%',background:'linear-gradient(135deg,var(--g),#059669)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:19,flexShrink:0 }}>🧑</div>
          <div>
            <div style={{ fontSize:14, fontWeight:800 }}>Азамат</div>
            <div style={{ fontSize:12, color:'var(--mu)', marginTop:2 }}>⭐ 4.9 · 238 {t('orders')}</div>
          </div>
          <div style={{ display:'flex', gap:8, marginLeft:'auto' }}>
            <a href="tel:+996700123456" style={{ width:36,height:36,borderRadius:'50%',border:'1.5px solid var(--bd)',background:'var(--bg)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:15,textDecoration:'none' }}>📞</a>
            <div onClick={()=>nav('/chat/rider')} style={{ width:36,height:36,borderRadius:'50%',border:'1.5px solid var(--bd)',background:'var(--bg)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:15,cursor:'pointer' }}>💬</div>
          </div>
        </div>
      </div>
    </div>
  )
}
