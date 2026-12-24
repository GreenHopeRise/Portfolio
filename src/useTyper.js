import { useEffect, useState } from 'react'

export default function useTyper(words) {
  const [s, set] = useState({ w: 0, n: words[0].length, d: 1 })
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const full = s.d > 0 && s.n >= words[s.w].length // hold the finished word
    const t = setTimeout(() => set(({ w, n, d }) => {
      if (d < 0 && n <= 0) return { w: (w + 1) % words.length, n: 1, d: 1 }
      if (d > 0 && n >= words[w].length) return { w, n: n - 1, d: -1 }
      return { w, n: n + d, d }
    }), full ? 2500 : s.d < 0 ? 90 : 170)
    return () => clearTimeout(t)
  }, [s, words])
  return words[s.w].slice(0, s.n)
}
