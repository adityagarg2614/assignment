import { NextResponse } from "next/server";
import { seed } from "@/lib/seed";

export async function GET() {
  try {
    await seed();
    return NextResponse.json({ message: "Seeded successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Seed failed" }, { status: 500 });
  }
}
