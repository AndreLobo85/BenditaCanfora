import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import LojaPage from './pages/LojaPage'
import ProdutoPage from './pages/ProdutoPage'
import NossaHistoriaPage from './pages/NossaHistoriaPage'

function App() {
  return (
    <BrowserRouter>
      <div className="font-body text-on-surface bg-surface min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/loja" element={<LojaPage />} />
          <Route path="/produto/pastilhas-canfora-200g" element={<ProdutoPage />} />
          <Route path="/nossa-historia" element={<NossaHistoriaPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
