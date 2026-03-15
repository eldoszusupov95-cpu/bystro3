import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'

export default function FoodCard({ food }) {
  const { addToCart, toast, t, fmtN, sym, favs, toggleFav } = useApp()
  const [added, setAdded] = useState(false)
  const isFav = favs.has(food.id)

  const onAdd = (e) => {
    e.stopPropagation()
    addToCart(food.id)
    setAdded(true)
    setTimeout(() => setAdded(false), 700)
    toast('✅ ' + food.name + t('addedToast'))
  }
  const onFav = (e) => {
    e.stopPropagation()
    toggleFav(food.id)
    toast(isFav ? t('removedFav') : t('addedFav'))
  }

  return (
    <div style={{ background:'var(--card)', borderRadius:14, overflow:'hidden', boxShadow:'var(--s1)', border:'1px solid var(--bd)', animation:'fadeUp .3s ease' }}>
      <div style={{ height:120, overflow:'hidden', position:'relative', background:'var(--gl)' }}>
        <img src={food.img} alt={food.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e => e.target.style.display='none'} />
        <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', fontSize:44, pointerEvents:'none' }}>{food.e}</div>
        <button onClick={onFav} style={{ position:'absolute', top:7, right:7, width:28, height:28, borderRadius:'50%', background:'rgba(255,255,255,.9)', border:'none', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, cursor:'pointer' }}>
          {isFav ? '❤️' : '🤍'}
        </button>
      </div>
      <div style={{ padding:'9px 10px' }}>
        <div style={{ fontSize:12, fontWeight:800, lineHeight:1.3, color:'var(--ink)', marginBottom:1 }}>{food.name}</div>
        <div style={{ fontSize:10, color:'var(--mu)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{food.rest}</div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:7 }}>
          <div style={{ fontSize:15, fontWeight:900, color:'var(--g)' }}>
            {fmtN(food.p)} <span style={{ fontSize:10, color:'var(--mu)', fontWeight:600 }}>{sym}</span>
          </div>
          <button onClick={onAdd} style={{
            width:29, height:29, borderRadius:'50%', border:'none',
            background: added ? '#dcfce7' : 'var(--g)',
            color: added ? 'var(--g)' : '#fff',
            fontSize:17, display:'flex', alignItems:'center', justifyContent:'center',
            boxShadow:'0 3px 8px rgba(22,163,74,.4)', transition:'all .18s',
          }}>
            {added ? '✓' : '+'}
          </button>
        </div>
      </div>
    </div>
  )
}
