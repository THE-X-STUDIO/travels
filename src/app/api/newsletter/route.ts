import { db } from "@/db";
import { newsletterSignups } from "@/db/schema";

export const dynamic = "force-dynamic";

function isEmail(value: string) {
  return /^\S+@\S+\.\S+$/.test(value);
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as { email?: unknown; source?: unknown };
    const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
    const source = typeof payload.source === "string" ? payload.source.trim() : "website";

    if (!isEmail(email)) {
      return Response.json(
        { ok: false, errors: { email: "Please enter a valid email address." } },
        { status: 400 },
      );
    }

    await db.insert(newsletterSignups).values({ email, source: source || "website" });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Newsletter signup failed", error);
    return Response.json(
      { ok: false, message: "We could not save your signup. Please try again." },
      { status: 500 },
    );
  }
}
