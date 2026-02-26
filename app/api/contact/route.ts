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

        // 2️⃣ Ultra Realistic Auto Reply — Duffers Branded
        await transporter.sendMail({
            from: `"Duffers Team" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "🚀 We received your message — Duffers Support",

            html: `
  <!DOCTYPE html>
  <html>
  <body style="
    margin:0;
    padding:0;
    background:#0b0b0f;
    font-family:Segoe UI,Roboto,Helvetica,Arial,sans-serif;
  ">

    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center">

          <!-- MAIN CARD -->
          <table width="600" cellpadding="0" cellspacing="0"
          style="
            background:#111118;
            border-radius:16px;
            overflow:hidden;
            box-shadow:0 0 40px rgba(0,0,0,0.8);
          ">

            <!-- HEADER -->
            <tr>
              <td align="center"
              style="
                padding:30px;
                background:black;
              ">

                <img
                  src="https://duffers.netlify.app/logo.png"
                  width="140"
                  alt="Duffers Logo"
                  style="display:block;"
                />

              </td>
            </tr>

            <!-- TITLE -->
            <tr>
              <td align="center"
              style="padding:30px 40px 10px 40px;">

                <h1 style="
                  margin:0;
                  font-size:26px;
                  color:#ffffff;
                  font-weight:600;
                ">
                  Message Received ✅
                </h1>

                <p style="
                  margin-top:8px;
                  color:#9ca3af;
                  font-size:14px;
                ">
                  Duffers Support Team
                </p>

              </td>
            </tr>

            <!-- BODY -->
            <tr>
              <td style="
                padding:20px 40px;
                color:#e5e7eb;
                font-size:15px;
                line-height:1.6;
              ">

                <p style="margin-top:0;">
                  Hello <b>${name}</b> 👋,
                </p>

                <p>
                  Thank you for contacting <b>Duffers</b>.
                  We’ve successfully received your message
                  and our team is reviewing it.
                </p>

                <p>
                  You can expect a reply within
                  <b>12–24 hours</b>.
                </p>

                <!-- MESSAGE PREVIEW CARD -->
                <table width="100%" cellpadding="0" cellspacing="0"
                style="
                  margin:25px 0;
                  background:#0b0b0f;
                  border:1px solid #1f2937;
                  border-radius:12px;
                ">

                  <tr>
                    <td style="
                      padding:16px;
                      font-size:14px;
                      color:#9ca3af;
                    ">
                      <b>Your Message:</b><br/><br/>
                      "${message}"
                    </td>
                  </tr>

                </table>

                <!-- CTA BUTTON -->
                <table cellpadding="0" cellspacing="0" align="center">
                  <tr>
                    <td align="center"
                    style="
                      background:linear-gradient(90deg,#0ea5e9,#a855f7);
                      padding:12px 28px;
                      border-radius:8px;
                    ">

                      <a href="https://duffers.netlify.app"
                      style="
                        color:#ffffff;
                        text-decoration:none;
                        font-weight:600;
                        font-size:14px;
                      ">
                        Open Duffers
                      </a>

                    </td>
                  </tr>
                </table>

              </td>
            </tr>

            <!-- FOOTER -->
            <tr>
              <td style="
                padding:25px;
                background:#0b0b0f;
                color:#6b7280;
                font-size:13px;
                text-align:center;
              ">

                <p style="margin:0;">
                  © ${new Date().getFullYear()} Duffers Inc.
                </p>

                <p style="margin:6px 0 0;">
                  Building the communication layer
                  of the modern internet.
                </p>

                <p style="margin:10px 0 0;">
                  🌐 https://duffers.netlify.app
                </p>

              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>

  </body>
  </html>
  `,
        });

        return new Response("Success", { status: 200 });

    } catch (_error) {
        return new Response("Server Error", { status: 500 });
    }
}