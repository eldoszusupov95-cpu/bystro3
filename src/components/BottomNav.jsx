import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

export default function BottomNav() {
  const nav = useNavigate()
  const loc = useLocation()
  const { t, cartCount } = useApp()

  const tabs = [
    { path: '/',        icon: '🏠', key: 'navHome' },
    { path: '/cart',    icon: '🛒', key: 'navCart', badge: cartCount },
    { path: '/chat',    icon: '💬', key: 'navChat' },
    { path: '/profile', icon: '👤', key: 'navProf' },
  ]

  return (
    <div style={{
      /* flex item — НЕ absolute */
      flexShrink: 0,
      height: 60,
      background: 'var(--card)',
      borderTop: '1px solid var(--bd)',
      display: 'flex',
      zIndex: 50,
    }}>
      {tabs.map(tab => {
        const active = loc.pathname === tab.path
        return (
          <button
            key={tab.path}
            onClick={() => nav(tab.path)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              color: active ? 'var(--g)' : 'var(--mu)',
              transition: 'color .18s',
            }}
          >
            <span style={{ fontSize: 22, lineHeight: 1, position: 'relative', display: 'inline-block' }}>
              {tab.icon}
              {tab.badge > 0 && (
                <span style={{
                  position: 'absolute',
                  top: -4, right: -9,
                  background: '#EF4444',
                  color: '#fff',
                  minWidth: 17, height: 17,
                  borderRadius: 9,
                  fontSize: 9, fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 3px',
                  border: '2px solid var(--card)',
                }}>
                  {tab.badge > 9 ? '9+' : tab.badge}
                </span>
              )}
            </span>
            <span style={{ fontSize: 10, fontWeight: 700 }}>{t(tab.key)}</span>
          </button>
        )
      })}
    </div>
  )
}
