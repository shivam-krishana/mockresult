# UPSC Mock Results Demo Website

A frontend-only demo website for tracking UPSC mock exam results. Built for personal use by a single UPSC candidate.

## Features

### 🔐 Authentication
- Two login roles: Candidate and Admin
- Client-side authentication with localStorage
- Persistent login state

**Credentials:**
- **Candidate:** Username: `SHIVAM KRISHANA`, Password: `9469151600`
- **Admin:** Username: `admin`, Password: `9469151600`

### 👤 Candidate Features
- View all published mock exam results
- See results for:
  - Prelims (score & qualification status)
  - Mains (score & qualification status, Optional: Philosophy)
  - Final Result (Interview)
- Line chart comparison across different mock exams
- Download qualified results as PDF
- UPSC-style result presentation

### 🛠️ Admin Features
- Create new mock exam cycles
- Enter scores and cutoffs for each stage:
  - Prelims
  - Mains (with Philosophy as optional subject)
  - Interview
- Publish/Unpublish exams
- Delete exam records
- Manage all mock exam data

### 📊 Result Logic
- **Prelims:** "Qualified for Mains" or "Not Qualified"
- **Mains:** "Qualified for Interview" or "Not Qualified"
- **Final Result:**
  - If passed: Shows candidate name with downloadable PDF
  - If failed: Shows "Better luck next time"

## Technology Stack
- Pure HTML, CSS, JavaScript
- Chart.js for performance visualization
- html2pdf.js for PDF generation
- LocalStorage for data persistence
- No backend required

## How to Use

1. Open `index.html` in a web browser
2. Login with the appropriate credentials
3. **Admin:** Create and manage mock exams at `/admin.html`
4. **Candidate:** View published results at `/candidate.html`

## File Structure
```
mockresult/
├── index.html          # Login page
├── admin.html          # Admin dashboard
├── candidate.html      # Candidate dashboard
├── styles.css          # All styles
├── auth.js            # Authentication logic
├── storage.js         # Data storage utilities
├── admin.js           # Admin functionality
├── candidate.js       # Candidate functionality
└── README.md          # This file
```

## Data Storage
All data is stored locally in the browser using localStorage. No server or backend is required.

## Notes
- This is a demo application for personal use
- All authentication is client-side only
- Data persists in browser localStorage
- Works offline once loaded
- Mobile responsive design

## Security Note
This application uses client-side authentication for demonstration purposes only. For production use, implement proper server-side authentication and authorization.
