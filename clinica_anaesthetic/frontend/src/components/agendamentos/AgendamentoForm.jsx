import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function AgendamentoForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [agendamento, setAgendamento] = useState({
    id_cliente: "",
    id_profissional: "",
    id_procedimento: "",
    id_sala: "",
    data_hora_agendamento: "",
    status_agendamento: "Pendente",
    observacoes: "",
  });

  // 🔹 Listas para selects
  const [clientes, setClientes] = useState([]);
  const [profissionais, setProfissionais] = useState([]);
  const [procedimentos, setProcedimentos] = useState([]);
  const [salas, setSalas] = useState([]);

  // 🔹 Carregar dados iniciais (clientes, profissionais, etc.)
  useEffect(() => {
    async function carregarListas() {
      try {
        const [cRes, pRes, prRes, sRes] = await Promise.all([
          fetch("http://localhost:5000/api/clientes/listar"),
          fetch("http://localhost:5000/api/profissionais/listar"),
          fetch("http://localhost:5000/api/procedimentos/listar"),
          fetch("http://localhost:5000/api/salas/listar"),
        ]);

        const [clientes, profissionais, procedimentos, salas] = await Promise.all([
          cRes.json(),
          pRes.json(),
          prRes.json(),
          sRes.json(),
        ]);

        setClientes(clientes);
        setProfissionais(profissionais);
        setProcedimentos(procedimentos);
        setSalas(salas);
      } catch {
        alert("Erro ao carregar listas de seleção.");
      }
    }

    carregarListas();
  }, []);

  // 🔹 Buscar agendamento se estiver em modo edição
  useEffect(() => {
    if (id) {
      fetch(`http://localhost:5000/api/agendamentos/atualizar/${id}`)
        .then((res) => {
          if (!res.ok) throw new Error("Agendamento não encontrado");
          return res.json();
        })
        .then((dados) => setAgendamento(dados))
        .catch(() => alert("Erro ao carregar dados do agendamento."));
    }
  }, [id]);

  // 🔹 Atualizar estado conforme o usuário altera campos
  function handleChange(e) {
    setAgendamento({ ...agendamento, [e.target.name]: e.target.value });
  }

  // 🔹 Enviar formulário (criar ou atualizar)
  async function handleSubmit(e) {
    e.preventDefault();

    const url = id
      ? `http://localhost:5000/api/agendamentos/atualizar/${id}`
      : "http://localhost:5000/api/agendamentos/criar";
    const metodo = id ? "PUT" : "POST";

    try {
      const resposta = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(agendamento),
      });

      const dados = await resposta.json();

      if (resposta.ok) {
        alert(dados.mensagem);
        navigate("/usuario/agendamentos");
      } else {
        alert(dados.erro || "Erro ao salvar agendamento.");
      }
    } catch (error) {
      console.error(error);
      alert("Erro na requisição.");
    }
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>{id ? "✏️ Editar Agendamento" : "➕ Novo Agendamento"}</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          maxWidth: "500px",
        }}
      >
        <label>
          Cliente:
          <select
            name="id_cliente"
            value={agendamento.id_cliente}
            onChange={handleChange}
            required
          >
            <option value="">Selecione...</option>
            {clientes.map((c) => (
              <option key={c.id_cliente} value={c.id_cliente}>
                {c.nome_completo}
              </option>
            ))}
          </select>
        </label>

        <label>
          Profissional:
          <select
            name="id_profissional"
            value={agendamento.id_profissional}
            onChange={handleChange}
            required
          >
            <option value="">Selecione...</option>
            {profissionais.map((p) => (
              <option key={p.id_profissional} value={p.id_profissional}>
                {p.nome}
              </option>
            ))}
          </select>
        </label>

        <label>
          Procedimento:
          <select
            name="id_procedimento"
            value={agendamento.id_procedimento}
            onChange={handleChange}
            required
          >
            <option value="">Selecione...</option>
            {procedimentos.map((p) => (
              <option key={p.id_procedimento} value={p.id_procedimento}>
                {p.nome_procedimento}
              </option>
            ))}
          </select>
        </label>

        <label>
          Sala:
          <select
            name="id_sala"
            value={agendamento.id_sala}
            onChange={handleChange}
            required
          >
            <option value="">Selecione...</option>
            {salas.map((s) => (
              <option key={s.id_sala} value={s.id_sala}>
                {s.identifica_sala}
              </option>
            ))}
          </select>
        </label>

        <label>
          Data e Hora:
          <input
            type="datetime-local"
            name="data_hora_agendamento"
            value={agendamento.data_hora_agendamento}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Status:
          <select
            name="status_agendamento"
            value={agendamento.status_agendamento}
            onChange={handleChange}
          >
            <option value="Pendente">Pendente</option>
            <option value="Confirmado">Confirmado</option>
            <option value="Concluído">Concluído</option>
            <option value="Cancelado">Cancelado</option>
          </select>
        </label>

        <label>
          Observações:
          <textarea
            name="observacoes"
            value={agendamento.observacoes}
            onChange={handleChange}
            rows="3"
          />
        </label>

        <button
          type="submit"
          style={{
            background: "#2ecc71",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            padding: "10px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {id ? "Salvar Alterações" : "Cadastrar Agendamento"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/usuario/agendamentos")}
          style={{
            background: "#7f8c8d",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            padding: "10px",
            cursor: "pointer",
          }}
        >
          ← Voltar
        </button>
      </form>
    </div>
  );
}

export default AgendamentoForm;
