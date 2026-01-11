import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'About Òogórùn - Our Story & Mission',
  description: 'Learn about Òogórùn\'s founding story, mission, and values. Discover why we exist to support non-teaching staff in university communities.',
};

export default function About() {
  return (
    <>
      <Navbar />
      
      {/* Page Header */}
      <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">About Òogórùn</h1>
          <p className="text-xl md:text-2xl text-blue-100">A student-led initiative dedicated to supporting those who support us</p>
        </div>
      </section>

      {/* Why Founded Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
                alt="Students and staff"
                width={800}
                height={600}
                className="rounded-xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Òogórùn Was Founded</h2>
              <div className="w-24 h-1 bg-primary mb-6"></div>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                Òogórùn was born from a simple observation: while students and faculty benefit from the essential services provided by non-teaching staff every day, these workers often face financial challenges that their regular wages cannot fully address.
              </p>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                As students, we interact daily with security guards, janitors, cafeteria workers, and administrative staff. We see their dedication, their hard work, and their commitment to keeping our university community running smoothly.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Medical emergencies, children's education expenses, unexpected repairs, and the rising cost of living create gaps that regular wages cannot always fill. Òogórùn was founded to bridge these gaps, providing a dignified way for the university community to give back to those who give so much to us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">The Problem Non-Teaching Staff Face</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-700 mb-8 text-center leading-relaxed">
              Non-teaching staff are essential workers who form the backbone of every university. They ensure our safety, maintain our facilities, prepare our meals, and keep administrative operations running. Despite their critical role, many face significant financial challenges:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="fas fa-exclamation-triangle text-red-600 text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Limited Income</h3>
                <p className="text-gray-600">Regular wages often fall short of covering all necessary expenses, especially in times of inflation or economic uncertainty.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="fas fa-ambulance text-orange-600 text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Unexpected Expenses</h3>
                <p className="text-gray-600">Medical emergencies, family crises, or urgent repairs can create financial strain that wages alone cannot address.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="fas fa-graduation-cap text-yellow-600 text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Educational Costs</h3>
                <p className="text-gray-600">Many staff members have children whose education requires additional financial support.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="fas fa-shield-alt text-blue-600 text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Lack of Safety Net</h3>
                <p className="text-gray-600">Without substantial savings, even small unexpected expenses can create significant hardship.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Values</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">The principles that guide everything we do</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 mx-auto">
                <i className="fas fa-handshake text-primary text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Honesty</h3>
              <p className="text-gray-700 text-center leading-relaxed">We believe in transparent communication about our mission, our activities, and how funds are used. We make no exaggerated claims and focus on real, meaningful impact.</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 mx-auto">
                <i className="fas fa-heart text-green-600 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Service</h3>
              <p className="text-gray-700 text-center leading-relaxed">Our work is driven by genuine care for the non-teaching staff community. We serve with humility and respect, recognizing the dignity of every individual we support.</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 mx-auto">
                <i className="fas fa-eye text-purple-600 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Transparency</h3>
              <p className="text-gray-700 text-center leading-relaxed">We are committed to clear accountability. Donors have the right to know how their contributions are used, and we maintain open records of our activities and fund allocation.</p>
            </div>
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-8 shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 mx-auto">
                <i className="fas fa-user-tie text-indigo-600 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Dignity</h3>
              <p className="text-gray-700 text-center leading-relaxed">We approach our work with respect for the dignity of non-teaching staff. Support is provided in a way that honors recipients and recognizes their essential contributions to our community.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Approach</h2>
              <div className="w-24 h-1 bg-primary mb-6"></div>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Òogórùn operates as a student-led, community-driven initiative. We work directly with non-teaching staff to understand their needs and provide support in ways that are meaningful and respectful.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-check text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Community-focused</h4>
                    <p className="text-gray-600">We are part of the university community, working alongside staff, students, and administrators.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-check text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Needs-based</h4>
                    <p className="text-gray-600">We prioritize support based on genuine need and the potential for meaningful impact.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-check text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Respectful</h4>
                    <p className="text-gray-600">We treat all recipients with dignity and respect, maintaining confidentiality and avoiding any form of condescension.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-check text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Sustainable</h4>
                    <p className="text-gray-600">We aim to build a sustainable model that can continue to serve the community over time.</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop"
                alt="Community approach"
                width={800}
                height={600}
                className="rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

