import { Routes, Route } from "react-router-dom";

import { FavoritesProvider } from "./contexts/FavoritesContext";

import Navbar from "./components/Navbar"

import MoviesPage from "./pages/MoviesPage"
import TvPage from "./pages/TvPage";
import FavoritesPage from "./pages/FavoritesPage"

import Footer from "./components/Footer"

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
