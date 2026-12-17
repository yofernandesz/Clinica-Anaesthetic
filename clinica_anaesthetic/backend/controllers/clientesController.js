import pool from "../db/connection.js";
import { usuarioLogado } from "./authController.js";

// 📋 EXIBIR CLIENTES
export const exibirClientes = async (req, res) => {
  try {
    const [rows] = await pool.query("CALL exibir_clientes()");
    res.status(200).json(rows[0]); // retorna apenas os dados da primeira tabela
  } catch (error) {
    console.error("❌ Erro ao exibir clientes:", error);
    res.status(500).json({ erro: "Erro ao buscar clientes." });
  }
};

// ➕ CRIAR CLIENTE
export const criarCliente = async (req, res) => {
  const { nome_completo, email, telefone, data_nascimento } = req.body;

  // validação simples
  if (!nome_completo || !email || !telefone || !data_nascimento) {
    return res
      .status(400)
      .json({ erro: "Todos os campos são obrigatórios para criar o cliente." });
  }

  try {
    const [result] = await pool.query(
      "CALL inserir_cliente(?, ?, ?, ?)",
      [nome_completo, email, telefone, data_nascimento]
    );

    res.status(201).json({ mensagem: "Cliente criado com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao criar cliente:", error);
    res.status(500).json({ erro: "Erro ao criar cliente." });
  }
};

// ✏️ ATUALIZAR CLIENTE
export const atualizarCliente = async (req, res) => {
  const { id_cliente } = req.params;

  if (!id_cliente) {
    return res.status(400).json({ erro: "ID do cliente é obrigatório." });
  }

  // 🔹 Se for GET → apenas busca o cliente e retorna
  if (req.method === "GET") {
    try {
      const [rows] = await pool.query("SELECT * FROM clientes WHERE id_cliente = ? AND deletado = 0", [id_cliente]);

      if (rows.length === 0) {
        return res.status(404).json({ erro: "Cliente não encontrado." });
      }

      return res.json(rows[0]); // ✅ retorna dados do cliente para preencher o formulário
    } catch (error) {
      console.error("❌ Erro ao buscar cliente:", error);
      return res.status(500).json({ erro: "Erro ao buscar cliente." });
    }
  }

  // 🔹 Se for PUT → atualiza o cliente
  const { nome_completo, email, telefone, data_nascimento } = req.body;

  if (!nome_completo || !email || !telefone || !data_nascimento) {
    return res.status(400).json({ erro: "Todos os campos são obrigatórios." });
  }

  try {
    const dataFormatada = new Date(data_nascimento).toISOString().split("T")[0];

    await pool.query("CALL atualizar_cliente(?, ?, ?, ?, ?)", [
      id_cliente,
      nome_completo,
      email,
      telefone,
      dataFormatada, // ✅ usa a data corrigida
    ]);
    
    res.json({ mensagem: "Cliente atualizado com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao atualizar cliente:", error);
    res.status(500).json({ erro: "Erro ao atualizar cliente.", detalhe: error.message });
  }
};


// �🗑️ EXCLUIR CLIENTE
export const excluirCliente = async (req, res) => {
  try {
    const { id_cliente } = req.params;

    if (!id_cliente) {
      return res.status(400).json({ erro: "ID do cliente é obrigatório." });
    }

    const usuario_exclusao = usuarioLogado || "admin";

    console.log(`🗑️ Excluindo cliente: ${id_cliente} por ${usuario_exclusao}`);

    await pool.query("CALL excluir_cliente(?, ?)", [id_cliente, usuario_exclusao]);

    res.json({
      mensagem: 'Cliente excluído com sucesso!',
    });
  } catch (erro) {
    console.error("❌ Erro ao excluir cliente:", erro);
    res.status(500).json({ erro: "Erro ao excluir cliente." });
  }
};


