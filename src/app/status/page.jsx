// // src/pages/status/StatusPage.jsx
// import React, { useState } from 'react';
// import { Search, CheckCircle, Clock, FileText, MapPin, Calendar, AlertTriangle } from 'lucide-react';
// import Navigation from '../../components/Navigation';
// import { getComplaint } from '../api/utils/complaintsStorage';

// export default function StatusPage() {
//   const [complaintId, setComplaintId] = useState('');
//   const [statusData, setStatusData] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleSearch = () => {
//     if (!complaintId.trim()) {
//       setError('Please enter a complaint ID');
//       return;
//     }

//     setIsLoading(true);
//     setError('');

//     setTimeout(() => {
//       const complaint = getComplaint(complaintId.toUpperCase());
//       if (complaint) {
//         setStatusData(complaint);
//         setError('');
//       } else {
//         setStatusData(null);
//         setError('Complaint ID not found. Please check the ID and try again.');
//       }
//       setIsLoading(false);
//     }, 500); // small delay to simulate loading
//   };

//   const getStatusIcon = (status, completed) => {
//     if (completed) return <CheckCircle className="w-6 h-6 text-green-500" />;
//     if (status === statusData?.currentStatus) return <Clock className="w-6 h-6 text-blue-500 animate-pulse" />;
//     return <div className="w-6 h-6 rounded-full border-2 border-gray-300"></div>;
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'Resolved': return 'text-green-600 bg-green-100';
//       case 'In Progress': return 'text-blue-600 bg-blue-100';
//       case 'Under Review': return 'text-yellow-600 bg-yellow-100';
//       case 'Sent to Department': return 'text-purple-600 bg-purple-100';
//       case 'Report Received': return 'text-gray-600 bg-gray-100';
//       default: return 'text-gray-600 bg-gray-100';
//     }
//   };

//   const getPriorityColor = (priority) => {
//     switch (priority) {
//       case 'High': return 'text-red-600 bg-red-100';
//       case 'Medium': return 'text-yellow-600 bg-yellow-100';
//       case 'Low': return 'text-green-600 bg-green-100';
//       default: return 'text-gray-600 bg-gray-100';
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
//       <Navigation />
      
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">Track Complaint Status</h1>
//           <p className="text-gray-600">Enter your complaint ID to track the progress of your issue</p>
//         </div>

//         {/* Search Section */}
//         <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/20 mb-8">
//           <div className="max-w-md mx-auto">
//             <label className="block text-sm font-medium text-gray-700 mb-2">Complaint ID</label>
//             <div className="flex gap-3">
//               <input
//                 type="text"
//                 value={complaintId}
//                 onChange={(e) => setComplaintId(e.target.value.toUpperCase())}
//                 className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
//                 placeholder="Enter complaint ID (e.g., CC20240001)"
//                 onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
//               />
//               <button
//                 onClick={handleSearch}
//                 disabled={isLoading}
//                 className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2 disabled:opacity-50"
//               >
//                 {isLoading ? (
//                   <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                 ) : (
//                   <>
//                     <Search className="w-5 h-5" />
//                     <span>Search</span>
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>

//           {/* Error Message */}
//           {error && (
//             <div className="mt-4 max-w-md mx-auto p-4 bg-red-50 border border-red-200 rounded-xl">
//               <div className="flex items-center space-x-2">
//                 <AlertTriangle className="w-5 h-5 text-red-500" />
//                 <p className="text-red-700 text-sm">{error}</p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Status Results */}
//         {statusData && (
//           <div className="space-y-8">
//             {/* Complaint Overview */}
//             <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/20">
//               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
//                 <div>
//                   <h2 className="text-2xl font-semibold text-gray-900 mb-2">{statusData.title}</h2>
//                   <div className="flex items-center space-x-4 text-sm text-gray-600">
//                     <span className="flex items-center space-x-1">
//                       <FileText className="w-4 h-4" />
//                       <span>ID: {statusData.id}</span>
//                     </span>
//                     <span className="flex items-center space-x-1">
//                       <Calendar className="w-4 h-4" />
//                       <span>Submitted: {new Date(statusData.dateTime).toLocaleDateString()}</span>
//                     </span>
//                   </div>
//                 </div>
//                 <div className="mt-4 lg:mt-0 flex flex-col space-y-2">
//                   <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(statusData.currentStatus)}`}>
//                     {statusData.currentStatus}
//                   </span>
//                   <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getPriorityColor(statusData.priority)}`}>
//                     {statusData.priority} Priority
//                   </span>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 <div className="p-4 bg-gray-50 rounded-xl">
//                   <h3 className="font-semibold text-gray-900 mb-2">Category</h3>
//                   <p className="text-gray-700">{statusData.category}</p>
//                 </div>
//                 <div className="p-4 bg-gray-50 rounded-xl">
//                   <h3 className="font-semibold text-gray-900 mb-2">Department</h3>
//                   <p className="text-gray-700">{statusData.department}</p>
//                 </div>
//                 <div className="p-4 bg-gray-50 rounded-xl">
//                   <h3 className="font-semibold text-gray-900 mb-2">Location</h3>
//                   <div className="flex items-center space-x-1">
//                     <MapPin className="w-4 h-4 text-gray-500" />
//                     <p className="text-gray-700">{statusData.location}</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Progress Timeline */}
//             <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/20">
//               <h3 className="text-xl font-semibold text-gray-900 mb-6">Progress Timeline</h3>
              
