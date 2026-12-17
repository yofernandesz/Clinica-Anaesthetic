import pool from "../db/connection.js";
import { usuarioLogado } from "./authController.js";

// 📋 EXIBIR SALAS
export const exibirSalas = async (req, res) => {
  try {
    const [rows] = await pool.query("CALL exibir_salas()");
    res.status(200).json(rows[0]); // ✅ Retorna apenas a primeira tabela de resultados
  } catch (error) {
    console.error("❌ Erro ao exibir salas:", error);
    res.status(500).json({ erro: "Erro ao buscar salas." });
  }
};

// ➕ CRIAR SALA
export const criarSala = async (req, res) => {
  const { identifica_sala, observacao, disponivel } = req.body;

  // 🔹 Validação simples
  if (!identifica_sala || disponivel === undefined) {
    return res
      .status(400)
      .json({ erro: "Os campos identificação e disponibilidade são obrigatórios." });
  }

  try {
    await pool.query("CALL inserir_sala(?, ?, ?)", [
      identifica_sala,
      observacao || "",
      disponivel,
    ]);

    res.status(201).json({ mensagem: "Sala criada com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao criar sala:", error);
    res.status(500).json({ erro: "Erro ao criar sala." });
  }
};

// ✏️ ATUALIZAR SALA
export const atualizarSala = async (req, res) => {
  const { id_sala } = req.params;

  if (!id_sala) {
    return res.status(400).json({ erro: "ID da sala é obrigatório." });
  }

  // 🔹 Caso seja GET → Buscar dados da sala para preencher o formulário
  if (req.method === "GET") {
    try {
      const [rows] = await pool.query(
        "SELECT * FROM sala_cirurgica WHERE id_sala = ? AND deletado = 0",
        [id_sala]
      );

      if (rows.length === 0) {
        return res.status(404).json({ erro: "Sala não encontrada." });
      }

      return res.json(rows[0]);
    } catch (error) {
      console.error("❌ Erro ao buscar sala:", error);
      return res.status(500).json({ erro: "Erro ao buscar sala." });
    }
  }

  // 🔹 Caso seja PUT → Atualiza a sala
  const { identifica_sala, observacao, disponivel } = req.body;

  if (!identifica_sala || disponivel === undefined) {
    return res.status(400).json({ erro: "Os campos identificação e disponibilidade são obrigatórios." });
  }

  try {
    await pool.query("CALL atualizar_sala(?, ?, ?, ?)", [
      id_sala,
      identifica_sala,
      observacao || "",
      disponivel,
    ]);

    res.json({ mensagem: "Sala atualizada com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao atualizar sala:", error);
    res.status(500).json({ erro: "Erro ao atualizar sala.", detalhe: error.message });
  }
};

// 🗑️ EXCLUIR SALA (Soft Delete)
export const excluirSala = async (req, res) => {
  try {
    const { id_sala } = req.params;

    if (!id_sala) {
      return res.status(400).json({ erro: "ID da sala é obrigatório." });
    }

    const usuario_exclusao = usuarioLogado || "admin";

    console.log(`🗑️ Excluindo sala: ${id_sala} por ${usuario_exclusao}`);

    await pool.query("CALL excluir_sala(?, ?)", [id_sala, usuario_exclusao]);

    res.json({ mensagem: "Sala excluída com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao excluir sala:", error);
    res.status(500).json({ erro: "Erro ao excluir sala." });
  }
};
