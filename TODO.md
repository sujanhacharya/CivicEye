# TODO: Fix Login Data Storage in MongoDB Compass

## Approved Plan
- Update frontend axios instance to point to real backend URL (http://localhost:5000)
- Modify Login.jsx to make actual API call to /api/auth/login instead of simulation
- Modify Register.jsx to make actual API call to /api/auth/register
- Ensure backend is running with correct MONGO_URI in .env
- Test by registering a user and verifying in MongoDB Compass

## Steps
- [x] Update civiceye-frontend/src/api/axiosInstance.js to use http://localhost:5000 as baseURL
- [x] Edit civiceye-frontend/src/pages/Login.jsx to replace simulation with real API call using axiosInstance
- [x] Edit civiceye-frontend/src/pages/Register.jsx to replace simulation with real API call using axiosInstance
- [x] Run backend server (cd civic-eye-backend && node server.js)
- [x] Run frontend server (cd civiceye-frontend && npm run dev)
- [ ] Test registration and login, check MongoDB Compass for user data
