// backend/routes/onboard.js (or wherever your POST route logic is)

const express = require('express');
const router = express.Router();
const { sendWelcomeEmail } = require('../services/email'); // Import the function
// const { generateOnboardingData } = require('../services/ai'); // Assume this exists
// const { createTasksInDB } = require('../services/db'); // Assume this exists

router.post('/', async (req, res) => {
    const { name, role, experience, email } = req.body;
    
    // --- 1. AI Generation Step ---
    // (Assume this function returns the generated content)
    const generatedData = {
        welcomeEmail: `<h1>Welcome ${name}!</h1><p>We are excited to have you join our team as a ${role}.</p>`,
        tasks: ['Set up laptop', 'Fill HR forms'],
        meeting: { title: 'Orientation', date: '12/7/2025' }
    };
    
    // --- 2. DB and Automation Steps ---
    // const dbResult = await createTasksInDB(generatedData.tasks, name);
    let emailResult = { success: false };

    // --- 3. Email Sending Step ---
    if (email) {
        emailResult = await sendWelcomeEmail(email, name, generatedData.welcomeEmail);
    }

    // --- 4. Send Response Back to Frontend ---
    const responseData = {
        ...generatedData, // Include the AI generated content
        automationResult: {
            tasksCreated: generatedData.tasks.length,
            meetingScheduled: 'Yes',
            // Update the email status based on the result
            emailSent: emailResult.success ? 'Yes' : 'No' 
        }
    };
    
    res.json(responseData);
});

module.exports = router;