
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/core/types/product';

interface CartItem extends Product {
    quantity: number;
}

interface CartStore {
    isOpen: boolean;
    items: CartItem[];
    toggleCart: () => void;
    openCart: () => void;
    closeCart: () => void;
    addToCart: (product: Product) => Promise<void>;
    removeFromCart: (productId: number) => Promise<void>;
    updateQuantity: (productId: number, quantity: number) => Promise<void>;
    clearCart: () => Promise<void>;
    getTotal: () => number;
    loadCart: () => Promise<void>;
}

async function getAuthToken(): Promise<string | null> {
    return localStorage.getItem('authToken');
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            isOpen: false,
            items: [],
            toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
            openCart: () => set({ isOpen: true }),
            closeCart: () => set({ isOpen: false }),

            loadCart: async () => {
                const token = await getAuthToken();
                if (!token) return;

                try {
                    const response = await fetch('/api/cart', {
                        headers: {
                            'Authorization': `Bearer ${token}`,
                        },
                    });

                    if (response.ok) {
                        const data = await response.json();
                        // Transform backend response to match our frontend structure
                        const items = data.items?.map((item: any) => ({
                            id: item.product.id,
                            name: item.product.name,
                            description: item.product.description,
                            price: item.product.price, // BigDecimal is already converted to number in JSON
                            imageUrl: item.product.imageUrl,
                            image: item.product.image,
                            quantity: item.quantity,
                        })) || [];
                        set({ items });
                    }
                } catch (error) {
                    console.error('Failed to load cart:', error);
                }
            },

            addToCart: async (product) => {
                const token = await getAuthToken();

                // Optimistic update
                set((state) => {
                    const existingItem = state.items.find(item => item.id === product.id);
                    if (existingItem) {
                        return {
                            items: state.items.map(item =>
                                item.id === product.id
                                    ? { ...item, quantity: item.quantity + 1 }
                                    : item
                            ),
                        };
                    }
                    return { items: [...state.items, { ...product, quantity: 1 }] };
                });

                // Sync with backend
                if (token) {
                    try {
                        await fetch('/api/cart', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${token}`,
                            },
                            body: JSON.stringify({
                                productId: product.id,
                                quantity: 1,
                            }),
                        });
                    } catch (error) {
                        console.error('Failed to sync cart with backend:', error);
                    }
                }
            },

            removeFromCart: async (productId) => {
                const token = await getAuthToken();

                // Optimistic update
                set((state) => ({
                    items: state.items.filter(item => item.id !== productId)
                }));

                // Sync with backend
                if (token) {
                    try {
                        await fetch(`/api/cart/items/${productId}`, {
                            method: 'DELETE',
                            headers: {
                                'Authorization': `Bearer ${token}`,
                            },
                        });
                    } catch (error) {
                        console.error('Failed to remove item from backend:', error);
                    }
                }
            },

            updateQuantity: async (productId, quantity) => {
                if (quantity <= 0) {
                    await get().removeFromCart(productId);
                    return;
                }

                const token = await getAuthToken();

                // Optimistic update
                set((state) => ({
                    items: state.items.map(item =>
                        item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
                    )
                }));

                // For update, we add the difference to the backend
                if (token) {
                    try {
                        const currentItem = get().items.find(item => item.id === productId);
                        if (currentItem) {
                            const delta = quantity - currentItem.quantity;
                            if (delta !== 0) {
                                await fetch('/api/cart', {
                                    method: 'POST',
                                    headers: {
                                        'Content-Type': 'application/json',
                                        'Authorization': `Bearer ${token}`,
                                    },
                                    body: JSON.stringify({
                                        productId,
                                        quantity: delta,
                                    }),
                                });
                            }
                        }
                    } catch (error) {
                        console.error('Failed to update quantity on backend:', error);
                    }
                }
            },

            clearCart: async () => {
                const token = await getAuthToken();

                // Clear locally first
                set({ items: [] });

                // Sync with backend
                if (token) {
                    try {
                        await fetch('/api/cart/clear', {
                            method: 'DELETE',
                            headers: {
                                'Authorization': `Bearer ${token}`,
                            },
                        });
                    } catch (error) {
                        console.error('Failed to clear cart on backend:', error);
                    }
                }
            },

            getTotal: () => {
                return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
            }
        }),
        {
            name: 'cart-storage',
            partialize: (state) => ({ items: state.items }),
        }
    )
);
