const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

module.exports = async (req, res, next) => {
    
    const token = req.headers["authorization"];
    if (!token) return res.status(401).json({ msg: "No token provided" });

    try {
        const jwtToken = token.split(" ")[1];
        const decoded = jwt.verify(jwtToken, process.env.JWT_SECRET);

        const user = await userModel.findById(decoded.id);
        if (!user || user.token !== jwtToken) {
            return res.status(401).json({ msg: "Invalid token" });
        }

        if (user.tokenExpiry < new Date()) {
            return res.status(401).json({ msg: "Token expired" });
        }

        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ msg: "Invalid token" });
    }
};
