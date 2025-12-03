const express = require("express");
const app = express();

// Port környezeti változóból vagy 8080 (követelmény példája miatt)
const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
  res.send("Hello DevOps! 🚀 Ez egy egyszerű beadandó alkalmazás.");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});