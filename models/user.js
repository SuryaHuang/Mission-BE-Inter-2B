import { pool } from "../config/config.js";

export const getAllUser = async () => {
  const [result] = await pool.query("SELECT * FROM user");
  return result;
};

export const getUser = async (user_id) => {
  const [result] = await pool.query("SELECT * FROM user WHERE user_id = ?", [
    user_id,
  ]);
  return result[0];
};

export const createUser = async (username, password, email) => {
  const userPaketId = 1;
  const [result] = await pool.query(
    `INSERT INTO user (username, password, email, user_paket_id) VALUES (?, ?, ?, ?)`,
    [username, password, email, userPaketId]
  );
  const id = result.insertId;
  return getUser(id);
};

export const deleteUser = async (user_id) => {
  const [result] = await pool.query(`DELETE FROM user WHERE user_id = ?`, [
    user_id,
  ]);
  return result;
};

export const updateUser = async (fields, values, user_id) => {
  values.push(user_id);
  const [result] = await pool.query(
    `UPDATE user SET ${fields.join(", ")} WHERE user_id = ?`,
    values
  );
  return result;
};
