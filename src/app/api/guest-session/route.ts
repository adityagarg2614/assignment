import { NextRequest, NextResponse } from "next/server";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("wishify_guest", "1", {
    ...cookieOptions,
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}

export async function GET(req: NextRequest) {
  const isGuest = req.cookies.get("wishify_guest")?.value === "1";
  return NextResponse.json({ isGuest });
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("wishify_guest", "", {
    ...cookieOptions,
    maxAge: 0,
  });

  return response;
}
