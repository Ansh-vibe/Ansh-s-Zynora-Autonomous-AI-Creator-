'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  ArrowUpRight,
  Check,
  ChevronRight,
  CircleDot,
  Command,
  FileText,
  FolderKanban,
  LayoutGrid,
  Moon,
  Play,
  Plus,
  Radar,
  Search,
  Settings2,
  Sparkles,
  Sun,
  Terminal,
  Workflow,
  X,
} from 'lucide-react'

type Task = { id: string; title: string; status: string; meta: string; progress: number }
type View = 'Command center' | 'Workspace' | 'Artifacts' | 'Playbooks'

const initialTasks: Task[] = [
  { id: 't1', title: 'Ship the autonomous creator landing page', status: 'Running', meta: 'Zynora / Web', progress: 68 },
  { id: 't2', title: 'Research visual language for launch film', status: 'Queued', meta: 'Research / Signals', progress: 24 },
  { id: 't3', title: 'Draft 12 launch narratives', status: 'Ready', meta: 'Writing / Studio', progress: 0 },
]

const artifacts = [
  { title: 'Creator OS manifesto', type: 'Document', updated: '2 min ago', icon: FileText },
  { title: 'Launch narrative v4', type: 'Playbook output', updated: '18 min ago', icon: Sparkles },
  { title: 'Signal map / Q3', type: 'Research board', updated: '1 hr ago', icon: Radar },
]

const playbooks = [
  { title: 'Launch a new idea', desc: 'Turn a raw signal into a focused, publishable concept.', runs: 18 },
  { title: 'Build a point of view', desc: 'Collect evidence, find the tension, write the thesis.', runs: 9 },
  { title: 'Ship the next version', desc: 'Audit the work, create the cut list, make it real.', runs: 31 },
]

