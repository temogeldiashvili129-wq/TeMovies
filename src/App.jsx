import './App.css'
import MovieCard from './components/MovieCard';
import Home from './pages/Home';
import Navbar from './components/navbar';
import Favorites from './pages/Favorites';
import { Routes, Route } from 'react-router-dom';


function App() {

  return (
      <>
      <div>
      <Navbar />
      <main className='main-content'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/favorites' element={<Favorites />} />
        </Routes>
      </main>
      </div>
      </>

  )
}

export default App
