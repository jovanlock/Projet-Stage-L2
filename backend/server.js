const express = require('express');
const cors = require('cors');
const stagiaireRoutes = require('./routes/stagiaires');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/stagiaires', stagiaireRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serveur démarré sur http://localhost:${PORT}`));
