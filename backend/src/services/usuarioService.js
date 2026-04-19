const { db } = require("../database/database");

function buscarUsuarioPorId(id) {
  return new Promise((resolve, reject) => {
    db.get(
      `SELECT id, nome, sobrenome, email FROM usuarios WHERE id = ?`,
      [id],
      (err, row) => {
        if (err) return reject(err);
        resolve(row || null);
      }
    );
  });
}

function excluirUsuario(id) {
  return new Promise((resolve, reject) => {
    db.run(`DELETE FROM usuarios WHERE id = ?`, [id], function (err) {
      if (err) return reject(err);
      resolve({ deletados: this.changes });
    });
  });
}

module.exports = {
  buscarUsuarioPorId,
  excluirUsuario
};