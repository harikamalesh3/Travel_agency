import React from "react";
import { createRoot } from "react-dom/client";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Destination from "./pages/Destination";
import Packages from "./pages/Packages";
import Contact from "./pages/Contact";

import "./style.css";

const pages = {
  "/": Home,
  "/about.html": About,
  "/destination.html": Destination,
  "/packages.html": Packages,
  "/contact.html": Contact,
};

const Page = pages[window.location.pathname] || Home;

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Navbar />
    <main>
      <Page />
    </main>
    <Footer />
  </React.StrictMode>
);