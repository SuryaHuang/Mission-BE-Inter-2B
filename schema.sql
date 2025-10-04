CREATE DATABASE IF NOT EXISTS chill_app;
USE chill_app;

CREATE TABLE IF NOT EXISTS paket (
  paket_id INTEGER PRIMARY KEY AUTO_INCREMENT,
  nama_paket VARCHAR(255) NOT NULL,
  deskripsi_paket VARCHAR(255) NOT NULL,
  harga_paket INTEGER NOT NULL
) ENGINE=INNODB;

CREATE TABLE IF NOT EXISTS user (
  user_id INTEGER PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  user_paket_id INTEGER NOT NULL,
  FOREIGN KEY (user_paket_id) REFERENCES paket(paket_id)
) ENGINE=INNODB;

INSERT INTO paket (nama_paket, deskripsi_paket, harga_paket) VALUES 
('free', 'Belum berlangganan paket bulanan', 0), 
('individual', 'Paket langganan bulanan dengan kualitas 720P', 49990), 
('berdua', 'Paket langganan bulanan dengan kualitas 1080P', 79990), 
('keluarga', 'Paket langganan bulanan dengan kualitas 4K', 159990);

INSERT INTO user (username, password, email, user_paket_id) VALUES 
('surya','123','surya123@gmail.com', 1);