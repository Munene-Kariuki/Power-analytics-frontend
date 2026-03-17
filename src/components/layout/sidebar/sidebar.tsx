import './sidebar.css'

type SidebarProps = {
  isOpen: boolean
  onClose: () => void
}

const primaryItems = [
  { label: 'Discover', icon: 'home' },
  { label: 'My Interests', icon: 'sun' },
  { label: 'Profile', icon: 'user' },
]

const sectionItems = [
  { label: 'Weather', icon: 'cloud', expandable: true },
  { label: 'Play', icon: 'chess' },
  { label: 'Sport', icon: 'ball', expandable: true },
  { label: 'Money', icon: 'money', expandable: true },
  { label: 'Shopping', icon: 'cart' },
  { label: 'Community', icon: 'group' },
  { label: 'Watch', icon: 'video' },
]

function SidebarIcon({ type }: { type: string }) {
  switch (type) {
    case 'home':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 10.5L12 4l8 6.5" />
          <path d="M7.5 9.5V20h9V9.5" />
        </svg>
      )
    case 'sun':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2L5.5 5.5" />
        </svg>
      )
    case 'user':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8" r="3.6" />
          <path d="M5.5 19.5c1.6-3.2 4-4.8 6.5-4.8s4.9 1.6 6.5 4.8" />
        </svg>
      )
    case 'cloud':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8.5 18h8.2a3.3 3.3 0 0 0 .5-6.6A4.9 4.9 0 0 0 8 9.5 3.8 3.8 0 0 0 8.5 18Z" />
          <path d="M6.5 18H8" />
        </svg>
      )
    case 'chess':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 19h8" />
          <path d="M9.5 19l1.2-4.8-2.2-3.2 2.2-2.2 1.3 1.3 1.3-1.3 2.2 2.2-2.2 3.2 1.2 4.8" />
          <path d="M12 6V4.3M10.7 5.2h2.6" />
        </svg>
      )
    case 'ball':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="7.2" />
          <path d="M7.5 7.5c2.8 2 6.2 3 9 3M6.8 14.2c2.5-.7 5.4-.6 8 .4M13 5c-.1 3.2 1 6.4 3 8.9" />
        </svg>
      )
    case 'money':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="6.5" width="17" height="11" rx="2.2" />
          <circle cx="12" cy="12" r="2.2" />
          <path d="M7 9.5h.01M17 14.5h.01" />
        </svg>
      )
    case 'cart':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 5h2l2 9h9l2-7H7" />
          <circle cx="10" cy="18.2" r="1.2" />
          <circle cx="17" cy="18.2" r="1.2" />
        </svg>
      )
    case 'group':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="8" cy="9" r="2.5" />
          <circle cx="16.5" cy="8.5" r="2.2" />
          <path d="M3.8 18c1-2.5 2.8-3.8 5.1-3.8s4.1 1.3 5.1 3.8" />
          <path d="M14.5 17.2c.7-1.9 2.1-2.9 4-2.9 1 0 1.9.3 2.7.8" />
        </svg>
      )
    case 'video':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="6.5" width="13" height="11" rx="2.2" />
          <path d="M10 10l3.8 2-3.8 2V10Z" />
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
        id="discover-sidebar"
        className={`discover-sidebar${isOpen ? ' is-open' : ''}`}
        aria-hidden={!isOpen}
      >
        <div className="discover-sidebar__header">
          <div className="discover-sidebar__brand">
            <div className="discover-sidebar__brand-mark" aria-hidden="true" />
            <span>msn</span>
          </div>

          <button
            type="button"
            className="discover-sidebar__close"
            onClick={onClose}
            aria-label="Close discover panel"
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
