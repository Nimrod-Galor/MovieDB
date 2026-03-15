import GenreFilter from "../components/GenreFilter";
import ListsTabs from "../components/ListsTabs";
import TitleList from "../components/TitleList";
import TitleSearch from "../components/TitleSearch";
import type { Title } from "../types";
import LoadingSpinner from "./LoadingSpinner";

interface PageContentProps {
    titles?: Title[];
    tabs: Record<string, string>;
    loadMore: () => void;
    hasMore: boolean;
    loading: boolean;
    selectedList: string;
    setSelectedList: (list: string) => void;
    genres: Record<number, string>;
    selectedGenres: number[];
    setSelectedGenres: (genres: number[] | ((prev: number[]) => number[])) => void;
}

export default function PageContent({ 
    titles, 
    tabs, 
    loadMore, 
    hasMore, 
    loading, 
    selectedList, 
    setSelectedList, 
    genres, 
    selectedGenres, 
    setSelectedGenres,
  }: PageContentProps)
  {

  return (
    <>
        <TitleSearch loading={loading} setSelectedList={setSelectedList} />

        <GenreFilter genres={genres} selectedGenres={selectedGenres} setSelectedGenres={setSelectedGenres} />

        <ListsTabs tabs={tabs} selectedList={selectedList} setSelectedList={setSelectedList} />

        <TitleList autoLoad={true} titles={titles} loadMore={loadMore} hasMore={hasMore} loading={loading} genres={genres} />
    </>
    
  );
}