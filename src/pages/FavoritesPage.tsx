import "../styles/Favorites.css";
import { useFavoritesContext } from "../contexts/FavoritesContext";
import TitleList from "../components/TitleList";

import type { JSX } from "react";

function FavoritesPage(): JSX.Element {
  const context = useFavoritesContext();
  if (!context) {
    return <div className="error-message">Favorites context not available</div>
  }
  const { favorites } = context;

  if (favorites.length > 0) {
    return (
      <div className="wrapper">
        <h2 className="favorites-title">Your Favorites</h2>
          <TitleList titles={favorites} autoLoad={false} loadMore={() => {}} genres={[]} />
      </div>
    );
  }

  return (
    <div className="favorites-empty">
      <h2 className="favorites-title">No Favorite Movies Yet</h2>
      <p>Start adding movies to your favorites and they will appear here!</p>
    </div>
  );
}

export default FavoritesPage;
