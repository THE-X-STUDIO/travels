import { db } from "@/db";
import { bookings } from "@/db/schema";

export const dynamic = "force-dynamic";

type BookingPayload = {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  destination?: unknown;
  travelDate?: unknown;
  travelers?: unknown;
  budget?: unknown;
  message?: unknown;
};

function asText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isEmail(value: string) {
  return /^\S+@\S+\.\S+$/.test(value);
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as BookingPayload;
    const fullName = asText(payload.fullName);
    const email = asText(payload.email).toLowerCase();
    const destination = asText(payload.destination);
    const phone = asText(payload.phone);
    const travelDate = asText(payload.travelDate);
    const budget = asText(payload.budget);
    const message = asText(payload.message);
    const travelers = Number(payload.travelers ?? 2);

    const errors: Record<string, string> = {};

    if (fullName.length < 2) errors.fullName = "Please enter your full name.";
    if (!isEmail(email)) errors.email = "Please enter a valid email address.";
    if (destination.length < 2) errors.destination = "Please choose a destination.";
    if (!Number.isInteger(travelers) || travelers < 1 || travelers > 40) {
      errors.travelers = "Travelers must be between 1 and 40.";
    }

    if (Object.keys(errors).length > 0) {
      return Response.json({ ok: false, errors }, { status: 400 });
    }

    const [created] = await db
      .insert(bookings)
      .values({
        fullName,
        email,
        phone: phone || null,
        destination,
        travelDate: travelDate || null,
        travelers,
        budget: budget || null,
        message: message || null,
      })
      .returning({ id: bookings.id });

    return Response.json({ ok: true, id: created.id });
  } catch (error) {
    console.error("Booking request failed", error);
    return Response.json(
      { ok: false, message: "We could not submit your trip request. Please try again." },
      { status: 500 },
    );
  }
}
