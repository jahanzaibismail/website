import { useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  ArrowRight, ArrowUp, BrainCircuit, ChartNoAxesCombined, CheckCircle2,
  CloudCog, Database, Gauge, Mail, Menu, Play,
  SearchCode, ShieldCheck, TableProperties, Warehouse, Workflow, X,
  Clock3, Plane, ShoppingBag, Stethoscope, Trophy, Utensils, Cpu,
  Network, Server, Zap, Boxes, CircleArrowOutUpRight
} from 'lucide-react'
import { Area, AreaChart, Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { profileLinks, services, experience, personalInfo } from './data/content'

const iconMap = {
  Database, Workflow, TableProperties, Warehouse, CloudCog,
  ChartNoAxesCombined, Gauge, ShieldCheck, BrainCircuit, SearchCode,
}

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 },
  transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const links = ['Home', 'About', 'Services', 'Skills', 'Projects', 'Experience', 'Education', 'Contact']

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id))
    }, { rootMargin: '-35% 0px -55%' })
    links.forEach(link => {
      const section = document.getElementById(link.toLowerCase())
      if (section) observer.observe(section)
    })
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect() }
  }, [])

  return (
    <nav className={scrolled ? 'navbar scrolled' : 'navbar'}>
      <a className="brand" href="#home" aria-label="Jahanzaib Ismail home">
        JAHANZAIB <span>ISMAIL</span><i>.</i>
      </a>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X /> : <Menu />}
      </button>
      <div className={open ? 'nav-links open' : 'nav-links'}>
        {links.map(link => (
          <a key={link} href={`#${link.toLowerCase()}`} className={active === link.toLowerCase() ? 'active' : ''}
            onClick={() => setOpen(false)}>{link}</a>
        ))}
      </div>
      <a className="nav-cta" href={profileLinks.upwork} target="_blank" rel="noreferrer">Hire Me <ArrowRight size={15} /></a>
    </nav>
  )
}

function ArchitectureVisual() {
  return (
    <motion.div className="architecture" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }}>
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="visual-grid" />
      <div className="source-stack">
        <div className="tech-node"><Database /><small>SQL</small></div>
        <div className="tech-node"><Boxes /><small>APIs</small></div>
        <div className="tech-node"><Network /><small>Streams</small></div>
      </div>
      <div className="flow-line line-one"><span /></div>
      <div className="flow-line line-two"><span /></div>
      <div className="fabric-core">
        <div className="core-glow" />
        <div className="fabric-logo"><Boxes /></div>
        <strong>FABRIC</strong>
        <small>Lakehouse Core</small>
      </div>
      <div className="flow-line line-three"><span /></div>
      <div className="output-stack">
        <div className="tech-node output"><ChartNoAxesCombined /><small>Power BI</small></div>
        <div className="tech-node ai"><BrainCircuit /><small>AI</small></div>
      </div>
      <div className="pipeline-pill"><span /> 7 pipelines running</div>
      <div className="latency-pill"><Zap /> 99.9% uptime</div>
    </motion.div>
  )
}

function Hero() {
  return (
    <header id="home" className="hero section">
      <div className="hero-bg" />
      <motion.div className="hero-copy" initial={{ opacity: 0, x: -35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .75 }}>
        <div className="availability"><span /> AVAILABLE FOR DATA ENGINEERING PROJECTS</div>
        <h1>Turning <em>Complex Data</em> Into Powerful <em>Business Intelligence.</em></h1>
        <p className="intro">Hi, I'm Jahanzaib Ismail.</p>
        <p className="role">Principal Data Engineer <span>|</span> Azure Fabric, Power BI, PostgreSQL &amp; AI.</p>
        <p className="description">I build scalable data pipelines, modern lakehouses, intelligent analytics platforms and AI-powered data solutions that help businesses make smarter decisions.</p>
        <div className="hero-actions">
          <a className="button primary" href={profileLinks.upwork} target="_blank" rel="noreferrer">Hire Me on Upwork <ArrowRight size={18} /></a>
          <a className="button secondary" href="#projects">Explore My Projects</a>
          <a className="text-link" href={profileLinks.cv}>Download CV <ArrowRight size={16} /></a>
        </div>
      </motion.div>
      <ArchitectureVisual />
    </header>
  )
}

