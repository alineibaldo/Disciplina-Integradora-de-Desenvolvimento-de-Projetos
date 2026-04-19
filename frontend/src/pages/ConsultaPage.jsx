import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import MeasureCard from "../components/MeasureCard";

function ConsultaPage({
  user,
  codigoConsulta,
  setCodigoConsulta,
  consultaResultado,
  consultaErro,
  onConsultarCodigo,
  onGoBack
}) {
  const measureCards = consultaResultado
    ? [
        { label: "Busto", value: `${consultaResultado.busto} cm` },
        { label: "Tórax", value: `${consultaResultado.torax} cm` },
        { label: "Calçado", value: `${consultaResultado.numero_calcado}` },
        { label: "Cintura", value: `${consultaResultado.cintura} cm` },
        { label: "Quadril", value: `${consultaResultado.quadril} cm` },
        { label: "Coxa", value: `${consultaResultado.coxa} cm`, wide: true }
      ]
    : [];

  return (
    <div className="app-page">
      <Topbar onHomeClick={onGoBack} />

      <main className="consulta-page">
        <div className="consulta-wrapper">
          <h1>Consulta de Medidas</h1>
          <p>
            Insira seu código de acesso exclusivo para visualizar seu perfil
            biométrico atualizado.
          </p>

          <div className="consulta-bar">
            <input
              type="text"
              placeholder="Código de Acesso (Ex: MM-123456)"
              value={codigoConsulta}
              onChange={(e) => setCodigoConsulta(e.target.value)}
            />
            <button className="primary-btn" onClick={onConsultarCodigo}>
              Buscar
            </button>
          </div>

          {consultaErro && <div className="consulta-error">{consultaErro}</div>}

          {consultaResultado && (
            <>
              <div className="profile-card">
                <div>
                  <span className="mini-label">PERFIL BIOMÉTRICO</span>
                  <h2>{consultaResultado.nome}</h2>
                </div>
                <div className="profile-code">
                  <span>ID USUÁRIO</span>
                  <strong>{consultaResultado.codigo}</strong>
                </div>
              </div>

              <div className="measures-grid">
                {measureCards.map((item, index) => (
                  <MeasureCard
                    key={index}
                    label={item.label}
                    value={item.value}
                    wide={item.wide}
                  />
                ))}
              </div>
            </>
          )}

          <div className="bottom-nav">
            <button onClick={onGoBack}>Início</button>
            <button className="active">Medidas</button>
            <button onClick={onGoBack}>Perfil</button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ConsultaPage;