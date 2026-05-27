const express = require("express");
const dotenv = require("dotenv").config();

const app = express();

app.use(express.static("app/public"));
app.set("view engine", "ejs");
app.set("views", "./app/views");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const rotas = require("./app/routes/router");
app.use("/", rotas);

const porta = process.env.APP_PORT || 3000;

app.listen(porta, () => {
  console.log(`Servidor INOVA LINK ouvindo na porta ${porta}
http://localhost:${porta}`);
});
