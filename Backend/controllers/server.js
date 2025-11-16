const express = require('express');
const fs = require('fs');
const path = require('path');
const handlebars = require('handlebars');
const puppeteer = require('puppeteer');

const app = express();
const PORT = 3000;

// Sample receipt data (you can make this dynamic)
const data = {
  customer: 'John Doe',
  date: new Date().toLocaleDateString(),
  books: [
    { title: 'The Alchemist', author: 'Paulo Coelho', quantity: 1, price: 350, total: 350 },
    { title: 'Atomic Habits', author: 'James Clear', quantity: 1, price: 450, total: 450 }
  ]
};
data.totalAmount = data.books.reduce((acc, b) => acc + b.total, 0);

// Generate PDF from HTML template
app.get('/generate-receipt', async (req, res) => {
  const templateHtml = fs.readFileSync(path.join(__dirname, 'templates', 'receipt.hbs'), 'utf8');
  const template = handlebars.compile(templateHtml);
  const html = template(data);

  // Save HTML version
  fs.writeFileSync('receipts/receipt.html', html);

  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });

  const pdfPath = path.join(__dirname, 'receipts', 'receipt.pdf');
  await page.pdf({ path: pdfPath, format: 'A4' });

  await browser.close();

  res.download(pdfPath, 'receipt.pdf');
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
