import { useState, useRef, useEffect, type ReactNode } from 'react'

type Screen = 'login' | 'home' | 'maps' | 'catalog' | 'garage' | 'profile' | 'chat' | 'service-history'
type IconName =
  | 'home' | 'map' | 'catalog' | 'garage' | 'profile'
  | 'bell' | 'oil' | 'fuel' | 'workshop' | 'parts'
  | 'community' | 'tips' | 'search' | 'pin' | 'arrow'
  | 'star' | 'chevron' | 'plus' | 'trash' | 'check'
  | 'tire' | 'brake' | 'battery' | 'chain' | 'calendar'
  | 'speedometer' | 'edit' | 'close' | 'chat' | 'send'
  | 'lock' | 'eye' | 'eye-off' | 'user' | 'phone'
  | 'shield' | 'history' | 'settings' | 'logout' | 'gift'
  | 'notification' | 'help' | 'camera' | 'award' | 'wrench'

const workshopPhoto =
  'https://images.unsplash.com/photo-1762604462286-472334549804?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=900'
const partsPhoto =
  'https://images.unsplash.com/photo-1785575152310-ea47b0e0f95d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=900'
const bikePhoto =
  'https://images.unsplash.com/photo-1762604462560-7e0dc0d61f4b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=900'

// ── SVG Icon System ─────────────────────────────────────────────────────────
function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const common = {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 1.8,
    strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
  const paths: Record<IconName, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9M9 21v-7h6v7" /></>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z" /><path d="M9 3v15M15 6v15" /></>,
    catalog: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h8M8 11h8M8 15h5" /></>,
    garage: <><path d="M3 9.5 12 4l9 5.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" /><path d="M9 21V12h6v9" /></>,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    oil: <><path d="M5 8h11l3 4v5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-6Z" /><path d="M8 8V5h6v3M19 12h2v4h-2" /></>,
    fuel: <><path d="M4 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17M2 21h14M7 7h4" /><path d="m14 8 4 4v6a2 2 0 0 0 4 0v-7l-2-2" /></>,
    workshop: <><path d="m14 6 4-4 4 4-4 4" /><path d="m16 8-9 9M4 15l5 5-2 2-5-5Z" /></>,
    parts: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" /></>,
    community: <><circle cx="8" cy="9" r="3" /><circle cx="17" cy="8" r="2.5" /><path d="M2.5 20a5.5 5.5 0 0 1 11 0M14 14a4.5 4.5 0 0 1 7.5 3.4" /></>,
    tips: <><path d="M9 18h6M10 22h4" /><path d="M8 14a7 7 0 1 1 8 0c-1 .7-1 2-1 2H9s0-1.3-1-2Z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5" /></>,
    star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    trash: <><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" /></>,
    check: <path d="M20 6 9 17l-5-5" />,
    tire: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" /></>,
    brake: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="M12 8V4M16 12h4M12 16v4M8 12H4" /></>,
    battery: <><rect x="2" y="7" width="16" height="10" rx="2" /><path d="M22 11v2M6 11v2M10 11v2" /></>,
    chain: <><rect x="2" y="9" width="5" height="6" rx="1.5" /><rect x="9" y="9" width="5" height="6" rx="1.5" /><rect x="16" y="9" width="5" height="6" rx="1.5" /><path d="M7 12h2M14 12h2" /></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
    speedometer: <><path d="M12 12m-9 0a9 9 0 1 1 18 0" /><path d="M12 12 8.5 8.5" /><circle cx="12" cy="12" r="1.5" /></>,
    edit: <><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5Z" /></>,
    close: <><path d="M18 6 6 18M6 6l12 12" /></>,
    chat: <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></>,
    send: <><path d="m22 2-7 20-4-9-9-4 20-7z" /><path d="M22 2 11 13" /></>,
    lock: <><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
    eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>,
    'eye-off': <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></>,
    user: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
    phone: <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.6 4.87 2 2 0 0 1 3.56 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></>,
    history: <><path d="M3 3v5h5" /><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>,
    logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>,
    gift: <><polyline points="20 12 20 22 4 22 4 12" /><rect x="2" y="7" width="20" height="5" /><line x1="12" y1="22" x2="12" y2="7" /><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" /><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" /></>,
    notification: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /><circle cx="19" cy="5" r="3" fill="currentColor" stroke="none" /></>,
    help: <><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="3" /></>,
    camera: <><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></>,
    award: <><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" /></>,
    wrench: <><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></>,
  }
  return <svg {...common}>{paths[name]}</svg>
}

function ActionButton({ children, className = '', onClick, label }: {
  children: ReactNode; className?: string; onClick?: () => void; label?: string
}) {
  return <button className={className} onClick={onClick} aria-label={label}>{children}</button>
}

// ── SIMONTIR Logo SVG — bold circular lettermark ─────────────────────────────
function SimontirLogo({ size = 64 }: { size?: number }) {
  // Unique gradient id per instance to avoid SVG id collisions
  const gid = `slg_${size}`
  const r = 30          // circle radius in 64-unit viewBox
  const cx = 32; const cy = 32
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-label="SIMONTIR Logo">
      <defs>
        {/* Main orange gradient fill */}
        <radialGradient id={`${gid}a`} cx="38%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#ff9d5c" />
          <stop offset="100%" stopColor="#d94500" />
        </radialGradient>
        {/* Subtle inner highlight ring */}
        <radialGradient id={`${gid}b`} cx="50%" cy="50%" r="50%">
          <stop offset="60%" stopColor="transparent" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.08)" />
        </radialGradient>
      </defs>

      {/* Outer circle — filled */}
      <circle cx={cx} cy={cy} r={r} fill={`url(#${gid}a)`} />

      {/* Inner ring highlight */}
      <circle cx={cx} cy={cy} r={r} fill={`url(#${gid}b)`} />

      {/* Thin inner border for depth */}
      <circle cx={cx} cy={cy} r={r - 2.5} stroke="rgba(255,255,255,0.18)" strokeWidth="1" fill="none" />

      {/* Bold "S" lettermark */}
      <text
        x={cx} y={cy + 1}
        textAnchor="middle" dominantBaseline="middle"
        fontFamily="'Manrope', 'DM Sans', Arial, sans-serif"
        fontWeight="800"
        fontSize="26"
        fill="white"
        letterSpacing="-0.5"
      >S</text>

      {/* Small wrench accent — bottom right */}
      <g transform="translate(40,40) rotate(-35)" stroke="rgba(255,255,255,0.75)" strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* wrench head */}
        <path d="M5 0 a3.5 3.5 0 0 0-3.5 3.5c0 .35.05.69.15 1L-4 11a1 1 0 0 0 1.4 1.4l5.55-5.55c.3.1.64.15 1 .15A3.5 3.5 0 1 0 5 0z" />
      </g>

      {/* Three speed-tick marks — bottom arc area */}
      <path d="M22 53.5h5M26.5 56h11M35 53.5h5"
        stroke="rgba(255,255,255,0.45)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

// ── SimontirChatLogo — Logo + "?" badge overlay for chat button ──────────────
function SimontirChatLogo({ size = 64 }: { size?: number }) {
  const badgeR = size * 0.22
  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0, display: 'grid', placeItems: 'center' }}>
      <SimontirLogo size={size} />
      {/* "?" badge pinned bottom-right */}
      <svg
        width={badgeR * 2 + 2}
        height={badgeR * 2 + 2}
        viewBox={`0 0 ${badgeR * 2 + 2} ${badgeR * 2 + 2}`}
        style={{ position: 'absolute', bottom: -2, right: -2 }}
        aria-hidden="true"
      >
        <circle cx={badgeR + 1} cy={badgeR + 1} r={badgeR} fill="#06101e" />
        <circle cx={badgeR + 1} cy={badgeR + 1} r={badgeR - 1} fill="#ff6b1a" />
        <text
          x={badgeR + 1} y={badgeR + 1.5}
          textAnchor="middle" dominantBaseline="middle"
          fontFamily="'Manrope', Arial, sans-serif"
          fontWeight="800"
          fontSize={badgeR * 1.15}
          fill="white"
        >?</text>
      </svg>
    </div>
  )
}

// ── Header ───────────────────────────────────────────────────────────────────
function Header({ title, subtitle, onBack, onChat, alertCount = 0 }: {
  title?: string; subtitle?: string; onBack?: () => void; onChat?: () => void; alertCount?: number
}) {
  return (
    <header className="topbar">
      {onBack ? (
        <ActionButton className="icon-button" onClick={onBack} label="Kembali">
          <Icon name="arrow" size={20} />
        </ActionButton>
      ) : (
        <div className="brand-mark-logo">
          <SimontirLogo size={36} />
        </div>
      )}
      <div className="header-copy">
        <div className="eyebrow">{subtitle ?? 'GOOD MORNING, ARYA'}</div>
        <div className="header-title">{title ?? 'SIMONTIR'}</div>
      </div>
      {onChat ? (
        <ActionButton className="icon-button chat-bell" onClick={onChat} label="Live Chat">
          <SimontirChatLogo size={24} />
        </ActionButton>
      ) : (
        <div className="header-bell-wrap">
          <ActionButton className="icon-button" label="Notifications"><Icon name="bell" /></ActionButton>
          {alertCount > 0 && <span className="bell-dot">{alertCount}</span>}
        </div>
      )}
    </header>
  )
}

// ── Bottom Nav ───────────────────────────────────────────────────────────────
function BottomNav({ active, onChange }: { active: Screen; onChange: (s: Screen) => void }) {
  const items: { id: Screen; label: string; icon: IconName }[] = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'maps', label: 'Maps', icon: 'map' },
    { id: 'catalog', label: 'Catalog', icon: 'catalog' },
    { id: 'garage', label: 'Garage', icon: 'garage' },
    { id: 'profile', label: 'Profil', icon: 'profile' },
  ]
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {items.map((item) => (
        <ActionButton key={item.id} className={`nav-item ${active === item.id ? 'active' : ''}`}
          onClick={() => onChange(item.id)} label={`Open ${item.label}`}>
          <span className="nav-icon"><Icon name={item.icon} size={21} /></span>
          <span>{item.label}</span>
        </ActionButton>
      ))}
    </nav>
  )
}

