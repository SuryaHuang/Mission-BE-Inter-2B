import {
  getAllPaket,
  getPaket,
  createPaket,
  deletePaket,
  updatePaket,
} from "../models/paket.js";

export const showAllPaket = async (req, res) => {
  try {
    const pakets = await getAllPaket();
    res.send(pakets);
  } catch (error) {
    res.status(500).send({ error: "Terjadi kesalahan server" });
  }
};

export const showPaketById = async (req, res) => {
  try {
    const id = req.params.paket_id;
    const paket = await getPaket(id);
    if (!paket || paket.length === 0) {
      return res.status(404).send({ error: "Paket tidak ditemukan" });
    }
    res.status(201).send(paket);
  } catch (error) {
    res.status(500).send({ error: "Terjadi kesalahan server" });
  }
};

export const createNewPaket = async (req, res) => {
  try {
    const { nama_paket, deskripsi_paket, harga_paket } = req.body;

    if (nama_paket.length === 0) {
      return res.status(400).send({ error: "Nama paket tidak boleh kosong" });
    }
    const paketInsert = await createPaket(
      nama_paket,
      deskripsi_paket,
      harga_paket
    );
    res.status(201).send(paketInsert);
  } catch (error) {
    res.status(500).send({ error: "Terjadi kesalahan server" });
  }
};

export const deletePaketById = async (req, res) => {
  try {
    const id = req.params.paket_id;
    const result = await deletePaket(id);

    if (result.affectedRows === 0) {
      return res.status(404).send({ error: "Paket tidak ditemukan" });
    }
    res
      .status(200)
      .send({ message: "Paket berhasil dihapus", deletedPaket: id });
  } catch (error) {
    res.status(500).send({ error: "Terjadi kesalahan server" });
  }
};

export const updatePaketById = async (req, res) => {
  try {
    const id = req.params.paket_id;
    const { nama_paket, deskripsi_paket, harga_paket } = req.body;

    const paket = await getPaket(id);
    if (!paket || paket.length === 0) {
      return res.status(404).send({ error: "Paket tidak ditemukan" });
    }

    const fields = [];
    const values = [];

    if (nama_paket) {
      fields.push("nama_paket = ?");
      values.push(nama_paket);
    }
    if (deskripsi_paket) {
      fields.push("deskripsi_paket = ?");
      values.push(deskripsi_paket);
    }
    if (harga_paket) {
      fields.push("harga_paket = ?");
      values.push(harga_paket);
    }

    if (fields.length === 0) {
      return res
        .status(400)
        .send({ error: "Tidak ada data yang dikirim untuk diubah" });
    }

    const result = await updatePaket(fields, values, id);
    res.status(200).send({
      message: "Paket berhasil di update",
      updatePaket: id,
      Data: result,
    });
  } catch (error) {
    res.status(500).send({ error: "Terjadi kesalahan server" });
  }
};
