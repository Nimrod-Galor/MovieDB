import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

import type { JSX } from "react";

function Layout(): JSX.Element{
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;