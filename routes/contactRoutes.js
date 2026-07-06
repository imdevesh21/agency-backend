const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const { Resend } = require("resend");

const resend = new Resend(process.env.re_DPPK8cmJ_J7fChHj5ssDEAhtEnFQwJhx2);

router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    await Contact.create({ name, email, message });

    await resend.emails.send({
      from: "Dev.io Contact <onboarding@resend.dev>",
      to: process.env.MAIL_SERVICE_USER,
      subject: "New Contact Form Submission",
      html: `
        <h3>New Message</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong> ${message}</p>
      `
    });

    res.status(201).json({ message: "Message sent successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
