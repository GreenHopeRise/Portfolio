export default function Footer({ onManage }) {
  return (
<footer><div className="w"><b>Khalid</b><p>Building modern websites for ambitious local businesses.</p><div className="row social"><a className="btn" href="https://wa.me/8801603540720" target="_blank" rel="noopener">WhatsApp</a><a className="btn" href="mailto:khalidanwarantur96@gmail.com" target="_blank" rel="noopener">Email</a><a className="btn" href="https://www.instagram.com/khalidanwaranturantur/" target="_blank" rel="noopener">Instagram</a><a className="btn" href="https://www.linkedin.com/in/khalid-anwar-17961a3a0/" target="_blank" rel="noopener">LinkedIn</a><a className="btn" href="https://www.facebook.com/ka.antur.54" target="_blank" rel="noopener">Facebook</a></div><p><button id="manage" onClick={onManage} style={{"fontSize":"12px","padding":"4px 10px","marginTop":"12px"}}>Manage</button></p></div></footer>
  )
}
