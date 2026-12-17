import { useEffect, useState } from "react";

function ListaUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [erro, setErro] = useState(null);

  useEffect(() => {

    async function carregarUsuarios() {
      try {
        const resposta = await fetch("http://localhost:5000/api/usuarios/listar");
        if (!resposta.ok) throw new Error("Erro ao buscar usuários");

        const dados = await resposta.json();
        setUsuarios(dados);
      } catch (err) {
        setErro("Falha ao carregar usuários.");
        console.error(err);
      }
    }

    carregarUsuarios();
  }, []);

  async function alterarTipo(id_usuario, tipoAtual) {
    const novoTipo = tipoAtual === "admin" ? "usuario" : "admin";

    if (!window.confirm(`Deseja realmente alterar para ${novoTipo}?`)) return;

    try {
      const resposta = await fetch("http://localhost:5000/api/usuarios/atualizar-tipo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id_usuario, novo_tipo: novoTipo }),
      });

      const dados = await resposta.json();

      if (resposta.ok) {
        alert(dados.mensagem);
        window.location.reload(); // recarrega lista
      } else {
        alert(dados.erro || "Erro ao atualizar tipo.");
      }
    } catch (err) {
      console.error(err);
      alert("Falha na requisição.");
    }
  }

  if (erro) return <p style={{ color: "red" }}>{erro}</p>;

  return (
    <div className="lista-usuarios" style={{ padding: "30px" }}>
      <h2>👥 Lista de Usuários</h2>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
          background: "#fff",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <thead style={{ background: "#2c3e50", color: "#fff" }}>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Email</th>
            <th>Telefone</th>
            <th>Status</th>
            <th>Tipo</th>
            <th>Último Login</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.length > 0 ? (
            usuarios.map((u) => (
              <tr key={u.id_usuario}>
                <td>{u.id_usuario}</td>
                <td>{u.nome}</td>
                <td>{u.email}</td>
                <td>{u.telefone}</td>
                <td>{u.status}</td>
                <td>{u.tipo}</td>
                <td>
                  {u.ultimo_login
                    ? new Date(u.ultimo_login).toLocaleString()
                    : "-"}
                </td>
                <td>
                  <button
                    style={{
                      background: u.tipo === "admin" ? "#e74c3c" : "#2ecc71",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      padding: "6px 12px",
                      cursor: "pointer",
                    }}
                    onClick={() => alterarTipo(u.id_usuario, u.tipo)}
                  >
                    {u.tipo === "admin" ? "Tornar Usuário" : "Tornar Admin"}
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" style={{ textAlign: "center", padding: "20px" }}>
                Nenhum usuário encontrado.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ListaUsuarios;
