
  import React, { useState, useRef } from 'react';
import { Upload, Camera, Mic, MapPin, Send, CheckCircle, AlertCircle, Calendar, Clock, Target } from 'lucide-react';
import Navigation from '../../components/Navigation';
import { saveComplaint, getComplaint } from '../api/utils/complaintsStorage.js';


export default function ReportIssuePage() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    urgency: 'Medium',
    images: [],
    audioFile: null,
    location: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedComplaint, setSubmittedComplaint] = useState(null);
  const [currentLocation, setCurrentLocation] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  
  const fileInputRef = useRef(null);
  const audioInputRef = useRef(null);

  const categories = [
    'Roads & Infrastructure',
    'Water Supply',
    'Electricity & Power',
    'Waste Management',
    'Street Lighting',
    'Public Transport',
    'Drainage & Sewerage',
    'Parks & Green Areas',
    'Noise Pollution',
    'Other'
  ];

  const urgencyLevels = ['Low', 'Medium', 'High', 'Critical'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...files]
    }));
  };

  const handleAudioUpload = (e) => {
    const file = e.target.files[0];
    setFormData(prev => ({
      ...prev,
      audioFile: file
    }));
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const locationString = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
          setCurrentLocation(locationString);
          setFormData(prev => ({
            ...prev,
            location: locationString
          }));
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Unable to get your location. Please enter it manually.');
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  const generateComplaintId = () => {
    return 'CC' + new Date().getFullYear() + 
           String(Math.floor(Math.random() * 10000)).padStart(4, '0');
  };

  const getDepartmentFromCategory = (category) => {
    const departmentMap = {
      'Roads & Infrastructure': 'Roads & Transport',
      'Water Supply': 'Water Department',
      'Electricity & Power': 'Electricity Board',
      'Waste Management': 'Sanitation Department',
      'Street Lighting': 'Municipal Corporation',
      'Public Transport': 'Transport Authority',
      'Drainage & Sewerage': 'Public Works Department',
      'Parks & Green Areas': 'Parks & Recreation',
      'Noise Pollution': 'Environmental Department',
      'Other': 'General Administration'
    };
    return departmentMap[category] || 'General Administration';
  };

  const calculatePriority = (urgency, category) => {
    const criticalCategories = ['Water Supply', 'Electricity & Power', 'Drainage & Sewerage'];
    if (urgency === 'Critical' || criticalCategories.includes(category)) {
      return 'High';
    }
    return urgency;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

  //   // Simulate form submission
  //   setTimeout(() => {
  //     const complaintId = generateComplaintId();
  //     const department = getDepartmentFromCategory(formData.category);
  //     const priority = calculatePriority(formData.urgency, formData.category);
  //     const currentDate = new Date();

  //     setSubmittedComplaint({
  //       id: complaintId,
  //       category: formData.category,
  //       department: department,
  //       priority: priority,
  //       location: formData.location || 'Location not provided',
  //       dateTime: currentDate.toLocaleString(),
  //       title: formData.title
  //     });

  //     setIsSubmitted(true);
  //     setIsSubmitting(false);
  //   }, 2000);
  // };
  setTimeout(() => {
  const complaintId = generateComplaintId();
  const department = getDepartmentFromCategory(formData.category);
  const priority = calculatePriority(formData.urgency, formData.category);
  const currentDate = new Date();

  const newComplaint = {
    id: complaintId,
    title: formData.title,
    description: formData.description,
    category: formData.category,
    urgency: formData.urgency,
    priority: priority,
    department: department,
    location: formData.location || 'Location not provided',
    dateTime: currentDate.toLocaleString(),
    images: formData.images,
    audioFile: formData.audioFile,
    currentStatus: 'Report Received',
    timeline: [
      {
        status: 'Report Received',
        completed: true,
        date: currentDate.toLocaleString(),
        description: 'Your complaint has been successfully submitted.'
      },
      {
        status: 'Sent to Department',
        completed: false,
        date: '',
        description: 'Complaint forwarded to the relevant department.'
      },
      {
        status: 'Under Review',
        completed: false,
        date: '',
        description: 'Department team will review your complaint.'
      },
      {
        status: 'In Progress',
        completed: false,
        date: '',
        description: 'Work on the issue has started.'
      },
      {
        status: 'Resolved',
        completed: false,
        date: '',
        description: 'Complaint will be marked resolved after completion.'
      }
    ],
    estimatedCompletion: '', // optional
    assignedOfficer: '', // optional
    contactNumber: '' // optional
  };

  // ✅ Save complaint to storage
  saveComplaint(newComplaint);

  // Update state to show confirmation
  setSubmittedComplaint(newComplaint);
  setIsSubmitted(true);
  setIsSubmitting(false);
}, 2000);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: '',
      urgency: 'Medium',
      images: [],
      audioFile: null,
      location: ''
    });
    setIsSubmitted(false);
    setSubmittedComplaint(null);
    setCurrentLocation('');
  };

  if (isSubmitted && submittedComplaint) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <Navigation />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Issue Submitted Successfully!</h1>
            <p className="text-gray-600">Your civic issue has been received and will be processed shortly.</p>
          </div>

          {/* Confirmation Card */}
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/20 mb-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Complaint Details</h2>
              <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-lg font-semibold">
                <span>ID: {submittedComplaint.id}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                  <Target className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-500">Category</p>
                    <p className="font-semibold text-gray-900">{submittedComplaint.category}</p>
                  </div>
                </div>

               <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                  <AlertCircle className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-500">Department</p>
                    <p className="font-semibold text-gray-900">{submittedComplaint.department}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                  <div className={`w-5 h-5 rounded-full ${
                    submittedComplaint.priority === 'High' ? 'bg-red-500' :
                    submittedComplaint.priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                  }`}></div>
                  <div>
                    <p className="text-sm text-gray-500">Priority</p>
                    <p className="font-semibold text-gray-900">{submittedComplaint.priority}</p>
                  </div>
                </div>
              </div>

           <div className="p-4 bg-gray-50 rounded-xl flex items-start gap-3 w-full">
  <MapPin className="w-5 h-5 text-green-600 flex-shrink-0" />
  <div className="flex-1 min-w-0">
    <p className="text-sm text-gray-500">Location</p>
    <p className="font-semibold text-gray-900 text-sm truncate">{submittedComplaint.location}</p>
  </div>


                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                  <Calendar className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="text-sm text-gray-500">Date & Time</p>
                    <p className="font-semibold text-gray-900">{submittedComplaint.dateTime}</p>
                  </div>
                </div>      
                <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <h3 className="font-semibold text-blue-900 mb-2">What's Next?</h3>
                  <p className="text-sm text-blue-700">
                    Your complaint has been automatically routed to the appropriate department. 
                    You can track its progress using the Status page with your complaint ID.
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-6 p-4 bg-gray-100 rounded-xl">
              <div className="h-40 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Issue Location Map</p>
                  <p className="text-xs text-gray-500">{submittedComplaint.location}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button
                onClick={resetForm}
                className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Report Another Issue
              </button>
              <button
                onClick={() => window.location.href = '/status'}
                className="flex-1 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-3 px-6 rounded-xl transition-all duration-300"
              >
                Track Status
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Report a Civic Issue</h1>
          <p className="text-gray-600">Help us improve your community by reporting issues that need attention</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white/70 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/20">
          <div className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Issue Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                placeholder="Brief description of the issue"
                required
              />
            </div>

            {/* Category and Urgency */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Urgency Level *
                </label>
                <select
                  name="urgency"
                  value={formData.urgency}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                >
                  {urgencyLevels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Detailed Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                placeholder="Provide detailed information about the issue..."
                required
              />
            </div>

            {/* Location
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Enter location or use GPS"
                />
                <button
                  type="button"
                  onClick={getCurrentLocation}
                  className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl transition-all duration-300 flex items-center space-x-2"
                >
                  <MapPin className="w-4 h-4" />
                  <span>GPS</span>
                </button>
                <button
  type="button"
  onClick={getCurrentLocation}
  className="flex-1 sm:flex-none w-full sm:w-auto px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl transition-all duration-300 flex items-center justify-center space-x-2"
>
  <MapPin className="w-4 h-4" />
  <span>GPS</span>
</button>

              </div>
            </div> */}
{/* Location */}
<div>
  <label className="block text-sm font-medium text-gray-700 mb-2">
    Location
  </label>
  <div className="flex flex-col sm:flex-row gap-3">
    <input
      type="text"
      name="location"
      value={formData.location}
      onChange={handleInputChange}
      className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 w-full"
      placeholder="Enter location or use GPS"
    />
    <button
      type="button"
      onClick={getCurrentLocation}
      className="w-full sm:w-auto px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl transition-all duration-300 flex items-center justify-center space-x-2"
    >
      <MapPin className="w-4 h-4" />
      <span>GPS</span>
    </button>
  </div>
</div>

            {/* File Uploads */}
            <div className="space-y-4">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Images
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-400 transition-colors duration-300">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    multiple
                    accept="image/*"
                    className="hidden"
                  />
                  <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">Click to upload images or drag and drop</p>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current.click()}
                    className="bg-blue-50 hover:bg-blue-100 text-blue-600 px-4 py-2 rounded-lg transition-colors duration-300"
                  >
                    Choose Files
                  </button>
                </div>
                
                {/* Image Preview */}
                {formData.images.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                    {formData.images.map((image, index) => (
                      <div key={index} className="relative">
                        <img
                          src={URL.createObjectURL(image)}
                          alt={`Upload ${index + 1}`}
                          className="w-full h-20 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600 transition-colors"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Audio Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Audio (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-400 transition-colors duration-300">
                  <input
                    type="file"
                    ref={audioInputRef}
                    onChange={handleAudioUpload}
                    accept="audio/*"
                    className="hidden"
                  />
                  <Mic className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">Upload audio description</p>
                  <button
                    type="button"
                    onClick={() => audioInputRef.current.click()}
                    className="bg-blue-50 hover:bg-blue-100 text-blue-600 px-4 py-2 rounded-lg transition-colors duration-300"
                  >
                    Choose Audio File
                  </button>
                </div>
                
                {formData.audioFile && (
                  <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-700">
                      Audio file: {formData.audioFile.name}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
  type="submit"
  disabled={isSubmitting}
  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
>
  {isSubmitting ? (
    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
  ) : (
    <>
      <Send className="w-5 h-5" />
      <span>Submit Issue Report</span>
    </>
  )}
</button>

            </div>
          </div>
        </form>
      </div>
    </div>
  );
}     