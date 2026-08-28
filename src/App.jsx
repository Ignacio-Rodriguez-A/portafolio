import { Routes, Route, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Cargador from './components/Cargador.jsx';
import BarraProgreso from './components/BarraProgreso.jsx';
import Home from './pages/Home.jsx';
import CaseGCV from './pages/CaseGCV.jsx';
import CaseIncendios from './pages/CaseIncendios.jsx';
import NoEncontrada from './pages/NoEncontrada.jsx';

function GestionDeScroll() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const destino = document.getElementById(hash.slice(1));
    if (destino) destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <Cargador />
      <BarraProgreso />
      <a className="skip" href="#main">Saltar al contenido</a>
      <GestionDeScroll />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/caso/gcv" element={<CaseGCV />} />
          <Route path="/caso/incendios" element={<CaseIncendios />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <Footer />
      <Analytics />
      <SpeedInsights />
    </>
  );
}
