import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Transparency - Òogórùn Accountability',
  description: 'Learn about Òogórùn\'s commitment to transparency, accountability, and ethical use of donations.',
};

export default function Transparency() {
  return (
    <>
      <Navbar />
      
      {/* Page Header */}
      <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Transparency & Accountability</h1>
          <p className="text-xl md:text-2xl text-blue-100">Our commitment to honest, ethical, and transparent use of donations</p>
        </div>
      </section>

      {/* Commitment to Transparency */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Commitment to Transparency</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <p className="text-xl text-gray-700 text-center leading-relaxed">
            Transparency is one of Òogórùn's core values. We believe that donors have the right to know how their contributions are used, and we are committed to maintaining open, honest communication about our financial practices and impact.
          </p>
        </div>
      </section>

      {/* How Funds Are Handled */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">How Funds Are Handled</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-university text-primary text-xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Bank Account Management</h3>
              <p className="text-gray-600">All donations are received into a dedicated bank account established specifically for Òogórùn. This account is separate from any personal accounts and is used exclusively for Òogórùn operations.</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-chart-pie text-green-600 text-xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Fund Allocation</h3>
              <p className="text-gray-600">The majority of funds go directly to supporting non-teaching staff members. A small portion may be used for essential operational expenses, which we keep as low as possible.</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-users-cog text-purple-600 text-xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Decision-Making Process</h3>
              <p className="text-gray-600">Decisions about fund allocation are made by the Òogórùn organizing team based on identified needs, urgency, impact potential, and alignment with our mission and values.</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Fund Allocation Breakdown</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <span className="font-semibold text-gray-700">Direct Support (Primary)</span>
                <span className="font-bold text-primary">Majority</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="font-semibold text-gray-700">Operational Costs</span>
                <span className="font-bold text-gray-600">Minimal</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                <span className="font-semibold text-gray-700">Personal Use</span>
                <span className="font-bold text-red-600">None</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accountability Measures */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Accountability Measures</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 mx-auto">
                <i className="fas fa-file-alt text-primary text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Record Keeping</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <i className="fas fa-check text-primary mr-2 mt-1"></i>
                  <span>All donations received</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-primary mr-2 mt-1"></i>
                  <span>All funds distributed</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-primary mr-2 mt-1"></i>
                  <span>Operational expenses</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-primary mr-2 mt-1"></i>
                  <span>Support provided (confidential)</span>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 mx-auto">
                <i className="fas fa-chart-bar text-green-600 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Regular Reporting</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mr-2 mt-1"></i>
                  <span>Total funds received</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mr-2 mt-1"></i>
                  <span>Total funds distributed</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mr-2 mt-1"></i>
                  <span>Number of staff supported</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mr-2 mt-1"></i>
                  <span>Types of support provided</span>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 mx-auto">
                <i className="fas fa-comments text-purple-600 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Donor Inquiries</h3>
              <p className="text-gray-700 text-center mb-4">
                Donors are welcome to inquire about how their donations are being used. We are committed to responding to all inquiries honestly and promptly.
              </p>
              <Link href="/contact" className="block text-center text-primary font-semibold hover:underline">
                Contact Us <i className="fas fa-arrow-right ml-2"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ethical Use */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Ethical Use of Donations</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { icon: 'fa-bullseye', title: 'Mission Alignment', desc: 'All funds are used in ways that directly support our mission of helping non-teaching staff.' },
                { icon: 'fa-shield-alt', title: 'No Misrepresentation', desc: 'We make no exaggerated claims about our impact or activities.' },
                { icon: 'fa-user-tie', title: 'Dignity and Respect', desc: 'Support is provided in ways that respect the dignity of recipients.' },
                { icon: 'fa-lock', title: 'Confidentiality', desc: 'We maintain appropriate confidentiality regarding individual recipients.' },
                { icon: 'fa-ban', title: 'No Conflicts of Interest', desc: 'We avoid any situations where personal interests could conflict.' },
                { icon: 'fa-handshake', title: 'Community Accountability', desc: 'We are accountable to our donors, the university community, and staff members.' },
              ].map((item, idx) => (
                <div key={idx} className="bg-white rounded-lg shadow-md p-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <i className={`fas ${item.icon} text-primary text-xl`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Future Plans */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop"
                alt="Future transparency"
                width={800}
                height={600}
                className="rounded-xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Future Transparency Plans</h2>
              <div className="w-24 h-1 bg-primary mb-6"></div>
              <p className="text-lg text-gray-700 mb-6">
                As Òogórùn grows, we plan to enhance transparency through:
              </p>
              <ul className="space-y-3">
                {['Regular published financial reports', 'Annual impact reports', 'Public disclosure of major allocations (while maintaining recipient confidentiality)', 'Third-party verification or auditing when resources allow', 'Online portal for donors to track their contributions'].map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <i className="fas fa-check-circle text-primary mr-3 mt-1"></i>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Questions Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Questions or Concerns?</h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            If you have any questions about our financial practices, how funds are used, or concerns about transparency, please contact us. We take all inquiries seriously and are committed to addressing them honestly and promptly.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary px-10 py-5 rounded-lg font-semibold text-xl hover:bg-blue-50 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Contact Us <i className="fas fa-arrow-right ml-2"></i>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}

