import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { FOODS } from '../data/foods.jsx'
import FoodCard from '../components/FoodCard.jsx'
import CardModal from '../components/CardModal.jsx'
import RatingModal from '../components/RatingModal.jsx'

export default function ProfilePage() {
  const nav = useNavigate()
  const { user, orders, logout, t, fmt, lang, toast, savedCard, waNum, setWaNum, loyalty, favs } = useApp()
  const [showCard,   setShowCard]   = useState(false)
  const [showRating, setShowRating] = useState(false)
  const [waEdit,     setWaEdit]     = useState(false)
  const [waInput,    setWaInput]    = useState(waNum || '')
  const [expandIdx,  setExpandIdx]  = useState(null)

  const favFoods = [...favs].map(id=>FOODS.find(f=>f.id===id)).filter(Boolean)
  const totalSaved = orders.reduce((s,o)=>s+Math.round(o.total*.1),0)

  function copyPromo(c) {
    try { navigator.clipboard.writeText(c) } catch {}
    toast('📋 ' + c + t('copied'))
  }
  function saveWa() {
    setWaNum(waInput); setWaEdit(false); toast('📱 WhatsApp сакталды!')
  }
  function sendWaOrder(o) {
    const phone = (waNum||'').replace(/\D/g,'')
    if (!phone) { toast('📱 WhatsApp номер жок'); return }
    const p = phone.startsWith('996') ? phone : '996'+phone.replace(/^0/,'')
    const msg = encodeURIComponent(`📦 #${o.num}\n${o.summary||''}`)
    window.open(`https://wa.me/${p}?text=${msg}`,'_blank')
  }

  const payLabel = { cash:t('cash'), card:t('card'), mbank:t('mbank'), opay:t('opay') }

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--bg)', overflow:'hidden' }}>
      <div style={{ flex:1, overflowY:'auto', paddingBottom:0 }}>

        {/* Hero */}
        <div style={{ background:'linear-gradient(135deg,#16a34a,#059669)', padding:'22px 15px', color:'#fff' }}>
          <div style={{ display:'flex', alignItems:'center', gap:13, marginBottom:18 }}>
            <div style={{ width:58,height:58,borderRadius:'50%',background:'rgba(255,255,255,.2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,fontWeight:900,border:'2.5px solid rgba(255,255,255,.4)',overflow:'hidden' }}>
              {user?.avatar ? <img src={user.avatar} alt="" style={{width:'100%',height:'100%',objectFit:'cover'}} onError={e=>e.target.style.display='none'}/> : (user?.name||'А').charAt(0)}
            </div>
            <div>
              <div style={{ fontSize:17, fontWeight:900 }}>{user?.name||''}</div>
              <div style={{ fontSize:13, opacity:.8, marginTop:2 }}>{user?.phone||user?.email||''}</div>
            </div>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:8 }}>
            {[{n:orders.length,l:t('orders')},{n:favFoods.length,l:t('favs')},{n:fmt(totalSaved),l:t('saved')},{n:loyalty,l:t('loyaltyPts')}].map((s,i)=>(
              <div key={i} style={{ background:'rgba(255,255,255,.15)',borderRadius:12,padding:'9px 6px',textAlign:'center' }}>
                <div style={{ fontSize:15, fontWeight:900 }}>{s.n}</div>
                <div style={{ fontSize:9, opacity:.8, marginTop:1, lineHeight:1.2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Loyalty */}
        {loyalty > 0 && (
          <div style={{ margin:'12px 14px 0' }}>
            <div style={{ background:'linear-gradient(135deg,#fef3c7,#fde68a)',border:'1px solid #f59e0b',borderRadius:14,padding:'13px 14px',display:'flex',alignItems:'center',justifyContent:'space-between' }}>
              <div>
                <div style={{ fontSize:13,fontWeight:800,color:'#92400e' }}>{t('loyaltyCard')}</div>
                <div style={{ fontSize:24,fontWeight:900,color:'#b45309',marginTop:4 }}>{loyalty} {t('loyaltyPts')}</div>
                <div style={{ fontSize:11,color:'#a16207',marginTop:3 }}>{t('loyaltyInfo')}</div>
              </div>
              <div style={{ fontSize:48 }}>🏆</div>
            </div>
          </div>
        )}

        {/* Saved Card */}
        <div style={{ padding:'12px 14px 4px' }}>
          <SecTitle>{t('myCard')}</SecTitle>
          {savedCard ? (
            <div style={{ borderRadius:14,padding:'16px 18px',color:'#fff',background:'linear-gradient(135deg,#1a1f71,#0057a8)',boxShadow:'0 8px 24px rgba(0,87,168,.35)' }}>
              <div style={{ display:'flex',justifyContent:'space-between',marginBottom:12 }}>
                <div style={{ fontSize:11,opacity:.7 }}>Быстро Bank</div>
                <div style={{ fontSize:13,fontWeight:900 }}>VISA</div>
              </div>
              <div style={{ fontSize:16,fontWeight:700,letterSpacing:3,marginBottom:14,fontFamily:'monospace' }}>
                •••• •••• •••• {savedCard.number.replace(/\s/g,'').slice(-4)}
              </div>
              <div style={{ display:'flex',justifyContent:'space-between',fontSize:12,marginBottom:12 }}>
                <div><div style={{opacity:.7,fontSize:9}}>HOLDER</div><div style={{fontWeight:700}}>{savedCard.name}</div></div>
                <div><div style={{opacity:.7,fontSize:9}}>EXPIRES</div><div style={{fontWeight:700}}>{savedCard.expiry}</div></div>
              </div>
              <button onClick={()=>setShowCard(true)} style={{ padding:'7px 16px',borderRadius:50,border:'1px solid rgba(255,255,255,.4)',background:'rgba(255,255,255,.15)',color:'#fff',fontSize:12,fontWeight:700,cursor:'pointer' }}>{t('changeCard')}</button>
            </div>
          ) : (
            <div style={{ background:'var(--card)',border:'2px dashed var(--bd)',borderRadius:14,padding:16,textAlign:'center' }}>
              <div style={{ fontSize:13,color:'var(--mu)',marginBottom:8 }}>{t('noCard')}</div>
              <button onClick={()=>setShowCard(true)} style={{ padding:'9px 20px',borderRadius:50,border:'none',background:'var(--g)',color:'#fff',fontSize:13,fontWeight:800,cursor:'pointer' }}>{t('addCard')}</button>
            </div>
          )}
        </div>

        {/* WhatsApp */}
        <div style={{ padding:'12px 14px 4px' }}>
          <SecTitle>{t('myWa')}</SecTitle>
          <div style={{ background:'var(--card)',border:'1px solid var(--bd)',borderRadius:12,padding:'12px 14px' }}>
            {waEdit ? (
              <div>
                <div style={{ display:'flex',gap:8,marginBottom:8 }}>
                  <div style={{ background:'var(--bg)',border:'1.5px solid var(--bd)',borderRadius:10,padding:'10px 11px',fontSize:12,fontWeight:700,display:'flex',alignItems:'center',gap:4,whiteSpace:'nowrap',flexShrink:0 }}>🇰🇬 +996</div>
                  <input value={waInput} onChange={e=>setWaInput(e.target.value)} placeholder="+996 700 000 000" type="tel"
                    style={{ flex:1,padding:'10px 12px',borderRadius:10,border:'1.5px solid var(--g)',background:'var(--bg)',fontSize:14,color:'var(--ink)',outline:'none' }} />
                </div>
                <div style={{ display:'flex',gap:8 }}>
                  <button onClick={saveWa} style={{ flex:1,padding:10,borderRadius:50,border:'none',background:'var(--g)',color:'#fff',fontSize:13,fontWeight:800,cursor:'pointer' }}>{t('waSave')}</button>
                  <button onClick={()=>setWaEdit(false)} style={{ flex:1,padding:10,borderRadius:50,border:'1.5px solid var(--bd)',background:'transparent',color:'var(--mu)',fontSize:13,fontWeight:700,cursor:'pointer' }}>{t('sucClose')}</button>
                </div>
              </div>
            ) : (
              <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between' }}>
                <div style={{ display:'flex',alignItems:'center',gap:10 }}>
                  <div style={{ width:38,height:38,borderRadius:'50%',background:'linear-gradient(135deg,#25D366,#128C7E)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18 }}>📱</div>
                  <div>
                    <div style={{ fontSize:13,fontWeight:800 }}>{waNum || '—'}</div>
                    <div style={{ fontSize:11,color:'var(--mu)',marginTop:1 }}>{waNum?'✅ Сакталган':t('waSub')}</div>
                  </div>
                </div>
                <button onClick={()=>{ setWaEdit(true); setWaInput(waNum||'') }} style={{ padding:'7px 14px',borderRadius:50,border:'1.5px solid var(--g)',background:'transparent',color:'var(--g)',fontSize:12,fontWeight:800,cursor:'pointer' }}>
                  {waNum ? t('changeCard') : t('addCard')}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Promo codes */}
        <div style={{ padding:'12px 14px 4px' }}>
          <SecTitle>{t('promoSec')}</SecTitle>
          <div style={{ background:'var(--card)',borderRadius:12,border:'1px solid var(--bd)',overflow:'hidden' }}>
            {[{c:'БЫСТРО10',d:'−10%'},{c:'ЖАНЫ20',d:'−20%'},{c:'БЕКЕР',d:t('freeDelivery')},{c:'FOODASH20',d:'−20%'}].map((p,i,arr)=>(
              <div key={i} style={{ display:'flex',alignItems:'center',gap:10,padding:'11px 13px',borderBottom:i<arr.length-1?'1px solid var(--bd)':'none' }}>
                <div onClick={()=>copyPromo(p.c)} style={{ background:'var(--gl)',color:'#15803d',padding:'5px 11px',borderRadius:7,fontSize:12,fontWeight:900,letterSpacing:.5,cursor:'pointer' }}>{p.c}</div>
                <div style={{ fontSize:12,color:'var(--mu)' }}>{p.d}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Settings */}
        <div style={{ padding:'12px 14px 4px' }}>
          <SecTitle>{t('settingsSec')}</SecTitle>
          {[
            { icon:'📍', bg:'#dcfce7', label:t('myAddr'),    sub:t('addrSub2'),  fn:null },
            { icon:'💳', bg:'#dbeafe', label:t('myCard'),    sub: savedCard ? '•••• '+savedCard.number.slice(-4) : '—', fn:()=>setShowCard(true) },
            { icon:'🎧', bg:'#f0fdf4', label:t('suppItem'),  sub:t('suppSub2'), fn:()=>nav('/chat/support') },
            { icon:'🚪', bg:'#fef2f2', label:t('logout'),    sub:null,          fn:()=>{ logout(); nav('/auth') }, red:true },
          ].map((item,i)=>(
            <div key={i} onClick={item.fn} style={{ background:'var(--card)',borderRadius:12,padding:13,display:'flex',alignItems:'center',gap:11,marginBottom:7,border:`1px solid ${item.red?'rgba(239,68,68,.2)':'var(--bd)'}`,cursor:item.fn?'pointer':'default' }}>
              <div style={{ width:36,height:36,borderRadius:9,background:item.bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:17,flexShrink:0 }}>{item.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13,fontWeight:800,color:item.red?'var(--r)':'var(--ink)' }}>{item.label}</div>
                {item.sub && <div style={{ fontSize:12,color:'var(--mu)',marginTop:2 }}>{item.sub}</div>}
              </div>
              {!item.red && <div style={{ color:'var(--mu)',fontSize:15 }}>›</div>}
            </div>
          ))}
        </div>

        {/* Order history */}
        <div style={{ padding:'12px 14px 4px' }}>
          <SecTitle>{t('orderSec')}</SecTitle>
          {orders.length===0
            ? <div style={{ background:'var(--card)',borderRadius:12,padding:14,fontSize:13,color:'var(--mu)',border:'1px solid var(--bd)' }}>{t('noOrders')}</div>
            : <div style={{ background:'var(--card)',borderRadius:12,border:'1px solid var(--bd)',overflow:'hidden' }}>
                {orders.map((o,i)=>(
                  <div key={i}>
                    <div onClick={()=>setExpandIdx(expandIdx===i?null:i)} style={{ display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 13px',borderBottom:expandIdx!==i&&i<orders.length-1?'1px solid var(--bd)':'none',cursor:'pointer' }}>
                      <div>
                        <div style={{ fontSize:13,fontWeight:800 }}>#{o.num} · {o.items}{t('items')}</div>
                        <div style={{ fontSize:11,color:'var(--mu)',marginTop:2 }}>{o.date}</div>
                      </div>
                      <div style={{ textAlign:'right',display:'flex',flexDirection:'column',alignItems:'flex-end',gap:4 }}>
                        <div style={{ fontSize:13,fontWeight:900,color:'var(--g)' }}>{fmt(o.total)}</div>
                        <div style={{ fontSize:10,padding:'3px 8px',borderRadius:20,fontWeight:800,background:o.status==='done'?'#dcfce7':'#fef3c7',color:o.status==='done'?'#16a34a':'#d97706' }}>
                          {o.status==='done'?t('delivered'):t('inProg')}
                        </div>
                      </div>
                    </div>
                    {expandIdx===i && (
                      <div style={{ background:'var(--bg)',padding:'12px 13px',borderBottom:i<orders.length-1?'1px solid var(--bd)':'none',animation:'fadeUp .2s' }}>
                        {o.summary && <div style={{ fontSize:12,color:'var(--ink2)',lineHeight:1.8,whiteSpace:'pre-line',marginBottom:8 }}>{o.summary}</div>}
                        <div style={{ fontSize:12,color:'var(--mu)',marginBottom:10 }}>📍 {o.zone||'Борбор'} &nbsp;|&nbsp; {payLabel[o.pay]||t('cash')}</div>
                        <div style={{ display:'flex',gap:8 }}>
                          {o.status==='done' && <button onClick={()=>setShowRating(true)} style={{ flex:1,padding:'8px 0',borderRadius:50,border:'none',background:'#facc15',color:'#1a1a1a',fontSize:12,fontWeight:800,cursor:'pointer' }}>⭐ {t('ratingTitle')}</button>}
                          <button onClick={()=>sendWaOrder(o)} style={{ flex:1,padding:'8px 0',borderRadius:50,border:'none',background:'#25D366',color:'#fff',fontSize:12,fontWeight:800,cursor:'pointer' }}>📱 WhatsApp</button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
          }
        </div>

        {/* Favorites */}
        {favFoods.length > 0 && (
          <div style={{ padding:'12px 14px 4px' }}>
            <SecTitle>{t('favTitle')}</SecTitle>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
              {favFoods.map(f=><FoodCard key={f.id} food={f}/>)}
            </div>
          </div>
        )}
        <div style={{ height:20 }} />
      </div>

      <CardModal   open={showCard}   onClose={()=>setShowCard(false)} />
      <RatingModal open={showRating} onClose={()=>setShowRating(false)} />
    </div>
  )
}

const SecTitle = ({children}) => <div style={{ fontSize:11,fontWeight:800,color:'var(--mu)',textTransform:'uppercase',letterSpacing:.4,marginBottom:8 }}>{children}</div>
