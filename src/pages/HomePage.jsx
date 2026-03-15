import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { FOODS, RESTAURANTS, CATEGORIES } from '../data/foods.jsx'
import FoodCard from '../components/FoodCard.jsx'
import RestCard from '../components/RestCard.jsx'
import useFlashTimer from '../hooks/useFlashTimer.jsx'
import AddressModal from '../components/AddressModal.jsx'

export default function HomePage() {
  const nav = useNavigate()
  const { t, lang, toggleDark, dark, toggleLang, setCurr, curr, catFilter, setCatFilter, toast } = useApp()
  const [addr, setAddr]     = useState('ул. Торобека, 53')
  const [addrOpen, setAddrOpen] = useState(false)
  const timer = useFlashTimer()

  const filteredFoods = catFilter === 'all' ? FOODS : FOODS.filter(f => f.cat === catFilter)
  const filteredRests = catFilter === 'all' ? RESTAURANTS : RESTAURANTS.filter(r => r.cat === catFilter)

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--bg)', overflow:'hidden' }}>

      {/* ── ЖОО БӨЛҮГҮ (header) ── */}
      <div style={{ background:'var(--g)', padding:'12px 15px 13px', flexShrink:0, position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:-20, right:-20, width:90, height:90, borderRadius:'50%', background:'rgba(255,255,255,.08)' }} />
        
        {/* Address + icons */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10, position:'relative', zIndex:1 }}>
          <div onClick={() => setAddrOpen(true)} style={{ display:'flex', alignItems:'center', gap:6, cursor:'pointer' }}>
            <span>📍</span>
            <div>
              <div style={{ fontSize:13, fontWeight:700, color:'#fff' }}>{addr} ▾</div>
              <div style={{ fontSize:11, color:'rgba(255,255,255,.7)', marginTop:1 }}>{t('addrSub')}</div>
            </div>
          </div>
          <div style={{ display:'flex', gap:6 }}>
            {[
              { label: dark ? '☀️' : '🌙', fn: toggleDark },
              { label: lang === 'ky' ? 'КЫР' : 'РУС', fn: toggleLang, small: true },
              { label: curr === 'som' ? 'СОМ' : 'РУБ', fn: () => setCurr(c => c === 'som' ? 'rub' : 'som'), small: true },
              { label: '💬', fn: () => nav('/chat') },
            ].map((ic, i) => (
              <div key={i} onClick={ic.fn} style={{
                width: 33, height: 33, borderRadius: '50%',
                background: 'rgba(255,255,255,.18)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                fontSize: ic.small ? 10 : 15,
                fontWeight: ic.small ? 900 : 400,
                color: '#fff', letterSpacing: .3,
              }}>
                {ic.label}
              </div>
            ))}
          </div>
        </div>

        {/* Search bar */}
        <div
          onClick={() => nav('/search')}
          style={{ background:'rgba(255,255,255,.94)', borderRadius:50, padding:'9px 14px', display:'flex', alignItems:'center', gap:8, cursor:'pointer', position:'relative', zIndex:1 }}
        >
          <span>🔍</span>
          <span style={{ color:'#9CA3AF', fontSize:13 }}>{t('searchPh')}</span>
        </div>
      </div>

      {/* ── SCROLL BODY ── */}
      <div style={{ flex:1, overflowY:'auto', overflowX:'hidden' }}>

        {/* Flash Sale */}
        <div style={{ margin:'12px 14px 0', background:'linear-gradient(135deg,#fef3c7,#fde68a)', border:'1px solid #f59e0b', borderRadius:14, padding:'12px 13px', display:'flex', alignItems:'center', justifyContent:'space-between', position:'relative', overflow:'hidden' }}>
          <div style={{ position:'absolute', right:-4, top:-6, fontSize:48, opacity:.12 }}>⚡</div>
          <div>
            <div style={{ fontSize:10, fontWeight:800, color:'#92400e', textTransform:'uppercase', letterSpacing:.4 }}>{t('flashTitle')}</div>
            <div style={{ fontSize:14, fontWeight:900, color:'#1c1917', marginTop:2 }}>{t('flashSub')}</div>
            <div style={{ fontSize:11, color:'#b45309', marginTop:2 }}>{t('flashTimer')}</div>
            <div style={{ fontSize:22, fontWeight:900, color:'#b45309', letterSpacing:.5, fontVariantNumeric:'tabular-nums' }}>{timer}</div>
          </div>
          <button onClick={() => nav('/cart')} style={{ background:'#d97706', color:'#fff', border:'none', padding:'7px 13px', borderRadius:50, fontSize:12, fontWeight:800, cursor:'pointer', whiteSpace:'nowrap', flexShrink:0 }}>
            {t('flashBtn')}
          </button>
        </div>

        {/* Categories */}
        <div style={{ padding:'14px 14px 8px', fontSize:15, fontWeight:800, color:'var(--ink)' }}>{t('cats')}</div>
        <div style={{ display:'flex', gap:10, overflowX:'auto', padding:'0 14px 8px', scrollbarWidth:'none' }}>
          {CATEGORIES.map(cat => (
            <div key={cat.id} onClick={() => setCatFilter(cat.id)} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:5, flexShrink:0, cursor:'pointer' }}>
              <div style={{
                width:62, height:62, borderRadius:'50%',
                border: `2.5px solid ${catFilter === cat.id ? 'var(--g)' : 'var(--bd)'}`,
                background:'var(--gl)',
                display:'flex', alignItems:'center', justifyContent:'center',
                boxShadow: catFilter === cat.id ? '0 0 0 3px rgba(22,163,74,.2)' : 'none',
                transition:'all .18s',
              }}>
                <span style={{ fontSize:26 }}>{cat.e}</span>
              </div>
              <span style={{ fontSize:11, fontWeight:700, color:'var(--ink2)', whiteSpace:'nowrap' }}>
                {lang === 'ky' ? cat.ky : cat.ru}
              </span>
            </div>
          ))}
        </div>

        {/* Quick chips */}
        <div style={{ display:'flex', gap:7, padding:'0 14px 2px', overflowX:'auto', marginTop:2, scrollbarWidth:'none' }}>
          {(lang === 'ky'
            ? ['🔥 Акциялар','🔵 Азия −50%','🎂 Sweet Moment','🎁 Комбо','🚴 Бекер']
            : ['🔥 Акции','🔵 Азия −50%','🎂 Sweet Moment','🎁 Комбо','🚴 Бесплатно']
          ).map((c, i) => (
            <div key={i} style={{
              display:'flex', alignItems:'center', gap:5, padding:'8px 13px',
              borderRadius:50,
              background: i === 0 ? 'var(--gl)' : 'var(--card)',
              border: `1.5px solid ${i === 0 ? '#bbf7d0' : 'var(--bd)'}`,
              color: i === 0 ? 'var(--g)' : 'var(--ink2)',
              fontSize:12, fontWeight:700, whiteSpace:'nowrap', cursor:'pointer', flexShrink:0,
            }}>{c}</div>
          ))}
        </div>

        {/* Promo banners */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 14px 8px' }}>
          <div style={{ fontSize:15, fontWeight:800, color:'var(--ink)' }}>{t('promosSec')}</div>
          <span style={{ fontSize:12, color:'var(--g)', fontWeight:700, cursor:'pointer' }}>{t('allLink')}</span>
        </div>
        <div style={{ display:'flex', gap:10, overflowX:'auto', padding:'0 14px 8px', scrollbarWidth:'none' }}>
          {[
            { img:'https://images.unsplash.com/photo-1562967914-608f82629710?w=300&h=150&fit=crop', name:'KFC', sub:'⭐ 4.5 · 25–35 мин', disc:'−30%', color:'#ef4444' },
            { img:'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&h=150&fit=crop', name:'Магазин', sub:'🛒 Продукты', disc:'Бекер', color:'#16a34a' },
            { img:'https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=300&h=150&fit=crop', name:'Aroma', sub:'☕ Капучино', disc:'−50%', color:'#8b5cf6' },
          ].map((p, i) => (
            <div key={i} style={{ width:190, height:100, borderRadius:14, overflow:'hidden', flexShrink:0, position:'relative', cursor:'pointer' }}>
              <img src={p.img} alt={p.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e => e.target.style.display='none'} />
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(0,0,0,.52),transparent)', padding:'10px 11px', display:'flex', flexDirection:'column', justifyContent:'flex-end' }}>
                <div style={{ fontSize:10, color:'rgba(255,255,255,.8)', fontWeight:700 }}>{p.name}</div>
                <div style={{ fontSize:13, color:'#fff', fontWeight:900, marginTop:1 }}>{p.sub}</div>
              </div>
              <div style={{ position:'absolute', top:9, right:9, padding:'3px 8px', borderRadius:20, fontSize:10, fontWeight:900, color:'#fff', background:p.color }}>{p.disc}</div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ height:8, background:'#f3f4f6', margin:'8px 0' }} />

        {/* Restaurants */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 14px 8px' }}>
          <div style={{ fontSize:15, fontWeight:800, color:'var(--ink)' }}>{t('popularSec')}</div>
          <span onClick={() => nav('/search')} style={{ fontSize:12, color:'var(--g)', fontWeight:700, cursor:'pointer' }}>{t('allLink')}</span>
        </div>
        {filteredRests.slice(0, 4).map(r => <RestCard key={r.id} rest={r} />)}

        {/* Divider */}
        <div style={{ height:8, background:'#f3f4f6', margin:'8px 0' }} />

        {/* Foods */}
        <div style={{ padding:'0 14px 8px', fontSize:15, fontWeight:800, color:'var(--ink)' }}>{t('whatOrder')}</div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, padding:'0 14px' }}>
          {filteredFoods.slice(0, 10).map(f => <FoodCard key={f.id} food={f} />)}
        </div>

        {/* Divider */}
        <div style={{ height:8, background:'#f3f4f6', margin:'8px 0' }} />

        {/* AI Banner */}
        <div
          onClick={() => nav('/chat/ai')}
          style={{ margin:'0 14px 14px', background:'linear-gradient(135deg,#f5f3ff,#ede9fe)', border:'1px solid #c4b5fd', borderRadius:14, padding:13, display:'flex', alignItems:'center', gap:11, cursor:'pointer' }}
        >
          <div style={{ width:42, height:42, borderRadius:'50%', background:'linear-gradient(135deg,#7c3aed,#4f46e5)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, flexShrink:0 }}>🤖</div>
          <div>
            <div style={{ fontSize:13, fontWeight:800, color:'#4c1d95' }}>{t('aiTitle')}</div>
            <div style={{ fontSize:11, color:'#6d28d9', marginTop:2 }}>{t('aiSub')}</div>
          </div>
          <div style={{ marginLeft:'auto', color:'#7c3aed', fontSize:16, fontWeight:700 }}>›</div>
        </div>

      </div>

      <AddressModal
        open={addrOpen}
        onClose={() => setAddrOpen(false)}
        onSelect={a => { setAddr(a); toast(t('addrDone')) }}
      />
    </div>
  )
}
