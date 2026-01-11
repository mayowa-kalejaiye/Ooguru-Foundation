'use client';

import Link from 'next/link';

export default function HeroSectionDemo() {
  return (
    <section className="bg-gradient-to-r from-white via-slate-50 to-white py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6 inline-flex items-center justify-center w-14 h-14 bg-primary rounded-full shadow-md">
          <span className="text-white font-bold text-xl">O</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">Welcome to Òogórùn</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          We support community-led solutions that create lasting impact. Learn more about our work and how you can help.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/donate" className="px-6 py-3 bg-primary text-white rounded-lg font-medium shadow">
            Donate
          </Link>
          <Link href="/what-we-do" className="px-6 py-3 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50">
            What we do
          </Link>
        </div>
      </div>
    </section>
  );
}
