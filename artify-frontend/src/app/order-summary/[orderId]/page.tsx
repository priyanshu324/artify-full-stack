// src/app/order-summary/[orderId]/page.tsx
import OrderSummary from "@/src/components/orders/OrderSummary";
import { orders } from "@/src/data/orders";

/**
 * Server component page for Order Summary.
 * In Next 16 `params` is a Promise and must be awaited.
 */
export default async function OrderSummaryPage({
    params,
}: {
    params: Promise<{ orderId: string }>;
}) {
    const { orderId } = await params;
    const order = orders.find((o) => o.orderId === orderId);

    if (!order) {
        return <div className="py-20 text-center">Not found</div>;
    }

    return <OrderSummary order={order} />;
}