import { useState } from 'react'
import useTyper from '../useTyper'
const NAMES = ['Khalid','Anwar']

export default function Nav() {
  const [open, setOpen] = useState(false)
  const name = useTyper(NAMES)
  const toggle = () => { const r = document.documentElement; r.dataset.mode = r.dataset.mode === 'dark' ? 'light' : 'dark' }
  return (
<nav><div className="w"><b className="brand" aria-label="Khalid">&lt;<span>{name}</span><i>|</i> /&gt;</b><div id="links" className={open ? "open" : ""} onClick={() => setOpen(false)}><a href="#work">Work</a><a href="#services">Services</a><a href="#process">Process</a><a href="#about">About</a><a className="btn pri" href="#contact">Let’s talk</a></div><button id="theme" onClick={toggle} aria-label="Switch light or dark theme"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor"/></svg></button><button id="menu" onClick={() => setOpen(!open)} aria-label="Menu"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div></nav>
  )
}
