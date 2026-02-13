
Act as a Senior Frontend Engineer and UI/UX Designer. I need you to build a complete, production-ready React application called "VelvetPass".
Project Overview:
VelvetPass is a premium, mobile-first event discovery and ticketing platform. It features a rich "Dark Luxury" aesthetic using deep maroons, golds, and cream text. The app has two distinct roles: User (for buying tickets) and Organizer (for managing events).
Technical Constraints & Stack:
Language: JavaScript (JSX) ONLY. Do not use TypeScript.
Framework: React (v18+).
Styling: Tailwind CSS (via CDN or standard config).
Animations: Framer Motion.
Icons: Lucide React.
Routing: React Router DOM (v6/v7).
State Management: React Context API.
Design System (Tailwind Config):
Colors:
maroon: { 950: '#2A0A10', 900: '#450F18', 800: '#681822', 700: '#8B1E2B' }
gold: { 200: '#FCEDA8', 300: '#FCD872', 400: '#EAB308', 500: '#C29204' }
cream: { 50: '#FFFAF0', 100: '#FDF5E6', 200: '#F5E6D3' }
dark: { 950: '#0C0A09', 900: '#1C1917' }
Fonts: 'Inter' (body) and 'Poppins' (headings).
Global: Dark mode default. Custom scrollbars.
Core Features & Functionality:
Authentication (Mock):
AuthContext: Handle login/logout.
Login Page: Accept specific credentials to switch roles:
User: demo@ticketapp.com / demo123
Organizer: admin@velvetpass.com / admin123
Navigation:
Navbar: Responsive top bar with search, logo, and profile.
BottomNav: Mobile-only fixed bottom bar (Home, Explore, Saved/Dashboard, Tickets/Login).
OrganizerLayout: Sidebar navigation for the admin panel.
Public User Views:
Home: Hero section with animations, Featured Events (carousel/grid), Popular events.
Explore: Search bar, Filter by Category, Filter by Status (Upcoming, Ended, Sold Out), and Date Range picker.
Event Details:
Hero image, organizer info, venue map placeholder.
Checkout Logic: "Buy Ticket" button opens a modal. Users select ticket type and quantity. Prevent selecting more than available. Show price breakdown (subtotal + fees).
Saved Events: List of wishlisted events stored in WishlistContext (persisted to localStorage).
My Tickets: Display purchased tickets with a visual "perforated edge" design and a generated QR code.
Organizer Admin Views:
Dashboard: Stats cards (Revenue, Tickets Sold) and Recent Activity feed.
Events List: Table view of events with status, revenue, and CRUD actions.
Create Event: Multi-step wizard (Details -> Tickets -> Settings) with progress bar.
Scanner: Uses the device camera (navigator.mediaDevices.getUserMedia) to simulate scanning QR codes. Show Success/Error overlays.
B2B: Form for issuing bulk tickets to sponsors.
Data Structure:
Create a constants.js file with robust mock data.
Events: Array of objects including id, title, description, date (use a helper to generate future dates), location, category, image, organizer, ticketTypes (array with price/availability), and status.
Required File Structure:
Please generate the code for the following file structure. Ensure all imports match this structure:
code
Code
/index.html (with Tailwind CDN and Google Fonts)
/index.jsx
/App.jsx (Routing logic + Context Providers)
/constants.js (Mock Data)
/metadata.json (Permissions)
/context/
AuthContext.jsx
ToastContext.jsx (Custom toast notifications)
WishlistContext.jsx
TicketContext.jsx
/components/
ui/Button.jsx (Variants: primary, secondary, outline, ghost)
ui/Input.jsx
layout/Navbar.jsx
layout/BottomNav.jsx
layout/OrganizerLayout.jsx
events/EventCard.jsx
/pages/
Home.jsx
Explore.jsx (With complex filtering logic)
EventDetails.jsx (With checkout modal)
Login.jsx
MyTickets.jsx
SavedEvents.jsx
organizer/
Dashboard.jsx
Events.jsx
CreateEvent.jsx
Scanner.jsx
B2B.jsx
Settings.jsx
Implementation Details:
Ensure all code is modern functional React with Hooks.
Focus heavily on the "Velvet" aesthetic—use gradients, blur effects (backdrop-blur), and gold accents.
Ensure the Scanner.jsx handles camera permissions gracefully.
Ensure EventDetails.jsx validation prevents buying more tickets than available.
Please provide the full code for every file listed above.
STRICT INSTRUCTION WRITE CODE IN JS NOT IN TS