import GenreFilter from "../components/GenreFilter";
import ListsTabs from "../components/ListsTabs";
import TitleList from "../components/TitleList";
import TitleSearch from "../components/TitleSearch";
import type { Movie } from "../types/movie";


interface PageContentProps {
    titles: Movie[];
}

// separated inner component to consume the context safely
export default function PageContent({ titles }: PageContentProps) {

  return (
    <>
        <TitleSearch />

        <GenreFilter />

        <ListsTabs />

        <TitleList movies={titles} autoLoad={true} />
    </>
    
  );
}