const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: true,
    message: "TeraBox API is running"
  });
});

app.get("/api", (req, res) => {
  res.json({
    status: true,
    message: "TeraBox API Server"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
