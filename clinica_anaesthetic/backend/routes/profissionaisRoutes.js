import express from "express";
import {
  exibirProfissionais,
  criarProfissional,
  atualizarProfissional,
  excluirProfissional,
} from "../controllers/profissionaisController.js";

const router = express.Router();

router.get("/listar", exibirProfissionais);
router.post("/criar", criarProfissional);
router
  .route("/atualizar/:id_profissional")
  .get(atualizarProfissional)
  .put(atualizarProfissional);
router.delete("/excluir/:id_profissional", excluirProfissional);

export default router;
