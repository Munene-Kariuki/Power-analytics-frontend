import './header.css'

type HeaderProps = {
  isSidebarOpen: boolean
  onExploreClick: () => void
}

const navItems = ['Overview', 'Map', 'Demographics', 'Infrastructure', 'Trends']

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

function FilterIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6h16" />
      <path d="M7 12h10" />
      <path d="M10 18h4" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </svg>
  )
}

export function Header({ isSidebarOpen, onExploreClick }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__bar">
        <div className="site-header__left">
          <div className="site-header__nav">
            <button
              type="button"
              className={`site-header__discover${isSidebarOpen ? ' is-open' : ''}`}
              onClick={onExploreClick}
              aria-expanded={isSidebarOpen}
              aria-controls="explore-sidebar"
            >
              <span className="site-header__discover-icon">
                <MenuIcon />
              </span>
              <span>Explore</span>
            </button>

            {navItems.map((item) => (
              <button
                key={item}
                type="button"
                className={`site-header__link${item === 'Map' ? ' is-active' : ''}`}
              >
                <span>{item}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="site-header__right">
          <label className="site-header__search" aria-label="Search location">
            <span className="site-header__search-icon">
              <SearchIcon />
            </span>
            <input
              type="text"
              placeholder="Search location (e.g. Nairobi, Kisumu...)"
            />
          </label>

          <button type="button" className="site-header__personalise">
            <span className="site-header__personalise-icon">
              <FilterIcon />
            </span>
            <span>Filters</span>
          </button>
        </div>
      </div>
    </header>
  )
}