import path, { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import fs from "node:fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.resolve(__dirname, "../.env");

console.log("Env path:", envPath);
console.log("Env file exists:", fs.existsSync(envPath));

const result = dotenv.config({ path: envPath });

console.log("Dotenv error:", result.error?.message || "none");
console.log("MONGO_URI loaded:", Boolean(process.env.MONGO_URI));

const config = {
    MONGO_URI: process.env.MONGO_URI,
    PORT: process.env.PORT,
    JWT_SECRET: process.env.JWT_SECRET,
    access_secret_token: process.env.access_secret_token,
    refresh_secret_token: process.env.refresh_secret_token
};

console.log("JWT_SECRET loaded:", Boolean(process.env.JWT_SECRET));
console.log("ACCESS_SECRET loaded:", Boolean(process.env.access_secret_token));
console.log("REFRESH_SECRET loaded:", Boolean(process.env.refresh_secret_token));

export default config;