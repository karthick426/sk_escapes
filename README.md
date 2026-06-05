SK Escapes - Technical Architecture & Project Report
Welcome to the full technical report for SK Escapes, a state-of-the-art tourism and tour booking web application built using modern web development practices.

🚀 Project Overview
SK Escapes is a premium client-side application designed to offer users a high-end, visual-heavy, and interactive travel booking experience. It features:

Fully-functional User Authentication: Secure login, registration, password recovery, and Google Single Sign-On (SSO).
Interactive 3D Visualizations: A custom 3D interactive Earth globe showing destinations.
Complete Booking Workflow: A multi-step booking form culminating in a digital boarding pass generation.
Payment Gateway Integration: Secure checkouts powered by Razorpay.
Real-time Database Connection: Serverless database management using Firebase Firestore.
Interactive Maps: High-fidelity Leaflet maps for package destinations.
Admin Dashboard: Exclusive tools to manage package prices and view system-wide bookings.
🛠️ Technology Stack & Core Dependencies
Here is a breakdown of the core technologies, libraries, and frameworks powering the application, categorized by their domain:

Domain	Technology / Library	Version	Description & Role
Core Framework	React	^19.2.6	Component-based UI library.
Build System	Vite	^8.0.12	Next-generation frontend tooling and bundler.
Styling	Tailwind CSS	^4.3.0	Utility-first CSS engine used with Vite integrations.
Database & Auth	Firebase SDK	^12.13.0	Powers Authentication (Auth) and Real-time Document Database (Firestore).
Payment Processor	Razorpay API	-	Integrates via client-side keys for transaction validation.
Routing	React Router DOM	^7.15.0	Manages page routes, layouts, and route guards.
3D Engine	Three.js	^0.184.0	Core 3D rendering engine.
R3F Wrapper	@react-three/fiber	^9.6.1	React renderer for Three.js.
R3F Helpers	@react-three/drei	^10.7.7	Helper components, controls, and loaders for R3F.
Interactive Maps	Leaflet & React Leaflet	^1.9.4 & ^5.0.0	Interactive map canvas for displaying locations.
Carousels	Swiper	^12.1.4	Touch-responsive sliders for visual galleries.
Animations	Framer Motion	^12.38.0	Smooth UI transitions, gesture hover-effects, and animations.
Form Handling	React Hook Form & Zod	^7.75.0 & ^4.4.3	Schema-based form validation and performance handling.
Toasts	React Toastify	^11.1.0	Notification banner feedback.
📂 Project Directory Structure
The repository is structured logically to separate configurations, backend services, context providers, pages, and modular components:


