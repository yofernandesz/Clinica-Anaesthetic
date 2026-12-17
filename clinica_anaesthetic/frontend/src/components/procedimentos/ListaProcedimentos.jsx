import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ListaProcedimentos() {
  const [procedimentos, setProcedimentos] = useState([]);
  const [erro, setErro] = useState(null);
  const navigate = useNavigate();

  // 🔹 Carregar procedimentos ao iniciar
  useEffect(() => {
    async function carregarProcedimentos() {
      try {
        const resposta = await fetch("http://localhost:5000/api/procedimentos/listar");
        if (!resposta.ok) throw new Error("Erro ao buscar procedimentos");

        const dados = await resposta.json();
        setProcedimentos(dados);
      } catch (err) {
        setErro("Falha ao carregar procedimentos.");
      }
    }

    carregarProcedimentos();
  }, []);

  // 🔹 Excluir procedimento
  async function excluirProcedimento(id_procedimento) {
    if (!window.confirm(`Deseja realmente excluir este procedimento?`))
      return;

    try {
      const resposta = await fetch(
        `http://localhost:5000/api/procedimentos/excluir/${id_procedimento}`,
        { method: "DELETE" }
      );

      const dados = await resposta.json();

      if (resposta.ok) {
        alert(dados.mensagem);
        setProcedimentos((prev) =>
          prev.filter((p) => p.id_procedimento !== id_procedimento)
        );
      } else {
        alert(dados.erro || "Erro ao excluir procedimento.");
      }
    } catch (error) {
      alert("Erro na requisição de exclusão.");
    }
  }

  if (erro) return <p style={{ color: "red" }}>{erro}</p>;

  return (
    <div style={{ padding: "30px" }}>
      <h2>💉 Lista de Procedimentos</h2>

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
        ➕ Criar Procedimento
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
            <th>Nome</th>
            <th>Descrição</th>
            <th>Duração (min)</th>
            <th>Valor (R$)</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {procedimentos.length > 0 ? (
            procedimentos.map((p) => (
              <tr key={p.id_procedimento}>
                <td>{p.nome_procedimento}</td>
                <td>{p.descricao}</td>
                <td>{p.duracao_min} min</td>
                <td>{Number(p.valor).toFixed(2)}</td>
                <td>
                  <button
                    onClick={() => navigate(`atualizar/${p.id_procedimento}`)}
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
                    onClick={() => excluirProcedimento(p.id_procedimento)}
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
              <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
                Nenhum procedimento encontrado.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ListaProcedimentos;
