import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_API_URL || 'http://localhost:8080';

export async function DELETE(
    request: NextRequest,
    { params }: { params: { productId: string } }
) {
    try {
        const token = request.cookies.get('authToken')?.value || request.headers.get('authorization');

        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const res = await fetch(`${BACKEND_URL}/cart/items/${params.productId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });

        if (!res.ok) {
            throw new Error(`Backend responded with status: ${res.status}`);
        }

        const data = await res.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error removing item from cart:', error);
        return NextResponse.json({ error: 'Failed to remove item from cart' }, { status: 500 });
    }
}
