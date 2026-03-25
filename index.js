import express from "express";
import cors from "cors";
import morgan from "morgan";
import fileRoutes from "./routes/filesRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}))

app.use(morgan('dev'));

app.use("/api/files", fileRoutes);

//Health checker API
app.get("/", (req, res) => {
  return res.status(200).send("Welcome to QuickDrop server. Server is up and functioning correctly.")
})

app.listen(PORT, () => {
  console.log(`Server is running at: http://localhost:${PORT}`)
})