import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MessageBox from "./MessageBox";

function Registro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const resposta = await fetch("http://localhost:5000/api/auth/registro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, senha, telefone }),
      });

      const dados = await resposta.json();
      console.log("Resposta do servidor:", dados);

      if (resposta.ok) {
        setMensagem("✅ Usuário registrado com sucesso!");
        setTimeout(() => navigate("/"), 1500); // volta pro login
      } else {
        setMensagem(dados.mensagem || "❌ Erro ao registrar usuário.");
      }
    } catch (erro) {
      console.error("Erro no registro:", erro);
      setMensagem("⚠️ Erro ao conectar com o servidor.");
    }
  };

  return (
    <div className="container">
      <h2>Cadastro - Clínica Anaesthetic</h2>

      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        /><br /><br />

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br /><br />

        <input
          type="text"
          placeholder="Telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          required
        /><br /><br />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        /><br /><br />

        <button type="submit">Cadastrar</button>
      </form>

      <p>
        Já tem conta? <a href="/">Fazer login</a>
      </p>

      {mensagem && <MessageBox texto={mensagem} />}
    </div>
  );
}

export default Registro;
