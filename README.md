# CampusResolve – Digital Student Complaint Management System

CampusResolve is a complete modern web application designed for college campus issue management. Students can submit complaints, track their status, and administrators can resolve them efficiently with automated priority categorization.

## Features

- **Role-Based Authentication**: Secure login and signup for Students and Admins using Firebase Authentication.
- **Smart Categorization**: Automatic priority assignment (Critical, High, Medium, Low) based on complaint category.
- **Complaint Submission**: Easy-to-use form with optional image proof upload to Firebase Storage.
- **Real-time Tracking**: Detailed tracking page with timeline updates and admin resolution notes.
- **Admin Dashboard**: Comprehensive management tool with stats, filters, and status update capabilities.
- **Responsive UI**: Modern, clean design built with Next.js, Tailwind CSS, and Lucide icons.

## Technology Stack

- **Frontend**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Backend/Database**: Firebase (Auth, Firestore, Storage)
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Project Structure

```text
/app                # Next.js App Router pages
/components         # Reusable UI components
/context            # Auth context for state management
/firebase           # Firebase configuration
/lib                # Utility functions and firebase helpers
/styles             # Global CSS and Tailwind setup
```

## Setup Instructions

### 1. Prerequisites
- Node.js installed
- A Firebase project created at [firebase.google.com](https://firebase.google.com/)

### 2. Configure Firebase
- Create a `.env.local` file in the root directory (refer to `.env.local.example`).
- In your Firebase Console, enable:
    - **Authentication**: Email/Password provider.
    - **Firestore Database**: Create database in test mode or with security rules.
    - **Storage**: Create a bucket for image uploads.

### 3. Installation
```bash
npm install
```

### 4. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the application.

## Firebase Security Rules (Recommended)

### Firestore Rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      allow read: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == "Admin";
    }
    match /complaints/{complaintId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### Storage Rules:
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /complaints/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.resource.size < 10 * 1024 * 1024;
    }
  }
}
```

## Deployment
This project is ready to be deployed on **Vercel**. Connect your repository, add the environment variables, and it will be live!