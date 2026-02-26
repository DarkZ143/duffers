export const runtime = "nodejs";

import { adminDb } from "@/lib/firebaseAdmin";

export async function GET() {
    try {
        const snap = await adminDb
            .collection("subscribers")
            .get();

        const subscribers = snap.docs.map((doc) => ({
            id: doc.id,
            email: doc.data().email,
        }));

        return Response.json(subscribers);

    } catch (error) {
        console.error("Fetch subscribers error:", error);

        return Response.json([], { status: 200 });
    }
}