function Counter({ value, suffix = '' }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const match = value.match(/\d+/)
    const target = match ? parseInt(match[0], 10) : 0
    if (!target) { setCount(value); return }
    let frame
    const start = performance.now()
    const animate = now => {
      const progress = Math.min((now - start) / 1100, 1)
      setCount(Math.floor(target * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [value])
  return <>{typeof count === 'number' ? `${count}${suffix}` : count}</>
}

function Stats() {
  const stats = [
    [Clock3, '10+', 'YEARS EXPERIENCE'],
    [Database, '500', 'M+ RECORDS PROCESSED'],
    [Zap, '25', 'M DAILY EVENTS'],
    [Workflow, '150', '+ SSIS JOBS MIGRATED'],
    [Gauge, '99.9', '% PIPELINE UPTIME'],
    [ChartNoAxesCombined, '50', '+ POWER BI DASHBOARDS'],
  ]
  return (
    <section className="stats-wrap">
      <div className="stats-grid">
        {stats.map(([Icon, value, label]) => (
          <motion.div className="stat-card" key={label} {...reveal}>
            <Icon />
            <strong>{value}<span>{label.startsWith('M+') || label.startsWith('M') ? '' : ''}</span></strong>
            <small>{label}</small>
          </motion.div>
        ))}
      </div>
      <div className="achievement-row">
        <div><strong>40%</strong><span>Cost reduction on migration work</span></div>
        <div><strong>65%</strong><span>Runtime improvement on migration work</span></div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section about">
      <motion.div {...reveal}>
        <p className="eyebrow">ABOUT THE ENGINEER</p>
        <h2>I Turn Messy Data<br />Into <em>Business Value.</em></h2>
      </motion.div>
      <motion.div className="about-grid" {...reveal}>
        <div className="about-copy">
          <p className="lead">I am your UK-based data fellow working with UK/EU and US overlap.</p>
          <ul>
            {[
              'I start with your problem and your numbers, not with tools.',
              'You get clear documentation and a proper handover, so nothing lives only in my head.',
              'You get weekly updates and a reply from me within a few hours on working days.',
            ].map(item => <li key={item}><CheckCircle2 /> <span>{item}</span></li>)}
          </ul>
          <p className="guarantee">You will get <strong>7 days of free fixes</strong> after delivery. NDA on request. Your data stays yours, and I never touch production without a rollback plan.</p>
        </div>
        <div className="trick-card">
          <div className="quote-mark">“</div>
          <p className="trick-label">THE TRICK</p>
          <p>Your data is a library where the books are scattered, half the labels are wrong and the librarian is slow.</p>
          <strong>I turn it into a library that answers you, politely and in plain English, in seconds.</strong>
        </div>
      </motion.div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="section services">
      <motion.div className="section-heading" {...reveal}>
        <p className="eyebrow">WHAT I CAN BUILD</p>
        <h2>My Expertise <em>&amp; Services</em></h2>
      </motion.div>
      <div className="services-grid">
        {services.map(([icon, title, description], index) => {
          const Icon = iconMap[icon]
          return (
            <motion.article className="service-card" key={title} {...reveal} transition={{ ...reveal.transition, delay: index * .025 }}>
              <div className="service-icon"><Icon /></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <a href="#contact" aria-label={`Discuss ${title}`}><ArrowRight /></a>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}

function TechStack() {
  const groups = [
    ['DATA ENGINEERING', ['Microsoft Fabric', 'Azure Data Factory', 'Databricks', 'PySpark', 'Delta Lake', 'Azure Data Lake']],
    ['ETL / ELT', ['SSIS', 'Azure Data Factory', 'dbt', 'Airbyte', 'Talend', 'Power Automate']],
    ['DATA WAREHOUSING', ['SQL Server', 'Snowflake', 'Google BigQuery', 'Azure Synapse', 'Star Schema', 'Data Vault']],
    ['DATABASES', ['PostgreSQL', 'TimescaleDB', 'PostGIS', 'MySQL', 'MariaDB', 'Oracle PL/SQL', 'MongoDB', 'Cosmos DB', 'Supabase']],
    ['STREAMING', ['Azure Event Hub', 'Azure Stream Analytics', 'RabbitMQ']],
    ['BUSINESS INTELLIGENCE', ['Power BI', 'DAX', 'Power Query M', 'SSRS', 'Tableau', 'Looker', 'Looker Studio', 'Metabase', 'Amazon QuickSight']],
    ['AI & LLM', ['Claude API', 'OpenAI API', 'Text-to-SQL', 'RAG', 'pgvector', 'Forecasting', 'Semantic Search']],
    ['PROGRAMMING', ['Python', 'Pandas', 'SQL', 'C#', 'C++', 'Bash']],
    ['CLOUD & DEVOPS', ['Microsoft Azure', 'AWS', 'Azure DevOps', 'CI/CD', 'Git', 'Docker', 'Linux', 'cron']],
  ]
  return (
    <section id="skills" className="section tech">
      <motion.div className="section-heading" {...reveal}>
        <p className="eyebrow">MY TOOLKIT</p>
        <h2>Technologies <em>I Work With</em></h2>
      </motion.div>
      <div className="tech-grid">
        {groups.map(([title, items]) => (
          <motion.div className="tech-category" key={title} {...reveal}>
            <h3>{title}</h3>
            <div>{items.map(item => <span key={item}><Cpu size={13} /> {item}</span>)}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Expertise() {
  const cards = [
    ['01', 'OPTIMISE', 'Faster queries, shorter loads, lower cloud bills.', Gauge],
    ['02', 'REFINE', 'Cleaner models and validation you can trust.', ShieldCheck],
    ['03', 'ENHANCE', 'Monitoring, automation, documentation and AI on your current stack.', BrainCircuit],
  ]
  return (
    <section id="expertise" className="section expertise">
      <motion.div className="section-heading" {...reveal}>
        <p className="eyebrow">HOW I ADD VALUE</p>
        <h2>I Optimise. I Refine. <em>I Enhance.</em></h2>
      </motion.div>
      <div className="expertise-grid">
        {cards.map(([num, title, text, Icon]) => (
          <motion.article className="expertise-card" key={title} {...reveal}>
            <span className="card-number">{num}</span>
            <Icon />
            <h3>{title}</h3>
            <p>{text}</p>
            <div className="card-line" />
          </motion.article>
        ))}
      </div>
    </section>
  )
}

const airlineData = [
  { m: 'Jan', onTime: 82, revenue: 65 }, { m: 'Feb', onTime: 86, revenue: 71 },
  { m: 'Mar', onTime: 84, revenue: 69 }, { m: 'Apr', onTime: 91, revenue: 78 },
  { m: 'May', onTime: 89, revenue: 76 }, { m: 'Jun', onTime: 94, revenue: 84 },
]

function AirlinePreview() {
  return (
    <div className="dashboard-preview airline-preview">
      <div className="preview-top"><div><i /><i /><i /></div><span>OPERATIONS CONTROL / LIVE</span></div>
      <div className="dash-body">
        <aside><Plane /><Database /><ChartNoAxesCombined /><Gauge /></aside>
        <main>
          <div className="dash-title"><div><small>FLIGHT PERFORMANCE</small><strong>Network Overview</strong></div><span>Q2 · 2026</span></div>
          <div className="kpis">
            <div><small>ON-TIME</small><strong>94.2%</strong><b>+4.8%</b></div>
            <div><small>ACTIVE FLIGHTS</small><strong>12,408</strong><b>+8.1%</b></div>
            <div><small>AVG. DELAY</small><strong>18m</strong><b>-12m</b></div>
          </div>
          <div className="dash-charts">
            <div className="chart-card wide"><small>On-time performance</small>
              <ResponsiveContainer width="100%" height="100%"><AreaChart data={airlineData}><XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fill: '#777', fontSize: 9 }} /><Tooltip /><Area type="monotone" dataKey="onTime" stroke="#FFD700" fill="#FFD700" fillOpacity=".12" strokeWidth={2} /></AreaChart></ResponsiveContainer>
            </div>
            <div className="chart-card"><small>Route profitability</small>
              <ResponsiveContainer width="100%" height="100%"><BarChart data={airlineData}><XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fill: '#777', fontSize: 9 }} /><Bar dataKey="revenue" fill="#FFD700" radius={[3, 3, 0, 0]} /></BarChart></ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

function MigrationPreview() {
  return (
    <div className="dashboard-preview migration-preview">
      <div className="preview-top"><div><i /><i /><i /></div><span>MIGRATION ACCELERATOR / FABRIC</span></div>
      <div className="migration-body">
        <div className="migration-sidebar"><strong>ADF</strong><span>Discovery</span><span className="selected">Migration</span><span>Reports</span></div>
        <main>
          <div className="migration-head"><div><small>PROJECT HEALTH</small><strong>Migration Progress</strong></div><b>72%</b></div>
          <div className="progress-track"><span /></div>
          <div className="migration-stats">
            <div><small>PACKAGES SCANNED</small><strong>150</strong></div>
            <div><small>PIPELINES BUILT</small><strong>108</strong></div>
            <div><small>AVG. COMPLEXITY</small><strong>Moderate</strong></div>
          </div>
          <div className="package-table">
            {['FinanceLoad.dtsx', 'CustomerSync.dtsx', 'DailyInventory.dtsx'].map((name, i) => (
              <div key={name}><span>{name}</span><b>{['Ready', 'Generating', 'Complete'][i]}</b><i style={{ width: `${[92, 68, 100][i]}%` }} /></div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}

function Experience() {
  return (
    <section id="experience" className="section career">
      <motion.div className="section-heading" {...reveal}>
        <p className="eyebrow">10+ YEARS OF DELIVERY</p>
        <h2>Professional <em>Experience</em></h2>
      </motion.div>
      <div className="timeline">
        {experience.map((item, index) => (
          <motion.article className="timeline-item" key={`${item.company}-${item.duration}`} {...reveal}>
            <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
            <div className="timeline-card">
              <div className="timeline-head">
                <div>
                  <p>{item.duration}</p>
                  <h3>{item.role}</h3>
                </div>
                <strong>{item.company}<span>{item.location}</span></strong>
              </div>
              <ul>
                {item.highlights.map(highlight => <li key={highlight}><CheckCircle2 /> {highlight}</li>)}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function StreamingPreview() {
  return (
    <div className="dashboard-preview streaming-preview">
      <div className="preview-top"><div><i /><i /><i /></div><span>REAL-TIME SEARCH ANALYTICS</span></div>
      <div className="streaming-flow">
        {[
          ['01', 'Event Ingestion', 'Azure Event Hub'],
          ['02', 'Stream Processing', 'Azure Stream Analytics'],
          ['03', 'Lake Storage', 'Data Lake / Parquet'],
          ['04', 'Analytics', 'Power BI / EDH'],
        ].map(([number, title, tech]) => (
          <div className="stream-node" key={title}>
            <span>{number}</span><strong>{title}</strong><small>{tech}</small>
          </div>
        ))}
      </div>
      <div className="stream-live"><span /> Live event pipeline <strong>Active</strong></div>
    </div>
  )
}

function Projects() {
  const projects = [
    {
      title: 'Airline Flight Operations Lakehouse', subtitle: 'Microsoft Fabric & Power BI',
      description: 'A Fabric lakehouse that turns 100M+ flight records into on-time performance, delay-cause and route-profit dashboards.',
      role: 'Data Engineer and Power BI Developer',
      scale: '100M+ flight rows',
      tech: ['Microsoft Fabric', 'PySpark', 'Delta Lake', 'Fabric Pipelines', 'SQL', 'Power BI'],
      preview: <AirlinePreview />,
    },
    {
      title: 'SSIS to Azure Data Factory Migration Accelerator', subtitle: '',
      description: 'A tool that scans 150+ SSIS packages, scores complexity, generates Azure Data Factory pipelines and tracks migration in Power BI.',
      role: 'Data Engineer and Migration Lead',
      scale: '150+ sample SSIS packages scanned',
      tech: ['Python', 'SSIS', 'Azure Data Factory', 'SQL Server', 'Claude API', 'Power BI'],
      preview: <MigrationPreview />,
    },
    {
      title: 'Enterprise Real-Time Streaming and Search Analytics', subtitle: '',
      description: 'An enterprise-scale search analytics pipeline leveraging Azure Event Hub, Azure Stream Analytics and Azure Data Lake with Parquet.',
      role: 'Principal Data Engineer',
      scale: 'Real-time event and analytics architecture',
      tech: ['Azure Event Hub', 'Stream Analytics', 'Azure Data Lake', 'Parquet', 'Power BI', 'Enterprise Data Hub'],
      preview: <StreamingPreview />,
    },
  ]
  return (
    <section id="projects" className="section projects">
      <motion.div className="section-heading" {...reveal}>
        <p className="eyebrow">SELECTED WORK</p>
        <h2>Featured Projects <em>&amp; Case Studies</em></h2>
      </motion.div>
      {projects.map((project, index) => (
        <motion.article className="project-card" key={project.title} {...reveal}>
          <div className="project-content">
            <span className="project-index">0{index + 1}</span>
            <p className="project-role">{project.role}</p>
            <h3>{project.title}{project.subtitle && <em>{project.subtitle}</em>}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-metrics"><strong>{project.scale}</strong><span>Scale</span></div>
            <div className="tech-tags">{project.tech.map(item => <span key={item}>{item}</span>)}</div>
            <a className="button secondary" href="#contact">View Details <ArrowRight size={16} /></a>
          </div>
          {project.preview}
        </motion.article>
      ))}
      <p className="portfolio-note">Public or synthetic-data portfolio concepts — not claims of paid client engagements.</p>
    </section>
  )
}

function Education() {
  const degrees = [
    ['Master of Science', 'Computer Science (M.S.)', 'University of Lincoln', 'Lincoln, United Kingdom', 'February 2022 - February 2023'],
    ['Bachelor of Science', 'Computer Science (B.S.)', 'G.C. University Lahore', 'Lahore, Pakistan', 'September 2012 - September 2016'],
  ]
  return (
    <section id="education" className="section education">
      <motion.div className="section-heading" {...reveal}>
        <p className="eyebrow">ACADEMIC FOUNDATION</p>
        <h2>Education <em>&amp; Certification</em></h2>
      </motion.div>
      <div className="education-grid">
        {degrees.map(([type, degree, university, location, duration]) => (
          <motion.article className="education-card" key={degree} {...reveal}>
            <div className="education-icon"><Trophy /></div>
            <p>{type}</p>
            <h3>{degree}</h3>
            <strong>{university}</strong>
            <span>{location}</span>
            <small>{duration}</small>
          </motion.article>
        ))}
        <motion.article className="certification-card" {...reveal}>
          <div className="education-icon"><ShieldCheck /></div>
          <p>CERTIFICATION</p>
          <h3>Microsoft Certified: Azure Data Engineer Associate</h3>
          <strong>DP-203 — Data Engineering on Microsoft Azure</strong>
          <small>Issued 19 February 2023</small>
        </motion.article>
      </div>
    </section>
  )
}

function Industries() {
  const industries = [
    [Plane, 'Travel & Airlines'], [Stethoscope, 'Healthcare'], [Utensils, 'Food & Delivery'],
    [ShoppingBag, 'E-commerce'], [Cpu, 'IT & SaaS'], [Trophy, 'Sports'], [Gauge, 'Financial Services'],
  ]
  return (
    <section className="section industries">
      <motion.div className="section-heading" {...reveal}>
        <p className="eyebrow">DOMAIN EXPERIENCE</p>
        <h2>Industries <em>I Understand</em></h2>
      </motion.div>
      <div className="industry-grid">
        {industries.map(([Icon, title]) => (
          <motion.div className="industry-card" key={title} {...reveal}>
            <Icon /><h3>{title}</h3><CircleArrowOutUpRight />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function VideoIntro() {
  return (
    <section className="section video-section">
      <motion.div className="video-copy" {...reveal}>
        <p className="eyebrow">A PERSONAL INTRODUCTION</p>
        <h2>Meet Your Data<br /><em>Engineering Partner.</em></h2>
        <p>See how I transform complex data challenges into reliable, scalable and intelligent solutions.</p>
      </motion.div>
      <motion.div className="video-frame" {...reveal}>
        <div className="video-grid" />
        <div className="video-lines"><i /><i /><i /></div>
        {profileLinks.video ? (
          <video controls preload="metadata" src={profileLinks.video} aria-label="Jahanzaib's introduction video" />
        ) : (
          <button className="play-button" aria-label="Play introduction video" onClick={() => alert('Add your Upwork introduction video URL in src/data/content.js')}>
            <Play fill="currentColor" />
          </button>
        )}
        <span className="video-caption">INTRODUCTION / 01:30</span>
      </motion.div>
    </section>
  )
}

function Contact() {
  const [status, setStatus] = useState('')
  const submit = event => {
    event.preventDefault()
    setStatus('Thanks — your project details are ready to send.')
  }
  return (
    <section id="contact" className="section contact">
      <motion.div className="contact-copy" {...reveal}>
        <p className="eyebrow">START A CONVERSATION</p>
        <h2>Let’s Build Something <em>Intelligent Together.</em></h2>
        <p>Got a data problem that keeps you up at night? Send me a few lines about it, and I will reply with a plan and an estimate.</p>
        <p className="contact-location">Based in Bolton, United Kingdom · Open to UK, EU and US engagements</p>
        <div className="contact-actions">
          <a className="button primary" href={profileLinks.upwork} target="_blank" rel="noreferrer">Hire Me on Upwork <ArrowRight size={17} /></a>
          <a className="button secondary" href={profileLinks.email}><Mail size={17} /> Send an Email</a>
          <a className="text-link" href={profileLinks.linkedin} target="_blank" rel="noreferrer"><Network size={17} /> LinkedIn Profile</a>
        </div>
      </motion.div>
      <motion.form className="contact-form" onSubmit={submit} {...reveal}>
        <div className="form-row">
          <label>Full Name<input name="name" required placeholder="Your name" /></label>
          <label>Email Address<input name="email" type="email" required placeholder="you@company.com" /></label>
        </div>
        <div className="form-row">
          <label>Project Type<select name="type"><option>Data Engineering</option><option>Data Migration</option><option>Power BI</option><option>AI & Analytics</option><option>Consultation</option></select></label>
          <label>Estimated Budget<select name="budget"><option>Not sure yet</option><option>$1k – $5k</option><option>$5k – $15k</option><option>$15k+</option></select></label>
        </div>
        <label>Project Details<textarea name="details" required rows="5" placeholder="Tell me about your data challenge..." /></label>
        <button className="button primary" type="submit">Send Project Details <ArrowRight size={17} /></button>
        {status && <p className="form-status"><CheckCircle2 /> {status}</p>}
      </motion.form>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="footer-brand">
        <a className="brand" href="#home">JAHANZAIB <span>ISMAIL</span><i>.</i></a>
        <p>Principal Data Engineer | Azure Fabric | Power BI | PostgreSQL | AI</p>
      </div>
      <div className="footer-links">
        <div><strong>Quick links</strong>{['About', 'Services', 'Skills', 'Projects', 'Contact'].map(item => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</div>
        <div><strong>Connect</strong><a href={profileLinks.upwork} target="_blank" rel="noreferrer">Upwork</a><a href={profileLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={profileLinks.email}>Email</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Jahanzaib Ismail. All rights reserved.</span><a href="#home" aria-label="Back to top"><ArrowUp /></a></div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero /><Stats /><About /><Services /><TechStack /><Expertise /><Experience /><Projects /><Education /><Industries /><VideoIntro /><Contact />
      </main>
      <Footer />
    </>
  )
}
