# Think Plus Education Website

A modern, professional website for Think Plus Education built with React, Tailwind CSS, and Node.js/Express.

## Features

- 🎨 Modern, responsive design with Tailwind CSS
- ⚡ Fast and optimized with Vite
- 🎭 Smooth animations with Framer Motion
- 📱 Fully responsive across all devices
- 📧 Contact form with email integration
- 🚀 Easy to deploy and customize

## Tech Stack

- **Frontend:**
  - React 18
  - Tailwind CSS
  - Framer Motion
  - React Router
  - Vite

- **Backend:**
  - Node.js
  - Express
  - Nodemailer (for contact form)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd thinkplus
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your email configuration:
```
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
CONTACT_EMAIL=info@thinkpluseducation.com
```

**Note:** For Gmail, you'll need to:
- Enable 2-Step Verification
- Generate an App Password (Google Account > Security > 2-Step Verification > App passwords)

4. Start the development servers:

```bash
# Start both frontend and backend
npm run dev:full

# Or start them separately:
# Frontend (port 3000)
npm run dev

# Backend (port 5000)
npm run server
```

5. Open your browser and visit:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure

```
thinkplus/
├── src/
│   ├── components/      # Reusable React components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   └── ServiceCard.jsx
│   ├── pages/           # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   └── Contact.jsx
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── server/
│   └── index.js         # Express server
├── public/              # Static assets
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Available Scripts

- `npm run dev` - Start frontend development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run server` - Start backend server
- `npm run dev:full` - Start both frontend and backend concurrently

## Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: { ... },
  secondary: { ... }
}
```

### Content

- Update service information in `src/pages/Home.jsx` and `src/pages/Services.jsx`
- Modify testimonials in `src/pages/Home.jsx`
- Edit company information in `src/pages/About.jsx`
- Update contact information in `src/pages/Contact.jsx` and `src/components/Footer.jsx`

### Styling

- Global styles: `src/index.css`
- Component styles: Use Tailwind classes directly in components
- Custom utilities: Add to `tailwind.config.js`

## Deployment

### Frontend (Vercel/Netlify)

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting platform

### Backend (Heroku/Render/Railway)

1. Set environment variables in your hosting platform
2. Deploy the `server` folder or entire project
3. Update API endpoints in frontend if needed

## License

This project is created for Think Plus Education.

## Support

For questions or support, please contact: info@thinkpluseducation.com

