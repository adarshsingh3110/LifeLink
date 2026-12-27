# LifeLink: Emergency Blood Donor Network

A MERN web app that connects verified hospitals with nearby eligible blood donors.

## Features
- JWT authentication with donor, hospital and admin roles
- Admin verification of hospitals
- Donor matching by blood compatibility, donation gap and distance (25 km)
- Accept or decline requests
- Donor phone number shown to the hospital only after acceptance, and hidden once the request is closed
- Hospitals can mark requests as fulfilled or cancelled
- Donation confirmation and donor history
- Live updates with Socket.IO
- Responsive layout for phone and laptop

## Tech Stack
React, Vite, Tailwind CSS, Node.js, Express, MongoDB, Socket.IO

## Run Locally
1. Create `server/.env` with `PORT`, `MONGO_URI`, `CLIENT_URL` and `JWT_SECRET`
2. Create `client/.env` with `VITE_API_URL=http://localhost:5000/api`
3. Run `npm install` and `npm run dev` in both `server` and `client`

## Planned
- UI improvements
- Deployment
