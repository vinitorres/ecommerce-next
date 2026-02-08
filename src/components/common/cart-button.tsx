"use client"

import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/store/use-cart-store"

export function CartButton() {
    const { items, toggleCart } = useCartStore()

    return (
        <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={toggleCart}
        >
            <ShoppingCart className="h-6 w-6" />
            {items.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground font-bold">
                    {items.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
            )}
            <span className="sr-only">Open cart</span>
        </Button>
    )
}
