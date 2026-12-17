import pool from "../db/connection.js";
import { usuarioLogado } from "./authController.js";

// 📋 EXIBIR PROFISSIONAIS
export const exibirProfissionais = async (req, res) => {
  try {
    const [rows] = await pool.query("CALL exibir_profissionais()");
    res.status(200).json(rows[0]); // ✅ Retorna apenas a primeira tabela de resultados
  } catch (error) {
    console.error("❌ Erro ao exibir profissionais:", error);
    res.status(500).json({ erro: "Erro ao buscar profissionais." });
  }
};

// ➕ CRIAR PROFISSIONAL
export const criarProfissional = async (req, res) => {
  const { nome, crm, especialidade, email, telefone } = req.body;

  // 🔹 Validação simples
  if (!nome || !crm || !especialidade || !email || !telefone) {
    return res
      .status(400)
      .json({ erro: "Todos os campos são obrigatórios para criar o profissional." });
  }

  try {
    await pool.query("CALL inserir_profissional(?, ?, ?, ?, ?)", [
      nome,
      crm,
      especialidade,
      email,
      telefone,
    ]);

    res.status(201).json({ mensagem: "Profissional criado com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao criar profissional:", error);
    res.status(500).json({ erro: "Erro ao criar profissional." });
  }
};

// ✏️ ATUALIZAR PROFISSIONAL
export const atualizarProfissional = async (req, res) => {
  const { id_profissional } = req.params;

  if (!id_profissional) {
    return res.status(400).json({ erro: "ID do profissional é obrigatório." });
  }

  // 🔹 Caso seja GET → Buscar dados do profissional para preencher o formulário
  if (req.method === "GET") {
    try {
      const [rows] = await pool.query(
        "SELECT * FROM profissionais WHERE id_profissional = ? AND deletado = 0",
        [id_profissional]
      );

      if (rows.length === 0) {
        return res.status(404).json({ erro: "Profissional não encontrado." });
      }

      return res.json(rows[0]);
    } catch (error) {
      console.error("❌ Erro ao buscar profissional:", error);
      return res.status(500).json({ erro: "Erro ao buscar profissional." });
    }
  }

  // 🔹 Caso seja PUT → Atualiza o profissional
  const { nome, crm, especialidade, email, telefone } = req.body;

  if (!nome || !crm || !especialidade || !email || !telefone) {
    return res.status(400).json({ erro: "Todos os campos são obrigatórios." });
  }

  try {
    await pool.query("CALL atualizar_profissional(?, ?, ?, ?, ?, ?)", [
      id_profissional,
      nome,
      crm,
      especialidade,
      email,
      telefone,
    ]);

    res.json({ mensagem: "Profissional atualizado com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao atualizar profissional:", error);
    res.status(500).json({ erro: "Erro ao atualizar profissional.", detalhe: error.message });
  }
};

// 🗑️ EXCLUIR PROFISSIONAL (Soft Delete)
export const excluirProfissional = async (req, res) => {
  try {
    const { id_profissional } = req.params;

    if (!id_profissional) {
      return res.status(400).json({ erro: "ID do profissional é obrigatório." });
    }

    const usuario_exclusao = usuarioLogado || "admin";

    console.log(`🗑️ Excluindo profissional: ${id_profissional} por ${usuario_exclusao}`);

    await pool.query("CALL excluir_profissional(?, ?)", [id_profissional, usuario_exclusao]);

    res.json({ mensagem: "Profissional excluído com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao excluir profissional:", error);
    res.status(500).json({ erro: "Erro ao excluir profissional." });
  }
};
