import { Routes, Route } from "react-router-dom";

import { FavoritesProvider } from "./contexts/FavoritesContext";

import Navbar from "./components/Navbar"

import MoviesPage from "./pages/MoviesPage"
import TvPage from "./pages/TvPage";
import ActorsPage from "./pages/ActorsPage"
import FavoritesPage from "./pages/FavoritesPage"

import Footer from "./components/Footer"
import DetailsPage from "./pages/DetailsPage";
function App() {

  return (
    <>
      <Navbar />
        
        <FavoritesProvider>
          <Routes>
            <Route path="/" element={<MoviesPage />} />
            <Route path="/tv" element={<TvPage />} />
            <Route path="/actors" element={<ActorsPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/movie/:id" element={<DetailsPage dataType="movie" />} />
            <Route path="/tv/:id" element={<DetailsPage dataType="tv" />} />
            <Route path="/person/:id" element={<DetailsPage dataType="person" />} />
          </Routes>
        </FavoritesProvider>
        
      <Footer />
    </>
  )
}

export default App
  