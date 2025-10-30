-- Création de la table stagiaires
CREATE TABLE IF NOT EXISTS stagiaires (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    telephone VARCHAR(20),
    email VARCHAR(150) UNIQUE NOT NULL,
    etablissement VARCHAR(200) NOT NULL,
    niveau VARCHAR(50) NOT NULL,
    date_debut DATE NOT NULL,
    date_fin DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour améliorer les performances
CREATE INDEX idx_stagiaires_email ON stagiaires(email);
CREATE INDEX idx_stagiaires_dates ON stagiaires(date_debut, date_fin);
CREATE INDEX idx_stagiaires_etablissement ON stagiaires(etablissement);

-- Données de test
INSERT INTO stagiaires (nom, prenom, telephone, email, etablissement, niveau, date_debut, date_fin) VALUES
('Rakoto', 'Jean', '0341234567', 'jean.rakoto@example.com', 'Université d''Antananarivo', 'Licence 3', '2024-09-01', '2025-01-31'),
('Ravelo', 'Marie', '0347654321', 'marie.ravelo@example.com', 'ESTI', 'Master 1', '2024-10-01', '2025-03-31'),
('Andria', 'Paul', '0349876543', 'paul.andria@example.com', 'ISI', 'Licence 2', '2024-11-01', '2025-05-31'),
('Rabe', 'Sophie', '0345551234', 'sophie.rabe@example.com', 'EMIT', 'Master 2', '2024-08-15', '2025-02-15'),
('Rabary', 'Luc', '0346667890', 'luc.rabary@example.com', 'Université d''Antananarivo', 'Licence 3', '2024-09-15', '2025-04-15')
ON CONFLICT (email) DO NOTHING;

-- Fonction pour mettre à jour automatiquement updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger pour updated_at
CREATE TRIGGER update_stagiaires_updated_at BEFORE UPDATE ON stagiaires
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Vue pour les statistiques rapides
CREATE OR REPLACE VIEW stats_stagiaires AS
SELECT 
    COUNT(*) as total,
    COUNT(*) FILTER (WHERE date_fin >= CURRENT_DATE) as actifs,
    COUNT(*) FILTER (WHERE date_fin < CURRENT_DATE) as termines,
    COUNT(DISTINCT etablissement) as nb_etablissements,
    COUNT(DISTINCT niveau) as nb_niveaux
FROM stagiaires;
