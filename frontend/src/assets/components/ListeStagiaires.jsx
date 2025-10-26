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
      <h1>Liste des stagiaires</h1>

      {stagiaires.length === 0 ? (
        <p className="empty">Aucun stagiaire trouvé.</p>
      ) : (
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
              {stagiaires.map((s) => (
                <tr key={s.id || s._id}>
                  <td>{s.nom}</td>
                  <td>{s.prenom}</td>
                  <td>{s.telephone}</td>
                  <td>{s.email}</td>
                  <td>{s.etablissement}</td>
                  <td>{s.niveau}</td>
                  <td>{s.date_debut}</td>
                  <td>{s.date_fin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
