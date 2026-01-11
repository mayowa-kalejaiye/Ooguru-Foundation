import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'What We Do - Òogórùn Programs & Support',
  description: 'Learn how Òogórùn translates donations into support for non-teaching staff, including our current programs and future plans.',
};

export default function WhatWeDo() {
  return (
    <>
      <Navbar />
      
      {/* Page Header */}
      <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">What We Do</h1>
          <p className="text-xl md:text-2xl text-blue-100">How your support translates into meaningful assistance</p>
        </div>
      </section>

      {/* How Support Becomes Assistance */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">How Support Becomes Assistance</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto mb-16">
            <p className="text-xl text-gray-700 mb-4 text-center leading-relaxed">
              Every donation to Òogórùn goes directly toward supporting non-teaching staff members in our university community. We work to ensure that funds are used efficiently and effectively to address real needs.
            </p>
            <p className="text-lg text-gray-600 text-center">
              Our support takes several forms, depending on the specific needs identified:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden border border-gray-100">
              <Image
                src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=400&fit=crop"
                alt="Financial assistance"
                width={600}
                height={400}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="fas fa-hand-holding-usd text-primary text-xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Direct Financial Assistance</h3>
                <p className="text-gray-600 leading-relaxed">We provide direct financial support to staff members facing urgent needs such as medical emergencies, family crises, or unexpected expenses that their regular wages cannot cover.</p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden border border-gray-100">
              <Image
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop"
                alt="Educational support"
                width={600}
                height={400}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="fas fa-graduation-cap text-green-600 text-xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Educational Support</h3>
                <p className="text-gray-600 leading-relaxed">We help cover educational expenses for staff members' children, including school fees, books, and other necessary supplies, ensuring that financial constraints don't limit educational opportunities.</p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden border border-gray-100">
              <Image
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop"
                alt="Emergency relief"
                width={600}
                height={400}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="fas fa-ambulance text-orange-600 text-xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Emergency Relief</h3>
                <p className="text-gray-600 leading-relaxed">In cases of sudden emergencies—medical, family, or otherwise—we provide timely assistance to help staff members navigate difficult situations without falling into deeper financial hardship.</p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden border border-gray-100">
              <Image
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop"
                alt="Supplemental income"
                width={600}
                height={400}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="fas fa-piggy-bank text-purple-600 text-xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Supplemental Income</h3>
                <p className="text-gray-600 leading-relaxed">For staff members facing ongoing financial challenges, we provide supplemental income support to help bridge the gap between their regular wages and their actual needs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Process</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-700 mb-8 text-center">
              We maintain a careful, respectful process for identifying needs and providing support:
            </p>
            <div className="space-y-6">
              {[
                { num: '1', title: 'Need Identification', desc: 'We work with staff members and, when appropriate, university administration to identify genuine needs within the non-teaching staff community.' },
                { num: '2', title: 'Assessment', desc: 'Each case is assessed individually to understand the specific circumstances and determine the most appropriate form of support.' },
                { num: '3', title: 'Support Delivery', desc: 'Support is provided directly and respectfully, maintaining confidentiality and dignity throughout the process.' },
                { num: '4', title: 'Follow-up', desc: 'We maintain appropriate follow-up to ensure that support has been effective and to identify any additional needs.' },
              ].map((step) => (
                <div key={step.num} className="bg-white rounded-lg shadow-md p-6 flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-6 text-white font-bold text-xl">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Current Focus & Future Plans */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Current Focus</h2>
              <div className="w-24 h-1 bg-primary mb-6"></div>
              <p className="text-lg text-gray-700 mb-6">As a Phase 1 initiative, Òogórùn is currently focused on:</p>
              <ul className="space-y-3">
                {['Building a sustainable foundation for ongoing support', 'Establishing relationships with non-teaching staff and understanding their needs', 'Creating transparent systems for fund management and distribution', 'Providing direct assistance to staff members facing urgent financial challenges', 'Building trust within the university community'].map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <i className="fas fa-check-circle text-primary mr-3 mt-1"></i>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Near-Future Plans</h2>
              <div className="w-24 h-1 bg-primary mb-6"></div>
              <p className="text-lg text-gray-700 mb-6">As Òogórùn grows and evolves, we plan to:</p>
              <ul className="space-y-3">
                {['Expand our support programs based on identified needs', 'Develop partnerships with other organizations', 'Create more structured programs for specific types of support', 'Implement systems for regular reporting and transparency', 'Explore ways to make the donation process more convenient'].map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <i className="fas fa-arrow-right text-primary mr-3 mt-1"></i>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 bg-blue-50 border-l-4 border-primary p-4 rounded">
                <p className="text-sm text-gray-700">
                  <strong>Note:</strong> We are committed to honest communication. We will only implement new programs when we have the capacity and resources to do so effectively.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Our Commitment</h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            We are committed to using every donation responsibly and effectively. We make no exaggerated claims about our impact, and we focus on real, measurable support for real people. Every contribution, no matter the size, makes a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition duration-300"
            >
              Contact Us
            </Link>
            <Link
              href="/transparency"
              className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition duration-300"
            >
              Learn More About Transparency
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

