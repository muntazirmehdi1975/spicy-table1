import nodemailer from 'nodemailer';

function getTransporter() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

export async function sendOrderConfirmation(order) {
  const transporter = getTransporter();
  if (!transporter) {
    console.log('SMTP not configured. Skipping confirmation email.');
    return;
  }

  const itemRows = order.items
    .map((item) => `<li>${item.name} x ${item.quantity} - Rs. ${item.price * item.quantity}</li>`)
    .join('');

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || 'Spice Table <orders@spicetable.local>',
    to: order.customer.email,
    subject: `Order confirmed: ${order.orderNumber}`,
    html: `
      <h2>Thank you, ${order.customer.name}!</h2>
      <p>Your order <strong>${order.orderNumber}</strong> has been received.</p>
      <ul>${itemRows}</ul>
      <p><strong>Total bill:</strong> Rs. ${order.total}</p>
      <p><strong>Delivery address:</strong> ${order.deliveryAddress}</p>
      <p><strong>Estimated delivery:</strong> ${order.estimatedDeliveryTime}</p>
    `
  });
}
