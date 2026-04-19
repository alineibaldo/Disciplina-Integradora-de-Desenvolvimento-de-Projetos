import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import MessageAlert from "../components/MessageAlert";

function DashboardPage({
  user,
  userMeasures,
  measuresForm,
  onMeasuresChange,
  onSaveMeasures,
  onDeleteMeasures,
  onDeleteUser,
  onLogout,
  onGoConsulta,
  onGoHome,
  message
}) {
  return (
    <div className="app-page">
      <Topbar onHomeClick={onGoHome} />

      <main className="dashboard-main">
        <MessageAlert message={message} />

        <section className="dashboard-grid">
          <div className="dashboard-left">
            <div className="code-banner">
              <div>
                <span className="banner-label">SEU CÓDIGO DE ACESSO</span>
                <h2>{userMeasures?.codigo || "Ainda não gerado"}</h2>
                <p>
                  Use este código para acessar seu perfil de medidas em outros
                  sistemas.
                </p>
              </div>
            </div>

            <div className="panel-card">
              <div className="panel-header">
                <div>
                  <h3>Atualize suas Medidas</h3>
                  <p>Mantenha seus dados biométricos atualizados.</p>
                </div>
              </div>

              <div className="form-grid">
                <div>
                  <label>Busto (cm)</label>
                  <input
                    type="number"
                    placeholder="0.0"
                    value={measuresForm.busto}
                    onChange={(e) => onMeasuresChange("busto", e.target.value)}
                  />
                </div>

                <div>
                  <label>Tórax (cm)</label>
                  <input
                    type="number"
                    placeholder="0.0"
                    value={measuresForm.torax}
                    onChange={(e) => onMeasuresChange("torax", e.target.value)}
                  />
                </div>

                <div>
                  <label>Cintura (cm)</label>
                  <input
                    type="number"
                    placeholder="0.0"
                    value={measuresForm.cintura}
                    onChange={(e) => onMeasuresChange("cintura", e.target.value)}
                  />
                </div>

                <div>
                  <label>Quadril (cm)</label>
                  <input
                    type="number"
                    placeholder="0.0"
                    value={measuresForm.quadril}
                    onChange={(e) => onMeasuresChange("quadril", e.target.value)}
                  />
                </div>

                <div>
                  <label>Coxa (cm)</label>
                  <input
                    type="number"
                    placeholder="0.0"
                    value={measuresForm.coxa}
                    onChange={(e) => onMeasuresChange("coxa", e.target.value)}
                  />
                </div>

                <div>
                  <label>Número de calçado</label>
                  <input
                    type="number"
                    placeholder="Ex: 37"
                    value={measuresForm.numero_calcado}
                    onChange={(e) =>
                      onMeasuresChange("numero_calcado", e.target.value)
                    }
                  />
                </div>
              </div>

              <button className="primary-btn full" onClick={onSaveMeasures}>
                Salvar Medidas
              </button>
            </div>
          </div>

          <div className="dashboard-right">
            <div className="summary-card">
              <h3>Resumo Atual</h3>

              <div className="summary-list">
                <div className="summary-item">
                  <span>Busto</span>
                  <strong>{userMeasures ? `${userMeasures.busto} cm` : "--"}</strong>
                </div>

                <div className="summary-item">
                  <span>Tórax</span>
                  <strong>{userMeasures ? `${userMeasures.torax} cm` : "--"}</strong>
                </div>

                <div className="summary-item">
                  <span>Cintura</span>
                  <strong>{userMeasures ? `${userMeasures.cintura} cm` : "--"}</strong>
                </div>

                <div className="summary-item">
                  <span>Quadril</span>
                  <strong>{userMeasures ? `${userMeasures.quadril} cm` : "--"}</strong>
                </div>

                <div className="summary-item">
                  <span>Coxa</span>
                  <strong>{userMeasures ? `${userMeasures.coxa} cm` : "--"}</strong>
                </div>

                <div className="summary-item">
                  <span>Calçado</span>
                  <strong>{userMeasures ? `${userMeasures.numero_calcado}` : "--"}</strong>
                </div>
              </div>
            </div>

            <div className="summary-card">
              <h3>Seus Dados</h3>
              <div className="user-data-box">
                <p><strong>Usuário:</strong> {user?.nome} {user?.sobrenome}</p>
                <p><strong>Email:</strong> {user?.email}</p>
              </div>

              <div className="danger-zone">
                <button className="outline-btn full" onClick={onGoConsulta}>
                  Ir para consulta
                </button>
                <button className="outline-btn full" onClick={onDeleteMeasures}>
                  Excluir medidas
                </button>
                <button className="danger-btn full" onClick={onDeleteUser}>
                  Excluir conta
                </button>
                <button className="ghost-btn full" onClick={onLogout}>
                  Logout
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default DashboardPage;