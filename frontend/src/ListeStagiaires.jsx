import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ListeStagiaires() {
  const [stagiaires, setStagiaires] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/stagiaires")
      .then((res) => setStagiaires(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="content">
      <h1>Liste des Stagiaires</h1>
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
            </tr>
          </thead>
          <tbody>
            {stagiaires.length > 0 ? (
              stagiaires.map((s, i) => (
                <tr key={i}>
                  <td>{s.nom}</td>
                  <td>{s.prenom}</td>
                  <td>{s.telephone}</td>
                  <td>{s.email}</td>
                  <td>{s.etablissement}</td>
                  <td>{s.niveau}</td>
                  <td>{s.date_debut}</td>
                  <td>{s.date_fin}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="empty">
                  Aucun stagiaire trouvé 😔
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
