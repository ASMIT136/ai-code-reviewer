const submissionService = require("../services/submission.service");

exports.createSubmission = async (req, res) => {
    try {
        const { code, language } = req.body;

        if (!code || !language) {
            return res.status(400).json({ error: "Missing fields" });
        }

        const submission = await submissionService.createSubmission(req.body);

        res.json(submission);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};