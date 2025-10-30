const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET - Récupérer tous les stagiaires
router.get('/', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM stagiaires ORDER BY created_at DESC'
        );
        res.json(result.rows);
    } catch (err) {
        console.error('Erreur lors de la récupération:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// GET - Récupérer un stagiaire par ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            'SELECT * FROM stagiaires WHERE id = $1',
            [id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Stagiaire non trouvé' });
        }
        
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Erreur:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// POST - Ajouter un nouveau stagiaire
router.post('/', async (req, res) => {
    try {
        const { nom, prenom, telephone, email, etablissement, niveau, date_debut, date_fin } = req.body;
        
        // Validation basique
        if (!nom || !prenom || !email || !etablissement || !niveau || !date_debut || !date_fin) {
            return res.status(400).json({ error: 'Tous les champs sont requis' });
        }
        
        const result = await pool.query(
            `INSERT INTO stagiaires (nom, prenom, telephone, email, etablissement, niveau, date_debut, date_fin)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
             RETURNING *`,
            [nom, prenom, telephone, email, etablissement, niveau, date_debut, date_fin]
        );
        
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Erreur lors de l\'ajout:', err);
        if (err.code === '23505') { // Violation de contrainte unique (email)
            return res.status(409).json({ error: 'Cet email existe déjà' });
        }
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// PUT - Mettre à jour un stagiaire
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nom, prenom, telephone, email, etablissement, niveau, date_debut, date_fin } = req.body;
        
        const result = await pool.query(
            `UPDATE stagiaires 
             SET nom = $1, prenom = $2, telephone = $3, email = $4, 
                 etablissement = $5, niveau = $6, date_debut = $7, date_fin = $8
             WHERE id = $9
             RETURNING *`,
            [nom, prenom, telephone, email, etablissement, niveau, date_debut, date_fin, id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Stagiaire non trouvé' });
        }
        
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Erreur lors de la mise à jour:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// DELETE - Supprimer un stagiaire
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            'DELETE FROM stagiaires WHERE id = $1 RETURNING *',
            [id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Stagiaire non trouvé' });
        }
        
        res.json({ message: 'Stagiaire supprimé avec succès' });
    } catch (err) {
        console.error('Erreur lors de la suppression:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// GET - Statistiques
router.get('/stats/overview', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM stats_stagiaires');
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Erreur:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

module.exports = router;
