import { useState } from 'react'
import { Header } from '../components/layout/header'
import { Footer } from '../components/layout/footer'
import { Sidebar } from '../components/sidebar/sidebar'
import { InsightPanel } from '../components/insight-panel/insight-panel'
import './layout.css'

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <Header
        isSidebarOpen={isSidebarOpen}
        onExploreClick={() => setIsSidebarOpen((prev) => !prev)}
      />

      <main className="app-main">
        <InsightPanel />

        <section className="app-content">
          <div className="app-content__placeholder">
            <h1>Business Location Intelligence Dashboard</h1>
            <p>
              This platform helps assess business setup viability using power
              reliability, population characteristics, road connectivity, and
              road type insights.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}