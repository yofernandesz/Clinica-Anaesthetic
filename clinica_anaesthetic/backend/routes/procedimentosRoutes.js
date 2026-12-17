import express from "express";
import {
  exibirProcedimentos,
  criarProcedimento,
  atualizarProcedimento,
  excluirProcedimento
} from "../controllers/procedimentosController.js";

const router = express.Router();

router.get("/listar", exibirProcedimentos);
router.post("/criar", criarProcedimento);
router
  .route("/atualizar/:id_procedimento")
  .get(atualizarProcedimento) // buscar dados do procedimento
  .put(atualizarProcedimento); // salvar edição
router.delete("/excluir/:id_procedimento", excluirProcedimento);

export default router;
