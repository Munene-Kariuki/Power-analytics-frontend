import './header.css'

type HeaderProps = {
  isSidebarOpen: boolean
  onDiscoverClick: () => void
}

const navItems = ['Weather', 'Maps', 'Hourly', 'Monthly', 'Trends']

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3l2.1 4.8L19 10l-4.9 2.2L12 17l-2.1-4.8L5 10l4.9-2.2L12 3Z" />
      <path d="M19 3v3M20.5 4.5h-3" />
    </svg>
  )
}

export function Header({ isSidebarOpen, onDiscoverClick }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__bar">
        <div className="site-header__nav">
          <button
            type="button"
            className={`site-header__discover${isSidebarOpen ? ' is-open' : ''}`}
            onClick={onDiscoverClick}
            aria-expanded={isSidebarOpen}
            aria-controls="discover-sidebar"
          >
            <span className="site-header__discover-icon">
              <MenuIcon />
            </span>
            <span>Discover</span>
          </button>

          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              className={`site-header__link${item === 'Maps' ? ' is-active' : ''}`}
            >
              <span>{item}</span>
            </button>
          ))}
        </div>

        <button type="button" className="site-header__personalise">
          <span className="site-header__personalise-icon">
            <SparkleIcon />
          </span>
          <span>Personalise</span>
        </button>
      </div>
    </header>
  )
}
