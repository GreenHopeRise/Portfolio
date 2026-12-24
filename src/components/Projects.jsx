import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Art from './Art'

export default function Projects({ list }) {
  const [all, setAll] = useState(false)
  const [open, setOpen] = useState(null)
  const grid = useRef(null), dialog = useRef(null)
  const shown = list.filter(p => p.pub)

  useLayoutEffect(() => {
    const fit = () => {
      const g = grid.current, a = g.children
      ;[...a].forEach((x, i) => (x.inert = !all && i > 1))
      g.style.maxHeight = a.length < 3 ? 'none' : all ? g.scrollHeight + 200 + 'px' : a[2].offsetTop - a[0].offsetTop + 230 + 'px'
    }
    fit()
    addEventListener('resize', fit)
    return () => removeEventListener('resize', fit)
  }, [all, list])

  useEffect(() => { if (open && !dialog.current.open) dialog.current.showModal() }, [open])

  const block = (h, t) => t && <><h3>{h}</h3><p style={{ whiteSpace: 'pre-line' }}>{t}</p></>

  return (
    <>
      <section id="work" className="r">
        <h2>Selected work</h2>
        <p>Websites designed around what local customers need to see.</p>
        <div ref={grid} id="projects" className={all ? 'grid work all' : 'grid work'}>
          {shown.map((p, i) => (
            <article key={p.title + i} onClick={() => setOpen(p)}>
              <Art p={p} /><h3>{p.title}</h3><p>{p.desc}</p><p><small>{p.category}</small></p><button>View case study</button>
            </article>
          ))}
        </div>
        {shown.length > 2 && <p style={{ marginTop: 28 }}><button className="pri" id="more" onClick={() => setAll(!all)}>{all ? 'Show less' : 'See more work'}</button></p>}
      </section>

      <section className="r">
        <h2>Recent projects</h2>
        <p>A quick look at the latest work. Concept projects are labelled as concepts.</p>
        <div id="recent" className={all ? 'list all' : 'list'}>
          {shown.map((p, i) => <div key={p.title + i}><h3>{p.title}</h3><p>{p.desc} <small>({p.category})</small></p></div>)}
        </div>
      </section>

      {open && (
        <dialog ref={dialog} onClose={() => setOpen(null)}>
          <button onClick={() => dialog.current.close()}>Close</button>
          <Art p={open} /><h2>{open.title}</h2><p>{open.desc}</p>
          {block('The problem', open.problem)}{block('What I changed', open.changed)}
          {open.before && <><h3>Before</h3><img src={open.before} alt="Before" /></>}
          {block('The outcome', open.outcome)}{block('Built with', open.tech)}
          {/^https?:\/\//.test(open.live) && <p><a className="btn pri" href={open.live} target="_blank" rel="noopener">Visit website</a></p>}
        </dialog>
      )}
    </>
  )
}
