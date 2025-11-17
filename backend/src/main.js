import express from "express";
import { config } from "dotenv";
import veicleRoute from "./routes/veicles.route.js";

config();

const app = express();
const PORT = process.env.PORT || 3000

app.use(express.json())

app.use("/veicles", veicleRoute);

app.listen(PORT, () => {
  console.log(`Server is listening on ${PORT}`);
});
