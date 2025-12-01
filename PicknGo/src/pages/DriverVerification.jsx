import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const DriverVerification = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    phone: "",
    phoneOTP: "",
    email: "",
    emailCode: "",
    profilePhoto: null,
    profilePhotoURL: "",
    aadhaarOrDL: null,
    aadhaarOrDLURL: "",
    drivingLicense: null,
    drivingLicenseURL: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { id: 0, name: "Phone & Email", icon: "📱" },
    { id: 1, name: "Profile Photo", icon: "👤" },
    { id: 2, name: "Documents", icon: "📄" },
    { id: 3, name: "Review", icon: "✅" }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((old) => ({
      ...old,
      [name]: value,
    }));
    // Clear error when user starts typing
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
      // Validate file type and size
      const file = files[0];
      const validImageTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
      const maxSize = 5 * 1024 * 1024; // 5MB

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

      // Clear error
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
        if (!formData.phone.match(/^[6-9]\d{9}$/)) errs.phone = "Enter a valid 10-digit phone number";
        if (!formData.phoneOTP || formData.phoneOTP.length !== 6) errs.phoneOTP = "Enter 6-digit OTP";
        if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = "Enter valid email address";
        if (!formData.emailCode || formData.emailCode.length !== 6) errs.emailCode = "Enter 6-digit verification code";
        break;
      case 1:
        if (!formData.profilePhoto) errs.profilePhoto = "Profile photo is required";
        break;
      case 2:
        if (!formData.aadhaarOrDL) errs.aadhaarOrDL = "Aadhaar or Driving License is required";
        if (!formData.drivingLicense) errs.drivingLicense = "Driving License is required";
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
        alert("🎉 Verification submitted successfully! Your account is under review.");
        navigate("/post-trip");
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

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <div className="space-y-6">
            {/* Phone Verification */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">
                  📱
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Phone Verification</h3>
                  <p className="text-sm text-gray-600">We'll send a verification code to your phone</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <div className="flex space-x-3">
                    <div className="flex-1">
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Enter 10-digit phone number"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                          errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200'
                        }`}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => simulateOTP('phone')}
                      disabled={!formData.phone.match(/^[6-9]\d{9}$/)}
                      className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-600 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300"
                    >
                      Send OTP
                    </button>
                  </div>
                  {errors.phone && <p className="text-red-500 text-sm mt-2">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Enter OTP
                  </label>
                  <input
                    type="text"
                    name="phoneOTP"
                    placeholder="Enter 6-digit OTP"
                    value={formData.phoneOTP}
                    onChange={handleInputChange}
                    maxLength="6"
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.phoneOTP ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    }`}
                  />
                  {errors.phoneOTP && <p className="text-red-500 text-sm mt-2">{errors.phoneOTP}</p>}
                </div>
              </div>
            </div>

            {/* Email Verification */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white">
                  📧
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Email Verification</h3>
                  <p className="text-sm text-gray-600">Verify your email address for secure communication</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="flex space-x-3">
                    <div className="flex-1">
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${
                          errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200'
                        }`}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => simulateOTP('email')}
                      disabled={!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)}
                      className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300"
                    >
                      Send Code
                    </button>
                  </div>
                  {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Enter Verification Code
                  </label>
                  <input
                    type="text"
                    name="emailCode"
                    placeholder="Enter 6-digit code"
                    value={formData.emailCode}
                    onChange={handleInputChange}
                    maxLength="6"
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${
                      errors.emailCode ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    }`}
                  />
                  {errors.emailCode && <p className="text-red-500 text-sm mt-2">{errors.emailCode}</p>}
                </div>
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                  👤
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Profile Photo</h3>
                  <p className="text-sm text-gray-600">Upload a clear, recent photo of yourself</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
                  errors.profilePhoto ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-green-400 hover:bg-green-50'
                }`}>
                  <div className="text-4xl mb-4">📸</div>
                  <p className="text-gray-600 mb-4">Drag & drop your photo here or click to browse</p>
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
                    className="inline-block bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 px-6 rounded-xl font-semibold cursor-pointer hover:from-green-600 hover:to-emerald-600 transition-all duration-300"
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
                      className="w-32 h-32 rounded-full mx-auto border-4 border-white shadow-lg"
                    />
                    <p className="text-sm text-green-600 mt-2">✓ Photo uploaded successfully</p>
                  </div>
                )}

                {errors.profilePhoto && (
                  <p className="text-red-500 text-sm text-center">{errors.profilePhoto}</p>
                )}

                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                  <h4 className="font-semibold text-yellow-800 mb-2">Photo Requirements:</h4>
                  <ul className="text-yellow-700 text-sm space-y-1">
                    <li>• Clear face visible without sunglasses or hat</li>
                    <li>• Recent photo (within 6 months)</li>
                    <li>• Good lighting and neutral background</li>
                    <li>• File size: less than 5MB</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            {/* Government ID */}
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
                  🆔
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Government ID</h3>
                  <p className="text-sm text-gray-600">Upload Aadhaar Card or Driving License</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
                  errors.aadhaarOrDL ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-orange-400 hover:bg-orange-50'
                }`}>
                  <div className="text-3xl mb-3">📄</div>
                  <p className="text-gray-600 mb-4">Upload your Aadhaar Card or Driving License</p>
                  <input
                    type="file"
                    name="aadhaarOrDL"
                    accept="image/*,application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    id="aadhaarOrDL"
                  />
                  <label
                    htmlFor="aadhaarOrDL"
                    className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-6 rounded-xl font-semibold cursor-pointer hover:from-orange-600 hover:to-red-600 transition-all duration-300"
                  >
                    Upload ID
                  </label>
                </div>

                {formData.aadhaarOrDLURL && (
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">Preview:</p>
                    <img
                      src={formData.aadhaarOrDLURL}
                      alt="ID preview"
                      className="max-w-full h-48 mx-auto rounded-lg border-2 border-gray-200 object-contain"
                    />
                    <p className="text-sm text-green-600 mt-2">✓ ID uploaded successfully</p>
                  </div>
                )}

                {errors.aadhaarOrDL && (
                  <p className="text-red-500 text-sm text-center">{errors.aadhaarOrDL}</p>
                )}
              </div>
            </div>

            {/* Driving License */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl p-6 border border-indigo-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white">
                  🚗
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Driving License</h3>
                  <p className="text-sm text-gray-600">Upload your valid driving license</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
                  errors.drivingLicense ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-indigo-400 hover:bg-indigo-50'
                }`}>
                  <div className="text-3xl mb-3">📑</div>
                  <p className="text-gray-600 mb-4">Upload your driving license copy</p>
                  <input
                    type="file"
                    name="drivingLicense"
                    accept="image/*,application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    id="drivingLicense"
                  />
                  <label
                    htmlFor="drivingLicense"
                    className="inline-block bg-gradient-to-r from-indigo-500 to-blue-500 text-white py-3 px-6 rounded-xl font-semibold cursor-pointer hover:from-indigo-600 hover:to-blue-600 transition-all duration-300"
                  >
                    Upload License
                  </label>
                </div>

                {formData.drivingLicenseURL && (
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">Preview:</p>
                    <img
                      src={formData.drivingLicenseURL}
                      alt="License preview"
                      className="max-w-full h-48 mx-auto rounded-lg border-2 border-gray-200 object-contain"
                    />
                    <p className="text-sm text-green-600 mt-2">✓ License uploaded successfully</p>
                  </div>
                )}

                {errors.drivingLicense && (
                  <p className="text-red-500 text-sm text-center">{errors.drivingLicense}</p>
                )}

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Security & Privacy:</h4>
                  <p className="text-blue-700 text-sm">
                    Your documents are encrypted and stored securely. We verify your identity while protecting your privacy. All data is processed in compliance with Indian government regulations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-200">
              <div className="text-center">
                <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4">
                  ✅
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Review Your Information</h3>
                <p className="text-gray-600">Please verify all details are correct before submission</p>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-600">Phone Number:</span>
                  <span className="font-semibold">{formData.phone}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-semibold">{formData.email}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-600">Profile Photo:</span>
                  <span className="text-green-600 font-semibold">✓ Uploaded</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-600">Government ID:</span>
                  <span className="text-green-600 font-semibold">✓ Uploaded</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-600">Driving License:</span>
                  <span className="text-green-600 font-semibold">✓ Uploaded</span>
                </div>
              </div>

              <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <h4 className="font-semibold text-yellow-800 mb-2">⚠️ Important Note:</h4>
                <p className="text-yellow-700 text-sm">
                  After submission, your verification will be processed within 24-48 hours. You'll receive a confirmation email once your driver verification is complete. You can track the status in your profile.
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
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="relative max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-2xl shadow-lg mb-4">
            <span className="text-3xl">🛡️</span>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-3">
            Driver Verification
          </h1>
          <p className="text-gray-600 text-lg">
            Complete verification to become a trusted driver
          </p>
        </div>

        {/* Progress Steps */}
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

              {/* Navigation Buttons */}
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
                        Submitting...
                      </span>
                    ) : (
                      'Submit Verification'
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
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

export default DriverVerification;