import { NextResponse } from "next/server";
import { BookingRequest } from "@/types";

export async function POST(request: Request) {
  try {
    const body: BookingRequest = await request.json();

    if (!body.fullName || !body.phone || !body.preferredDate) {
      return NextResponse.json(
        { error: "Missing required fields: fullName, phone, preferredDate" },
        { status: 400 }
      );
    }

    const bookingId = "PSF-" + Math.floor(100000 + Math.random() * 900000);
    const booking = {
      ...body,
      id: bookingId,
      createdAt: new Date().toISOString(),
      status: "confirmed",
    };

    // In production, save to database or trigger email/WhatsApp notification webhook
    return NextResponse.json({
      success: true,
      message: "Consultation appointment booked successfully",
      booking,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to process booking request" },
      { status: 500 }
    );
  }
}

