import { Link } from "react-router-dom";

function DashboardAdmin() {
  return (
    <div className="dashboard">
      <h1>🏥 Painel do Administrador</h1>
      <p>Bem-vindo(a), administrador(a)!</p>

      <div style={{ marginTop: "20px" }}>
        {/* Botão que navega para a lista de usuários */}
        <Link to="/admin/usuarios">
          <button style={{ padding: "10px 16px", cursor: "pointer" }}>
            Ver usuários
          </button>
        </Link>
        <Link to="/admin/desbloquear">
          <button style={{ padding: "10px 16px", cursor: "pointer" }}>
            🔓 Desbloquear Usuários
          </button>
        </Link>
        <Link to="/usuarios/trocar-senha">
          <button style={{ padding: "10px 16px", cursor: "pointer" }}>
            🔒 Trocar Senha
          </button>
        </Link>
        <Link to="/admin/logs/agendamentos">
          <button style={{ padding: "10px 16px", cursor: "pointer" }}>
            📋 Logs de Agendamentos
          </button>
        </Link>
      </div>

    </div>
  );
}

export default DashboardAdmin;
