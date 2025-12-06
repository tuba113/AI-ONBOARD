// backend/services/email.js

const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail', // Use your email provider (e.g., 'gmail', 'SendGrid', etc.)
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    }
});

async function sendWelcomeEmail(recipientEmail, name, emailContent) {
    if (!recipientEmail) {
        // Handle case where email is optional and not provided
        console.log("No recipient email provided. Skipping email send.");
        return { success: false, message: 'No recipient email.' };
    }
    
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: recipientEmail,
        subject: `Welcome to the team, ${name}!`,
        // Assuming emailContent is HTML or plain text
        html: emailContent 
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent:', info.response);
        return { success: true, message: 'Email sent successfully.' };
    } catch (error) {
        console.error('Error sending email:', error);
        return { success: false, message: 'Failed to send email.' };
    }
}

module.exports = { sendWelcomeEmail };