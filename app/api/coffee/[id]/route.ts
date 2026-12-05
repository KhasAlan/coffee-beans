// here is your api route for getting a single coffee by id


import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{ id: string }>;
};

// GET - Get one coffee
export async function GET(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    const selectedCoffee = await prisma.coffee.findUnique({
      where: { id },
    });

    if (!selectedCoffee) {
      return NextResponse.json(
        { message: "Coffee not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(selectedCoffee);
  } catch (error) {
    console.error("Failed to fetch coffee:", error);

    return NextResponse.json(
      { message: "Coffee not found" },
      { status: 404 }
    );
  }
}

// PATCH - Update one coffee
export async function PATCH(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;
    const body = await request.json();

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body) ||
      Object.keys(body).length === 0
    ) {
      return NextResponse.json(
        { message: "Update data is required" },
        { status: 400 }
      );
    }

    if (
      "name" in body &&
      (typeof body.name !== "string" || !body.name.trim())
    ) {
      return NextResponse.json(
        { message: "Name cannot be empty" },
        { status: 400 }
      );
    }

    if (
      "base_price" in body &&
      (body.base_price === null ||
        body.base_price === "" ||
        !Number.isFinite(Number(body.base_price)))
    ) {
      return NextResponse.json(
        { message: "Invalid base_price" },
        { status: 400 }
      );
    }

    const { id: ignoredId, ...data } = body;

    if ("name" in data) {
      data.name = data.name.trim();
    }

    if ("base_price" in data) {
      data.base_price = Number(data.base_price);
    }

    const updatedCoffee = await prisma.coffee.update({
      where: { id },
      data,
    });

    return NextResponse.json(updatedCoffee);
  } catch (error) {
    console.error("Failed to update coffee:", error);

    return NextResponse.json(
      { message: "Coffee not found or update failed" },
      { status: 404 }
    );
  }
}

// DELETE - Delete one coffee
export async function DELETE(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    const deletedCoffee = await prisma.coffee.delete({
      where: { id },
    });

    return NextResponse.json({
      message: "Coffee deleted successfully",
      coffee: deletedCoffee,
    });
  } catch (error) {
    console.error("Failed to delete coffee:", error);

    return NextResponse.json(
      { message: "Coffee not found" },
      { status: 404 }
    );
  }
}



