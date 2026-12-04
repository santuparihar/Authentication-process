import express from "express";
import dns from "node:dns";

import connectdb from "./config/db.js";
import config from "./config/config.js";
import app from "./app.js";

// DNS configuration
dns.setServers(["8.8.8.8", "1.1.1.1"]);
dns.setDefaultResultOrder("ipv4first");

async function startServer() {
    try {
        await connectdb();

        app.listen(config.PORT, () => {
            console.log(`Server is running on port ${config.PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();