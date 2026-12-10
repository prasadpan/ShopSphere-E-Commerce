const nodemailer = require("nodemailer");

/**
 * Sends an email via configured SMTP (e.g., Mailtrap) without throwing on missing config.
 */
const sendEmail = async ({ to, subject, html }) => {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("SMTP credentials missing in .env; skipping email send.");
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 2525,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || '"ShopSphere" <no-reply@shopsphere.com>',
    to,
    subject,
    html,
  });
};

/**
 * Wraps email body in a simple, clean card layout.
 */
const simpleLayout = (title, bodyHtml) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0; padding:24px 12px; background-color:#f8fafc; font-family:Arial, sans-serif; color:#1e293b;">
  <div style="max-width:560px; margin:0 auto; background-color:#ffffff; border:1px solid #e2e8f0; border-radius:10px; overflow:hidden;">
    <div style="padding:18px 24px; border-bottom:1px solid #e2e8f0; background-color:#0f172a; color:#ffffff;">
      <strong style="font-size:18px;">Shop<span style="color:#3b82f6;">Sphere</span></strong>
    </div>
    <div style="padding:24px;">
      <h2 style="margin:0 0 12px 0; font-size:20px; color:#0f172a;">${title}</h2>
      ${bodyHtml}
    </div>
    <div style="padding:14px 24px; border-top:1px solid #e2e8f0; background-color:#f8fafc; font-size:12px; color:#64748b; text-align:center;">
      Thank you for shopping with ShopSphere.
    </div>
  </div>
</body>
</html>
`;

/**
 * Sends a simple order confirmation email.
 */
const sendOrderConfirmationEmail = async (order) => {
  const to = order?.shippingAddress?.email;
  if (!to) return;

  const addr = order.shippingAddress;
  const itemsRows = (order.orderItems || [])
    .map(
      (item) => `
      <tr>
        <td style="padding:8px 0; border-bottom:1px solid #f1f5f9; font-size:14px;">
          ${item.name} (x${item.quantity})
        </td>
        <td align="right" style="padding:8px 0; border-bottom:1px solid #f1f5f9; font-size:14px; font-weight:600;">
          ₹${(item.price * item.quantity).toLocaleString("en-IN")}
        </td>
      </tr>`
    )
    .join("");

  const bodyHtml = `
    <p style="margin:0 0 16px 0; font-size:14px; color:#475569; line-height:1.5;">
      Hi <strong>${addr.fullName}</strong>, your order <strong>#${order._id}</strong> has been placed successfully.
    </p>

    <p style="margin:0 0 16px 0; font-size:14px; color:#334155;">
      <strong>Payment:</strong> ${order.paymentMethod} (${order.isPaid ? "Paid" : "Pay on Delivery"})<br/>
      <strong>Status:</strong> ${order.status}
    </p>

    <table width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:16px;">
      ${itemsRows}
      <tr>
        <td style="padding:12px 0 0 0; font-size:15px; font-weight:700;">Total Amount</td>
        <td align="right" style="padding:12px 0 0 0; font-size:16px; font-weight:700; color:#2563eb;">
          ₹${Number(order.totalAmount).toLocaleString("en-IN")}
        </td>
      </tr>
    </table>

    <div style="padding:12px; background-color:#f8fafc; border-radius:8px; font-size:13px; color:#475569; line-height:1.5;">
      <strong>Delivery Address:</strong><br/>
      ${addr.address}, ${addr.city}, ${addr.state} - ${addr.pincode}<br/>
      Phone: ${addr.phone}
    </div>
  `;

  await sendEmail({
    to,
    subject: `ShopSphere Order Confirmed (#${order._id})`,
    html: simpleLayout("Order Confirmed", bodyHtml),
  });
};

/**
 * Sends a simple order status update email.
 */
const sendOrderStatusEmail = async (order) => {
  const to = order?.shippingAddress?.email;
  if (!to) return;

  const addr = order.shippingAddress;
  const bodyHtml = `
    <p style="margin:0 0 14px 0; font-size:14px; color:#475569; line-height:1.5;">
      Hi <strong>${addr.fullName}</strong>, the status of your order <strong>#${order._id}</strong> has been updated.
    </p>

    <div style="padding:14px; background-color:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; font-size:14px; line-height:1.6;">
      <strong>New Status:</strong> <span style="color:#2563eb; font-weight:700;">${order.status}</span><br/>
      <strong>Total Amount:</strong> ₹${Number(order.totalAmount).toLocaleString("en-IN")}<br/>
      <strong>Delivery Address:</strong> ${addr.address}, ${addr.city}, ${addr.state} - ${addr.pincode}
    </div>
  `;

  await sendEmail({
    to,
    subject: `ShopSphere Order ${order.status} (#${order._id})`,
    html: simpleLayout(`Order ${order.status}`, bodyHtml),
  });
};

module.exports = {
  sendEmail,
  sendOrderConfirmationEmail,
  sendOrderStatusEmail,
};
