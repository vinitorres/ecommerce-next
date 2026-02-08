
"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useCartStore } from "@/store/use-cart-store"
import { useAuth } from "@/contexts/auth-context"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { SuccessModal } from "@/components/ui/success-modal"

export function CartDrawer() {
    const router = useRouter()
    const { isAuthenticated, user } = useAuth()
    const { isOpen, closeCart, items, removeFromCart, updateQuantity, getTotal, clearCart } = useCartStore()
    const [showSuccess, setShowSuccess] = React.useState(false)

    // Hydration fix for zustand
    const [mounted, setMounted] = React.useState(false)
    React.useEffect(() => setMounted(true), [])

    if (!mounted) return null

    const handleCheckout = async () => {
        await clearCart()
        closeCart()
        setShowSuccess(true)
    }

    const handleLogin = () => {
        closeCart()
        router.push("/login")
    }

    return (
        <>
            <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
                <SheetContent side="right" className="w-full sm:max-w-md flex flex-col">
                    <SheetHeader>
                        <SheetTitle>Your Cart</SheetTitle>
                        <SheetDescription>
                            {items.length === 0 ? "Your cart is currently empty." : `You have ${items.length} items in your cart.`}
                        </SheetDescription>
                    </SheetHeader>

                    {!isAuthenticated ? (
                        <div className="flex flex-col items-center justify-center flex-1 space-y-4">
                            <p className="text-center text-muted-foreground">
                                Please log in to view your cart items and proceed to checkout.
                            </p>
                            <Button onClick={handleLogin}>Log In</Button>
                        </div>
                    ) : (
                        <>
                            <div className="flex-1 overflow-y-auto py-4">
                                {items.length === 0 ? (
                                    <div className="flex h-full items-center justify-center text-muted-foreground">
                                        Start adding products!
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {items.map((item) => (
                                            <div key={item.id} className="flex items-center space-x-4">
                                                <div className="relative h-16 w-16 overflow-hidden rounded bg-gray-100 dark:bg-gray-800">
                                                    <img
                                                        src={item.imageUrl || item.image || "/placeholder.svg"}
                                                        alt={item.name}
                                                        className="h-full w-full object-cover"
                                                        onError={(e) => (e.currentTarget.src = '/placeholder.svg')}
                                                    />
                                                </div>
                                                <div className="flex-1 space-y-1">
                                                    <h4 className="text-sm font-medium leading-none text-gray-900 dark:text-gray-100">{item.name}</h4>
                                                    <p className="text-sm text-muted-foreground">
                                                        ${item.price.toFixed(2)}
                                                    </p>
                                                    <div className="flex items-center text-sm">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                            className="px-2 py-1 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
                                                        >-</button>
                                                        <span className="mx-2 text-gray-900 dark:text-gray-100">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                            className="px-2 py-1 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
                                                        >+</button>
                                                    </div>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => removeFromCart(item.id)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {items.length > 0 && (
                                <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-4">
                                    <div className="flex justify-between font-medium text-gray-900 dark:text-gray-100">
                                        <span>Total</span>
                                        <span>${getTotal().toFixed(2)}</span>
                                    </div>
                                    <Button className="w-full" onClick={handleCheckout}>
                                        Proceed to Checkout
                                    </Button>
                                </div>
                            )}
                        </>
                    )}
                </SheetContent>
            </Sheet>

            <SuccessModal
                open={showSuccess}
                onClose={() => setShowSuccess(false)}
                title="Purchase Successful!"
                message="Your order has been placed successfully. Thank you for your purchase!"
            />
        </>
    )
}
