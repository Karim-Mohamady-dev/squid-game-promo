import { useEffect, useState } from 'react'
import { CardsThree, Check, Envelope, GameController, MaskHappy, Play, ShieldCheck, Skull, Star, Trophy, User, X } from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n.ts'

const PINK = '#ff2d78'
const LANG_KEY = 'squid-game-promo-lang'
const STATS_KEY = 'squid-game-promo-stats'
const PASS_KEY = 'squid-game-promo-pass'
const CARD_KEY = 'squid-game-promo-card'

type Shape = 'circle' | 'triangle' | 'square'
const SHAPES: Shape[] = ['circle', 'triangle', 'square']
const SHAPE_GLYPH: Record<Shape, string> = { circle: '○', triangle: '△', square: '□' }

function randomShape(): Shape {
  return SHAPES[Math.floor(Math.random() * SHAPES.length)]
}

type Stats = { wins: number; losses: number; rounds: number }

function loadStats(): Stats {
  try {
    const raw = localStorage.getItem(STATS_KEY)
    if (!raw) return { wins: 0, losses: 0, rounds: 0 }
    const p = JSON.parse(raw) as Partial<Stats>
    return { wins: p.wins ?? 0, losses: p.losses ?? 0, rounds: p.rounds ?? 0 }
  } catch {
    return { wins: 0, losses: 0, rounds: 0 }
  }
}

