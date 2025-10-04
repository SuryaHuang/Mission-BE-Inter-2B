import express from "express";
import userRouter from "./routes/user.router.js";
import paketRouter from "./routes/paket.router.js";

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/user", userRouter);
app.use("/paket", paketRouter);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

app.listen(3001, () => {
  console.clear();
  console.log("Server is running on port 3001");
});
