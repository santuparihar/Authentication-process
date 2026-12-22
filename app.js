import express from 'express';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import authrouter from './routes/auth.routes.js';
import access from "./routes/access.routes.js"

const app = express();

// Global middleware
app.use(express.json());
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Debug middleware
app.use((req, res, next) => {
    console.log("Incoming request:", req.method, req.url);
    next();
});

// API routes for user
app.use('/api/auth', authrouter);

// routes for userchanges

app.use('/api/go', access);

export default app;