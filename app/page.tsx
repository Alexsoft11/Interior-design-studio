'use client';

import { ArrowRight, Palette, Home, Users, Star } from 'lucide-react';
import Image from 'next/image';
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000"
          alt="Luxury Interior"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Interior Design Excellence</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">Transform your space into a masterpiece with our award-winning interior design services</p>
          <Button 
            className="bg-white text-black hover:bg-opacity-90 transition-all flex items-center gap-2 mx-auto"
            size="lg"
          >
            Get Started
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg text-center card-hover">
              <Home className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-4">Residential Design</h3>
              <p className="text-gray-600">Transform your home into a personalized sanctuary that reflects your unique style and needs.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg text-center card-hover">
              <Palette className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-4">Commercial Design</h3>
              <p className="text-gray-600">Create inspiring workspaces that boost productivity and impress clients.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg text-center card-hover">
              <Users className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-4">Consultation</h3>
              <p className="text-gray-600">Expert advice and planning to bring your interior design vision to life.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Recent Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800',
              'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800',
              'https://images.unsplash.com/photo-1616137466211-f939a420be84?q=80&w=800'
            ].map((src, index) => (
              <div key={index} className="relative h-80 group overflow-hidden rounded-lg card-hover">
                <Image
                  src={src}
                  alt={`Project ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button variant="secondary">
                    View Project
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Client Testimonials</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Homeowner',
                text: 'Working with this studio was an absolute pleasure. They transformed our house into a dream home that perfectly reflects our style.'
              },
              {
                name: 'Michael Chen',
                role: 'Restaurant Owner',
                text: 'The team's attention to detail and creativity helped us create a unique dining atmosphere that our customers love.'
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-lg card-hover">
                <Star className="w-8 h-8 text-yellow-400 mb-4" />
                <p className="text-gray-600 mb-4">{testimonial.text}</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-8">Ready to Transform Your Space?</h2>
          <p className="text-xl mb-8">Contact us today for a free consultation and let's bring your vision to life.</p>
          <Button 
            variant="secondary" 
            size="lg"
            className="hover:bg-opacity-90 transition-all"
          >
            Contact Us
          </Button>
        </div>
      </section>
    </div>
  );
}