import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const cartItems = await prisma.cartItem.findMany({
      include: { user: true, product: true },
    });
    return NextResponse.json(cartItems);
  } catch (error) {
    console.error("Error fetching cart items:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const cartItem = await prisma.cartItem.create({
      data: {
        userId: data.userId,
        productId: data.productId,
        quantity: data.quantity ?? 1,
      },
      include: { product: true },
    });
    return NextResponse.json(cartItem);
  } catch (error) {
    console.error("Error creating cart item:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
