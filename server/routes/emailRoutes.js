const express = require("express");
const router = express.Router();

const transporter = require("../config/mailer");

router.post("/send-test-email", async (req, res) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.EMAIL_FROM || '"ShopSphere" <no-reply@shopsphere.com>',
      to: req.body.email,
      subject: "Mailtrap SMTP Test",
      text: "Your Mailtrap SMTP integration is working!",
      html: "<h2>SMTP Setup Successful!</h2><p>Your email configuration is working.</p>",
    });

    res.status(200).json({
      success: true,
      message: "Email sent to Mailtrap Sandbox!",
      messageId: info.messageId,
    });

  } catch (error) {
    console.error("Email error:", error);

    res.status(500).json({
      success: false,
      message: "Email sending failed",
    });
  }
});

module.exports = router;