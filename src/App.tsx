import { Routes, Route } from "react-router-dom";

import { FavoritesProvider } from "./contexts/FavoritesContext";
import { DetailsProvider } from "./contexts/DetailsContext";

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
        <DetailsProvider>
        <FavoritesProvider>
          <Routes>
            <Route path="/" element={<MoviesPage />} />
            <Route path="/tv-shows" element={<TvPage />} />
            <Route path="/actors" element={<ActorsPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/movie/:id" element={<DetailsPage />} />
            <Route path="/tv/:id" element={<DetailsPage />} />
          </Routes>
        </FavoritesProvider>
        </DetailsProvider>
      <Footer />
    </>
  )
}

export default App
  