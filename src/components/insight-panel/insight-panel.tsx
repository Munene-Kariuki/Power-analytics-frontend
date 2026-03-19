import './insight-panel.css'

const insightItems = [
  { label: 'Power Reliability', shortLabel: 'Power', icon: 'power' },
  { label: 'Population Density', shortLabel: 'Population', icon: 'population' },
  { label: 'Demographics', shortLabel: 'Demographics', icon: 'demographics' },
  { label: 'Road Network', shortLabel: 'Roads', icon: 'road' },
  { label: 'Road Type', shortLabel: 'Road Type', icon: 'route' },
  { label: 'Infrastructure', shortLabel: 'Infrastructure', icon: 'infrastructure' },
  { label: 'Accessibility', shortLabel: 'Access', icon: 'location' },
]

function InsightIcon({ type }: { type: string }) {
  switch (type) {
    case 'power':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13 2.8L7.8 13h3.8L11 21.2 16.2 11h-3.8L13 2.8Z" />
        </svg>
      )
    case 'population':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="9" cy="9" r="2.8" />
          <circle cx="16.5" cy="8.5" r="2.3" />
          <path d="M4.8 18c1.1-2.7 2.9-4.1 5.3-4.1s4.2 1.4 5.3 4.1" />
          <path d="M14.5 17.2c.8-1.8 2.1-2.8 3.9-2.8 1 0 1.9.2 2.7.8" />
        </svg>
      )
    case 'demographics':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="8" cy="8.5" r="2.5" />
          <circle cx="16" cy="8.5" r="2.5" />
          <path d="M3.8 18c1-2.4 2.8-3.7 5-3.7s4 1.3 5 3.7" />
          <path d="M11.2 18c1-2.4 2.8-3.7 5-3.7s4 1.3 5 3.7" />
        </svg>
      )
    case 'road':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9.5 3h5l2 18h-9l2-18Z" />
          <path d="M12 6v2.5M12 11v2.5M12 16v2.5" />
        </svg>
      )
    case 'route':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="6" cy="17" r="2" />
          <circle cx="18" cy="7" r="2" />
          <path d="M8 17c6 0 4-8 8-8" />
        </svg>
      )
    case 'infrastructure':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 20h16" />
          <path d="M7 20V9l5-3 5 3v11" />
          <path d="M10 12h.01M14 12h.01M10 15h.01M14 15h.01" />
        </svg>
      )
    case 'location':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20s6-5.3 6-10.3A6 6 0 1 0 6 9.7C6 14.7 12 20 12 20Z" />
          <circle cx="12" cy="9.5" r="2.2" />
        </svg>
      )
    default:
      return null
  }
}

export function InsightPanel() {
  return (
    <section className="insight-panel" aria-label="Business insight layers">
      <div className="insight-panel__track">
        {insightItems.map((item, index) => (
          <button
            key={item.label}
            type="button"
            className={`insight-panel__item${index === 0 ? ' is-active' : ''}`}
            aria-label={item.label}
            title={item.label}
          >
            <span className="insight-panel__icon">
              <InsightIcon type={item.icon} />
            </span>
            <span className="insight-panel__label">{item.shortLabel}</span>
          </button>
        ))}
      </div>
    </section>
  )
}