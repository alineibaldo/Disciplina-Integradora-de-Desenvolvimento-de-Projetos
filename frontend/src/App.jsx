import { useState } from "react";
import axios from "axios";

function App() {
  const [tela, setTela] = useState("login");
  const [mensagem, setMensagem] = useState("");

  const [usuarioLogado, setUsuarioLogado] = useState(null);

  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const [busto, setBusto] = useState("");
  const [torax, setTorax] = useState("");
  const [cintura, setCintura] = useState("");
  const [quadril, setQuadril] = useState("");
  const [coxa, setCoxa] = useState("");
  const [numeroCalcado, setNumeroCalcado] = useState("");
  const [codigoGerado, setCodigoGerado] = useState("");

  const [codigoConsulta, setCodigoConsulta] = useState("");
  const [dadosConsulta, setDadosConsulta] = useState(null);
  const [erroConsulta, setErroConsulta] = useState("");

  const limparMensagem = () => {
    setMensagem("");
  };

  const cadastrarUsuario = async () => {
    limparMensagem();

    if (!nome || !sobrenome || !email || !senha) {
      setMensagem("Todos os campos do cadastro são obrigatórios.");
      return;
    }

    try {
      const resposta = await axios.post("http://localhost:3001/auth/register", {
        nome,
        sobrenome,
        email,
        senha
      });

      setMensagem(resposta.data.message);
      setNome("");
      setSobrenome("");
      setEmail("");
      setSenha("");
      setTela("login");
    } catch (erro) {
      setMensagem(
        erro.response?.data?.message || "Erro ao cadastrar usuário."
      );
    }
  };

  const fazerLogin = async () => {
    limparMensagem();

    if (!email || !senha) {
      setMensagem("E-mail e senha são obrigatórios.");
      return;
    }

    try {
      const resposta = await axios.post("http://localhost:3001/auth/login", {
        email,
        senha
      });

      setUsuarioLogado(resposta.data.usuario);
      setMensagem(resposta.data.message);
      setTela("medidas");
    } catch (erro) {
      setMensagem(
        erro.response?.data?.message || "Erro ao realizar login."
      );
    }
  };

  const cadastrarMedidas = async () => {
    limparMensagem();

    if (!busto || !torax || !cintura || !quadril || !coxa || !numeroCalcado) {
      setMensagem("Todos os campos de medidas são obrigatórios.");
      return;
    }

    if (!usuarioLogado) {
      setMensagem("É necessário estar logado para cadastrar medidas.");
      return;
    }

    try {
      const resposta = await axios.post("http://localhost:3001/medidas", {
        idUsuario: usuarioLogado.id,
        busto,
        torax,
        cintura,
        quadril,
        coxa,
        numero_calcado: numeroCalcado
      });

      setMensagem(resposta.data.message);
      setCodigoGerado(resposta.data.medidas.codigo);
    } catch (erro) {
      setMensagem(
        erro.response?.data?.message || "Erro ao cadastrar medidas."
      );
    }
  };

  const consultarPorCodigo = async () => {
    setErroConsulta("");
    setDadosConsulta(null);
    limparMensagem();

    if (!codigoConsulta) {
      setErroConsulta("Informe um código para consulta.");
      return;
    }

    try {
      const resposta = await axios.get(
        `http://localhost:3001/medidas/${codigoConsulta}`
      );
      setDadosConsulta(resposta.data);
    } catch (erro) {
      setErroConsulta(
        erro.response?.data?.message || "Código não encontrado."
      );
    }
  };

  const logout = () => {
    setUsuarioLogado(null);
    setMensagem("Logout realizado com sucesso.");
    setEmail("");
    setSenha("");
    setTela("login");
  };

  return (
    <div className="container">
      <h1>Minhas Medidas</h1>
      <p className="subtitulo">
        Sistema de medidas pessoais para uso em compras online
      </p>

      {mensagem && <p className="mensagem">{mensagem}</p>}

      {tela === "login" && (
        <div className="card">
          <h2>Login</h2>

          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />

          <button onClick={fazerLogin}>Entrar</button>

          <button className="secondary" onClick={() => setTela("cadastro")}>
            Ir para cadastro
          </button>

          <button className="secondary" onClick={() => setTela("consulta")}>
            Consultar por código
          </button>
        </div>
      )}

      {tela === "cadastro" && (
        <div className="card">
          <h2>Cadastro de usuário</h2>

          <input
            type="text"
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <input
            type="text"
            placeholder="Sobrenome"
            value={sobrenome}
            onChange={(e) => setSobrenome(e.target.value)}
          />

          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />

          <button onClick={cadastrarUsuario}>Cadastrar</button>

          <button className="secondary" onClick={() => setTela("login")}>
            Voltar
          </button>
        </div>
      )}

      {tela === "medidas" && (
        <div className="card">
          <h2>Cadastro de medidas</h2>

          {usuarioLogado && (
            <p>
              <strong>Usuário:</strong> {usuarioLogado.nome}{" "}
              {usuarioLogado.sobrenome}
            </p>
          )}

          <input
            type="number"
            placeholder="Busto"
            value={busto}
            onChange={(e) => setBusto(e.target.value)}
          />

          <input
            type="number"
            placeholder="Tórax"
            value={torax}
            onChange={(e) => setTorax(e.target.value)}
          />

          <input
            type="number"
            placeholder="Cintura"
            value={cintura}
            onChange={(e) => setCintura(e.target.value)}
          />

          <input
            type="number"
            placeholder="Quadril"
            value={quadril}
            onChange={(e) => setQuadril(e.target.value)}
          />

          <input
            type="number"
            placeholder="Coxa"
            value={coxa}
            onChange={(e) => setCoxa(e.target.value)}
          />

          <input
            type="number"
            placeholder="Número de calçado"
            value={numeroCalcado}
            onChange={(e) => setNumeroCalcado(e.target.value)}
          />

          <button onClick={cadastrarMedidas}>Salvar medidas</button>

          <button className="secondary" onClick={() => setTela("consulta")}>
            Ir para consulta por código
          </button>

          <button className="secondary" onClick={logout}>
            Logout
          </button>

          {codigoGerado && (
            <div className="resultado">
              <p>
                <strong>Código gerado:</strong> {codigoGerado}
              </p>
            </div>
          )}
        </div>
      )}

      {tela === "consulta" && (
        <div className="card">
          <h2>Consulta por código</h2>

          <input
            type="text"
            placeholder="Ex.: MM-123456"
            value={codigoConsulta}
            onChange={(e) => setCodigoConsulta(e.target.value)}
          />

          <button onClick={consultarPorCodigo}>Buscar</button>

          <button className="secondary" onClick={() => setTela("login")}>
            Voltar ao login
          </button>

          {erroConsulta && <p className="erro">{erroConsulta}</p>}

          {dadosConsulta && (
            <div className="resultado">
              <h3>{dadosConsulta.nome}</h3>
              <p>
                <strong>Código:</strong> {dadosConsulta.codigo}
              </p>
              <p>
                <strong>Busto:</strong> {dadosConsulta.busto} cm
              </p>
              <p>
                <strong>Tórax:</strong> {dadosConsulta.torax} cm
              </p>
              <p>
                <strong>Cintura:</strong> {dadosConsulta.cintura} cm
              </p>
              <p>
                <strong>Quadril:</strong> {dadosConsulta.quadril} cm
              </p>
              <p>
                <strong>Coxa:</strong> {dadosConsulta.coxa} cm
              </p>
              <p>
                <strong>Número de calçado:</strong>{" "}
                {dadosConsulta.numero_calcado}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;