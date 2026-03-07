import { Routes, Route } from "react-router-dom";

import { MovieProvider } from "./contexts/MovieContext";
import { FavoritesProvider } from "./contexts/FavoritesContext";

import MoviesPage from "./pages/MoviesPage"
import FavoritesPage from "./pages/FavoritesPage"

import Footer from "./components/Footer"
import Navbar from "./components/Navbar"

function App() {

  return (
    <>
      <Navbar />
      <MovieProvider>
        <FavoritesProvider>
          <Routes>
            <Route path="/" element={<MoviesPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>
        </FavoritesProvider>
      </MovieProvider>
      <Footer />
    </>
  )
}

export default App
