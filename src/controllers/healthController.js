const healthCheck = (req, res) => {
    res.status(200).json({
        success: true,
        data: {
            status: "operational",
            service: "Universal API",
            environment: process.env.NODE_ENV || "development",
            timestamp: new Date().toISOString()
        }
    });
};

module.exports = {
    healthCheck
};