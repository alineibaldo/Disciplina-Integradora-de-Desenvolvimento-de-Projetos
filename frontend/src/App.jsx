import { useEffect, useState } from "react";
import api from "./services/api";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import ConsultaPage from "./pages/ConsultaPage";

function App() {
  const [screen, setScreen] = useState("auth");
  const [mode, setMode] = useState("login");
  const [message, setMessage] = useState("");

  const [user, setUser] = useState(null);
  const [userMeasures, setUserMeasures] = useState(null);

  const [registerForm, setRegisterForm] = useState({
    nome: "",
    sobrenome: "",
    email: "",
    senha: ""
  });

  const [loginForm, setLoginForm] = useState({
    email: "",
    senha: ""
  });

  const [measuresForm, setMeasuresForm] = useState({
    busto: "",
    torax: "",
    cintura: "",
    quadril: "",
    coxa: "",
    numero_calcado: ""
  });

  const [codigoConsulta, setCodigoConsulta] = useState("");
  const [consultaResultado, setConsultaResultado] = useState(null);
  const [consultaErro, setConsultaErro] = useState("");

  const clearAlerts = () => {
    setMessage("");
    setConsultaErro("");
  };

  const handleRegisterChange = (field, value) => {
    setRegisterForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleLoginChange = (field, value) => {
    setLoginForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleMeasuresChange = (field, value) => {
    setMeasuresForm((prev) => ({ ...prev, [field]: value }));
  };

  const loadUserMeasures = async (userId) => {
    try {
      const response = await api.get(`/medidas/usuario/${userId}`);
      setUserMeasures(response.data);
    } catch {
      setUserMeasures(null);
    }
  };

  useEffect(() => {
    if (user?.id) {
      loadUserMeasures(user.id);
    }
  }, [user]);

  const handleRegister = async () => {
    clearAlerts();

    const { nome, sobrenome, email, senha } = registerForm;

    if (!nome || !sobrenome || !email || !senha) {
      setMessage("Todos os campos do cadastro são obrigatórios.");
      return;
    }

    if (senha.length < 8) {
      setMessage("A senha deve ter no mínimo 8 caracteres.");
      return;
    }

    try {
      const response = await api.post("/auth/register", registerForm);
      setMessage(response.data.message);
      setRegisterForm({
        nome: "",
        sobrenome: "",
        email: "",
        senha: ""
      });
      setMode("login");
    } catch (error) {
      setMessage(error.response?.data?.message || "Erro ao cadastrar usuário.");
    }
  };

  const handleLogin = async () => {
    clearAlerts();

    const { email, senha } = loginForm;

    if (!email || !senha) {
      setMessage("E-mail e senha são obrigatórios.");
      return;
    }

    try {
      const response = await api.post("/auth/login", loginForm);
      setUser(response.data.usuario);
      setMessage("Login realizado com sucesso.");
      setScreen("dashboard");
    } catch (error) {
      setMessage(error.response?.data?.message || "Erro ao realizar login.");
    }
  };

  const handleSaveMeasures = async () => {
    clearAlerts();

    const { busto, torax, cintura, quadril, coxa, numero_calcado } = measuresForm;

    if (!busto || !torax || !cintura || !quadril || !coxa || !numero_calcado) {
      setMessage("Todos os campos de medidas são obrigatórios.");
      return;
    }

    if (!user) {
      setMessage("É necessário estar logado.");
      return;
    }

    try {
      const response = await api.post("/medidas", {
        idUsuario: user.id,
        ...measuresForm
      });

      setMessage(response.data.message);
      setMeasuresForm({
        busto: "",
        torax: "",
        cintura: "",
        quadril: "",
        coxa: "",
        numero_calcado: ""
      });

      await loadUserMeasures(user.id);
    } catch (error) {
      setMessage(error.response?.data?.message || "Erro ao cadastrar medidas.");
    }
  };

  const handleConsultarCodigo = async () => {
    clearAlerts();
    setConsultaResultado(null);

    if (!codigoConsulta) {
      setConsultaErro("Informe um código para consulta.");
      return;
    }

    try {
      const response = await api.get(`/medidas/${codigoConsulta}`);
      setConsultaResultado(response.data);
    } catch (error) {
      setConsultaErro(error.response?.data?.message || "Código não encontrado.");
    }
  };

  const handleDeleteMeasures = async () => {
    clearAlerts();

    if (!user) return;

    try {
      const response = await api.delete(`/medidas/usuario/${user.id}`);
      setMessage(response.data.message);
      setUserMeasures(null);
    } catch (error) {
      setMessage(error.response?.data?.message || "Erro ao excluir medidas.");
    }
  };

  const handleDeleteUser = async () => {
    clearAlerts();

    if (!user) return;

    try {
      const response = await api.delete(`/usuarios/${user.id}`);
      setMessage(response.data.message);
      setUser(null);
      setUserMeasures(null);
      setConsultaResultado(null);
      setScreen("auth");
      setMode("login");
      setLoginForm({ email: "", senha: "" });
    } catch (error) {
      setMessage(error.response?.data?.message || "Erro ao excluir conta.");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setUserMeasures(null);
    setConsultaResultado(null);
    setCodigoConsulta("");
    setLoginForm({ email: "", senha: "" });
    setScreen("auth");
    setMode("login");
    setMessage("Logout realizado com sucesso.");
  };

  if (screen === "auth") {
    return (
      <AuthPage
        mode={mode}
        setMode={setMode}
        message={message}
        registerForm={registerForm}
        loginForm={loginForm}
        onRegisterChange={handleRegisterChange}
        onLoginChange={handleLoginChange}
        onRegister={handleRegister}
        onLogin={handleLogin}
        onGoConsulta={() => setScreen("consulta")}
      />
    );
  }

  if (screen === "dashboard") {
    return (
      <DashboardPage
        user={user}
        userMeasures={userMeasures}
        measuresForm={measuresForm}
        onMeasuresChange={handleMeasuresChange}
        onSaveMeasures={handleSaveMeasures}
        onDeleteMeasures={handleDeleteMeasures}
        onDeleteUser={handleDeleteUser}
        onLogout={handleLogout}
        onGoConsulta={() => setScreen("consulta")}
        onGoHome={() => setScreen("dashboard")}
        message={message}
      />
    );
  }

  return (
    <ConsultaPage
      user={user}
      codigoConsulta={codigoConsulta}
      setCodigoConsulta={setCodigoConsulta}
      consultaResultado={consultaResultado}
      consultaErro={consultaErro}
      onConsultarCodigo={handleConsultarCodigo}
      onGoBack={() => setScreen(user ? "dashboard" : "auth")}
    />
  );
}

export default App;