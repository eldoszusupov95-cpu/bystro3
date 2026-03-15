import { useState, useEffect, useRef } from 'react'

export default function useFlashTimer(ms = 7200000) {
  const end = useRef(Date.now() + ms)
  const [display, setDisplay] = useState('02:00:00')
  useEffect(() => {
    const tick = () => {
      const left = Math.max(0, end.current - Date.now())
      const h = String(Math.floor(left/3600000)).padStart(2,'0')
      const m = String(Math.floor(left%3600000/60000)).padStart(2,'0')
      const s = String(Math.floor(left%60000/1000)).padStart(2,'0')
      setDisplay(`${h}:${m}:${s}`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return display
}
