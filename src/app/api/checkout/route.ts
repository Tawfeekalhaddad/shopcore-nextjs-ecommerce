import { PRODUCTS } from "../../../data/products";

export interface CartItem {
  productId: string;
  quantity: number;
}

export function calculateOrderTotalCents(items: CartItem[]): number {
  return items.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    if (!product || item.quantity <= 0) {
      throw new Error(`Invalid cart item: ${item.productId}`);
    }
    return sum + product.priceCents * item.quantity;
  }, 0);
}

export async function POST(req: Request) {
  const { items } = (await req.json()) as { items: CartItem[] };
  const totalCents = calculateOrderTotalCents(items);
  return Response.json({
    ok: true,
    currency: "usd",
    totalCents,
    provider: "stripe-checkout",
  });
}
