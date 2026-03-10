const jwt = require("jsonwebtoken");

function auth(req, res, next) {

  const token = req.headers["authorization"];

  if (!token) {
    return res.status(401).json({ message: "Token não fornecido" });
  }

  try {

    const decoded = jwt.verify(token, "segredo");

    req.user = decoded;

    next();

  } catch (error) {

    return res.status(401).json({ message: "Token inválido" });

  }

}

module.exports = auth;