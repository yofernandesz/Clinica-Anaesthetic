import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ProcedimentoForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [procedimento, setProcedimento] = useState({
    nome_procedimento: "",
    descricao: "",
    duracao_min: "",
    valor: "",
  });

  // 🔹 Buscar procedimento se estiver em modo edição
  useEffect(() => {
    if (id) {
      fetch(`http://localhost:5000/api/procedimentos/atualizar/${id}`)
        .then((res) => {
          if (!res.ok) throw new Error("Procedimento não encontrado");
          return res.json();
        })
        .then((dados) => setProcedimento(dados))
        .catch(() => alert("Erro ao carregar dados do procedimento."));
    }
  }, [id]);

  // 🔹 Atualizar estado conforme o usuário digita
  function handleChange(e) {
    setProcedimento({ ...procedimento, [e.target.name]: e.target.value });
  }

  // 🔹 Enviar formulário (criar ou atualizar)
  async function handleSubmit(e) {
    e.preventDefault();

    const url = id
      ? `http://localhost:5000/api/procedimentos/atualizar/${id}`
      : "http://localhost:5000/api/procedimentos/criar";
    const metodo = id ? "PUT" : "POST";

    try {
      const resposta = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(procedimento),
      });

      const dados = await resposta.json();

      if (resposta.ok) {
        alert(dados.mensagem);
        navigate("/usuario/procedimentos");
      } else {
        alert(dados.erro || "Erro ao salvar procedimento.");
      }
    } catch (error) {
      console.error(error);
      alert("Erro na requisição.");
    }
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>{id ? "✏️ Editar Procedimento" : "➕ Novo Procedimento"}</h2>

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
          Nome do Procedimento:
          <input
            type="text"
            name="nome_procedimento"
            value={procedimento.nome_procedimento}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Descrição:
          <textarea
            name="descricao"
            value={procedimento.descricao}
            onChange={handleChange}
            rows="3"
            required
          />
        </label>

        <label>
          Duração (minutos):
          <input
            type="number"
            name="duracao_min"
            value={procedimento.duracao_min}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Valor (R$):
          <input
            type="number"
            step="0.01"
            name="valor"
            value={procedimento.valor}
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
          {id ? "Salvar Alterações" : "Criar Procedimento"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/usuario/procedimentos")}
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

export default ProcedimentoForm;
