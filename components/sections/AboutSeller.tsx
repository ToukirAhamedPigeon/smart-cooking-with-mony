"use client";

import Button from "@/components/ui/Button";
import Image from "next/image";

export default function AboutSeller() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <p className="text-secondary font-semibold mb-2 uppercase tracking-wider">
              About Mony
            </p>
            <h2 className="heading-2 mb-4">
              Meet Your Culinary Guide
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              With over 15 years of culinary experience, Mony has taught thousands of students 
              the art of authentic cooking. Her passion for traditional recipes combined with 
              modern techniques makes learning enjoyable and effective.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>15+ Years of Culinary Experience</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>5000+ Happy Students Worldwide</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Authentic Bengali & International Recipes</span>
              </li>
            </ul>
            <Button>Learn More About Mony</Button>
          </div>

          {/* Image with Parallax Effect */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
            <div className="relative bg-white dark:bg-dark-2 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=600"
                alt="Chef Mony"
                width={500}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}