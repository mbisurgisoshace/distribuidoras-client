const path = require("path");
const http = require("http");
const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;
const PUBLIC_FOLDER = path.join(__dirname, 'dist')

app.use(express.static(path.join(__dirname, "/dist")));

// app.get("/", (req, res) => {
//     res.sendFile(__dirname, "/dist/index.html");
//   });

  app.get("/*", (req, res) => {
    res.sendFile(__dirname, "/dist/index.html");
  });

  app.listen(PORT, () => {
    console.log("App listening on PORT " + PORT);
  });