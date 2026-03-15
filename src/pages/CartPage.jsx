import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { FOODS, ZONES, PROMOS } from '../data/foods.jsx'
import CardModal from '../components/CardModal.jsx'
import WhatsAppModal from '../components/WhatsAppModal.jsx'

export default function CartPage() {
  const nav = useNavigate()
  const {
    cart, changeQty, removeItem, clearCart,
    zone, setZone, payM, setPayM,
    promo, setPromo, savedCard, loyalty,
    addOrder, t, fmt, fmtN, sym, lang, toast,
  } = useApp()

  const [promoInput, setPromoInput] = useState('')
  const [promoMsg,   setPromoMsg]   = useState({ text:'', ok:false })
  const [showCard,   setShowCard]   = useState(false)
  const [showWA,     setShowWA]     = useState(false)
  const [waSummary,  setWaSummary]  = useState('')
  const [useLoyalty, setUseLoyalty] = useState(false)

  const keys = Object.keys(cart)
  const cnt  = keys.reduce((s, id) => s + cart[id], 0)

  const { foodTotal, totalWeight } = useMemo(() => ({
    foodTotal:   keys.reduce((s,id) => { const f = FOODS.find(x => x.id===+id); return s+(f?f.p*cart[id]:0) }, 0),
    totalWeight: keys.reduce((s,id) => { const f = FOODS.find(x => x.id===+id); return s+(f?f.w*cart[id]:0) }, 0),
  }), [cart, keys])

  const heavy        = totalWeight > 5 ? 50 : 0
  const zData        = ZONES[zone]
  const pm           = promo ? PROMOS[promo] : null
  const discount     = pm ? (pm.freeShip ? 0 : Math.round(foodTotal * pm.discount)) : 0
  const loyDisc      = useLoyalty ? Math.min(loyalty, Math.round(foodTotal * 0.1)) : 0
  const deliveryCost = pm?.freeShip ? 0 : zData.price + heavy
  const grandTotal   = Math.max(0, foodTotal - discount - loyDisc + deliveryCost)
  const earnPts      = Math.floor(grandTotal * 0.01)
  const zLabel       = k => lang === 'ky' ? ZONES[k].ky : ZONES[k].ru

  function applyPromo() {
    const c = promoInput.trim().toUpperCase()
    if (PROMOS[c]) {
      setPromo(c)
      setPromoMsg({ text:`✅ ${PROMOS[c].label} ${t('promoOk')}`, ok:true })
      toast(t('promoToast'))
    } else {
      setPromo(null)
      setPromoMsg({ text:t('promoErr'), ok:false })
    }
  }

  function usePromoCode(code) {
    setPromo(code); setPromoInput(code)
    setPromoMsg({ text:`✅ ${PROMOS[code].label} ${t('promoOk')}`, ok:true })
    toast(t('promoToast'))
  }

  function buildSummary() {
    return keys
      .map(id => { const f = FOODS.find(x => x.id===+id); return f ? `${f.e} ${f.name} ×${cart[id]} — ${fmt(f.p*cart[id])}` : '' })
      .filter(Boolean).join('\n')
      + `\n\n💰 ${t('total')}: ${fmt(grandTotal)}`
  }

  function doCheckout() {
    if (!keys.length) { toast(t('cartEmpty2')); return }
    const num = Math.floor(Math.random()*90000)+10000
    addOrder({ num, date:new Date().toLocaleString('ru'), total:grandTotal, items:keys.length, status:'prog', zone:zLabel(zone), pay:payM, summary:buildSummary() })
    setWaSummary(buildSummary())
    clearCart()
    setPromoInput(''); setPromoMsg({ text:'', ok:false })
    setShowWA(true)
  }

  if (!keys.length) return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--bg)' }}>
      <div style={{ background:'var(--card)', padding:'11px 15px', display:'flex', alignItems:'center', borderBottom:'1px solid var(--bd)', flexShrink:0 }}>
        <div style={{ fontSize:16, fontWeight:800, flex:1 }}>{t('cartTitle')}</div>
      </div>
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'40px 24px', textAlign:'center' }}>
        <div style={{ fontSize:72, marginBottom:14 }}>🛒</div>
        <div style={{ fontSize:17, fontWeight:800 }}>{t('cartEmpty')}</div>
        <div style={{ fontSize:13, color:'var(--mu)', margin:'6px 0 18px' }}>{t('cartEmptySub')}</div>
        <button onClick={() => nav('/')} style={{ padding:'13px 32px', borderRadius:50, border:'none', background:'var(--g)', color:'#fff', fontSize:15, fontWeight:800, cursor:'pointer' }}>{t('toMenu')}</button>
      </div>
    </div>
  )

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--bg)', overflow:'hidden' }}>
      {/* TopBar */}
      <div style={{ background:'var(--card)', padding:'11px 15px', display:'flex', alignItems:'center', borderBottom:'1px solid var(--bd)', flexShrink:0 }}>
        <div style={{ fontSize:16, fontWeight:800, flex:1 }}>{t('cartTitle')}</div>
        <div style={{ fontSize:12, color:'var(--mu)', fontWeight:700 }}>{cnt}{t('cartItems')}</div>
      </div>

      {/* Scroll */}
      <div style={{ flex:1, overflowY:'auto' }}>
        <div style={{ height:8 }} />

        {/* Items */}
        {keys.map(id => {
          const f = FOODS.find(x => x.id===+id); if (!f) return null
          const qty = cart[id]
          return (
            <div key={id} style={{ background:'var(--card)', borderRadius:14, padding:12, display:'flex', gap:11, alignItems:'center', margin:'0 14px 9px', boxShadow:'var(--s1)', border:'1px solid var(--bd)' }}>
              <div style={{ width:58, height:58, borderRadius:10, overflow:'hidden', flexShrink:0, background:'var(--gl)', position:'relative' }}>
                <img src={f.img} alt={f.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e => e.target.style.display='none'} />
                <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', fontSize:26 }}>{f.e}</div>
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:13, fontWeight:800, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{f.name}</div>
                <div style={{ fontSize:11, color:'var(--mu)', marginTop:2 }}>{fmt(f.p)} · {f.rest}</div>
                <div style={{ display:'flex', alignItems:'center', gap:7, marginTop:7 }}>
                  <button onClick={() => changeQty(f.id,-1)} style={qBtn}>−</button>
                  <span style={{ fontSize:14, fontWeight:800, minWidth:18, textAlign:'center' }}>{qty}</span>
                  <button onClick={() => changeQty(f.id,1)}  style={qBtn}>+</button>
                </div>
              </div>
              <div style={{ fontSize:14, fontWeight:900, color:'var(--g)', flexShrink:0, textAlign:'right' }}>
                {fmtN(f.p*qty)}<br/><span style={{ fontSize:10, color:'var(--mu)' }}>{sym}</span>
              </div>
              <button onClick={() => removeItem(f.id)} style={{ border:'none', background:'none', color:'var(--mu)', fontSize:15, cursor:'pointer', padding:3 }}>✕</button>
            </div>
          )
        })}

        {/* Promo */}
        <div style={{ display:'flex', gap:7, margin:'0 14px 5px' }}>
          <input
            value={promoInput} onChange={e => setPromoInput(e.target.value)}
            placeholder={t('promoPh')} onKeyDown={e => e.key==='Enter' && applyPromo()}
            style={{ flex:1, padding:'10px 13px', borderRadius:50, border:'1.5px solid var(--bd)', background:'var(--card)', fontSize:13, color:'var(--ink)', outline:'none' }}
            onFocus={e => e.target.style.borderColor='var(--g)'}
            onBlur={e  => e.target.style.borderColor='var(--bd)'}
          />
          <button onClick={applyPromo} style={{ padding:'10px 16px', borderRadius:50, background:'var(--g)', color:'#fff', border:'none', cursor:'pointer', fontSize:12, fontWeight:800 }}>OK</button>
        </div>
        {promoMsg.text && <div style={{ fontSize:12, padding:'0 14px', marginBottom:6, color: promoMsg.ok ? 'var(--g)' : 'var(--r)' }}>{promoMsg.text}</div>}
        <div style={{ display:'flex', gap:6, padding:'0 14px', marginBottom:10, overflowX:'auto', scrollbarWidth:'none' }}>
          {['БЫСТРО10','ЖАНЫ20','БЕКЕР','FOODASH20'].map(c => (
            <div key={c} onClick={() => usePromoCode(c)} style={{ padding:'6px 12px', borderRadius:50, border:'1.5px dashed var(--bd)', background:'var(--card)', fontSize:11, fontWeight:800, color:'var(--g)', cursor:'pointer', whiteSpace:'nowrap', flexShrink:0 }}>{c}</div>
          ))}
        </div>

        {/* Loyalty */}
        {loyalty > 0 && (
          <div style={{ margin:'0 14px 10px', background:'linear-gradient(135deg,#fef9c3,#fef08a)', border:'1px solid #fbbf24', borderRadius:12, padding:'11px 13px' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
              <div>
                <div style={{ fontSize:13, fontWeight:800, color:'#92400e' }}>{t('loyaltyLabel')}: {loyalty} {t('loyaltyPts')}</div>
                <div style={{ fontSize:11, color:'#a16207', marginTop:2 }}>{t('loyaltyInfo')}</div>
              </div>
              <button onClick={() => setUseLoyalty(u => !u)} style={{ padding:'7px 14px', borderRadius:50, border:'none', background: useLoyalty ? '#d97706' : '#f59e0b', color:'#fff', fontSize:12, fontWeight:800, cursor:'pointer' }}>
                {useLoyalty ? t('loyaltyUsed') : t('loyaltyUse')}
              </button>
            </div>
            {useLoyalty && <div style={{ fontSize:12, color:'#92400e', marginTop:6 }}>−{fmt(loyDisc)} ✅</div>}
          </div>
        )}

        {/* Zone */}
        <div style={{ padding:'6px 14px', fontSize:13, fontWeight:800 }}>{t('zoneTitle')}</div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, padding:'0 14px', marginBottom:10 }}>
          {Object.entries(ZONES).map(([k]) => (
            <div key={k} onClick={() => setZone(k)} style={{ padding:11, borderRadius:12, cursor:'pointer', textAlign:'center', border:`1.5px solid ${zone===k?'var(--g)':'var(--bd)'}`, background: zone===k?'var(--gl)':'var(--card)' }}>
              <div style={{ fontSize:12, fontWeight:800 }}>{zLabel(k)}</div>
              <div style={{ fontSize:11, color:'var(--g)', marginTop:2, fontWeight:700 }}>{fmt(ZONES[k].price)}</div>
            </div>
          ))}
        </div>

        {/* Payment */}
        <div style={{ padding:'6px 14px', fontSize:13, fontWeight:800 }}>{t('payTitle')}</div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:7, padding:'0 14px', marginBottom:10 }}>
          {[['cash',t('cash')],['card',t('card')],['mbank',t('mbank')],['opay',t('opay')]].map(([k,lbl]) => (
            <div key={k} onClick={() => setPayM(k)} style={{ padding:9, borderRadius:11, cursor:'pointer', textAlign:'center', fontSize:12, fontWeight:700, border:`1.5px solid ${payM===k?'var(--g)':'var(--bd)'}`, color: payM===k?'var(--g)':'var(--ink2)', background: payM===k?'var(--gl)':'var(--card)' }}>{lbl}</div>
          ))}
        </div>

        {/* Card block */}
        {payM === 'card' && (
          <div style={{ margin:'0 14px 12px', padding:'12px 14px', background:'var(--card)', borderRadius:12, border:'1px solid var(--bd)' }}>
            {savedCard ? (
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div>
                  <div style={{ fontSize:11, color:'var(--mu)', marginBottom:2 }}>{t('savedCard')}</div>
                  <div style={{ fontSize:14, fontWeight:800, letterSpacing:2 }}>•••• •••• •••• {savedCard.number.replace(/\s/g,'').slice(-4)}</div>
                  <div style={{ fontSize:11, color:'var(--mu)', marginTop:2 }}>{savedCard.name} · {savedCard.expiry}</div>
                </div>
                <button onClick={() => setShowCard(true)} style={{ padding:'7px 13px', borderRadius:50, border:'1.5px solid var(--g)', background:'transparent', color:'var(--g)', fontSize:12, fontWeight:800, cursor:'pointer' }}>{t('changeCard')}</button>
              </div>
            ) : (
              <div style={{ textAlign:'center' }}>
                <div style={{ fontSize:13, color:'var(--mu)', marginBottom:8 }}>{t('noCard')}</div>
                <button onClick={() => setShowCard(true)} style={{ padding:'9px 20px', borderRadius:50, border:'none', background:'var(--g)', color:'#fff', fontSize:13, fontWeight:800, cursor:'pointer' }}>{t('addCard')}</button>
              </div>
            )}
          </div>
        )}

        {/* Summary */}
        <div style={{ background:'var(--card)', borderRadius:14, margin:'0 14px 12px', padding:14, boxShadow:'var(--s1)', border:'1px solid var(--bd)' }}>
          <SRow l={t('subtotal')} r={fmt(foodTotal)} />
          {discount > 0 && <SRow l={`🎁 ${pm?.label}`} r={`−${fmt(discount)}`} color="var(--g)" />}
          {loyDisc > 0  && <SRow l="🏆 Loyalty"       r={`−${fmt(loyDisc)}`}  color="#d97706" />}
          <SRow l={`${t('delivery')} (${zLabel(zone)})`} r={pm?.freeShip ? <span style={{color:'var(--g)'}}>{t('freeShip')}</span> : fmt(deliveryCost)} />
          {heavy > 0 && <div style={{ background:'#fef3c7', border:'1px solid #fde68a', borderRadius:9, padding:'8px 11px', fontSize:11, color:'#92400e', margin:'6px 0' }}>{t('heavy')} {fmt(heavy)}</div>}
          <div style={{ display:'flex', justifyContent:'space-between', padding:'12px 0 4px', fontSize:17, fontWeight:900, borderTop:'1px solid var(--bd)', marginTop:8 }}>
            <span>{t('total')}</span>
            <span style={{ color:'var(--g)' }}>{fmt(grandTotal)}</span>
          </div>
          <div style={{ fontSize:11, color:'var(--mu)', textAlign:'center', marginTop:4 }}>
            🏆 {t('loyaltyEarn')} +{earnPts} {t('loyaltyPts')}
          </div>
        </div>

        {/* Checkout button */}
        <div style={{ padding:'0 14px 16px' }}>
          <button
            onClick={doCheckout}
            style={{ width:'100%', padding:14, borderRadius:50, border:'none', background:'var(--g)', color:'#fff', fontSize:15, fontWeight:900, cursor:'pointer', boxShadow:'0 5px 18px rgba(22,163,74,.42)' }}
          >
            {t('checkoutBtn')} — {fmt(grandTotal)} 🚀
          </button>
        </div>
      </div>

      <CardModal     open={showCard} onClose={() => setShowCard(false)} />
      <WhatsAppModal open={showWA}   onClose={() => { setShowWA(false); nav('/track') }} summary={waSummary} />
    </div>
  )
}

const SRow = ({l, r, color}) => (
  <div style={{ display:'flex', justifyContent:'space-between', padding:'6px 0', fontSize:13, color: color||'var(--ink2)' }}>
    <span>{l}</span><span>{r}</span>
  </div>
)
const qBtn = { width:26, height:26, borderRadius:'50%', border:'1.5px solid var(--bd)', background:'var(--bg)', cursor:'pointer', fontSize:14, display:'flex', alignItems:'center', justifyContent:'center', color:'var(--g)' }
