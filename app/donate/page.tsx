import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Donate - Support Òogórùn',
  description: 'Donate to Òogórùn and support non-teaching staff in university communities. Bank details and donation instructions.',
};

export default function Donate() {
  return (
    <>
      <Navbar />
      
      {/* Page Header */}
      <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Donate to Òogórùn</h1>
          <p className="text-xl md:text-2xl text-blue-100">Your contribution directly supports non-teaching staff members and their families</p>
        </div>
      </section>

      {/* How Your Donation Helps */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">How Your Donation Helps</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-700 mb-8 text-center leading-relaxed">
              Every donation to Òogórùn goes directly toward supporting non-teaching staff members in our university community. Your contribution helps us provide:
            </p>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-blue-50 p-6 rounded-lg">
                <i className="fas fa-hand-holding-usd text-primary text-3xl mb-4"></i>
                <p className="text-gray-700">Direct financial assistance for urgent needs</p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg">
                <i className="fas fa-graduation-cap text-green-600 text-3xl mb-4"></i>
                <p className="text-gray-700">Educational support for staff members' children</p>
              </div>
              <div className="bg-orange-50 p-6 rounded-lg">
                <i className="fas fa-ambulance text-orange-600 text-3xl mb-4"></i>
                <p className="text-gray-700">Emergency relief in times of crisis</p>
              </div>
              <div className="bg-purple-50 p-6 rounded-lg">
                <i className="fas fa-piggy-bank text-purple-600 text-3xl mb-4"></i>
                <p className="text-gray-700">Supplemental income to bridge financial gaps</p>
              </div>
            </div>
            <p className="text-lg text-gray-700 text-center">
              No matter the amount, your donation makes a meaningful difference in the lives of those who keep our university community running.
            </p>
          </div>
        </div>
      </section>

      {/* Bank Details */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border-4 border-primary rounded-xl shadow-2xl p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-university text-white text-2xl"></i>
              </div>
              <h3 className="text-3xl font-bold text-primary mb-2">Bank Account Details</h3>
              <p className="text-gray-600">Please use the following bank account details to make your donation:</p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-6 space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-200">
                <span className="font-semibold text-gray-700 text-lg">Bank Name:</span>
                <span className="font-mono text-gray-900 text-lg">[Bank Name]</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-200">
                <span className="font-semibold text-gray-700 text-lg">Account Name:</span>
                <span className="font-mono text-gray-900 text-lg">[Account Name]</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="font-semibold text-gray-700 text-lg">Account Number:</span>
                <span className="font-mono text-gray-900 text-lg">[Account Number]</span>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
              <p className="text-sm text-yellow-800">
                <i className="fas fa-info-circle mr-2"></i>
                <strong>Note:</strong> Please replace the placeholder information above with your actual bank details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Instructions */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Donation Instructions</h2>
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4 text-white font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Transfer Funds</h3>
                <p className="text-gray-700">Use your bank's mobile app, online banking, or visit a branch to transfer funds to the account details provided above.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4 text-white font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Include Reference</h3>
                <p className="text-gray-700">When making your transfer, please include "Òogórùn Donation" or your name in the transfer reference/description field. This helps us track and acknowledge donations.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4 text-white font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Confirmation (Optional)</h3>
                <p className="text-gray-700">If you would like to receive a confirmation of your donation, please email us at [email address] with your transfer details. We will send you a receipt or acknowledgment.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thank You Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-heart text-primary text-3xl"></i>
          </div>
          <h2 className="text-4xl font-bold mb-6">Thank You</h2>
          <p className="text-xl text-blue-100 leading-relaxed">
            Your support makes our work possible. Every donation, regardless of size, contributes to creating a more supportive and equitable university community. Thank you for believing in our mission and for your generosity.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}

