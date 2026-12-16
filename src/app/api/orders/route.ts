import { NextResponse } from "next/server";
import { createOrder, getOrderByCode } from "@/lib/db";
import type { OrderItem } from "@/lib/types";

export async function GET(request: Request) {
  const code = new URL(request.url).searchParams.get("code");
  if (!code) return NextResponse.json({ error: "Reference required" }, { status: 400 });
  const order = getOrderByCode(code.toUpperCase());
  if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });
  return NextResponse.json(order);
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    customer_name?: string;
    customer_email?: string;
    customer_phone?: string;
    items?: OrderItem[];
    subtotal?: number;
    delivery_preference?: string;
    address?: string;
    instructions?: string;
  };
  if (!body.customer_name?.trim() || !body.items?.length || typeof body.subtotal !== "number") {
    return NextResponse.json({ error: "Customer name, items and subtotal are required" }, { status: 400 });
  }
  const order = createOrder({
    customer_name: body.customer_name.trim(),
    customer_email: body.customer_email ?? "",
    customer_phone: body.customer_phone ?? "",
    items: body.items,
    subtotal: body.subtotal,
    delivery_preference: body.delivery_preference ?? "delivery",
    address: body.address ?? "",
    instructions: body.instructions ?? "",
  });
  return NextResponse.json({ code: order.code, ok: true }, { status: 201 });
}
