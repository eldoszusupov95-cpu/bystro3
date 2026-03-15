import React, { useState } from 'react'

export default function RestCard({ rest }) {
  const [fav, setFav] = useState(false)
  return (
    <div style={{ background:'var(--card)', borderRadius:16, overflow:'hidden', boxShadow:'var(--s1)', border:'1px solid var(--bd)', margin:'0 14px 12px', animation:'fadeUp .3s ease' }}>
      <div style={{ height:145, overflow:'hidden', position:'relative', background:'var(--gl)' }}>
        <img src={rest.img} alt={rest.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e => e.target.style.display='none'} />
        {rest.badge && (
          <div style={{ position:'absolute', top:9, left:9, padding:'4px 10px', borderRadius:20, fontSize:10, fontWeight:900, background: rest.badgeColor||'#ef4444', color:'#fff' }}>{rest.badge}</div>
        )}
        <button onClick={e => { e.stopPropagation(); setFav(f=>!f) }} style={{ position:'absolute', top:9, right:9, width:28, height:28, borderRadius:'50%', background:'rgba(255,255,255,.88)', border:'none', fontSize:13, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>
          {fav ? '❤️' : '🤍'}
        </button>
      </div>
      <div style={{ padding:'11px 13px' }}>
        <div style={{ fontSize:14, fontWeight:800 }}>{rest.name}</div>
        <div style={{ display:'flex', alignItems:'center', gap:6, marginTop:3, fontSize:12, color:'var(--mu)' }}>
          <span>⭐ {rest.rating}</span>
          <span style={{ width:3, height:3, borderRadius:'50%', background:'var(--bd)', display:'inline-block' }}></span>
          <span>{rest.time} мин</span>
        </div>
        {rest.tags.length > 0 && (
          <div style={{ display:'flex', gap:5, marginTop:6, flexWrap:'wrap' }}>
            {rest.tags.map(tag => (
              <span key={tag} style={{ background:'var(--gl)', color:'#15803d', padding:'3px 8px', borderRadius:20, fontSize:10, fontWeight:700 }}>{tag}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
