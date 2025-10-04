import {
  getAllUser,
  getUser,
  createUser,
  deleteUser,
  updateUser,
} from "../models/user.js";

export const showAllUser = async (req, res) => {
  try {
    const users = await getAllUser();
    res.send(users);
  } catch (error) {
    res.status(500).send({ error: "Terjadi kesalahan server" });
  }
};

export const showUserById = async (req, res) => {
  try {
    const id = req.params.user_id;
    const user = await getUser(id);
    if (!user || user.length === 0) {
      return res.status(404).send({ error: "User tidak ditemukan" });
    }
    res.status(201).send(user);
  } catch (error) {
    res.status(500).send({ error: "Terjadi kesalahan server" });
  }
};

export const createNewUser = async (req, res) => {
  try {
    const { username, password, email } = req.body;

    if (username.length === 0 || password.length === 0) {
      return res
        .status(400)
        .send({ error: "Username & password tidak boleh kosong" });
    }
    const userInsert = await createUser(username, password, email);
    res.status(201).send(userInsert);
  } catch (error) {
    res.status(500).send({ error: "Terjadi kesalahan server" });
  }
};

export const deleteUserById = async (req, res) => {
  try {
    const id = req.params.user_id;
    const result = await deleteUser(id);

    if (result.affectedRows === 0) {
      return res.status(404).send({ error: "User tidak ditemukan" });
    }
    res.status(200).send({ message: "User berhasil dihapus", deletedUser: id });
  } catch (error) {
    res.status(500).send({ error: "Terjadi kesalahan server" });
  }
};

export const updateUserById = async (req, res) => {
  try {
    const id = req.params.user_id;
    const { username, password, email, user_paket_id } = req.body;

    const user = await getUser(id);
    if (!user || user.length === 0) {
      return res.status(404).send({ error: "User tidak ditemukan" });
    }

    const fields = [];
    const values = [];

    if (username) {
      fields.push("username = ?");
      values.push(username);
    }
    if (password) {
      fields.push("password = ?");
      values.push(password);
    }
    if (email) {
      fields.push("email = ?");
      values.push(email);
    }
    if (user_paket_id) {
      fields.push("user_paket_id = ?");
      values.push(user_paket_id);
    }

    if (fields.length === 0) {
      return res
        .status(400)
        .send({ error: "Tidak ada data yang dikirim untuk diubah" });
    }

    const result = await updateUser(fields, values, id);
    res.status(200).send({
      message: "User berhasil di update",
      updateUser: id,
      Data: result,
    });
  } catch (error) {
    res.status(500).send({ error: "Terjadi kesalahan server" });
  }
};
