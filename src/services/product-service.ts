import { api } from './api';
import { Product } from '@/core/types/product';

export const ProductService = {
    getAll: async (): Promise<Product[]> => {
        try {
            const response = await api.get('/products');
            return response.data;
        } catch (error) {
            console.error('Failed to fetch products:', error);
            return [];
        }
    },
    getRecent: async (): Promise<Product[]> => {
        try {
            const response = await api.get('/products');
            // Assuming the API returns all products, we slice the last 10.
            // Ideally, the API would support pagination or sorting.
            return response.data.slice(-10).reverse();
        } catch (error) {
            console.error('Failed to fetch recent products:', error);
            return [];
        }
    },
    getById: async (id: string): Promise<Product | null> => {
        try {
            const response = await api.get(`/products/${id}`);
            return response.data;
        } catch (error) {
            console.error(`Failed to fetch product ${id}:`, error);
            return null;
        }
    }
};
