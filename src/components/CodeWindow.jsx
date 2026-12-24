import { useEffect, useState } from 'react'
const CODE = `const yourWebsite = {
  mobile: "looks great on any phone",
  contact: "one tap to call",
  booking: "clear and easy",
  design: "built around your customers"
};
launch(yourWebsite);`

export default function CodeWindow() {
  const [n, setN] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setN(n < CODE.length ? n + 1 : 0), n < CODE.length ? 65 : 5000)
    return () => clearTimeout(t)
  }, [n])
  return (
    <div className="code" aria-hidden="true"><div><s /><s /><s /> your-website.js</div><pre id="code">{CODE.slice(0, n)}</pre></div>
  )
}
