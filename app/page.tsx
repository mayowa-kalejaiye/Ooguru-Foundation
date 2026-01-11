'use client';

import Image from 'next/image';
import hero from '../images/hero_image.png';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';
import StatCard from '@/components/StatCard';
import { Users, Heart, DollarSign, TrendingUp } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative text-white min-h-[600px] md:min-h-[700px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={hero}
            alt="University community"
            fill
            className="object-cover"
            priority
          />
        </div>
        {/* Gradient Overlay (reduced opacity) */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-purple-900/40 via-blue-800/35 to-blue-700/30"></div>
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-10 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 w-full">
          <AnimatedSection>
            <div className="max-w-4xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-fade-in">
                Supporting Non-Teaching Staff in University Communities
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed animate-fade-in delay-200">
                Òogórùn provides extra income and support for non-teaching staff beyond their regular school wages, ensuring dignity and financial stability for those who keep our campuses running.
              </p>
              <Link
                href="/donate"
                className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 animate-fade-in delay-300"
              >
                Support the Cause <i className="fas fa-arrow-right ml-2 transition-transform duration-300 group-hover:translate-x-1"></i>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-br from-primary via-blue-700 to-blue-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAzNGMwIDMuMzE0LTIuNjg2IDYtNiA2cy02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiA2IDIuNjg2IDYgNnoiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')]"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <StatCard
              number="500+"
              label="Staff Members"
              icon={<Users className="w-8 h-8 text-white" />}
              delay={0}
            />
            <StatCard
              number="100+"
              label="Families Supported"
              icon={<Heart className="w-8 h-8 text-white" />}
              delay={100}
            />
            <StatCard
              number="50K+"
              label="Funds Distributed"
              icon={<DollarSign className="w-8 h-8 text-white" />}
              delay={200}
            />
            <StatCard
              number="95%"
              label="Impact Rate"
              icon={<TrendingUp className="w-8 h-8 text-white" />}
              delay={300}
            />
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection delay={100}>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <div className="w-24 h-1 bg-primary mx-auto transform hover:scale-x-150 transition-transform duration-300"></div>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-blue-50 to-transparent rounded-2xl p-8 md:p-12 border-l-4 border-primary">
                <p className="text-xl text-gray-700 leading-relaxed text-center">
                  Òogórùn exists to bridge the gap between the essential work of non-teaching staff and the financial support they deserve. We recognize that security guards, janitors, cafeteria workers, maintenance staff, and administrative personnel are the backbone of every university community, yet often struggle to make ends meet on their regular wages alone.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Who We Help Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Who We Help</h2>
              <div className="w-24 h-1 bg-primary mx-auto mb-4"></div>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Supporting the essential workers who keep our university communities thriving
              </p>
            </div>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
                title: 'Security Personnel',
                icon: 'fa-shield-alt',
                description: 'Those who ensure campus safety day and night, often working long shifts for modest compensation.',
                delay: 0
              },
              {
                image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop',
                title: 'Maintenance Staff',
                icon: 'fa-tools',
                description: 'Workers who maintain facilities, repair equipment, and keep our learning environments functional.',
                delay: 100
              },
              {
                image: 'https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=400&h=300&fit=crop',
                title: 'Cafeteria Workers',
                icon: 'fa-utensils',
                description: 'Staff who prepare meals and serve students, working behind the scenes to nourish our community.',
                delay: 200
              },
              {
                image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
                title: 'Administrative Support',
                icon: 'fa-clipboard-list',
                description: 'Personnel who handle paperwork, manage offices, and keep university operations running smoothly.',
                delay: 300
              }
            ].map((item, index) => (
              <AnimatedSection key={index} delay={item.delay}>
                <div className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-3 border border-gray-100">
                  <div className="relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  <div className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-blue-600 rounded-lg flex items-center justify-center mb-4 transform group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300">
                      <i className={`fas ${item.icon} text-white text-xl`}></i>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why It Matters Section */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-500"></div>
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop"
                  alt="University community"
                  width={800}
                  height={600}
                  className="relative rounded-xl shadow-2xl transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Why It Matters</h2>
                <div className="w-24 h-1 bg-primary mb-6 transform hover:scale-x-150 transition-transform duration-300"></div>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Non-teaching staff are essential to every university's daily operations, yet many face financial challenges that their regular wages cannot fully address.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Medical emergencies, children's education, unexpected expenses, and the rising cost of living create gaps that need to be filled. By providing additional support, we help ensure that those who serve our community can also thrive within it.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center text-primary font-semibold hover:text-blue-700 transition-colors duration-300 group"
                >
                  Learn More About Our Impact
                  <i className="fas fa-arrow-right ml-2 transform group-hover:translate-x-2 transition-transform duration-300"></i>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAzNGMwIDMuMzE0LTIuNjg2IDYtNiA2cy02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiA2IDIuNjg2IDYgNnoiIGZpbGw9IiNmZmYiIG9wYWNpdHk9IjAuMSIvPjwvZz48L3N2Zz4=')] opacity-20"></div>
          <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Join Us in Making a Difference</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Your contribution directly supports non-teaching staff members and their families. Every donation makes a meaningful impact.
            </p>
            <Link
              href="/donate"
              className="inline-block bg-white text-primary px-10 py-5 rounded-lg font-semibold text-xl hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105"
            >
              Donate Now <i className="fas fa-heart ml-2 animate-pulse"></i>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </>
  );
}
