import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router-dom";
import { router } from "./router/router";

import { FavoritesProvider } from './contexts/FavoritesContext';

createRoot(
  document.getElementById('root') as HTMLElement
).render(
  <StrictMode>
    <FavoritesProvider>
      <RouterProvider router={router} />
    </FavoritesProvider>
  </StrictMode>,
)
