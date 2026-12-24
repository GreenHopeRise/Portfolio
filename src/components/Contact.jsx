import { useState } from 'react'
const EMAIL = 'khalidanwarantur96@gmail.com'

export default function Contact() {
  const [msg, setMsg] = useState(null)
  const submit = e => { e.preventDefault(); setMsg(Object.fromEntries(new FormData(e.target))) }
  return (
<section id="contact" className="r"><div className="cta"><h2>Ready to give your business a better website?</h2><p>Tell me a little about your business and what you’d like to improve.</p><form id="form" onSubmit={submit}><input name="n" placeholder="Your name" required /><input name="b" placeholder="Business name and type" required /><textarea name="m" rows="3" placeholder="What would you like to improve?" required></textarea><button className="pri">Prepare my message</button></form>{msg && <div className="row social"><a className="btn" href={"mailto:" + EMAIL + "?subject=" + encodeURIComponent("Website enquiry: " + msg.b) + "&body=" + encodeURIComponent(msg.m + "\n\n" + msg.n)}>Send by email</a><a className="btn" target="_blank" rel="noopener" href={"https://wa.me/8801603540720?text=" + encodeURIComponent(msg.n + " (" + msg.b + "): " + msg.m)}>Send on WhatsApp</a></div>}<div className="row social"><a className="btn" href="https://wa.me/8801603540720" target="_blank" rel="noopener">WhatsApp</a><a className="btn" href="mailto:khalidanwarantur96@gmail.com" target="_blank" rel="noopener">Email</a><a className="btn" href="https://www.instagram.com/khalidanwaranturantur/" target="_blank" rel="noopener">Instagram</a><a className="btn" href="https://www.linkedin.com/in/khalid-anwar-17961a3a0/" target="_blank" rel="noopener">LinkedIn</a><a className="btn" href="https://www.facebook.com/ka.antur.54" target="_blank" rel="noopener">Facebook</a></div></div></section>
  )
}
