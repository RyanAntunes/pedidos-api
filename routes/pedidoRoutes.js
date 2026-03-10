const express = require("express");
const router = express.Router();
const Pedido = require("../models/Pedido");
const auth = require("../middleware/auth");

router.post("/pedido", auth, async (req, res) => {
  try {

    const body = req.body;

    const pedido = new Pedido({
      orderId: body.numeroPedido,
      value: body.valorTotal,
      creationDate: body.dataCriacao,
      items: body.items.map(item => ({
        productId: Number(item.idItem),
        quantity: item.quantidadeItem,
        price: item.valorItem
      }))
    });

    await pedido.save();

    res.status(201).json(pedido);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/pedido/list", auth, async (req, res) => {
  try {

    const pedidos = await Pedido.find();

    res.json(pedidos);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/pedido/:id", auth, async (req, res) => {
  try {

    const pedido = await Pedido.findOne({ orderId: req.params.id });

    if (!pedido) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }

    res.json(pedido);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/pedido/:id", auth, async (req, res) => {
  try {

    const pedido = await Pedido.findOneAndUpdate(
      { orderId: req.params.id },
      req.body,
      { new: true }
    );

    if (!pedido) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }

    res.json(pedido);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/pedido/:id", auth, async (req, res) => {
  try {

    const pedido = await Pedido.findOneAndDelete({
      orderId: req.params.id
    });

    if (!pedido) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }

    res.json({ message: "Pedido deletado com sucesso" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;