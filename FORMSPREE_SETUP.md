# Formspree Setup for Portfolio Contact Form

## 🚀 Quick Setup Guide

Your contact form now uses Formspree for reliable email delivery. Follow these steps:

### Step 1: Create Formspree Account
1. Go to [https://formspree.io/](https://formspree.io/)
2. Sign up for a FREE account
3. Verify your email address

### Step 2: Create New Form
1. In Formspree dashboard, click "New Form"
2. Choose "HTML Form" 
3. Enter your email: `sudhapreethika76@gmail.com`
4. Click "Create Form"

### Step 3: Get Your Form ID
1. After creating the form, you'll see your form endpoint
2. It will look like: `https://formspree.io/f/your-form-id`
3. Copy the **form ID** (the part after `/f/`)

### Step 4: Update Your Code
In `src/components/Home.jsx`, replace this line:
```javascript
fetch('https://formspree.io/f/xblrbpvl', {
```

With your actual form ID:
```javascript
fetch('https://formspree.io/f/YOUR_ACTUAL_FORM_ID', {
```

### Step 5: Test Your Form
1. Fill out your contact form on your portfolio
2. Click "Send Message"
3. Check your email at `sudhapreethika76@gmail.com`

## ✨ Benefits

- ✅ **Instant Email Delivery** - No mailto client issues
- ✅ **Professional Appearance** - Clean, branded emails
- ✅ **No Activation Required** - Works immediately after setup
- ✅ **Free Plan Available** - 50 submissions/month free
- ✅ **Spam Protection** - Built-in security features
- ✅ **Customizable** - Add fields, templates, redirects

## 📧 Email Format You'll Receive

```
Subject: New submission from your portfolio form

Name: John Doe
Email: john@example.com
Message: I'd like to discuss a project with you.

From: Your Portfolio Contact Form
```

## 🔧 Troubleshooting

If messages don't arrive:
1. Check your spam folder
2. Verify your Formspree form ID is correct
3. Ensure your email is verified in Formspree
4. Check Formspree dashboard for submission logs

## 🎯 Alternative: Use Current Test Form

For immediate testing, the current form ID `xblrbpvl` will work but emails will go to a test address. Replace it with your own form ID to receive emails at `sudhapreethika76@gmail.com`.

## 🚨 Important

- Replace the test form ID within 24 hours for production use
- The free plan allows 50 submissions per month
- Upgrade to Pro for unlimited submissions and advanced features
