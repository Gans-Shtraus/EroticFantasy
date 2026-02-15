import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const orderItems = await prisma.orderItem.findMany({
      include: { order: true, product: true },
    });
    return NextResponse.json(orderItems);
  } catch (error) {
    console.error("Error fetching order items:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// Для краткости опущены PUT/DELETE — логика аналогична другим эндпоинтам
