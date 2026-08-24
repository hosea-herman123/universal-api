const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const { apiVersion } = require("./config/env");

const healthRoutes = require("./routes/healthRoutes");
const authRoutes = require("./routes/authRoutes");

const errorHandler = require("./middleware/errorHandler");

const app = express();

/*
 * Security
 */

app.disable("x-powered-by");

app.use(
    helmet({
        contentSecurityPolicy: false
    })
);

/*
 * CORS
 *
 * Currently allows frontend applications to communicate
 * with the API. We will restrict this in production.
 */

app.use(
    cors({
        origin: true,
        credentials: true
    })
);

/*
 * Request parsing
 */

app.use(express.json({ limit: "1mb" }));

app.use(
    express.urlencoded({
        extended: true,
        limit: "1mb"
    })
);

/*
 * Global rate limiting
 */

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        error: {
            message: "Too many requests. Please try again later."
        }
    }
});

app.use(limiter);

/*
 * API routes
 */

app.use(`/api/${apiVersion}/health`, healthRoutes);

app.use(`/api/${apiVersion}/auth`, authRoutes);

/*
 * 404 handler
 */

app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: {
            message: "Route not found"
        }
    });
});

/*
 * Global error handler
 */

app.use(errorHandler);

module.exports = app;