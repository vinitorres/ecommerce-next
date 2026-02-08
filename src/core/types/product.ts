export interface Product {
    id: number;
    name: string;
    description: string;
    imageUrl: string | null;
    price: number;
    // Helper optional property for frontend if needed, but components should use imageUrl
    image?: string;
}
