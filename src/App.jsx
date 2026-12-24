import { useState } from 'react'
import Hero from './components/Hero'
import CodeWindow from './components/CodeWindow'
import StripSection from './components/StripSection'
import YourWebsiteShouldSection from './components/YourWebsiteShouldSection'
import Projects from './components/Projects'
import MoreThanJustSection from './components/MoreThanJustSection'
import WebsitesForBusinessesSection from './components/WebsitesForBusinessesSection'
import WhyWorkWithSection from './components/WhyWorkWithSection'
import FromYourIdeaSection from './components/FromYourIdeaSection'
import TheTechnologyBehindSection from './components/TheTechnologyBehindSection'
import WhatClientsSaySection from './components/WhatClientsSaySection'
import QuestionsBusinessOwnersSection from './components/QuestionsBusinessOwnersSection'
import EveryBusinessIsSection from './components/EveryBusinessIsSection'
import HiIMSection from './components/HiIMSection'
import Contact from './components/Contact'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Manage from './components/Manage'
import useEffects from './useEffects'
import { DEFAULTS } from './projects'

const load = () => { try { return JSON.parse(localStorage.getItem('pf-projects')) || DEFAULTS } catch { return DEFAULTS } }

export default function App() {
  const [list, setList] = useState(load)
  const [manage, setManage] = useState(false)
  useEffects()
  return (
    <>
      <Nav />
      <main className="w">
        <Hero />
        <CodeWindow />
        <StripSection />
        <YourWebsiteShouldSection />
        <Projects list={list} />
        <MoreThanJustSection />
        <WebsitesForBusinessesSection />
        <WhyWorkWithSection />
        <FromYourIdeaSection />
        <TheTechnologyBehindSection />
        <WhatClientsSaySection />
        <QuestionsBusinessOwnersSection />
        <EveryBusinessIsSection />
        <HiIMSection />
        <Contact />
      </main>
      <Footer onManage={() => setManage(true)} />
      {manage && <Manage list={list} setList={setList} onClose={() => setManage(false)} />}
    </>
  )
}
