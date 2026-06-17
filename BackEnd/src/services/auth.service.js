const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const HASH_ITERATIONS = 100000;
const HASH_KEYLEN = 64;
const HASH_DIGEST = "sha512";

const pbkdf2 = (password, salt) => new Promise((resolve, reject) => {
    crypto.pbkdf2(password, salt, HASH_ITERATIONS, HASH_KEYLEN, HASH_DIGEST, (error, derivedKey) => {
        if (error) {
            reject(error);
            return;
        }

        resolve(derivedKey.toString("hex"));
    });
});

const hashPassword = async (password) => {
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = await pbkdf2(password, salt);
    return `${salt}:${hash}`;
};

const verifyPassword = async (password, storedPassword) => {
    const [salt, originalHash] = (storedPassword || "").split(":");

    if (!salt || !originalHash) {
        return false;
    }

    const hash = await pbkdf2(password, salt);
    const hashBuffer = Buffer.from(hash, "hex");
    const originalBuffer = Buffer.from(originalHash, "hex");

    if (hashBuffer.length !== originalBuffer.length) {
        return false;
    }

    return crypto.timingSafeEqual(hashBuffer, originalBuffer);
};

const createToken = (user) => jwt.sign(
    {
        id: user._id,
        email: user.email
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
);

module.exports = { createToken, hashPassword, verifyPassword };
