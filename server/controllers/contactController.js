const Contact = require("../models/Contact");

// @desc    Submit a new contact message
// @route   POST /api/contacts
// @access  Public
const submitContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    const contact = await Contact.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      success: true,
      data: contact,
    });
  } catch (error) {
    next(error); // Passes any validation errors to your errorHandler middleware
  }
};

module.exports = { submitContact };
