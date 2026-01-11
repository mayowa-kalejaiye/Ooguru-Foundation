'use client';

import { useEffect, useRef, useState } from 'react';

interface StatCardProps {
  number: string;
  label: string;
  icon: React.ReactNode;
  delay?: number;
}

export default function StatCard({ number, label, icon, delay = 0 }: StatCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const targetNumber = parseInt(number.replace(/\D/g, ''));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [delay, isVisible]);

  useEffect(() => {
    if (isVisible && count < targetNumber) {
      const increment = Math.ceil(targetNumber / 30);
      const timer = setTimeout(() => {
        setCount((prev) => Math.min(prev + increment, targetNumber));
      }, 30);
      return () => clearTimeout(timer);
    }
  }, [isVisible, count, targetNumber]);

  return (
    <div
      ref={ref}
      className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
    >
      <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-blue-600 rounded-xl mb-4 mx-auto transform hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <div className="text-center">
        <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
          {isVisible ? (number.includes('+') ? `${count}+` : number.includes('%') ? `${count}%` : count) : '0'}
        </div>
        <p className="text-gray-600 text-lg">{label}</p>
      </div>
    </div>
  );
}

