import './sidebar.css'

type SidebarProps = {
  isOpen: boolean
  onClose: () => void
}

const primaryItems = [
  { label: 'Overview', icon: 'grid' },
  { label: 'Saved Locations', icon: 'bookmark' },
  { label: 'Recent Searches', icon: 'clock' },
]

const sectionItems = [
  { label: 'Power', icon: 'power', expandable: true },
  { label: 'Population', icon: 'population', expandable: true },
  { label: 'Roads', icon: 'road', expandable: true },
  { label: 'Infrastructure', icon: 'infrastructure', expandable: true },
  { label: 'Economy', icon: 'economy', expandable: true },
]

function SidebarIcon({ type }: { type: string }) {
  switch (type) {
    case 'grid':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="6" height="6" rx="1.4" />
          <rect x="14" y="4" width="6" height="6" rx="1.4" />
          <rect x="4" y="14" width="6" height="6" rx="1.4" />
          <rect x="14" y="14" width="6" height="6" rx="1.4" />
        </svg>
      )
    case 'bookmark':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 4.5h10a1 1 0 0 1 1 1v14l-6-3-6 3v-14a1 1 0 0 1 1-1Z" />
        </svg>
      )
    case 'clock':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <path d="M12 7.5v5l3 2" />
        </svg>
      )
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
    case 'road':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9.5 3h5l2 18h-9l2-18Z" />
          <path d="M12 6v2.5M12 11v2.5M12 16v2.5" />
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
    case 'economy':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 18V10" />
          <path d="M10 18V6" />
          <path d="M15 18v-4" />
          <path d="M20 18V8" />
        </svg>
      )
    default:
      return null
  }
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 6l6 6-6 6" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      <div
        className={`sidebar-backdrop${isOpen ? ' is-visible' : ''}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />

      <aside
        id="explore-sidebar"
        className={`discover-sidebar${isOpen ? ' is-open' : ''}`}
        aria-hidden={!isOpen}
      >
        <div className="discover-sidebar__header">
          <div className="discover-sidebar__brand">
            <div className="discover-sidebar__brand-mark" aria-hidden="true" />
            <span>yaspi</span>
          </div>

          <button
            type="button"
            className="discover-sidebar__close"
            onClick={onClose}
            aria-label="Close explore panel"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="discover-sidebar__nav">
          {primaryItems.map((item) => (
            <button key={item.label} type="button" className="discover-sidebar__item">
              <span className="discover-sidebar__item-icon">
                <SidebarIcon type={item.icon} />
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="discover-sidebar__divider" />

        <nav className="discover-sidebar__nav discover-sidebar__nav--sections">
          {sectionItems.map((item) => (
            <button key={item.label} type="button" className="discover-sidebar__item">
              <span className="discover-sidebar__item-leading">
                {item.expandable ? (
                  <span className="discover-sidebar__chevron">
                    <ChevronIcon />
                  </span>
                ) : null}
                <span className="discover-sidebar__item-icon">
                  <SidebarIcon type={item.icon} />
                </span>
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  )
}