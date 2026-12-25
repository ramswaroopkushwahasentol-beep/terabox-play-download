
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// API information
app.get("/api", (req, res) => {
  res.json({
    status: true,
    name: "TeraBox Downloader",
    version: "1.0.0",
    features: [
      "Public Share Link Validation",
      "Video Player Interface",
      "Download Interface"
    ]
  });
});

// Public TeraBox link validation
app.get("/api/resolve", async (req, res) => {
  const url = req.query.url;

  if (!url) {
    return res.status(400).json({
      status: false,
      message: "TeraBox link is required"
    });
  }

  let parsed;

  try {
    parsed = new URL(url);
  } catch {
    return res.status(400).json({
      status: false,
      message: "Invalid URL"
    });
  }

  const allowedHosts = [
    "1024terabox.com",
    "www.1024terabox.com",
    "terabox.com",
    "www.terabox.com"
  ];

  if (
    !allowedHosts.includes(parsed.hostname) ||
    !parsed.pathname.startsWith("/s/")
  ) {
    return res.status(400).json({
      status: false,
      message: "Invalid public TeraBox share link"
    });
  }

  return res.status(501).json({
    status: false,
    message: "Video resolver is not configured yet.",
    shareUrl: url
  });
});

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    server: "Running"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("TeraBox Downloader running on port " + PORT);
});
