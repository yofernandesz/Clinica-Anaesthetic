import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ListaAgendamentos() {
  const [agendamentos, setAgendamentos] = useState([]);
  const [erro, setErro] = useState(null);
  const navigate = useNavigate();

  // 🔹 Carregar agendamentos ao iniciar
  useEffect(() => {
    async function carregarAgendamentos() {
      try {
        const resposta = await fetch("http://localhost:5000/api/agendamentos/listar");
        if (!resposta.ok) throw new Error("Erro ao buscar agendamentos");

        const dados = await resposta.json();
        setAgendamentos(dados);
      } catch (err) {
        setErro("Falha ao carregar agendamentos.");
      }
    }

    carregarAgendamentos();
  }, []);

  // 🔹 Excluir agendamento
  async function excluirAgendamento(id_agendamento) {
    if (!window.confirm(`Deseja realmente excluir este agendamento?`)) return;

    try {
      const resposta = await fetch(
        `http://localhost:5000/api/agendamentos/excluir/${id_agendamento}`,
        { method: "DELETE" }
      );

      const dados = await resposta.json();

      if (resposta.ok) {
        alert(dados.mensagem);
        setAgendamentos((prev) =>
          prev.filter((a) => a.id_agendamento !== id_agendamento)
        );
      } else {
        alert(dados.erro || "Erro ao excluir agendamento.");
      }
    } catch (error) {
      alert("Erro na requisição de exclusão.");
    }
  }

  if (erro) return <p style={{ color: "red" }}>{erro}</p>;

  return (
    <div style={{ padding: "30px" }}>
      <h2>📅 Lista de Agendamentos</h2>

      <button
        onClick={() => navigate("novo")}
        style={{
          background: "#2ecc71",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          padding: "10px 18px",
          cursor: "pointer",
          fontWeight: "bold",
          marginBottom: "15px",
        }}
      >
        ➕ Novo Agendamento
      </button>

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
            <th>Cliente</th>
            <th>Profissional</th>
            <th>Procedimento</th>
            <th>Sala</th>
            <th>Data e Hora</th>
            <th>Status</th>
            <th>Observações</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {agendamentos.length > 0 ? (
            agendamentos.map((a) => (
              <tr key={a.id_agendamento}>
                <td>{a.cliente}</td>
                <td>{a.profissional}</td>
                <td>{a.procedimento}</td>
                <td>{a.sala}</td>
                <td>
                  {new Date(a.data_hora_agendamento).toLocaleString("pt-BR", {
                    dateStyle: "short",
                    timeStyle: "short",
                  })}
                </td>
                <td>{a.status_agendamento || "Pendente"}</td>
                <td>{a.observacoes || "-"}</td>
                <td>
                  <button
                    onClick={() => navigate(`atualizar/${a.id_agendamento}`)}
                    style={{
                      background: "#f39c12",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      padding: "6px 10px",
                      cursor: "pointer",
                      marginRight: "6px",
                    }}
                  >
                    ✏️ Atualizar
                  </button>
                  <button
                    onClick={() => excluirAgendamento(a.id_agendamento)}
                    style={{
                      background: "#e74c3c",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      padding: "6px 10px",
                      cursor: "pointer",
                    }}
                  >
                    🗑️ Excluir
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" style={{ textAlign: "center", padding: "20px" }}>
                Nenhum agendamento encontrado.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ListaAgendamentos;
