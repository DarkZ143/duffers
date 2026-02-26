export const runtime = "nodejs";

import nodemailer from "nodemailer";
import { adminDb } from "@/lib/firebaseAdmin";

export async function POST(req: Request) {
    try {
        const { subject, message } = await req.json();

        if (!subject || !message) {
            return Response.json(
                { error: "Subject & message required" },
                { status: 400 }
            );
        }

        // 🔥 Fetch subscribers from Firestore
        const snap = await adminDb
            .collection("subscribers")
            .get();

        const emails = snap.docs.map(
            (doc) => doc.data().email
        );

        if (emails.length === 0) {
            return Response.json(
                { error: "No subscribers found" },
                { status: 404 }
            );
        }

        // ✉️ Nodemailer transporter
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        // 🚀 Send broadcast
        for (const email of emails) {
            await transporter.sendMail({
                from: `"Duffers Broadcast" <${process.env.EMAIL_USER}>`,
                to: email,
                subject,
                html: `
          <div style="font-family:sans-serif;padding:20px">
            <img src="https://duffers.netlify.app/logo.png" width="60"/>
            <h2>${subject}</h2>
            <p>${message}</p>
            <hr/>
            <small>Duffers Team</small>
          </div>
        `,
            });
        }

        // 💾 Save broadcast history
        await adminDb.collection("broadcasts").add({
            subject,
            message,
            totalRecipients: emails.length,
            sentAt: new Date(),
        });

        return Response.json({
            success: true,
            sentTo: emails.length,
        });

    } catch (error) {
        console.error("🔥 Broadcast Error:", error);

        return Response.json(
            { error: String(error) },
            { status: 500 }
        );
    }
}