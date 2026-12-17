import { useEffect, useState } from "react";

function ListaLogAgendamentos() {
  const [logs, setLogs] = useState([]);
  const [erro, setErro] = useState(null);

  // Filtros
  const [usuario, setUsuario] = useState("");
  const [acao, setAcao] = useState("");
  const [dataInicial, setDataInicial] = useState("");
  const [dataFinal, setDataFinal] = useState("");

  // 🔹 Carregar logs (com filtros)
  async function carregarLogs() {
    try {
      const params = new URLSearchParams({
        usuario: usuario || "",
        acao: acao || "",
        data_inicial: dataInicial || "",
        data_final: dataFinal || "",
      });

      const resposta = await fetch(
        `http://localhost:5000/api/logs/agendamentos?${params.toString()}`
      );
      if (!resposta.ok) throw new Error("Erro ao buscar logs");

      const dados = await resposta.json();
      setLogs(dados);
    } catch (err) {
      setErro("Falha ao carregar logs.");
    }
  }

  useEffect(() => {
    carregarLogs();
  }, []);

  function formatarData(data) {
    return new Date(data).toLocaleString("pt-BR");
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>📝 Log de Agendamentos</h2>

      {/* 🔍 Filtros */}
      <div
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Filtrar por email..."
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
        />

        <select
          value={acao}
          onChange={(e) => setAcao(e.target.value)}
          style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
        >
          <option value="">Todas as ações</option>
          <option value="inserção">CRIAR</option>
          <option value="atualização">ATUALIZAR</option>
          <option value="excluir">EXCLUIR</option>
        </select>

        <input
          type="datetime-local"
          value={dataInicial}
          onChange={(e) => setDataInicial(e.target.value)}
          style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
        />

        <input
          type="datetime-local"
          value={dataFinal}
          onChange={(e) => setDataFinal(e.target.value)}
          style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
        />

        <button
          onClick={carregarLogs}
          style={{
            background: "#3498db",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            padding: "8px 15px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🔎 Filtrar
        </button>
      </div>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#fff",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <thead style={{ background: "#34495e", color: "#fff" }}>
          <tr>
            <th>ID Log</th>
            <th>ID Agendamento</th>
            <th>Ação</th>
            <th>Data e Hora</th>
            <th>Observação</th>
          </tr>
        </thead>
        <tbody>
          {logs.length > 0 ? (
            logs.map((log) => (
              <tr key={log.id_log}>
                <td>{log.id_log}</td>
                <td>{log.id_agendamento}</td>
                <td>{log.acao}</td>
                <td>{formatarData(log.data_hora)}</td>
                <td>{log.observacao}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
                Nenhum log encontrado.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ListaLogAgendamentos;
