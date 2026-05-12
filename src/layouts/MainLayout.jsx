import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollToTop from '../components/ScrollToTop'
import FilmGrain from '../components/FilmGrain'

export default function MainLayout() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col bg-bg-primary">
      <ScrollToTop />
      <FilmGrain />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
