import { useEffect } from 'react'

// reveal on scroll, journey progress line and card spotlight
export default function useEffects() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { rootMargin: '0px 0px -12% 0px' })
    document.querySelectorAll('.r').forEach(x => io.observe(x))
    const scroll = () => {
      const j = document.getElementById('journey')
      if (!j) return
      const r = j.getBoundingClientRect(), line = innerHeight * 0.75
      j.style.setProperty('--done', Math.max(0, Math.min(1, (line - r.top) / r.height)) * 100 + '%')
      j.querySelectorAll('li').forEach(li => li.classList.toggle('on', li.getBoundingClientRect().top < line))
    }
    const move = e => {
      const c = e.target.closest?.('.card, .work article')
      if (!c) return
      const r = c.getBoundingClientRect()
      c.style.setProperty('--x', e.clientX - r.left + 'px')
      c.style.setProperty('--y', e.clientY - r.top + 'px')
    }
    addEventListener('scroll', scroll, { passive: true })
    addEventListener('resize', scroll)
    document.addEventListener('pointermove', move)
    scroll()
    return () => {
      io.disconnect()
      removeEventListener('scroll', scroll)
      removeEventListener('resize', scroll)
      document.removeEventListener('pointermove', move)
    }
  }, [])
}
