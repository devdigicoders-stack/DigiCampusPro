import { Outlet } from 'react-router-dom'
import TopHeader from '../components/common/TopHeader'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#020C07] text-slate-100 antialiased font-['Inter',sans-serif]">
      <TopHeader />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
