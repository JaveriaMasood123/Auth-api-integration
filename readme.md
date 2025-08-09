# Static Auth Web App

A simple frontend authentication app using HTML, CSS, JavaScript, and an external API.

## Features
- Register new users
- Login with token-based authentication
- Decode and display user info on the dashboard
- Logout functionality

## API Endpoints Used
- POST `/auth/newuser` - For registration
- POST `/login` - For login

## Setup Instructions
1. Clone or download the repo
2. Open `index.html` in your browser
3. Use `register.html` to create a new account
4. Login and see dashboard on successful login

## Note
This app uses [jwt-decode](https://www.npmjs.com/package/jwt-decode) via CDN to decode the JWT token.