export default function Page() {
  const [view, setView] = useState<View>('Command center')
  const [tasks, setTasks] = useState(initialTasks)
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')
  const [isRunning, setIsRunning] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [toast, setToast] = useState('')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.classList.toggle('light', theme === 'light')
  }, [theme])

  const filteredTasks = useMemo(() => tasks.filter((task) => task.title.toLowerCase().includes(query.toLowerCase())), [tasks, query])

  function runTask(id: string) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, status: 'Running', progress: Math.max(task.progress, 8) } : task))
    setToast('Task queued in the command center')
    setTimeout(() => setToast(''), 2400)
  }

  async function createTask() {
    const response = await fetch('/api/workspace', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: 'New autonomous task' }) })
    const data = await response.json()
    setTasks((current) => [data.task, ...current])
    setToast('New task created')
    setTimeout(() => setToast(''), 2400)
  }

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <div className="noise" />
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <button onClick={() => setView('Command center')} className="group flex items-center gap-3 text-left" aria-label="Go to command center">
            <span className="logo-mark"><span /></span>
            <span><span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Autonomous intelligence</span><span className="block font-heading text-xl font-semibold tracking-[-0.06em]">zynora<span className="text-muted-foreground">.</span></span></span>
          </button>
          <div className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground md:flex"><CircleDot className="size-3 text-primary" /> System online <span className="text-border">/</span> v0.9.4</div>
          <div className="flex items-center gap-2">
            <button className="icon-button" aria-label="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun /> : <Moon />}</button>
            <button className="icon-button" aria-label="Open settings"><Settings2 /></button>
            <button className="avatar">A</button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1500px] flex-col lg:flex-row">
        <aside className="border-b border-border/70 px-5 py-5 lg:w-64 lg:border-b-0 lg:border-r lg:px-6 lg:py-8">
          <div className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-1">
            {(['Command center', 'Workspace', 'Artifacts', 'Playbooks'] as View[]).map((item) => <button key={item} onClick={() => setView(item)} className={`nav-item ${view === item ? 'active' : ''}`}><span>{item === 'Command center' ? <Command /> : item === 'Workspace' ? <LayoutGrid /> : item === 'Artifacts' ? <FolderKanban /> : <Workflow />}</span>{item}</button>)}
          </div>
          <div className="mt-10 hidden lg:block"><p className="section-label">Live telemetry</p><div className="mt-4 space-y-4"><div><div className="flex justify-between font-mono text-[10px] uppercase text-muted-foreground"><span>Creative capacity</span><span>84%</span></div><div className="meter mt-2"><i style={{ width: '84%' }} /></div></div><div><div className="flex justify-between font-mono text-[10px] uppercase text-muted-foreground"><span>Active threads</span><span>07</span></div><div className="meter mt-2"><i style={{ width: '54%' }} /></div></div></div></div>
          <div className="mt-16 hidden border-t border-border pt-5 lg:block"><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Workspace 01</p><p className="mt-2 text-sm">Creator operations<br /><span className="text-muted-foreground">Private environment</span></p></div>
        </aside>

        <section className="min-w-0 flex-1 px-5 py-8 lg:px-10 lg:py-12">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow"><span className="pulse" /> {view}</p><h1 className="mt-4 max-w-3xl font-heading text-5xl font-medium leading-[0.92] tracking-[-0.075em] sm:text-7xl">ZYNORA <span className="text-muted-foreground">Autonomous AI Creator</span></h1><p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">Build an autonomous AI and technology persona that no longer waits for instructions.</p></div><button className={`run-button ${isRunning ? 'running' : ''}`} onClick={() => { setIsRunning(!isRunning); setToast(isRunning ? 'Autopilot paused' : 'Autopilot is now running'); setTimeout(() => setToast(''), 2400) }}><span className="run-icon">{isRunning ? <Activity /> : <Play />}</span>{isRunning ? 'Pause autopilot' : 'Run autopilot'}<ArrowUpRight /></button></div>

            {view === 'Command center' && <><div className="command-grid"><div className="panel hero-panel"><div className="panel-top"><span className="section-label">01 / Primary directive</span><span className="status-dot">Online</span></div><div className="hero-copy"><span className="hero-kicker">Current focus</span><h2>Make the next<br /><em>meaningful move.</em></h2><p>Zynora is observing 42 signals across your workspace. Three opportunities are ready for action.</p><button onClick={() => runTask('t1')} className="text-button">Execute focus <ChevronRight /></button></div><div className="orbit"><div className="orbit-core"><Sparkles /></div><span className="orbit-line one" /><span className="orbit-line two" /><span className="orbit-label">AUTONOMY<br /><strong>84.2%</strong></span></div></div><div className="panel signal-panel"><div className="panel-top"><span className="section-label">02 / Signal pulse</span><Activity className="size-4 text-muted-foreground" /></div><div className="signal-list"><div><strong>42</strong><span>Signals observed</span></div><div><strong>09</strong><span>Ideas forming</span></div><div><strong>03</strong><span>Ready to ship</span></div></div><div className="waveform">{Array.from({ length: 38 }).map((_, i) => <i key={i} style={{ height: `${12 + ((i * 17) % 38)}%` }} />)}</div></div></div><div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]"><TaskPanel tasks={filteredTasks} onRun={runTask} onCreate={createTask} query={query} setQuery={setQuery} /><div className="panel feed-panel"><div className="panel-top"><span className="section-label">Activity stream</span><span className="font-mono text-[10px] text-muted-foreground">LIVE</span></div><div className="feed-list"><FeedItem title="Synthesized 12 new signals" meta="Research engine / just now" /><FeedItem title="Updated launch narrative v4" meta="Writing engine / 18 min ago" /><FeedItem title="Archived completed thread" meta="System / 42 min ago" /></div><button onClick={() => setView('Workspace')} className="text-button mt-6">Open workspace <ChevronRight /></button></div></div></>}
            {view === 'Workspace' && <Workspace tasks={tasks} onRun={runTask} />}
            {view === 'Artifacts' && <ArtifactView />}
            {view === 'Playbooks' && <PlaybookView onRun={() => runTask('t2')} />}
          </div>
        </section>
      </div>
      {commandOpen && <div className="command-overlay" onClick={() => setCommandOpen(false)}><div className="command-modal" onClick={(event) => event.stopPropagation()}><div className="flex items-center justify-between border-b border-border p-4"><span className="font-mono text-xs uppercase tracking-[0.18em]">Command palette</span><button className="icon-button" onClick={() => setCommandOpen(false)} aria-label="Close command palette"><X /></button></div><div className="p-4"><div className="search-box"><Search /><input autoFocus placeholder="Search workspace commands" /><kbd>⌘ K</kbd></div><div className="mt-4 grid gap-2">{['Run current focus', 'Create a new task', 'Open artifacts', 'Start playbook'].map((item, i) => <button key={item} onClick={() => { setCommandOpen(false); if (i === 1) createTask(); if (i === 2) setView('Artifacts'); if (i === 3) setView('Playbooks') }} className="command-row"><Terminal />{item}<span>↵</span></button>)}</div></div></div></div>}
      <button className="command-trigger" onClick={() => setCommandOpen(true)} aria-label="Open command palette"><Command /><span>⌘ K</span></button>
      {toast && <div className="toast"><Check /> {toast}</div>}
    </main>
  )
}

