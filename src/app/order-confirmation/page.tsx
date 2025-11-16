import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function OrderConfirmationPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-[calc(100vh-14rem)]">
      <Card className="w-full max-w-md text-center shadow-lg p-4">
        <CardHeader>
          <div className="mx-auto bg-green-100 rounded-full p-3 w-fit">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <CardTitle className="text-3xl font-bold mt-4 font-headline">Thank You for Your Order!</CardTitle>
          <CardDescription className="text-muted-foreground pt-2">
            Your order has been placed successfully. A confirmation email has been sent to you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-6">You can view your order history in your account page.</p>
          <Button asChild size="lg">
            <Link href="/">Continue Shopping</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
