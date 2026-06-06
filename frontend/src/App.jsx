import { useState, useEffect } from 'react'

const API = 'http://localhost:3001'

const C = {
  bg: '#050908',
  surface: '#0c1410',
  card: '#0f1a12',
  border: '#1a2e1e',
  border2: '#234028',
  text: '#e2ffe8',
  muted: '#4d7a58',
  dim: '#2a4a32',
  green: '#00ff88',
  greenDim: '#00cc6a',
  greenDeep: '#00ff8822',
  greenGlow: '0 0 20px rgba(0,255,136,0.3)',
  greenBg: 'rgba(0,255,136,0.06)',
  red: '#ff4466',
  redBg: 'rgba(255,68,102,0.1)',
  redGlow: '0 0 15px rgba(255,68,102,0.3)',
  amber: '#ffaa00',
  amberBg: 'rgba(255,170,0,0.1)',
  blue: '#00aaff',
  blueBg: 'rgba(0,170,255,0.1)',
  purple: '#aa66ff',
  purpleBg: 'rgba(170,102,255,0.1)',
}

const NAV = [
  { id: 'trace', label: 'Dashboard', icon: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 3h2v2h-2zm4 0h2v2h-2zm-4 4h2v2h-2zm4 0h2v2h-2z' },
  { id: 'github', label: 'Repo Scanner', icon: 'M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0112 6.8c.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z' },
  { id: 'monitor', label: 'Health Monitor', icon: 'M12 2a10 10 0 100 20A10 10 0 0012 2zm0 18a8 8 0 110-16 8 8 0 010 16zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z' },
  { id: 'error', label: 'Error Explainer', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z' },
]

function NavIcon({ path }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d={path} />
    </svg>
  )
}

function Sidebar({ active, onChange }) {
  return (
    <div style={{
      width: 240, minHeight: '100vh',
      background: `linear-gradient(180deg, #0c1410 0%, #050908 100%)`,
      borderRight: `1px solid ${C.border}`,
      display: 'flex', flexDirection: 'column',
      flexShrink: 0, position: 'relative',
      boxShadow: '4px 0 24px rgba(0,255,136,0.05)'
    }}>
      <div style={{
        position: 'absolute', top: 0, right: 0, width: 1, height: '100%',
        background: 'linear-gradient(180deg, transparent, rgba(0,255,136,0.3), transparent)'
      }} />
      <div style={{ padding: '24px 20px 28px', borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: 'linear-gradient(135deg, rgba(0,255,136,0.2), rgba(0,255,136,0.05))',
            border: `1px solid ${C.greenDim}`,
            boxShadow: C.greenGlow,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill={C.green}>
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: C.text }}>SmartTrace</div>
            <div style={{ fontSize: 10, color: C.green, letterSpacing: '0.1em', textTransform: 'uppercase' }}>AI Debugger v2</div>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 12px', flex: 1 }}>
        <div style={{ fontSize: 9, color: C.dim, textTransform: 'uppercase', letterSpacing: '0.15em', padding: '0 8px', marginBottom: 10 }}>
          Navigation
        </div>
        {NAV.map(n => {
          const isActive = active === n.id
          return (
            <div key={n.id} onClick={() => onChange(n.id)} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 12px', borderRadius: 10, marginBottom: 3,
              cursor: 'pointer', transition: 'all 0.2s',
              background: isActive ? 'linear-gradient(90deg, rgba(0,255,136,0.12), rgba(0,255,136,0.03))' : 'transparent',
              border: isActive ? `1px solid rgba(0,255,136,0.2)` : '1px solid transparent',
            }}>
              <span style={{ color: isActive ? C.green : C.muted, flexShrink: 0 }}>
                <NavIcon path={n.icon} />
              </span>
              <span style={{ fontSize: 13, fontWeight: isActive ? 600 : 400, color: isActive ? C.text : C.muted, flex: 1 }}>
                {n.label}
              </span>
              {isActive && <div style={{ width: 6, height: 6, borderRadius: '50%', background: C.green, boxShadow: `0 0 8px ${C.green}` }} />}
            </div>
          )
        })}
      </div>

      <div style={{ padding: '0 16px 20px' }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(0,255,136,0.08), rgba(0,255,136,0.02))',
          border: `1px solid rgba(0,255,136,0.15)`, borderRadius: 10, padding: '10px 14px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: C.green, boxShadow: `0 0 8px ${C.green}`, animation: 'blink 1.4s ease-in-out infinite' }} />
            <span style={{ fontSize: 11, color: C.green, fontWeight: 600 }}>System Online</span>
          </div>
          <div style={{ fontSize: 11, color: C.muted }}>Backend · port 3001</div>
        </div>
      </div>
    </div>
  )
}

function GlowBtn({ children, onClick, disabled, variant = 'primary', small }) {
  const [hover, setHover] = useState(false)
  const v = {
    primary: { bg: `linear-gradient(135deg, #00cc6a, #00ff88)`, color: '#000', shadow: hover ? '0 0 30px rgba(0,255,136,0.6)' : '0 0 15px rgba(0,255,136,0.3)', border: C.green },
    secondary: { bg: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))', color: C.text, shadow: 'none', border: C.border2 },
    danger: { bg: 'linear-gradient(135deg, rgba(255,68,102,0.2), rgba(255,68,102,0.1))', color: C.red, shadow: hover ? C.redGlow : 'none', border: C.red },
    blue: { bg: 'linear-gradient(135deg, rgba(0,170,255,0.2), rgba(0,170,255,0.1))', color: C.blue, shadow: 'none', border: C.blue },
    amber: { bg: 'linear-gradient(135deg, rgba(255,170,0,0.2), rgba(255,170,0,0.1))', color: C.amber, shadow: 'none', border: C.amber },
  }[variant] || {}

  return (
    <button onClick={onClick} disabled={disabled}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        background: disabled ? C.surface : v.bg,
        color: disabled ? C.dim : v.color,
        border: `1px solid ${disabled ? C.border : v.border}`,
        borderRadius: 10, padding: small ? '7px 14px' : '10px 22px',
        fontSize: small ? 12 : 13, fontWeight: 700,
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.2s', boxShadow: disabled ? 'none' : v.shadow,
        whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 8,
        transform: hover && !disabled ? 'translateY(-1px)' : 'translateY(0)'
      }}
    >{children}</button>
  )
}

function Badge({ label, color, bg, glow }) {
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20,
      background: bg, color, textTransform: 'uppercase', letterSpacing: '0.08em',
      boxShadow: glow ? `0 0 8px ${color}44` : 'none',
      border: `1px solid ${color}44`
    }}>{label}</span>
  )
}

function Tag({ children, color = C.muted, bg = C.surface }) {
  return (
    <span style={{
      fontSize: 11, padding: '3px 10px', borderRadius: 6,
      background: bg, color, border: `1px solid ${color}33`,
      marginRight: 5, marginBottom: 5, display: 'inline-block', fontWeight: 500
    }}>{children}</span>
  )
}

