"use client"

import { Product } from "@/core/types/product"
import { Button } from "@/components/ui/button"
import { ProductImage } from "@/components/ui/product-image"
import { useCartStore } from "@/store/use-cart-store"

interface ProductCardProps {
    product: Product
}

export function ProductCard({ product }: ProductCardProps) {
    const addToCart = useCartStore((state) => state.addToCart)
    const openCart = useCartStore((state) => state.openCart)

    const handleAddToCart = () => {
        addToCart(product)
        openCart()
    }

    // Handle potential null image with local placeholder
    const imageSrc = product.imageUrl || product.image || "/placeholder.svg"

    return (
        <div className="group relative border rounded-lg overflow-hidden bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
            <div className="aspect-square relative w-full overflow-hidden bg-gray-200 dark:bg-gray-800">
                <ProductImage
                    src={imageSrc}
                    alt={product.name}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
            </div>
            <div className="p-4 space-y-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 truncate">
                    {product.name}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-2">
                    {product.description}
                </p>
                <div className="flex items-center justify-between pt-2">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {/* Format number (from BigDecimal) to currency with 2 decimals */}
                        ${product.price ? product.price.toFixed(2) : "0.00"}
                    </p>
                    <Button onClick={handleAddToCart} size="sm">
                        Add to Cart
                    </Button>
                </div>
            </div>
        </div>
    )
}
