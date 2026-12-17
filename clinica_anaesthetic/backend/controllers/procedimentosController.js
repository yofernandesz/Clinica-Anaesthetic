import pool from "../db/connection.js";
import { usuarioLogado } from "./authController.js";

// 📋 EXIBIR PROCEDIMENTOS
export const exibirProcedimentos = async (req, res) => {
  try {
    const [rows] = await pool.query("CALL exibir_procedimentos()");
    res.status(200).json(rows[0]); // retorna apenas os dados da primeira tabela
  } catch (error) {
    console.error("❌ Erro ao exibir procedimentos:", error);
    res.status(500).json({ erro: "Erro ao buscar procedimentos." });
  }
};

// ➕ CRIAR PROCEDIMENTO
export const criarProcedimento = async (req, res) => {
  const { nome_procedimento, descricao, duracao_min, valor } = req.body;

  // validação simples
  if (!nome_procedimento || !descricao || !duracao_min || !valor) {
    return res
      .status(400)
      .json({ erro: "Todos os campos são obrigatórios para criar o procedimento." });
  }

  try {
    await pool.query(
      "CALL inserir_procedimento(?, ?, ?, ?)",
      [nome_procedimento, descricao, duracao_min, valor]
    );

    res.status(201).json({ mensagem: "Procedimento criado com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao criar procedimento:", error);
    res.status(500).json({ erro: "Erro ao criar procedimento." });
  }
};

// ✏️ ATUALIZAR PROCEDIMENTO
export const atualizarProcedimento = async (req, res) => {
  const { id_procedimento } = req.params;

  if (!id_procedimento) {
    return res.status(400).json({ erro: "ID do procedimento é obrigatório." });
  }

  // 🔹 Se for GET → apenas busca o procedimento e retorna
  if (req.method === "GET") {
    try {
      const [rows] = await pool.query(
        "SELECT * FROM procedimentos WHERE id_procedimento = ? AND deletado = 0",
        [id_procedimento]
      );

      if (rows.length === 0) {
        return res.status(404).json({ erro: "Procedimento não encontrado." });
      }

      return res.json(rows[0]); // ✅ retorna dados para preencher o formulário
    } catch (error) {
      console.error("❌ Erro ao buscar procedimento:", error);
      return res.status(500).json({ erro: "Erro ao buscar procedimento." });
    }
  }

  // 🔹 Se for PUT → atualiza o procedimento
  const { nome_procedimento, descricao, duracao_min, valor } = req.body;

  if (!nome_procedimento || !descricao || !duracao_min || !valor) {
    return res.status(400).json({ erro: "Todos os campos são obrigatórios." });
  }

  try {
    await pool.query("CALL atualizar_procedimento(?, ?, ?, ?, ?)", [
      id_procedimento,
      nome_procedimento,
      descricao,
      duracao_min,
      valor,
    ]);

    res.json({ mensagem: "Procedimento atualizado com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao atualizar procedimento:", error);
    res.status(500).json({ erro: "Erro ao atualizar procedimento.", detalhe: error.message });
  }
};

// 🗑️ EXCLUIR PROCEDIMENTO (Soft Delete)
export const excluirProcedimento = async (req, res) => {
  try {
    const { id_procedimento } = req.params;

    if (!id_procedimento) {
      return res.status(400).json({ erro: "ID do procedimento é obrigatório." });
    }

    const usuario_exclusao = usuarioLogado || "admin";

    console.log(`🗑️ Excluindo procedimento: ${id_procedimento} por ${usuario_exclusao}`);

    await pool.query("CALL excluir_procedimento(?, ?)", [id_procedimento, usuario_exclusao]);

    res.json({
      mensagem: "Procedimento excluído com sucesso!",
    });
  } catch (erro) {
    console.error("❌ Erro ao excluir procedimento:", erro);
    res.status(500).json({ erro: "Erro ao excluir procedimento." });
  }
};
