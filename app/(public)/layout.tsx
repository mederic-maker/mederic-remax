import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Spotlight from '@/components/Spotlight'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="theme-dark site-ambient min-h-screen flex flex-col">
      <Spotlight />
      <Nav />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
