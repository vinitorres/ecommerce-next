import { NextRequest, NextResponse } from 'next/server'

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080'

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()

        // Validate required fields
        if (!body.name || !body.email || !body.password) {
            return NextResponse.json(
                { error: 'Name, email and password are required' },
                { status: 400 }
            )
        }

        // Create user with default role if not specified
        const userData = {
            name: body.name,
            email: body.email,
            password: body.password,
            role: body.role || 'USER',
        }

        const response = await fetch(`${BACKEND_URL}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        })

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ message: 'Registration failed' }))
            return NextResponse.json(
                { error: errorData.message || 'Failed to create user' },
                { status: response.status }
            )
        }

        const data = await response.json()

        // Return the created user (without password)
        const { password, ...userWithoutPassword } = data
        return NextResponse.json(userWithoutPassword, { status: 201 })
    } catch (error) {
        console.error('Registration error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