sk_escapes/
│
├── .env                       # Local environment variables (Firebase & Razorpay keys)
├── .gitignore                 # Excludes files like node_modules/ and .env from Git
├── eslint.config.js           # ESLint configuration rules
├── index.html                 # Main HTML entry point
├── package.json               # Package dependencies & build/run script declarations
├── vite.config.js             # Vite configuration with Tailwind CSS v4 & React plugins
│
└── src/
    ├── main.jsx               # Entry-point file that mounts the React application
    ├── App.jsx                # Main application wrapper with Router & Toast providers
    ├── App.css                # Global components and custom design modifications
    ├── index.css              # Global tailwind setup
    │
    ├── components/            # Reusable UI Components
    │   ├── AdminRoute.jsx     # Route wrapper verifying Admin privileges
    │   ├── BoardingPass.jsx   # Generates and displays printable ticket booking details
    │   ├── CustomCursor.jsx   # Smooth interactive trailing cursor tracking
    │   ├── DestinationGlobe.jsx # 3D globe rotation and markers setup
    │   ├── EarthCanvas.jsx    # React Three Fiber canvas holding the Globe
    │   ├── Footer.jsx         # Global footer with links and newsletter subscription
    │   ├── MapComponent.jsx   # Leaflet Map component displaying coordinates
    │   ├── Navbar.jsx         # Interactive top navigation bar with User dropdowns
    │   ├── ProtectedRoute.jsx # Route wrapper ensuring authenticated user access
    │   └── ScrollToTop.jsx    # Automatically resets window position to top on navigation
    │
    ├── context/               # Context Providers
    │   └── AuthContext.jsx    # Handles global session tracking, loading state & profiles
    │
    ├── firebase/              # Firebase configuration
    │   └── config.js          # Initializes Firebase App, Firestore db, and FirebaseAuth
    │
    ├── services/              # Backend communication services
    │   ├── authService.js     # Methods for Login, Register, Google login, and Admin checks
    │   └── dbService.js       # CRUD operations for Users, Bookings, Packages, and Seeding
    │
    ├── styles/                # CSS customization files
    │   └── datepicker-custom.css # Custom overrides for react-datepicker styles
    │
    └── pages/                 # Full Page Layouts
        ├── About.jsx          # Our Story, Stats, and Team cards page
        ├── AdminDashboard.jsx # Panel to view all bookings and change package pricing
        ├── Blog.jsx           # Travel diaries and articles
        ├── BookingFlow.jsx    # Form wizard for guest count, dates, and Razorpay
        ├── BookingSuccess.jsx # Success completion page redirect
        ├── Contact.jsx        # Customer support form and office locations
        ├── Dashboard.jsx      # User Dashboard displaying active and past trips
        ├── Destinations.jsx   # Interactive gallery and 3D globe selection hub
        ├── FAQ.jsx            # Accordion items for frequently asked questions
        ├── ForgotPassword.jsx # Recover account via email
        ├── LandingPage.jsx    # Hero video, stats, trending packages, features, testemonials
        ├── Login.jsx          # Secure form + Google Auth access
        ├── Packages.jsx       # Catalog of tours with search, categories, and wishlist toggling
        ├── Privacy.jsx        # Privacy Policy terms
        ├── Profile.jsx        # Editable account information panel
        ├── Register.jsx       # Account registration form
        ├── Terms.jsx          # Terms and conditions agreement
        └── Wishlist.jsx       # Visual grid of bookmarked tour packages
🔄 Core Architecture & Flow Diagram
The diagram below details how the different parts of the application interact with Firestore, Auth, and external services:

External Platforms
Client-Side State
User Client
React Router
AuthContext Provider
Auth Service
DB Service
Firebase Authentication
Firebase Firestore
Booking Flow Component
Razorpay Payments SDK
Pages: Landing, Packages, Dashboard, etc.
Components: 3D Globe, Leaflet Maps, Swiper
🔑 Key Service Modules
1. Database Service (dbService.js)
Handles all Firebase Firestore document communications. Main database schemas:

Users Collection (users): Stores detailed user profile records (email, name, phone, wishlist array, active/past trips, profile images).
Bookings Collection (bookings): Holds documents documenting travel bookings (id, userId, packageId, packageName, travelerCount, tripDate, totalPrice, status, paymentDetails).
Packages Collection (packages): Holds the catalog of tourist packages (details, durations, descriptions, ratings, pricing, facilities, images). Contains a built-in seeding utility (seedPackages) to pre-populate default tour items.
2. Authentication Service (authService.js)
Wraps the Firebase Authentication SDK.

Actions: Handles registrations (registerUser), email log-ins (loginUser), account log-outs (logoutUser), password resets (resetPassword), and Google integrations (loginWithGoogle).
Privileges: Restricts dashboard editing. Users whose emails are listed in the admin array (ADMIN_EMAILS) are flagged with isAdmin: true in the application state, giving them access to the AdminDashboard page.
Admins configured in code: v.karthick406@gmail.com, v.karthick406@gamil.com, binishasharan13@gmail.com.
💎 Visual Features & Premium UX Elements
3D Globe (WebGL): EarthCanvas and DestinationGlobe leverage React Three Fiber to display an interactive, draggable earth globe using a custom texture map.
Custom Cursor: A subtle trailing animation follows the user's cursor across the screen, adding a premium feel (CustomCursor.jsx).
Digital Boarding Pass: A beautiful, print-ready boarding pass with barcodes and flight details is rendered dynamically upon successful booking.
Glassmorphism Theme: Uses semi-transparent blurred headers, cards, and modal components styled in Tailwind CSS v4 to look modern.
Dynamic Maps: Renders a live vector map displaying specific latitudes/longitudes of target travel packages using React Leaflet (MapComponent.jsx).
