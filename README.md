# Izhar Shams — Personal Portfolio (React + Vite + Firebase)

## How to Run in CMD / Terminal

1. Extract this ZIP folder and open CMD inside `izhar-shams-portfolio-v3/izhar-shams-portfolio`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Firebase Connection Setup

1. Open `https://console.firebase.google.com/?pli=1` with your Google account (`izharshams173@gmail.com`).
2. Create or open your project, enable **Firestore Database**, and enable **Authentication -> Email/Password** for `izharshams173@gmail.com`.
3. Copy your Web App `firebaseConfig` values into `src/firebase/firebaseConfig.js`.
4. Once configured:
   - Visitors/clients can post feedbacks and view all published feedbacks and projects.
   - Only you (signed in as `izharshams173@gmail.com`) can add/upload/delete projects and loop videos.
