import { Header } from '@/components/common/header';
import { CartDrawer } from "@/components/common/cart-drawer"


export default function StoreLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="store-layout min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <CartDrawer /> {/* Global Cart Drawer */}
      {/* Footer would go here */}
    </div>
  )
}