function TaskPanel({ tasks, onRun, onCreate, query, setQuery }: { tasks: Task[]; onRun: (id: string) => void; onCreate: () => void; query: string; setQuery: (value: string) => void }) { return <div className="panel task-panel"><div className="panel-top"><span className="section-label">Task queue</span><button className="text-button" onClick={onCreate}>New task <Plus /></button></div><div className="search-box compact"><Search /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter tasks" /></div><div className="task-list">{tasks.map((task) => <div className="task-row" key={task.id}><div className="task-status"><span className={`task-indicator ${task.status.toLowerCase()}`} /></div><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><h3 className="truncate text-sm font-medium">{task.title}</h3><span className="status-pill">{task.status}</span></div><p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{task.meta}</p><div className="meter mt-3"><i style={{ width: `${task.progress}%` }} /></div></div><button className="row-action" onClick={() => onRun(task.id)} aria-label={`Run ${task.title}`}><Play /></button></div>)}</div></div> }
function FeedItem({ title, meta }: { title: string; meta: string }) { return <div className="feed-item"><span className="feed-icon"><Sparkles /></span><div><p className="text-sm">{title}</p><p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{meta}</p></div></div> }
function Workspace({ tasks, onRun }: { tasks: Task[]; onRun: (id: string) => void }) { return <div className="panel p-6"><div className="panel-top"><span className="section-label">Workspace / all active threads</span><span className="font-mono text-xs text-muted-foreground">{tasks.length} threads</span></div><div className="mt-4 grid gap-3">{tasks.concat([{ id: 't4', title: 'Map emerging creator tooling', status: 'Queued', meta: 'Strategy / Signals', progress: 12 }]).map((task) => <div className="workspace-row" key={task.id}><div><span className="font-mono text-[10px] uppercase text-muted-foreground">{task.meta}</span><h2 className="mt-1 text-lg">{task.title}</h2></div><span className="status-pill">{task.status}</span><button className="row-action" onClick={() => onRun(task.id)}><Play /></button></div>)}</div></div> }
function ArtifactView() { return <div><div className="grid gap-4 md:grid-cols-3">{artifacts.map(({ title, type, updated, icon: Icon }) => <div className="artifact-card" key={title}><Icon className="size-5 text-muted-foreground" /><span className="mt-16 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{type}</span><h2 className="mt-2 text-xl tracking-tight">{title}</h2><p className="mt-2 text-sm text-muted-foreground">Updated {updated}</p><button className="text-button mt-5">Open artifact <ArrowUpRight /></button></div>)}</div></div> }
function PlaybookView({ onRun }: { onRun: () => void }) { return <div className="grid gap-4 md:grid-cols-3">{playbooks.map((book) => <div className="playbook-card" key={book.title}><div className="flex items-center justify-between"><Workflow className="size-5" /><span className="font-mono text-[10px] text-muted-foreground">{book.runs} RUNS</span></div><h2 className="mt-14 font-heading text-2xl tracking-tight">{book.title}</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{book.desc}</p><button onClick={onRun} className="run-button small mt-6"><Play /> Run playbook <ArrowUpRight /></button></div>)}</div> }
