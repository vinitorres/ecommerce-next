import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_API_URL || 'http://localhost:8080';

export async function GET(request: NextRequest) {
    try {
        // Get token from Authorization header
        const authHeader = request.headers.get('authorization');
        const token = authHeader?.replace('Bearer ', '');

        if (!token) {
            // No token, return empty cart
            return NextResponse.json({ items: [], total: 0 });
        }

        const res = await fetch(`${BACKEND_URL}/cart`, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });

        if (res.status === 404 || res.status === 401 || res.status === 403) {
            // Cart doesn't exist yet or unauthorized, return empty cart
            return NextResponse.json({ items: [], total: 0 });
        }

        if (!res.ok) {
            console.error('Cart fetch failed:', res.status, await res.text());
            return NextResponse.json({ items: [], total: 0 });
        }

        const data = await res.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching cart:', error);
        // Return empty cart on error instead of failing
        return NextResponse.json({ items: [], total: 0 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const token = request.cookies.get('authToken')?.value || request.headers.get('authorization');

        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();

        const res = await fetch(`${BACKEND_URL}/cart/items`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(body),
        });

        if (!res.ok) {
            throw new Error(`Backend responded with status: ${res.status}`);
        }

        const data = await res.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error adding item to cart:', error);
        return NextResponse.json({ error: 'Failed to add item to cart' }, { status: 500 });
    }
}
