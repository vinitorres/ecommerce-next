
import { ProductService } from '@/services/product-service';
import { ProductCard } from '@/components/ui/product-card';

export default async function StorePage() {
  const products = await ProductService.getRecent();

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">Latest Arrivals</h1>
        <p className="mt-4 text-gray-500 dark:text-gray-400">Check out our newest products directly from the API.</p>
      </section>

      {products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No products found. Make sure the backend is running.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
