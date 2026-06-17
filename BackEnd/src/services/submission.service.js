const Submission = require("../models/submission.model");

exports.createSubmission = async (data) => {
  return await Submission.create(data);
};