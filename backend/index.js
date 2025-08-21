const express = require("express");
const cors = require("cors");
const QRCode = require("qrcode");

const app = express();
const PORT = 5000;

// allow frontend (port 3000) to call this API
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Hello, backend is working!");
});

// Generate QR for any URL
// POST /qr  { url: "https://example.com" }
app.post("/qr", async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: "url is required" });
    const dataUrl = await QRCode.toDataURL(url, { errorCorrectionLevel: "M" });
    res.json({ qr: dataUrl, url });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to generate QR" });
  }
});

// Generate a profile QR that points to your frontend page with query params
// POST /qr/profile { displayName?, bio?, socialLinks: { instagram?, linkedin?, github?, twitter?, youtube?, website? } }
app.post("/qr/profile", async (req, res) => {
  try {
    const { displayName = "", bio = "", socialLinks = {} } = req.body;

    const params = new URLSearchParams();
    if (displayName) params.set("name", displayName);
    if (bio) params.set("bio", bio);

    const fields = ["instagram", "linkedin", "github", "twitter", "youtube", "website"];
    for (const key of fields) {
      if (socialLinks[key]) params.set(key, socialLinks[key]);
    }

    // This page will be rendered by your React app
    const targetUrl = `http://localhost:3000/view?${params.toString()}`;
    const dataUrl = await QRCode.toDataURL(targetUrl, { errorCorrectionLevel: "M" });

    res.json({ qr: dataUrl, url: targetUrl });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to generate profile QR" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
