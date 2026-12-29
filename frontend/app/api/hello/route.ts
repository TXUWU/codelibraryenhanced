import { NextResponse } from "next/server";

export async function GET() {
  try {
    const backendUrl = process.env.BACKEND_URL;

    if (!backendUrl) {
      throw new Error("Backend URL is missing");
    }

    const response = await fetch(
      `${backendUrl}/api/hello`
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Backend request failed" },
        { status: 502 }
      );
    }

    const data = await response.json();

    return NextResponse.json(data);

  } catch (error) {
    console.error("Backend connection error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}