const express = require("express");
const router = express.Router();

const { getReview, getReviews, deleteReview } = require("../controllers/ai.controller");
const authMiddleware = require("../middleware/auth.middleware");

router.post("/get-review", authMiddleware, getReview);
router.get("/reviews", authMiddleware, getReviews);
router.delete("/reviews/:id", authMiddleware, deleteReview);

module.exports = router;