function GlowCard({ children, color = C.green, style = {} }) {
  return (
    <div style={{
      background: `linear-gradient(135deg, ${C.card}, ${C.surface})`,
      border: `1px solid ${C.border}`, borderRadius: 14, padding: '18px 20px', marginBottom: 10,
      boxShadow: `0 4px 24px rgba(0,0,0,0.4)`,
      position: 'relative', overflow: 'hidden', ...style
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${color}44, transparent)` }} />
      {children}
    </div>
  )
}

function StatCard({ label, value, sub, color, icon }) {
  return (
    <div style={{
      background: `linear-gradient(135deg, ${C.card} 0%, ${C.surface} 100%)`,
      border: `1px solid ${C.border}`, borderRadius: 14, padding: '20px 22px', flex: 1,
      boxShadow: `0 4px 24px rgba(0,0,0,0.4)`, position: 'relative', overflow: 'hidden'
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${color || C.green}44, transparent)` }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: C.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</div>
        {icon && <div style={{ width: 28, height: 28, borderRadius: 8, background: `${color || C.green}15`, border: `1px solid ${color || C.green}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: color || C.green }}>{icon}</div>}
      </div>
      <div style={{ fontSize: 32, fontWeight: 800, color: color || C.text, marginBottom: 4 }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: C.muted }}>{sub}</div>}
    </div>
  )
}

function SectionLabel({ children }) {
  return (
    <div style={{ fontSize: 10, fontWeight: 700, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ width: 16, height: 1, background: C.dim }} />
      {children}
      <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${C.dim}, transparent)` }} />
    </div>
  )
}

function Input({ placeholder, value, onChange, style = {}, rows }) {
  const [focus, setFocus] = useState(false)
  const base = {
    background: C.surface, border: `1px solid ${focus ? C.greenDim : C.border}`,
    borderRadius: 10, padding: '10px 14px', fontSize: 13, color: C.text,
    outline: 'none', width: '100%', transition: 'all 0.2s',
    boxShadow: focus ? `0 0 0 3px rgba(0,255,136,0.08)` : 'none', ...style
  }
  if (rows) return (
    <textarea value={value} onChange={e => onChange(e.target.value)}
      placeholder={placeholder} rows={rows}
      onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
      style={{ ...base, resize: 'vertical', fontFamily: 'monospace', lineHeight: 1.6 }}
    />
  )
  return (
    <input value={value} onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
      style={base}
    />
  )
}

function ServiceBox({ service, status, duration, errorType }) {
  const s = {
    SUCCESS: { bg: 'rgba(0,255,136,0.08)', color: C.green, border: 'rgba(0,255,136,0.4)', glow: `0 0 12px rgba(0,255,136,0.2)` },
    FAILED: { bg: 'rgba(255,68,102,0.1)', color: C.red, border: 'rgba(255,68,102,0.5)', glow: C.redGlow },
    SKIPPED: { bg: C.surface, color: C.dim, border: C.border, glow: 'none' },
  }[status] || { bg: C.surface, color: C.dim, border: C.border, glow: 'none' }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <div style={{ padding: '9px 20px', borderRadius: 10, fontSize: 12, fontWeight: 700, minWidth: 110, textAlign: 'center', background: s.bg, color: s.color, border: `1px solid ${s.border}`, boxShadow: s.glow }}>{service}</div>
      <div style={{ fontSize: 10, color: status === 'FAILED' ? C.red : C.muted, fontWeight: 500 }}>
        {status === 'SKIPPED' ? 'skipped' : status === 'FAILED' ? errorType : `${duration}ms`}
      </div>
    </div>
  )
}

function Arrow({ red }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', paddingBottom: 22 }}>
      <div style={{ width: 32, height: 1, background: red ? 'linear-gradient(90deg, rgba(255,68,102,0.3), rgba(255,68,102,0.8))' : 'linear-gradient(90deg, rgba(0,255,136,0.1), rgba(0,255,136,0.3))' }} />
      <div style={{ width: 0, height: 0, borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderLeft: `7px solid ${red ? C.red : C.green}`, opacity: red ? 1 : 0.4 }} />
    </div>
  )
}

function PageHeader({ title, subtitle, action }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
      <div>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: C.text, margin: 0, marginBottom: 6 }}>{title}</h1>
        <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>{subtitle}</p>
      </div>
      {action}
    </div>
  )
}

// ── ISSUE CARD ────────────────────────────────────────────────
function IssueCard({ issue, selectable, selected, onToggle }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  function copyCode() {
    navigator.clipboard.writeText(issue.fix?.code || '')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{
      background: `linear-gradient(135deg, ${C.card}, ${C.surface})`,
      border: `1px solid ${issue.severity === 'CRITICAL' ? 'rgba(255,68,102,0.3)' : issue.severity === 'MAJOR' ? 'rgba(255,170,0,0.2)' : C.border}`,
      borderRadius: 12, marginBottom: 8, overflow: 'hidden'
    }}>
      <div onClick={() => issue.fix && setOpen(!open)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', cursor: issue.fix ? 'pointer' : 'default' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {selectable && (
            <input type="checkbox" checked={selected} onChange={onToggle}
              onClick={e => e.stopPropagation()}
              style={{ width: 14, height: 14, cursor: 'pointer', accentColor: C.green }}
            />
          )}
          <span style={{
            fontSize: 9, fontWeight: 800, padding: '3px 8px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: '0.1em',
            background: issue.severity === 'CRITICAL' ? C.redBg : issue.severity === 'MAJOR' ? C.amberBg : C.blueBg,
            color: issue.severity === 'CRITICAL' ? C.red : issue.severity === 'MAJOR' ? C.amber : C.blue,
            border: `1px solid ${issue.severity === 'CRITICAL' ? C.red : issue.severity === 'MAJOR' ? C.amber : C.blue}44`
          }}>{issue.severity || issue.type}</span>
          <div>
            <div style={{ fontSize: 13, color: C.text }}>{issue.msg}</div>
            {issue.file && issue.file !== 'root' && (
              <div style={{ fontSize: 10, color: C.muted, fontFamily: 'monospace', marginTop: 2 }}>
                📁 {issue.file}{issue.line ? `:${issue.line}` : ''}
              </div>
            )}
          </div>
        </div>
        {issue.fix && <span style={{ fontSize: 11, color: C.green, fontWeight: 600, flexShrink: 0, marginLeft: 8 }}>{open ? '▲ hide' : '▼ fix'}</span>}
      </div>

      {open && issue.fix && (
        <div style={{ borderTop: `1px solid ${C.border}`, background: C.bg, padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.green }}>{issue.fix.title}</span>
            <GlowBtn onClick={copyCode} variant={copied ? 'primary' : 'secondary'} small>
              {copied ? '✓ Copied!' : 'Copy code'}
            </GlowBtn>
          </div>
          {issue.fix.steps?.length > 0 && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: C.muted, marginBottom: 6 }}>Run in terminal:</div>
              {issue.fix.steps.map((step, i) => (
                <code key={i} style={{ display: 'block', fontSize: 12, color: C.amber, fontFamily: 'monospace', background: C.surface, padding: '8px 14px', borderRadius: 8, marginBottom: 4, border: `1px solid ${C.border}` }}>$ {step}</code>
              ))}
            </div>
          )}
          <pre style={{ fontSize: 12, color: '#88ffaa', fontFamily: 'monospace', lineHeight: 1.8, background: C.surface, padding: '14px 16px', borderRadius: 10, border: `1px solid ${C.border}`, overflowX: 'auto', margin: 0, whiteSpace: 'pre-wrap' }}>{issue.fix.code}</pre>
        </div>
      )}
    </div>
  )
}

