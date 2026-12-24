import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "healthy",
    application: "NEXUS AI",
    framework: "Next.js",
    timestamp: new Date().toISOString(),
  });
}
