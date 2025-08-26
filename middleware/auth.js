const jwt = require("jsonwebtoken");
const { promisify } = require("util");

exports.auth = async (req, res, next) => {
    try {
        const auth = req.headers.authorization;
        if (!auth) {
            return res.status(401).json({ message: "must login first" });
        }
        const decoded = await promisify(jwt.verify)(auth, "mySecretTokenKey");
        next();
    } catch (error) {
        res.status(401).json({ message: "Unauthorized" });
    }
}