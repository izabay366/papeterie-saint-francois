import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.customerName || !body.customerPhone) {
      return NextResponse.json(
        { error: "Customer name and phone number are required" },
        { status: 400 }
      );
    }

    const quoteId = "QTE-" + Math.floor(10000 + Math.random() * 90000);

    return NextResponse.json({
      success: true,
      quoteId,
      message: "Quote and print order inquiry received",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to process quote" },
      { status: 500 }
    );
  }
}

