import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ListaProfissionais() {
  const [profissionais, setProfissionais] = useState([]);
  const [erro, setErro] = useState(null);
  const navigate = useNavigate();

  // 🔹 Carregar profissionais ao iniciar
  useEffect(() => {
    async function carregarProfissionais() {
      try {
        const resposta = await fetch("http://localhost:5000/api/profissionais/listar");
        if (!resposta.ok) throw new Error("Erro ao buscar profissionais");

        const dados = await resposta.json();
        setProfissionais(dados);
      } catch (err) {
        setErro("Falha ao carregar profissionais.");
      }
    }

    carregarProfissionais();
  }, []);

  // 🔹 Excluir profissional
  async function excluirProfissional(id_profissional) {
    if (!window.confirm(`Deseja realmente excluir este profissional?`))
      return;

    try {
      const resposta = await fetch(
        `http://localhost:5000/api/profissionais/excluir/${id_profissional}`,
        { method: "DELETE" }
      );

      const dados = await resposta.json();

      if (resposta.ok) {
        alert(dados.mensagem);
        setProfissionais((prev) =>
          prev.filter((p) => p.id_profissional !== id_profissional)
        );
      } else {
        alert(dados.erro || "Erro ao excluir profissional.");
      }
    } catch (error) {
      alert("Erro na requisição de exclusão.");
    }
  }

  if (erro) return <p style={{ color: "red" }}>{erro}</p>;

  return (
    <div style={{ padding: "30px" }}>
      <h2>🩺 Lista de Profissionais</h2>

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
        ➕ Cadastrar Profissional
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
            <th>CRM</th>
            <th>Especialidade</th>
            <th>Email</th>
            <th>Telefone</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {profissionais.length > 0 ? (
            profissionais.map((p) => (
              <tr key={p.id_profissional}>
                <td>{p.nome}</td>
                <td>{p.crm}</td>
                <td>{p.especialidade}</td>
                <td>{p.email}</td>
                <td>{p.telefone}</td>
                <td>
                  <button
                    onClick={() => navigate(`atualizar/${p.id_profissional}`)}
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
                    onClick={() => excluirProfissional(p.id_profissional)}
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
              <td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>
                Nenhum profissional encontrado.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ListaProfissionais;
