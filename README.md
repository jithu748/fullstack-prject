# Subscription-Based Membership Engine with Tiered Logic

## 1. Project Overview

The "Subscription-Based Membership Engine with Tiered Logic" is a complete, scalable **MERN stack SaaS application**. It provides a robust membership management system where users can register, subscribe to different plans, and access features dynamically based on their corresponding subscription level.

Central to this application is its **subscription-based architecture** and **tiered access control logic**. The system autonomously manages user roles, active subscriptions, and tiered boundaries, ensuring that users only gain access to resources explicitly allowed by their subscription plan. This includes a fully integrated payment integration simulation, sophisticated subscription lifecycle handling (such as activation, renewal, and expiry), and a dedicated administrative interface for monitoring platform analytics.

## 2. Key Features

- **JWT Authentication:** Secure user login and authorization utilizing JSON Web Tokens.
- **Role-Based Access Control (User/Admin):** Different platform views and capabilities dynamically served depending on user privileges.
- **Tier-Based Subscription Logic:** Access is segmented across four core tiers (Free, Silver, Gold, Platinum).
- **Subscription Expiry & Renewal Handling:** Robust mechanisms to track subscription timeframes, handle automated downgrades, and prompt renewals.
- **Admin Analytics Dashboard:** Comprehensive platform overview, displaying user distribution, active subscriptions, and revenue insights.
- **Payment Simulation System:** Integrated flow mimicking real-world payment transactions for straightforward plan upgrades and downgrades.

## 3. Tech Stack

### Frontend
- **React (Vite):** Fast, modern, component-driven UI framework with optimized build processes.
- **Tailwind CSS:** Utility-first CSS framework for creating clean, responsive, SaaS-style interfaces.
- **Axios:** Promise-based HTTP client for external API communications.
- **React Router:** Declarative routing for React to handle Single Page Application (SPA) navigation.

### Backend
- **Node.js:** JavaScript runtime environment executing server-side logic.
- **Express.js:** Minimal and flexible web application framework for routing and middleware management.
- **MongoDB (Mongoose):** NoSQL document database combined with elegant object modeling to handle nested relational logic.
- **JWT (JSON Web Tokens):** For persistent, stateless, and secure user sessions.
- **bcrypt:** Industry-standard library for securely hashing user passwords.

## 4. System Architecture Explanation

The project operates under a classic **Client-Server Architecture**:
- **Client (Frontend):** Renders the user interface, manages client-side state via React Context, and communicates securely with the backend API endpoints.
- **Server (Backend):** Handles all business logic, data persistence, and validation. Contains the primary subscription engine.

### Middleware-Based Access Validation
The application heavily relies on Express middleware for granular security controls:
1. **Authentication Middleware:** Validates the incoming JWT structure and signature.
2. **Role Middleware:** Verifies if the authenticated user holds an `admin` flag.
3. **Tier Middleware:** Checks the user's `subscriptionTier` and `subscriptionExpiryDate` against the requested resource's minimum tier requirement before allowing the request to proceed.

### Subscription Lifecycle Flow
The subscription engine guarantees smooth transitions. Upon registration, users are automatically placed on the default *Free* plan. Upgrading a plan creates a simulated transaction record and shifts the user to a higher tier with a newly calculated expiration date. Once a premium subscription expires, the backend automatically intercepts incoming protected API calls and falls back the user's access rights.

## 5. Folder Structure Explanation

The application follows a clean, modular structure split between client and server domains:

```
root/
├── client/                 # React Frontend Source
│   ├── components/         # Reusable UI components (Buttons, Navbars, Modals)
│   ├── pages/              # Primary route views (Dashboard, Login, Pricing)
│   ├── context/            # React Contexts for global state (e.g., AuthContext)
│   ├── services/           # Axios API configuration and specific endpoint calls
│   └── routes/             # App routing and ProtectedRoute logic
│
├── server/                 # Node.js/Express Backend Source
│   ├── models/             # Mongoose schemas (User, Plan, Payment)
│   ├── controllers/        # Route logic and primary subscription engine handlers
│   ├── routes/             # API routing declarations linking to controllers
│   ├── middleware/         # Security and validation interceptors (auth, role, tier)
│   ├── config/             # Environment & DB connection variables
│   └── utils/              # Helper functions (e.g., expiry date calculations)
└── README.md
```

