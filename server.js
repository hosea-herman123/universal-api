const app = require("./src/app");
const { port, nodeEnv } = require("./src/config/env");

const server = app.listen(port, () => {
    console.log(
        `Universal API running on port ${port} in ${nodeEnv} mode`
    );
});

const shutdown = (signal) => {
    console.log(`${signal} received. Shutting down server...`);

    server.close(() => {
        console.log("Server closed.");
        process.exit(0);
    });
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

process.on("uncaughtException", (error) => {
    console.error("Uncaught exception:", error);
    process.exit(1);
});

process.on("unhandledRejection", (error) => {
    console.error("Unhandled rejection:", error);
    server.close(() => process.exit(1));
});