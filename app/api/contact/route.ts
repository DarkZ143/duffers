/* eslint-disable @typescript-eslint/no-unused-vars */
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return new Response("Missing fields", { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 1️⃣ Mail to You
    await transporter.sendMail({
      from: `"Duffers Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `New Contact: ${subject}`,
      html: `
        <h2>New Message from Duffers</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    });

    // 2️⃣ Auto Reply to User
    await transporter.sendMail({
      from: `"Duffers Team" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "We received your message 🚀",
      html: `
        <h2>Hello ${name},</h2>
        <p>Thanks for contacting Duffers.</p>
        <p>We’ve received your message and will get back to you soon.</p>
        <br/>
        <p>– Duffers Team</p>
      `,
    });

    return new Response("Success", { status: 200 });

  } catch (_error) {
    return new Response("Server Error", { status: 500 });
  }
}