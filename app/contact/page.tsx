import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Contact - Get in Touch with Òogórùn',
  description: 'Contact Òogórùn. Get in touch with questions, inquiries, or to learn more about supporting non-teaching staff.',
};

export default function Contact() {
  return (
    <>
      <Navbar />
      
      {/* Page Header */}
      <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl md:text-2xl text-blue-100">We're here to answer your questions and hear from you</p>
        </div>
      </section>

      {/* Get in Touch */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-700 text-center mb-12 leading-relaxed">
              Whether you have questions about Òogórùn, want to learn more about how to support our mission, need information about donations, or have feedback to share, we'd love to hear from you.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-lg p-8 text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-envelope text-primary text-2xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Email</h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-semibold text-gray-700 mb-2">General Inquiries:</p>
                    <a href="mailto:[email@example.com]" className="text-primary hover:underline">
                      [email@example.com]
                    </a>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-700 mb-2">Donation Questions:</p>
                    <a href="mailto:[donations@example.com]" className="text-primary hover:underline">
                      [donations@example.com]
                    </a>
                  </div>
                </div>
                <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded text-left">
                  <p className="text-xs text-yellow-800">
                    <i className="fas fa-info-circle mr-2"></i>
                    Please replace the placeholder email addresses above with your actual contact emails.
                  </p>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl shadow-lg p-8 text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-phone text-green-600 text-2xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Phone</h3>
                <div>
                  <p className="font-semibold text-gray-700 mb-2">Phone Number:</p>
                  <a href="tel:[phone-number]" className="text-green-600 hover:underline text-lg">
                    [Phone Number]
                  </a>
                </div>
                <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded text-left">
                  <p className="text-xs text-yellow-800">
                    <i className="fas fa-info-circle mr-2"></i>
                    Please replace the placeholder phone number above with your actual contact number.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What to Include */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">What to Include in Your Message</h2>
          <p className="text-lg text-gray-700 mb-6 text-center">
            To help us respond to your inquiry as quickly and effectively as possible, please include:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {['Your name', 'Your relationship to the university community (if applicable)', 'The nature of your inquiry', 'Any specific questions you have', 'Your preferred method of response'].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-md p-4 flex items-start">
                <i className="fas fa-check-circle text-primary mr-3 mt-1"></i>
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Response Time & Organizing Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Response Time</h2>
              <div className="w-24 h-1 bg-primary mb-6"></div>
              <p className="text-lg text-gray-700">
                We aim to respond to all inquiries within 2-3 business days. If your inquiry is urgent, please indicate this in your message, and we will do our best to respond sooner.
              </p>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Organizing Team</h2>
              <div className="w-24 h-1 bg-primary mb-6"></div>
              <p className="text-lg text-gray-700 mb-4">
                Òogórùn is led by a team of dedicated students committed to supporting non-teaching staff in our university community. Our organizing team includes:
              </p>
              <ul className="space-y-2">
                {['[Name/Role]: [Brief description or role]', '[Name/Role]: [Brief description or role]', '[Name/Role]: [Brief description or role]'].map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <i className="fas fa-user text-primary mr-3 mt-1"></i>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 bg-blue-50 border-l-4 border-blue-400 p-3 rounded">
                <p className="text-sm text-gray-700">
                  <i className="fas fa-info-circle mr-2"></i>
                  Please replace the placeholder information above with actual names and roles of your organizing team members, or remove this section if you prefer not to include specific names.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Common Questions</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-8 text-center">
              Before contacting us, you might find answers to common questions on our other pages:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: 'About Òogórùn', link: '/about', desc: 'Learn about our mission and values' },
                { title: 'What We Do', link: '/what-we-do', desc: 'Understand our programs and support mechanisms' },
                { title: 'Donate', link: '/donate', desc: 'Find bank details and donation instructions' },
                { title: 'Transparency', link: '/transparency', desc: 'Learn about our accountability and fund handling' },
                { title: 'Impact', link: '/impact', desc: 'See our activities and impact reporting' },
              ].map((item, idx) => (
                <Link
                  key={idx}
                  href={item.link}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
                >
                  <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                  <i className="fas fa-arrow-right text-primary mt-2 inline-block"></i>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partnerships & Feedback */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
                alt="Partnerships"
                width={800}
                height={600}
                className="rounded-xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Partnerships & Collaborations</h2>
              <div className="w-24 h-1 bg-primary mb-6"></div>
              <p className="text-lg text-gray-700 mb-6">
                If you represent an organization, business, or initiative interested in partnering with Òogórùn or collaborating on projects that align with our mission, we'd love to hear from you. Please reach out via email with details about your organization and proposed collaboration.
              </p>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 mt-12">Feedback</h2>
              <div className="w-24 h-1 bg-primary mb-6"></div>
              <p className="text-lg text-gray-700">
                We welcome feedback on our website, programs, and operations. Your input helps us improve and better serve the non-teaching staff community. Please don't hesitate to share your thoughts, suggestions, or concerns.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

