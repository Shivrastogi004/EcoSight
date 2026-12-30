
<div align="center">

```
      /\\
     /  \\
    /    \\
   /______\\
  /        \\
 |    /\\    |
 |   /  \\   |
 |  /    \\  |
 | /______\\ |
 |/        \\|
  /________\\
```

# EcoSight

### AI-Driven Predictive Analytics for Climate Resilience &amp; Sustainability

</div>

---

**EcoSight** is a cutting-edge web application that leverages generative AI to provide predictive insights into environmental risks. It offers a suite of tools for monitoring global climate threats, analyzing risk data, and managing proactive mitigation strategies, all within a secure, user-friendly dashboard.

<br>

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Genkit](https://img.shields.io/badge/Genkit-6D28D9?style=for-the-badge&logo=google-cloud&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)

</div>

---

## ✨ Key Features

-   **🤖 AI-Powered Risk Prediction**: Generate localized environmental risk forecasts using custom parameters. The AI analyzes risk factors like floods, wildfires, and deforestation to produce a detailed summary and actionable recommendations.

-   **🌍 Global Risk Monitoring**: A real-time, interactive global map and live feed showcasing environmental hotspots and events around the world.

-   **📊 Interactive Analytics Dashboard**: Visualize complex data with a suite of charts, including risk trends over time, key risk factor distribution, and climate data analysis.

-   **🛡️ Mitigation Strategy Management**: Create, view, and manage proactive plans to mitigate identified environmental risks, helping organizations stay prepared.

-   **🔍 Explainable AI (XAI)**: Understand the "why" behind AI predictions with a feature that explains the rationale, key factors, and data sources used in the forecast.

-   **🔐 Secure Authentication**: Full user authentication and protected routes powered by Firebase, ensuring that all data and dashboards are secure.

---

## 📂 Project Structure

The project is organized to separate concerns, making it scalable and maintainable.

```
/
├── src/
│   ├── app/                # Next.js App Router: Pages & Routes
│   │   ├── (auth)/         # Authentication routes (login, signup)
│   │   ├── dashboard/      # Protected dashboard routes
│   │   ├── api/            # API routes (if any)
│   │   └── page.tsx        # Landing Page
│   │
│   ├── ai/                 # Genkit AI Flows & Configuration
│   │   ├── flows/          # AI logic for generation, summaries, etc.
│   │   └── genkit.ts       # Genkit initialization
│   │
│   ├── components/         # Reusable React components
│   │   ├── dashboard/      # Components specific to the dashboard
│   │   ├── landing/        # Components for the landing page
│   │   └── ui/             # ShadCN UI components (Button, Card, etc.)
│   │
│   ├── hooks/              # Custom React hooks (e.g., useAuth)
│   │
│   └── lib/                # Utility functions & Firebase config
│
├── public/                 # Static assets (images, fonts)
│
├── .env                    # Environment variables
├── next.config.ts          # Next.js configuration
└── tailwind.config.ts      # Tailwind CSS configuration
```

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

-   Node.js (v18 or later)
-   npm or yarn

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/Shivrastogi004/EcoSight.git
    cd EcoSight
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Set up Environment Variables:**
    Create a `.env` file in the root of your project and add your Firebase configuration details. You can get these from your Firebase project settings.

    ```env
    # Firebase Environment Variables
    NEXT_PUBLIC_FIREBASE_API_KEY="AIza..."
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="..."
    NEXT_PUBLIC_FIREBASE_PROJECT_ID="..."
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="..."
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="..."
    NEXT_PUBLIC_FIREBASE_APP_ID="..."

    # Genkit/Gemini Environment Variables
    GEMINI_API_KEY="AIza..."
    ```

4.  **Run the development server:**
    ```sh
    npm run dev
    ```

The application should now be running on [http://localhost:9002](http://localhost:9002).

---
<div align="center">
Made with ❤️ by EcoSight Team
</div>