// ── Helpers ──────────────────────────────────────────────────────────────────
function formatUpdateTime(date: Date): string {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHrs = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHrs / 24)
  if (diffMins < 1) return `Diperbarui hari ini · ${date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}`
  if (diffMins < 60) return `Diperbarui ${diffMins} mnt lalu · ${date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}`
  if (diffHrs < 24) return `Diperbarui ${diffHrs} jam lalu · ${date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}`
  return `Diperbarui ${date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`
}

// ── Health alert engine ───────────────────────────────────────────────────────
type AlertLevel = 'warn' | 'danger'
type HealthAlert = { id: string; level: AlertLevel; icon: IconName; title: string; body: string; actionLabel: string; modalKey: 'oil' | 'service' | 'odo' | 'tire' | 'brake' | 'chain' }

function getHealthAlerts(h: HealthState): HealthAlert[] {
  const alerts: HealthAlert[] = []
  const oilKm = parseFloat(h.oilRemaining.replace(/\./g, '').replace(',', '.')) || 9999

  // Oil
  if (h.oilStatus === 'Perlu Ganti' || oilKm <= 300) {
    alerts.push({ id: 'oil-danger', level: 'danger', icon: 'oil', title: '⚠️ Oli Mesin Hampir Habis!', body: `Sisa oli hanya ${h.oilRemaining} km. Segera ganti sebelum mesin rusak.`, actionLabel: 'Update Oli', modalKey: 'oil' })
  } else if (oilKm <= 800) {
    alerts.push({ id: 'oil-warn', level: 'warn', icon: 'oil', title: 'Oli Mendekati Batas', body: `Sisa ${h.oilRemaining} km. Rencanakan penggantian oli segera.`, actionLabel: 'Update Oli', modalKey: 'oil' })
  }

  // Brake
  const worn = parseInt(h.brakeWorn, 10) || 0
  if (h.brakeStatus === 'Ganti' || worn >= 80) {
    alerts.push({ id: 'brake-danger', level: 'danger', icon: 'brake', title: '🛑 Kampas Rem Kritis!', body: `Keausan ${h.brakeWorn}%. Ganti kampas rem sekarang demi keselamatan.`, actionLabel: 'Update Rem', modalKey: 'brake' })
  } else if (h.brakeStatus === 'Check' || worn >= 60) {
    alerts.push({ id: 'brake-warn', level: 'warn', icon: 'brake', title: 'Kampas Rem Perlu Dicek', body: `Keausan ${h.brakeWorn}%. Periksa kampas rem di bengkel terdekat.`, actionLabel: 'Update Rem', modalKey: 'brake' })
  }

  // Chain
  if (h.chainStatus === 'Ganti') {
    alerts.push({ id: 'chain-danger', level: 'danger', icon: 'chain', title: '⚠️ Rantai Perlu Diganti!', body: 'Rantai dalam kondisi kritis. Segera ganti untuk mencegah putus di jalan.', actionLabel: 'Update Rantai', modalKey: 'chain' })
  } else if (h.chainStatus === 'Lubricate') {
    alerts.push({ id: 'chain-warn', level: 'warn', icon: 'chain', title: 'Rantai Perlu Dilumasi', body: `Terakhir dilumasi: ${h.chainNote}. Segera lumasi rantai untuk mencegah karat.`, actionLabel: 'Update Rantai', modalKey: 'chain' })
  }

  // Tire
  const tireKm = parseFloat(h.tireKmLeft.replace(/\./g, '').replace(',', '.')) || 9999
  if (h.tireStatus === 'Ganti' || tireKm <= 500) {
    alerts.push({ id: 'tire-danger', level: 'danger', icon: 'tire', title: '⚠️ Ban Hampir Habis!', body: `Sisa ban ≈ ${h.tireKmLeft} km. Segera ganti ban untuk keselamatan berkendara.`, actionLabel: 'Update Ban', modalKey: 'tire' })
  } else if (h.tireStatus === 'Perlu Cek' || tireKm <= 1500) {
    alerts.push({ id: 'tire-warn', level: 'warn', icon: 'tire', title: 'Ban Mendekati Batas', body: `Sisa ≈ ${h.tireKmLeft} km. Periksa kondisi ban secepatnya.`, actionLabel: 'Update Ban', modalKey: 'tire' })
  }

  // Next service km
  const nextSvc = parseInt(h.serviceNextKm.replace(/\./g, ''), 10) || 9999
  if (nextSvc <= 200) {
    alerts.push({ id: 'svc-danger', level: 'danger', icon: 'workshop', title: '🔧 Servis Sudah Jatuh Tempo!', body: `Hanya tersisa ${h.serviceNextKm} km menuju jadwal servis berikutnya. Segera booking bengkel.`, actionLabel: 'Update Servis', modalKey: 'service' })
  } else if (nextSvc <= 600) {
    alerts.push({ id: 'svc-warn', level: 'warn', icon: 'workshop', title: 'Jadwal Servis Mendekat', body: `${h.serviceNextKm} km lagi menuju servis berikutnya. Siapkan jadwal ke bengkel.`, actionLabel: 'Update Servis', modalKey: 'service' })
  }

  return alerts
}

function motorHealthScore(h: HealthState): { score: number; label: string; color: string } {
  const alerts = getHealthAlerts(h)
  const dangerCount = alerts.filter((a) => a.level === 'danger').length
  const warnCount   = alerts.filter((a) => a.level === 'warn').length
  const score = Math.max(0, 100 - dangerCount * 25 - warnCount * 10)
  if (score >= 80) return { score, label: 'Sehat', color: '#55d49c' }
  if (score >= 50) return { score, label: 'Perlu Perhatian', color: '#f59e0b' }
  return { score, label: 'Kritis', color: '#ef4444' }
}

// ── Month / Year picker helper ───────────────────────────────────────────────
const MONTHS_ID = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember']
const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agt','Sep','Okt','Nov','Des']
const currentYear = new Date().getFullYear()
const YEARS = Array.from({ length: 10 }, (_, i) => currentYear - i)  // last 10 years

function MonthYearPicker({ label, value, onChange }: {
  label: string
  value: string   // stored as "DD MMM YYYY" or "MMM YYYY" — we display month+year only
  onChange: (v: string) => void
}) {
  // parse existing value — try to extract month index and year
  const parts = value.split(' ')
  const initYear  = parts.find((p) => /^\d{4}$/.test(p)) ?? String(currentYear)
  const initShort = parts.find((p) => MONTHS_SHORT.includes(p))
  const initMonth = initShort ? String(MONTHS_SHORT.indexOf(initShort) + 1).padStart(2, '0') : '01'

  const [month, setMonth] = useState(initMonth)
  const [year,  setYear]  = useState(initYear)

  function emit(m: string, y: string) {
    const idx = parseInt(m, 10) - 1
    onChange(`${MONTHS_SHORT[idx]} ${y}`)
  }

  return (
    <div className="modal-field">
      <label className="garage-label">{label}</label>
      <div className="mypicker-row">
        <select className="garage-input mypicker-select" value={month}
          onChange={(e) => { setMonth(e.target.value); emit(e.target.value, year) }}>
          {MONTHS_ID.map((name, i) => (
            <option key={name} value={String(i + 1).padStart(2, '0')}>{name}</option>
          ))}
        </select>
        <select className="garage-input mypicker-select" value={year}
          onChange={(e) => { setYear(e.target.value); emit(month, e.target.value) }}>
          {YEARS.map((y) => <option key={y} value={String(y)}>{y}</option>)}
        </select>
      </div>
    </div>
  )
}

