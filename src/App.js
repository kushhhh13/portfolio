import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";

import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Projects from "./pages/Projects";

import "./App.css";

export default function App() {
  return (
    <HashRouter>
      <div className="app-shell">
        <Nav />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            {/* Catch-all: send unknown routes home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </HashRouter>
  );
}
