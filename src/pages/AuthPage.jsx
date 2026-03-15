import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

export default function AuthPage() {
  const nav = useNavigate()
  const { doLogin, doRegister, loginUser, toast, t } = useApp()
  const [tab, setTab] = useState('l')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  const [lEmail, setLEmail] = useState('')
  const [lPass,  setLPass]  = useState('')
  const [rName,  setRName]  = useState('')
  const [rPhone, setRPhone] = useState('')
  const [rEmail, setREmail] = useState('')
  const [rPass,  setRPass]  = useState('')

  async function handleLogin(e) {
    e.preventDefault()
    setErr('')
    if (!lEmail) { setErr(t('errEmail')); return }
    if (!lPass)  { setErr(t('errPass'));  return }
    setLoading(true)
    try {
      await doLogin(lEmail, lPass)
      nav('/')
    } catch {
      setErr(t('errAuth'))
    }
    setLoading(false)
  }

  async function handleReg(e) {
    e.preventDefault()
    setErr('')
    if (!rName)                { setErr(t('errName'));     return }
    if (!rEmail.includes('@')) { setErr(t('errEmailFmt')); return }
    if (rPass.length < 6)      { setErr(t('errPassLen'));  return }
    setLoading(true)
    try {
      await doRegister(rName, rPhone, rEmail, rPass)
      nav('/')
    } catch {
      setErr(t('errReg'))
    }
    setLoading(false)
  }

  function demo() {
    loginUser({ name:'Элдос', email:'eldoszusupov95@gmail.com', phone:'+996 509 134 424', avatar:`https://api.dicebear.com/7.x/initials/svg?seed=Элдос`, id:'demo' })
    toast('👋 Кош келдиңиз, Элдос!')
    nav('/')
  }

  const inputStyle = (hasErr) => ({
    width:'100%', padding:'11px 12px 11px 38px', borderRadius:10,
    border:`1.5px solid ${hasErr ? 'var(--r)' : 'var(--bd)'}`,
    background:'var(--bg)', fontSize:14, color:'var(--ink)',
    outline:'none', marginBottom:10, transition:'border-color .18s',
  })

  const Iw = ({ icon, children }) => (
    <div style={{ position:'relative' }}>
      <span style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', fontSize:14, pointerEvents:'none', marginTop:-5 }}>{icon}</span>
      {children}
    </div>
  )

  return (
    <div style={{ width:'100%', height:'100%', background:'linear-gradient(160deg,#16A34A,#15803D 45%,#14532D)', display:'flex', alignItems:'center', justifyContent:'center', padding:20 }}>
      <div style={{ background:'var(--card)', borderRadius:28, padding:'26px 22px', width:'100%', maxWidth:360, boxShadow:'0 24px 60px rgba(0,0,0,.28)', animation:'popIn .5s cubic-bezier(.34,1.56,.64,1)' }}>

        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:4 }}>
          <div style={{ fontSize:28, fontWeight:900, color:'var(--g)' }}>{t('appName')}</div>
          <div style={{ fontSize:12, color:'var(--mu)', marginTop:2 }}>{t('appTag')}</div>
        </div>

        {/* Tabs */}
        <div style={{ display:'flex', background:'var(--bg)', borderRadius:50, padding:3, margin:'17px 0 14px', gap:3 }}>
          {[['l', t('login')], ['r', t('register')]].map(([id, label]) => (
            <button key={id} onClick={() => { setTab(id); setErr('') }} style={{
              flex:1, padding:9, border:'none', cursor:'pointer', borderRadius:50,
              fontSize:13, fontWeight:800, transition:'all .2s',
              background: tab === id ? 'var(--g)' : 'transparent',
              color: tab === id ? '#fff' : 'var(--mu)',
              boxShadow: tab === id ? '0 3px 10px rgba(22,163,74,.4)' : 'none',
            }}>{label}</button>
          ))}
        </div>

        {err && <div style={{ fontSize:12, color:'var(--r)', marginBottom:8, textAlign:'center' }}>{err}</div>}

        {/* Login */}
        {tab === 'l' && (
          <form onSubmit={handleLogin}>
            <Iw icon="📧">
              <input value={lEmail} onChange={e=>setLEmail(e.target.value)} type="email" placeholder={t('emailPh')} style={inputStyle(false)}
                onFocus={e=>e.target.style.borderColor='var(--g)'} onBlur={e=>e.target.style.borderColor='var(--bd)'} />
            </Iw>
            <Iw icon="🔒">
              <input value={lPass} onChange={e=>setLPass(e.target.value)} type="password" placeholder={t('passPh')} style={inputStyle(false)}
                onFocus={e=>e.target.style.borderColor='var(--g)'} onBlur={e=>e.target.style.borderColor='var(--bd)'} />
            </Iw>
            <button type="submit" disabled={loading} style={btnGreen}>
              {loading ? '⏳ ' + t('waiting') : t('loginBtn')}
            </button>
            <button type="button" onClick={demo} style={btnOutline}>{t('demoBtn')}</button>
          </form>
        )}

        {/* Register */}
        {tab === 'r' && (
          <form onSubmit={handleReg}>
            <Iw icon="👤">
              <input value={rName} onChange={e=>setRName(e.target.value)} type="text" placeholder={t('namePh')} style={inputStyle(false)}
                onFocus={e=>e.target.style.borderColor='var(--g)'} onBlur={e=>e.target.style.borderColor='var(--bd)'} />
            </Iw>
            <div style={{ display:'flex', gap:8, marginBottom:0 }}>
              <div style={{ background:'var(--bg)', border:'1.5px solid var(--bd)', borderRadius:10, padding:'10px 11px', fontSize:12, fontWeight:700, display:'flex', alignItems:'center', gap:4, marginBottom:10, height:44, flexShrink:0 }}>🇰🇬 +996</div>
              <Iw icon="📱">
                <input value={rPhone} onChange={e=>setRPhone(e.target.value)} type="tel" placeholder={t('phonePh')} style={{ ...inputStyle(false), flex:1 }}
                  onFocus={e=>e.target.style.borderColor='var(--g)'} onBlur={e=>e.target.style.borderColor='var(--bd)'} />
              </Iw>
            </div>
            <Iw icon="📧">
              <input value={rEmail} onChange={e=>setREmail(e.target.value)} type="email" placeholder={t('emailOpt')} style={inputStyle(false)}
                onFocus={e=>e.target.style.borderColor='var(--g)'} onBlur={e=>e.target.style.borderColor='var(--bd)'} />
            </Iw>
            <Iw icon="🔒">
              <input value={rPass} onChange={e=>setRPass(e.target.value)} type="password" placeholder={t('passPh') + ' (мин. 6)'} style={inputStyle(false)}
                onFocus={e=>e.target.style.borderColor='var(--g)'} onBlur={e=>e.target.style.borderColor='var(--bd)'} />
            </Iw>
            <button type="submit" disabled={loading} style={btnGreen}>
              {loading ? '⏳ ' + t('waiting') : t('regBtn')}
            </button>
          </form>
        )}

        <div style={{ textAlign:'center', fontSize:11, color:'var(--mu)', marginTop:12 }}>
          {t('agreeWith')} <a href="#!" style={{ color:'var(--g)' }}>{t('terms')}</a> {t('agreeLink')}
        </div>
      </div>
    </div>
  )
}

const btnGreen  = { width:'100%', padding:13, borderRadius:50, border:'none', background:'var(--g)', color:'#fff', fontSize:15, fontWeight:800, cursor:'pointer', marginTop:2, transition:'all .18s' }
const btnOutline = { width:'100%', padding:12, borderRadius:50, border:'1.5px solid var(--g)', background:'transparent', color:'var(--g)', fontSize:14, fontWeight:700, cursor:'pointer', marginTop:8 }