// ── LINE ISSUE CARD ───────────────────────────────────────────
function LineIssueCard({ issue, sevColor, sevBg, selectable, selected, onToggle }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  function copyFix() {
    navigator.clipboard.writeText(issue.replacementCode || '')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{
      background: `linear-gradient(135deg, ${C.card}, ${C.surface})`,
      border: `1px solid ${issue.severity === 'CRITICAL' ? 'rgba(255,68,102,0.3)' : issue.severity === 'MAJOR' ? 'rgba(255,170,0,0.2)' : C.border}`,
      borderRadius: 12, marginBottom: 8, overflow: 'hidden'
    }}>
      <div onClick={() => setOpen(!open)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', cursor: 'pointer' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          {selectable && (
            <input type="checkbox" checked={selected} onChange={onToggle}
              onClick={e => e.stopPropagation()}
              style={{ width: 14, height: 14, cursor: 'pointer', accentColor: C.green, marginTop: 2 }}
            />
          )}
          <span style={{
            fontSize: 9, fontWeight: 800, padding: '3px 8px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: '0.1em',
            background: sevBg[issue.severity] || C.blueBg,
            color: sevColor[issue.severity] || C.blue,
            border: `1px solid ${sevColor[issue.severity] || C.blue}44`,
            flexShrink: 0, marginTop: 1
          }}>{issue.severity}</span>
          <div>
            <div style={{ fontSize: 13, color: C.text, marginBottom: 3 }}>{issue.problem}</div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 10, color: C.muted, fontFamily: 'monospace' }}>📁 {issue.filePath}{issue.lineNumber ? `:${issue.lineNumber}` : ''}</span>
              <span style={{ fontSize: 10, color: C.purple, background: C.purpleBg, padding: '1px 6px', borderRadius: 4, border: `1px solid ${C.purple}33` }}>{issue.issueType}</span>
              <span style={{ fontSize: 10, color: C.amber, background: C.amberBg, padding: '1px 6px', borderRadius: 4, border: `1px solid ${C.amber}33` }}>{issue.action}</span>
            </div>
          </div>
        </div>
        <span style={{ fontSize: 11, color: C.green, fontWeight: 600, flexShrink: 0, marginLeft: 8 }}>{open ? '▲ hide' : '▼ fix'}</span>
      </div>

      {open && (
        <div style={{ borderTop: `1px solid ${C.border}`, background: C.bg, padding: '16px' }}>
          <p style={{ fontSize: 12, color: C.muted, margin: '0 0 14px', lineHeight: 1.6 }}>{issue.fixExplanation}</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 10, color: C.red, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>Original code</div>
              <pre style={{ fontSize: 12, color: '#ffaaaa', fontFamily: 'monospace', background: C.surface, padding: '10px 12px', borderRadius: 8, border: `1px solid rgba(255,68,102,0.2)`, margin: 0, whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{issue.originalCode || '—'}</pre>
            </div>
            <div>
              <div style={{ fontSize: 10, color: C.green, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>Replacement code</div>
              <pre style={{ fontSize: 12, color: '#88ffaa', fontFamily: 'monospace', background: C.surface, padding: '10px 12px', borderRadius: 8, border: `1px solid rgba(0,255,136,0.2)`, margin: 0, whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{issue.replacementCode || '—'}</pre>
            </div>
          </div>
          <GlowBtn onClick={copyFix} variant={copied ? 'primary' : 'secondary'} small>
            {copied ? '✓ Copied!' : 'Copy replacement code'}
          </GlowBtn>
        </div>
      )}
    </div>
  )
}

// ── PROGRESS STEPS ────────────────────────────────────────────
function ProgressSteps({ step }) {
  const steps = ['Fetching repo', 'Traversing files', 'AI analysis', 'Done']
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 16 }}>
      {steps.map((s, i) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center', flex: i < steps.length - 1 ? 1 : 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{
              width: 22, height: 22, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 10, fontWeight: 700,
              background: i < step ? C.green : i === step ? 'rgba(0,255,136,0.2)' : C.surface,
              color: i < step ? '#000' : i === step ? C.green : C.dim,
              border: `1px solid ${i <= step ? C.green : C.border}`,
              boxShadow: i === step ? `0 0 8px ${C.green}` : 'none'
            }}>
              {i < step ? '✓' : i + 1}
            </div>
            <span style={{ fontSize: 11, color: i <= step ? C.text : C.dim, fontWeight: i === step ? 600 : 400, whiteSpace: 'nowrap' }}>{s}</span>
          </div>
          {i < steps.length - 1 && (
            <div style={{ flex: 1, height: 1, margin: '0 8px', background: i < step ? C.green : C.border, minWidth: 20 }} />
          )}
        </div>
      ))}
    </div>
  )
}

