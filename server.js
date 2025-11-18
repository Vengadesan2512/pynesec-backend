import express from "express";
import "dotenv/config";
import cors from "cors";
import dbConnection from "./config/config.js";
import { getProfile, login, registerProfile } from "./controller/controller.js";

const PORT = process.env.PORT;
dbConnection();
const app = express();
app.use(express.json());
app.use(cors());
app.post("/api/register", registerProfile);
app.post("/api/login", login);
app.get("/api/get", getProfile);

app.listen(PORT, () => console.log("Locahost running on", PORT));
