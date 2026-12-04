// here is your api route for getting a single coffee by id


import { coffee } from "@/mock/coffee";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const selectedCoffee = coffee.find((item) => item.id === id);

  if (!selectedCoffee) {
    return NextResponse.json(
      { message: "Coffee not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(selectedCoffee);
}



