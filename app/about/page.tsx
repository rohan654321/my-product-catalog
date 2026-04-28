'use client';

import { Award, Users, Zap, Heart, Globe, Lightbulb, Clock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const stats = [
  { number: '10K+', label: 'Happy Customers', icon: Users },
  { number: '500+', label: 'Products', icon: Award },
  { number: '99.9%', label: 'Satisfaction', icon: Heart },
  { number: '24/7', label: 'Support', icon: Clock },
];

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We continuously innovate to bring you the latest and greatest products.',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Building a vibrant community where customers share experiences.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Heart,
    title: 'Quality',
    description: 'Every product meets our high standards for quality and value.',
    color: 'from-red-500 to-pink-500'
  },
  {
    icon: Globe,
    title: 'Sustainability',
    description: 'Committed to environmentally responsible practices.',
    color: 'from-green-500 to-emerald-500'
  },
];

const team = [
  { name: 'Sarah Johnson', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop' },
  { name: 'Michael Chen', role: 'VP of Operations', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop' },
  { name: 'Emma Rodriguez', role: 'Head of Customer Experience', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop' },
  { name: 'James Wilson', role: 'CTO', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container-custom relative py-20 lg:py-28 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-semibold">Our Story</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            Revolutionizing Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-200">
              Shopping Experience
            </span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            From humble beginnings to becoming your trusted marketplace, our journey is driven by passion, 
            innovation, and customer-first values.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="inline-flex p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-indigo-600" />
                  </div>
                  <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These values guide everything we do and shape our company culture.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
                >
                  <div className={`inline-flex p-3 bg-gradient-to-r ${value.color} rounded-xl mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Leadership</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experienced professionals dedicated to delivering excellence.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={150}
                    height={150}
                    className="w-full h-full rounded-full object-cover border-4 border-indigo-100 group-hover:border-indigo-500 transition-all duration-300"
                  />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-indigo-600 font-medium text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="container-custom text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Ready to Explore?</h2>
          <p className="text-indigo-100 text-lg mb-8 max-w-2xl mx-auto">
            Discover thousands of premium products handpicked just for you.
          </p>
          <Link href="/categories" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold hover:shadow-xl transform hover:-translate-y-1 transition-all">
            Browse All Products
          </Link>
        </div>
      </section>
    </div>
  );
}