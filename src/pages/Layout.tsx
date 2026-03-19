import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import type { JSX } from "react";

function Layout(): JSX.Element{
  return (
    <>
      <Navbar />
      <main className="wrapper">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default Layout;