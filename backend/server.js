const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 3001;

app.use(cors());

// Path to the shared pdfs directory (located one level up from the backend folder)
const pdfsDir = path.join(__dirname, '..', 'pdfs');

// API endpoint to get list of PDFs
app.get('/api/pdfs', (req, res) => {
    fs.readdir(pdfsDir, (err, files) => {
        if (err) {
            console.error('Error reading pdf directory:', err);
            return res.status(500).json({ error: 'Failed to read directory' });
        }

        // Filter out only PDF files
        const pdfFiles = files.filter(file => file.toLowerCase().endsWith('.pdf'));
        res.json({ files: pdfFiles });
    });
});

// Serve the pdfs folder statically so frontend can access the files
app.use('/pdfs', express.static(pdfsDir));

app.listen(port, () => {
    console.log(`Backend server listening at http://localhost:${port}`);
});
