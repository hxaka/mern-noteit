import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import ratelimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;


// Middleware

app.use(cors({
    origin: "http://localhost:5173",
}));
app.use(express.json()); // allows us to access the JSON req.body i.e. values we send as a json {title,content}

app.use(ratelimiter);

// Our simple custom middleware
app.use((req, res, next) => {
    console.log(`Request method is ${req.method} & Request URL is ${req.url}`);
    next();
})

app.use("/api/notes", notesRoutes);


// Once the database is connected then we can start listening to the port.
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server started on PORT : ", PORT);
    })
});