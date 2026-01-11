import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Impact & Activities - Òogórùn',
  description: 'Learn about Òogórùn\'s activities and impact. See what we\'ve accomplished and what initiatives are coming next.',
};

export default function Impact() {
  return (
    <>
      <Navbar />
      
      {/* Page Header */}
      <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Impact & Activities</h1>
          <p className="text-xl md:text-2xl text-blue-100">Honest reporting on what we've done and what's coming next</p>
        </div>
      </section>

      {/* Approach to Reporting */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Approach to Reporting</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <p className="text-xl text-gray-700 text-center leading-relaxed">
            We believe in honest, transparent reporting. We report on activities that have been completed, and we clearly label initiatives that are in planning or pilot phases. We make no exaggerated claims and focus on real impact.
          </p>
        </div>
      </section>

      {/* Completed Activities */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Completed Activities</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-8 text-center">
              As Òogórùn is in its Phase 1 stage, we are building our foundation and establishing our programs. Completed activities include:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { icon: 'fa-building', color: 'blue', title: 'Organization Establishment', desc: 'Formation of Òogórùn as a student-led initiative with clear mission, values, and operational structure.' },
                { icon: 'fa-users', color: 'green', title: 'Community Engagement', desc: 'Initial outreach to non-teaching staff and university community members to understand needs and build relationships.' },
                { icon: 'fa-cogs', color: 'purple', title: 'Program Development', desc: 'Creation of support mechanisms and processes for identifying needs and providing assistance.' },
                { icon: 'fa-chart-line', color: 'orange', title: 'Transparency Systems', desc: 'Establishment of systems for tracking donations and fund allocation.' },
              ].map((activity, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition duration-300">
                  <div className={`w-12 h-12 bg-${activity.color}-100 rounded-lg flex items-center justify-center mb-4`}>
                    <i className={`fas ${activity.icon} text-${activity.color}-600 text-xl`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{activity.title}</h3>
                  <p className="text-gray-600">{activity.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
              <p className="text-sm text-gray-700 italic">
                <strong>Note:</strong> As we are in early stages, specific impact metrics and recipient numbers will be updated as our programs mature and we begin providing direct support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pilot Programs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Pilot Programs</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-8 text-center">
              The following initiatives are currently in pilot or planning phases:
            </p>
            <div className="space-y-6">
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Direct Support Program</h3>
                <p className="text-gray-700 mb-2">A pilot program to provide direct financial assistance to non-teaching staff members facing urgent needs.</p>
                <span className="inline-block bg-yellow-200 text-yellow-800 text-sm font-semibold px-3 py-1 rounded">Status: In planning</span>
              </div>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Educational Support Initiative</h3>
                <p className="text-gray-700 mb-2">A program to help cover educational expenses for staff members' children.</p>
                <span className="inline-block bg-yellow-200 text-yellow-800 text-sm font-semibold px-3 py-1 rounded">Status: In planning</span>
              </div>
            </div>
            <p className="text-gray-600 mt-8 text-center">
              We will update this page as these programs move from planning to implementation and begin to show measurable impact.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Initiatives */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop"
                alt="Future plans"
                width={800}
                height={600}
                className="rounded-xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Upcoming Initiatives</h2>
              <div className="w-24 h-1 bg-primary mb-6"></div>
              <p className="text-lg text-gray-700 mb-6">
                As Òogórùn grows and resources become available, we plan to develop:
              </p>
              <ul className="space-y-3 mb-6">
                {['Structured emergency relief fund', 'Regular reporting and impact metrics', 'Partnership programs with other community organizations', 'Expanded support mechanisms based on identified needs'].map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <i className="fas fa-arrow-right text-primary mr-3 mt-1"></i>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded">
                <p className="text-sm text-gray-700">
                  <strong>Important:</strong> We will only launch new initiatives when we have the capacity and resources to execute them effectively. We are committed to quality over quantity and will not make promises we cannot keep.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Measure Impact */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">How We Measure Impact</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-8 text-center">
              As Òogórùn develops, we will measure our impact through:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Number of staff members supported',
                'Types of support provided',
                'Amount of funds distributed',
                'Feedback from recipients (while maintaining confidentiality)',
                'Community engagement and participation',
              ].map((metric, idx) => (
                <div key={idx} className="bg-gray-50 p-4 rounded-lg flex items-center">
                  <i className="fas fa-check-circle text-primary mr-3"></i>
                  <span className="text-gray-700">{metric}</span>
                </div>
              ))}
            </div>
            <p className="text-gray-600 mt-8 text-center">
              We will provide regular updates on our impact as our programs mature and we have meaningful data to share.
            </p>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-20 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Our Commitment</h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            We are committed to honest reporting. We will report only on activities that have been completed, clearly label initiatives that are in planning or pilot phases, provide accurate numbers and metrics when available, and maintain transparency about both successes and challenges.
          </p>
          <p className="text-lg text-blue-100">
            We believe that trust is built through honesty, and we are committed to earning and maintaining the trust of our donors and the community we serve.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}

