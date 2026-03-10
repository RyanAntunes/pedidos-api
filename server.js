const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const pedidoRoutes = require("./routes/pedidoRoutes");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://localhost:27017/pedidos");

app.post("/login", (req, res) => {

  const { user, password } = req.body;

  if (user === "admin" && password === "123") {

    const token = jwt.sign(
      { user: user },
      "segredo",
      { expiresIn: "1h" }
    );

    return res.json({ token });

  }

  res.status(401).json({ message: "Credenciais inválidas" });

});

app.use("/", pedidoRoutes);

app.listen(3000, () => {
  console.log("API rodando em http://localhost:3000");
});