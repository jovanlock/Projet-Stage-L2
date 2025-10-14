import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Menu, X, Home, User, PlusCircle, BarChart2 } from "lucide-react";
import ListeStagiaires from "./ListeStagiaires";
import AjouterStagiaire from "./AjouterStagiaire";
import Statistiques from "./Statistiques";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stagiaires, setStagiaires] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/stagiaires")
      .then(res => res.json())
      .then(data => setStagiaires(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <Router>
      <div className="app">
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
          <div className="sidebar-header">
            <h2>Entreprise</h2>
            <button className="close-btn" onClick={() => setSidebarOpen(false)}>×</button>
          </div>
          <nav className="nav-links">
            <Link to="/" onClick={() => setSidebarOpen(false)}><Home size={20} /> Tableau de bord</Link>
            <Link to="/liste" onClick={() => setSidebarOpen(false)}><User size={20} /> Stagiaires</Link>
            <Link to="/ajouter" onClick={() => setSidebarOpen(false)}><PlusCircle size={20} /> Ajouter stagiaire</Link>
            <Link to="/statistiques" onClick={() => setSidebarOpen(false)}><BarChart2 size={20} /> Statistiques</Link>
          </nav>
        </aside>

        {/* Overlay */}
        {sidebarOpen && <div className="overlay" onClick={() => setSidebarOpen(false)}></div>}

        {/* Main content */}
        <main className="main">
          <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          <div className="content">
            <Routes>
              <Route path="/" element={
                <div className="dashboard-header">
                  <img src="/assets/stagiaire.png" alt="Stagiaire" className="dashboard-logo"/>
                  <h1>Bienvenue dans votre Dashboard</h1>
                </div>
              } />
              <Route path="/liste" element={<ListeStagiaires stagiaires={stagiaires} />} />
              <Route path="/ajouter" element={<AjouterStagiaire />} />
              <Route path="/statistiques" element={<Statistiques stagiaires={stagiaires} />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}