// ── Update Modal ─────────────────────────────────────────────────────────────
type FieldDef = { key: string; label: string; placeholder: string; type?: string }
function UpdateModal({ title, fields, values, onSave, onClose }: {
  title: string; fields: FieldDef[]; values: Record<string, string>
  onSave: (vals: Record<string, string>) => void; onClose: () => void
}) {
  const [local, setLocal] = useState<Record<string, string>>(values)
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">{title}</span>
          <ActionButton className="modal-close-btn" onClick={onClose} label="Tutup">
            <Icon name="close" size={18} />
          </ActionButton>
        </div>
        {fields.map((f) => (
          <div key={f.key} className="modal-field">
            <label className="garage-label">{f.label}</label>
            <input className="garage-input" type={f.type ?? 'text'} placeholder={f.placeholder}
              value={local[f.key] ?? ''} onChange={(e) => setLocal((p) => ({ ...p, [f.key]: e.target.value }))} />
          </div>
        ))}
        <div className="garage-form-actions" style={{ marginTop: 14 }}>
          <ActionButton className="garage-cancel-btn" onClick={onClose}>Batal</ActionButton>
          <ActionButton className="primary-button garage-save-btn" onClick={() => onSave(local)}>
            <Icon name="check" size={17} />Simpan
          </ActionButton>
        </div>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// LOGIN SCREEN
// ══════════════════════════════════════════════════════════════════════════════
function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [tab, setTab] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit() {
    if (!email.trim() || !pass.trim()) { setError('Email dan password wajib diisi.'); return }
    if (tab === 'register' && !name.trim()) { setError('Nama lengkap wajib diisi.'); return }
    setError('')
    setLoading(true)
    setTimeout(() => { setLoading(false); onLogin() }, 1200)
  }

  return (
    <div className="login-screen">
      {/* Decorative background blobs */}
      <div className="login-blob login-blob--1" />
      <div className="login-blob login-blob--2" />
      <div className="login-blob login-blob--3" />

      {/* Hero area */}
      <div className="login-hero">
        <div className="login-logo-wrap">
          <SimontirLogo size={72} />
          <div className="login-logo-ring" />
        </div>
        <div className="login-brand">SIMONTIR</div>
        <div className="login-tagline">Smart Motor Maintenance &amp; Care</div>
        <div className="login-badges">
          <span className="login-badge"><Icon name="shield" size={11} />Aman &amp; Terpercaya</span>
          <span className="login-badge"><Icon name="award" size={11} />10K+ Pengguna</span>
          <span className="login-badge"><Icon name="wrench" size={11} />Servis Mudah</span>
        </div>
      </div>

      {/* Card */}
      <div className="login-card">
        {/* Tab switcher */}
        <div className="login-tabs">
          <button className={`login-tab ${tab === 'login' ? 'active' : ''}`} onClick={() => { setTab('login'); setError('') }}>Masuk</button>
          <button className={`login-tab ${tab === 'register' ? 'active' : ''}`} onClick={() => { setTab('register'); setError('') }}>Daftar</button>
        </div>

        {tab === 'register' && (
          <>
            <div className="login-field">
              <Icon name="user" size={16} />
              <input placeholder="Nama Lengkap" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </div>
            <div className="login-field">
              <Icon name="phone" size={16} />
              <input placeholder="No. Telepon" value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" />
            </div>
          </>
        )}

        <div className="login-field">
          <Icon name="user" size={16} />
          <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="email" />
        </div>
        <div className="login-field">
          <Icon name="lock" size={16} />
          <input placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)}
            type={showPass ? 'text' : 'password'} autoComplete="current-password" />
          <button className="eye-btn" onClick={() => setShowPass((v) => !v)} aria-label="Toggle password">
            <Icon name={showPass ? 'eye-off' : 'eye'} size={16} />
          </button>
        </div>

        {error && <div className="login-error">{error}</div>}

        {tab === 'login' && (
          <div className="login-forgot">Lupa password?</div>
        )}

        <button className={`login-btn ${loading ? 'loading' : ''}`} onClick={handleSubmit} disabled={loading}>
          {loading ? <span className="spinner" /> : tab === 'login' ? 'Masuk ke Akun' : 'Buat Akun'}
        </button>

        <div className="login-divider"><span>atau</span></div>
        <button className="login-social-btn">
          <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" /><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" /><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" /><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" /></svg>
          Lanjutkan dengan Google
        </button>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// HEALTH STATE TYPE (defined early so modal components can reference it)
// ══════════════════════════════════════════════════════════════════════════════
type HealthState = {
  oilStatus: string; oilRemaining: string; oilUpdatedAt: Date
  serviceDate: string; serviceShop: string; serviceNextKm: string; serviceUpdatedAt: Date
  odoKm: string; odoNextKm: string; odoUpdatedAt: Date
  tireStatus: string; tireKmLeft: string; tireUpdatedAt: Date
  brakeStatus: string; brakeWorn: string; brakeUpdatedAt: Date
  chainStatus: string; chainNote: string; chainUpdatedAt: Date
}

// ── Date-based health-check modals ──────────────────────────────────────────
// Shared modal shell
function HealthModalShell({ title, onClose, onSave, children, forcedSave = false }: {
  title: string; onClose: () => void; onSave: () => void; children: ReactNode; forcedSave?: boolean
}) {
  return (
    <div className={`modal-overlay${forcedSave ? ' modal-overlay--danger' : ''}`} onClick={forcedSave ? undefined : onClose}>
      <div className={`modal-sheet${forcedSave ? ' modal-sheet--danger' : ''}`} onClick={(e) => e.stopPropagation()}>
        {forcedSave && (
          <div className="danger-modal-banner">
            <span className="danger-modal-icon">🚨</span>
            <div className="danger-modal-banner-copy">
              <strong>PERHATIAN KRITIS!</strong>
              <span>Kondisi motor BERBAHAYA. Kamu harus memperbarui data ini sekarang sebelum menutup.</span>
            </div>
          </div>
        )}
        <div className="modal-header">
          <span className="modal-title">{title}</span>
          {!forcedSave && (
            <ActionButton className="modal-close-btn" onClick={onClose} label="Tutup">
              <Icon name="close" size={18} />
            </ActionButton>
          )}
        </div>
        {children}
        <div className="garage-form-actions" style={{ marginTop: 14 }}>
          {!forcedSave && <ActionButton className="garage-cancel-btn" onClick={onClose}>Batal</ActionButton>}
          <ActionButton className={`primary-button garage-save-btn${forcedSave ? ' danger-save-btn' : ''}`} onClick={onSave}>
            <Icon name="check" size={17} />{forcedSave ? 'Update Sekarang — Wajib!' : 'Simpan'}
          </ActionButton>
        </div>
      </div>
    </div>
  )
}

