import express from "express";
import cors from "cors";
import dotenv from "dotenv";
const PORT = process.env.PORT || 5000;
const FRONTEND = process.env.FONT_END_ENV;
const app = express();
dotenv.config();

app.use(
  cors({
    origin: [FRONTEND || "http://127.0.0.1:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization", "x-access-token"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Restful API conected");
});
app.listen(PORT, () => {
  console.log("Listening to http://localhost:" + PORT);
});