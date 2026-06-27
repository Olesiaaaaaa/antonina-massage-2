import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Massage from './pages/Massage'
import Prices from './pages/Prices'
import Contacts from './pages/Contacts'
import Translator from './pages/Translator'
import Calendar from './pages/Calendar'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/massage" element={<Massage />} />
        <Route path="/prices" element={<Prices />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/translator" element={<Translator />} />
        <Route path="/calendar" element={<Calendar />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
