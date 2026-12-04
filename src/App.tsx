import { useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowRight, Atom, Bell, BookOpen, Check,
  ChevronDown, CircleHelp, Clock3, ExternalLink, FileSearch, Filter,
  Globe2, LayoutDashboard, Link2, Menu, MessageSquareText, Search,
  ShieldCheck, Sparkles, TrendingUp, X
} from 'lucide-react'

type Claim = {
  id: string
  category: string
  status: 'Supported' | 'Mixed evidence' | 'Unverified'
  title: string
  source: string
  time: string
  score: number
}

const claims: Claim[] = [
  { id: 'CG-0248', category: 'Economy', status: 'Mixed evidence', title: 'Iran’s oil exports reached a record high this year.', source: '4 sources · 2 supporting, 2 challenging', time: '12 min ago', score: 68 },
  { id: 'CG-0247', category: 'Science', status: 'Supported', title: 'The global average temperature has increased since pre-industrial times.', source: '6 sources · 5 supporting, 1 contextual', time: '38 min ago', score: 94 },
  { id: 'CG-0246', category: 'Society', status: 'Unverified', title: 'A new policy will change university admission rules next year.', source: '2 sources · primary evidence missing', time: '1 hr ago', score: 32 },
  { id: 'CG-0245', category: 'Technology', status: 'Supported', title: 'Open-source language models can run locally on consumer hardware.', source: '5 sources · technical documentation', time: '3 hrs ago', score: 89 },
]

const statusClass = (status: Claim['status']) => status === 'Supported' ? 'supported' : status === 'Mixed evidence' ? 'mixed' : 'unverified'