## 6. Database Schema Overview

The database utilizes Mongoose for structured modeling. Key schemas include:

- **User Model Fields:** `_id`, `name`, `email`, `password` (hashed), `role` (user/admin), `subscriptionTier`, `subscriptionStartDate`, `subscriptionExpiryDate`, `isActive`, `createdAt`.
- **Plan Model Fields:** `_id`, `name` (Free, Silver, Gold, Platinum), `price`, `features` (Array of specific access perks), `durationInDays`.
- **Payment Model Fields:** `_id`, `userId` (ref), `planId` (ref), `amount`, `paymentStatus` (success/failed), `paymentDate`, `transactionId`.

## 7. API Endpoints Overview

Core endpoints facilitating the primary features:

- **GET /api/plans:** Retrieve all available subscription tiers and their pricing.
- **POST /api/auth/register:** Create a new user account (automatically assigns Free plan).
- **POST /api/auth/login:** Authenticate a user and return a signed JWT.
- **GET /api/users/profile:** Retrieve current user details, active plan, and renewal dates.
- **POST /api/users/subscribe:** Process a simulated payment and upgrade user tier.
- **GET /api/admin/analytics:** Admin-only route to aggregate user counts, revenue, and tier metrics.

## 8. Authentication & Authorization Flow

1. **JWT Generation:** Upon successful `/login`, the backend signs a payload (typically user ID and role) using the secret key and returns it to the client.
2. **Token Verification:** Attached to the `Authorization: Bearer <token>` header, incoming requests pass through auth middleware to decode and verify authenticity.
3. **Role Validation:** Dedicated routes pass through admin middleware to reject standard users.
4. **Tier Validation:** Premium routes ensure the payload confirms a minimum subscription tier and verifies the current date is before `subscriptionExpiryDate`.

## 9. Subscription Lifecycle Logic

- **Default Free Plan:** Every newly registered account starts with unrestricted access to base tools and a default lifetime "Free" tier.
- **Upgrade/Downgrade Process:** Initiating a tier upgrade triggers a simulated transaction. Upon success, the user's `subscriptionTier` is updated.
- **Expiry Date Calculation:** `subscriptionExpiryDate` is derived dynamically by calculating `current_date` + `Plan.durationInDays`.
- **Access Blocking:** Attempting to access Gold/Platinum tools with an expired subscription forces an immediate 403 Forbidden constraint, prompting users to renew via the dashboard.

## 10. Installation & Setup Instructions

Follow these steps to establish the project locally:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/subscription-membership-engine.git
   cd subscription-membership-engine
   ```

2. **Install Server Dependencies:**
   ```bash
   cd server
   npm install
   ```

3. **Install Client Dependencies:**
   ```bash
   cd ../client
   npm install
   ```

4. **Environment Variables (.env Setup):**
   Create a `.env` file sequentially inside both the `/server` directory and the root depending on Vite's requirement. *See Section 11 for specific variables.*
   
5. **Run the Application:**
   *Terminal 1 (Backend):*
   ```bash
   cd server
   npm run dev
   ```
   *Terminal 2 (Frontend):*
   ```bash
   cd client
   npm run build # (or npm run dev)
   ```

## 11. Environment Variables Required

Create a `.env` file in the `/server` root and include:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
```

## 12. Testing Instructions

For manual verification:
1. Register a new user and observe they are assigned the "Free" plan by default.
2. Attempt to navigate directly to the `/admin` URL to observe Role-Based blocking.
3. Perform a simulated upgrade to the "Gold Tier" via your User Dashboard.
4. Attempt to access a Platinum-only route to observe Tier-Based blocking.
5. Create a new dummy user through the database GUI, marking them as Admin, and view the analytics dashboard for revenue calculations.

## 13. Future Enhancements

- Integration with an actual Payment Gateway (e.g., Stripe, PayPal).
- Social Authentication (Google, GitHub OAuth).
- Automated email triggers utilizing NodeMailer for expiry warnings and welcome emails.
- Detailed activity logs tracking every user's individual interactions.
- Dark mode toggle implementation across the entire UI.

---

### Author
**Jitendra**
*Full-Stack Web Developer & Project Architect*
