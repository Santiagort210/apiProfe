import { useState } from 'react'
import './App.css'
import Home from './components/home'
import Details from './components/details'
import Favorite from './components/favorite'
import Info from './components/info'
import Original from './components/Original'
import { BrowserRouter as Router, Route, Routes, Link, Navigate } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <nav className="c-menu">
          <Link to="/">Home</Link>
          <Link to="/info">Informativa</Link>
          <Link to="/original">Mapa</Link>
          <Link to="/favorite">Favoritos</Link>
          <Link to="/details">Detalles</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/details" element={<Details />} />
          <Route path="/favorite" element={<Favorite />} />
          <Route path="/info" element={<Info />} />
          <Route path="/original" element={<Original />} />
        </Routes>
      </Router>
    </>
    
  )
}

export default App
