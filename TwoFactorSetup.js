import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { generateOTP, storeOTP, verifyOTP, sendEmailOTP } from '../utils/emailService';
import { Mail, Shield, X } from 'lucide-react';

const TwoFactorSetup = ({ onClose, onComplete }) => {
  const [verificationCode, setVerificationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState('send'); // 'send' or 'verify'
  const [currentOTP, setCurrentOTP] = useState('');
  const { currentUser } = useAuth();
  
  const userEmail = currentUser?.email;

  const sendVerificationCode = async (e) => {
    e.preventDefault();
    if (!userEmail) return;

    setLoading(true);
    
    // Demo mode - no actual email sending
    setCurrentOTP('123456');
    storeOTP(userEmail, '123456');
    setStep('verify');
    console.log('Demo mode: Use verification code 123456');
    
    setLoading(false);
  };

  const verifyCode = async (e) => {
    e.preventDefault();
    if (!verificationCode) return;

    setLoading(true);
    try {
      const isValid = verifyOTP(userEmail, verificationCode);
      
      if (isValid) {
        console.log('Email verification successful');
        onComplete?.();
        onClose();
      } else {
        throw new Error('Invalid or expired code');
      }
    } catch (error) {
      console.error('Error verifying code:', error);
      alert('Invalid or expired verification code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Shield className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-semibold">Enable 2FA</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {step === 'send' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  value={userEmail}
                  disabled
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                We'll send a verification code to this email
              </p>
            </div>

            <button
              onClick={sendVerificationCode}
              disabled={loading}
              className="w-full btn-primary py-3 disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send Verification Code'}
            </button>
          </div>
        )}

        {step === 'verify' && (
          <form onSubmit={verifyCode} className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-4">
                Enter the 6-digit code sent to {userEmail}
              </p>
              <input
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder="123456"
                maxLength={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-center text-lg tracking-widest"
                required
              />
            </div>

            <div className="flex space-x-3">
              <button
                type="button"
                onClick={() => setStep('send')}
                className="flex-1 btn-secondary"
                disabled={loading}
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 btn-primary disabled:opacity-50"
              >
                {loading ? 'Verifying...' : 'Verify'}
              </button>
            </div>
          </form>
        )}


      </div>
    </div>
  );
};

export default TwoFactorSetup;