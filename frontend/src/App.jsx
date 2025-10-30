import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Menu, Home, User, PlusCircle, BarChart2 } from "lucide-react";
import axios from "axios";

import ListeStagiaires from "./assets/components/ListeStagiaires";
import AjouterStagiaire from "./assets/components/AjouterStagiaire";
import Statistiques from "./assets/components/Statistiques";

// Configuration de l'URL de base pour l'API
// En développement local : utiliser http://localhost:5000
// En production Docker : utiliser /api (NGINX fera le proxy)
const API_URL = process.env.REACT_APP_API_URL || "/api";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stagiaires, setStagiaires] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fonction pour récupérer les stagiaires depuis l'API
  const fetchStagiaires = () => {
    setLoading(true);
    axios
      .get(`${API_URL}/stagiaires`)
      .then((res) => {
        setStagiaires(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur lors du chargement :", err);
        setLoading(false);
      });
  };

  // Fetch initial
  useEffect(() => {
    fetchStagiaires();
  }, []);

  return (
    <Router>
      <div className="app">
        {/* === Sidebar === */}
        <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
          <div className="sidebar-header">
            <h2>Menu</h2>
            <button className="close-btn" onClick={() => setSidebarOpen(false)}>
              ×
            </button>
          </div>
          <nav className="nav-links">
            <Link to="/" onClick={() => setSidebarOpen(false)}>
              <Home size={20} /> Tableau de bord
            </Link>
            <Link to="/liste" onClick={() => setSidebarOpen(false)}>
              <User size={20} /> Stagiaires
            </Link>
            <Link to="/ajouter" onClick={() => setSidebarOpen(false)}>
              <PlusCircle size={20} /> Ajouter stagiaire
            </Link>
            <Link to="/statistiques" onClick={() => setSidebarOpen(false)}>
              <BarChart2 size={20} /> Statistiques
            </Link>
          </nav>
        </aside>

        {/* === Overlay === */}
        {sidebarOpen && <div className="overlay" onClick={() => setSidebarOpen(false)}></div>}

        {/* === Contenu principal === */}
        <main className="main">
          <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {!sidebarOpen && <Menu size={28} />}
          </button>

          <div className="content1">
            <Routes>
              {/* Dashboard */}
              <Route
                path="/"
                element={
                  <div className="dashboard">
                    <section className="dashboard-hero">
                      <div className="hero-text">
                        <h1>Bienvenue sur le tableau de bord</h1>
                        <p>
                          Gérez vos stagiaires, suivez leurs progrès et consultez
                          les statistiques de votre entreprise en toute simplicité.
                        </p>
                        <div className="hero-buttons">
                          <Link to="/liste" className="btn-primary">
                            Voir les stagiaires
                          </Link>
                          <Link to="/ajouter" className="btn-secondary">
                            Ajouter un stagiaire
                          </Link>
                        </div>
                      </div>
                    </section>

                    <section className="dashboard-cards">
                      <div className="card">
                        <h3>Stagiaires inscrits</h3>
                        <p>{loading ? "Chargement..." : stagiaires.length}</p>
                      </div>

                      <div className="card">
                        <h3>Stagiaires actifs</h3>
                        <p>{stagiaires.filter(s => new Date(s.date_fin) >= new Date()).length}</p>
                      </div>

                      <div className="card">
                        <h3>Stagiaires terminés</h3>
                        <p>{stagiaires.filter(s => new Date(s.date_fin) < new Date()).length}</p>
                      </div>
                    </section>
                  </div>
                }
              />

              {/* Liste des stagiaires */}
              <Route
                path="/liste"
                element={<ListeStagiaires stagiaires={stagiaires} apiUrl={API_URL} />}
              />

              {/* Ajouter stagiaire */}
              <Route
                path="/ajouter"
                element={<AjouterStagiaire refreshStagiaires={fetchStagiaires} apiUrl={API_URL} />}
              />

              {/* Statistiques */}
              <Route
                path="/statistiques"
                element={<Statistiques stagiaires={stagiaires} apiUrl={API_URL} />}
              />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}