function OilModal({ health, setHealth, close, forcedSave = false }: { health: HealthState; setHealth: React.Dispatch<React.SetStateAction<HealthState>>; close: () => void; forcedSave?: boolean }) {
  const [status,    setStatus]    = useState(health.oilStatus)
  const [remaining, setRemaining] = useState(health.oilRemaining)
  const [dateVal,   setDateVal]   = useState(health.oilUpdatedAt.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' }))
  function save() {
    setHealth((h) => ({ ...h, oilStatus: status, oilRemaining: remaining, oilUpdatedAt: new Date() }))
    close()
  }
  return (
    <HealthModalShell title="Update Engine Oil" onClose={close} onSave={save} forcedSave={forcedSave}>
      <div className="modal-field">
        <label className="garage-label">Status Oli</label>
        <select className="garage-input" value={status} onChange={(e) => setStatus(e.target.value)}>
          {['Good','Perlu Ganti','Sudah Diganti'].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="modal-field">
        <label className="garage-label">Estimasi Sisa (km)</label>
        <input className="garage-input" placeholder="1.240" value={remaining} onChange={(e) => setRemaining(e.target.value)} />
      </div>
      <MonthYearPicker label="Tanggal Ganti Oli (Bulan / Tahun)" value={dateVal} onChange={setDateVal} />
    </HealthModalShell>
  )
}

function ServiceModal({ health, setHealth, close, forcedSave = false }: { health: HealthState; setHealth: React.Dispatch<React.SetStateAction<HealthState>>; close: () => void; forcedSave?: boolean }) {
  const [shop,    setShop]    = useState(health.serviceShop)
  const [nextKm,  setNextKm]  = useState(health.serviceNextKm)
  const [dateVal, setDateVal] = useState(health.serviceDate)
  function save() {
    setHealth((h) => ({ ...h, serviceDate: dateVal, serviceShop: shop, serviceNextKm: nextKm, serviceUpdatedAt: new Date() }))
    close()
  }
  return (
    <HealthModalShell title="Update Last Service" onClose={close} onSave={save} forcedSave={forcedSave}>
      <MonthYearPicker label="Tanggal Servis (Bulan / Tahun)" value={dateVal} onChange={setDateVal} />
      <div className="modal-field">
        <label className="garage-label">Nama Bengkel</label>
        <input className="garage-input" placeholder="Ahass Motor · Jl. Merdeka" value={shop} onChange={(e) => setShop(e.target.value)} />
      </div>
      <div className="modal-field">
        <label className="garage-label">Jarak Servis Berikutnya (km)</label>
        <input className="garage-input" placeholder="860" value={nextKm} onChange={(e) => setNextKm(e.target.value)} />
      </div>
    </HealthModalShell>
  )
}

function TireModal({ health, setHealth, close, forcedSave = false }: { health: HealthState; setHealth: React.Dispatch<React.SetStateAction<HealthState>>; close: () => void; forcedSave?: boolean }) {
  const [status,  setStatus]  = useState(health.tireStatus)
  const [kmLeft,  setKmLeft]  = useState(health.tireKmLeft)
  const [dateVal, setDateVal] = useState(health.tireUpdatedAt.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' }))
  function save() {
    setHealth((h) => ({ ...h, tireStatus: status, tireKmLeft: kmLeft, tireUpdatedAt: new Date() }))
    close()
  }
  return (
    <HealthModalShell title="Update Kondisi Ban" onClose={close} onSave={save} forcedSave={forcedSave}>
      <div className="modal-field">
        <label className="garage-label">Status Ban</label>
        <select className="garage-input" value={status} onChange={(e) => setStatus(e.target.value)}>
          {['Good','Perlu Cek','Ganti'].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="modal-field">
        <label className="garage-label">Estimasi Sisa (km)</label>
        <input className="garage-input" placeholder="4.200" value={kmLeft} onChange={(e) => setKmLeft(e.target.value)} />
      </div>
      <MonthYearPicker label="Terakhir Diganti (Bulan / Tahun)" value={dateVal} onChange={setDateVal} />
    </HealthModalShell>
  )
}

function BrakeModal({ health, setHealth, close, forcedSave = false }: { health: HealthState; setHealth: React.Dispatch<React.SetStateAction<HealthState>>; close: () => void; forcedSave?: boolean }) {
  const [status,  setStatus]  = useState(health.brakeStatus)
  const [worn,    setWorn]     = useState(health.brakeWorn)
  const [dateVal, setDateVal] = useState(health.brakeUpdatedAt.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' }))
  function save() {
    setHealth((h) => ({ ...h, brakeStatus: status, brakeWorn: worn, brakeUpdatedAt: new Date() }))
    close()
  }
  return (
    <HealthModalShell title="Update Kampas Rem" onClose={close} onSave={save} forcedSave={forcedSave}>
      <div className="modal-field">
        <label className="garage-label">Status Kampas Rem</label>
        <select className="garage-input" value={status} onChange={(e) => setStatus(e.target.value)}>
          {['Good','Check','Ganti'].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="modal-field">
        <label className="garage-label">Keausan (%)</label>
        <input className="garage-input" type="number" placeholder="40" value={worn} onChange={(e) => setWorn(e.target.value)} />
      </div>
      <MonthYearPicker label="Terakhir Dicek (Bulan / Tahun)" value={dateVal} onChange={setDateVal} />
    </HealthModalShell>
  )
}

function ChainModal({ health, setHealth, close, forcedSave = false }: { health: HealthState; setHealth: React.Dispatch<React.SetStateAction<HealthState>>; close: () => void; forcedSave?: boolean }) {
  const [status,  setStatus]  = useState(health.chainStatus)
  const [note,    setNote]     = useState(health.chainNote)
  const [dateVal, setDateVal] = useState(health.chainUpdatedAt.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' }))
  function save() {
    setHealth((h) => ({ ...h, chainStatus: status, chainNote: note, chainUpdatedAt: new Date() }))
    close()
  }
  return (
    <HealthModalShell title="Update Rantai" onClose={close} onSave={save} forcedSave={forcedSave}>
      <div className="modal-field">
        <label className="garage-label">Status Rantai</label>
        <select className="garage-input" value={status} onChange={(e) => setStatus(e.target.value)}>
          {['Good','Lubricate','Ganti'].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <MonthYearPicker label="Terakhir Dilumasi (Bulan / Tahun)" value={dateVal} onChange={setDateVal} />
      <div className="modal-field">
        <label className="garage-label">Catatan</label>
        <input className="garage-input" placeholder="Contoh: 3 mgg lalu" value={note} onChange={(e) => setNote(e.target.value)} />
      </div>
    </HealthModalShell>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// DASHBOARD / HOME
// ══════════════════════════════════════════════════════════════════════════════
function Dashboard({ navigate }: { navigate: (s: Screen) => void }) {
  const actions: { label: string; icon: IconName; target?: Screen }[] = [
    { label: 'Cari Bengkel', icon: 'workshop', target: 'maps' },
    { label: 'Spare Parts', icon: 'parts', target: 'catalog' },
    { label: 'Komunitas', icon: 'community', target: 'catalog' },
    { label: 'Tips Perawatan', icon: 'tips', target: 'catalog' },
  ]
  const [health, setHealth] = useState<HealthState>({
    oilStatus: 'Good', oilRemaining: '1.240', oilUpdatedAt: new Date(Date.now() - 3 * 86400000),
    serviceDate: '12 Mar 2025', serviceShop: 'Ahass Motor · Jl. Merdeka', serviceNextKm: '860',
    serviceUpdatedAt: new Date(Date.now() - 10 * 86400000),
    odoKm: '14.320', odoNextKm: '15.000', odoUpdatedAt: new Date(Date.now() - 86400000),
    tireStatus: 'Good', tireKmLeft: '4.200', tireUpdatedAt: new Date(Date.now() - 5 * 86400000),
    brakeStatus: 'Check', brakeWorn: '40', brakeUpdatedAt: new Date(Date.now() - 2 * 86400000),
    chainStatus: 'Lubricate', chainNote: '3 mgg lalu', chainUpdatedAt: new Date(Date.now() - 7 * 86400000),
  })
  type ModalKey = 'oil' | 'service' | 'odo' | 'tire' | 'brake' | 'chain' | null
  const [activeModal, setActiveModal] = useState<ModalKey>(null)
  const [modalFromDanger, setModalFromDanger] = useState(false)
  const [toast, setToast] = useState<string>('')
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([])
  function showToast(msg = 'Data berhasil diperbarui!') { setToast(msg); setTimeout(() => setToast(''), 2400) }
  const oilGood = health.oilStatus.toLowerCase() === 'good'
  const brakeWarn = health.brakeStatus.toLowerCase() !== 'good'
  const chainWarn = health.chainStatus.toLowerCase() !== 'good'

  const allAlerts = getHealthAlerts(health)
  const visibleAlerts = allAlerts.filter((a) => !dismissedAlerts.includes(a.id))
  const hScore = motorHealthScore(health)
  const latestUpdate = new Date(Math.max(
    health.oilUpdatedAt.getTime(), health.serviceUpdatedAt.getTime(),
    health.odoUpdatedAt.getTime(), health.tireUpdatedAt.getTime(),
    health.brakeUpdatedAt.getTime(), health.chainUpdatedAt.getTime()
  ))

  return (
    <div className="screen scroll-screen">
      <Header onChat={() => navigate('chat')} alertCount={visibleAlerts.length} />
      <main className="screen-content">
        {toast && <div className="garage-toast"><Icon name="check" size={16} />{toast}</div>}

        <section className="vehicle-card">
          <div>
            <div className="eyebrow orange">YOUR MOTORCYCLE</div>
            <div className="vehicle-name">Honda Vario 160</div>
            <div className="plate">B 3721 KZH · 2023</div>
          </div>
          <div className="bike-orbit"><Icon name="parts" size={30} /></div>
        </section>

        {/* Health Score strip */}
        <div className="health-score-strip">
          <div className="hs-left">
            <div className="hs-label">Kesehatan Motor</div>
            <div className="hs-bar-track">
              <div className="hs-bar-fill" style={{ width: `${hScore.score}%`, background: hScore.color }} />
            </div>
          </div>
          <div className="hs-badge" style={{ background: `${hScore.color}22`, color: hScore.color, borderColor: `${hScore.color}55` }}>
            <span className="hs-score">{hScore.score}</span>
            <span className="hs-score-label">{hScore.label}</span>
          </div>
        </div>

        {/* Alert banners */}
        {visibleAlerts.length > 0 && (
          <div className="alerts-section">
            {visibleAlerts.map((alert) => (
              <div key={alert.id} className={`alert-card alert-card--${alert.level}${alert.level === 'danger' ? ' alert-card--danger-blink' : ''}`}>
                <div className={`alert-icon-wrap alert-icon--${alert.level}`}>
                  <Icon name={alert.icon} size={18} />
                </div>
                <div className="alert-body">
                  <div className="alert-title">{alert.title}</div>
                  <div className="alert-msg">{alert.body}</div>
                  <button className="alert-action-btn" onClick={() => {
                    setModalFromDanger(alert.level === 'danger')
                    setActiveModal(alert.modalKey)
                    setDismissedAlerts((p) => [...p, alert.id])
                  }}>
                    {alert.actionLabel} →
                  </button>
                </div>
                {/* Only warn-level alerts can be dismissed without action */}
                {alert.level === 'warn' && (
                  <button className="alert-dismiss" onClick={() => setDismissedAlerts((p) => [...p, alert.id])} aria-label="Tutup">✕</button>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="section-heading">
          <div className="section-title">Status Kendaraan</div>
          <span className="updated">Update: {latestUpdate.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
        </div>

        {/* Oil */}
        <section className="status-grid status-grid--1col">
          <article className="status-card status-card--wide">
            <div className="status-card-toprow">
              <div className="status-icon"><Icon name="oil" /></div>
              <ActionButton className="update-btn" onClick={() => setActiveModal('oil')} label="Update Engine Oil">
                <Icon name="edit" size={14} />Update
              </ActionButton>
            </div>
            <div className="status-label">Engine Oil</div>
            <div className="status-row">
              <strong>{health.oilStatus}</strong>
              {oilGood ? <span className="good-dot" /> : <span className="warn-dot" />}
            </div>
            <div className="mini-bar"><span className={oilGood ? 'bar-good' : 'bar-warn'} /></div>
            <small>{health.oilRemaining} km remaining</small>
            <div className="update-timestamp">{formatUpdateTime(health.oilUpdatedAt)}</div>
          </article>
        </section>

        {/* Service & Odo */}
        <section className="status-grid" style={{ marginTop: 11 }}>
          <article className="status-card status-card--wide">
            <div className="status-card-toprow">
              <div className="status-icon status-icon--blue"><Icon name="calendar" /></div>
              <ActionButton className="update-btn" onClick={() => setActiveModal('service')} label="Update Service">
                <Icon name="edit" size={14} />Update
              </ActionButton>
            </div>
            <div className="status-label">Last Service</div>
            <div className="status-row"><strong>{health.serviceDate}</strong></div>
            <div className="status-sub">{health.serviceShop}</div>
            <small>Next in <span className="warn-text">{health.serviceNextKm} km</span></small>
            <div className="update-timestamp">{formatUpdateTime(health.serviceUpdatedAt)}</div>
          </article>
          <article className="status-card status-card--wide">
            <div className="status-card-toprow">
              <div className="status-icon status-icon--purple"><Icon name="speedometer" /></div>
              <ActionButton className="update-btn" onClick={() => setActiveModal('odo')} label="Update Odo">
                <Icon name="edit" size={14} />Update
              </ActionButton>
            </div>
            <div className="status-label">Odometer</div>
            <div className="status-row"><strong>{health.odoKm} km</strong></div>
            <div className="mini-bar" style={{ margin: '10px 0 6px' }}><span className="bar-odo" /></div>
            <small>Tune-up at {health.odoNextKm} km</small>
            <div className="update-timestamp">{formatUpdateTime(health.odoUpdatedAt)}</div>
          </article>
        </section>

        {/* Tire, Brake, Chain */}
        <section className="status-grid status-grid--3col" style={{ marginTop: 11 }}>
          {[
            { key: 'tire' as ModalKey, icon: 'tire' as IconName, label: 'Ban', status: health.tireStatus, sub: `≈${health.tireKmLeft} km`, ts: health.tireUpdatedAt, warn: health.tireStatus.toLowerCase() !== 'good', cls: '' },
            { key: 'brake' as ModalKey, icon: 'brake' as IconName, label: 'Rem', status: health.brakeStatus, sub: `${health.brakeWorn}% aus`, ts: health.brakeUpdatedAt, warn: brakeWarn, cls: 'status-icon--warn' },
            { key: 'chain' as ModalKey, icon: 'chain' as IconName, label: 'Rantai', status: health.chainStatus, sub: health.chainNote, ts: health.chainUpdatedAt, warn: chainWarn, cls: 'status-icon--purple' },
          ].map((item) => (
            <article className="status-card status-card--sm" key={item.key}>
              <div className="status-card-toprow">
                <div className={`status-icon status-icon--sm ${item.cls}`}><Icon name={item.icon} size={18} /></div>
                <ActionButton className="update-btn update-btn--xs" onClick={() => setActiveModal(item.key)} label={`Update ${item.label}`}>
                  <Icon name="edit" size={12} />
                </ActionButton>
              </div>
              <div className="status-label">{item.label}</div>
              <span className={`pill ${item.warn ? 'pill--warn' : 'pill--good'}`}>{item.status}</span>
              <small>{item.sub}</small>
              <div className="update-timestamp update-timestamp--xs">{formatUpdateTime(item.ts)}</div>
            </article>
          ))}
        </section>

        <div className="section-heading"><div className="section-title">Akses Cepat</div></div>
        <section className="action-grid">
          {actions.map((action) => (
            <ActionButton key={action.label} className="action-card" onClick={() => action.target && navigate(action.target)}>
              <span className="action-icon"><Icon name={action.icon} size={24} /></span>
              <span>{action.label}</span>
              <Icon name="chevron" size={17} />
            </ActionButton>
          ))}
        </section>

        {/* Live Chat Banner */}
        <div className="chat-banner" onClick={() => navigate('chat')}>
          <div className="chat-banner-icon">
            <SimontirChatLogo size={26} />
          </div>
          <div className="chat-banner-copy">
            <strong>Asisten SIMONTIR</strong>
            <span><span className="chat-banner-ai-badge">AI</span>Tanya seputar perawatan motor kamu</span>
          </div>
          <Icon name="chevron" size={18} />
        </div>

        <section className="tip-banner">
          <div className="tip-copy">
            <span className="tip-tag">TIPS PERAWATAN</span>
            <div>Panaskan mesin 2–3 menit sebelum berkendara.</div>
          </div>
          <Icon name="tips" size={30} />
        </section>
      </main>

      {/* Modals — on save: dismiss stale alerts for that component so engine re-evaluates */}
      {activeModal === 'oil' && (
        <OilModal health={health} setHealth={setHealth} forcedSave={modalFromDanger} close={() => {
          setModalFromDanger(false)
          setActiveModal(null)
          setDismissedAlerts((p) => p.filter((id) => !id.startsWith('oil')))
          showToast('Oli berhasil diperbarui! ✅')
        }} />
      )}
      {activeModal === 'service' && (
        <ServiceModal health={health} setHealth={setHealth} forcedSave={modalFromDanger} close={() => {
          setModalFromDanger(false)
          setActiveModal(null)
          setDismissedAlerts((p) => p.filter((id) => !id.startsWith('svc')))
          showToast('Data servis berhasil diperbarui! ✅')
        }} />
      )}
      {activeModal === 'odo' && (
        <UpdateModal title="Update Odometer"
          fields={[{ key: 'odoKm', label: 'Odometer Saat Ini (km)', placeholder: '14.320' }, { key: 'odoNextKm', label: 'Tune-up Berikutnya (km)', placeholder: '15.000' }]}
          values={{ odoKm: health.odoKm, odoNextKm: health.odoNextKm }}
          onSave={(v) => {
            setHealth((h) => ({ ...h, odoKm: v.odoKm, odoNextKm: v.odoNextKm, odoUpdatedAt: new Date() }))
            setModalFromDanger(false)
            setActiveModal(null)
            showToast('Odometer berhasil diperbarui! ✅')
          }}
          onClose={() => setActiveModal(null)} />
      )}
      {activeModal === 'tire' && (
        <TireModal health={health} setHealth={setHealth} forcedSave={modalFromDanger} close={() => {
          setModalFromDanger(false)
          setActiveModal(null)
          setDismissedAlerts((p) => p.filter((id) => !id.startsWith('tire')))
          showToast('Kondisi ban berhasil diperbarui! ✅')
        }} />
      )}
      {activeModal === 'brake' && (
        <BrakeModal health={health} setHealth={setHealth} forcedSave={modalFromDanger} close={() => {
          setModalFromDanger(false)
          setActiveModal(null)
          setDismissedAlerts((p) => p.filter((id) => !id.startsWith('brake')))
          showToast('Kampas rem berhasil diperbarui! ✅')
        }} />
      )}
      {activeModal === 'chain' && (
        <ChainModal health={health} setHealth={setHealth} forcedSave={modalFromDanger} close={() => {
          setModalFromDanger(false)
          setActiveModal(null)
          setDismissedAlerts((p) => p.filter((id) => !id.startsWith('chain')))
          showToast('Rantai berhasil diperbarui! ✅')
        }} />
      )}
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// MAPS SCREEN
// ══════════════════════════════════════════════════════════════════════════════
function MapsScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="screen map-screen">
      <div className="map-canvas">
        <div className="road road-one" /><div className="road road-two" />
        <div className="road road-three" /><div className="road road-four" />
        <div className="water" />
        <span className="map-label label-one">Jl. Merdeka</span>
        <span className="map-label label-two">Pahlawan</span>
        <span className="map-label label-three">Cipete</span>
        <button className="map-back-btn" onClick={onBack} aria-label="Kembali">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <div className="map-search">
          <Icon name="search" size={20} />
          <input aria-label="Search workshops" placeholder="Cari bengkel terdekat" />
          <ActionButton className="filter-button" label="Filter"><Icon name="parts" size={18} /></ActionButton>
        </div>
        <div className="map-brand"><span>S</span><b>SIMONTIR</b></div>
        <div className="pin pin-one"><Icon name="workshop" size={18} /></div>
        <div className="pin pin-two"><Icon name="workshop" size={18} /></div>
        <div className="pin pin-three"><Icon name="workshop" size={18} /></div>
        <div className="current-location"><span /></div>
        <ActionButton className="locate-button" label="Lokasi saya"><Icon name="pin" size={20} /></ActionButton>
      </div>
      <section className="workshop-sheet">
        <div className="sheet-handle" />
        <div className="nearby-row">
          <div><span className="eyebrow orange">BENGKEL TERDEKAT</span><div className="nearby-count">3 nearby</div></div>
          <span className="open-pill">Buka sekarang</span>
        </div>
        <div className="workshop-info">
          <img src={workshopPhoto} alt="Workshop" />
          <div>
            <div className="workshop-name">Ahass Motor</div>
            <div className="rating"><Icon name="star" size={14} /> 4.8 <span>· 128 ulasan</span></div>
            <div className="distance"><Icon name="pin" size={14} /> 2.5 km · Jl. Merdeka</div>
          </div>
        </div>
        <ActionButton className="primary-button"><span>Petunjuk Arah</span><Icon name="arrow" size={19} /></ActionButton>
      </section>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// CATALOG SCREEN
// ══════════════════════════════════════════════════════════════════════════════
const products = [
  { name: 'MPX2 Engine Oil', detail: '0.8L · Fully synthetic', price: 'Rp 58.000', image: partsPhoto },
  { name: 'Vario Air Filter', detail: 'Genuine Honda part', price: 'Rp 72.500', image: bikePhoto },
  { name: 'Front Brake Pads', detail: 'High performance ceramic', price: 'Rp 95.000', image: workshopPhoto },
]
function CatalogScreen() {
  const [tab, setTab] = useState<'parts' | 'community'>('parts')
  return (
    <div className="screen scroll-screen">
      <Header title="Catalog" subtitle="SIMONTIR STORE" />
      <main className="screen-content catalog-content">
        <div className="tabs">
          <ActionButton className={tab === 'parts' ? 'selected' : ''} onClick={() => setTab('parts')}>Spare Parts</ActionButton>
          <ActionButton className={tab === 'community' ? 'selected' : ''} onClick={() => setTab('community')}>Komunitas</ActionButton>
        </div>
        {tab === 'parts' ? (
          <>
            <div className="catalog-heading">
              <div><div className="section-title">Rekomendasi Suku Cadang</div><span>Cocok untuk Honda Vario 160</span></div>
              <ActionButton className="text-button">Lihat semua</ActionButton>
            </div>
            <section className="product-list">
              {products.map((p) => (
                <article className="product-card" key={p.name}>
                  <img src={p.image} alt={p.name} />
                  <div className="product-copy">
                    <div className="product-name">{p.name}</div>
                    <span>{p.detail}</span>
                    <strong>{p.price}</strong>
                  </div>
                  <ActionButton className="buy-button">Beli</ActionButton>
                </article>
              ))}
            </section>
          </>
        ) : (
          <section className="community-card">
            <div className="community-image" style={{ backgroundImage: `url(${bikePhoto})` }} />
            <span className="tip-tag">SIMONTIR RIDERS</span>
            <div className="community-title">Ride better, together.</div>
            <p>Bergabung dengan 12.400+ pengendara yang berbagi rute, bengkel terpercaya, dan tips perawatan.</p>
            <ActionButton className="primary-button">Jelajahi Komunitas <Icon name="arrow" size={19} /></ActionButton>
          </section>
        )}
        <div className="section-heading tips-heading">
          <div className="section-title">Tips Perawatan Terbaru</div>
          <ActionButton className="text-button">Lihat semua</ActionButton>
        </div>
        <section className="articles">
          <article className="article-card">
            <img src={workshopPhoto} alt="Servis motor" />
            <div><span>PERAWATAN MESIN · 4 MIN</span><strong>5 tanda oli mesin perlu diganti</strong></div>
          </article>
          <article className="article-card">
            <img src={bikePhoto} alt="Berkendara" />
            <div><span>KESELAMATAN · 3 MIN</span><strong>Cek sebelum berkendara</strong></div>
          </article>
        </section>
      </main>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// GARAGE SCREEN
// ══════════════════════════════════════════════════════════════════════════════
type Motorcycle = { id: number; brand: string; model: string; plate: string; year: string }
const BRANDS = ['Honda', 'Yamaha', 'Suzuki', 'Kawasaki', 'TVS', 'Royal Enfield', 'Lainnya']

function GarageScreen() {
  const [bikes, setBikes] = useState<Motorcycle[]>([
    { id: 1, brand: 'Honda', model: 'Vario 160', plate: 'B 3721 KZH', year: '2023' },
  ])
  const [showForm, setShowForm] = useState(false)
  const [brand, setBrand] = useState('Honda')
  const [model, setModel] = useState(''); const [plate, setPlate] = useState('')
  const [year, setYear] = useState(''); const [saved, setSaved] = useState(false)

  function handleAdd() {
    if (!model.trim() || !plate.trim() || !year.trim()) return
    setBikes((p) => [...p, { id: Date.now(), brand, model: model.trim(), plate: plate.trim().toUpperCase(), year: year.trim() }])
    setModel(''); setPlate(''); setYear(''); setBrand('Honda')
    setShowForm(false); setSaved(true); setTimeout(() => setSaved(false), 2200)
  }

  return (
    <div className="screen scroll-screen">
      <Header title="Garage" subtitle="MY MOTORCYCLES" />
      <main className="screen-content">
        {saved && <div className="garage-toast"><Icon name="check" size={16} />Motor berhasil ditambahkan!</div>}
        <div className="section-heading">
          <div className="section-title">Daftar Motor</div>
          <ActionButton className="add-bike-btn" onClick={() => setShowForm((v) => !v)} label="Tambah motor">
            <Icon name="plus" size={17} />Tambah Motor
          </ActionButton>
        </div>
        {showForm && (
          <div className="garage-form">
            <div className="garage-form-title">Tambah Motor Baru</div>
            <label className="garage-label">Merek</label>
            <select className="garage-input" value={brand} onChange={(e) => setBrand(e.target.value)}>
              {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <label className="garage-label">Model / Tipe</label>
            <input className="garage-input" placeholder="Vario 160, NMAX, GSX-R150" value={model} onChange={(e) => setModel(e.target.value)} />
            <label className="garage-label">Nomor Plat</label>
            <input className="garage-input" placeholder="B 3721 KZH" value={plate} onChange={(e) => setPlate(e.target.value)} />
            <label className="garage-label">Tahun</label>
            <input className="garage-input" type="number" placeholder="2023" value={year} onChange={(e) => setYear(e.target.value)} />
            <div className="garage-form-actions">
              <ActionButton className="garage-cancel-btn" onClick={() => setShowForm(false)}>Batal</ActionButton>
              <ActionButton className="primary-button garage-save-btn" onClick={handleAdd}><Icon name="check" size={17} />Simpan Motor</ActionButton>
            </div>
          </div>
        )}
        <section className="garage-list">
          {bikes.length === 0 && <div className="garage-empty"><Icon name="garage" size={38} /><p>Belum ada motor.</p></div>}
          {bikes.map((bike) => (
            <article className="garage-card" key={bike.id}>
              <div className="garage-card-icon"><Icon name="garage" size={26} /></div>
              <div className="garage-card-copy">
                <div className="garage-card-name">{bike.brand} {bike.model}</div>
                <div className="garage-card-meta">{bike.plate} · {bike.year}</div>
              </div>
              <ActionButton className="garage-remove-btn" onClick={() => setBikes((p) => p.filter((b) => b.id !== bike.id))} label="Hapus">
                <Icon name="trash" size={16} />
              </ActionButton>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// LIVE CHAT SCREEN
// ══════════════════════════════════════════════════════════════════════════════
type ChatMsg = { id: number; from: 'user' | 'bot'; text: string }

const BOT_FAQ: { trigger: RegExp; answer: string }[] = [
  { trigger: /oli|oil/i, answer: 'Ganti oli mesin setiap **2.000–3.000 km** atau 3 bulan sekali. Gunakan oli yang sesuai spesifikasi motor kamu (cek buku manual). Tanda oli perlu ganti: warna hitam pekat, mesin kasar, atau indikator menyala.' },
  { trigger: /rem|brake|kampas/i, answer: 'Kampas rem perlu diganti bila **ketebalan < 2mm** atau saat pengereman terasa kurang pakem. Cek kampas rem setiap 6.000 km. Jangan abaikan bunyi berdecit saat mengerem.' },
  { trigger: /ban|tire/i, answer: 'Tekanan ban ideal motor matic: **depan 28–30 psi**, belakang **30–33 psi**. Ganti ban bila sudah gundul atau retak. Umur ban rata-rata 2–3 tahun atau 20.000 km.' },
  { trigger: /rantai|chain|gear/i, answer: 'Lumasi rantai setiap **500 km** menggunakan chain lube. Kencangkan bila kendur (gerak bebas rantai max 2 cm). Ganti rantai dan gear set setiap 15.000–20.000 km.' },
  { trigger: /busi|spark/i, answer: 'Ganti busi setiap **8.000 km** untuk busi standar, atau **15.000 km** untuk busi iridium. Tanda busi rusak: motor susah menyala, tarikan berat, atau boros bensin.' },
  { trigger: /karburator|karbu|injektor|injek/i, answer: 'Bersihkan karburator/injektor setiap **10.000 km**. Tanda tersumbat: motor brebet, susah start, atau konsumsi BBM meningkat. Gunakan cairan pembersih injektor atau bawa ke bengkel.' },
  { trigger: /air filter|filter udara|saringan/i, answer: 'Bersihkan filter udara setiap **4.000 km** dan ganti setiap **12.000–16.000 km**. Filter kotor menyebabkan motor boros BBM dan tenaga berkurang.' },
  { trigger: /aki|accu|battery/i, answer: 'Umur aki motor rata-rata **2–3 tahun**. Tanda aki lemah: lampu redup, klakson tidak nyaring, starter elektrik lambat. Cek tegangan aki: idealnya **12.4–12.8 V**.' },
  { trigger: /servis|service|tune/i, answer: 'Jadwal servis rutin Honda Vario: setiap **2.000 km** pertama, lalu setiap **4.000 km**. Servis rutin meliputi: ganti oli, cek rem, cek tekanan ban, bersihkan filter, dan cek kelistrikan.' },
  { trigger: /bbm|bensin|boros/i, answer: 'Motor boros BBM biasanya disebabkan: tekanan ban kurang, filter udara kotor, karburator/injektor kotor, atau busi aus. Pastikan semua komponen dalam kondisi prima untuk efisiensi optimal.' },
]

const QUICK_QUESTIONS = [
  'Kapan ganti oli?', 'Cek kondisi rem', 'Tips ban motor',
  'Jadwal servis rutin', 'Tanda busi rusak', 'Cara merawat rantai',
]

function ChatScreen({ onBack }: { onBack: () => void }) {
  const [messages, setMessages] = useState<ChatMsg[]>([
    { id: 0, from: 'bot', text: 'Halo! 👋 Saya Asisten SIMONTIR. Saya siap membantu menjawab pertanyaan seputar perawatan motor kamu. Silakan ketik pertanyaanmu atau pilih topik di bawah!' },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, typing])

  function getBotReply(text: string): string {
    for (const faq of BOT_FAQ) {
      if (faq.trigger.test(text)) return faq.answer
    }
    return 'Maaf, saya belum memiliki jawaban untuk pertanyaan tersebut. Coba tanyakan hal lain seperti **oli, rem, ban, rantai, busi**, atau **jadwal servis**. Atau hubungi bengkel terdekat melalui menu Maps. 🔧'
  }

  function sendMessage(text: string) {
    const trimmed = text.trim()
    if (!trimmed) return
    const userMsg: ChatMsg = { id: Date.now(), from: 'user', text: trimmed }
    setMessages((p) => [...p, userMsg])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      const reply = getBotReply(trimmed)
      setMessages((p) => [...p, { id: Date.now() + 1, from: 'bot', text: reply }])
      setTyping(false)
    }, 900 + Math.random() * 500)
  }

  function renderText(text: string) {
    return text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
      i % 2 === 1 ? <strong key={i}>{part}</strong> : part
    )
  }

  return (
    <div className="screen chat-screen">
      <header className="chat-header">
        <ActionButton className="icon-button" onClick={onBack} label="Kembali">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
        </ActionButton>
        <div className="chat-header-info">
          <div className="chat-avatar-sm">
            <SimontirLogo size={26} />
          </div>
          <div>
            <div className="chat-name">Asisten SIMONTIR</div>
            <div className="chat-status">
              <span className="chat-online-dot" />Online · Siap membantu
            </div>
          </div>
        </div>
        <div style={{ width: 38 }} />
      </header>

      <div className="chat-body">
        {messages.map((msg) => (
          <div key={msg.id} className={`chat-bubble-wrap ${msg.from === 'user' ? 'user' : 'bot'}`}>
            {msg.from === 'bot' && <div className="chat-bot-avatar"><SimontirLogo size={20} /></div>}
            <div className={`chat-bubble ${msg.from === 'user' ? 'chat-bubble--user' : 'chat-bubble--bot'}`}>
              {renderText(msg.text)}
            </div>
          </div>
        ))}
        {typing && (
          <div className="chat-bubble-wrap bot">
            <div className="chat-bot-avatar"><SimontirLogo size={20} /></div>
            <div className="chat-bubble chat-bubble--bot chat-typing">
              <span /><span /><span />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {messages.length <= 2 && (
        <div className="chat-quick-wrap">
          <div className="chat-quick-scroll">
            {QUICK_QUESTIONS.map((q) => (
              <button key={q} className="chat-quick-btn" onClick={() => sendMessage(q)}>{q}</button>
            ))}
          </div>
        </div>
      )}

      <div className="chat-input-bar">
        <input
          className="chat-input"
          placeholder="Ketik pertanyaan tentang motor..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
        />
        <ActionButton className="chat-send-btn" onClick={() => sendMessage(input)} label="Kirim">
          <Icon name="send" size={18} />
        </ActionButton>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// PROFILE SCREEN — Full featured
// ══════════════════════════════════════════════════════════════════════════════
type ServiceRecord = {
  id: number
  date: string
  type: string
  shop: string
  km: string
  cost: string
}

const SERVICE_TYPES = [
  'Servis Rutin', 'Ganti Oli', 'Ganti Ban Depan', 'Ganti Ban Belakang',
  'Ganti Kampas Rem', 'Ganti Busi', 'Servis Karburator/Injektor',
  'Ganti Filter Udara', 'Ganti Aki', 'Servis Rantai', 'Lainnya',
]

// ══════════════════════════════════════════════════════════════════════════════
// SERVICE HISTORY SCREEN
// ══════════════════════════════════════════════════════════════════════════════
function ServiceHistoryScreen({
  serviceHistory,
  setServiceHistory,
  onBack,
}: {
  serviceHistory: ServiceRecord[]
  setServiceHistory: React.Dispatch<React.SetStateAction<ServiceRecord[]>>
  onBack: () => void
}) {
  const [showForm, setShowForm] = useState(false)
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null)
  const [toast, setToast] = useState('')

  const [svcType, setSvcType] = useState(SERVICE_TYPES[0])
  const [svcShop, setSvcShop] = useState('')
  const [svcKm,   setSvcKm]   = useState('')
  const [svcCost, setSvcCost] = useState('')
  const [svcDate, setSvcDate] = useState('')
  const [svcError, setSvcError] = useState('')

  function resetForm() {
    setSvcType(SERVICE_TYPES[0]); setSvcShop(''); setSvcKm('')
    setSvcCost(''); setSvcDate(''); setSvcError('')
  }

  function handleAdd() {
    if (!svcShop.trim()) { setSvcError('Nama bengkel wajib diisi.'); return }
    if (!svcKm.trim())   { setSvcError('Odometer wajib diisi.'); return }
    if (!svcDate.trim()) { setSvcError('Tanggal servis wajib diisi.'); return }
    const rec: ServiceRecord = {
      id: Date.now(),
      date: svcDate.trim(),
      type: svcType,
      shop: svcShop.trim(),
      km: svcKm.trim(),
      cost: svcCost.trim() ? `Rp ${svcCost.trim()}` : '—',
    }
    setServiceHistory((prev) => [rec, ...prev])
    resetForm()
    setShowForm(false)
    setToast('Riwayat servis berhasil ditambahkan! ✅')
    setTimeout(() => setToast(''), 2400)
  }

  function handleDelete(id: number) {
    setServiceHistory((prev) => prev.filter((s) => s.id !== id))
    setDeleteConfirmId(null)
    setToast('Riwayat servis dihapus.')
    setTimeout(() => setToast(''), 2000)
  }

  // Group service records by year
  const grouped = serviceHistory.reduce<Record<string, ServiceRecord[]>>((acc, s) => {
    const year = s.date.split(' ').at(-1) ?? 'Lainnya'
    if (!acc[year]) acc[year] = []
    acc[year].push(s)
    return acc
  }, {})
  const years = Object.keys(grouped).sort((a, b) => Number(b) - Number(a))

  return (
    <div className="screen scroll-screen">
      {/* Custom header with back button */}
      <div className="shs-topbar">
        <button className="shs-back-btn" onClick={onBack} aria-label="Kembali">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <div className="shs-header-copy">
          <div className="eyebrow orange">RIWAYAT KENDARAAN</div>
          <div className="header-title">Riwayat Servis</div>
        </div>
        <button
          className="shs-add-btn"
          onClick={() => { resetForm(); setShowForm(true) }}
          aria-label="Tambah servis"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Tambah
        </button>
      </div>

      <main className="screen-content" style={{ paddingTop: 12 }}>
        {toast && <div className="garage-toast"><Icon name="check" size={16} />{toast}</div>}

        {/* Summary strip */}
        <div className="shs-summary">
          <div className="shs-summary-item">
            <strong>{serviceHistory.length}</strong>
            <span>Total Servis</span>
          </div>
          <div className="shs-summary-divider" />
          <div className="shs-summary-item">
            <strong>{serviceHistory.length > 0 ? serviceHistory[0].km : '—'}</strong>
            <span>Km Terakhir</span>
          </div>
          <div className="shs-summary-divider" />
          <div className="shs-summary-item">
            <strong>{serviceHistory.length > 0 ? serviceHistory[0].date.split(' ').slice(-2).join(' ') : '—'}</strong>
            <span>Servis Terakhir</span>
          </div>
        </div>

        {/* Empty state */}
        {serviceHistory.length === 0 && (
          <div className="sh-empty" style={{ marginTop: 40 }}>
            <Icon name="history" size={40} />
            <p>Belum ada riwayat servis.<br />Tap <strong>+ Tambah</strong> untuk mencatat servis pertama kamu.</p>
            <button className="shs-add-btn" onClick={() => { resetForm(); setShowForm(true) }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Tambah Servis Pertama
            </button>
          </div>
        )}

        {/* Records grouped by year */}
        {years.map((year) => (
          <div key={year}>
            <div className="shs-year-label">{year}</div>
            <div className="service-history">
              {grouped[year].map((s) => (
                <div className="sh-item" key={s.id}>
                  <div className="sh-icon"><Icon name="wrench" size={16} /></div>
                  <div className="sh-copy">
                    <div className="sh-type">{s.type}</div>
                    <div className="sh-meta">{s.shop} · {s.km} km</div>
                    <div className="sh-date-cost">
                      <span>{s.date}</span>
                      <strong>{s.cost}</strong>
                    </div>
                  </div>
                  <button className="sh-delete-btn" onClick={() => setDeleteConfirmId(s.id)} aria-label="Hapus">
                    <Icon name="trash" size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div style={{ height: 16 }} />
      </main>

      {/* ── Add Service Modal ─────────────────────────────────────── */}
      {showForm && (
        <div className="modal-overlay" onClick={() => { setShowForm(false); resetForm() }}>
          <div className="modal-sheet svc-modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Tambah Riwayat Servis</span>
              <ActionButton className="modal-close-btn" onClick={() => { setShowForm(false); resetForm() }} label="Tutup">
                <Icon name="close" size={18} />
              </ActionButton>
            </div>

            <div className="modal-field">
              <label className="garage-label">Jenis Servis</label>
              <select className="garage-input" value={svcType} onChange={(e) => setSvcType(e.target.value)}>
                {SERVICE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="modal-field">
              <label className="garage-label">Nama Bengkel <span className="svc-required">*</span></label>
              <input className="garage-input" placeholder="Contoh: Ahass Motor" value={svcShop}
                onChange={(e) => setSvcShop(e.target.value)} />
            </div>
            <div className="svc-row">
              <div className="modal-field" style={{ flex: 1 }}>
                <label className="garage-label">Odometer (km) <span className="svc-required">*</span></label>
                <input className="garage-input" placeholder="14.320" type="text" inputMode="numeric"
                  value={svcKm} onChange={(e) => setSvcKm(e.target.value)} />
              </div>
              <div className="modal-field" style={{ flex: 1 }}>
                <label className="garage-label">Biaya (opsional)</label>
                <input className="garage-input" placeholder="85.000" type="text" inputMode="numeric"
                  value={svcCost} onChange={(e) => setSvcCost(e.target.value)} />
              </div>
            </div>
            <div className="modal-field">
              <label className="garage-label">Tanggal Servis <span className="svc-required">*</span></label>
              <input className="garage-input" placeholder="Contoh: 12 Mar 2025" value={svcDate}
                onChange={(e) => setSvcDate(e.target.value)} />
            </div>

            {svcError && <div className="svc-error">{svcError}</div>}

            <div className="garage-form-actions" style={{ marginTop: 14 }}>
              <ActionButton className="garage-cancel-btn" onClick={() => { setShowForm(false); resetForm() }}>Batal</ActionButton>
              <ActionButton className="primary-button garage-save-btn" onClick={handleAdd}>
                <Icon name="check" size={17} />Simpan Servis
              </ActionButton>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Confirm ──────────────────────────────────── */}
      {deleteConfirmId !== null && (
        <div className="modal-overlay" onClick={() => setDeleteConfirmId(null)}>
          <div className="modal-sheet" style={{ textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ marginBottom: 8 }}><Icon name="trash" size={30} /></div>
            <div className="modal-title" style={{ marginBottom: 6 }}>Hapus Riwayat?</div>
            <p style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 20 }}>Data servis ini akan dihapus dan tidak bisa dikembalikan.</p>
            <div className="garage-form-actions">
              <ActionButton className="garage-cancel-btn" onClick={() => setDeleteConfirmId(null)}>Batal</ActionButton>
              <ActionButton className="primary-button garage-save-btn"
                style={{ background: '#e05555' } as React.CSSProperties}
                onClick={() => handleDelete(deleteConfirmId!)}>
                <Icon name="trash" size={17} />Hapus
              </ActionButton>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ProfileScreen({
  onLogout,
  onChat,
  onNavigate,
  serviceHistory,
}: {
  onLogout: () => void
  onChat: () => void
  onNavigate: (s: Screen) => void
  serviceHistory: ServiceRecord[]
}) {
  const [editMode, setEditMode] = useState(false)
  const [userName, setUserName] = useState('Arya Ramadhan')
  const [userEmail, setUserEmail] = useState('arya@email.com')
  const [userPhone, setUserPhone] = useState('0812-3456-7890')
  const [tempName, setTempName] = useState(userName)
  const [tempEmail, setTempEmail] = useState(userEmail)
  const [tempPhone, setTempPhone] = useState(userPhone)
  const [notif, setNotif] = useState(true)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const [savedToast, setSavedToast] = useState(false)

  function saveProfile() {
    setUserName(tempName); setUserEmail(tempEmail); setUserPhone(tempPhone)
    setEditMode(false); setSavedToast(true); setTimeout(() => setSavedToast(false), 2000)
  }

  const menuSections = [
    {
      title: 'Kendaraan & Servis',
      items: [
        { icon: 'garage' as IconName, label: 'Kelola Garage', badge: '', action: () => {} },
      ],
    },
    {
      title: 'Komunitas & Reward',
      items: [
        { icon: 'award' as IconName, label: 'Member Level', badge: 'Silver', action: () => {} },
        { icon: 'community' as IconName, label: 'Forum Diskusi', badge: '', action: () => {} },
      ],
    },
    {
      title: 'Akun & Keamanan',
      items: [
        { icon: 'notification' as IconName, label: 'Notifikasi', badge: '', action: () => {}, toggle: { val: notif, set: setNotif } },
        { icon: 'shield' as IconName, label: 'Keamanan Akun', badge: '', action: () => {} },
        { icon: 'help' as IconName, label: 'Bantuan & FAQ', badge: '', action: onChat },
        { icon: 'settings' as IconName, label: 'Pengaturan Aplikasi', badge: '', action: () => {} },
      ],
    },
  ]

  const previewHistory = serviceHistory.slice(0, 2)

  return (
    <div className="screen scroll-screen">
      <Header title="Profil" subtitle="YOUR ACCOUNT" />
      <main className="screen-content profile-content-new">
        {savedToast && <div className="garage-toast"><Icon name="check" size={16} />Profil disimpan!</div>}

        {/* Avatar + info */}
        <div className="profile-hero">
          <div className="profile-avatar-wrap">
            <div className="profile-avatar">AR</div>
            <button className="profile-camera-btn" aria-label="Ganti foto">
              <Icon name="camera" size={14} />
            </button>
          </div>
          <div className="profile-info">
            <div className="profile-name-big">{userName}</div>
            <div className="profile-email">{userEmail}</div>
            <div className="profile-badges-row">
              <span className="p-badge p-badge--silver"><Icon name="award" size={11} />Silver Member</span>
            </div>
          </div>
          <ActionButton className="profile-edit-icon" onClick={() => { setEditMode(true); setTempName(userName); setTempEmail(userEmail); setTempPhone(userPhone) }} label="Edit profil">
            <Icon name="edit" size={17} />
          </ActionButton>
        </div>

        {/* Stats strip — live counts */}
        <div className="profile-stats">
          {[
            [String(serviceHistory.length), 'Servis'],
            [serviceHistory.length > 0 ? serviceHistory[0].km : '—', 'Km Terakhir'],
            ['2', 'Motor'],
          ].map(([val, lbl]) => (
            <div className="profile-stat" key={lbl}>
              <strong>{val}</strong><span>{lbl}</span>
            </div>
          ))}
        </div>

        {/* Riwayat Servis preview — navigates to full page */}
        <div className="section-heading sh-heading" style={{ marginTop: 20 }}>
          <div className="section-title">Riwayat Servis</div>
          <button className="shs-see-all-btn" onClick={() => onNavigate('service-history')}>
            Lihat Semua <Icon name="chevron" size={13} />
          </button>
        </div>
        <section className="service-history">
          {serviceHistory.length === 0 && (
            <div className="sh-empty">
              <Icon name="history" size={32} />
              <p>Belum ada riwayat servis.<br />
                <button className="sh-add-inline-btn" onClick={() => onNavigate('service-history')}>
                  Tambah sekarang →
                </button>
              </p>
            </div>
          )}
          {previewHistory.map((s) => (
            <div className="sh-item" key={s.id}>
              <div className="sh-icon"><Icon name="wrench" size={16} /></div>
              <div className="sh-copy">
                <div className="sh-type">{s.type}</div>
                <div className="sh-meta">{s.shop} · {s.km} km</div>
                <div className="sh-date-cost">
                  <span>{s.date}</span>
                  <strong>{s.cost}</strong>
                </div>
              </div>
            </div>
          ))}
          {serviceHistory.length > 0 && (
            <button className="sh-show-more" onClick={() => onNavigate('service-history')}>
              Lihat semua {serviceHistory.length} riwayat servis
              <Icon name="chevron" size={14} />
            </button>
          )}
        </section>

        {/* Menu sections */}
        {menuSections.map((section) => (
          <div key={section.title}>
            <div className="profile-section-label">{section.title}</div>
            <div className="profile-menu-group">
              {section.items.map((item) => (
                <button key={item.label} className="profile-menu-item" onClick={item.action}>
                  <div className="pmi-icon"><Icon name={item.icon} size={18} /></div>
                  <span className="pmi-label">{item.label}</span>
                  <div className="pmi-right">
                    {item.toggle ? (
                      <div className={`toggle-pill ${item.toggle.val ? 'on' : ''}`} onClick={(e) => { e.stopPropagation(); item.toggle!.set((v: boolean) => !v) }}>
                        <div className="toggle-knob" />
                      </div>
                    ) : (
                      <>
                        {item.badge && <span className="pmi-badge">{item.badge}</span>}
                        <Icon name="chevron" size={16} />
                      </>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Logout */}
        <button className="logout-btn" onClick={() => setShowLogoutConfirm(true)}>
          <Icon name="logout" size={18} />Keluar dari Akun
        </button>

        <div style={{ height: 12 }} />
      </main>

      {/* Edit Profile Modal */}
      {editMode && (
        <div className="modal-overlay" onClick={() => setEditMode(false)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Edit Profil</span>
              <ActionButton className="modal-close-btn" onClick={() => setEditMode(false)} label="Tutup">
                <Icon name="close" size={18} />
              </ActionButton>
            </div>
            {[
              { label: 'Nama Lengkap', val: tempName, set: setTempName, placeholder: 'Nama lengkap', type: 'text' },
              { label: 'Email', val: tempEmail, set: setTempEmail, placeholder: 'email@contoh.com', type: 'email' },
              { label: 'No. Telepon', val: tempPhone, set: setTempPhone, placeholder: '0812-xxxx-xxxx', type: 'tel' },
            ].map((f) => (
              <div key={f.label} className="modal-field">
                <label className="garage-label">{f.label}</label>
                <input className="garage-input" type={f.type} placeholder={f.placeholder} value={f.val} onChange={(e) => f.set(e.target.value)} />
              </div>
            ))}
            <div className="garage-form-actions" style={{ marginTop: 14 }}>
              <ActionButton className="garage-cancel-btn" onClick={() => setEditMode(false)}>Batal</ActionButton>
              <ActionButton className="primary-button garage-save-btn" onClick={saveProfile}><Icon name="check" size={17} />Simpan</ActionButton>
            </div>
          </div>
        </div>
      )}

      {/* ── Logout Confirm ─────────────────────────────────────────── */}
      {showLogoutConfirm && (
        <div className="modal-overlay" onClick={() => setShowLogoutConfirm(false)}>
          <div className="modal-sheet" style={{ textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ marginBottom: 6 }}><Icon name="logout" size={32} /></div>
            <div className="modal-title" style={{ marginBottom: 6 }}>Keluar dari Akun?</div>
            <p style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 20 }}>Kamu harus login kembali untuk mengakses akun SIMONTIR kamu.</p>
            <div className="garage-form-actions">
              <ActionButton className="garage-cancel-btn" onClick={() => setShowLogoutConfirm(false)}>Batal</ActionButton>
              <ActionButton className="primary-button garage-save-btn" style={{ background: '#e05555' } as React.CSSProperties} onClick={onLogout}><Icon name="logout" size={17} />Keluar</ActionButton>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [screen, setScreen] = useState<Screen>('login')
  const [prevScreen, setPrevScreen] = useState<Screen>('home')

  // Lifted service history state — shared by ProfileScreen and ServiceHistoryScreen
  const [serviceHistory, setServiceHistory] = useState<ServiceRecord[]>([
    { id: 1, date: '12 Mar 2025', type: 'Servis Rutin',        shop: 'Ahass Motor',  km: '14.200', cost: 'Rp 85.000' },
    { id: 2, date: '18 Nov 2024', type: 'Ganti Oli',           shop: 'Bengkel Jaya', km: '11.800', cost: 'Rp 65.000' },
    { id: 3, date: '3 Agt 2024',  type: 'Ganti Ban Belakang',  shop: 'Ahass Motor',  km: '9.400',  cost: 'Rp 220.000' },
  ])

  function navigate(s: Screen) {
    if (s !== 'chat') setPrevScreen(s)
    setScreen(s)
  }

  function goBack() { setScreen(prevScreen) }

  return (
    <div className="app-stage">
      <div className="phone-shell">
        {screen === 'login' && <LoginScreen onLogin={() => setScreen('home')} />}
        {screen === 'home' && <Dashboard navigate={navigate} />}
        {screen === 'maps' && <MapsScreen onBack={() => navigate('home')} />}
        {screen === 'catalog' && <CatalogScreen />}
        {screen === 'garage' && <GarageScreen />}
        {screen === 'profile' && (
          <ProfileScreen
            onLogout={() => setScreen('login')}
            onChat={() => { setPrevScreen('profile'); setScreen('chat') }}
            onNavigate={navigate}
            serviceHistory={serviceHistory}
          />
        )}
        {screen === 'service-history' && (
          <ServiceHistoryScreen
            serviceHistory={serviceHistory}
            setServiceHistory={setServiceHistory}
            onBack={() => setScreen('profile')}
          />
        )}
        {screen === 'chat' && <ChatScreen onBack={goBack} />}
        {screen !== 'login' && screen !== 'chat' && screen !== 'service-history' && (
          <BottomNav active={screen} onChange={navigate} />
        )}
      </div>
    </div>
  )
}
