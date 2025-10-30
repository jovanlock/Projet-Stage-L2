import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pie, Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement
);

export default function Statistiques({ apiUrl = "/api" }) {
  const [stagiaires, setStagiaires] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${apiUrl}/stagiaires`)
      .then((res) => {
        setStagiaires(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur lors du chargement:", err);
        setError("Impossible de charger les statistiques");
        setLoading(false);
      });
  }, [apiUrl]);

  if (loading) {
    return (
      <div>
        <h1 style={{ textAlign: "center", color: "#2563eb" }}>
          Statistiques des stagiaires
        </h1>
        <p style={{ textAlign: "center" }}>Chargement des données...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1 style={{ textAlign: "center", color: "#2563eb" }}>
          Statistiques des stagiaires
        </h1>
        <p style={{ textAlign: "center", color: "#c00" }}>{error}</p>
      </div>
    );
  }

  if (stagiaires.length === 0) {
    return (
      <div>
        <h1 style={{ textAlign: "center", color: "#2563eb" }}>
          Statistiques des stagiaires
        </h1>
        <p style={{ textAlign: "center" }}>Aucune donnée disponible</p>
      </div>
    );
  }

  // ---------------------- STATISTIQUES ----------------------

  // 1️⃣ Répartition par niveau
  const niveaux = [...new Set(stagiaires.map((s) => s.niveau))];
  const niveauCounts = niveaux.map(
    (niveau) => stagiaires.filter((s) => s.niveau === niveau).length
  );
  const niveauData = {
    labels: niveaux,
    datasets: [
      {
        label: "Stagiaires par niveau",
        data: niveauCounts,
        backgroundColor: [
          "#3b82f6",
          "#2563eb",
          "#60a5fa",
          "#93c5fd",
          "#1e40af",
        ],
      },
    ],
  };

  // 2️⃣ Nombre de stagiaires par établissement
  const etablissements = [
    ...new Set(stagiaires.map((s) => s.etablissement)),
  ];
  const etabCounts = etablissements.map(
    (e) => stagiaires.filter((s) => s.etablissement === e).length
  );
  const etabData = {
    labels: etablissements,
    datasets: [
      {
        label: "Stagiaires par établissement",
        data: etabCounts,
        backgroundColor: "#3b82f6",
      },
    ],
  };

  // 3️⃣ Stagiaires actifs vs terminés
  const today = new Date();
  const actifs = stagiaires.filter(
    (s) => new Date(s.date_fin) >= today
  ).length;
  const termines = stagiaires.length - actifs;
  const actifData = {
    labels: ["Actifs", "Terminés"],
    datasets: [
      {
        data: [actifs, termines],
        backgroundColor: ["#3b82f6", "#93c5fd"],
      },
    ],
  };

  // 4️⃣ Durée moyenne des stages
  const durees = stagiaires.map(
    (s) =>
      (new Date(s.date_fin) - new Date(s.date_debut)) / (1000 * 60 * 60 * 24)
  ); // en jours
  const moyenneDuree =
    durees.length > 0
      ? Math.round(durees.reduce((a, b) => a + b, 0) / durees.length)
      : 0;

  // 5️⃣ Évolution mensuelle des entrées
  const moisLabels = [
    "Jan", "Fév", "Mar", "Avr", "Mai", "Juin",
    "Juil", "Août", "Sep", "Oct", "Nov", "Déc",
  ];
  const moisCounts = Array(12).fill(0);
  stagiaires.forEach((s) => {
    const mois = new Date(s.date_debut).getMonth();
    moisCounts[mois]++;
  });
  const moisData = {
    labels: moisLabels,
    datasets: [
      {
        label: "Nouveaux stagiaires par mois",
        data: moisCounts,
        borderColor: "#3b82f6",
        backgroundColor: "#93c5fd",
        tension: 0.3,
      },
    ],
  };

  return (
    <div>
      <h1 style={{ textAlign: "center", color: "#2563eb" }}>
        Statistiques des stagiaires
      </h1>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "30px" }}>
        {/* Camembert par niveau */}
        <div style={{ flex: 1, minWidth: 300 }}>
          <h3>Répartition par niveau</h3>
          <Pie data={niveauData} />
        </div>

        {/* Camembert actifs vs terminés */}
        <div style={{ flex: 1, minWidth: 300 }}>
          <h3>Stagiaires actifs vs terminés</h3>
          <Pie data={actifData} />
        </div>

        {/* Bar chart par établissement */}
        <div style={{ flex: 1, minWidth: 400 }}>
          <h3>Stagiaires par établissement</h3>
          <Bar data={etabData} />
        </div>

        {/* Ligne évolution mensuelle */}
        <div style={{ flex: 1, minWidth: 500 }}>
          <h3>Nouveaux stagiaires par mois</h3>
          <Line data={moisData} />
        </div>

        {/* Durée moyenne des stages */}
        <div style={{ flex: 1, minWidth: 250, padding: "20px", border: "1px solid #dbeafe", borderRadius: "10px", textAlign: "center" }}>
          <h3>Durée moyenne des stages</h3>
          <p style={{ fontSize: "2rem", color: "#3b82f6" }}>{moyenneDuree} jours</p>
        </div>

        {/* Nombre total de stagiaires */}
        <div style={{ flex: 1, minWidth: 250, padding: "20px", border: "1px solid #dbeafe", borderRadius: "10px", textAlign: "center" }}>
          <h3>Nombre total de stagiaires</h3>
          <p style={{ fontSize: "2rem", color: "#3b82f6" }}>{stagiaires.length}</p>
        </div>
      </div>
    </div>
  );
}
