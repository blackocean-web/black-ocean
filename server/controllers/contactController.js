const Contact    = require("../models/Contact");
const nodemailer = require("nodemailer");

// POST /api/contacts
const createContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      res.status(400);
      throw new Error("All fields are required");
    }

    const contact = await Contact.create({ name, email, message });

    // Send notification email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to:   process.env.EMAIL_USER,
      subject: `New enquiry from ${name}`,
      html: `<h3>New contact form submission</h3>
             <p><b>Name:</b> ${name}</p>
             <p><b>Email:</b> ${email}</p>
             <p><b>Message:</b> ${message}</p>`,
    });

    res.status(201).json({ success: true, data: contact });
  } catch (err) {
    next(err);
  }
};

// GET /api/contacts
const getContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, data: contacts });
  } catch (err) {
    next(err);
  }
};

module.exports = { createContact, getContacts };