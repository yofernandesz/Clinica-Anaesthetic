import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ListaSalas() {
  const [salas, setSalas] = useState([]);
  const [erro, setErro] = useState(null);
  const navigate = useNavigate();

  // 🔹 Carregar salas ao iniciar
  useEffect(() => {
    async function carregarSalas() {
      try {
        const resposta = await fetch("http://localhost:5000/api/salas/listar");
        if (!resposta.ok) throw new Error("Erro ao buscar salas cirúrgicas");

        const dados = await resposta.json();
        setSalas(dados);
      } catch (err) {
        setErro("Falha ao carregar salas cirúrgicas.");
      }
    }

    carregarSalas();
  }, []);

  // 🔹 Excluir sala cirúrgica
  async function excluirSala(id_sala) {
    if (!window.confirm(`Deseja realmente excluir esta sala cirúrgica?`))
      return;

    try {
      const resposta = await fetch(
        `http://localhost:5000/api/salas/excluir/${id_sala}`,
        { method: "DELETE" }
      );

      const dados = await resposta.json();

      if (resposta.ok) {
        alert(dados.mensagem);
        setSalas((prev) => prev.filter((s) => s.id_sala !== id_sala));
      } else {
        alert(dados.erro || "Erro ao excluir sala cirúrgica.");
      }
    } catch (error) {
      alert("Erro na requisição de exclusão.");
    }
  }

  if (erro) return <p style={{ color: "red" }}>{erro}</p>;

  return (
    <div style={{ padding: "30px" }}>
      <h2>🏥 Lista de Salas Cirúrgicas</h2>

      <button
        onClick={() => navigate("nova")}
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
        ➕ Cadastrar Sala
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
            <th>Identificação</th>
            <th>Observação</th>
            <th>Disponível</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {salas.length > 0 ? (
            salas.map((s) => (
              <tr key={s.id_sala}>
                <td>{s.identifica_sala}</td>
                <td>{s.observacao || "—"}</td>
                <td>{s.disponivel ? "✅ Sim" : "❌ Não"}</td>
                <td>
                  <button
                    onClick={() => navigate(`atualizar/${s.id_sala}`)}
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
                    onClick={() => excluirSala(s.id_sala)}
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
              <td colSpan="4" style={{ textAlign: "center", padding: "20px" }}>
                Nenhuma sala cirúrgica encontrada.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ListaSalas;
