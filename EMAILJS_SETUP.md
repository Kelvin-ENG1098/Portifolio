# EmailJS Setup Guide

To make the contact form work properly, you need to set up EmailJS. Here's how:

## Step 1: Sign up for EmailJS
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Create a free account
3. Verify your email address

## Step 2: Create an Email Service
1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose "Gmail" (or your preferred email provider)
4. Connect your email account (kmainanderitu44@gmail.com)
5. Note down the **Service ID** (you'll need this)

## Step 3: Create an Email Template
1. Go to "Email Templates"
2. Click "Create New Template"
3. Use this template:

**Template Name:** Contact Form Template

**Subject:** New Contact Form Message from {{from_name}}

**HTML Content:**
```html
<!DOCTYPE html>
<html>
<head>
    <title>New Contact Form Message</title>
</head>
<body>
    <h2>New Contact Form Message</h2>
    <p><strong>From:</strong> {{from_name}} ({{from_email}})</p>
    <p><strong>To:</strong> {{to_name}}</p>
    <p><strong>Message:</strong></p>
    <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 10px 0;">
        {{message}}
    </div>
    <hr>
    <p><small>This message was sent from your portfolio contact form.</small></p>
</body>
</html>
```

4. Save the template and note down the **Template ID**

## Step 4: Get Your Public Key
1. Go to "Account" → "API Keys"
2. Copy your **Public Key**

## Step 5: Configure Environment Variables
1. Create a `.env` file in your project root (if it doesn't exist)
2. Add these variables with your actual values:

```env
VITE_APP_EMAILJS_SERVICE_ID=your_service_id_here
VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id_here
VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key_here
```

Replace the placeholder values with your actual:
- Service ID (from Step 2)
- Template ID (from Step 3)
- Public Key (from Step 4)

## Step 6: Test the Contact Form
1. Restart your development server
2. Fill out the contact form
3. Submit and check if you receive the email

## Troubleshooting

### If emails are not being sent:
1. Check the browser console for errors
2. Verify all environment variables are set correctly
3. Make sure your EmailJS account is verified
4. Check if your email service is properly connected

### If you get "Email service not configured" error:
1. Make sure the `.env` file exists in the project root
2. Verify the environment variable names are exactly as shown
3. Restart the development server after adding the `.env` file

### Alternative Solution
If EmailJS setup is too complex, the contact form will automatically fall back to copying contact information to the clipboard, and users can email you directly at kmainanderitu44@gmail.com.

## Security Notes
- Never commit your `.env` file to version control
- The `.env` file should be in your `.gitignore`
- EmailJS public key is safe to use in frontend code
- Service and template IDs are also safe for frontend use

## Free Tier Limits
- EmailJS free tier allows 200 emails per month
- This should be sufficient for a portfolio contact form
- Consider upgrading if you expect high traffic 