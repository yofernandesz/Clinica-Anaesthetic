import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MessageBox from "./MessageBox";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const resposta = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
      });

      const dados = await resposta.json();
      console.log("🔹 Resposta do backend:", dados);

      if (resposta.ok) {
        setMensagem(`✅ ${dados.mensagem}`);

        // Espera 1 segundo e redireciona conforme o tipo
        setTimeout(() => {
          if (dados.tipo === "admin") {
            navigate("/admin");
          } else {
            navigate("/usuario");
          }
        }, 1000);
      } else {
        // Erro de login (senha errada, bloqueado, etc.)
        setMensagem(`❌ ${dados.mensagem || "Falha no login."}`);
      }
    } catch (erro) {
      console.error("⚠️ Erro ao conectar com o servidor:", erro);
      setMensagem("⚠️ Erro ao conectar com o servidor.");
    }
  };

  return (
    <div className="container">
      <h2>Login - Clínica Anaesthetic</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        /><br /><br />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        /><br /><br />
        <button type="submit">Entrar</button>
      </form>

      <p>
        Ainda não tem conta?{" "}
        <a href="/registro">Registrar-se</a>
      </p>

      {mensagem && <MessageBox texto={mensagem} />}
    </div>
  );
}

export default Login;
