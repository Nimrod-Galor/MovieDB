export interface Movie{
    id: number;
    title: string;
    poster_path: string;
    release_date: string;
    genre_ids: number[];
    overview: string;
    vote_average: number;
}

export interface Genre{
    id: number;
    name: string;
}