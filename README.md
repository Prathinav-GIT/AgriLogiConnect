# AgriLogiConnect — React + Tailwind CSS

## Setup Instructions

### Prerequisites
- **Node.js** (v18 or later) — https://nodejs.org

### Installation

```bash
cd react-app
npm install
```

### Copy Logo
Copy `logo.png` from the parent directory into `react-app/public/`:
```bash
copy ..\logo.png public\logo.png
```

### Development
```bash
npm run dev
```
Opens at `http://localhost:5173`

### Production Build
```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable: Modal, Toggle, Badge, EmptyState, LoadingSkeleton
│   ├── layout/          # Navbar, Footer
│   └── dashboard/       # StatCards, ShipmentCard, CreateShipmentModal
├── contexts/
│   └── AuthContext.jsx   # Firebase auth state management
├── config/
│   └── firebase.js       # Firebase initialization
├── data/
│   └── roleDetails.js    # Role-specific content data
├── hooks/
│   └── useShipments.js   # Real-time Firestore shipment hook
├── utils/
│   └── shipmentHelpers.js # Pooling, risk, relay algorithms
├── pages/
│   ├── Landing.jsx       # Home / marketing page
│   ├── Login.jsx         # Auth (signup/login/guest)
│   ├── RoleDetails.jsx   # Role exploration page
│   └── Dashboard.jsx     # Main dashboard
├── App.jsx               # Router
├── main.jsx              # Entry point
└── index.css             # Tailwind + component layer styles
```

## Tech Stack
- React 18 + React Router 6
- Tailwind CSS 3
- Firebase (Auth + Firestore)
- Lucide React (icons)
- Vite (build tool)
