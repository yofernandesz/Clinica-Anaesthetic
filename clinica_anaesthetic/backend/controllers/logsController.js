import pool from "../db/connection.js";

// 🔹 Exibe o log de agendamentos com filtros opcionais
export const exibirLogAgendamentos = async (req, res) => {
  try {
    const { usuario, data_inicial, data_final, acao } = req.query;

    // Chama a procedure com os filtros (se algum for vazio, passa NULL)
    const [resultado] = await pool.query("CALL exibir_log_agendamentos(?, ?, ?, ?)", [
      usuario || null,
      data_inicial || null,
      data_final || null,
      acao || null,
    ]);

    // O MySQL retorna o SELECT dentro de um array
    const logs = resultado[0] || resultado;

    if (!logs.length) {
      return res.status(404).json({ mensagem: "Nenhum registro encontrado." });
    }

    res.json(logs);
  } catch (erro) {
    console.error("❌ Erro ao exibir log de agendamentos:", erro);
    res.status(500).json({ erro: "Erro ao consultar log de agendamentos." });
  }
};
