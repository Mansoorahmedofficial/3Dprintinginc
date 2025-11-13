'use client';
import { Cuboid, Menu, ShoppingCart, X, Plus, Minus, UserCircle } from "lucide-react";
import Link from "next/link";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import Image from "next/image";
import { Separator } from "../ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const navLinks = [
  { href: "/electronics", label: "Electronics" },
  { href: "/mechanical", label: "Mechanical" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

export default function Header() {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();
  
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg mr-6">
          <Cuboid className="h-6 w-6 text-primary" />
          <span>ProtoForge 3D</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end gap-2">
           <Sheet>
            <SheetTrigger asChild>
               <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {cartCount}
                  </span>
                )}
                <span className="sr-only">Open Cart</span>
              </Button>
            </SheetTrigger>
            <SheetContent className="flex flex-col">
              <SheetHeader>
                <SheetTitle>Your Cart ({cartCount})</SheetTitle>
              </SheetHeader>
              {cart.length > 0 ? (
                <>
                <div className="flex-grow overflow-y-auto -mx-6 px-6">
                  <div className="flex flex-col gap-4">
                    {cart.map(item => (
                      <div key={item.name} className="flex gap-4">
                        <div className="relative h-20 w-20 rounded-md overflow-hidden bg-muted">
                           {item.image && <Image src={item.image.imageUrl} alt={item.name} fill className="object-cover"/>}
                        </div>
                        <div className="flex flex-col flex-grow gap-1">
                          <h4 className="font-semibold text-sm">{item.name}</h4>
                          <p className="text-sm text-muted-foreground">{item.price}</p>
                           <div className="flex items-center gap-2 mt-auto">
                              <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateQuantity(item.name, item.quantity - 1)}><Minus className="h-4 w-4"/></Button>
                              <span className="w-6 text-center">{item.quantity}</span>
                              <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateQuantity(item.name, item.quantity + 1)}><Plus className="h-4 w-4"/></Button>
                           </div>
                        </div>
                        <div className="flex flex-col justify-between items-end">
                           <p className="font-semibold text-sm">${(parseFloat(item.price.substring(1)) * item.quantity).toFixed(2)}</p>
                           <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={() => removeFromCart(item.name)}><X className="h-4 w-4"/></Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                 <Separator />
                  <div className="space-y-4">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <Button asChild className="w-full" size="lg">
                      <Link href="/checkout">Checkout</Link>
                    </Button>
                  </div>
                </>
              ) : (
                <div className="flex-grow flex flex-col items-center justify-center gap-4 text-center">
                  <ShoppingCart className="h-20 w-20 text-muted-foreground/30" />
                  <p className="text-muted-foreground">Your cart is empty.</p>
                </div>
              )}
            </SheetContent>
          </Sheet>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <UserCircle className="h-5 w-5" />
                <span className="sr-only">User Menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild><Link href="#">Profile</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="#">Order History</Link></DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild><Link href="/login">Login</Link></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>


          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="flex flex-col gap-6 p-6">
                  <Link href="/" className="flex items-center gap-2 font-bold text-lg">
                    <Cuboid className="h-6 w-6 text-primary" />
                    <span>ProtoForge 3D</span>
                  </Link>
                  <nav className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
