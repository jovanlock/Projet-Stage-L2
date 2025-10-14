import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AjouterStagiaire() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    email: "",
    etablissement: "",
    niveau:"",
    date_debut: "",
    date_fin: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:5000/api/stagiaires", formData)
      .then(() => navigate("/liste"))
      .catch((err) => console.error(err));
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
          <button type="button" className="cancel-btn" onClick={() => navigate("/liste")}>
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}
