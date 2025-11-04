import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { IntegrationProvider } from './contexts/IntegrationContext'
import IntercomChat from './components/common/IntercomChat'

// Pages
import Home from './pages/Home'
import Services from './pages/Services'
import About from './pages/About'
import Team from './pages/Team'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import NewPatients from './pages/NewPatients'

function App() {
  return (
    <IntegrationProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services/*" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
  
            <Route path="/new-patients" element={<NewPatients />} />
          </Routes>
        </Layout>
        <IntercomChat />
      </Router>
    </IntegrationProvider>
  )
}

export default App