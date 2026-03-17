import type { ReactNode } from 'react'
import './maps-toolkit.css'

type ToolkitItem = {
  label: string
  icon: ReactNode
  active?: boolean
}

const primaryItems: ToolkitItem[] = [
  {
    label: 'Temperature',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M10 5.5a2 2 0 1 1 4 0v8.2a4 4 0 1 1-4 0V5.5Z" />
        <path d="M12 10.5v6" />
      </svg>
    ),
  },
  {
    label: 'Precipitation',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4.5c-2.4 3.1-5 5.8-5 9a5 5 0 0 0 10 0c0-3.2-2.6-5.9-5-9Z" />
      </svg>
    ),
  },
  {
    label: 'Radar',
    active: true,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 12l5.5-5.5" />
        <path d="M19.4 8.6A8 8 0 1 1 12 4" />
        <path d="M16.8 6.2A4.7 4.7 0 1 1 12 7.3" />
        <circle cx="12" cy="12" r="1.2" />
      </svg>
    ),
  },
  {
    label: 'Wind',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 9h12a2.5 2.5 0 1 0-2.5-2.5" />
        <path d="M3 14h15a2.5 2.5 0 1 1-2.5 2.5" />
      </svg>
    ),
  },
  {
    label: 'Clouds',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 18h8.8a3.2 3.2 0 0 0 .4-6.4A5 5 0 0 0 8 10a4 4 0 0 0 0 8Z" />
      </svg>
    ),
  },
  {
    label: 'Humidity',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4.5c-2.4 3.1-5 5.8-5 9a5 5 0 0 0 10 0c0-3.2-2.6-5.9-5-9Z" />
        <path d="M9 15a3 3 0 0 0 6 0" />
      </svg>
    ),
  },
  {
    label: 'Visibility',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2.5 12s3.6-5 9.5-5 9.5 5 9.5 5-3.6 5-9.5 5-9.5-5-9.5-5Z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    ),
  },
  {
    label: 'Pressure',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" />
        <path d="M12 12l3.4-3.4" />
        <path d="M12 6.7v1.1M17.3 12h-1.1M12 17.3v-1.1M6.7 12h1.1" />
      </svg>
    ),
  },
  {
    label: 'Air quality',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4v16" />
        <path d="M12 7c-2.6 0-4.8 1.9-5.2 4.5M12 7c2.6 0 4.8 1.9 5.2 4.5" />
      </svg>
    ),
  },
  {
    label: 'Layers',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5l8 4.2-8 4.2-8-4.2L12 5Z" />
        <path d="M4 12l8 4.2 8-4.2" />
        <path d="M4 15.8 12 20l8-4.2" />
      </svg>
    ),
  },
]

const secondaryItems: ToolkitItem[] = [
  {
    label: 'Storms',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4a6 6 0 1 0 6 6" />
        <path d="M12 20a6 6 0 1 1-6-6" />
      </svg>
    ),
  },
  {
    label: 'Snow',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5 4.2 16.5" />
      </svg>
    ),
  },
  {
    label: 'Warnings',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4.5 20 19H4l8-14.5Z" />
        <path d="M12 9.2v4.8M12 17.2h.01" />
      </svg>
    ),
  },
  {
    label: 'Lightning',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 3 7.8 12h4.1L10.5 21l5.7-9h-4.1L13.5 3Z" />
      </svg>
    ),
  },
]

const tertiaryItems: ToolkitItem[] = [
  {
    label: 'Pollen',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20V7" />
        <path d="M12 11c-2.6 0-4.6-1.8-5-4.4 2.8-.1 4.7 1.4 5 4.4Z" />
        <path d="M12 14c2.6 0 4.6-1.8 5-4.4-2.8-.1-4.7 1.4-5 4.4Z" />
      </svg>
    ),
  },
  {
    label: 'Feedback',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 6.5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H11l-4.8 3v-3H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" />
      </svg>
    ),
  },
]

function ToolkitGroup({ items }: { items: ToolkitItem[] }) {
  return (
    <div className="maps-toolkit__group">
      {items.map((item) => (
        <div key={item.label} className="maps-toolkit__item">
          <button
            type="button"
            className={`maps-toolkit__button${item.active ? ' is-active' : ''}`}
            aria-label={item.label}
            title={item.label}
          >
            {item.icon}
          </button>
          <span className="maps-toolkit__label">{item.label}</span>
        </div>
      ))}
    </div>
  )
}

export function MapsToolkit() {
  return (
    <div className="maps-toolkit">
      <ToolkitGroup items={primaryItems} />
      <ToolkitGroup items={secondaryItems} />
      <ToolkitGroup items={tertiaryItems} />
    </div>
  )
}
