import { coffee } from "@/mock/coffee";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(coffee);
}
