CREATE TABLE IF NOT EXISTS stagiaires (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(50),
    prenom VARCHAR(50),
    telephone VARCHAR(20),
    email VARCHAR(100),
    etablissement VARCHAR(100),
    niveau varchar(50),
    date_debut DATE,
    date_fin DATE
);
