import { useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowLeft, Atom, Bell, BookOpen, Check,
  ChevronDown, CircleHelp, Clock3, ExternalLink, FileSearch, Filter,
  Globe2, LayoutDashboard, Link2, Menu, MessageSquareText, Search,
  ShieldCheck, Sparkles, TrendingUp, X, Flame, Eye, BarChart3
} from 'lucide-react'

type Claim = {
  id: string
  category: string
  status: 'دارای شواهد' | 'شواهد متناقض' | 'تأییدنشده'
  title: string
  source: string
  time: string
  score: number
}

const claims: Claim[] = [
  { id: 'CG-0248', category: 'اقتصاد', status: 'شواهد متناقض', title: 'صادرات نفت ایران امسال به رکورد تاریخی رسیده است.', source: '۴ منبع · ۲ منبع موافق و ۲ منبع مخالف', time: '۱۲ دقیقه پیش', score: 68 },
  { id: 'CG-0247', category: 'علم', status: 'دارای شواهد', title: 'میانگین دمای جهانی از دوران پیشاصنعتی افزایش یافته است.', source: '۶ منبع · داده‌های پژوهشی', time: '۳۸ دقیقه پیش', score: 94 },
  { id: 'CG-0246', category: 'جامعه', status: 'تأییدنشده', title: 'قوانین پذیرش دانشگاه‌ها از سال آینده تغییر می‌کند.', source: '۲ منبع · مدرک رسمی در دسترس نیست', time: '۱ ساعت پیش', score: 32 },
  { id: 'CG-0245', category: 'فناوری', status: 'دارای شواهد', title: 'مدل‌های زبانی متن‌باز روی رایانه‌های معمولی اجرا می‌شوند.', source: '۵ منبع · مستندات فنی', time: '۳ ساعت پیش', score: 89 },
]

const statusClass = (status: Claim['status']) => status === 'دارای شواهد' ? 'supported' : status === 'شواهد متناقض' ? 'mixed' : 'unverified'

