"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Product } from "@/core/types/product"
import { Button } from "@/components/ui/button"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { ProductImage } from "@/components/ui/product-image"

export default function MyProductsPage() {
    const router = useRouter()
    const { isAuthenticated, user } = useAuth()
    const [products, setProducts] = React.useState<Product[]>([])
    const [isLoading, setIsLoading] = React.useState(true)

    React.useEffect(() => {
        // Redirect if not authenticated or not admin
        if (!isAuthenticated || user?.role !== "ADMIN") {
            router.push("/")
            return
        }

        // Fetch user's products
        fetchProducts()
    }, [isAuthenticated, user, router])

    const fetchProducts = async () => {
        try {
            setIsLoading(true)
            const response = await fetch("/api/products")
            if (response.ok) {
                const data = await response.json()
                setProducts(data)
            }
        } catch (error) {
            console.error("Error fetching products:", error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this product?")) return

        try {
            const token = localStorage.getItem("authToken")

            if (!token) {
                alert("Not authenticated")
                return
            }

            const response = await fetch(`/api/products/${id}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`,
                },
            })

            if (response.ok) {
                setProducts(products.filter((p) => p.id !== id))
            } else {
                alert("Failed to delete product")
            }
        } catch (error) {
            console.error("Error deleting product:", error)
            alert("Failed to delete product")
        }
    }

    if (!isAuthenticated || user?.role !== "ADMIN") {
        return null
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                        Meus Produtos
                    </h1>
                    <p className="mt-2 text-gray-500 dark:text-gray-400">
                        Gerencie seus produtos cadastrados na plataforma
                    </p>
                </div>
                <Button onClick={() => router.push("/my-products/new")}>
                    <Plus className="mr-2 h-4 w-4" />
                    Novo Produto
                </Button>
            </div>

            {isLoading ? (
                <div className="text-center py-12">
                    <p className="text-gray-500 dark:text-gray-400">Carregando...</p>
                </div>
            ) : products.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-gray-300 dark:border-gray-700 rounded-lg">
                    <Plus className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
                        Nenhum produto
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Comece criando seu primeiro produto.
                    </p>
                    <div className="mt-6">
                        <Button onClick={() => router.push("/my-products/new")}>
                            <Plus className="mr-2 h-4 w-4" />
                            Novo Produto
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="group relative border rounded-lg overflow-hidden bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="aspect-square relative w-full overflow-hidden bg-gray-200 dark:bg-gray-800">
                                <ProductImage
                                    src={product.imageUrl || product.image || "/placeholder.svg"}
                                    alt={product.name}
                                    fill
                                    className="object-cover object-center"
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
                                    <span className="text-xl font-bold text-primary">
                                        ${product.price ? product.price.toFixed(2) : "0.00"}
                                    </span>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            onClick={() => router.push(`/my-products/${product.id}/edit`)}
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            onClick={() => handleDelete(product.id)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
