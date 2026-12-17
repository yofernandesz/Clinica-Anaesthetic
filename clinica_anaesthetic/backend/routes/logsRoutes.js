import express from "express";
import { exibirLogAgendamentos } from "../controllers/logsController.js";

const router = express.Router();

router.get("/agendamentos", exibirLogAgendamentos);

export default router;
