import Footer from "../components/Footer";
import imagemHero from "../assets/fitametrica.png";

function AuthPage({
  mode,
  setMode,
  message,
  registerForm,
  loginForm,
  onRegisterChange,
  onLoginChange,
  onRegister,
  onLogin,
  onGoConsulta
}) {
  return (
    <div className="auth-page">
      <div className="auth-hero">
        <div className="brand-title">Minhas Medidas</div>

        <div className="hero-card">
          <img src={imagemHero} alt="Fita métrica" />
        </div>

        <div className="hero-footer">
          <strong>Minhas Medidas</strong>
          <span>© 2026 Minhas Medidas.</span>
          <span className="author">Desenvolvido por Aline Ibaldo Gonçalves</span>
        </div>
      </div>

      <div className="auth-content">
        <div className="auth-grid">
          <div className="auth-panel">
            <h2>Bem-vindo de volta</h2>
            <p>Acesse seu perfil de medidas</p>

            <label>Email</label>
            <input
              type="email"
              placeholder="seu@email.com"
              value={loginForm.email}
              onChange={(e) => onLoginChange("email", e.target.value)}
            />

            <label>Senha</label>
            <input
              type="password"
              placeholder="••••••••"
              value={loginForm.senha}
              onChange={(e) => onLoginChange("senha", e.target.value)}
            />

            <button className="primary-btn full" onClick={onLogin}>
              Entrar
            </button>

            <button className="ghost-btn full" onClick={onGoConsulta}>
              Consultar por código
            </button>
          </div>

          <div className="auth-panel">
            <h2>Crie sua conta</h2>
            <p>Comece sua jornada de precisão</p>

            <label>Nome</label>
            <input
              type="text"
              placeholder="Seu nome"
              value={registerForm.nome}
              onChange={(e) => onRegisterChange("nome", e.target.value)}
            />

            <label>Sobrenome</label>
            <input
              type="text"
              placeholder="Seu sobrenome"
              value={registerForm.sobrenome}
              onChange={(e) => onRegisterChange("sobrenome", e.target.value)}
            />

            <label>Email</label>
            <input
              type="email"
              placeholder="seu@email.com"
              value={registerForm.email}
              onChange={(e) => onRegisterChange("email", e.target.value)}
            />

            <label>Senha</label>
            <input
              type="password"
              placeholder="Mínimo 8 caracteres"
              value={registerForm.senha}
              onChange={(e) => onRegisterChange("senha", e.target.value)}
            />

            <button className="dark-btn full" onClick={onRegister}>
              Criar conta
            </button>
          </div>
        </div>

        {message && <div className="floating-alert">{message}</div>}
      </div>
    </div>
  );
}

export default AuthPage;