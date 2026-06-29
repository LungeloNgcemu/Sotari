import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import ScrollToTop from './components/ScrollToTop'
import { useScrollReveal } from './hooks/useScrollReveal'
import { useImageLoad } from './hooks/useImageLoad'

import Home from './pages/Home/Home'
import About from './pages/About/About'
import Services from './pages/Services/Services'
import Films from './pages/Films/Films'
import Gallery from './pages/Gallery/Gallery'
import Contact from './pages/Contact/Contact'

// Supabase-backed routes are code-split so they don't weigh down the main bundle.
const Events = lazy(() => import('./pages/Events/Events'))
const EventDetail = lazy(() => import('./pages/Events/EventDetail'))
const Admin = lazy(() => import('./pages/Admin/Admin'))

export default function App() {
  useScrollReveal()
  useImageLoad()

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/films" element={<Films />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:slug" element={<EventDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
