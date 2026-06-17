const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  submissionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Submission",
    required: true
  },
  feedback: { type: String, required: true },
  score: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("Review", reviewSchema);