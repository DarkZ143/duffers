export const runtime = "nodejs";

import { adminDb } from "@/lib/firebaseAdmin";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return Response.json({ error: "Email required" }, { status: 400 });
    }

    // Check duplicate
    const snap = await adminDb
      .collection("subscribers")
      .where("email", "==", email)
      .get();

    if (!snap.empty) {
      return Response.json(
        { error: "Already subscribed" },
        { status: 409 }
      );
    }

    await adminDb.collection("subscribers").add({
      email,
      createdAt: new Date(),
    });

    return Response.json({ success: true });

  } catch (error) {
    console.error("🔥 SUBSCRIBE ERROR:", error);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}