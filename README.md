# 🌱 KrishiHaat

**Farm-to-Home Harvest Pre-Order Platform**

KrishiHaat is a full-stack agricultural marketplace that connects verified farmer groups directly with buyers across Bangladesh. It allows buyers to pre-order upcoming harvests before harvesting, helping farmers receive fair prices while giving buyers access to fresh, traceable agricultural products.

**Live Demo:** https://krishihaat-client-two.vercel.app/

## Key Features

- **Harvest Discovery:** Explore upcoming harvests by crop category, search, filter, and sort available batches.
- **Advance Pre-Ordering:** Reserve harvest quantities by kilogram with transparent pricing and order requirements.
- **Secure Online Payments:** Complete orders through integrated Stripe payment processing.
- **Order Tracking:** View order details, payment history, and delivery progress.
- **Operator Management:** Create harvest batches, manage listings, monitor availability, and view buyer information.
- **Admin Control Panel:** Manage users, verify operators, maintain crop information, and oversee batches and transactions.
- **Role-Based Dashboards:** Dedicated experiences for Buyers, Operators, and Administrators.
- **AI-Powered Assistance:** Google Gemini helps users with marketplace guidance, agricultural information, and harvest-related queries.
- **Responsive Design:** Accessible and consistent interface across different screen sizes.

## AI Assistant

Integrated with **Google Gemini**, KrishiHaat's AI Assistant provides conversational support within the application.

It helps buyers and operators understand platform functionality, explore agricultural information, and get guidance related to harvests and marketplace activities.

## Technology Stack

| Category       | Technologies                        |
| -------------- | ----------------------------------- |
| Frontend       | Next.js, React, TypeScript          |
| Styling        | Tailwind CSS, shadcn/ui             |
| Authentication | Better Auth                         |
| UI & Icons     | Framer Motion, Lucide React, Sonner |
| Backend        | Node.js, Express.js                 |
| Database       | MongoDB, Mongoose                   |
| AI Integration | Google Gemini                       |
| Payment        | Stripe                              |

## Getting Started

**Prerequisites:** Node.js and npm.

**1. Clone the repository**

```bash
git clone <FRONTEND_REPOSITORY_URL>
```

**2. Navigate to the project**

```bash
cd krishihaat-client
```

**3. Install dependencies**

```bash
npm install
```

**4. Set up environment variables**

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=your_backend_api_url
```

Add any other required environment variables from your project configuration.

**5. Run the application**

```bash
npm run dev
```

Visit http://localhost:3000 to access the application.

## Admin Demo Access

| Credential | Value                |
| ---------- | -------------------- |
| Email      | admin@krishihaat.com |
| Password   | Demo@123456          |

_Demo credentials are provided for evaluation purposes._
