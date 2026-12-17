import { Link } from "react-router-dom";

function DashboardUser() {
  return (
    <div className="dashboard">
      <h1>💉 Painel do Usuário</h1>
      <p>Bem-vindo(a) ao sistema da Clínica Anaesthetic!</p>

      <div className="opcoes">
        <button onClick={() => alert("Agendar consulta")}>🗓️ Agendar Consulta</button>
        <button onClick={() => alert("Histórico médico")}>📋 Ver Histórico</button>
        <button onClick={() => alert("Sair")}>🚪 Sair</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        {/* Botão que navega para a lista de usuários */}
        <Link to="/usuario/clientes">
          <button style={{ padding: "10px 16px", cursor: "pointer" }}>
            Ver clientes
          </button>
        </Link>
        <Link to="/usuario/procedimentos">
          <button style={{ padding: "10px 16px", cursor: "pointer" }}>
            Ver procedimentos
          </button>
        </Link>
        <Link to="/usuario/profissionais">
          <button style={{ padding: "10px 16px", cursor: "pointer" }}>
            Ver profissionais
          </button>
        </Link>
        <Link to="/usuario/salas">
          <button style={{ padding: "10px 16px", cursor: "pointer" }}>
            Ver salas cirúrgicas
          </button>
        </Link>
        <Link to="/usuario/agendamentos">
          <button style={{ padding: "10px 16px", cursor: "pointer" }}>
            Ver agendamentos
          </button>
        </Link>
        <Link to="/usuarios/trocar-senha">
          <button style={{ padding: "10px 16px", cursor: "pointer" }}>
            🔒 Trocar Senha
          </button>
        </Link>
      </div>
    </div>
  );
}

export default DashboardUser;
