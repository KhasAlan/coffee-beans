import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const coffee = await prisma.coffee.findMany();

    return NextResponse.json(coffee);
  } catch (error) {
    console.error("Failed to fetch coffee:", error);

    return NextResponse.json(
      { message: "Failed to fetch coffee" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name =
      typeof body.name === "string" ? body.name.trim() : "";

    const basePrice = Number(body.base_price);

    if (
      !name ||
      body.base_price === undefined ||
      body.base_price === null ||
      body.base_price === "" ||
      !Number.isFinite(basePrice)
    ) {
      return NextResponse.json(
        { message: "Name and base_price are required" },
        { status: 400 }
      );
    }

    const { id, ...rest } = body;

    const newCoffee = await prisma.coffee.create({
      data: {
        ...rest,
        name,
        base_price: basePrice,
      },
    });

    return NextResponse.json(newCoffee, { status: 201 });
  } catch (error) {
    console.error("Failed to create coffee:", error);

    return NextResponse.json(
      { message: "Failed to create coffee" },
      { status: 500 }
    );
  }
}