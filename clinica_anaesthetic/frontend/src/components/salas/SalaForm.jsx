import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function SalaForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [sala, setSala] = useState({
    identifica_sala: "",
    observacao: "",
    disponivel: 1,
  });

  // 🔹 Buscar sala se estiver em modo edição
  useEffect(() => {
    if (id) {
      fetch(`http://localhost:5000/api/salas/atualizar/${id}`)
        .then((res) => {
          if (!res.ok) throw new Error("Sala não encontrada");
          return res.json();
        })
        .then((dados) => setSala(dados))
        .catch(() => alert("Erro ao carregar dados da sala."));
    }
  }, [id]);

  // 🔹 Atualizar estado conforme o usuário digita
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setSala({
      ...sala,
      [name]: type === "checkbox" ? (checked ? 1 : 0) : value,
    });
  }

  // 🔹 Enviar formulário (criar ou atualizar)
  async function handleSubmit(e) {
    e.preventDefault();

    const url = id
      ? `http://localhost:5000/api/salas/atualizar/${id}`
      : "http://localhost:5000/api/salas/criar";
    const metodo = id ? "PUT" : "POST";

    try {
      const resposta = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sala),
      });

      const dados = await resposta.json();

      if (resposta.ok) {
        alert(dados.mensagem);
        navigate("/usuario/salas");
      } else {
        alert(dados.erro || "Erro ao salvar sala.");
      }
    } catch (error) {
      console.error(error);
      alert("Erro na requisição.");
    }
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>{id ? "✏️ Editar Sala Cirúrgica" : "➕ Nova Sala Cirúrgica"}</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          maxWidth: "400px",
        }}
      >
        <label>
          Identificação da Sala:
          <input
            type="text"
            name="identifica_sala"
            value={sala.identifica_sala}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Observação:
          <textarea
            name="observacao"
            value={sala.observacao}
            onChange={handleChange}
            rows="3"
          />
        </label>

        <label style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <input
            type="checkbox"
            name="disponivel"
            checked={sala.disponivel === 1}
            onChange={handleChange}
          />
          Sala disponível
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
          {id ? "Salvar Alterações" : "Cadastrar Sala"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/usuario/salas")}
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

export default SalaForm;
