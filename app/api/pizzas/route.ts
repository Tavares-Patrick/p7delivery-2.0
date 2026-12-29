import { getAllProducts } from "@/services/product";
import { NextResponse } from "next/server";

export async function GET() {
  const pizzas = await getAllProducts();

  const response = pizzas.map((pizza) => ({
    ...pizza,
    image: pizza.imageUrl
      ? `${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/pizzas/${pizza.imageUrl}`
      : null,
  }));

  return NextResponse.json(response);
}