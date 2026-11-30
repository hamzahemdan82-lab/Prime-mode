const express = require('express');
const path = require('path');
const app = express();

// 1. الصفحة الرئيسية = واجهة Prime Mode
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// 2. البروكسي
app.get('/proxy', async (req, res) => {
  const target = req.query.url;
  if (!target) return res.status(400).send('Missing url param - use /proxy?url=YOUR_URL');

  try {
    const response = await fetch(target, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36',
        'Accept': '*/*',
        'Accept-Language': 'en-US,en;q=0.9'
      }
    });

    const contentType = response.headers.get('content-type') || '';
    res.set('Content-Type', contentType);
    // عشان المواقع اللي فيها iframe تشتغل
    res.removeHeader('X-Frame-Options');

    const buffer = Buffer.from(await response.arrayBuffer());
    res.send(buffer);
  } catch (e) {
    res.status(500).send('Proxy Error: ' + e.message);
  }
});

module.exports = app;

// للتشغيل على الكمبيوتر لوحده
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log('Running on ' + PORT));
}