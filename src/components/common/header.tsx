
"use client"

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { CartButton } from './cart-button';
import { ModeToggle } from './mode-toggle';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function Header() {
    const router = useRouter();
    const { isAuthenticated, user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    // Extract first name from full name
    const firstName = user?.name.split(' ')[0] || 'Usuário';

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/75 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-950/75">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-8">
                    <Link href="/" className="text-xl font-bold text-gray-900 hover:opacity-80 transition-opacity dark:text-gray-100">
                        Ecommerce
                    </Link>
                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-400">
                        <Link href="/" className="hover:text-gray-900 transition-colors dark:hover:text-gray-100">
                            Home
                        </Link>
                        <Link href="/products" className="hover:text-gray-900 transition-colors dark:hover:text-gray-100">
                            Products
                        </Link>
                        {isAuthenticated && user?.role === "ADMIN" && (
                            <Link href="/my-products" className="hover:text-gray-900 transition-colors dark:hover:text-gray-100">
                                My Products
                            </Link>
                        )}
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    {isAuthenticated && user ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="text-sm font-medium">
                                    Olá, {firstName}
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={handleLogout}>
                                    <LogOut className="mr-2 h-4 w-4" />
                                    <span>Sair</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors dark:text-gray-400 dark:hover:text-gray-100">
                            Login
                        </Link>
                    )}
                    <CartButton />
                    <ModeToggle />
                </div>
            </div>
        </header>
    );
}
