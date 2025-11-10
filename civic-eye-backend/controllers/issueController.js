const Issue = require('../models/issue.model');
const cloudinary = require('../services/cloudinary.service');

exports.createIssue = async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path);
    const issue = await Issue.create({
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      imageUrl: result.secure_url,
      location: req.body.location,
      createdBy: req.user._id
    });
    res.status(201).json(issue);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getIssues = async (req, res) => {
  const issues = await Issue.find().populate('createdBy', 'username');
  res.json(issues);
};

exports.updateStatus = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    issue.status = req.body.status;
    await issue.save();
    res.json(issue);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
