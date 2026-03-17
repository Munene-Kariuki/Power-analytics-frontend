import { useState } from 'react'
import { Footer } from '../components/layout/footer/footer'
import { Header } from '../components/layout/header/header'
import { Sidebar } from '../components/layout/sidebar/sidebar'
import { DashboardPage } from '../features/dashboard/pages/dashboard'
import './App.css'

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="app-shell">
      <Header
        isSidebarOpen={isSidebarOpen}
        onDiscoverClick={() => setIsSidebarOpen((open) => !open)}
      />
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <DashboardPage />
      <Footer />
    </div>
  )
}

export default App