export default function App() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('همه ادعاها')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const filtered = claims.filter(c => (filter === 'همه ادعاها' || c.status === filter) && c.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="app-shell" dir="rtl">
      <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
        <div className="brand"><div className="brand-mark"><ShieldCheck size={21}/></div><span>Claim<span className="brand-light">Graph</span><sup>آزمایشی</sup></span><button className="mobile-close" onClick={() => setMobileMenu(false)}><X size={18}/></button></div>
        <div className="workspace-label">فضای پژوهش <ChevronDown size={13}/></div>
        <nav>
          <a className="nav-item active"><LayoutDashboard size={17}/> نمای کلی</a>
          <a className="nav-item"><FileSearch size={17}/> کاوش ادعاها <span className="nav-count">۲۴</span></a>
          <a className="nav-item"><Link2 size={17}/> شبکه شواهد</a>
          <a className="nav-item"><BookOpen size={17}/> کتابخانه منابع</a>
        </nav>
        <div className="sidebar-divider"/>
        <div className="workspace-label">پژوهش‌های شما</div>
        <a className="nav-item"><Clock3 size={17}/> تحلیل‌های اخیر</a>
        <a className="nav-item"><Activity size={17}/> فهرست پیگیری</a>
        <div className="sidebar-bottom">
          <div className="status-card"><div className="status-dot"/><div><strong>موتور پژوهش</strong><small>محیط نمونه اولیه</small></div><span className="demo-tag">DEMO</span></div>
          <div className="profile"><div className="avatar">CG</div><div><strong>پژوهشگر</strong><small>فضای کار آزمایشی</small></div><ChevronDown size={15} className="profile-chevron"/></div>
        </div>
      </aside>

      {mobileMenu && <button className="mobile-overlay" onClick={() => setMobileMenu(false)} aria-label="بستن منو"/>}
      <main className="main-content">
        <header className="topbar"><button className="mobile-menu-btn" onClick={() => setMobileMenu(true)}><Menu size={19}/></button><div className="breadcrumb">فضای پژوهش <span>/</span> <strong>نمای کلی</strong></div><div className="top-actions"><span className="environment"><span/> نسخه آزمایشی</span><button className="icon-btn" aria-label="اعلان‌ها"><Bell size={17}/></button><div className="avatar small">CG</div></div></header>
        <div className="page-wrap">
          <section className="welcome-row"><div><div className="eyebrow"><Sparkles size={14}/> پژوهش مبتنی بر شواهد</div><h1>ادعا را از<br className="mobile-break"/> <span>واقعیت</span> جدا کن.</h1><p className="welcome-sub">ادعاها را بررسی کن، منبعشان را دنبال کن و ببین شواهد واقعاً چه می‌گویند.</p></div><div className="welcome-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-core"><ShieldCheck size={28}/></div><div className="art-node node-a"><Link2 size={14}/></div><div className="art-node node-b"><BookOpen size={14}/></div><div className="art-node node-c"><Check size={14}/></div></div></section>

          <section className="search-panel"><div className="search-heading"><div><span className="step-label">۰۱ / بررسی ادعا</span><h2>چه ادعایی را می‌خواهی بررسی کنی؟</h2></div><span className="language-chip"><Globe2 size={13}/> فارسی</span></div><form onSubmit={e => {e.preventDefault();setSubmitted(true)}}><div className="claim-input-wrap"><Search size={19}/><input value={query} onChange={e => {setQuery(e.target.value);setSubmitted(false)}} placeholder="یک ادعا، تیتر خبر یا جمله را وارد کن…"/><span className="input-shortcut">↵</span></div><div className="search-footer"><span><CircleHelp size={14}/> ادعای روشن و قابل بررسی وارد کن.</span><button className="primary-btn" type="submit" disabled={!query.trim()}>{submitted ? 'در صف بررسی قرار گرفت' : 'بررسی ادعا'} <ArrowLeft size={16}/></button></div></form>{submitted && <div className="demo-notice"><Sparkles size={14}/> این نسخه نمونه اولیه است؛ موتور تحلیل هنوز به سایت متصل نشده.</div>}</section>

          <section className="radar-section"><div className="section-heading"><div><div className="step-label">۰۲ / رصد روزانه</div><h2>رادار ادعاهای داغ</h2><p>چه چیزی بیشتر پخش شده و مردم دنبال چه ادعایی می‌گردند؟</p></div><span className="day-chip"><Clock3 size={13}/> بازه نمونه: ۲۴ ساعت</span></div><div className="radar-grid"><article className="radar-card viral"><div className="radar-top"><span className="radar-icon"><Flame size={17}/></span><span className="radar-label">بیشترین انتشار ادعای نادرست</span><span className="radar-tag">نمونه</span></div><h3>«یک رویداد مهم به‌طور کامل از رسانه‌ها پنهان شده است»</h3><div className="radar-metrics"><strong>۱۲۸ هزار <small>بازنشر نمونه</small></strong><span className="radar-status mixed">نیازمند راستی‌آزمایی</span></div><div className="radar-foot"><TrendingUp size={14}/> رصد میزان انتشار در شبکه‌ها <ArrowLeft size={14}/></div></article><article className="radar-card searched"><div className="radar-top"><span className="radar-icon"><Eye size={17}/></span><span className="radar-label">بیشترین جست‌وجوی ادعا</span><span className="radar-tag">نمونه</span></div><h3>«آیا خبر تغییر شرایط پذیرش دانشگاه‌ها صحت دارد؟»</h3><div className="radar-metrics"><strong>۴۶ هزار <small>جست‌وجوی نمونه</small></strong><span className="radar-status unverified">تأییدنشده</span></div><div className="radar-foot"><BarChart3 size={14}/> رصد میزان جست‌وجو <ArrowLeft size={14}/></div></article></div><div className="radar-disclaimer"><CircleHelp size={14}/> داده‌های این بخش صرفاً نمایشی‌اند؛ هنوز به آمار واقعی شبکه‌ها یا موتورهای جست‌وجو متصل نیستند.</div></section>

          <section className="stats-grid"><div className="stat-card"><div className="stat-label">ادعاهای بررسی‌شده <FileSearch size={16}/></div><div className="stat-value">۱٬۲۸۴ <span className="stat-trend"><TrendingUp size={13}/> ۱۲٫۸٪</span></div><div className="stat-foot">در فضای کار نمونه</div></div><div className="stat-card"><div className="stat-label">منابع شواهد <BookOpen size={16}/></div><div className="stat-value">۳٬۶۷۲</div><div className="stat-foot">منابع مرجع نمایشی</div></div><div className="stat-card"><div className="stat-label">ادعاهای دارای شواهد متناقض <Activity size={16}/></div><div className="stat-value">۱۸٫۶<span className="stat-percent">٪</span></div><div className="stat-foot">نیازمند بررسی بیشتر</div></div></section>

          <section className="claims-section"><div className="section-heading"><div><div className="step-label">۰۳ / جریان پژوهش</div><h2>آخرین بررسی ادعاها</h2><p>شواهد را دنبال کن، نه فقط نتیجه را.</p></div><button className="text-btn">مشاهده همه <ArrowLeft size={15}/></button></div><div className="claims-toolbar"><div className="feed-tabs"><button className={filter === 'همه ادعاها' ? 'selected' : ''} onClick={() => setFilter('همه ادعاها')}>همه ادعاها <span>۲۴</span></button><button className={filter === 'دارای شواهد' ? 'selected' : ''} onClick={() => setFilter('دارای شواهد')}>دارای شواهد</button><button className={filter === 'شواهد متناقض' ? 'selected' : ''} onClick={() => setFilter('شواهد متناقض')}>شواهد متناقض</button><button className={filter === 'تأییدنشده' ? 'selected' : ''} onClick={() => setFilter('تأییدنشده')}>تأییدنشده</button></div><button className="filter-btn"><Filter size={15}/> فیلتر</button></div><div className="claim-list">{filtered.map(claim => <article className="claim-row" key={claim.id}><div className="claim-icon"><MessageSquareText size={17}/></div><div className="claim-main"><div className="claim-meta"><span>{claim.id}</span><span className="meta-separator">·</span><span>{claim.category}</span><span className="meta-separator">·</span><span>{claim.time}</span></div><h3>{claim.title}</h3><div className="claim-source"><Link2 size={13}/>{claim.source}</div></div><div className="claim-result"><span className={`status-pill ${statusClass(claim.status)}`}><span className="status-dot"/> {claim.status}</span><div className="confidence"><span>قدرت شواهد</span><strong>{claim.score}<small>/۱۰۰</small></strong></div></div><button className="claim-open" aria-label="باز کردن ادعا"><ArrowDownRight size={17}/></button></article>)}{filtered.length === 0 && <div className="empty-state">ادعایی با این مشخصات در فهرست نمونه پیدا نشد.</div>}</div><div className="feed-note"><Atom size={15}/> داده‌های نمونه برای طراحی رابط کاربری هستند و هنوز راستی‌آزمایی واقعی انجام نشده است.<ExternalLink size={13}/></div></section>

          <footer><div className="footer-brand"><ShieldCheck size={15}/> ClaimGraph <span>·</span> شواهد، نه صرفاً ادعا</div><div>پروژه پژوهشی متن‌باز <span className="footer-dot">•</span> نسخه ۰.۱.۰</div></footer>
        </div>
      </main>
    </div>
  )
}
