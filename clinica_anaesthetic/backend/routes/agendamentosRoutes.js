import express from "express";
import {
  exibirAgendamentos,
  criarAgendamento,
  atualizarAgendamento,
  excluirAgendamento,
} from "../controllers/agendamentosController.js";

const router = express.Router();

router.get("/listar", exibirAgendamentos);
router.post("/criar", criarAgendamento);
router
  .route("/atualizar/:id_agendamento")
  .get(atualizarAgendamento)
  .put(atualizarAgendamento);
router.delete("/excluir/:id_agendamento", excluirAgendamento);

export default router;
