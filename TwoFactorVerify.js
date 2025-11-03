import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { generateOTP, storeOTP, verifyOTP, sendEmailOTP } from '../utils/emailService';
import { Shield, Mail } from 'lucide-react';

const TwoFactorVerify = () => {
  const [verificationCode, setVerificationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [currentOTP, setCurrentOTP] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  const userEmail = currentUser?.email || 'user@example.com';

  useEffect(() => {
    // Send email when component mounts and user is available
    if (currentUser?.email && !emailSent) { // ? - chaining operator to check if currentUser exists
      sendEmailVerificationCode();
    }
  }, [currentUser?.email]); // Depend on user email

  const sendEmailVerificationCode = async () => {
    const emailToUse = currentUser?.email || userEmail;
    
    try {
      const otp = generateOTP();
      setCurrentOTP(otp);
      storeOTP(emailToUse, otp);
      
      const result = await sendEmailOTP(emailToUse, otp);
      
      if (result.success) {
        setCodeSent(true);
        setEmailSent(true);
        if (result.fallback) {
          console.log(`📧 Email fallback to: ${emailToUse}`);
          console.log(`🔑 Your verification code: ${otp}`);
          alert(`Email service unavailable. Your verification code: ${otp}`);
        } else {
          console.log(`✅ Email sent successfully to: ${emailToUse}`);
          alert(`Verification code sent to ${emailToUse}`);
        }
      } else {
        throw new Error('Failed to send email');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      // Fallback to demo code
      const demoCode = '123456';
      setCodeSent(true);
      setEmailSent(true);
      setCurrentOTP(demoCode);
      storeOTP(emailToUse, demoCode);
      alert(`Email service unavailable. Use demo code: ${demoCode}`);
    }
  };

  const verifyCode = async (e) => {
    e.preventDefault();
    if (!verificationCode) return;

    setLoading(true);
    try {
      const isValid = verifyOTP(currentUser?.email || userEmail, verificationCode);
      
      if (isValid) {
        navigate('/');
      } else {
        throw new Error('Invalid or expired code');
      }
    } catch (error) {
      console.error('Verification failed:', error);
      alert('Invalid or expired verification code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-primary-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Email Verification</h1>
          <p className="text-gray-600">Enter the verification code sent to your email</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
            <Mail className="w-4 h-4" />
            <span>{userEmail}</span>
          </div>
        </div>

        <form onSubmit={verifyCode} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Verification Code
            </label>
            <input
              type="text"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              placeholder="Enter 6-digit code"
              maxLength={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-center text-lg tracking-widest"
              required
            />
            <p className="text-xs text-gray-500 mt-2 text-center">
              Code expires in 30 minutes
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3 font-medium disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Verify & Continue'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            onClick={() => {
              setEmailSent(false);
              setCodeSent(false);
              sendEmailVerificationCode();
            }}
            className="text-primary-600 hover:text-primary-700 text-sm"
            disabled={loading}
          >
            Resend Code
          </button>
        </div>


      </div>
    </div>
  );
};

export default TwoFactorVerify;