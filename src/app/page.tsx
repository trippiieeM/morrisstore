import { products } from '@/lib/products';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl font-headline">
          Modern Living, Simplified
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Discover our curated collection of products designed to enhance your lifestyle.
        </p>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product) => (
          <Card
            key={product.id}
            className="flex flex-col overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
          >
            <Link href={`/products/${product.id}`} className="flex-grow flex flex-col">
              <CardHeader className="p-0">
                <div className="aspect-square w-full overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={600}
                    height={600}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6 flex-grow">
                <CardTitle className="text-xl font-semibold mb-2">{product.name}</CardTitle>
                <CardDescription className="text-muted-foreground line-clamp-2">
                  {product.description}
                </CardDescription>
              </CardContent>
              <CardFooter className="p-6 pt-0 flex justify-between items-center">
                <p className="text-2xl font-bold text-primary">
                  ${product.price.toFixed(2)}
                </p>
                <Button variant="outline" asChild>
                  <span className='cursor-pointer'>View Details</span>
                </Button>
              </CardFooter>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
