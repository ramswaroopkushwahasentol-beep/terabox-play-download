
const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: true,
    message: "TeraBox Download & Play API",
    endpoints: {
      resolve: "/api/resolve?url=TERABOX_LINK"
    }
  });
});

app.get("/api/resolve", async (req, res) => {
  const url = req.query.url;

  if (!url) {
    return res.status(400).json({
      status: false,
      message: "TeraBox URL is required"
    });
  }

  if (!/^https?:\/\/(www\.)?(1024terabox|terabox)\.com\/s\//i.test(url)) {
    return res.status(400).json({
      status: false,
      message: "Invalid TeraBox public share link"
    });
  }

  res.status(501).json({
    status: false,
    message: "Resolver not configured yet",
    shareUrl: url
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("API running on port " + PORT);
});
