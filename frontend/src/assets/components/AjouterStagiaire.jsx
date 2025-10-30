import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AjouterStagiaire({ refreshStagiaires, apiUrl = "/api" }) {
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
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Ajouter le stagiaire via l'API
      await axios.post(`${apiUrl}/stagiaires`, formData);

      // Mettre à jour le state global dans App.jsx
      if (refreshStagiaires) refreshStagiaires();

      // Rediriger vers la liste des stagiaires
      navigate("/liste");
    } catch (error) {
      console.error("Erreur d'ajout :", error);
      
      // Afficher un message d'erreur approprié
      if (error.response?.status === 409) {
        setError("Cet email existe déjà dans la base de données");
      } else if (error.response?.data?.error) {
        setError(error.response.data.error);
      } else {
        setError("Erreur lors de l'ajout du stagiaire. Veuillez réessayer.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Ajouter un stagiaire</h2>
      
      {error && (
        <div style={{
          backgroundColor: '#fee',
          color: '#c00',
          padding: '10px',
          borderRadius: '5px',
          marginBottom: '15px'
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>NOM *</label>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>PRÉNOM *</label>
          <input
            type="text"
            name="prenom"
            value={formData.prenom}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>TÉLÉPHONE</label>
          <input
            type="tel"
            name="telephone"
            value={formData.telephone}
            onChange={handleChange}
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>EMAIL *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>ÉTABLISSEMENT *</label>
          <input
            type="text"
            name="etablissement"
            value={formData.etablissement}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>NIVEAU *</label>
          <select
            name="niveau"
            value={formData.niveau}
            onChange={handleChange}
            required
            disabled={loading}
          >
            <option value="">-- Sélectionner --</option>
            <option value="Licence 1">Licence 1</option>
            <option value="Licence 2">Licence 2</option>
            <option value="Licence 3">Licence 3</option>
            <option value="Master 1">Master 1</option>
            <option value="Master 2">Master 2</option>
          </select>
        </div>

        <div className="form-group">
          <label>DATE DÉBUT *</label>
          <input
            type="date"
            name="date_debut"
            value={formData.date_debut}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>DATE FIN *</label>
          <input
            type="date"
            name="date_fin"
            value={formData.date_fin}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Ajout en cours..." : "Ajouter"}
          </button>
          <button
            type="button"
            className="cancel-btn"
            onClick={() => navigate("/liste")}
            disabled={loading}
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}
