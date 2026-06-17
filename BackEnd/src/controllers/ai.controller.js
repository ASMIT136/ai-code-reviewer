const aiService = require("../services/ai.service");
const { saveReview, getAllReviews, deleteReview } = require("../services/review.service");
const { validateReviewInput } = require("../utils/validation");

module.exports.getReview = async (req, res) => {
    try {
        const validation = validateReviewInput(req.body);

        if (!validation.isValid) {
            return res.status(400).json({
                success: false,
                error: validation.errors[0]
            });
        }

        const { code, language } = validation.value;

        const response = await aiService({ code, language });

        const saved = await saveReview(code, response, req.user.id, language);

        res.json({
            success: true,
            data: saved
        });

    } catch (error) {
        console.error("Controller Error:", error.message);

        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

module.exports.deleteReview = async (req, res) => {
    try {
        const result = await deleteReview(req.params.id, req.user.id);

        if (result === null) {
            return res.status(404).json({
                success: false,
                error: "Review not found"
            });
        }

        if (result === false) {
            return res.status(403).json({
                success: false,
                error: "You are not allowed to delete this review"
            });
        }

        res.json({
            success: true
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

module.exports.getReviews = async (req, res) => {
    try {
        const reviews = await getAllReviews(req.user.id);

        res.json({
            success: true,
            data: reviews
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
