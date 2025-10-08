import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import path from "path"
import { fileURLToPath } from "url";

import productRoutes from "./routes/productRoutes.js"
import { sql } from "./config/db.js";
import { aj } from "./lib/arcjet.js"
dotenv.config()


const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json())
app.use(helmet({
    contentSecurityPolicy: false,
}));
app.use(morgan("dev"));
app.use(cors())

//apply arcjet rate-limit on all routes
app.use(async (req, res, next) => {

    try {
        const decision = await aj.protect(req,
            { requested: 1 }); // Deduct 1 token from the bucket 1 Token per request 
        console.log("Arcjet decision", decision);

        if (decision.isDenied()) {
            if (decision.reason.isRateLimit()) {
                res.writeHead(429, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ error: "Too Many Requests" }));
            } else if (decision.reason.isBot()) {
                res.writeHead(403, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ error: "No bots allowed" }));
            } else {
                res.writeHead(403, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ error: "Forbidden" }));
            }
            return
        }

        // check for spoofed bots
        if (decision.results.some(result => result.reason.isBot() && result.reason.isSpoofed())) {
            res.writeHead(403, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "Spoofed bot detected" }));
            return;
        }

        next()
    } catch (error) {
        console.log("arcjet error", error)
        next(error)
    }
})


app.use("/api/products", productRoutes);

if (process.env.NODE_ENV === "production") {
    const frontendDistPath = path.join(__dirname, "..", "frontend", "dist");

    console.log("Running in PRODUCTION mode");
    console.log("Serving static from:", frontendDistPath);

    app.use(express.static(frontendDistPath));

    // Handle client-side routing - serve index.html for all non-API routes
    app.use((req, res, next) => {
        if (!req.path.startsWith('/api')) {
            res.sendFile(path.join(frontendDistPath, "index.html"));
        } else {
            next();
        }
    });
}



async function initDB() {
    try {
        await sql`
            CREATE TABLE IF NOT EXISTS products(
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            image VARCHAR(255) NOT NULL,
            price DECIMAL(10, 2) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
            )
        `
        console.log("database initialized succesfully")
    } catch (error) {
        console.log("Error initDB", error);
    }
}




initDB().then(() => {
    app.listen(PORT, () => {
        console.log("server is running on port 3000")
    });
})