// ── APPLY FIXES MODAL ─────────────────────────────────────────
function ApplyFixesModal({ issues, lineIssues, repoUrl, scanId, onClose, result, setResult }) {
  const allFixable = [
    ...issues.filter(i => i.fix),
    ...lineIssues
  ]
  const [prevResult, setPrevResult] = useState(null)
  const [selected, setSelected] = useState(new Set(allFixable.map((_, i) => i)))
  const [applying, setApplying] = useState(false)
  const [results, setResults] = useState(null)

  function toggle(i) {
    const next = new Set(selected)
    if (next.has(i)) next.delete(i)
    else next.add(i)
    setSelected(next)
  }

  async function applySelected() {
    setPrevResult(result)
    setApplying(true)
    const fixes = allFixable
      .filter((_, i) => selected.has(i))
      .map(f => ({
        filePath: f.filePath || f.file || 'unknown',
        action: f.action || 'REPLACE_LINE',
        originalCode: f.originalCode || f.fix?.code || '',
        replacementCode: f.replacementCode || f.fix?.code || ''
      }))

    try {
      // ✅ Save previous result BEFORE applying fixes

      const fixRes = await fetch(`${API}/scan-repo/apply-fixes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repoUrl,
          fixes: fixes.map(f => ({
            filePath: f.filePath,
            newContent: f.replacementCode || f.fix?.code || ''
          }))
        })
      })

      if (!fixRes.ok) {
        throw new Error('Failed to apply fixes')
      }
      const fixData = await fixRes.json()
      setResults(fixData)

      // 🚀 AUTO RE-SCAN
      const scanRes = await fetch(`${API}/scan-repo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repoUrl })
      })

      if (!scanRes.ok) {
        throw new Error('Re-scan failed')
      }
      const scanData = await scanRes.json()

      // ✅ update main result
      setResult(scanData)
    } catch (err) {
      setResults({ error: err.message })
    } finally {
      setApplying(false)
    }
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24, width: '90%', maxWidth: 600, maxHeight: '80vh', overflow: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: C.text }}>Apply fixes ({allFixable.length} available)</div>
          <GlowBtn onClick={onClose} variant="secondary" small>✕ Close</GlowBtn>
        </div>

        {!results ? (
          <>
            <div style={{ marginBottom: 16 }}>
              {allFixable.map((f, i) => (
                <div key={i} onClick={() => toggle(i)} style={{
                  display: 'flex', gap: 10, alignItems: 'flex-start',
                  padding: '10px 12px', borderRadius: 8, marginBottom: 6, cursor: 'pointer',
                  background: selected.has(i) ? 'rgba(0,255,136,0.06)' : C.surface,
                  border: `1px solid ${selected.has(i) ? 'rgba(0,255,136,0.2)' : C.border}`
                }}>
                  <input type="checkbox" checked={selected.has(i)} onChange={() => toggle(i)}
                    style={{ width: 14, height: 14, cursor: 'pointer', accentColor: C.green, flexShrink: 0, marginTop: 2 }}
                  />
                  <div>
                    <div style={{ fontSize: 13, color: C.text, marginBottom: 2 }}>{f.problem || f.msg}</div>
                    <div style={{ fontSize: 11, color: C.muted, fontFamily: 'monospace' }}>
                      📁 {f.filePath || f.file || 'unknown'}{f.lineNumber ? `:${f.lineNumber}` : ''}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <GlowBtn onClick={() => setSelected(new Set(allFixable.map((_, i) => i)))} variant="secondary" small>
                Select all
              </GlowBtn>
              <GlowBtn onClick={() => setSelected(new Set())} variant="secondary" small>
                Deselect all
              </GlowBtn>
              <GlowBtn onClick={applySelected} disabled={applying || selected.size === 0}>
                {applying ? '◌ Applying…' : `Apply ${selected.size} fixes`}
              </GlowBtn>
            </div>
          </>
        ) : (
          <div>
            {results.error ? (
              <div style={{ color: C.red, fontSize: 13 }}>Error: {results.error}</div>
            ) : (
              <>
                <div style={{ fontSize: 14, color: C.green, fontWeight: 600, marginBottom: 12 }}>
                  ✓ ✓ {results.message || "Fixes applied successfully"}
                </div>
                {results.results?.map((r, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: `1px solid ${C.border}`, fontSize: 12 }}>
                    <span style={{ color: r.status === 'APPLIED' ? C.green : C.red }}>{r.status === 'APPLIED' ? '✓' : '✗'}</span>
                    <span style={{ color: C.muted, fontFamily: 'monospace' }}>{r.filePath}</span>
                    <span style={{ color: r.status === 'APPLIED' ? C.green : C.red, marginLeft: 'auto' }}>{r.status}</span>
                  </div>
                ))}
                {prevResult && result && (
                  <div style={{ marginTop: 16, padding: 10, background: '#111', borderRadius: 8 }}>
                    <div style={{ fontSize: 13, color: '#00ff88' }}>Improvement</div>
                    <div style={{ fontSize: 12 }}>
                      Before: {prevResult.issues?.length || 0}
                    </div>
                    <div style={{ fontSize: 12 }}>
                      After: {result.issues?.length || 0}
                    </div>
                    <div style={{ fontSize: 12 }}>
                      Fixed: {(prevResult.issues?.length || 0) - (result.issues?.length || 0)}
                    </div>
                  </div>
                )}
                <div style={{ marginTop: 16 }}>
                  <GlowBtn onClick={onClose}>Done</GlowBtn>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

// ── TAB 1: DASHBOARD ─────────────────────────────────────────
function TracerTab() {
  const [filter, setFilter] = useState('ALL')
  const [logs, setLogs] = useState([])
  const [currentRequestId, setCurrentRequestId] = useState(null)
  const [traces, setTraces] = useState([])
  const [metrics, setMetrics] = useState(null)
  const [loading, setLoading] = useState(false)


  async function fetchLogs() {
    try {
      const res = await fetch(`${API}/logs`);
      const data = await res.json();
      setLogs(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function startRequest() {
    setLoading(true)

    try {
      const [traceRes, metRes] = await Promise.all([
        fetch(`${API}/start-request`),
        fetch(`${API}/metrics`)
      ])

      if (!traceRes.ok || !metRes.ok) {
        throw new Error('API failed')
      }

      const trace = await traceRes.json()
      setCurrentRequestId(trace.requestId)
      const met = await metRes.json()

      setTraces(prev => [trace, ...prev].slice(0, 8))
      setMetrics(met)
      await fetchLogs()

    } catch (err) {
      console.error(err)
      alert('Backend error! Check server logs')
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, []);

  const rate = metrics ? parseFloat(metrics.successRate) : null

  return (
    <div>
      <PageHeader
        title="Good morning, Developer"
        subtitle="Monitor your services, trace requests, and diagnose failures in real time."
        action={<GlowBtn onClick={startRequest} disabled={loading}>{loading ? '◌ Tracing…' : '▶ Deploy & Trace'}</GlowBtn>}
      />

      <div style={{ marginBottom: 16 }}>
        <div style={{
          fontSize: 10,
          color: C.muted,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          marginBottom: 6
        }}>
          Filter Logs
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          {['ALL', 'SUCCESS', 'FAILED'].map(f => (
            <GlowBtn
              key={f}
              onClick={() => setFilter(f)}
              variant={filter === f ? 'primary' : 'secondary'}
              small
            >
              {f}
            </GlowBtn>
          ))}
        </div>
      </div>
      {traces.length === 0 ? (
        <GlowCard>
          <div style={{ textAlign: 'center', padding: '50px 20px', color: C.dim }}>
            <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.3 }}>◈</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: C.muted, marginBottom: 8 }}>No traces yet</div>
            <div style={{ fontSize: 13 }}>Click "Deploy & Trace" to start tracing requests</div>
          </div>
        </GlowCard>
      ) : (
        <>
          <SectionLabel>Live trace log</SectionLabel>
          {traces.map(t => {
            const hasFail = t.failures?.length > 0
            const ai = t.aiDiagnosis
            return (
              <div key={t.requestId} style={{
                background: `linear-gradient(135deg, ${C.card}, ${C.surface})`,
                border: `1px solid ${hasFail ? 'rgba(255,68,102,0.3)' : C.border}`,
                borderRadius: 14, padding: '16px 20px', marginBottom: 10,
                position: 'relative', overflow: 'hidden'
              }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${hasFail ? C.red : C.green}44, transparent)` }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: hasFail ? C.red : C.green, boxShadow: `0 0 8px ${hasFail ? C.red : C.green}` }} />
                    <span style={{ fontFamily: 'monospace', fontSize: 11, color: C.muted }}>{t.requestId.slice(0, 24)}…</span>
                  </div>
                  <Badge label={hasFail ? `${t.failures.length} failure` : 'all passed'} color={hasFail ? C.red : C.green} bg={hasFail ? C.redBg : C.greenDeep} glow />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', marginBottom: ai && hasFail ? 16 : 0 }}>
                  {t.results.map((r, i) => (
                    <div key={r.service} style={{ display: 'flex', alignItems: 'center' }}>
                      <ServiceBox {...r} />
                      {i < t.results.length - 1 && <Arrow red={t.results[i + 1]?.status === 'FAILED'} />}
                    </div>
                  ))}
                </div>

                {ai && hasFail && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div style={{ background: C.bg, border: `1px solid rgba(0,255,136,0.15)`, borderRadius: 10, padding: '12px 14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                        <span style={{ fontSize: 9, fontWeight: 800, color: C.green, textTransform: 'uppercase', letterSpacing: '0.1em' }}>AI Diagnosis</span>
                        {ai.priority && <Badge label={ai.priority} color={ai.priority === 'HIGH' ? C.red : C.amber} bg={ai.priority === 'HIGH' ? C.redBg : C.amberBg} glow />}
                      </div>
                      <p style={{ fontSize: 12, color: '#88ffaa', margin: 0, lineHeight: 1.6 }}>{ai.rootCause}</p>
                      {ai.impact && <p style={{ fontSize: 11, color: C.muted, margin: '6px 0 0' }}>Impact: {ai.impact}</p>}
                    </div>
                    <div style={{ background: C.bg, border: `1px solid rgba(0,170,255,0.15)`, borderRadius: 10, padding: '12px 14px' }}>
                      <div style={{ fontSize: 9, fontWeight: 800, color: C.blue, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Recommended Fix</div>
                      <p style={{ fontSize: 12, color: '#88ccff', margin: 0, lineHeight: 1.6 }}>{ai.fix}</p>
                      {ai.preventionTip && <p style={{ fontSize: 11, color: C.muted, margin: '6px 0 0' }}>Prevention: {ai.preventionTip}</p>}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </>
      )}
      <SectionLabel>Recent Logs</SectionLabel>
      {logs.length === 0 ? (
        <GlowCard>
          <div style={{ color: C.muted }}>No logs yet</div>
        </GlowCard>
      ) : (
        logs
          .filter(log =>
            log.requestId === currentRequestId &&
            (filter === 'ALL' || log.status?.toUpperCase() === filter)
          )
          .slice(0, 10).map((log, i) => (
            <GlowCard key={i} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>
                  {log.service}
                </div>
                <div style={{ fontSize: 11, color: C.muted }}>
                  {log.duration}ms • {log.error_type || 'No error'}
                </div>
              </div>

              <Badge
                label={log.status}
                color={log.status === 'FAILED' ? C.red : C.green}
                bg={log.status === 'FAILED' ? C.redBg : C.greenDeep}
                glow
              />
            </GlowCard>
          ))
      )}
    </div>
  )
}

// ── TAB 2: REPO SCANNER ──────────────────────────────────────
function GitHubTab() {
  const [url, setUrl] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [step, setStep] = useState(0)
  const [showModal, setShowModal] = useState(false)
  const [deploying, setDeploying] = useState(false)
  const [deployResult, setDeployResult] = useState(null)
  const [history, setHistory] = useState([])

  useEffect(() => {
    fetch(`${API}/history`)
      .then(r => r.json())
      .then(setHistory)
      .catch(() => { })
  }, [])

  async function scanRepo() {
    if (!url.includes('github.com')) return setError('Please enter a valid GitHub URL')
    setLoading(true); setError(null); setResult(null)
    setDeployResult(null)
    setStep(1)

    try {
      setTimeout(() => setStep(2), 800)
      setTimeout(() => setStep(3), 2000)

      const res = await fetch(`${API}/scan-repo`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repoUrl: url })
      })
      const data = await res.json()
      setStep(4)

      if (data.error) setError(data.error)
      else {
        setResult(data)
        // Refresh history
        fetch(`${API}/scan-repo/history`).then(r => r.json()).then(setHistory).catch(() => { })
      }
    } catch {
      setError('Failed to connect to backend')
      setStep(0)
    } finally {
      setLoading(false)
    }
  }



  async function runDeploy() {
    setDeploying(true); setDeployResult(null)
    try {
      const res = await fetch(`${API}/scan-repo/deploy`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scanId: result?.scanId, repoUrl: url })
      })
      const data = await res.json()
      setDeployResult(data)

      // 🔥 Start polling deployment status
      const interval = setInterval(async () => {
        try {
          const r = await fetch(`${API}/deploy-status?url=${url}`)
          const d = await r.json()

          setDeployResult(d)

          // ✅ Stop polling when done
          if (d.status === 'SUCCESS' || d.status === 'FAILED') {
            clearInterval(interval)
          }
        } catch (err) {
          console.error('Polling error:', err)
          clearInterval(interval)
        }
      }, 3000)
    } catch (err) {
      setDeployResult({ status: 'FAILED', message: err.message })
    } finally {
      setDeploying(false)
    }
  }

  const hColor = { GOOD: C.green, WARNING: C.amber, CRITICAL: C.red }
  const hBg = { GOOD: C.greenDeep, WARNING: C.amberBg, CRITICAL: C.redBg }
  const sevColor = { CRITICAL: C.red, MAJOR: C.amber, MINOR: C.blue }
  const sevBg = { CRITICAL: C.redBg, MAJOR: C.amberBg, MINOR: C.blueBg }

  return (
    <div>
      <PageHeader
        title="Repo Scanner"
        subtitle="Deep AI analysis — reads actual file contents and gives line-level fixes."
      />

      <GlowCard style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 12, marginBottom: loading ? 14 : 0 }}>
          <Input placeholder="https://github.com/username/repo" value={url} onChange={setUrl} />
          <GlowBtn onClick={scanRepo} disabled={loading || !url}>
            {loading ? '◌ Scanning…' : '◈ Deep Scan'}
          </GlowBtn>
        </div>
        {loading && <ProgressSteps step={step} />}
        {loading && <div style={{ fontSize: 12, color: C.muted }}>Reading file contents and running AI analysis — 10-15 seconds...</div>}
      </GlowCard>

      {error && (
        <div style={{ background: C.redBg, border: `1px solid ${C.red}44`, borderRadius: 10, padding: '12px 16px', color: C.red, fontSize: 13, marginBottom: 16 }}>{error}</div>
      )}

      {/* Scan history */}
      {history.length > 0 && !result && (
        <div style={{ marginBottom: 20 }}>
          <SectionLabel>Recent scans</SectionLabel>
          {history.map((h, i) => (
            <div key={i} onClick={() => setUrl(h.repoUrl)} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '10px 14px', borderRadius: 8, marginBottom: 6, cursor: 'pointer',
              background: C.surface, border: `1px solid ${C.border}`,
              transition: 'all 0.15s'
            }}>
              <div>
                <div style={{ fontSize: 13, color: C.text, fontWeight: 500 }}>{h.repoName}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{new Date(h.timestamp).toLocaleDateString()} · {h.issueCount} issues · {h.filesRead} files read</div>
              </div>
              <Badge
                label={h.health || 'UNKNOWN'}
                color={hColor[h.health] || C.muted}
                bg={hBg[h.health] || C.surface}
                glow
              />
            </div>
          ))}
        </div>
      )}

      {result && (
        <>
          {/* Repo header */}
          <GlowCard color={hColor[result.aiReview?.health] || C.green} style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: 20, fontWeight: 800, color: C.text, marginBottom: 6 }}>
                  {result.repo.owner}/<span style={{ color: C.green }}>{result.repo.name}</span>
                </div>
                <div style={{ fontSize: 13, color: C.muted, marginBottom: 12 }}>{result.repo.description}</div>
                <div style={{ display: 'flex', gap: 18, fontSize: 12 }}>
                  <span style={{ color: C.amber }}>★ {result.repo.stars?.toLocaleString()}</span>
                  <span style={{ color: C.muted }}>⑂ {result.repo.forks?.toLocaleString()}</span>
                  <span style={{ color: C.blue, fontWeight: 600 }}>{result.repo.language}</span>
                  <span style={{ color: C.muted }}>{result.repo.totalFiles} total files</span>
                </div>
              </div>
              {result.aiReview && <Badge label={result.aiReview.health} color={hColor[result.aiReview.health] || C.muted} bg={hBg[result.aiReview.health] || C.surface} glow />}
            </div>
          </GlowCard>

          <GlowCard color={C.green} style={{ marginBottom: 14 }}>
            <SectionLabel>Project Health</SectionLabel>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

              <div>
                <div style={{ fontSize: 24, fontWeight: 800, color: C.green }}>
                  {result.healthScore ?? '—'}%
                </div>
                <div style={{ fontSize: 11, color: C.muted }}>
                  Overall health score
                </div>
              </div>

              <Badge
                label={result.deployReady ? "READY TO DEPLOY" : "NOT READY"}
                color={result.deployReady ? C.green : C.red}
                bg={result.deployReady ? C.greenDeep : C.redBg}
                glow
              />
            </div>

            {result.deployMessage && (
              <div style={{
                marginTop: 10,
                fontSize: 12,
                color: C.muted
              }}>
                {result.deployMessage}
              </div>
            )}
          </GlowCard>
          {/* Files analyzed */}
          {result.filesAnalyzed?.length > 0 && (
            <GlowCard color={C.blue} style={{ marginBottom: 14 }}>
              <SectionLabel>Files read and analyzed ({result.filesAnalyzed.length})</SectionLabel>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {result.filesAnalyzed.map(f => (
                  <span key={f} style={{ fontSize: 11, padding: '3px 10px', borderRadius: 6, background: C.blueBg, color: C.blue, border: `1px solid ${C.blue}33`, fontFamily: 'monospace' }}>{f}</span>
                ))}
              </div>
            </GlowCard>
          )}

          {/* Stack + AI review */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
            <GlowCard color={C.blue}>
              <SectionLabel>Tech stack detected</SectionLabel>
              <div>{result.stack.map(s => <Tag key={s} color={C.blue} bg={C.blueBg}>{s}</Tag>)}</div>
            </GlowCard>
            {result.aiReview && (
              <GlowCard color={C.green}>
                <SectionLabel>AI review</SectionLabel>
                <p style={{ fontSize: 13, color: '#88ffaa', margin: '0 0 12px', lineHeight: 1.6 }}>{result.aiReview.summary}</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
                  <div style={{ background: C.bg, borderRadius: 8, padding: '10px 12px', border: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 9, color: C.red, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>Top risk</div>
                    <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.5 }}>{result.aiReview.topRisk}</div>
                  </div>
                  <div style={{ background: C.bg, borderRadius: 8, padding: '10px 12px', border: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 9, color: C.green, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>Quick win</div>
                    <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.5 }}>{result.aiReview.quickWin}</div>
                  </div>
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: result.aiReview.deployReady ? C.green : C.red }}>
                  {result.aiReview.deployReady ? '✓ Deploy ready' : '✗ Not ready to deploy'}
                </div>
              </GlowCard>
            )}
          </div>

          {/* Positives */}
          {result.aiAnalysis?.positives?.length > 0 && (
            <GlowCard color={C.green} style={{ marginBottom: 14 }}>
              <SectionLabel>What this codebase does well</SectionLabel>
              {result.aiAnalysis.positives.map((p, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, padding: '6px 0', borderBottom: `1px solid ${C.border}`, fontSize: 13 }}>
                  <span style={{ color: C.green, flexShrink: 0 }}>✓</span>
                  <span style={{ color: C.muted }}>{p}</span>
                </div>
              ))}
            </GlowCard>
          )}

          {/* Issue counts */}
          {result.groupedIssues && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 12, marginBottom: 16 }}>
              {[
                { label: 'Critical', count: result.groupedIssues.critical?.length || 0, color: C.red, bg: C.redBg },
                { label: 'Major', count: result.groupedIssues.major?.length || 0, color: C.amber, bg: C.amberBg },
                { label: 'Minor', count: result.groupedIssues.minor?.length || 0, color: C.blue, bg: C.blueBg },
              ].map(g => (
                <div key={g.label} style={{ background: g.bg, border: `1px solid ${g.color}44`, borderRadius: 10, padding: '14px 16px', textAlign: 'center' }}>
                  <div style={{ fontSize: 28, fontWeight: 800, color: g.color }}>{g.count}</div>
                  <div style={{ fontSize: 11, color: g.color, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{g.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Apply fixes button */}
          {(result.aiAnalysis?.lineIssues?.length > 0 || result.issues?.length > 0) && (
            <div style={{ marginBottom: 16 }}>
              <GlowBtn onClick={() => setShowModal(true)} variant="amber">
                ⚡ Apply {(result.aiAnalysis?.lineIssues?.length || 0) + (result.issues?.filter(i => i.fix)?.length || 0)} Fixes
              </GlowBtn>
            </div>
          )}

          {/* Line issues */}
          {result.aiAnalysis?.lineIssues?.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <SectionLabel>Line-level issues from AI analysis</SectionLabel>
              {result.aiAnalysis.lineIssues.map((issue, i) => (
                <LineIssueCard key={i} issue={issue} sevColor={sevColor} sevBg={sevBg} />
              ))}
            </div>
          )}

          {/* Config issues */}
          {result.issues?.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <SectionLabel>Config and structure issues</SectionLabel>
              {result.issues.map((iss, i) => <IssueCard key={i} issue={iss} />)}
            </div>
          )}

          {/* Security + Performance */}
          {(result.aiAnalysis?.securityIssues?.length > 0 || result.aiAnalysis?.performanceIssues?.length > 0) && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
              {result.aiAnalysis.securityIssues?.length > 0 && (
                <GlowCard color={C.red}>
                  <SectionLabel>Security issues</SectionLabel>
                  {result.aiAnalysis.securityIssues.map((s, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, padding: '6px 0', borderBottom: `1px solid ${C.border}`, fontSize: 12 }}>
                      <span style={{ color: C.red, flexShrink: 0 }}>!</span>
                      <span style={{ color: C.muted }}>{s}</span>
                    </div>
                  ))}
                </GlowCard>
              )}
              {result.aiAnalysis.performanceIssues?.length > 0 && (
                <GlowCard color={C.amber}>
                  <SectionLabel>Performance issues</SectionLabel>
                  {result.aiAnalysis.performanceIssues.map((p, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, padding: '6px 0', borderBottom: `1px solid ${C.border}`, fontSize: 12 }}>
                      <span style={{ color: C.amber, flexShrink: 0 }}>⚡</span>
                      <span style={{ color: C.muted }}>{p}</span>
                    </div>
                  ))}
                </GlowCard>
              )}
            </div>
          )}

          {/* Build panel */}

          {/* Deploy panel */}
          {result && (
            <GlowCard color={C.green} style={{ marginBottom: 14 }}>
              <SectionLabel>Deployment</SectionLabel>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: deployResult ? 14 : 0 }}>
                <GlowBtn
                  onClick={runDeploy}
                  disabled={deploying || !result?.deployReady}
                >
                  {deploying ? '◌ Deploying…' : '🚀 Deploy'}
                </GlowBtn>
                {deploying && <span style={{ fontSize: 12, color: C.muted }}>Deploying to Vercel...</span>}
              </div>
              {deployResult && (
                <div style={{ marginTop: 12 }}>
                  {/* Determine if it's a success-like state */}
                  {(() => {
                    const s = deployResult.status
                    const isOk = s === 'SUCCESS' || s === 'READY' || s === 'BUILDING' || s === 'QUEUED' || s === 'INITIATED'
                    const isBuilding = s === 'BUILDING' || s === 'QUEUED' || s === 'INITIATED'
                    return (
                      <>
                        <div style={{ fontSize: 12, color: isOk ? C.green : C.red, fontWeight: 600, marginBottom: 8 }}>
                          {isBuilding ? '◌ Deployment triggered — building on Vercel...' : isOk ? '✓ Deployed successfully' : `✗ Deployment failed${deployResult.error ? ': ' + deployResult.error : ''}`}
                        </div>
                        {deployResult.deploymentUrl && (
                          <a href={deployResult.deploymentUrl} target="_blank" rel="noopener noreferrer" style={{
                            display: 'inline-flex', alignItems: 'center', gap: 6,
                            fontSize: 13, color: C.green, fontFamily: 'monospace',
                            background: C.greenDeep, border: `1px solid rgba(0,255,136,0.2)`,
                            padding: '8px 14px', borderRadius: 8, textDecoration: 'none', marginBottom: 8
                          }}>
                            🔗 {deployResult.deploymentUrl}
                          </a>
                        )}
                        {deployResult.inspectUrl && (
                          <a href={deployResult.inspectUrl} target="_blank" rel="noopener noreferrer" style={{
                            display: 'inline-flex', alignItems: 'center', gap: 6,
                            fontSize: 11, color: C.muted,
                            padding: '4px 0', textDecoration: 'none'
                          }}>
                            ↗ View deployment on Vercel
                          </a>
                        )}
                        {deployResult.message && (
                          <div style={{ fontSize: 11, color: C.muted, marginTop: 6 }}>{deployResult.message}</div>
                        )}
                      </>
                    )
                  })()}
                </div>
              )}
            </GlowCard>
          )}

          {/* Commits */}
          <GlowCard>
            <SectionLabel>Recent commits ({result.commits.length})</SectionLabel>
            {result.commits.map((c, i) => (
              <div key={i} style={{ display: 'flex', gap: 14, padding: '10px 0', borderBottom: `1px solid ${C.border}`, fontSize: 13 }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: C.green, flexShrink: 0, marginTop: 5, boxShadow: `0 0 6px ${C.green}` }} />
                <div>
                  <div style={{ color: C.text, marginBottom: 3, fontWeight: 500 }}>{c.message}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{c.author} · {new Date(c.date).toLocaleDateString()}</div>
                </div>
              </div>
            ))}
          </GlowCard>
        </>
      )}

      {showModal && result && (
        <ApplyFixesModal
          issues={result.issues || []}
          lineIssues={result.aiAnalysis?.lineIssues || []}
          scanId={result.scanId}
          repoUrl={url}
          result={result}
          setResult={setResult}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}

// ── TAB 3: HEALTH MONITOR ────────────────────────────────────
function MonitorTab() {
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [status, setStatus] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await fetch(`${API}/monitor/status`)
        const data = await res.json()
        if (!cancelled) setStatus(data)
      } catch (err) {
        console.error('Monitor fetch failed:', err)
      }
    }
    load()
    const iv = setInterval(load, 10000)
    return () => { cancelled = true; clearInterval(iv) }
  }, [])

  async function addMonitor() {
    if (!name || !url) return
    setLoading(true)
    try {
      await fetch(`${API}/monitor/add`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, url })
      })
      setName(''); setUrl('')
      const res = await fetch(`${API}/monitor/status`)
      const data = await res.json()
      setStatus(data)
    } catch (err) {
      console.error('Add monitor failed:', err)
    } finally {
      setLoading(false)
    }
  }

  const upC = { UP: C.green, DOWN: C.red, DEGRADED: C.amber, CHECKING: C.muted }
  const upB = { UP: C.greenDeep, DOWN: C.redBg, DEGRADED: C.amberBg, CHECKING: C.surface }

  return (
    <div>
      <PageHeader title="Health Monitor" subtitle="Real-time uptime and latency tracking for all your deployed services." />

      <GlowCard style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 12, color: C.muted, marginBottom: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Add service to monitor</div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Input placeholder="Service name" value={name} onChange={setName} style={{ maxWidth: 200 }} />
          <Input placeholder="https://your-service.com/health" value={url} onChange={setUrl} />
          <GlowBtn onClick={addMonitor} disabled={loading || !name || !url}>{loading ? '◌' : '+ Monitor'}</GlowBtn>
        </div>
      </GlowCard>

      {status.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 14, marginBottom: 24 }}>
          <StatCard label="Monitored" value={status.length} color={C.blue} icon="◉" />
          <StatCard label="Online" value={status.filter(s => s.status === 'UP').length} color={C.green} icon="◎" />
          <StatCard label="Offline" value={status.filter(s => s.status === 'DOWN').length} color={C.red} icon="◑" />
        </div>
      )}

      {status.length === 0 ? (
        <GlowCard>
          <div style={{ textAlign: 'center', padding: '50px 20px', color: C.dim }}>
            <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.3 }}>◉</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: C.muted }}>No services monitored yet</div>
          </div>
        </GlowCard>
      ) : (
        <>
          <SectionLabel>Monitored services</SectionLabel>
          {status.map(s => (
            <div key={s.name} style={{
              background: `linear-gradient(135deg, ${C.card}, ${C.surface})`,
              border: `1px solid ${s.status === 'DOWN' ? 'rgba(255,68,102,0.3)' : s.status === 'UP' ? 'rgba(0,255,136,0.15)' : C.border}`,
              borderRadius: 14, padding: '16px 20px', marginBottom: 10,
              position: 'relative', overflow: 'hidden'
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${upC[s.status] || C.muted}44, transparent)` }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: C.text, marginBottom: 2 }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: C.muted, fontFamily: 'monospace' }}>{s.url}</div>
                </div>
                <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                  <Badge label={s.status} color={upC[s.status] || C.muted} bg={upB[s.status] || C.surface} glow />
                  {s.latency && <div style={{ fontSize: 12, color: C.muted, fontWeight: 600 }}>{s.latency}ms</div>}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 20, fontSize: 12, marginBottom: 12 }}>
                <span style={{ color: C.muted }}>Uptime: <span style={{ color: s.uptime >= 90 ? C.green : C.amber, fontWeight: 700 }}>{s.uptime}%</span></span>
                <span style={{ color: C.muted }}>Checks: <span style={{ color: C.text, fontWeight: 600 }}>{s.history.length}</span></span>
                {s.lastChecked && <span style={{ color: C.muted }}>Last: {new Date(s.lastChecked).toLocaleTimeString()}</span>}
              </div>
              {s.history.length > 0 && (
                <div style={{ display: 'flex', gap: 3 }}>
                  {s.history.slice(-20).map((h, i) => (
                    <div key={i} style={{
                      flex: 1, height: 28, borderRadius: 4,
                      background: h.status === 'UP' ? 'linear-gradient(180deg, rgba(0,255,136,0.8), rgba(0,255,136,0.4))' : h.status === 'DOWN' ? 'linear-gradient(180deg, rgba(255,68,102,0.9), rgba(255,68,102,0.5))' : 'linear-gradient(180deg, rgba(255,170,0,0.7), rgba(255,170,0,0.3))',
                      boxShadow: h.status === 'UP' ? '0 0 6px rgba(0,255,136,0.3)' : 'none'
                    }} title={`${h.status} — ${h.latency || 0}ms`} />
                  ))}
                </div>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  )
}

// ── TAB 4: ERROR EXPLAINER ───────────────────────────────────
function ErrorTab() {
  const [errorMsg, setErrorMsg] = useState('')
  const [stack, setStack] = useState('Node.js / React')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  async function explainError() {
    if (!errorMsg.trim()) return
    setLoading(true); setResult(null)
    try {
      const res = await fetch(`${API}/explain-error`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: errorMsg, stack })
      })
      setResult(await res.json())
    } catch {
      setResult({ plainEnglish: 'Backend not reachable', rootCause: '', fix: '', preventionTip: '', severity: 'LOW' })
    } finally {
      setLoading(false)
    }
  }

  const sC = { LOW: C.green, MEDIUM: C.amber, HIGH: C.red, CRITICAL: C.red }
  const sB = { LOW: C.greenDeep, MEDIUM: C.amberBg, HIGH: C.redBg, CRITICAL: C.redBg }

  return (
    <div>
      <PageHeader title="Error Explainer" subtitle="Paste any error message and get an instant AI-powered diagnosis and fix." />

      <GlowCard style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: C.muted, marginBottom: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Error message</div>
        <Input
          placeholder={"Cannot read properties of undefined (reading 'map')\nTypeError: res.json is not a function\nECONNREFUSED 127.0.0.1:5432"}
          value={errorMsg} onChange={setErrorMsg} rows={5}
          style={{ marginBottom: 12 }}
        />
        <div style={{ display: 'flex', gap: 12 }}>
          <Input placeholder="Tech stack (e.g. React, Node.js, PostgreSQL)" value={stack} onChange={setStack} />
          <GlowBtn onClick={explainError} disabled={loading || !errorMsg.trim()}>
            {loading ? '◌ Analyzing…' : '◎ Explain Error'}
          </GlowBtn>
        </div>
      </GlowCard>

      {result && (
        <>
          <GlowCard color={sC[result.severity] || C.green} style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div style={{ fontSize: 10, fontWeight: 800, color: C.green, textTransform: 'uppercase', letterSpacing: '0.12em' }}>AI Explanation</div>
              <Badge label={result.severity} color={sC[result.severity] || C.muted} bg={sB[result.severity] || C.surface} glow />
            </div>
            <p style={{ fontSize: 16, color: C.text, margin: 0, lineHeight: 1.7, fontWeight: 500 }}>{result.plainEnglish}</p>
          </GlowCard>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
            <GlowCard color={C.red}>
              <div style={{ fontSize: 9, fontWeight: 800, color: C.red, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 10 }}>Root cause</div>
              <p style={{ fontSize: 13, color: '#ffaaaa', margin: 0, lineHeight: 1.6 }}>{result.rootCause}</p>
            </GlowCard>
            <GlowCard color={C.blue}>
              <div style={{ fontSize: 9, fontWeight: 800, color: C.blue, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 10 }}>How to fix</div>
              <p style={{ fontSize: 13, color: '#88ccff', margin: 0, lineHeight: 1.6 }}>{result.fix}</p>
            </GlowCard>
          </div>

          <GlowCard color={C.green}>
            <div style={{ fontSize: 9, fontWeight: 800, color: C.green, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 10 }}>Prevention tip</div>
            <p style={{ fontSize: 13, color: '#88ffaa', margin: 0, lineHeight: 1.6 }}>{result.preventionTip}</p>
          </GlowCard>
        </>
      )}
    </div>
  )
}

// ── MAIN APP ─────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState('trace')

  return (
    <div style={{ display: 'flex', width: '100vw', minHeight: '100vh', background: C.bg, fontFamily: "'Inter', system-ui, sans-serif", overflow: 'hidden' }}>
      <Sidebar active={tab} onChange={setTab} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'auto' }}>
        <div style={{
          height: 54, flexShrink: 0,
          background: `linear-gradient(90deg, ${C.surface}, ${C.card})`,
          borderBottom: `1px solid ${C.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 32px', boxShadow: '0 2px 20px rgba(0,0,0,0.4)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 12, color: C.dim }}>Home</span>
            <span style={{ fontSize: 12, color: C.dim }}>›</span>
            <span style={{ fontSize: 12, color: C.muted, fontWeight: 600 }}>
              {NAV.find(n => n.id === tab)?.label}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: C.greenDeep, border: `1px solid rgba(0,255,136,0.2)`, borderRadius: 20, padding: '4px 12px' }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: C.green, boxShadow: `0 0 8px ${C.green}`, animation: 'blink 1.4s ease-in-out infinite' }} />
              <span style={{ fontSize: 11, color: C.green, fontWeight: 600 }}>Live</span>
            </div>
            <span style={{ fontSize: 11, color: C.muted, fontFamily: 'monospace' }}>localhost:3001</span>
          </div>
        </div>

        <div style={{ flex: 1, padding: '32px 40px', overflowY: 'auto' }}>
          {tab === 'trace' && <TracerTab />}
          {tab === 'github' && <GitHubTab />}
          {tab === 'monitor' && <MonitorTab />}
          {tab === 'error' && <ErrorTab />}
        </div>
      </div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
        * { box-sizing:border-box; }
        html, body { margin:0; padding:0; width:100%; height:100%; overflow:hidden; }
        #root { width:100%; height:100%; }
        ::-webkit-scrollbar { width:5px; height:5px; }
        ::-webkit-scrollbar-track { background:${C.bg}; }
        ::-webkit-scrollbar-thumb { background:${C.border2}; border-radius:3px; }
        ::-webkit-scrollbar-thumb:hover { background:${C.dim}; }
        input::placeholder, textarea::placeholder { color:${C.dim}; }
        input, textarea { font-family: 'Inter', system-ui, sans-serif; }
      `}</style>
    </div>
  )
}