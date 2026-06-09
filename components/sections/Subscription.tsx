"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { Mail } from "lucide-react";
import { toast } from "sonner";

export default function Subscription() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Subscribed successfully!");
      setEmail("");
    } else {
      toast.error("Please enter your email");
    }
  };

  return (
    <section className="section-padding bg-gradient-to-r from-primary to-primary-dark text-white">
      <div className="container-custom text-center">
        <Mail className="w-16 h-16 mx-auto mb-6 opacity-80" />
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Subscribe to Our Newsletter
        </h2>
        <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
          Get the latest recipes, cooking tips, and exclusive offers delivered to your inbox
        </p>
        
        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg text-dark-1 focus:outline-none focus:ring-2 focus:ring-secondary"
            required
          />
          <Button type="submit" variant="secondary" size="lg">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}