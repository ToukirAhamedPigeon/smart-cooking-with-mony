"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { ShoppingCart, Eye } from "lucide-react";
import Image from "next/image";

const dummyCourses = [
  {
    id: 1,
    title: "Authentic Bengali Biryani Masterclass",
    image: "https://images.unsplash.com/photo-1563379091339-03b21a4c648e?w=600",
    price: 1499,
    discountedPrice: 999,
    description: "Learn the secrets of perfect Bengali Biryani",
  },
  {
    id: 2,
    title: "Chinese Street Food at Home",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600",
    price: 1299,
    discountedPrice: 899,
    description: "Master dumplings, noodles & more",
  },
  {
    id: 3,
    title: "Pasta Perfection: Italian Classics",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600",
    price: 1599,
    discountedPrice: 1199,
    description: "Create authentic Italian pasta dishes",
  },
  {
    id: 4,
    title: "Butter Chicken & Indian Breads",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600",
    price: 1399,
    discountedPrice: 999,
    description: "Master popular Indian curries",
  },
];

export default function FeaturedCourses() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="section-padding bg-gray-50 dark:bg-dark-2">
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-secondary font-semibold mb-2 uppercase tracking-wider">
            Featured Courses
          </p>
          <h2 className="heading-2 mb-4">Popular Recipe Courses</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Hand-picked premium courses from expert chefs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dummyCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white dark:bg-dark-3 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              onMouseEnter={() => setHoveredId(course.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-110"
                />
                {course.discountedPrice && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
                    Save {Math.round(((course.price - course.discountedPrice) / course.price) * 100)}%
                  </div>
                )}
              </div>
              
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                  {course.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    {course.discountedPrice ? (
                      <>
                        <span className="text-2xl font-bold text-primary">
                          ৳{course.discountedPrice}
                        </span>
                        <span className="text-sm text-gray-400 line-through ml-2">
                          ৳{course.price}
                        </span>
                      </>
                    ) : (
                      <span className="text-2xl font-bold text-primary">
                        ৳{course.price}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1" size="sm">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Courses
          </Button>
        </div>
      </div>
    </section>
  );
}