function loadSaved(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

/** Stylised pink-suited guard with a black mask bearing a triangle — drawn here, not copied. */
function GuardFigure() {
  return (
    <svg viewBox="0 0 200 260" className="guard-float h-auto w-full max-w-[280px]" role="img" aria-label="Pink-suited guard with a triangle mask">
      {/* legs */}
      <path d="M78 150 L74 232 L90 232 L98 158 Z" fill={PINK} />
      <path d="M122 150 L126 232 L110 232 L102 158 Z" fill={PINK} />
      {/* boots */}
      <rect x="70" y="228" width="24" height="14" rx="4" fill="#111" />
      <rect x="106" y="228" width="24" height="14" rx="4" fill="#111" />
      {/* torso */}
      <path d="M62 78 L138 78 L146 158 L54 158 Z" fill={PINK} />
      {/* zipper + pocket */}
      <rect x="97" y="80" width="6" height="76" fill="#111" opacity="0.85" />
      <rect x="66" y="104" width="18" height="12" rx="2" fill="#111" opacity="0.55" />
      {/* belt */}
      <rect x="56" y="146" width="88" height="12" fill="#111" />
      <rect x="92" y="146" width="16" height="12" fill="#fff" opacity="0.85" />
      {/* arms */}
      <path d="M62 84 L40 150 L54 156 L72 96 Z" fill={PINK} />
      <path d="M138 84 L160 150 L146 156 L128 96 Z" fill={PINK} />
      {/* gloves */}
      <circle cx="46" cy="156" r="10" fill="#111" />
      <circle cx="154" cy="156" r="10" fill="#111" />
      {/* head: black mask */}
      <rect x="72" y="14" width="56" height="66" rx="26" fill="#111" />
      {/* mask triangle */}
      <path d="M100 34 L116 62 L84 62 Z" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
      {/* hood edge */}
      <path d="M72 34 Q100 8 128 34" fill="none" stroke={PINK} strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

/** Small masked-player silhouette, shape varies by mask. */
function PlayerSilhouette({ shape, delay }: { shape: Shape; delay: number }) {
  const glyph = SHAPE_GLYPH[shape]
  return (
    <div className="flex flex-col items-center gap-1" style={{ animationDelay: `${delay}s` }}>
      <svg viewBox="0 0 60 92" className="h-20 w-14 sm:h-24 sm:w-16" aria-hidden>
        <circle cx="30" cy="18" r="14" fill="#1c1c1c" />
        <text x="30" y="24" textAnchor="middle" fontSize="15" fill="#fff" fontFamily="sans-serif">{glyph}</text>
        <path d="M12 40 Q30 32 48 40 L52 88 L38 88 L30 60 L22 88 L8 88 Z" fill="#1c1c1c" />
      </svg>
      <span className="text-[11px] font-bold tracking-widest text-white/50">{glyph}</span>
    </div>
  )
}

/** Black-gloved hand holding three brown invitation cards with ○ △ □ — drawn here. */
function InvitationHand() {
  return (
    <svg viewBox="0 0 340 230" className="h-auto w-full max-w-[420px]" role="img" aria-label="A black-gloved hand holding three brown invitation cards">
      {/* cards, fanned */}
      <g transform="rotate(-14 170 90)">
        <rect x="118" y="26" width="104" height="140" rx="8" fill="#a97c50" stroke="#7d5a38" strokeWidth="2" />
        <circle cx="170" cy="96" r="26" fill="none" stroke="#3d2b1a" strokeWidth="4" />
      </g>
      <g transform="rotate(0 170 90)">
        <rect x="118" y="20" width="104" height="140" rx="8" fill="#b08968" stroke="#7d5a38" strokeWidth="2" />
        <path d="M170 58 L198 126 L142 126 Z" fill="none" stroke="#3d2b1a" strokeWidth="4" strokeLinejoin="round" />
      </g>
      <g transform="rotate(14 170 90)">
        <rect x="118" y="26" width="104" height="140" rx="8" fill="#a97c50" stroke="#7d5a38" strokeWidth="2" />
        <rect x="146" y="72" width="48" height="48" fill="none" stroke="#3d2b1a" strokeWidth="4" />
      </g>
      {/* glove: cuff */}
      <rect x="120" y="176" width="100" height="54" rx="10" fill="#111" />
      <rect x="120" y="176" width="100" height="10" rx="5" fill="#222" />
      {/* glove: palm + fingers gripping the cards */}
      <path d="M126 182 Q118 150 136 138 Q150 128 170 130 Q196 128 206 146 Q216 162 206 182 Z" fill="#111" />
      <circle cx="138" cy="138" r="9" fill="#111" />
      <circle cx="158" cy="131" r="9" fill="#111" />
      <circle cx="180" cy="131" r="9" fill="#111" />
      <circle cx="200" cy="140" r="9" fill="#111" />
    </svg>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)
  const isRtl = lang === 'ar'

  // Pricing pass selection (persisted)
  const [pass, setPass] = useState<string | null>(() => loadSaved(PASS_KEY))
  // Hold-the-card decision (persisted)
  const [cardChoice, setCardChoice] = useState<string | null>(() => loadSaved(CARD_KEY))
  // Card game
  const [winner, setWinner] = useState<Shape>(() => randomShape())
  const [picked, setPicked] = useState<Shape | null>(null)
  const [stats, setStats] = useState<Stats>(() => loadStats())
  // Contact form
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({})
  const [sent, setSent] = useState(false)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
    try { localStorage.setItem(LANG_KEY, lang) } catch { /* ignore */ }
  }, [lang, isRtl])

  useEffect(() => {
    try { localStorage.setItem(STATS_KEY, JSON.stringify(stats)) } catch { /* ignore */ }
  }, [stats])

  function toggleLang() {
    setLang((l) => (l === 'en' ? 'ar' : 'en'))
  }

  function choosePass(id: string) {
    setPass(id)
    try { localStorage.setItem(PASS_KEY, id) } catch { /* ignore */ }
  }

  function decideCard(choice: 'accept' | 'decline') {
    setCardChoice(choice)
    try { localStorage.setItem(CARD_KEY, choice) } catch { /* ignore */ }
    if (choice === 'accept') {
      document.getElementById('play')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  function pickCard(shape: Shape) {
    if (picked) return
    setPicked(shape)
    setStats((s) => ({
      wins: s.wins + (shape === winner ? 1 : 0),
      losses: s.losses + (shape === winner ? 0 : 1),
      rounds: s.rounds + 1,
    }))
  }

  function playAgain() {
    setPicked(null)
    setWinner(randomShape())
  }

  function sendMessage() {
    const errs: typeof errors = {}
    if (!name.trim()) errs.name = t('contact.nameError')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = t('contact.emailError')
    if (!message.trim()) errs.message = t('contact.messageError')
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setSent(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  const tiers = [
    { id: 'rookie', features: ['f1', 'f2', 'f3'], popular: false },
    { id: 'player', features: ['f1', 'f2', 'f3', 'f4'], popular: true },
    { id: 'frontman', features: ['f1', 'f2', 'f3', 'f4'], popular: false },
  ] as const

  const rules = ['r1', 'r2', 'r3', 'r4'] as const

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a href="#top" className="flex items-baseline gap-2">
            <span className="font-display text-2xl tracking-wide text-white">
              S<span style={{ color: PINK }}>Q</span>UID GAME
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
            <a href="#about" className="text-white/80 hover:text-white">{t('nav.about')}</a>
            <a href="#pricing" className="text-white/80 hover:text-white">{t('nav.pricing')}</a>
            <a href="#contact" className="text-white/80 hover:text-white">{t('nav.contact')}</a>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={toggleLang} className="rounded-full border border-white/30 px-3 py-1.5 text-sm font-bold hover:bg-white/10" aria-label="Change language">
              {t('nav.lang')}
            </button>
            <a href="#play" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-white hover:opacity-90" style={{ backgroundColor: PINK }}>
              <Play size={16} weight="fill" /> {t('nav.play')}
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-14 md:grid-cols-2 md:items-center md:pt-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color: PINK }}>456 · ○ △ □</p>
          <h1 className="mt-4 font-display text-7xl leading-none tracking-wide sm:text-8xl md:text-9xl">
            S<span style={{ color: PINK }}>Q</span>UID<br />GAME
          </h1>
          <p className="mt-6 max-w-md text-lg font-semibold leading-relaxed text-white/80">{t('hero.tagline')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#play" className="flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white hover:opacity-90" style={{ backgroundColor: PINK }}>
              <GameController size={18} weight="bold" /> {t('hero.ctaPlay')}
            </a>
            <a href="#pricing" className="rounded-full border border-white/40 px-6 py-3 text-sm font-bold hover:bg-white/10">{t('hero.ctaPricing')}</a>
          </div>
          <p className="mt-4 text-xs text-white/50">{t('hero.note')}</p>
        </div>
        <div className="flex flex-col items-center gap-6">
          <GuardFigure />
          <div>
            <div className="flex items-end justify-center gap-4">
              <PlayerSilhouette shape="circle" delay={0} />
              <PlayerSilhouette shape="triangle" delay={0.4} />
              <PlayerSilhouette shape="square" delay={0.8} />
              <PlayerSilhouette shape="circle" delay={1.2} />
              <PlayerSilhouette shape="triangle" delay={1.6} />
            </div>
            <p className="mt-3 text-center text-xs font-semibold uppercase tracking-widest text-white/50">{t('hero.playersLabel')}</p>
          </div>
        </div>
      </section>

      {/* Pink band */}
      <div className="overflow-hidden py-4" style={{ backgroundColor: PINK }} aria-hidden>
        <div className="band-track flex w-max whitespace-nowrap">
          {[0, 1].map((n) => (
            <span key={n} className="font-display text-3xl tracking-[0.35em] text-white md:text-4xl">
              {` ${t('band.welcome')} ○ △ □ ${t('band.welcome')} ○ △ □ `}
            </span>
          ))}
        </div>
      </div>

      {/* Hold the card */}
      <section id="card" className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="font-display text-5xl leading-tight md:text-6xl" style={{ color: PINK }}>{t('card.title')}</h2>
          <p className="mt-4 text-lg font-semibold leading-relaxed text-white/80">{t('card.text')}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => decideCard('accept')}
              className="rounded-full px-6 py-3 text-sm font-bold text-white hover:opacity-90"
              style={{ backgroundColor: PINK }}
            >
              {t('card.accept')}
            </button>
            <button onClick={() => decideCard('decline')} className="rounded-full border border-white/40 px-6 py-3 text-sm font-bold hover:bg-white/10">
              {t('card.decline')}
            </button>
          </div>
          {cardChoice === 'accept' && (
            <p className="mt-4 flex items-center gap-2 text-sm font-bold text-green-400"><Check size={18} weight="bold" /> {t('card.accepted')}</p>
          )}
          {cardChoice === 'decline' && (
            <p className="mt-4 flex items-center gap-2 text-sm font-bold text-white/60"><X size={18} weight="bold" /> {t('card.declined')}</p>
          )}
        </div>
        <div className="flex justify-center">
          <InvitationHand />
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-white py-16 text-black">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-4xl tracking-wide md:text-5xl">{t('pricing.title')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm font-semibold text-black/60">{t('pricing.subtitle')}</p>
          <p className="mx-auto mt-2 max-w-xl text-center text-xs font-bold" style={{ color: PINK }}>{t('pricing.demoNote')}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {tiers.map((tier) => (
              <article
                key={tier.id}
                className={`relative rounded-3xl border-2 p-6 ${tier.popular ? 'border-black bg-black text-white shadow-xl' : 'border-black/15 bg-white'}`}
              >
                {tier.popular && (
                  <span className="absolute -top-3 start-6 flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ backgroundColor: PINK }}>
                    <Star size={13} weight="fill" /> {t('pricing.popular')}
                  </span>
                )}
                <h3 className="font-display text-2xl tracking-wide">{t(`pricing.${tier.id}.name`)}</h3>
                <p className="mt-3 font-display text-5xl">
                  {t(`pricing.${tier.id}.price`)}
                  <span className={`text-base ${tier.popular ? 'text-white/60' : 'text-black/50'}`}> / demo</span>
                </p>
                <ul className="mt-5 space-y-2">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm font-semibold">
                      <Check size={17} weight="bold" className="mt-0.5 shrink-0" style={{ color: PINK }} />
                      {t(`pricing.${tier.id}.${f}`)}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => choosePass(tier.id)}
                  className={`mt-6 w-full rounded-full py-3 text-sm font-bold ${pass === tier.id ? 'text-white' : tier.popular ? 'bg-white text-black hover:bg-white/85' : 'bg-black text-white hover:bg-black/85'}`}
                  style={pass === tier.id ? { backgroundColor: PINK } : undefined}
                >
                  {pass === tier.id ? `${t('pricing.chosen')}` : t('pricing.choose')}
                </button>
              </article>
            ))}
          </div>
          {pass && (
            <p className="mt-6 text-center text-sm font-bold text-green-600">✓ {t('pricing.chosen')}</p>
          )}
        </div>
      </section>

      {/* Play Game */}
      <section id="play" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
        <div className="text-center">
          <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.3em]" style={{ color: PINK }}>
            <CardsThree size={18} weight="bold" /> {t('game.title')}
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-wide md:text-5xl">{t('game.title')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm font-semibold text-white/70">{t('game.subtitle')}</p>
          <p className="mx-auto mt-2 max-w-xl text-xs font-bold" style={{ color: PINK }}>{t('game.demoNote')}</p>
        </div>

        <p className="mt-10 text-center text-base font-bold">{t('game.instruction')}</p>
        <div className="mx-auto mt-6 grid max-w-2xl grid-cols-3 gap-4">
          {SHAPES.map((shape, i) => {
            const isWinner = picked !== null && shape === winner
            const isPickedLoser = picked === shape && shape !== winner
            return (
              <button
                key={shape}
                onClick={() => pickCard(shape)}
                disabled={picked !== null}
                className={`card-in flex flex-col items-center gap-3 rounded-3xl border-2 py-8 transition hover:-translate-y-1 ${
                  isWinner ? 'border-green-400 bg-green-400/10' : isPickedLoser ? 'border-red-500 bg-red-500/10 opacity-70' : 'border-white/25 bg-white/5 hover:border-white/60'
                } ${picked !== null && picked !== shape && shape !== winner ? 'opacity-40' : ''}`}
                style={{ animationDelay: `${i * 0.12}s` }}
                aria-label={`${t('game.pick')} ${SHAPE_GLYPH[shape]}`}
              >
                <span className="font-display text-6xl md:text-7xl" style={{ color: picked === null ? PINK : isWinner ? '#4ade80' : '#fff' }}>
                  {SHAPE_GLYPH[shape]}
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-white/60">
                  {picked === null ? t('game.pick') : isWinner ? t('game.win') : shape === picked ? t('game.lose') : SHAPE_GLYPH[shape]}
                </span>
              </button>
            )
          })}
        </div>

        {picked !== null && (
          <div className="result-pop mx-auto mt-8 max-w-xl rounded-3xl border p-6 text-center" style={{ borderColor: picked === winner ? '#4ade80' : '#ef4444', backgroundColor: picked === winner ? 'rgba(74,222,128,0.08)' : 'rgba(239,68,68,0.08)' }}>
            <p className="flex items-center justify-center gap-2 text-2xl font-bold">
              {picked === winner ? <Trophy size={26} weight="bold" className="text-green-400" /> : <Skull size={26} weight="bold" className="text-red-400" />}
              {picked === winner ? t('game.win') : t('game.lose')}
            </p>
            <p className="mt-2 text-sm font-semibold text-white/70">
              {t('game.winCard')} <span className="font-display text-xl" style={{ color: PINK }}>{SHAPE_GLYPH[winner]}</span>
            </p>
            <button onClick={playAgain} className="mt-5 rounded-full px-6 py-3 text-sm font-bold text-white hover:opacity-90" style={{ backgroundColor: PINK }}>
              {t('game.playAgain')}
            </button>
          </div>
        )}

        <div className="mx-auto mt-8 grid max-w-xl grid-cols-3 gap-3 text-center">
          <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
            <p className="font-display text-3xl">{stats.rounds}</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-widest text-white/50">{t('game.rounds')}</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
            <p className="font-display text-3xl text-green-400">{stats.wins}</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-widest text-white/50">{t('game.wins')}</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
            <p className="font-display text-3xl text-red-400">{stats.losses}</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-widest text-white/50">{t('game.losses')}</p>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-white py-16 text-black">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-center font-display text-4xl tracking-wide md:text-5xl">{t('about.title')}</h2>
          <p className="mx-auto mt-6 max-w-2xl text-center text-base font-medium leading-relaxed text-black/70">{t('about.p1')}</p>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base font-medium leading-relaxed text-black/70">{t('about.p2')}</p>
          <h3 className="mt-10 text-center text-xl font-bold">{t('about.rulesTitle')}</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {rules.map((r, i) => (
              <div key={r} className="flex items-start gap-3 rounded-2xl border border-black/10 bg-black/[0.03] p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-lg text-white" style={{ backgroundColor: PINK }}>{i + 1}</span>
                <p className="text-sm font-semibold leading-relaxed">{t(`about.${r}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-2xl scroll-mt-20 px-4 py-16">
        <h2 className="text-center font-display text-4xl tracking-wide md:text-5xl">{t('contact.title')}</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm font-semibold text-white/70">{t('contact.subtitle')}</p>
        {sent ? (
          <div className="result-pop mt-8 rounded-3xl border border-green-400 bg-green-400/10 p-6 text-center">
            <p className="flex items-center justify-center gap-2 text-xl font-bold text-green-400"><ShieldCheck size={24} weight="bold" /> {t('contact.sent')}</p>
            <p className="mt-2 text-sm font-semibold text-white/70">{t('contact.sentMsg')}</p>
          </div>
        ) : (
          <form className="mt-8 space-y-4" onSubmit={(e) => { e.preventDefault(); sendMessage() }}>
            <div>
              <label className="flex items-center gap-2 text-sm font-bold"><User size={16} /> {t('contact.name')}</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t('contact.namePh')} className="mt-1 w-full rounded-xl border border-white/25 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/40 focus:border-white" />
              {errors.name && <p className="mt-1 text-xs font-bold text-red-400">{errors.name}</p>}
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-bold"><Envelope size={16} /> {t('contact.email')}</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t('contact.emailPh')} type="email" className="mt-1 w-full rounded-xl border border-white/25 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/40 focus:border-white" />
              {errors.email && <p className="mt-1 text-xs font-bold text-red-400">{errors.email}</p>}
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-bold"><MaskHappy size={16} /> {t('contact.message')}</label>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t('contact.messagePh')} rows={4} className="mt-1 w-full rounded-xl border border-white/25 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/40 focus:border-white" />
              {errors.message && <p className="mt-1 text-xs font-bold text-red-400">{errors.message}</p>}
            </div>
            <button type="submit" className="w-full rounded-full py-3 text-sm font-bold text-white hover:opacity-90" style={{ backgroundColor: PINK }}>
              {t('contact.send')}
            </button>
          </form>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="font-display text-2xl tracking-wide">
            S<span style={{ color: PINK }}>Q</span>UID GAME
          </p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/60">{t('footer.about')}</p>
          <p className="mt-3 text-xs font-bold" style={{ color: PINK }}>{t('footer.demo')}</p>
          <p className="mt-2 text-xs text-white/40">© 2026 SQUID GAME — {t('footer.rights')}</p>
        </div>
      </footer>
    </div>
  )
}
