import { useState } from 'react'
import useTyper from '../useTyper'
const WORDS = ['local businesses','dental clinics','auto repair shops','roofing companies','salons and gyms']

export default function Hero() {
  const [p, setP] = useState(10)
  const word = useTyper(WORDS)
  return (
<section className="hero"><div><h1>Modern websites that help<span className="rot">{word}</span>grow.</h1><p>Your next customer is checking you out on their phone. I build a website that earns their trust and makes it easy to call or book.</p><div className="row"><a className="btn pri" href="#contact">Get a custom quote</a><a className="btn" href="#work">View my work</a></div></div>
<div className="stage"><div className="wrap"><span className="float" style={{"top":"-18px","right":"-4px"}}><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>Easy to call</span><span className="float" style={{"bottom":"16px","left":"-10px","animationDelay":"-2.5s"}}><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18M8 15l3 3 5-5"/></svg>Clear booking button</span>
<div className="screen" id="screen" style={{"--p": p + "%"}}><img className="done" alt="Finished dental clinic website concept" src="/img/dental-clinic-website.jpg" /><div className="mock sketch"><small>Business name</small><strong>Headline goes here</strong><i style={{"height":"34px","width":"40%"}}></i><div className="tri"><i></i><i></i><i></i></div></div></div>
</div><input type="range" id="slide" value={p} onChange={e => setP(e.target.value)} aria-label="Slide from sketch to finished website" /><p style={{"margin":"0","fontSize":"14px"}}>Drag to turn a rough sketch into a finished site.</p></div></section>
  )
}
