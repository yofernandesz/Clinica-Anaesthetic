import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ClienteForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [cliente, setCliente] = useState({
    nome_completo: "",
    email: "",
    telefone: "",
    data_nascimento: "",
  });

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:5000/api/clientes/atualizar/${id}`)
        .then((res) => {
          if (!res.ok) throw new Error("Cliente não encontrado");
          return res.json();
        })
        .then((dados) => setCliente(dados))
        .catch(() => alert("Erro ao carregar dados do cliente."));
    }
  }, [id]);

  function handleChange(e) {
    setCliente({ ...cliente, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const url = id
      ? `http://localhost:5000/api/clientes/atualizar/${id}`
      : "http://localhost:5000/api/clientes/criar";
    const metodo = id ? "PUT" : "POST";

    try {
      const resposta = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cliente),
      });

      const dados = await resposta.json();
      if (resposta.ok) {
        alert(dados.mensagem);
        navigate("/usuario/clientes");
      } else {
        alert(dados.erro || "Erro ao salvar cliente.");
      }
    } catch (error) {
      console.error(error);
      alert("Erro na requisição.");
    }
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>{id ? "✏️ Editar Cliente" : "➕ Novo Cliente"}</h2>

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
          Nome Completo:
          <input
            type="text"
            name="nome_completo"
            value={cliente.nome_completo}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            name="email"
            value={cliente.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Telefone:
          <input
            type="text"
            name="telefone"
            value={cliente.telefone}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Data de Nascimento:
          <input
            type="date"
            name="data_nascimento"
            value={cliente.data_nascimento?.split("T")[0] || ""}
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
          {id ? "Salvar Alterações" : "Criar Cliente"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/usuario/clientes")}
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

export default ClienteForm;
