# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure Environment Variables

1. Copy the example environment file:
```bash
cp env.example .env
```

2. Edit `.env` and add your email credentials:
```
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
CONTACT_EMAIL=info@thinkpluseducation.com
```

**For Gmail:**
- Go to your Google Account settings
- Enable 2-Step Verification
- Go to Security > App passwords
- Generate a new app password
- Use that password in `EMAIL_PASS`

## Step 3: Start the Application

### Option 1: Run Both Frontend and Backend Together
```bash
npm run dev:full
```

### Option 2: Run Separately

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend:**
```bash
npm run server
```

## Step 4: Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

## Customization Tips

### Update Company Information
- Edit `src/components/Footer.jsx` for footer details
- Edit `src/pages/Contact.jsx` for contact information
- Edit `src/pages/About.jsx` for company story

### Update Services
- Edit `src/pages/Home.jsx` for homepage services
- Edit `src/pages/Services.jsx` for detailed service pages

### Change Colors
- Edit `tailwind.config.js` - modify `primary` and `secondary` color values

### Update Content
- All text content is in the component files
- Search for specific text and replace with your content

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready to deploy!

## Troubleshooting

### Port Already in Use
If port 3000 or 5000 is already in use:
- Frontend: Edit `vite.config.js` and change the port
- Backend: Edit `.env` and change `PORT=5000` to another port

### Email Not Working
- Make sure you've set up the `.env` file correctly
- For Gmail, use an App Password (not your regular password)
- Check that 2-Step Verification is enabled

### Module Not Found Errors
```bash
npm install
```

This should resolve most dependency issues.

