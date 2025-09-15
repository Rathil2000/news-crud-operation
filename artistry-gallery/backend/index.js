import express from "express";
import dotenv from "dotenv";
import mongoConnection from "./config/db.js";
import adminRoutes from "./Routes/adminRoute.js";
import artworkRoutes from "./Routes/artworkRoute.js";
import cors from "cors";

dotenv.config();
mongoConnection();

const app= express();
app.use(cors({
    originL: "http://localhost:5173",
    methods: ["GET", "POST","PUT", "DELETE"],
    credentials: true
}));
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/api/admin",adminRoutes);
app.use("/api/artworks",artworkRoutes);
app.listen(process.env.PORT, ()=> {
    console.log(`server is running on port : ${process.env.PORT}`);
})