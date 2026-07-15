const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.static('public'));

// Serve all HTML pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// PDF GENERATOR ENDPOINT
app.post('/generate-pdf', async (req, res) => {
  try {
    const { html, filename } = req.body;

    const htmlPdf = require('html-pdf-node');

    const options = {
      format: 'A4',
      margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
      printBackground: true
    };

    const file = { content: html };

    const pdfBuffer = await htmlPdf.generatePdf(file, options);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename || 'listbulb-brochure'}.pdf"`);
    res.send(pdfBuffer);

  } catch (error) {
    console.error('PDF generation error:', error);
    res.status(500).json({ error: 'PDF generation failed', details: error.message });
  }
});

// SOCIAL MEDIA IMAGE GENERATOR ENDPOINT
app.post('/generate-social', async (req, res) => {
  try {
    const { html, filename, format } = req.body;

    const htmlPdf = require('html-pdf-node');

    const formatSizes = {
      instagram: { width: 1080, height: 1080 },
      facebook: { width: 1200, height: 630 },
      linkedin: { width: 1200, height: 627 },
      twitter: { width: 1600, height: 900 },
      youtube: { width: 1280, height: 720 },
      story: { width: 1080, height: 1920 }
    };

    const size = formatSizes[format] || formatSizes.instagram;

    const options = {
      width: size.width,
      height: size.height,
      printBackground: true
    };

    const file = { content: html };
    const pdfBuffer = await htmlPdf.generatePdf(file, options);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename || 'listbulb-social'}.pdf"`);
    res.send(pdfBuffer);

  } catch (error) {
    console.error('Social media generation error:', error);
    res.status(500).json({ error: 'Generation failed', details: error.message });
  }
});

// START SERVER
app.listen(3000, () => {
  console.log('✅ ListBulb is running at http://localhost:3000');
  console.log('📄 PDF generator ready at /generate-pdf');
  console.log('📱 Social media generator ready at /generate-social');
});