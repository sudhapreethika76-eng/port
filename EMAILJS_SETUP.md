# EmailJS Setup for Portfolio Contact Form

## 🚀 Quick Setup Guide

Follow these steps to make your contact form work professionally without "localhost" in emails:

### Step 1: Install EmailJS
```bash
npm install @emailjs/browser
```

### Step 2: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a FREE account
3. Verify your email address

### Step 3: Create Email Service
1. In EmailJS dashboard, click "Email Services"
2. Click "Add New Service"
3. Choose "Gmail" (recommended) or your preferred email service
4. Connect your email account (sudhapreethika76@gmail.com)
5. Note down your **Service ID**

### Step 4: Create Email Template
1. In EmailJS dashboard, click "Email Templates"
2. Click "Create New Template"
3. Use this template:

**Template Name:** Portfolio Contact Form
**Subject:** New Portfolio Message from {{user_name}}

**Email Content:**
```
Hello Preethika,

You have received a new message from your portfolio contact form!

Sender Details:
- Name: {{user_name}}
- Email: {{user_email}}
- Message: {{message}}

Sent from: {{from_name}}

Best regards,
Portfolio Contact System
```

4. Note down your **Template ID**

### Step 5: Get Your Public Key
1. In EmailJS dashboard, click "Account" → "API Keys"
2. Copy your **Public Key**

### Step 6: Update Your Code
In `src/components/Home.jsx`, replace these placeholders:

```javascript
// Replace this line:
emailjs.init('YOUR_PUBLIC_KEY');

// With your actual public key:
emailjs.init('your-actual-public-key-here');

// And replace this line:
emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form)

// With your actual IDs:
emailjs.sendForm('your-service-id', 'your-template-id', form)
```

## ✨ Benefits

- ✅ No "localhost" in emails
- ✅ No activation required
- ✅ Professional portfolio branding
- ✅ Instant email delivery
- ✅ Free plan available (200 emails/month)
- ✅ Custom email templates
- ✅ Better spam protection

## 🎯 Final Result

Your contact form will send emails that look like:
```
From: Portfolio Contact Form <noreply@emailjs.com>
To: sudhapreethika76@gmail.com
Subject: New Portfolio Message from John Doe

Hello Preethika,

You have received a new message from your portfolio contact form!

Sender Details:
- Name: John Doe
- Email: john@example.com
- Message: I'd like to discuss a project with you.

Sent from: Portfolio Contact Form

Best regards,
Portfolio Contact System
```

## 🔧 Troubleshooting

If emails don't work:
1. Check your EmailJS API keys are correct
2. Verify your email service is connected
3. Check your spam folder
4. Ensure your template variables match the form field names

## 📞 Alternative: Direct Mailto Link

If you prefer a simpler solution, replace the form with:
```html
<a href="mailto:sudhapreethika76@gmail.com?subject=Portfolio Inquiry&body=Hi Preethika," 
   class="btn-primary" style="display: inline-block; padding: 14px 24px;">
   📧 Send Email Directly
</a>
```
