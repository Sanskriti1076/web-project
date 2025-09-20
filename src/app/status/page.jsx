import React, { useState, useEffect } from 'react';
import {
  Search, CheckCircle, Clock, FileText, MapPin, Calendar, AlertTriangle,
  ArrowRight, Shield, TrendingUp, FileCheck
} from 'lucide-react';
import Navigation from '../../components/Navigation';
import { saveComplaint, getComplaint, getAllComplaints } from '../api/utils/complaintsStorage';

export default function StatusPage() {
  const [complaintId, setComplaintId] = useState('');
  const [statusData, setStatusData] = useState(null);
  const [allComplaints, setAllComplaints] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Load all complaints on page load
  useEffect(() => {
    const complaints = getAllComplaints();
    setAllComplaints(complaints);
  }, []);

  const handleSearch = () => {
    if (!complaintId.trim()) {
      setError('Please enter a complaint ID');
      setStatusData(null);
      return;
    }

    setIsLoading(true);
    setError('');

    setTimeout(() => {
      const complaint = getComplaint(complaintId.toUpperCase());
      if (complaint) {
        setStatusData(complaint);
        setError('');
      } else {
        setStatusData(null);
        setError('Complaint ID not found. Please check the ID and try again.');
      }
      setIsLoading(false);
    }, 500); // simulate loading
  };

  const getStatusIcon = (status, completed) => {
    if (completed) return <CheckCircle className="w-6 h-6 text-green-500" />;
    if (status === statusData?.currentStatus) return <Clock className="w-6 h-6 text-blue-500 animate-pulse" />;
    return <div className="w-6 h-6 rounded-full border-2 border-gray-300"></div>;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Resolved': return 'text-green-600 bg-green-100';
      case 'In Progress': return 'text-blue-600 bg-blue-100';
      case 'Under Review': return 'text-yellow-600 bg-yellow-100';
      case 'Sent to Department': return 'text-purple-600 bg-purple-100';
      case 'Report Received': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'text-red-600 bg-red-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-teal-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      
      <div className="relative z-10">
        <Navigation />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <div className="relative inline-block mb-4">
              <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-20"></div>
              <div className="relative bg-gradient-to-br from-blue-100 to-cyan-100 p-4 rounded-2xl shadow-md inline-flex">
                <TrendingUp className="w-12 h-12 text-blue-600" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
              Track Complaint Status
            </h1>
            <p className="text-gray-600 text-lg">Search by ID or view all your complaints</p>
          </div>

          {/* Search Section */}
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/20 mb-8">
            <div className="max-w-md mx-auto">
              <div className="flex items-center justify-center gap-2 mb-6 p-3 bg-blue-50 rounded-lg border border-blue-100">
                <FileCheck className="w-5 h-5 text-blue-600" />
                <span className="text-sm text-blue-700">Enter your complaint ID to track its status</span>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={complaintId}
                  onChange={(e) => setComplaintId(e.target.value.toUpperCase())}
                  placeholder="Enter complaint ID"
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition shadow-sm w-full"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
                <button
                  onClick={handleSearch}
                  disabled={isLoading}
                  className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-xl flex items-center justify-center space-x-2 disabled:opacity-50 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Search className="w-5 h-5" />
                      <span>Search</span>
                    </>
                  )}
                </button>
              </div>

              {error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}
            </div>
          </div>

          {/* Single Complaint Status */}
          {statusData && (
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/20 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">{statusData.title}</h2>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className={`px-3 py-1.5 rounded-full text-sm font-semibold ${getStatusColor(statusData.currentStatus)}`}>
                  {statusData.currentStatus}
                </span>
                <span className={`px-3 py-1.5 rounded-full text-sm font-semibold ${getPriorityColor(statusData.priority)}`}>
                  {statusData.priority} Priority
                </span>
              </div>

              {/* Timeline */}
              <div className="relative">
                <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gray-200 -z-10"></div>
                <div className="space-y-6">
                  {statusData.timeline.map((step, i) => (
                    <div key={i} className="flex items-start space-x-4">
                      <div className="flex-shrink-0 mt-1">{getStatusIcon(step.status, step.completed)}</div>
                      <div className="flex-1 bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <div className="flex justify-between items-center">
                          <h4 className={`${step.completed ? 'text-gray-900' : step.status === statusData.currentStatus ? 'text-blue-600' : 'text-gray-500'} font-semibold`}>
                            {step.status}
                          </h4>
                          {step.date && <span className="text-sm text-gray-500">{step.date}</span>}
                        </div>
                        <p className={`${step.completed ? 'text-gray-700' : step.status === statusData.currentStatus ? 'text-blue-600' : 'text-gray-500'} text-sm mt-2`}>
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* All Complaints */}
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/20">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-8 h-8 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">All My Complaints</h2>
            </div>
            
            {allComplaints.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No complaints submitted yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {allComplaints.map((c) => (
                  <div key={c.id} className="bg-gradient-to-br from-gray-50 to-blue-50 p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-semibold text-gray-900">{c.title}</h3>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(c.currentStatus)}`}>
                        {c.currentStatus}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-700"><strong className="text-gray-600">ID:</strong> {c.id}</p>
                      <p className="text-sm text-gray-700"><strong className="text-gray-600">Priority:</strong> 
                        <span className={`ml-1 px-2 py-0.5 rounded-full ${getPriorityColor(c.priority)}`}>
                          {c.priority}
                        </span>
                      </p>
                      <p className="text-sm text-gray-700"><strong className="text-gray-600">Department:</strong> {c.department}</p>
                      <p className="text-sm text-gray-700 flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-gray-500" /> {c.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}