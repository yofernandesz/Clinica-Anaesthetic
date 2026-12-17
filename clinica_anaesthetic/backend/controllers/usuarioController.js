import pool from "../db/connection.js";

export const exibirUsuarios = async (req, res) => {
  try {
    const [rows] = await pool.query("CALL exibir_usuarios()");
    res.status(200).json(rows[0]);
  } catch (erro) {
    console.error("❌ Erro ao exibir usuários:", erro);
    res.status(500).json({ mensagem: "Erro ao buscar usuários." });
  }
};

export const atualizarTipoUsuario = async (req, res) => {
  const { id_usuario, novo_tipo } = req.body;

  if (!id_usuario || !novo_tipo) {
    return res.status(400).json({ erro: "Campos obrigatórios não informados." });
  }

  try {
    const [result] = await pool.query("CALL atualizar_tipo_usuario(?, ?)", [
      id_usuario,
      novo_tipo,
    ]);

    res.json({ mensagem: "Tipo de usuário atualizado com sucesso!" });
  } catch (error) {
    console.error("Erro ao atualizar tipo de usuário:", error);
    res.status(500).json({ erro: "Erro ao atualizar tipo de usuário." });
  }
};

// DESBLOQUEAR USUÁRIO
export const desbloquearUsuario = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ erro: "Email é obrigatório." });
  }

  try {
    const [rows] = await pool.query("CALL desbloqueia_usuario(?)", [email]);
    const mensagem = rows[0]?.mensagem || rows[0]?.[0]?.mensagem;

    if (mensagem) {
      return res.status(200).json({ mensagem });
    } else {
      return res.status(400).json({ erro: "Erro ao desbloquear usuário." });
    }
  } catch (error) {
    console.error("Erro ao desbloquear usuário:", error);
    res.status(500).json({ erro: "Erro interno ao desbloquear usuário." });
  }
};

export const trocarSenha = async (req, res) => {
  try {
    const { email, senhaAtual, novaSenha } = req.body;

    if (!email || !senhaAtual || !novaSenha) {
      return res.status(400).json({ erro: "Todos os campos são obrigatórios." });
    }
    // Executa a procedure
    const [rows] = await pool.query("CALL troca_senha(?, ?, ?)", [
      email,
      senhaAtual,
      novaSenha,
    ]);

    // ✅ Captura correta da mensagem
    const mensagem = rows[0]?.[0]?.mensagem || "Erro ao trocar senha.";

    res.json({ mensagem });
  } catch (erro) {
    console.error("❌ Erro ao trocar senha:", erro.code || erro.name);
    res.status(500).json({ erro: "Erro interno ao trocar senha." });
  }
};