export default function App() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All claims')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const filtered = claims.filter(c => (filter === 'All claims' || c.status === filter) && c.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
        <div className="brand"><div className="brand-mark"><ShieldCheck size={21}/></div><span>claim<span className="brand-light">graph</span><sup>beta</sup></span><button className="mobile-close" onClick={() => setMobileMenu(false)}><X size={18}/></button></div>
        <div className="workspace-label">WORKSPACE <ChevronDown size={13}/></div>
        <nav>
          <a className="nav-item active"><LayoutDashboard size={17}/> Overview</a>
          <a className="nav-item"><FileSearch size={17}/> Claim explorer <span className="nav-count">24</span></a>
          <a className="nav-item"><Link2 size={17}/> Evidence graph</a>
          <a className="nav-item"><BookOpen size={17}/> Source library</a>
        </nav>
        <div className="sidebar-divider"/>
        <div className="workspace-label">YOUR RESEARCH</div>
        <a className="nav-item"><Clock3 size={17}/> Recent analyses</a>
        <a className="nav-item"><Activity size={17}/> Watchlist</a>
        <div className="sidebar-bottom">
          <div className="status-card"><div className="status-dot"/><div><strong>Research engine</strong><small>Demo environment</small></div><span className="demo-tag">MOCK</span></div>
          <div className="profile"><div className="avatar">K</div><div><strong>Kian</strong><small>Researcher</small></div><ChevronDown size={15} className="profile-chevron"/></div>
        </div>
      </aside>

      {mobileMenu && <button className="mobile-overlay" onClick={() => setMobileMenu(false)} aria-label="Close menu"/>}
      <main className="main-content">
        <header className="topbar"><button className="mobile-menu-btn" onClick={() => setMobileMenu(true)}><Menu size={19}/></button><div className="breadcrumb">Workspace <span>/</span> <strong>Overview</strong></div><div className="top-actions"><span className="environment"><span/> Prototype</span><button className="icon-btn" aria-label="Notifications"><Bell size={17}/></button><div className="avatar small">K</div></div></header>
        <div className="page-wrap">
          <section className="welcome-row"><div><div className="eyebrow"><Sparkles size={14}/> EVIDENCE-FIRST INTELLIGENCE</div><h1>Separate signal<br className="mobile-break"/> from <span>noise.</span></h1><p className="welcome-sub">Explore claims, trace their sources, and understand what the evidence actually says.</p></div><div className="welcome-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-core"><ShieldCheck size={28}/></div><div className="art-node node-a"><Link2 size={14}/></div><div className="art-node node-b"><BookOpen size={14}/></div><div className="art-node node-c"><Check size={14}/></div></div></section>

          <section className="search-panel"><div className="search-heading"><div><span className="step-label">01 / INVESTIGATE</span><h2>What claim do you want to check?</h2></div><span className="language-chip"><Globe2 size={13}/> Persian & English</span></div><form onSubmit={e => {e.preventDefault();setSubmitted(true)}}><div className="claim-input-wrap"><Search size={19}/><input value={query} onChange={e => {setQuery(e.target.value);setSubmitted(false)}} placeholder="Paste a claim, headline, or statement to investigate…"/><span className="input-shortcut">↵</span></div><div className="search-footer"><span><CircleHelp size={14}/> Start with one clear, verifiable statement.</span><button className="primary-btn" type="submit" disabled={!query.trim()}>{submitted ? 'Analysis queued' : 'Investigate claim'} <ArrowRight size={16}/></button></div></form>{submitted && <div className="demo-notice"><Sparkles size={14}/> Prototype only: claim analysis will be connected when the research engine is implemented.</div>}</section>

          <section className="stats-grid"><div className="stat-card"><div className="stat-label">Claims explored <FileSearch size={16}/></div><div className="stat-value">1,284 <span className="stat-trend"><TrendingUp size={13}/> 12.8%</span></div><div className="stat-foot">Across the demo workspace</div></div><div className="stat-card"><div className="stat-label">Evidence sources <BookOpen size={16}/></div><div className="stat-value">3,672</div><div className="stat-foot">Indexed reference materials</div></div><div className="stat-card"><div className="stat-label">Claims with mixed evidence <Activity size={16}/></div><div className="stat-value">18.6<span className="stat-percent">%</span></div><div className="stat-foot">Require deeper investigation</div></div></section>

          <section className="claims-section"><div className="section-heading"><div><div className="step-label">02 / RESEARCH FEED</div><h2>Recent claim analyses</h2><p>Follow the evidence, not just the verdict.</p></div><button className="text-btn">View all claims <ArrowRight size={15}/></button></div><div className="claims-toolbar"><div className="feed-tabs"><button className={filter === 'All claims' ? 'selected' : ''} onClick={() => setFilter('All claims')}>All claims <span>24</span></button><button className={filter === 'Supported' ? 'selected' : ''} onClick={() => setFilter('Supported')}>Supported</button><button className={filter === 'Mixed evidence' ? 'selected' : ''} onClick={() => setFilter('Mixed evidence')}>Mixed evidence</button><button className={filter === 'Unverified' ? 'selected' : ''} onClick={() => setFilter('Unverified')}>Unverified</button></div><button className="filter-btn"><Filter size={15}/> Filter</button></div><div className="claim-list">{filtered.map(claim => <article className="claim-row" key={claim.id}><div className="claim-icon"><MessageSquareText size={17}/></div><div className="claim-main"><div className="claim-meta"><span>{claim.id}</span><span className="meta-separator">·</span><span>{claim.category}</span><span className="meta-separator">·</span><span>{claim.time}</span></div><h3>{claim.title}</h3><div className="claim-source"><Link2 size={13}/>{claim.source}</div></div><div className="claim-result"><span className={`status-pill ${statusClass(claim.status)}`}><span className="status-dot"/> {claim.status}</span><div className="confidence"><span>Evidence strength</span><strong>{claim.score}<small>/100</small></strong></div></div><button className="claim-open" aria-label="Open claim"><ArrowDownRight size={17}/></button></article>)}{filtered.length === 0 && <div className="empty-state">No matching claims in this demo feed.</div>}</div><div className="feed-note"><Atom size={15}/> Sample data for interface development. No claims have been fact-checked by this prototype.<ExternalLink size={13}/></div></section>

          <footer><div className="footer-brand"><ShieldCheck size={15}/> ClaimGraph <span>·</span> Evidence over assertion.</div><div>Open research project <span className="footer-dot">•</span> v0.1.0</div></footer>
        </div>
      </main>
    </div>
  )
}