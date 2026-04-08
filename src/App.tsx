import {BrowserRouter as Router, Route, Routes, Link} from 'react-router';

import './App.css'
import Original from './original'
import Equipo from './equipo'
import Favoritos from './favoritos'
import Home from './home'
import Informativa from './informativa'
import Usuario from './usuario'
 


function App() {
  



  return (
    <>
    <Router>
      <nav>
      <Link to="/original">Original</Link>
      <Link to="/Equipo">Eqeuipo</Link>
      <Link to="/favoritos">Favoritos</Link>
      <Link to="/Home">Home</Link>
      <Link to="/Informativa">Informativa</Link>
      <Link to="/Usuario">Usuario</Link>
      </nav>
    

        <Routes>
          <Route path='/' element={<Home /> } />
          <Route path='/equipo/:equipo' element={<Equipo /> } />
          <Route path='/favoritos' element={<Favoritos /> } />
          <Route path='/informativo' element={<Informativa /> } />
          <Route path='/original' element={<Original /> } />
        </Routes>
    </Router>
      
    </>
  )
}

export default App
