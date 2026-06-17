const Review = require("../models/review.model");
const Submission = require("../models/submission.model");

const mapReview = (item) => ({
    _id: item._id,
    code: item.submissionId.code,
    review: item.feedback,
    language: item.submissionId.language,
    createdAt: item.createdAt
});

const saveReview = async (code, feedback, userId, language) => {
    const submission = await Submission.create({
        userId,
        code,
        language: language || "unknown"
    });

    const review = await Review.create({
        submissionId: submission._id,
        feedback,
        score: 0
    });

    return {
        _id: review._id,
        code: submission.code,
        review: review.feedback,
        language: submission.language,
        createdAt: review.createdAt
    };
};

const getAllReviews = async (userId) => {
    const reviews = await Review.find()
        .populate("submissionId")
        .sort({ createdAt: -1 });

    return reviews
        .filter((item) => item.submissionId)
        .filter((item) => !userId || String(item.submissionId.userId) === String(userId))
        .map(mapReview);
};

const deleteReview = async (reviewId, userId) => {
    const review = await Review.findById(reviewId).populate("submissionId");

    if (!review || !review.submissionId) {
        return null;
    }

    if (String(review.submissionId.userId) !== String(userId)) {
        return false;
    }

    await Review.deleteOne({ _id: reviewId });
    await Submission.deleteOne({ _id: review.submissionId._id });
    return true;
};

module.exports = { saveReview, getAllReviews, deleteReview };
