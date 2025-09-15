const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.get('api/blog', (req, res) => {
    res.json({ mensaje: 'Blog' });
});

app.get('api/guide-south-korea', (req, res) => {
    res.json({ mensaje: 'Guía de viaje de 10 días a Corea del Sur' });
});

app.get('api/guide-japan', (req, res) => {
    res.json({ mensaje: 'Guía de viaje de 2 semanas a Japón' });
});

// Iniciar servidor
app.listen(3000, () => {
    console.log('Servidor backend en http://localhost:3000');
});