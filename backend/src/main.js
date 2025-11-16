import express from "express";

const app = express();
const PORT = 4444

app.use(express.json())

app.get("/", (req, res) => {
  res.json({ message: "Ciao gtt" });
});

app.listen(PORT, () => {
  console.log(`Server is listening on ${PORT}`);
});
