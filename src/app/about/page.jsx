import React from 'react';
import { Target, Users, CheckCircle, Clock, BarChart3, MapPin, Shield, Zap, Heart, Globe, TrendingUp } from 'lucide-react';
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

  const stats = [
    { value: '0', label: 'Issues Resolved' },
    { value: '0', label: 'Cities Covered' },
    { value: '0%', label: 'Satisfaction Rate' },
    { value: '24H', label: 'Avg. Response Time' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-cyan-50">
      {/* Navigation without Dashboard */}
      <Navigation hideDashboard />

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Hero */}
        <div className="text-center mb-16 relative">
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
          <div className="relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-6 shadow-lg">
            <Zap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            CivicConnect
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Connecting citizens with their local government for faster, more efficient issue resolution.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-5 text-center shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="text-2xl font-bold text-blue-600 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Mission */}
        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm mb-16 border border-gray-100 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-28 h-28 bg-blue-100 rounded-full opacity-30"></div>
          <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-cyan-100 rounded-full opacity-30"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-center mb-6">
              <div className="p-3 bg-blue-100 rounded-xl mr-3">
                <Heart className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Our Mission</h2>
            </div>
            <p className="text-gray-700 text-center text-lg max-w-3xl mx-auto leading-relaxed">
              To bridge the gap between citizens and government with a modern, efficient platform 
              for reporting and tracking civic issues. We value <span className="text-blue-600 font-medium">transparency</span>,{' '}
              <span className="text-blue-600 font-medium">participation</span>, and{' '}
              <span className="text-blue-600 font-medium">efficiency</span>.
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="mb-16">
          <div className="flex items-center justify-center mb-10">
            <div className="p-3 bg-blue-100 rounded-xl mr-3">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">How CivicConnect Works</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition transform hover:-translate-y-1"
                >
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-blue-100 rounded-xl mr-4">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                  </div>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-cyan-400"></div>
          <div className="absolute -top-10 -right-10 w-28 h-28 bg-blue-100 rounded-full opacity-20"></div>
          <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-cyan-100 rounded-full opacity-20"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-center mb-4">
              <div className="p-2 bg-blue-100 rounded-lg mr-2">
                <Globe className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Ready to Make a Difference?</h2>
            </div>
            <p className="text-gray-700 max-w-xl mx-auto mb-8 text-lg">
              Join thousands of citizens actively improving their communities through CivicConnect.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => (window.location.href = '/report')}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-3 px-8 rounded-lg transition shadow-md hover:shadow-lg"
              >
                Report an Issue
              </button>
              <button
                onClick={() => (window.location.href = '/contact')}
                className="border border-blue-500 text-blue-500 hover:bg-blue-50 font-semibold py-3 px-8 rounded-lg transition"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}