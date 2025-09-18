import React, { useState } from 'react';
import { Phone, CreditCard, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (phoneNumber.length !== 10 || !/^\d{10}$/.test(phoneNumber)) {
      setError('Phone number must be exactly 10 digits.');
      return;
    }
    if (aadhaarNumber.length !== 12 || !/^\d{12}$/.test(aadhaarNumber)) {
      setError('Aadhaar number must be exactly 12 digits.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      window.location.href = '/about';
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 relative">
      {/* Background subtle blur circle */}
      <div className="absolute top-20 left-1/3 w-72 h-72 bg-gray-300 rounded-full blur-3xl opacity-20"></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-md w-full bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-8 border border-gray-200">
        {/* Logo / Emblem */}
        <div className="flex flex-col items-center mb-6">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
            alt="Indian Emblem"
            className="w-16 h-16 mb-3"
          />
          <h1 className="text-2xl font-bold text-gray-800">CivicConnect</h1>
          <p className="text-gray-500 text-sm">Smart Civic Issue Reporting</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 text-center text-red-600 text-sm font-medium">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Phone Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition"
                placeholder="Enter your phone number"
                maxLength={10}
                required
              />
            </div>
          </div>

          {/* Aadhaar Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Aadhaar Number
            </label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                value={aadhaarNumber}
                onChange={(e) => setAadhaarNumber(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition"
                placeholder="Enter your Aadhaar number"
                maxLength={12}
                required
              />
            </div>
          </div>

          {/* Login Button (Blue) */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Help Text */}
        <div className="text-center mt-5">
          <p className="text-sm text-gray-500">
            New user? Your account will be created automatically upon first login.
          </p>
        </div>
      </div>
    </div>
  );
}

