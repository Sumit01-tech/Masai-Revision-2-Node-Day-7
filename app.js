const express = require("express");
const app = express();

app.use(express.json());
const loggerMiddleware = (req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
};
const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization;

    if (!token || token !== "Bearer secrettoken") {
        const err = new Error("Unauthorized");
        err.status = 401;
        return next(err);
    }
    next();
};
const requestTimer = (req, res, next) => {
    const start = Date.now();

    res.on("finish", () => {
        const duration = Date.now() - start;
        console.log(`Request took ${duration}ms`);
    });
    next();
};
app.get(
    "/protected",
    loggerMiddleware,
    requestTimer,
    authMiddleware,
    (req, res) => {
        res.json({ message: "Access granted" });
    }
);
app.get(
    "/public",
    loggerMiddleware,
    requestTimer,
    (req, res) => {
        res.json({ message: "Public route" });
    }
);
app.use((err, req, res, next) => {
    console.error("Error:", err.message);

    res.status(err.status || 500).json({
        success: false,
        error: err.message,
    });
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
