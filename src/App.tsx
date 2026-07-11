import { useRouter } from '@/hooks/use-router'
import { Navbar } from '@/components/Navbar'
import { LandingPage } from '@/pages/LandingPage'
import { PortfolioForm } from '@/pages/PortfolioForm'
import { PortfolioView } from '@/pages/PortfolioView'
import { Dashboard } from '@/pages/Dashboard'

export function App() {
  const { route, navigate } = useRouter()

  return (
    <div className="min-h-screen bg-background">
      <Navbar route={route} navigate={navigate} />

      {route.name === 'landing' && (
        <LandingPage navigate={navigate} />
      )}

      {route.name === 'dashboard' && (
        <Dashboard navigate={navigate} />
      )}

      {route.name === 'create' && (
        <PortfolioForm navigate={navigate} />
      )}

      {route.name === 'edit' && (
        <PortfolioForm navigate={navigate} editId={route.id} />
      )}

      {route.name === 'view' && (
        <PortfolioView id={route.id} navigate={navigate} />
      )}
    </div>
  )
}

export default App
