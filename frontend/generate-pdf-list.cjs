const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const pdfsDir = path.join(publicDir, 'pdfs');
const outputFile = path.join(publicDir, 'pdf-list.json');

// Ensure public directories exist
if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
}
if (!fs.existsSync(pdfsDir)) {
    fs.mkdirSync(pdfsDir);
}

try {
    const files = fs.readdirSync(pdfsDir);
    const pdfFiles = files.filter(file => file.toLowerCase().endsWith('.pdf'));

    fs.writeFileSync(outputFile, JSON.stringify({ files: pdfFiles }, null, 2));
    console.log(`Successfully generated static list of ${pdfFiles.length} PDFs.`);
} catch (error) {
    console.error('Error generating PDF list:', error);
    // Write empty array on fail so build doesn't break entirely if directory is empty/missing
    fs.writeFileSync(outputFile, JSON.stringify({ files: [] }, null, 2));
}
