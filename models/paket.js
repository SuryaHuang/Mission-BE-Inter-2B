import { pool } from "../config/config.js";

export const getAllPaket = async () => {
  const [result] = await pool.query("SELECT * FROM paket");
  return result;
};

export const getPaket = async (paket_id) => {
  const [result] = await pool.query("SELECT * FROM paket WHERE paket_id = ?", [
    paket_id,
  ]);
  return result;
};

export const createPaket = async (nama_paket, deskripsi_paket, harga_paket) => {
  const [result] = await pool.query(
    `INSERT INTO paket (nama_paket, deskripsi_paket, harga_paket) VALUES (?, ?, ?)`,
    [nama_paket, deskripsi_paket, harga_paket]
  );

  const id = result.insertId;
  return getPaket(id);
};

export const deletePaket = async (paket_id) => {
  const [result] = await pool.query(`DELETE FROM paket WHERE paket_id = ?`, [
    paket_id,
  ]);
  return result;
};

// export const updatePaket = async (
//   nama_paket,
//   deskripsi_paket,
//   harga_paket,
//   paket_id
// ) => {
//   const [result] = await pool.query(
//     `UPDATE paket SET nama_paket = ?, deskripsi_paket = ?, harga_paket = ? WHERE paket_id= ?`,
//     [nama_paket, deskripsi_paket, harga_paket, paket_id]
//   );
//   return result;
// };

export const updatePaket = async (fields, values, paket_id) => {
  values.push(paket_id);
  const [result] = await pool.query(
    `UPDATE paket SET ${fields.join(", ")} WHERE paket_id = ?`,
    values
  );
  return result;
};
