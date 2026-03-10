import { Routes, Route } from "react-router-dom";

import { FavoritesProvider } from "./contexts/FavoritesContext";

import MoviesPage from "./pages/MoviesPage"
import FavoritesPage from "./pages/FavoritesPage"

import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import TvPage from "./pages/TvPage";

function App() {

  return (
    <>
      <Navbar />
      
        <FavoritesProvider>
          <Routes>
            <Route path="/" element={<MoviesPage />} />
            <Route path="/tv-shows" element={<TvPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>
        </FavoritesProvider>
      
      <Footer />
    </>
  )
}

export default App
