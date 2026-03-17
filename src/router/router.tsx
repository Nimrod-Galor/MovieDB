import { createBrowserRouter } from 'react-router-dom'
import MoviesPage from '../pages/MoviesPage';
import TvPage from '../pages/TvPage'
import ActorsPage from '../pages/ActorsPage'
import FavoritesPage from '../pages/FavoritesPage'
import DetailsPage from '../pages/DetailsPage'
import Layout from '../pages/Layout'
import ErrorPage from '../pages/ErrorPage'


import { moviesLoader } from "../loaders/movieLoader";
import { tvLoader } from '../loaders/tvLoader'
import { actorLoader } from '../loaders/actorLoader'

import { movieDetailsLoader } from '../loaders/movieDetailsLoader';
import { tvDetailsLoader } from '../loaders/tvDeatailsLoader';
import { actoreDetailsLoader } from '../loaders/actoreDetailsLoader';

import type { RouteObject } from 'react-router-dom';

export const routes: RouteObject[] = [
    {
        path: "/",
        element: <Layout />,
        errorElement: <ErrorPage />,
        children: [   
            {
                index: true,
                element: <MoviesPage />,
                loader: moviesLoader
            },
            {
                path: "/tv",
                element: <TvPage />,
                loader: tvLoader
            },
            {
                path: '/actors',
                element: <ActorsPage />,
                loader: actorLoader
            },
            {
                path: '/favorites',
                element: <FavoritesPage />
            },
            {
                path: '/movie/:id',
                element: <DetailsPage dataType="movie" />,
                loader: movieDetailsLoader
            },
            {
                path: '/tv/:id',
                element: <DetailsPage dataType="tv" />,
                loader: tvDetailsLoader
            },
            {
                path: '/person/:id',
                element: <DetailsPage dataType="person" />,
                loader: actoreDetailsLoader
            }
        ]
    }
];

export const router = createBrowserRouter(routes);