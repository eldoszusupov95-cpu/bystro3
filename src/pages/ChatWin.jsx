import React, { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { FOODS } from '../data/foods.jsx'

const CFG = {
  ai:      { av:'🤖', color:'linear-gradient(135deg,#7c3aed,#4f46e5)', nk:'aiName' },
  rider:   { av:'🛵', color:'linear-gradient(135deg,#16a34a,#15803d)', nk:'riderName' },
  support: { av:'🎧', color:'linear-gradient(135deg,#3b82f6,#1d4ed8)', nk:'suppName' },
}

export default function ChatWin() {
  const nav   = useNavigate()
  const { mode = 'ai' } = useParams()
  const { t, cart, user, lang } = useApp()
  const cfg = CFG[mode] || CFG.ai

  const [msgs,    setMsgs]    = useState([])
  const [input,   setInput]   = useState('')
  const [loading, setLoading] = useState(false)
  const endRef = useRef(null)

  function now() { return new Date().toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'}) }

  useEffect(() => {
    const greetKeys = { ai:'greetAI', rider:'greetRider', support:'greetSupport' }
    setMsgs([{ role:'bot', text: t(greetKeys[mode] || 'greetAI'), time: now() }])
  }, [mode]) // eslint-disable-line

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:'smooth' }) }, [msgs])

  function cartCtx() {
    const ks = Object.keys(cart)
    if (!ks.length) return t('ctxEmpty')
    const items = ks.map(id=>{ const f=FOODS.find(x=>x.id===+id); return f?`${f.name}×${cart[id]}`:'' }).join(', ')
    const total = ks.reduce((s,id)=>{ const f=FOODS.find(x=>x.id===+id); return s+(f?f.p*cart[id]:0) },0)
    return (lang==='ky'?'Себетте: ':'В корзине: ') + items + `. Жалпы: ${total} сом.`
  }

  async function send(msg) {
    if (!msg.trim() || loading) return
    setInput('')
    setMsgs(p=>[...p,{ role:'user', text:msg, time:now() }])
    setLoading(true)

    if (mode !== 'ai') {
      const arr = t(mode==='rider' ? 'riderArr' : 'suppArr')
      const reply = Array.isArray(arr) ? arr[Math.floor(Math.random()*arr.length)] : '...'
      setTimeout(()=>{ setMsgs(p=>[...p,{role:'bot',text:reply,time:now()}]); setLoading(false) }, 1200)
      return
    }

    const preview = FOODS.slice(0,15).map(f=>`${f.e}${f.name}(${f.p}сом)`).join(' ')
    const sysLang = lang==='ky'
      ? 'Кыргызча кыска жана достук маанайда жооп бер. Эмодзи колдон. 3-4 сүйлөм.'
      : 'Отвечай кратко на русском. Используй эмодзи. 3-4 предложения.'
    const system = `Быстро — доставка еды Бишкек. ${sysLang}\nМеню: ${preview}.\nЗоны: Борбор 100сом, Юг 120, Восток 150, Запад 130. >5кг +50.\nПромокоды: БЫСТРО10(-10%), ЖАНЫ20(-20%), БЕКЕР(бесплатно).\n${cartCtx()}\nПользователь: ${user?.name||'Гость'}.`

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages',{
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({ model:'claude-sonnet-4-20250514', max_tokens:500, system, messages:[{role:'user',content:msg}] })
      })
      const data = await res.json()
      const text = data.content?.[0]?.text || (lang==='ky'?'Кечиресиз...':'Извините...')
      setMsgs(p=>[...p,{role:'bot',text,time:now()}])
    } catch {
      setMsgs(p=>[...p,{role:'bot',text:lang==='ky'?'😔 Байланыш катасы.':'😔 Ошибка соединения.',time:now()}])
    }
    setLoading(false)
  }

  const qs = [t('q1'),t('q2'),t('q3'),t('q4'),t('q5'),t('q6')]

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--bg)' }}>
      {/* Topbar */}
      <div style={{ background:'var(--card)', padding:'11px 15px', display:'flex', alignItems:'center', gap:9, borderBottom:'1px solid var(--bd)', flexShrink:0 }}>
        <button onClick={()=>nav('/chat')} style={backBtn}>←</button>
        <div style={{ width:34, height:34, borderRadius:'50%', background:cfg.color, display:'flex', alignItems:'center', justifyContent:'center', fontSize:15, position:'relative', flexShrink:0 }}>
          {cfg.av}
          <div style={{ position:'absolute', bottom:1, right:1, width:9, height:9, borderRadius:'50%', background:'var(--g)', border:'2px solid var(--card)' }} />
        </div>
        <div>
          <div style={{ fontSize:15, fontWeight:800, lineHeight:1 }}>{t(cfg.nk)}</div>
          <div style={{ fontSize:11, color:'var(--g)', marginTop:2 }}>● {lang==='ky'?'Онлайн':'Онлайн'}</div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex:1, overflowY:'auto', padding:'13px 14px', display:'flex', flexDirection:'column', gap:9 }}>
        {msgs.map((m,i)=>(
          <div key={i} style={{ maxWidth:'82%', alignSelf: m.role==='user'?'flex-end':'flex-start', animation:'fadeUp .25s ease' }}>
            <div style={{ padding:'10px 13px', borderRadius:18, fontSize:13, lineHeight:1.6,
              borderBottomLeftRadius: m.role==='bot'?4:18,
              borderBottomRightRadius: m.role==='user'?4:18,
              background: m.role==='user'?'var(--g)':'var(--card)',
              color: m.role==='user'?'#fff':'var(--ink)',
              border: m.role==='bot'?'1px solid var(--bd)':'none',
            }} dangerouslySetInnerHTML={{__html:m.text.replace(/\n/g,'<br/>')}} />
            <div style={{ fontSize:10, color:'var(--mu)', marginTop:3, padding:'0 3px', textAlign: m.role==='user'?'right':'left' }}>{m.time}</div>
          </div>
        ))}
        {loading && (
          <div style={{ alignSelf:'flex-start' }}>
            <div style={{ display:'flex', gap:4, padding:'11px 15px', background:'var(--card)', borderRadius:18, borderBottomLeftRadius:4, border:'1px solid var(--bd)' }}>
              {[0,1,2].map(i=><span key={i} style={{ width:7, height:7, borderRadius:'50%', background:'var(--mu)', display:'inline-block', animation:`pulse ${1.2+i*.2}s ease-in-out infinite`, opacity:.5 }}/>)}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Quick buttons */}
      {mode === 'ai' && (
        <div style={{ padding:'8px 14px', display:'flex', gap:6, overflowX:'auto', borderTop:'1px solid var(--bd)', scrollbarWidth:'none' }}>
          {qs.map((q,i)=>(
            <div key={i} onClick={()=>send(q)} style={{ padding:'6px 11px', borderRadius:50, background:'var(--gl)', border:'1px solid #bbf7d0', fontSize:12, cursor:'pointer', color:'#15803d', whiteSpace:'nowrap', fontWeight:600, flexShrink:0 }}>{q}</div>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ padding:'10px 13px', borderTop:'1px solid var(--bd)', display:'flex', gap:7, background:'var(--card)', flexShrink:0 }}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send(input)}
          placeholder={t('chatPh')}
          style={{ flex:1, padding:'10px 13px', borderRadius:50, border:'1.5px solid var(--bd)', background:'var(--bg)', fontSize:13, color:'var(--ink)', outline:'none' }}
          onFocus={e=>e.target.style.borderColor='var(--g)'} onBlur={e=>e.target.style.borderColor='var(--bd)'} />
        <button onClick={()=>send(input)} disabled={loading||!input.trim()} style={{ width:36, height:36, borderRadius:'50%', background:'var(--g)', color:'#fff', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, flexShrink:0, opacity: (loading || !input.trim()) ? .5 : 1 }}>➤</button>
      </div>
    </div>
  )
}
const backBtn = { width:34, height:34, borderRadius:'50%', border:'1.5px solid var(--bd)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', fontSize:17, flexShrink:0, background:'var(--bg)', color:'var(--ink)' }
