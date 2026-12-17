import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Registro from "./components/Registro";

import DashboardAdmin from "./components/DashboardAdmin";
import DashboardUser from "./components/DashboardUser";

import ListaUsuarios from "./components/usuarios/ListaUsuarios";
import DesbloquearUsuario from "./components/usuarios/DesbloquearUsuario";
import TrocarSenha from "./components/usuarios/TrocarSenha";

import ListaClientes from "./components/clientes/ListaClientes";
import ClienteForm from "./components/clientes/ClienteForm";

import ListaProcedimentos from "./components/procedimentos/ListaProcedimentos";
import ProcedimentoForm from "./components/procedimentos/ProcedimentoForm";

import ListaProfissionais from "./components/profissionais/ListaProfissionais";
import ProfissionalForm from "./components/profissionais/ProfissionalForm";

import ListaSalas from "./components/salas/ListaSalas";
import SalaForm from "./components/salas/SalaForm";

import ListaAgendamentos from "./components/agendamentos/ListaAgendamentos";
import AgendamentoForm from "./components/agendamentos/AgendamentoForm";

import ListaLogAgendamentos from "./components/logs/ListaLogAgendamentos";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        <Route path="/admin" element={<DashboardAdmin />} />
        <Route path="/usuario" element={<DashboardUser />} />

        <Route path="/admin/usuarios" element={<ListaUsuarios />} />
        <Route path="/admin/desbloquear" element={<DesbloquearUsuario />} />
        
        <Route path="/usuarios/trocar-senha" element={<TrocarSenha />} />

        <Route path="/usuario/clientes" element={<ListaClientes />} />
        <Route path="/usuario/clientes/novo" element={<ClienteForm />} />
        <Route path="/usuario/clientes/atualizar/:id" element={<ClienteForm />} />

        <Route path="/usuario/procedimentos" element={<ListaProcedimentos />} />
        <Route path="/usuario/procedimentos/novo" element={<ProcedimentoForm />} />
        <Route path="/usuario/procedimentos/atualizar/:id" element={<ProcedimentoForm />} />

        <Route path="/usuario/profissionais" element={<ListaProfissionais />} />
        <Route path="/usuario/profissionais/novo" element={<ProfissionalForm />} />
        <Route path="/usuario/profissionais/atualizar/:id" element={<ProfissionalForm />} />

        <Route path="/usuario/salas" element={<ListaSalas />} />
        <Route path="/usuario/salas/nova" element={<SalaForm />} />
        <Route path="/usuario/salas/atualizar/:id" element={<SalaForm />} />

        <Route path="/usuario/agendamentos" element={<ListaAgendamentos />} />
        <Route path="/usuario/agendamentos/novo" element={<AgendamentoForm />} />
        <Route path="/usuario/agendamentos/atualizar/:id" element={<AgendamentoForm />} />

        <Route path="/admin/logs/agendamentos" element={<ListaLogAgendamentos />} />
      </Routes>
    </Router>
  );
}

export default App;
