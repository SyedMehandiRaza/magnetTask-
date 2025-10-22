import dotenv from "dotenv";
dotenv.config();
import cors from "cors";

import express from "express";
import stripeWebhookRoute from "./route/stripeWebhook.route.js";
import stripeRoute from "./route/checkout.route.js";
import { db } from "./config/db.config.js";

const app = express();
app.use(cors({
   origin: "http://localhost:5173"
}));

db();

app.use(express.json());

app.use(stripeWebhookRoute);
app.use(stripeRoute);

const PORT = process.env.PORT || 8080
app.listen(PORT, () => console.log("Server running on port 8080"));
