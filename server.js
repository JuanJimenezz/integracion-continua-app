const express = require("express");
const mysql = require("mysql2");

const app = express();

const connection = mysql.createConnection({
  host: "db",
  user: "root",
  password: "root",
  database: "tareasdb"
});

connection.connect((err) => {
  if (err) {
    console.log("Error de conexión:", err);
  } else {
    console.log("Conectado a MySQL");
  }
});

app.get("/", (req, res) => {
  res.send("Servidor funcionando correctamente con Docker y MySQL");
});

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});