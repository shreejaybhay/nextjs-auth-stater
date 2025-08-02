import nodemailer from 'nodemailer';

// Create reusable transporter object using SMTP transport
const createTransporter = () => {
  // Check if email configuration is available
  if (!process.env.EMAIL_SERVER_HOST || !process.env.EMAIL_SERVER_USER || !process.env.EMAIL_SERVER_PASSWORD) {
    console.warn('Email configuration is incomplete. Email features will be disabled.');
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_SERVER_HOST,
    port: parseInt(process.env.EMAIL_SERVER_PORT),
    secure: process.env.EMAIL_SERVER_PORT === '465', // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_SERVER_USER,
      pass: process.env.EMAIL_SERVER_PASSWORD,
    },
  });
};

// Base email template
const getEmailTemplate = (title, content, actionUrl, actionText) => {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
          background-color: #f4f4f4;
        }
        .container {
          background-color: white;
          padding: 40px;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
        }
        .logo {
          font-size: 24px;
          font-weight: bold;
          color: #2563eb;
          margin-bottom: 10px;
        }
        .title {
          font-size: 20px;
          margin-bottom: 20px;
          color: #1f2937;
        }
        .content {
          margin-bottom: 30px;
          color: #4b5563;
        }
        .button {
          display: inline-block;
          background-color: #2563eb;
          color: white;
          padding: 12px 24px;
          text-decoration: none;
          border-radius: 6px;
          font-weight: 500;
          margin: 20px 0;
        }
        .footer {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid #e5e7eb;
          font-size: 14px;
          color: #6b7280;
          text-align: center;
        }
        .link {
          color: #2563eb;
          word-break: break-all;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">${process.env.APP_NAME || 'NextJS Auth Starter'}</div>
        </div>
        <h1 class="title">${title}</h1>
        <div class="content">
          ${content}
        </div>
        ${actionUrl && actionText ? `
          <div style="text-align: center;">
            <a href="${actionUrl}" class="button">${actionText}</a>
          </div>
          <p style="font-size: 14px; color: #6b7280;">
            If the button doesn't work, copy and paste this link into your browser:<br>
            <a href="${actionUrl}" class="link">${actionUrl}</a>
          </p>
        ` : ''}
        <div class="footer">
          <p>This email was sent from ${process.env.APP_NAME || 'NextJS Auth Starter'}.</p>
          <p>If you didn't request this email, you can safely ignore it.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Send welcome email
export const sendWelcomeEmail = async (email, name) => {
  const transporter = createTransporter();

  if (!transporter) {
    console.log('Email service not configured, skipping welcome email');
    return;
  }

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: `Welcome to ${process.env.APP_NAME || 'NextJS Auth Starter'}!`,
    html: getEmailTemplate(
      `Welcome, ${name}!`,
      `
        <p>Thank you for joining ${process.env.APP_NAME || 'NextJS Auth Starter'}!</p>
        <p>Your account has been successfully created and verified. You can now access all features of our platform.</p>
        <p>If you have any questions or need assistance, feel free to reach out to our support team.</p>
      `,
      `${process.env.APP_URL}/dashboard`,
      'Go to Dashboard'
    )
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Welcome email sent successfully to:', email);
  } catch (error) {
    console.error('Error sending welcome email:', error);
    throw error;
  }
};

// Send email verification
export const sendVerificationEmail = async (email, name, token) => {
  const transporter = createTransporter();

  if (!transporter) {
    console.log('Email service not configured, skipping verification email');
    return;
  }

  const verificationUrl = `${process.env.APP_URL}/auth/verify-email?token=${token}`;

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'Verify your email address',
    html: getEmailTemplate(
      'Verify Your Email Address',
      `
        <p>Hi ${name},</p>
        <p>Thank you for signing up! Please verify your email address to complete your registration.</p>
        <p>Click the button below to verify your email address:</p>
      `,
      verificationUrl,
      'Verify Email Address'
    )
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Verification email sent successfully to:', email);
  } catch (error) {
    console.error('Error sending verification email:', error);
    throw error;
  }
};

// Send password reset email
export const sendPasswordResetEmail = async (email, name, token) => {
  const transporter = createTransporter();

  if (!transporter) {
    console.log('Email service not configured, skipping password reset email');
    return;
  }

  const resetUrl = `${process.env.APP_URL}/auth/reset-password?token=${token}`;

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'Reset your password',
    html: getEmailTemplate(
      'Reset Your Password',
      `
        <p>Hi ${name},</p>
        <p>You requested to reset your password. Click the button below to create a new password:</p>
        <p><strong>This link will expire in 1 hour.</strong></p>
      `,
      resetUrl,
      'Reset Password'
    )
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Password reset email sent successfully to:', email);
  } catch (error) {
    console.error('Error sending password reset email:', error);
    throw error;
  }
};

// Send password change confirmation
export const sendPasswordChangeConfirmation = async (email, name) => {
  const transporter = createTransporter();

  if (!transporter) {
    console.log('Email service not configured, skipping password change confirmation');
    return;
  }

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'Password changed successfully',
    html: getEmailTemplate(
      'Password Changed Successfully',
      `
        <p>Hi ${name},</p>
        <p>Your password has been successfully changed.</p>
        <p>If you didn't make this change, please contact our support team immediately.</p>
      `,
      `${process.env.APP_URL}/dashboard`,
      'Go to Dashboard'
    )
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Password change confirmation sent successfully to:', email);
  } catch (error) {
    console.error('Error sending password change confirmation:', error);
    throw error;
  }
};
