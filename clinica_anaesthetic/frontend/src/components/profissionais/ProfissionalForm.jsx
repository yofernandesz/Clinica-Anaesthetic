import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ProfissionalForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [profissional, setProfissional] = useState({
    nome: "",
    crm: "",
    especialidade: "",
    email: "",
    telefone: "",
  });

  // 🔹 Buscar profissional se estiver em modo edição
  useEffect(() => {
    if (id) {
      fetch(`http://localhost:5000/api/profissionais/atualizar/${id}`)
        .then((res) => {
          if (!res.ok) throw new Error("Profissional não encontrado");
          return res.json();
        })
        .then((dados) => setProfissional(dados))
        .catch(() => alert("Erro ao carregar dados do profissional."));
    }
  }, [id]);

  // 🔹 Atualizar estado conforme o usuário digita
  function handleChange(e) {
    setProfissional({ ...profissional, [e.target.name]: e.target.value });
  }

  // 🔹 Enviar formulário (criar ou atualizar)
  async function handleSubmit(e) {
    e.preventDefault();

    const url = id
      ? `http://localhost:5000/api/profissionais/atualizar/${id}`
      : "http://localhost:5000/api/profissionais/criar";
    const metodo = id ? "PUT" : "POST";

    try {
      const resposta = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profissional),
      });

      const dados = await resposta.json();

      if (resposta.ok) {
        alert(dados.mensagem);
        navigate("/usuario/profissionais");
      } else {
        alert(dados.erro || "Erro ao salvar profissional.");
      }
    } catch (error) {
      console.error(error);
      alert("Erro na requisição.");
    }
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>{id ? "✏️ Editar Profissional" : "➕ Novo Profissional"}</h2>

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
          Nome:
          <input
            type="text"
            name="nome"
            value={profissional.nome}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          CRM:
          <input
            type="text"
            name="crm"
            value={profissional.crm}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Especialidade:
          <input
            type="text"
            name="especialidade"
            value={profissional.especialidade}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            name="email"
            value={profissional.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Telefone:
          <input
            type="text"
            name="telefone"
            value={profissional.telefone}
            onChange={handleChange}
            required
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
          {id ? "Salvar Alterações" : "Cadastrar Profissional"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/usuario/profissionais")}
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

export default ProfissionalForm;
