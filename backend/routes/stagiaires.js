const express = require('express');
const router = express.Router();
const db = require('../db');

// Ajouter un stagiaire
router.post('/', (req, res) => {
    const { nom, prenom, telephone, email, etablissement, niveau, date_debut, date_fin } = req.body;
    const sql = 'INSERT INTO stagiaires (nom, prenom, telephone, email, etablissement, niveau, date_debut, date_fin) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
    db.query(sql, [nom, prenom,telephone, email, etablissement,niveau , date_debut, date_fin], (err, result) => {
        if(err) return res.status(500).json(err);
        res.json({ message: 'Stagiaire ajouté', id: result.insertId });
    });
});

// Lister tous les stagiaires
router.get('/', (req, res) => {
    db.query('SELECT * FROM stagiaires', (err, result) => {
        if(err) return res.status(500).json(err);
        res.json(result);
    });
});

// Modifier un stagiaire
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { nom, prenom, telephone, email, etablissement, niveau, date_debut, date_fin } = req.body;
    const sql = 'UPDATE stagiaires SET nom=?, prenom=?,telephone=?, email=?, etablissement=?, niveau=?, date_debut=?, date_fin=? WHERE id=?';
    db.query(sql, [nom, prenom, telephone, email, etablissement, niveau, date_debut, date_fin, id], (err) => {
        if(err) return res.status(500).json(err);
        res.json({ message: 'Stagiaire modifié' });
    });
});

// Supprimer un stagiaire
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM stagiaires WHERE id=?', [id], (err) => {
        if(err) return res.status(500).json(err);
        res.json({ message: 'Stagiaire supprimé' });
    });
});

module.exports = router;
