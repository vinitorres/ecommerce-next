"use client"

import * as React from "react"
import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function EditProductPage() {
    const router = useRouter()
    const params = useParams()
    const { isAuthenticated, user } = useAuth()
    const [formData, setFormData] = React.useState({
        name: "",
        description: "",
        price: "",
        imageUrl: "",
    })
    const [isLoading, setIsLoading] = React.useState(false)
    const [isFetching, setIsFetching] = React.useState(true)
    const [error, setError] = React.useState("")

    React.useEffect(() => {
        // Redirect if not authenticated or not admin
        if (isAuthenticated === false || (user && user.role !== "ADMIN")) {
            router.push("/")
        }
    }, [isAuthenticated, user, router])

    React.useEffect(() => {
        // Only fetch if authenticated and admin
        if (!isAuthenticated || !user || user.role !== "ADMIN" || !params.id) {
            return
        }

        // Fetch product data
        const fetchProduct = async () => {
            try {
                const response = await fetch(`/api/products/${params.id}`)

                if (!response.ok) {
                    const errorText = await response.text()
                    throw new Error("Product not found")
                }

                const product = await response.json()

                setFormData({
                    name: product.name || "",
                    description: product.description || "",
                    price: product.price ? product.price.toString() : "",
                    imageUrl: product.imageUrl || "",
                })
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to load product")
            } finally {
                setIsFetching(false)
            }
        }

        fetchProduct()
    }, [isAuthenticated, user, params.id])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError("")

        try {
            const token = localStorage.getItem("authToken")

            if (!token) {
                throw new Error("Not authenticated")
            }

            const response = await fetch(`/api/products/${params.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify({
                    name: formData.name,
                    description: formData.description,
                    price: parseFloat(formData.price),
                    imageUrl: formData.imageUrl || "/placeholder.svg",
                }),
            })

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ error: "Failed to update product" }))
                throw new Error(errorData.error || "Failed to update product")
            }

            // Redirect to my products page
            router.push("/my-products")
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to update product")
        } finally {
            setIsLoading(false)
        }
    }

    if (!isAuthenticated || user?.role !== "ADMIN") {
        return null
    }

    if (isFetching) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <p className="text-muted-foreground">Loading product...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <Link
                    href="/my-products"
                    className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar para Meus Produtos
                </Link>
                <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                    Editar Produto
                </h1>
                <p className="mt-2 text-gray-500 dark:text-gray-400">
                    Atualize as informações do produto
                </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-md text-sm">
                            {error}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label
                            htmlFor="name"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            Nome do Produto *
                        </label>
                        <input
                            id="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                            }
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="Ex: Notebook Dell Inspiron"
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="description"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            Descrição *
                        </label>
                        <textarea
                            id="description"
                            required
                            rows={4}
                            value={formData.description}
                            onChange={(e) =>
                                setFormData({ ...formData, description: e.target.value })
                            }
                            className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="Descreva as características e benefícios do produto..."
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="price"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            Preço (USD) *
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                                $
                            </span>
                            <input
                                id="price"
                                type="number"
                                step="0.01"
                                min="0"
                                required
                                value={formData.price}
                                onChange={(e) =>
                                    setFormData({ ...formData, price: e.target.value })
                                }
                                className="flex h-10 w-full rounded-md border border-input bg-background pl-7 pr-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                placeholder="99.99"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="imageUrl"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            URL da Imagem
                        </label>
                        <input
                            id="imageUrl"
                            type="url"
                            value={formData.imageUrl}
                            onChange={(e) =>
                                setFormData({ ...formData, imageUrl: e.target.value })
                            }
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="https://exemplo.com/imagem.jpg"
                        />
                        <p className="text-xs text-muted-foreground">
                            Deixe em branco para usar uma imagem padrão
                        </p>
                    </div>

                    <div className="flex gap-4 pt-4">
                        <Button
                            type="submit"
                            className="flex-1"
                            disabled={isLoading}
                        >
                            {isLoading ? "Salvando..." : "Salvar Alterações"}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => router.push("/my-products")}
                        >
                            Cancelar
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}
