Auth Dashboard Frontend

This is the responsive frontend user interface for the Auth Dashboard application. It provides a clean, modern dashboard with secure registration and login pages connected to a Node.js backend.

KEY FEATURES

User Authentication and State Management
Users can sign up and log in via secure forms. Once authenticated, the user profile data is managed globally using Redux Toolkit through custom user slices.

Redux Persist and Session Retention
To prevent the user from getting logged out on a page refresh, Redux Persist and a dedicated persistor store are implemented. This securely locks the authentication state until the user explicitly logs out.

Modern UI and React Hooks
The application features a fully responsive user interface built with Tailwind CSS. It actively utilizes React hooks like useState for form validation and local management, and useEffect for fetching API data and managing component life cycles.

TECH STACK

React.js serves as the main frontend library for building the components.

Tailwind CSS handles the utility-first styling and responsiveness.

Redux Toolkit and Redux Persist manage global state and session tracking.

Axios functions as the HTTP client to send POST and GET requests to the backend.

FOLDER STRUCTURE HIGHLIGHTS

The src slices folder contains the user slice and state configurations.

The src components folder holds the UI elements like login, signup, and dashboard panels.

The store file manages the main Redux store integration with the configured persistor.

HOW TO RUN LOCALLY

First, clone this repository and navigate into the frontend project folder.

Second, run the npm install command to set up all the required dependencies.

Third, start the development server using the npm run dev or npm start command depending on your environment script.