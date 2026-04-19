const { db } = require("../database/database");

function gerarCodigo() {
  return `MM-${Math.floor(100000 + Math.random() * 900000)}`;
}

function buscarMedidasPorCodigo(codigo) {
  return new Promise((resolve, reject) => {
    db.get(
      `SELECT * FROM medidas WHERE codigo = ?`,
      [codigo],
      (err, row) => {
        if (err) return reject(err);
        resolve(row || null);
      }
    );
  });
}

function buscarMedidasPorUsuario(idUsuario) {
  return new Promise((resolve, reject) => {
    db.get(
      `SELECT * FROM medidas WHERE id_usuario = ?`,
      [idUsuario],
      (err, row) => {
        if (err) return reject(err);
        resolve(row || null);
      }
    );
  });
}

function criarOuAtualizarMedidas(data) {
  return new Promise(async (resolve, reject) => {
    try {
      const existente = await buscarMedidasPorUsuario(data.idUsuario);

      if (existente) {
        const query = `
          UPDATE medidas SET
            busto = ?,
            torax = ?,
            cintura = ?,
            quadril = ?,
            coxa = ?,
            numero_calcado = ?
          WHERE id_usuario = ?
        `;

        db.run(
          query,
          [
            data.busto,
            data.torax,
            data.cintura,
            data.quadril,
            data.coxa,
            data.numero_calcado,
            data.idUsuario
          ],
          function (err) {
            if (err) return reject(err);

            resolve({
              ...data,
              codigo: existente.codigo
            });
          }
        );
      } else {
        const codigo = gerarCodigo();

        const query = `
          INSERT INTO medidas 
          (id_usuario, busto, torax, cintura, quadril, coxa, numero_calcado, codigo)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        db.run(
          query,
          [
            data.idUsuario,
            data.busto,
            data.torax,
            data.cintura,
            data.quadril,
            data.coxa,
            data.numero_calcado,
            codigo
          ],
          function (err) {
            if (err) return reject(err);

            resolve({
              id: this.lastID,
              ...data,
              codigo
            });
          }
        );
      }
    } catch (error) {
      reject(error);
    }
  });
}


function excluirMedidas(idUsuario) {
  return new Promise((resolve, reject) => {
    db.run(
      `DELETE FROM medidas WHERE id_usuario = ?`,
      [idUsuario],
      function (err) {
        if (err) return reject(err);
        resolve({ deletadas: this.changes });
      }
    );
  });
}

module.exports = {
  buscarMedidasPorCodigo,
  buscarMedidasPorUsuario,
  criarOuAtualizarMedidas,
  excluirMedidas
};