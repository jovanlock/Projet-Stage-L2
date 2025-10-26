import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AjouterStagiaire({ refreshStagiaires }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    email: "",
    etablissement: "",
    niveau: "",
    date_debut: "",
    date_fin: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Ajouter le stagiaire via l'API
      await axios.post("http://localhost:5000/api/stagiaires", formData);

      // Mettre à jour le state global dans App.jsx
      if (refreshStagiaires) refreshStagiaires();

      // Rediriger vers la liste des stagiaires
      navigate("/liste");
    } catch (error) {
      console.error("Erreur d’ajout :", error);
    }
  };

  return (
    <div className="form-container">
      <h2>Ajouter un stagiaire</h2>
      <form onSubmit={handleSubmit}>
        {Object.keys(formData).map((key) => (
          <div className="form-group" key={key}>
            <label>{key.replace("_", " ").toUpperCase()}</label>
            <input
              type={key.includes("date") ? "date" : "text"}
              name={key}
              value={formData[key]}
              onChange={handleChange}
              required
            />
          </div>
        ))}

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            Ajouter
          </button>
          <button
            type="button"
            className="cancel-btn"
            onClick={() => navigate("/liste")}
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}
