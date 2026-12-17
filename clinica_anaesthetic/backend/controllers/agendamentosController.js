import pool from "../db/connection.js";
import { usuarioLogado } from "./authController.js";

// 📋 EXIBIR AGENDAMENTOS
export const exibirAgendamentos = async (req, res) => {
  try {
    const [rows] = await pool.query("CALL exibir_agendamentos()");
    res.status(200).json(rows[0]); // ✅ Retorna apenas o primeiro conjunto de resultados
  } catch (error) {
    console.error("❌ Erro ao exibir agendamentos:", error);
    res.status(500).json({ erro: "Erro ao buscar agendamentos." });
  }
};

// ➕ CRIAR AGENDAMENTO
export const criarAgendamento = async (req, res) => {
  const {
    id_cliente,
    id_procedimento,
    id_profissional,
    id_sala,
    data_hora_agendamento,
    observacoes,
  } = req.body;

  // 🔹 Validação simples
  if (
    !id_cliente ||
    !id_procedimento ||
    !id_profissional ||
    !id_sala ||
    !data_hora_agendamento
  ) {
    return res
      .status(400)
      .json({ erro: "Todos os campos obrigatórios devem ser preenchidos." });
  }

  const usuario = usuarioLogado || "admin";

  try {
    await pool.query("CALL inserir_agendamento(?, ?, ?, ?, ?, ?, ?)", [
      id_cliente,
      id_procedimento,
      id_profissional,
      id_sala,
      data_hora_agendamento,
      observacoes || null,
      usuario,
    ]);

    res.status(201).json({ mensagem: "Agendamento criado com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao criar agendamento:", error);
    res.status(500).json({ erro: "Erro ao criar agendamento." });
  }
};

// ✏️ ATUALIZAR AGENDAMENTO
export const atualizarAgendamento = async (req, res) => {
  const { id_agendamento } = req.params;

  if (!id_agendamento) {
    return res.status(400).json({ erro: "ID do agendamento é obrigatório." });
  }

  // 🔹 Caso seja GET → Buscar dados do agendamento
  if (req.method === "GET") {
    try {
      const [rows] = await pool.query(
        "SELECT * FROM agendamentos WHERE id_agendamento = ? AND deletado = 0",
        [id_agendamento]
      );

      if (rows.length === 0)
        return res.status(404).json({ erro: "Agendamento não encontrado." });

      return res.json(rows[0]);
    } catch (error) {
      console.error("❌ Erro ao buscar agendamento:", error);
      return res.status(500).json({ erro: "Erro ao buscar agendamento." });
    }
  }

  // 🔹 Caso seja PUT → Atualizar dados
  const {
    id_cliente,
    id_procedimento,
    id_profissional,
    id_sala,
    data_hora_agendamento,
    status_agendamento,
    observacoes,
  } = req.body;

  if (
    !id_cliente ||
    !id_procedimento ||
    !id_profissional ||
    !id_sala ||
    !data_hora_agendamento
  ) {
    return res
      .status(400)
      .json({ erro: "Todos os campos obrigatórios devem ser preenchidos." });
  }

  const usuario = usuarioLogado || "admin";

  try {
    await pool.query("CALL atualizar_agendamento(?, ?, ?, ?, ?, ?, ?, ?, ?)", [
      id_agendamento,
      id_cliente,
      id_procedimento,
      id_profissional,
      id_sala,
      data_hora_agendamento,
      status_agendamento || "PENDENTE",
      observacoes || null,
      usuario,
    ]);

    res.json({ mensagem: "Agendamento atualizado com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao atualizar agendamento:", error);
    res
      .status(500)
      .json({ erro: "Erro ao atualizar agendamento.", detalhe: error.message });
  }
};

// 🗑️ EXCLUIR AGENDAMENTO (Soft Delete)
export const excluirAgendamento = async (req, res) => {
  try {
    const { id_agendamento } = req.params;

    if (!id_agendamento) {
      return res.status(400).json({ erro: "ID do agendamento é obrigatório." });
    }

    const usuario_exclusao = usuarioLogado || "admin";

    console.log(`🗑️ Excluindo agendamento: ${id_agendamento} por ${usuario_exclusao}`);

    await pool.query("CALL excluir_agendamento(?, ?)", [
      id_agendamento,
      usuario_exclusao,
    ]);

    res.json({
      mensagem: "Agendamento excluído com sucesso!",
    });
  } catch (erro) {
    console.error("❌ Erro ao excluir agendamento:", erro);
    res.status(500).json({ erro: "Erro ao excluir agendamento." });
  }
};

