# Movie Ticket Booking System

A comprehensive movie ticket booking system built with React, Redux, and Ant Design. This application allows users to browse movies, book tickets, vote for upcoming movies, and includes role-based access for users, theater owners, and administrators.

## Features

- User Authentication and Authorization
- Role-based Access Control (User, Theater Owner, Admin)
- Movie Browsing and Details
- Seat Selection and Booking
- Multiple Payment Options
- Movie Voting System
- Movie Request System
- User Feedback System
- Responsive Design with Ant Design

## Tech Stack

- React.js
- Redux Toolkit
- React Router v6
- Ant Design
- Tailwind CSS
- Vite

## Getting Started

1. Clone the repository:

```bash
git clone [repository-url]
cd [repository-name]
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

## Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the app for production
- `npm run preview` - Preview the production build locally

## Project Structure

```
src/
  ├── components/     # Reusable components
  ├── features/      # Redux slices
  ├── pages/         # Page components
  │   ├── admin/     # Admin dashboard
  │   ├── auth/      # Authentication pages
  │   ├── booking/   # Booking flow
  │   ├── theater/   # Theater management
  │   └── user/      # User dashboard
  ├── App.jsx        # Main app component
  ├── main.jsx       # Entry point
  └── store.js       # Redux store configuration
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
