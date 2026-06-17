const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const normalizeString = (value) => (typeof value === "string" ? value.trim() : "");

const validateRegistration = ({ name, email, password }) => {
    const errors = [];
    const normalizedName = normalizeString(name);
    const normalizedEmail = normalizeString(email).toLowerCase();

    if (normalizedName.length < 2) {
        errors.push("Name must be at least 2 characters long");
    }

    if (!emailPattern.test(normalizedEmail)) {
        errors.push("Please provide a valid email address");
    }

    if (!password || password.length < 6) {
        errors.push("Password must be at least 6 characters long");
    }

    return {
        isValid: errors.length === 0,
        errors,
        value: {
            name: normalizedName,
            email: normalizedEmail,
            password
        }
    };
};

const validateLogin = ({ email, password }) => {
    const errors = [];
    const normalizedEmail = normalizeString(email).toLowerCase();

    if (!emailPattern.test(normalizedEmail)) {
        errors.push("Please provide a valid email address");
    }

    if (!password) {
        errors.push("Password is required");
    }

    return {
        isValid: errors.length === 0,
        errors,
        value: {
            email: normalizedEmail,
            password
        }
    };
};

const validateProfileUpdate = ({ name, headline, bio }) => {
    const errors = [];
    const normalizedName = normalizeString(name);
    const normalizedHeadline = normalizeString(headline);
    const normalizedBio = normalizeString(bio);

    if (normalizedName.length < 2) {
        errors.push("Name must be at least 2 characters long");
    }

    if (normalizedHeadline.length > 80) {
        errors.push("Headline must be 80 characters or fewer");
    }

    if (normalizedBio.length > 300) {
        errors.push("Bio must be 300 characters or fewer");
    }

    return {
        isValid: errors.length === 0,
        errors,
        value: {
            name: normalizedName,
            headline: normalizedHeadline,
            bio: normalizedBio
        }
    };
};

const validateReviewInput = ({ code, language }) => {
    const errors = [];
    const normalizedCode = normalizeString(code);
    const normalizedLanguage = normalizeString(language) || "javascript";

    if (!normalizedCode) {
        errors.push("Code is required");
    }

    if (normalizedCode.length > 20000) {
        errors.push("Code must be 20000 characters or fewer");
    }

    return {
        isValid: errors.length === 0,
        errors,
        value: {
            code: normalizedCode,
            language: normalizedLanguage
        }
    };
};

module.exports = {
    validateRegistration,
    validateLogin,
    validateProfileUpdate,
    validateReviewInput
};
