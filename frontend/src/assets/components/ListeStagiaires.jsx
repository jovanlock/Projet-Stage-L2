import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ListeStagiaires({ apiUrl = "/api" }) {
  const [stagiaires, setStagiaires] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${apiUrl}/stagiaires`)
      .then((res) => {
        setStagiaires(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur lors du chargement:", err);
        setError("Impossible de charger les stagiaires");
        setLoading(false);
      });
  }, [apiUrl]);

  // Fonction pour formater les dates
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR');
  };

  // Fonction pour déterminer si un stage est actif
  const isActive = (dateFin) => {
    return new Date(dateFin) >= new Date();
  };

  if (loading) {
    return (
      <div className="content">
        <h1>Liste des stagiaires</h1>
        <p className="loading">Chargement des données...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="content">
        <h1>Liste des stagiaires</h1>
        <p className="error">{error}</p>
      </div>
    );
  }

  return (
    <div className="content">
      <h1>Liste des stagiaires</h1>

      {stagiaires.length === 0 ? (
        <p className="empty">Aucun stagiaire trouvé.</p>
      ) : (
        <>
          <p style={{ marginBottom: '15px', color: '#666' }}>
            Total : {stagiaires.length} stagiaire{stagiaires.length > 1 ? 's' : ''}
          </p>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Prénom</th>
                  <th>Téléphone</th>
                  <th>Email</th>
                  <th>Établissement</th>
                  <th>Niveau</th>
                  <th>Date début</th>
                  <th>Date fin</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {stagiaires.map((s) => (
                  <tr key={s.id}>
                    <td>{s.nom}</td>
                    <td>{s.prenom}</td>
                    <td>{s.telephone || '-'}</td>
                    <td>{s.email}</td>
                    <td>{s.etablissement}</td>
                    <td>{s.niveau}</td>
                    <td>{formatDate(s.date_debut)}</td>
                    <td>{formatDate(s.date_fin)}</td>
                    <td>
                      <span 
                        style={{
                          padding: '3px 8px',
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: 'bold',
                          backgroundColor: isActive(s.date_fin) ? '#d1fae5' : '#fee2e2',
                          color: isActive(s.date_fin) ? '#065f46' : '#991b1b'
                        }}
                      >
                        {isActive(s.date_fin) ? 'Actif' : 'Terminé'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
