import { imageOf } from '../projects'

export default function Art({ p }) {
  const src = imageOf(p)
  return <div className="shot">{src ? <img src={src} alt={p.title} /> : <div className="mock"><strong>{p.head || p.title}</strong></div>}</div>
}
