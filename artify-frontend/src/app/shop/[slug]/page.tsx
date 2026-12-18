"use client";

import ProductDetailsSkeleton from "@/src/components/shop/common/ProductDetailsSkeleton";
import ProductTabsSkeleton from "@/src/components/shop/common/ProductTabsSkeleton";
import RelatedProductsSkeleton from "@/src/components/shop/common/RelatedProductsSkeleton";
import ProductDetails from "@/src/components/shop/product/ProductDetails";
import ProductTabs from "@/src/components/shop/product/ProductTabs";
import RelatedProducts from "@/src/components/shop/product/RelatedProducts";
import { products } from "@/src/data/products";
import { notFound, useParams } from "next/navigation";


export default function ProductPage() {
    const isLoading = false; // later this may be true while fetching API data
    const { slug } = useParams<{ slug: string }>();
    const product = products.find((p) => p.slug === slug);
    if (!product) notFound();

    return (
        <>
            {isLoading ? <ProductDetailsSkeleton /> : <ProductDetails product={product} />}
            {isLoading ? <ProductTabsSkeleton /> : <ProductTabs />}
            {isLoading ? <RelatedProductsSkeleton /> : <RelatedProducts />}
        </>
    );
}