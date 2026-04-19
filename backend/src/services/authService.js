const bcrypt = require("bcryptjs");
const { db } = require("../database/database");

function criarUsuario({ nome, sobrenome, email, senha }) {
  return new Promise(async (resolve, reject) => {
    try {
      const senhaHash = await bcrypt.hash(senha, 10);

      const query = `
        INSERT INTO usuarios (nome, sobrenome, email, senha)
        VALUES (?, ?, ?, ?)
      `;

      db.run(query, [nome, sobrenome, email, senhaHash], function (err) {
        if (err) {
          return reject(err);
        }

        resolve({
          id: this.lastID,
          nome,
          sobrenome,
          email
        });
      });
    } catch (error) {
      reject(error);
    }
  });
}

function buscarUsuarioPorEmail(email) {
  return new Promise((resolve, reject) => {
    db.get(
      `SELECT * FROM usuarios WHERE email = ?`,
      [email],
      (err, row) => {
        if (err) {
          return reject(err);
        }
        resolve(row);
      }
    );
  });
}

async function validarLogin(email, senha) {
  const usuario = await buscarUsuarioPorEmail(email);

  if (!usuario) {
    return null;
  }

  const senhaValida = await bcrypt.compare(senha, usuario.senha);

  if (!senhaValida) {
    return null;
  }

  return {
    id: usuario.id,
    nome: usuario.nome,
    sobrenome: usuario.sobrenome,
    email: usuario.email
  };
}

module.exports = {
  criarUsuario,
  buscarUsuarioPorEmail,
  validarLogin
};