import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Template from "@/models/Template";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const trending = searchParams.get("trending");

    let query: any = {};
    if (category && category !== "all") {
      query.category = category;
    }
    if (trending === "true") {
      query.isTrending = true;
    }

    const templates = await Template.find(query).sort({ _id: -1 });
    return NextResponse.json(templates);
  } catch (error) {
    console.error("Templates fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch templates" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const template = await Template.create(body);
    return NextResponse.json(template, { status: 201 });
  } catch (error) {
    console.error("Template creation error:", error);
    return NextResponse.json({ error: "Failed to create template" }, { status: 500 });
  }
}
