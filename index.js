const fs = require('fs');
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Cargar frases desde quotes.json
let quotes = JSON.parse(fs.readFileSync('quotes.json', 'utf-8'));

// GET → todas las frases
app.get('/random/quotes', (req, res) => {
    res.json(quotes);
});

// GET → frase aleatoria
app.get('/random/quotes/random', (req, res) => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    res.json({ quote: quotes[randomIndex] });
});

// POST → agregar nueva frase
app.post('/random/quotes', (req, res) => {
    const { quote } = req.body;
    if(!quote) {
        return res.status(400).json({ error: "Debes enviar la frase" });
    }
    quotes.push(quote);
    fs.writeFileSync('quotes.json', JSON.stringify(quotes, null, 2));
    res.status(201).json({ message: "Frase agregada", quotes });
});

// Servidor escuchando
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
