import express from "express";
import {
  exibirSalas,
  criarSala,
  atualizarSala,
  excluirSala,
} from "../controllers/salasController.js";

const router = express.Router();

router.get("/listar", exibirSalas);
router.post("/criar", criarSala);
router
  .route("/atualizar/:id_sala")
  .get(atualizarSala)
  .put(atualizarSala);
router.delete("/excluir/:id_sala", excluirSala);

export default router;
