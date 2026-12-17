import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import clientesRoutes from "./routes/clientesRoutes.js";
import procedimentosRoutes from "./routes/procedimentosRoutes.js";
import profissionaisRoutes from "./routes/profissionaisRoutes.js";
import salasRoutes from "./routes/salasRoutes.js";
import agendamentosRoutes from "./routes/agendamentosRoutes.js";
import logsRoutes from "./routes/logsRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/clientes", clientesRoutes);
app.use("/api/procedimentos", procedimentosRoutes);
app.use("/api/profissionais", profissionaisRoutes);
app.use("/api/salas", salasRoutes);
app.use("/api/agendamentos", agendamentosRoutes);
app.use("/api/logs", logsRoutes);


app.listen(5000, () => console.log("Servidor rodando em http://localhost:5000"));
