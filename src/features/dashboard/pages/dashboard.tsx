import { MapsToolkit } from '../components/maps-toolkit/maps-toolkit'
import './dashboard.css'

export function DashboardPage() {
  return (
    <main className="dashboard-page">
      <section className="dashboard-page__hero">
        <div className="dashboard-page__toolbar-wrap">
          <MapsToolkit />
        </div>

        <div className="dashboard-page__canvas">
          <div className="dashboard-page__canvas-glow dashboard-page__canvas-glow--one" />
          <div className="dashboard-page__canvas-glow dashboard-page__canvas-glow--two" />
          <div className="dashboard-page__canvas-grid" />
        </div>
      </section>
    </main>
  )
}
