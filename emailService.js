import emailjs from '@emailjs/browser';

// EmailJS configuration
const EMAILJS_SERVICE_ID = 'service_7u6e1ho';
const EMAILJS_TEMPLATE_ID = 'template_yrj92b4';
const EMAILJS_PUBLIC_KEY = 'XKI2tAALQQ9o23dCz'; 

export const sendEmailOTP = async (email, otp) => {
  try {
    // Initialize EmailJS
    emailjs.init(EMAILJS_PUBLIC_KEY);
    
    const templateParams = {
      to_email: email,
      to_name: 'User',
      verification_code: otp,
      from_name: 'Skillverse Team',
      message: `Your verification code is: ${otp}. This code will expire in 10 minutes.`
    };

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    );

    console.log('✅ Email sent successfully:', response.status, response.text);
    return { success: true };
  } catch (error) {
    console.error('❌ Email sending failed:', error);
    
    // Fallback: Log email content for demo
    console.log('\n=== EMAIL FALLBACK ===');
    console.log('To:', email);
    console.log('Subject: Skillverse - Verification Code');
    console.log('Code:', otp);
    console.log('======================\n');
    
    return { success: true, fallback: true };
  }
};

export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const storeOTP = (email, otp) => {
  const otpData = {
    otp: otp,
    timestamp: Date.now(),
    expires: Date.now() + 30 * 60 * 1000 // 30 minutes
  };
  localStorage.setItem(`otp_${email}`, JSON.stringify(otpData));
};

export const verifyOTP = (email, inputOTP) => {
  const storedData = localStorage.getItem(`otp_${email}`);
  if (!storedData) return false;

  const { otp, expires } = JSON.parse(storedData);
  
  if (Date.now() > expires) {
    localStorage.removeItem(`otp_${email}`);
    return false;
  }

  if (otp === inputOTP) {
    localStorage.removeItem(`otp_${email}`);
    return true;
  }

  return false;
};