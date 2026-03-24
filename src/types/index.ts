export interface Title{
    id: number;
    title?: string;
    name?: string;
    poster_path: string;
    release_date: string;
    genre_ids: number[];
    overview: string;
    vote_average: number;
    dataType?: "movie" | "tv";
}

export interface Genre{
    id: number;
    name: string;
}

interface KnownFor {
    adult: boolean,
    backdrop_path: string,
    id: number,
    name: string,
    title: string,
    original_name: string,
    overview: string,
    poster_path: string,
    media_type: string,
    genre_ids: number[],
    popularity: number,
    first_air_date: string,
    vote_average: number,
    vote_count: number,
    origin_country: string[]
}

export interface Actor{
    adult: boolean,
    gender: number,
    id: number,
    known_for_department: string,
    name: string,
    original_name: string,
    popularity: number,
    profile_path: string,
    known_for: KnownFor[],
    dataType: "person"
}

export interface MovieDetailsType {
    adult: boolean;
    backdrop_path: string;
    belongs_to_collection: null | { id: number; name: string; poster_path: string; backdrop_path: string };
    budget: number;
    genres: Genre[];
    homepage: string;
    id: number;
    imdb_id: string;
    origin_country: string[];
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string;
    production_companies: Company[];
    production_countries: Country[];
    release_date: string;
    revenue: number;
    runtime: number;
    spoken_languages: SpokenLanguage[];
    status: string;
    tagline: string;
    title: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
    dataType: "movie";
    images: {
        backdrops: Image[],
        logos: Image[],
        posters: Image[]
    }
}

interface CreatedBy{
    id: number;
    credit_id: string;
    name: string;
    original_name: string;
    gender: number;
    profile_path: string;
}

interface Episode{
    id: number;
    name: string;
    overview: string;
    vote_average: number;
    vote_count: number;
    air_date: string;
    episode_number: number;
    episode_type: string;
    production_code: string;
    runtime: number;
    season_number: number;
    show_id: number;
    still_path: string;
}

interface Network {
    id: number;
    logo_path: string;
    name: string;
    origin_country: string;
}

interface Company {
    id: number;
    logo_path: string;
    name: string;
    origin_country: string;
}

interface Country{
    iso_3166_1: string;
    name: string;
}

interface Season{
    air_date: string;
    episode_count: number;
    id: number;
    name: string;
    overview: string;
    poster_path: string;
    season_number: number;
    vote_average: number;
}

interface SpokenLanguage {
    english_name: string;
    iso_639_1: string;
    name: string;
}

export interface TvDetailsType {
    adult: boolean;
    backdrop_path: string;
    created_by: CreatedBy[];
    episode_run_time: number[];
    first_air_date: string;
    genres: Genre[];
    homepage: string;
    id: number;
    in_production: boolean;
    languages: string[];
    last_air_date: string;
    last_episode_to_air: Episode;
    name: string;
    next_episode_to_air: Episode;
    networks: Network[];
    number_of_episodes: number;
    number_of_seasons: number;
    origin_country: string[];
    original_language: string;
    original_name: string;
    overview: string;
    popularity: number;
    poster_path: string;
    production_companies: Company[];
    production_countries: Country[];
    seasons: Season[];
    spoken_languages: SpokenLanguage[];
    status: string;
    tagline: string;
    type: string;
    vote_average: number;
    vote_count: number;
    dataType: "tv";
    images: {
        backdrops: Image[],
        logos: Image[],
        posters: Image[]
    }
}

interface Image{
        aspect_ratio: number;
        height: number;
        iso_3166_1: string | null;
        iso_639_1: string | null;
        file_path: string;
        vote_average: number;
        vote_count: number;
        width: number;
    }

export interface ActorDetailsType{
  adult: boolean;
  also_known_as: string[];
  biography: string;
  birthday: string;
  deathday: string;
  gender: number
  homepage: string;
  id: number;
  imdb_id: string;
  known_for_department: string;
  name: string;
  place_of_birth: string;
  popularity: number;
  profile_path: string;
  combined_credits: CombinedCreditsType;
  images: {profiles: Image[]};
}


export interface CastType{
    adult: boolean;
    backdrop_path: string;
    genre_ids: number[];
    id: number;
    original_language: string;
    original_title?: string;
    overview: string;
    popularity: number;
    poster_path: string;
    release_date?: string;
    first_air_date?: string;
    title?: string;
    name?: string;
    video?: boolean;
    vote_average: number;
    vote_count: number;
    character: string;
    credit_id: string;
    order: number;
    media_type: string;
}

export interface CrewType{
    adult: boolean;
    backdrop_path: string;
    genre_ids: number[];
    id: number;
    original_language: string;
    original_title?: string;
    overview: string;
    popularity: number;
    poster_path: string;
    release_date?: string;
    first_air_date?: string;
    title?: string;
    name?: string;
    video?: boolean;
    vote_average: number;
    vote_count: number;
    credit_id: string;
    department: string;
    job: string;
    media_type: string;
}

export interface CombinedCreditsType {
    cast: CastType[];
    crew: CrewType[]
}

