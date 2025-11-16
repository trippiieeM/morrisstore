import { products } from '@/lib/products';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { StarRating } from '@/components/star-rating';
import { AddToCartButton } from './add-to-cart-button';
import { format } from 'date-fns';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="md:sticky top-24 self-start">
          <Card className="overflow-hidden shadow-lg">
            <div className="aspect-square w-full relative">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </Card>
        </div>
        
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2 font-headline">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <StarRating rating={product.rating} />
            <span className="text-sm text-muted-foreground">({product.reviews.length} reviews)</span>
          </div>
          <p className="text-3xl font-bold text-primary mb-6">${product.price.toFixed(2)}</p>

          <p className="text-lg text-muted-foreground mb-6">{product.longDescription}</p>

          <AddToCartButton product={product} />

          <Separator className="my-8" />

          <div>
            <h2 className="text-2xl font-bold mb-6 font-headline">Customer Reviews</h2>
            <div className="space-y-6">
              {product.reviews.map(review => (
                <Card key={review.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{review.author}</CardTitle>
                        <p className="text-sm text-muted-foreground">{format(new Date(review.date), 'MMMM d, yyyy')}</p>
                      </div>
                      <StarRating rating={review.rating} starSize={16} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/90">{review.text}</p>
                  </CardContent>
                </Card>
              ))}
               {product.reviews.length === 0 && (
                <p className="text-muted-foreground">There are no reviews for this product yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
