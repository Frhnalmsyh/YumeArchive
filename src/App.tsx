import { Routes, Route } from 'react-router-dom'
import SearchAnime from './pages/Searchanime'
import AnimeDetail from './pages/AnimeDetail'

function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchAnime />} />
      <Route path="/anime/:id" element={<AnimeDetail />} />
    </Routes>


  )
}

export default App
