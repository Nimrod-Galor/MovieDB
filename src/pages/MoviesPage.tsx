
import { MovieProvider } from "../contexts/MovieContext";

import MoviePageContent from "../components/MoviesPageContent";


// keep MovieProvider at the top level so that any hook usage occurs inside it
export default function MoviesPage() {
  return (
    <MovieProvider>
      <MoviePageContent  />
    </MovieProvider>
  )
}
