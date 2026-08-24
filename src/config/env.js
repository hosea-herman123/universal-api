const dotenv = require("dotenv");

dotenv.config();

const requiredEnvironmentVariables = ["PORT"];

for (const variable of requiredEnvironmentVariables) {
    if (!process.env[variable]) {
        throw new Error(`Missing required environment variable: ${variable}`);
    }
}

module.exports = {
    nodeEnv: process.env.NODE_ENV || "development",
    port: Number(process.env.PORT),
    apiVersion: process.env.API_VERSION || "v1"
};