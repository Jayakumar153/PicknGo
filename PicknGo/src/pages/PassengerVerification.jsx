import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const PassengerVerification = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    // Personal Details
    fullName: "",
    age: "",
    gender: "",
    emergencyContact: "",
    relationship: "",
    
    // Luggage Details
    hasLuggage: false,
    luggageWeight: "",
    luggagePieces: "",
    luggageDescription: "",
    
    // Contact Information
    phone: "",
    phoneOTP: "",
    email: "",
    emailCode: "",
    alternatePhone: "",
    
    // Documents
    profilePhoto: null,
    profilePhotoURL: "",
    idProof: null,
    idProofURL: "",
  });
  
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [verificationComplete, setVerificationComplete] = useState(false);

  const steps = [
    { id: 0, name: "Personal Details", icon: "👤" },
    { id: 1, name: "Luggage Info", icon: "🎒" },
    { id: 2, name: "Contact Info", icon: "📱" },
    { id: 3, name: "Documents", icon: "📄" },
    { id: 4, name: "Review", icon: "✅" }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((old) => ({
      ...old,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((old) => ({
        ...old,
        [name]: "",
      }));
    }
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (files && files[0]) {
      const file = files[0];
      const validImageTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
      const maxSize = 5 * 1024 * 1024;

      if (!validImageTypes.includes(file.type)) {
        setErrors((old) => ({
          ...old,
          [name]: "Please upload JPEG, PNG, or PDF files only",
        }));
        return;
      }

      if (file.size > maxSize) {
        setErrors((old) => ({
          ...old,
          [name]: "File size must be less than 5MB",
        }));
        return;
      }

      setFormData((old) => ({
        ...old,
        [name]: file,
        [`${name}URL`]: URL.createObjectURL(file),
      }));

      if (errors[name]) {
        setErrors((old) => ({
          ...old,
          [name]: "",
        }));
      }
    }
  };

  const validateStep = (step) => {
    const errs = {};
    
    switch (step) {
      case 0:
        if (!formData.fullName.trim()) errs.fullName = "Full name is required";
        if (!formData.age || formData.age < 18 || formData.age > 100) errs.age = "Age must be between 18 and 100";
        if (!formData.gender) errs.gender = "Please select gender";
        if (!formData.emergencyContact.match(/^[6-9]\d{9}$/)) errs.emergencyContact = "Enter valid 10-digit father's phone number";
        if (!formData.relationship) errs.relationship = "Please specify relationship";
        break;
      case 1:
        if (formData.hasLuggage) {
          if (!formData.luggageWeight || formData.luggageWeight <= 0) errs.luggageWeight = "Enter valid luggage weight";
          if (!formData.luggagePieces || formData.luggagePieces < 1) errs.luggagePieces = "Enter number of luggage pieces";
          if (formData.luggageWeight > 50) errs.luggageWeight = "Luggage weight cannot exceed 50kg";
        }
        break;
      case 2:
        if (!formData.phone.match(/^[6-9]\d{9}$/)) errs.phone = "Enter valid 10-digit phone number";
        if (!formData.phoneOTP || formData.phoneOTP.length !== 6) errs.phoneOTP = "Enter 6-digit OTP";
        if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = "Enter valid email address";
        if (!formData.emailCode || formData.emailCode.length !== 6) errs.emailCode = "Enter 6-digit verification code";
        break;
      case 3:
        if (!formData.profilePhoto) errs.profilePhoto = "Profile photo is required";
        if (!formData.idProof) errs.idProof = "ID proof is required";
        break;
    }
    return errs;
  };

  const handleNext = () => {
    const errs = validateStep(activeStep);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validateStep(activeStep);
    setErrors(errs);
    
    if (Object.keys(errs).length === 0) {
      setSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setSubmitting(false);
        setVerificationComplete(true);
      }, 2000);
    }
  };

  const simulateOTP = (type) => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    if (type === 'phone') {
      setFormData(prev => ({ ...prev, phoneOTP: otp }));
      alert(`📱 OTP sent to ${formData.phone}: ${otp}`);
    } else {
      setFormData(prev => ({ ...prev, emailCode: otp }));
      alert(`📧 Verification code sent to ${formData.email}: ${otp}`);
    }
  };

  const handleGoToBooking = () => {
    navigate("/booking-payment");
  };

  const handleGoToHome = () => {
    navigate("/");
  };

  // Success Page Component
  const SuccessPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="absolute top-0 left-0 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="relative max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-32 h-32 bg-white rounded-full shadow-lg mb-6 mx-auto">
            <span className="text-6xl">🎉</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            Verification Successful!
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Your details have been verified successfully
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
          <div className="p-12 text-center">
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white text-4xl mx-auto mb-6">
              ✅
            </div>
            
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Welcome, {formData.fullName}!
            </h2>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Your passenger verification is complete. You can now proceed to book your ride 
              and enjoy a safe and comfortable journey with us.
            </p>

            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-8">
              <h3 className="font-semibold text-green-800 mb-3 text-lg">📋 Verification Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div><span className="text-gray-600">Name:</span><p className="font-semibold">{formData.fullName}</p></div>
                <div><span className="text-gray-600">Age:</span><p className="font-semibold">{formData.age} years</p></div>
                <div><span className="text-gray-600">Phone:</span><p className="font-semibold">{formData.phone}</p></div>
                <div><span className="text-gray-600">Email:</span><p className="font-semibold">{formData.email}</p></div>
                <div className="md:col-span-2">
                  <span className="text-gray-600">Emergency Contact:</span>
                  <p className="font-semibold">{formData.emergencyContact} ({formData.relationship})</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleGoToBooking}
                className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                🚗 Proceed to Booking
              </button>
              
              <button
                onClick={handleGoToHome}
                className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300"
              >
                🏠 Go to Home
              </button>
            </div>

            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-4">
              <p className="text-blue-700 text-sm">
                <strong>Note:</strong> Your verified information will be used for all future bookings. 
                You can update your details anytime from your profile section.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (verificationComplete) {
    return <SuccessPage />;
  }

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">
                  👤
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Personal Details</h3>
                  <p className="text-sm text-gray-600">Tell us about yourself</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.fullName ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    }`}
                  />
                  {errors.fullName && <p className="text-red-500 text-sm mt-2">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Age *
                  </label>
                  <input
                    type="number"
                    name="age"
                    placeholder="Enter your age"
                    value={formData.age}
                    onChange={handleInputChange}
                    min="18"
                    max="100"
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.age ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    }`}
                  />
                  {errors.age && <p className="text-red-500 text-sm mt-2">{errors.age}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Gender *
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.gender ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    }`}
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                  </select>
                  {errors.gender && <p className="text-red-500 text-sm mt-2">{errors.gender}</p>}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Father's Phone Number (Emergency Contact) *
                  </label>
                  <input
                    type="tel"
                    name="emergencyContact"
                    placeholder="Enter father's 10-digit phone number"
                    value={formData.emergencyContact}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.emergencyContact ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    }`}
                  />
                  {errors.emergencyContact && <p className="text-red-500 text-sm mt-2">{errors.emergencyContact}</p>}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Relationship with Emergency Contact *
                  </label>
                  <select
                    name="relationship"
                    value={formData.relationship}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.relationship ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    }`}
                  >
                    <option value="">Select Relationship</option>
                    <option value="father">Father</option>
                    <option value="mother">Mother</option>
                    <option value="brother">Brother</option>
                    <option value="sister">Sister</option>
                    <option value="spouse">Spouse</option>
                    <option value="friend">Friend</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.relationship && <p className="text-red-500 text-sm mt-2">{errors.relationship}</p>}
                </div>
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-6 border border-orange-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
                  🎒
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Luggage Information</h3>
                  <p className="text-sm text-gray-600">Tell us about your luggage</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    name="hasLuggage"
                    checked={formData.hasLuggage}
                    onChange={handleInputChange}
                    id="hasLuggage"
                    className="w-5 h-5 text-orange-500 rounded focus:ring-orange-500"
                  />
                  <label htmlFor="hasLuggage" className="text-sm font-semibold text-gray-700">
                    I will be carrying luggage
                  </label>
                </div>

                {formData.hasLuggage && (
                  <div className="space-y-4 pl-8 border-l-2 border-orange-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Total Weight (kg) *
                        </label>
                        <input
                          type="number"
                          name="luggageWeight"
                          placeholder="Weight in kg (max 50kg)"
                          value={formData.luggageWeight}
                          onChange={handleInputChange}
                          min="0"
                          max="50"
                          step="0.1"
                          className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 ${
                            errors.luggageWeight ? 'border-red-300 bg-red-50' : 'border-gray-200'
                          }`}
                        />
                        {errors.luggageWeight && <p className="text-red-500 text-sm mt-2">{errors.luggageWeight}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Number of Pieces *
                        </label>
                        <input
                          type="number"
                          name="luggagePieces"
                          placeholder="Number of bags"
                          value={formData.luggagePieces}
                          onChange={handleInputChange}
                          min="1"
                          max="10"
                          className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 ${
                            errors.luggagePieces ? 'border-red-300 bg-red-50' : 'border-gray-200'
                          }`}
                        />
                        {errors.luggagePieces && <p className="text-red-500 text-sm mt-2">{errors.luggagePieces}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Luggage Description
                      </label>
                      <textarea
                        name="luggageDescription"
                        placeholder="Describe your luggage (e.g., 2 suitcases, 1 backpack, 1 laptop bag)"
                        value={formData.luggageDescription}
                        onChange={handleInputChange}
                        rows="3"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                  📱
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Contact Verification</h3>
                  <p className="text-sm text-gray-600">Verify your phone and email</p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <div className="flex space-x-3">
                    <div className="flex-1">
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Enter 10-digit phone number"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                          errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200'
                        }`}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => simulateOTP('phone')}
                      disabled={!formData.phone.match(/^[6-9]\d{9}$/)}
                      className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300"
                    >
                      Send OTP
                    </button>
                  </div>
                  {errors.phone && <p className="text-red-500 text-sm mt-2">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Enter OTP *
                  </label>
                  <input
                    type="text"
                    name="phoneOTP"
                    placeholder="Enter 6-digit OTP"
                    value={formData.phoneOTP}
                    onChange={handleInputChange}
                    maxLength="6"
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                      errors.phoneOTP ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    }`}
                  />
                  {errors.phoneOTP && <p className="text-red-500 text-sm mt-2">{errors.phoneOTP}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <div className="flex space-x-3">
                    <div className="flex-1">
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                          errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200'
                        }`}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => simulateOTP('email')}
                      disabled={!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)}
                      className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300"
                    >
                      Send Code
                    </button>
                  </div>
                  {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Enter Verification Code *
                  </label>
                  <input
                    type="text"
                    name="emailCode"
                    placeholder="Enter 6-digit code"
                    value={formData.emailCode}
                    onChange={handleInputChange}
                    maxLength="6"
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                      errors.emailCode ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    }`}
                  />
                  {errors.emailCode && <p className="text-red-500 text-sm mt-2">{errors.emailCode}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Alternate Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    name="alternatePhone"
                    placeholder="Enter alternate phone number"
                    value={formData.alternatePhone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white">
                  👤
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Profile Photo</h3>
                  <p className="text-sm text-gray-600">Upload a clear photo for identification</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
                  errors.profilePhoto ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-purple-400 hover:bg-purple-50'
                }`}>
                  <div className="text-4xl mb-4">📸</div>
                  <p className="text-gray-600 mb-4">Upload your profile photo</p>
                  <input
                    type="file"
                    name="profilePhoto"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="profilePhoto"
                  />
                  <label
                    htmlFor="profilePhoto"
                    className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 rounded-xl font-semibold cursor-pointer hover:from-purple-600 hover:to-pink-600 transition-all duration-300"
                  >
                    Choose Photo
                  </label>
                </div>

                {formData.profilePhotoURL && (
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">Preview:</p>
                    <img
                      src={formData.profilePhotoURL}
                      alt="Profile preview"
                      className="w-32 h-32 rounded-full mx-auto border-4 border-white shadow-lg object-cover"
                    />
                    <p className="text-sm text-green-600 mt-2">✓ Photo uploaded successfully</p>
                  </div>
                )}

                {errors.profilePhoto && (
                  <p className="text-red-500 text-sm text-center">{errors.profilePhoto}</p>
                )}
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl p-6 border border-indigo-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white">
                  🆔
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">ID Proof</h3>
                  <p className="text-sm text-gray-600">Upload any government ID proof</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
                  errors.idProof ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-indigo-400 hover:bg-indigo-50'
                }`}>
                  <div className="text-3xl mb-3">📄</div>
                  <p className="text-gray-600 mb-4">Upload Aadhaar, PAN, or Driving License</p>
                  <input
                    type="file"
                    name="idProof"
                    accept="image/*,application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    id="idProof"
                  />
                  <label
                    htmlFor="idProof"
                    className="inline-block bg-gradient-to-r from-indigo-500 to-blue-500 text-white py-3 px-6 rounded-xl font-semibold cursor-pointer hover:from-indigo-600 hover:to-blue-600 transition-all duration-300"
                  >
                    Upload ID Proof
                  </label>
                </div>

                {formData.idProofURL && (
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">Preview:</p>
                    <img
                      src={formData.idProofURL}
                      alt="ID proof preview"
                      className="max-w-full h-48 mx-auto rounded-lg border-2 border-gray-200 object-contain"
                    />
                    <p className="text-sm text-green-600 mt-2">✓ ID proof uploaded successfully</p>
                  </div>
                )}

                {errors.idProof && (
                  <p className="text-red-500 text-sm text-center">{errors.idProof}</p>
                )}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-200">
              <div className="text-center">
                <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4">
                  ✅
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Review Your Information</h3>
                <p className="text-gray-600">Please verify all details are correct before proceeding to booking</p>
              </div>

              <div className="mt-6 space-y-6">
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-3 text-lg">👤 Personal Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div><span className="text-gray-600">Full Name:</span><p className="font-semibold">{formData.fullName}</p></div>
                    <div><span className="text-gray-600">Age:</span><p className="font-semibold">{formData.age} years</p></div>
                    <div><span className="text-gray-600">Gender:</span><p className="font-semibold capitalize">{formData.gender}</p></div>
                    <div><span className="text-gray-600">Emergency Contact:</span><p className="font-semibold">{formData.emergencyContact} ({formData.relationship})</p></div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-3 text-lg">🎒 Luggage Details</h4>
                  {formData.hasLuggage ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div><span className="text-gray-600">Total Weight:</span><p className="font-semibold">{formData.luggageWeight} kg</p></div>
                      <div><span className="text-gray-600">Number of Pieces:</span><p className="font-semibold">{formData.luggagePieces}</p></div>
                      {formData.luggageDescription && (
                        <div className="md:col-span-2">
                          <span className="text-gray-600">Description:</span>
                          <p className="font-semibold">{formData.luggageDescription}</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-gray-600 font-semibold">No luggage</p>
                  )}
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-3 text-lg">📱 Contact Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div><span className="text-gray-600">Phone:</span><p className="font-semibold">{formData.phone}</p></div>
                    <div><span className="text-gray-600">Email:</span><p className="font-semibold">{formData.email}</p></div>
                    {formData.alternatePhone && (
                      <div className="md:col-span-2">
                        <span className="text-gray-600">Alternate Phone:</span>
                        <p className="font-semibold">{formData.alternatePhone}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-3 text-lg">📄 Documents</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div><span className="text-gray-600">Profile Photo:</span><p className="text-green-600 font-semibold">✓ Uploaded</p></div>
                    <div><span className="text-gray-600">ID Proof:</span><p className="text-green-600 font-semibold">✓ Uploaded</p></div>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">🎉 Ready to Continue!</h4>
                <p className="text-blue-700 text-sm">
                  Your passenger verification is complete. Click "Complete Verification & Continue to Booking" to proceed with your ride booking.
                </p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="relative max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-2xl shadow-lg mb-4">
            <span className="text-3xl">👤</span>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-3">
            Passenger Verification
          </h1>
          <p className="text-gray-600 text-lg">
            Complete your profile to continue with booking
          </p>
        </div>

        <div className="flex justify-between items-center mb-8">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center flex-1">
              <div className={`flex flex-col items-center transition-all duration-300 ${
                activeStep >= step.id ? 'text-blue-600' : 'text-gray-400'
              }`}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 font-semibold transition-all duration-300 ${
                  activeStep > step.id 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : activeStep === step.id
                    ? 'bg-blue-500 border-blue-500 text-white shadow-lg scale-110'
                    : 'bg-white border-gray-300'
                }`}>
                  {activeStep > step.id ? '✓' : step.icon}
                </div>
                <span className="text-xs mt-2 font-medium text-center hidden sm:block">
                  {step.name}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-1 mx-2 transition-all duration-300 ${
                  activeStep > step.id ? 'bg-green-500' : 'bg-gray-200'
                }`}></div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
          <div className="p-8">
            <form onSubmit={handleSubmit}>
              {renderStepContent()}

              <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={activeStep === 0}
                  className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                >
                  ← Back
                </button>

                {activeStep < steps.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300"
                  >
                    Next →
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    {submitting ? (
                      <span className="flex items-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Verifying...
                      </span>
                    ) : (
                      'Complete Verification & Continue to Booking'
                    )}
                  </button>
                )}
              </div>
            </form>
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
};

export default PassengerVerification;