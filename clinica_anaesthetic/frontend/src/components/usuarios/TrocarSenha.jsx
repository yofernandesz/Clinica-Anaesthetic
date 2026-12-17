import { useState } from "react";

function TrocarSenha() {
  const [form, setForm] = useState({
    email: "",
    senha_atual: "",
    nova_senha: "",
  });

  const [mensagem, setMensagem] = useState("");

  // 🔹 Atualiza o estado conforme o usuário digita
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // 🔹 Envia o formulário para o backend
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const resposta = await fetch("http://localhost:5000/api/usuarios/trocar-senha", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          senhaAtual: form.senha_atual,
          novaSenha: form.nova_senha,
        }),
      });

      const dados = await resposta.json();

      if (resposta.ok) {
        setMensagem(dados.mensagem || "Senha alterada com sucesso!");
      } else {
        setMensagem(dados.erro || "Erro ao alterar senha.");
      }
    } catch (erro) {
      console.error("❌ Erro ao trocar senha:", erro);
      setMensagem("Erro de conexão com o servidor.");
    }
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>🔒 Trocar Senha</h2>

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
          Email:
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Senha atual:
          <input
            type="password"
            name="senha_atual"
            value={form.senha_atual}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Nova senha:
          <input
            type="password"
            name="nova_senha"
            value={form.nova_senha}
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
          Alterar Senha
        </button>
      </form>

      {mensagem && (
        <p
          style={{
            marginTop: "15px",
            fontWeight: "bold",
            color: mensagem.includes("sucesso") ? "green" : "red",
          }}
        >
          {mensagem}
        </p>
      )}
    </div>
  );
}

export default TrocarSenha;
