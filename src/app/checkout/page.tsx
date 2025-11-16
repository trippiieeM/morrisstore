import { CheckoutForm } from './checkout-form';
import { OrderSummary } from './order-summary';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function CheckoutPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight font-headline">Checkout</h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Shipping & Payment</CardTitle>
          </CardHeader>
          <CardContent>
            <CheckoutForm />
          </CardContent>
        </Card>
        
        <div className="lg:sticky top-24 self-start">
            <OrderSummary />
        </div>
      </div>
    </div>
  );
}
