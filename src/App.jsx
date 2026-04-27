import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Footer from './components/Footer'

// Pages
import Home from './pages/Home'
import About from './pages/About'
import Approach from './pages/Approach'
import HelpOverview from './pages/HelpOverview'
import MensIssues from './pages/services/MensIssues'
import Trauma from './pages/services/Trauma'
import Relationships from './pages/services/Relationships'
import ScreenAddiction from './pages/services/ScreenAddiction'
import CreativeBlocks from './pages/services/CreativeBlocks'
import Zine from './pages/Zine'
import Rates from './pages/Rates'
import Book from './pages/Book'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Navigation />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about/approach" element={<Approach />} />
          <Route path="/help" element={<HelpOverview />} />
          <Route path="/help/mens-issues" element={<MensIssues />} />
          <Route path="/help/trauma" element={<Trauma />} />
          <Route path="/help/relationships" element={<Relationships />} />
          <Route path="/help/screen-addiction" element={<ScreenAddiction />} />
          <Route path="/help/creative-blocks" element={<CreativeBlocks />} />
          <Route path="/zine" element={<Zine />} />
          <Route path="/rates" element={<Rates />} />
          <Route path="/book" element={<Book />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
