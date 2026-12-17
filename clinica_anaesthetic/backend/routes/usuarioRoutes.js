import express from "express";
import { exibirUsuarios, atualizarTipoUsuario, desbloquearUsuario, trocarSenha } from "../controllers/usuarioController.js";

const router = express.Router();

router.get("/listar", exibirUsuarios);
router.post("/atualizar-tipo", atualizarTipoUsuario);
router.post("/desbloquear", desbloquearUsuario);
router.put("/trocar-senha", trocarSenha);

export default router;
