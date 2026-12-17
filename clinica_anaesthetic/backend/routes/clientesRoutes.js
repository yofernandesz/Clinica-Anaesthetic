import express from "express";
import {
  exibirClientes,
  criarCliente,
  atualizarCliente,
  excluirCliente,
} from "../controllers/clientesController.js";

const router = express.Router();

router.get("/listar", exibirClientes);
router.post("/criar", criarCliente);
router
  .route("/atualizar/:id_cliente")
  .get(atualizarCliente)
  .put(atualizarCliente);
router.delete("/excluir/:id_cliente", excluirCliente);

export default router;
