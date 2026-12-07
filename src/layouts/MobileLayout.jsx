import { Outlet } from 'react-router-dom'
import BottomNavigation from '../components/BottomNavigation'

function MobileLayout() {
  return (
    <div className="mobile-layout">
      <main className="mobile-content">
        <Outlet />
      </main>

      <BottomNavigation />
    </div>
  )
}

export default MobileLayout