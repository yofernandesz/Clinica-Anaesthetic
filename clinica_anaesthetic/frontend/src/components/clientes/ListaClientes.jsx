import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ListaClientes() {
  const [clientes, setClientes] = useState([]);
  const [erro, setErro] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function carregarClientes() {
      try {
        const resposta = await fetch("http://localhost:5000/api/clientes/listar");
        if (!resposta.ok) throw new Error("Erro ao buscar clientes");

        const dados = await resposta.json();
        setClientes(dados);
      } catch (err) {
        setErro("Falha ao carregar clientes.");
      }
    }

    carregarClientes();
  }, []);

  async function excluirCliente(id_cliente) {
    if (!window.confirm(`Deseja realmente excluir este cliente?`))
      return;

    try {
      const resposta = await fetch(
        `http://localhost:5000/api/clientes/excluir/${id_cliente}`,
        { method: "DELETE" }
      );

      const dados = await resposta.json();

      if (resposta.ok) {
        alert(dados.mensagem);
        setClientes((prev) => prev.filter((c) => c.id_cliente !== id_cliente));
      } else {
        alert(dados.erro || "Erro ao excluir cliente.");
      }
    } catch (error) {
      alert("Erro na requisição de exclusão.");
    }
  }

  if (erro) return <p style={{ color: "red" }}>{erro}</p>;

  return (
    <div style={{ padding: "30px" }}>
      <h2>👤 Lista de Clientes</h2>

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
        ➕ Criar Cliente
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
            <th>Nome Completo</th>
            <th>Email</th>
            <th>Telefone</th>
            <th>Data Nascimento</th>
            <th>Data Cadastro</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {clientes.length > 0 ? (
            clientes.map((c) => (
              <tr key={c.id_cliente}>
                <td>{c.nome_completo}</td>
                <td>{c.email}</td>
                <td>{c.telefone}</td>
                <td>{new Date(c.data_nascimento).toLocaleDateString()}</td>
                <td>{new Date(c.data_cadastro).toLocaleDateString()}</td>
                <td>
                  <button
                    onClick={() => navigate(`atualizar/${c.id_cliente}`)}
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
                    onClick={() => excluirCliente(c.id_cliente)}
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
              <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
                Nenhum cliente encontrado.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ListaClientes;
