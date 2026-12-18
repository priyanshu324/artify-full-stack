import ProductDetails from "@/src/components/shop/product/ProductDetails";
import { products } from "@/src/data/products";
import { notFound } from "next/navigation";

interface Props {
    params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: Props) {
    const { slug } = await params;
    const product = products.find((p) => p.slug === slug);
    if (!product) return notFound();

    return <ProductDetails product={product} />;
}
