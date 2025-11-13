"use client";

import { useState, type FormEvent } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle } from 'lucide-react';

export default function NewsletterSignup() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, you'd handle form submission here.
    setSubscribed(true);
  };

  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold">Stay Ahead of the Curve</h2>
          <p className="mt-4 text-muted-foreground">
            Subscribe to our newsletter for the latest product announcements,
            tech guides, and exclusive offers.
          </p>
          {subscribed ? (
            <div className="mt-6 flex items-center justify-center gap-2 text-lg font-medium text-primary">
              <CheckCircle className="h-6 w-6" />
              <p>Thank you for subscribing!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                required
                className="flex-grow"
                aria-label="Email for newsletter"
              />
              <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Subscribe
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
