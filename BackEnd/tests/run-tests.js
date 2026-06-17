const assert = require("assert");

process.env.JWT_SECRET = "test-secret";

const {
    validateRegistration,
    validateLogin,
    validateProfileUpdate,
    validateReviewInput
} = require("../src/utils/validation");
const { createToken, hashPassword, verifyPassword } = require("../src/services/auth.service");

async function run() {
    const validRegistration = validateRegistration({
        name: "Test User",
        email: "Test@Example.com",
        password: "secret123"
    });
    assert.equal(validRegistration.isValid, true);
    assert.equal(validRegistration.value.email, "test@example.com");

    const invalidRegistration = validateRegistration({
        name: "A",
        email: "bad-email",
        password: "123"
    });
    assert.equal(invalidRegistration.isValid, false);

    const validLogin = validateLogin({
        email: "hello@example.com",
        password: "abc"
    });
    assert.equal(validLogin.isValid, true);

    const validProfile = validateProfileUpdate({
        name: "Profile User",
        headline: "Builds full-stack apps",
        bio: "Enjoys React and Node."
    });
    assert.equal(validProfile.isValid, true);

    const validReview = validateReviewInput({
        code: "function add(a, b) { return a + b; }",
        language: "javascript"
    });
    assert.equal(validReview.isValid, true);

    const passwordHash = await hashPassword("secret123");
    assert.equal(await verifyPassword("secret123", passwordHash), true);
    assert.equal(await verifyPassword("wrong", passwordHash), false);

    const token = createToken({ _id: "507f1f77bcf86cd799439011", email: "user@example.com" });
    assert.equal(typeof token, "string");

    console.log("Backend tests passed");
}

run().catch((error) => {
    console.error(error);
    process.exit(1);
});
