# Smart City Grievance Redressal System (Frontend)

## Problem Statement

Build a responsive and user-friendly frontend web application for a Smart City Grievance Redressal System. Citizens can submit, track, and manage complaints related to civic issues such as water supply, electricity, road damage, garbage collection, and streetlight failures.

## Key Features

- User Authentication UI
  - Login page
  - Register page
  - Basic frontend validation
- Dashboard
  - Welcome message
  - Complaint submission and tracking buttons
  - Summary cards and category chart
- Complaint Submission
  - Title, description, category, upload image UI, and optional location
  - Success state simulation
- Track Complaint
  - Input complaint ID
  - Display status with static/dummy result
- Navigation
  - Navbar with Home, Complaint, Track, Admin, and Login links
  - React Router navigation
- Admin Dashboard (Frontend only)
  - Admin login page
  - View all complaints in table format
  - Filter by category and status
  - Update complaint status to Pending, In Progress, or Resolved
  - Static admin user details and dashboard stats
- UI/UX Design
  - Responsive layout
  - Clean cards and forms
  - Status color indicators for Pending and Resolved

## Frontend Structure

- `src/App.jsx` — app routing and top-level state
- `src/components/Header.jsx` — navigation bar
- `src/components/Home.jsx` — landing page
- `src/components/Dashboard.jsx` — authenticated dashboard UI
- `src/components/AdminLoginPage.jsx` — admin login interface
- `src/components/AdminDashboard.jsx` — admin complaint management dashboard
- `src/components/LoginPage.jsx` — login interface
- `src/components/RegisterPage.jsx` — registration interface
- `src/components/ComplaintForm.jsx` — complaint submission form
- `src/components/TrackComplaint.jsx` — complaint tracking UI
- `src/components/ComplaintList.jsx` — complaint list page
- `src/components/ComplaintDetails.jsx` — complaint detail page
- `src/components/StatusBadge.jsx` — colored status indicator
- `src/data/mockComplaints.js` — sample complaint data
- `src/styles.css` — responsive application styling

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the local URL shown in the terminal.

## Notes

- This is a frontend-only prototype using React and React Router.
- Complaint data is stored in local state and uses mock/dummy statuses.
- The UI reflects the full complaint flow without backend integration.
