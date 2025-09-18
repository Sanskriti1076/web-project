import React from 'react';
import { Target, Users, CheckCircle, Clock, BarChart3, MapPin, Shield, Zap } from 'lucide-react';
import Navigation from '../../components/Navigation';

export default function AboutPage() {
  const features = [
    {
      icon: Target,
      title: 'Smart Issue Routing',
      description: 'Automatically routes complaints to the appropriate department based on category and location for faster resolution.'
    },
    {
      icon: Clock,
      title: 'Real-time Tracking',
      description: 'Track the progress of your complaints in real-time with detailed status updates.'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Monitor civic issue trends and resolution rates with a simple analytics dashboard.'
    },
    {
      icon: MapPin,
      title: 'Location-based Reporting',
      description: 'GPS-enabled issue reporting for accurate problem identification.'
    },
    {
      icon: Shield,
      title: 'Secure & Verified',
      description: 'Aadhaar-linked authentication ensures secure and verified reporting.'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Empowers citizens to actively participate in improving their community.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation without Dashboard */}
      <Navigation hideDashboard />

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4 shadow-md">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2"> CivicConnect</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Connecting citizens with their local government for faster, more efficient issue resolution.
          </p>
        </div>

        {/* Mission */}
        <div className="bg-white rounded-xl p-8 shadow-sm mb-12">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-4">Our Mission</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto">
            To bridge the gap between citizens and government with a modern, efficient platform 
            for reporting and tracking civic issues. We value transparency, participation, and efficiency.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition"
              >
                <div className="flex items-center mb-3">
                  <div className="p-2 bg-blue-100 rounded-lg mr-3">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                </div>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center bg-white rounded-xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Ready to Make a Difference?</h2>
          <p className="text-gray-600 max-w-xl mx-auto mb-6">
            Join thousands of citizens actively improving their communities through CivicConnect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => (window.location.href = '/report')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition"
            >
              Report an Issue
            </button>
            <button
              onClick={() => (window.location.href = '/contact')}
              className="border border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold py-3 px-8 rounded-lg transition"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
