import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_API_URL || 'http://localhost:8080';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        console.log('[API] GET /api/products/' + params.id);
        console.log('[API] BACKEND_URL:', BACKEND_URL);
        console.log('[API] Fetching:', `${BACKEND_URL}/products/${params.id}`);

        const res = await fetch(`${BACKEND_URL}/products/${params.id}`, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        console.log('[API] Response status:', res.status);

        if (!res.ok) {
            if (res.status === 404) {
                console.log('[API] Product not found');
                return NextResponse.json({ error: 'Product not found' }, { status: 404 });
            }
            console.log('[API] Backend error:', res.status);
            throw new Error(`Backend responded with status: ${res.status}`);
        }

        const data = await res.json();
        console.log('[API] Product data:', data);
        return NextResponse.json(data);
    } catch (error) {
        console.error('[API] Error fetching product:', error);
        return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
    }
}

export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json();

        // Get token from Authorization header
        const authHeader = request.headers.get('authorization');

        if (!authHeader) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const res = await fetch(`${BACKEND_URL}/products/${params.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': authHeader,
            },
            body: JSON.stringify(body),
        });

        if (!res.ok) {
            if (res.status === 404) {
                return NextResponse.json({ error: 'Product not found' }, { status: 404 });
            }
            const errorData = await res.json().catch(() => ({ message: 'Failed to update product' }));
            return NextResponse.json(
                { error: errorData.message || 'Failed to update product' },
                { status: res.status }
            );
        }

        const data = await res.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error updating product:', error);
        return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        // Get token from Authorization header
        const authHeader = request.headers.get('authorization');

        if (!authHeader) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const res = await fetch(`${BACKEND_URL}/products/${params.id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': authHeader,
            },
        });

        if (!res.ok) {
            if (res.status === 404) {
                return NextResponse.json({ error: 'Product not found' }, { status: 404 });
            }
            throw new Error(`Backend responded with status: ${res.status}`);
        }

        return NextResponse.json({ success: true }, { status: 204 });
    } catch (error) {
        console.error('Error deleting product:', error);
        return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
    }
}
