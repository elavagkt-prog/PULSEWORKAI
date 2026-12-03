
import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import itemRoutes from "./route/itemRoutes.js";
import userRoutes from "./route/userRoutes.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

// CORS configuration
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

// Read JSON data
app.use(express.json());
// Cookie parser
app.use(cookieParser());

// Read form data
app.use(express.urlencoded({ extended: true }));



// Security headers
app.use(helmet());

// Item routes
app.use("/api/items", itemRoutes);
app.use("/api/users",userRoutes);

// Simple API route
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "Lost and Found Portal API is working!"
    });
});

// Error handling middleware
app.use(errorHandler);

export default app;
