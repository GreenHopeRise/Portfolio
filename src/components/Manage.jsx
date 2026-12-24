import { useEffect, useRef, useState } from 'react'

// Demo only: data and password stay in this browser. Use a real backend for production.
const FIELDS = [['title', 'Project title'], ['category', 'Category'], ['desc', 'Short description'], ['problem', 'The problem'], ['changed', 'What I changed'], ['outcome', 'Outcome (real results only)'], ['tech', 'Tech used'], ['live', 'Live website link']]
const read = f => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(f) })

export default function Manage({ list, setList, onClose }) {
  const ref = useRef(null)
  const [authed, setAuthed] = useState(false)
  const [edit, setEdit] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => { if (!ref.current.open) ref.current.showModal() }, [])

  const save = next => {
    try { localStorage.setItem('pf-projects', JSON.stringify(next)) } catch { setError('Couldn’t save. The image may be too large.'); return false }
    setList(next); setError(''); return true
  }
  const login = e => {
    e.preventDefault()
    const v = e.target.pw.value, saved = localStorage.getItem('pf-pass')
    if (saved && JSON.parse(saved) !== v) return setError('That password doesn’t match.')
    localStorage.setItem('pf-pass', JSON.stringify(v)); setError(''); setAuthed(true)
  }
  const submit = async e => {
    e.preventDefault()
    const pub = e.nativeEvent.submitter.value === 'pub'
    const item = { ...list[edit], pub }
    for (const [k, v] of new FormData(e.target)) {
      if (typeof v === 'string') item[k] = v
      else if (v.size) item[k] = await read(v)
    }
    const next = [...list]
    next[edit < 0 ? next.length : edit] = item
    if (save(next)) setEdit(null)
  }

  return (
    <dialog ref={ref} onClose={onClose}>
      <button onClick={() => ref.current.close()}>Close</button>
      <h2>Project management</h2>
      {!authed ? (
        <form onSubmit={login}><input type="password" name="pw" required minLength={4} placeholder="Password" /><button className="pri">Continue</button></form>
      ) : edit === null ? (
        <>
          {list.map((p, i) => (
            <div className="row" key={i} style={{ margin: '10px 0' }}>
              <span style={{ flex: 1 }}>{p.title} ({p.pub ? 'Published' : 'Draft'})</span>
              <button onClick={() => setEdit(i)}>Edit</button>
              <button onClick={() => save(list.map((x, j) => (j === i ? { ...x, pub: !x.pub } : x)))}>{p.pub ? 'Unpublish' : 'Publish'}</button>
              <button onClick={e => { if (e.target.dataset.sure) save(list.filter((_, j) => j !== i)); else { e.target.dataset.sure = 1; e.target.textContent = 'Confirm delete' } }}>Delete</button>
            </div>
          ))}
          <button className="pri" onClick={() => setEdit(-1)}>New project</button>
        </>
      ) : (
        <form onSubmit={submit}>
          {FIELDS.map(([k, label]) => <label key={k}>{label}<input name={k} defaultValue={list[edit]?.[k]} required={k === 'title'} /></label>)}
          <label>Main screenshot<input type="file" name="image" accept="image/*" /></label>
          <label>Before screenshot<input type="file" name="before" accept="image/*" /></label>
          <div className="row"><button value="draft">Save draft</button><button className="pri" value="pub">Publish</button></div>
        </form>
      )}
      <p>{error}</p>
    </dialog>
  )
}