//               <div className="space-y-6">
//                 {statusData.timeline.map((step, index) => (
//                   <div key={index} className="flex items-start space-x-4">
//                     <div className="flex-shrink-0 mt-1">
//                       {getStatusIcon(step.status, step.completed)}
//                     </div>
//                     <div className="flex-1 min-w-0">
//                       <div className="flex items-center justify-between">
//                         <h4 className={`font-semibold ${
//                           step.completed ? 'text-gray-900' : 
//                           step.status === statusData.currentStatus ? 'text-blue-600' : 'text-gray-500'
//                         }`}>
//                           {step.status}
//                         </h4>
//                         {step.date && (
//                           <span className="text-sm text-gray-500">{step.date}</span>
//                         )}
//                       </div>
//                       <p className={`text-sm mt-1 ${
//                         step.completed ? 'text-gray-700' : 
//                         step.status === statusData.currentStatus ? 'text-blue-600' : 'text-gray-500'
//                       }`}>
//                         {step.description}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Progress Bar */}
//               <div className="mt-8 pt-6 border-t border-gray-200">
//                 <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
//                   <span>Progress</span>
//                   <span>{Math.round((statusData.timeline.filter(step => step.completed).length / statusData.timeline.length) * 100)}% Complete</span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2">
//                   <div 
//                     className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-500"
//                     style={{ 
//                       width: `${(statusData.timeline.filter(step => step.completed).length / statusData.timeline.length) * 100}%` 
//                     }}
//                   ></div>
//                 </div>
//               </div>
//             </div>

//             {/* Contact Information */}
//             <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/20">
//               <h3 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h3>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div className="p-4 bg-blue-50 rounded-xl">
//                   <h4 className="font-semibold text-blue-900 mb-2">Assigned Officer</h4>
//                   <p className="text-blue-700">{statusData.assignedOfficer || 'Not Assigned Yet'}</p>
//                   <p className="text-blue-600 text-sm">{statusData.contactNumber || '-'}</p>
//                 </div>
//                 <div className="p-4 bg-green-50 rounded-xl">
//                   <h4 className="font-semibold text-green-900 mb-2">Estimated Completion</h4>
//                   <p className="text-green-700">
//                     {statusData.estimatedCompletion ? statusData.estimatedCompletion : 'Pending'}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
// src/pages/StatusPage.jsx
import React, { useState, useEffect } from 'react';
import {
  Search, CheckCircle, Clock, FileText, MapPin, Calendar, AlertTriangle
} from 'lucide-react';
import Navigation from '../../components/Navigation';
// import { getComplaint, getAllComplaints } from '../utils/complaintsStorage';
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Track Complaint Status</h1>
          <p className="text-gray-600">Search by ID or view all your complaints</p>
        </div>
{/* Search Section */}
<div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/20 mb-8">
  <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
    <input
      type="text"
      value={complaintId}
      onChange={(e) => setComplaintId(e.target.value.toUpperCase())}
      placeholder="Enter complaint ID"
      className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 w-full"
      onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
    />
    <button
      onClick={handleSearch}
      disabled={isLoading}
      className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex items-center justify-center space-x-2 disabled:opacity-50"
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
            <div className="mt-4 max-w-md mx-auto p-4 bg-red-50 border border-red-200 rounded-xl flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}
        </div>

        {/* Single Complaint Status */}
        {statusData && (
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/20 mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">{statusData.title}</h2>
            <div className="flex flex-wrap gap-4 mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(statusData.currentStatus)}`}>{statusData.currentStatus}</span>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getPriorityColor(statusData.priority)}`}>{statusData.priority} Priority</span>
            </div>

            {/* Timeline */}
            <div className="space-y-4">
              {statusData.timeline.map((step, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 mt-1">{getStatusIcon(step.status, step.completed)}</div>
                  <div>
                    <div className="flex justify-between">
                      <h4 className={`${step.completed ? 'text-gray-900' : step.status === statusData.currentStatus ? 'text-blue-600' : 'text-gray-500'} font-semibold`}>
                        {step.status}
                      </h4>
                      {step.date && <span className="text-sm text-gray-500">{step.date}</span>}
                    </div>
                    <p className={`${step.completed ? 'text-gray-700' : step.status === statusData.currentStatus ? 'text-blue-600' : 'text-gray-500'} text-sm mt-1`}>
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Complaints */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">All My Complaints</h2>
          {allComplaints.length === 0 ? (
            <p className="text-gray-500">No complaints submitted yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {allComplaints.map((c) => (
                <div key={c.id} className="bg-white/70 backdrop-blur-xl p-4 rounded-xl shadow border border-white/20">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold text-gray-900">{c.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-sm font-semibold ${getStatusColor(c.currentStatus)}`}>{c.currentStatus}</span>
                  </div>
                  <p className="text-sm text-gray-700 mb-1"><strong>ID:</strong> {c.id}</p>
                  <p className="text-sm text-gray-700 mb-1"><strong>Priority:</strong> {c.priority}</p>
                  <p className="text-sm text-gray-700 mb-1"><strong>Department:</strong> {c.department}</p>
                  <p className="text-sm text-gray-700 mb-1 flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {c.location}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
