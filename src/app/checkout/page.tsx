'use client';
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/hooks/use-toast";
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';

export default function CheckoutPage() {
    const { cart, cartTotal, cartCount } = useCart();
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast({
            title: "Order Placed!",
            description: "Thank you for your purchase. We'll process it shortly."
        })
    }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow py-20">
        <div className="container mx-auto px-4">
            <div className="text-center mb-16">
                 <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary/60 to-primary">
                    Checkout
                </h1>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
                {/* Right side: Order Summary */}
                <div className="lg:order-last">
                    <Card>
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2 max-h-64 overflow-y-auto">
                                {cart.map(item => (
                                    <div key={item.name} className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="relative h-12 w-12 rounded-md overflow-hidden bg-muted">
                                                {item.image && <Image src={item.image.imageUrl} alt={item.name} fill className="object-cover"/>}
                                            </div>
                                            <div>
                                                <p className="font-medium">{item.name}</p>
                                                <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                                            </div>
                                        </div>
                                        <p className="font-medium">${(parseFloat(item.price.substring(1)) * item.quantity).toFixed(2)}</p>
                                    </div>
                                ))}
                            </div>
                            <Separator />
                            <div className="flex justify-between text-sm text-muted-foreground">
                                <span>Subtotal</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-muted-foreground">
                                <span>Shipping</span>
                                <span>$5.00</span>
                            </div>
                             <div className="flex justify-between text-sm text-muted-foreground">
                                <span>Taxes</span>
                                <span>${(cartTotal * 0.08).toFixed(2)}</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>${(cartTotal + 5 + (cartTotal * 0.08)).toFixed(2)}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Left side: Forms */}
                <form onSubmit={handleSubmit} className="space-y-12">
                     <Card>
                        <CardHeader>
                            <CardTitle>Shipping Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="first-name">First Name</Label>
                                    <Input id="first-name" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="last-name">Last Name</Label>
                                    <Input id="last-name" required />
                                </div>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="address">Address</Label>
                                <Input id="address" required />
                            </div>
                             <div className="grid sm:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="city">City</Label>
                                    <Input id="city" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="state">State</Label>
                                    <Input id="state" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="zip">ZIP Code</Label>
                                    <Input id="zip" required />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Payment Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="card-number">Card Number</Label>
                                <Input id="card-number" placeholder="•••• •••• •••• ••••" required />
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                 <div className="space-y-2 col-span-2">
                                    <Label htmlFor="expiration-date">Expiration Date</Label>
                                    <Input id="expiration-date" placeholder="MM / YY" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="cvc">CVC</Label>
                                    <Input id="cvc" placeholder="CVC" required />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Button type="submit"  className="w-full">Place Order</Button>
                </form>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
