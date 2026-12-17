import { useEffect, useState } from "react";

function DesbloquearUsuario() {
  const [usuarios, setUsuarios] = useState([]);
  const [erro, setErro] = useState(null);
  const [carregando, setCarregando] = useState(true);

  // 🔹 Carrega usuários bloqueados ao montar a página
  useEffect(() => {
    async function carregarBloqueados() {
      try {
        const resposta = await fetch("http://localhost:5000/api/usuarios/listar");
        if (!resposta.ok) throw new Error("Erro ao buscar usuários.");

        const dados = await resposta.json();
        // Filtra apenas os bloqueados
        const bloqueados = dados.filter((u) => u.status === "bloqueado");
        setUsuarios(bloqueados);
      } catch (err) {
        console.error(err);
        setErro("Falha ao carregar usuários bloqueados.");
      } finally {
        setCarregando(false);
      }
    }

    carregarBloqueados();
  }, []);

  // 🔓 Função para desbloquear o usuário
  async function desbloquearUsuario(email) {
    if (!window.confirm(`Deseja realmente desbloquear o usuário ${email}?`)) return;

    try {
      const resposta = await fetch("http://localhost:5000/api/usuarios/desbloquear", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const dados = await resposta.json();

      if (resposta.ok) {
        alert(dados.mensagem);
        // Remove da lista sem precisar recarregar a página
        setUsuarios((prev) => prev.filter((u) => u.email !== email));
      } else {
        alert(dados.erro || "Erro ao desbloquear usuário.");
      }
    } catch (erro) {
      console.error(erro);
      alert("Falha ao tentar desbloquear o usuário.");
    }
  }

  if (carregando) return <p>Carregando usuários bloqueados...</p>;
  if (erro) return <p style={{ color: "red" }}>{erro}</p>;

  return (
    <div style={{ padding: "40px" }}>
      <h1>🔒 Usuários Bloqueados</h1>
      <p>Desbloqueie usuários que atingiram o limite de tentativas de login.</p>

      {usuarios.length === 0 ? (
        <p style={{ marginTop: "20px" }}>Nenhum usuário bloqueado no momento.</p>
      ) : (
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
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id_usuario}>
                <td>{u.id_usuario}</td>
                <td>{u.nome}</td>
                <td>{u.email}</td>
                <td>{u.telefone}</td>
                <td>
                  <button
                    style={{
                      background: "#27ae60",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      padding: "6px 12px",
                      cursor: "pointer",
                    }}
                    onClick={() => desbloquearUsuario(u.email)}
                  >
                    🔓 Desbloquear
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DesbloquearUsuario;
