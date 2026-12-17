import pool from "../db/connection.js";
export let usuarioLogado = null; // <--- adiciona isso no topo

export const registerController = async (req, res) => {
  try {
    const { nome, email, telefone, senha } = req.body;

    // Chama a procedure
    const [resultado] = await pool.query("CALL criar_usuario(?, ?, ?, ?)", [
      nome,
      email,
      telefone,
      senha,
    ]);

    res.json({ mensagem: "✅ Usuário registrado com sucesso!", resultado });
  } catch (erro) {
    console.error("Erro ao registrar:", erro.code || erro.name);
    res.status(500).json({ mensagem: "❌ Erro ao registrar usuário." });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, senha } = req.body;

    const [rows] = await pool.query("CALL valida_login(?, ?)", [email, senha]);
    const resultado = rows[0]?.[0];

    if (!resultado) return res.status(500).json({ mensagem: "Erro inesperado." });

    const { mensagem, tipo } = resultado;

    if (mensagem.includes("bem-sucedido")) {
      console.log(`✅ Login bem-sucedido para ${tipo}.`);

      usuarioLogado = email; // <--- guarda o e-mail do login atual

      return res.status(200).json({ mensagem, tipo, email });
    } else {
      return res.status(401).json({ mensagem, tipo });
    }
  } catch (erro) {
    console.error("❌ Erro ao validar login:", erro.code || erro.name);
    res.status(500).json({ mensagem: "Erro interno." });
  }
};



