# Ecommerce Next (Frontend)

This project is a modern e-commerce interface developed with **Next.js**. It was built as part of a study laboratory to test development capabilities using **Artificial Intelligence** tools.

## 🛠 Tech Stack
- **Framework:** [Next.js 14+ (App Router)](https://nextjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **State Management:** [Zustand](https://docs.pmnd.rs/zustand/getting-started/introduction)
- **Base Components:** [Radix UI](https://www.radix-ui.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

## 🏗 Architecture and Patterns
The application utilizes modern React ecosystem best practices:

- **App Router:** Usage of Server and Client Components for optimized performance and SEO.
- **Zustand Store:** Global state management for the shopping cart with local persistence.
- **Context API:** Authentication state and user session management.
- **API Routes (BFF):** Proxy/BFF (Backend for Frontend) layer that processes requests to the Kotlin API, handling authentication and data processing.

### Design Patterns Used:
- **Component-Based Architecture:** Modular and reusable UI.
- **Atomic/Modular UI:** Interface components based on accessible primitives.
- **JWT Auth Flow:** Full authentication flow with token persistence and route protection.
- **Responsive Design:** Adaptable interface for mobile and desktop devices.

---
*This project is strictly for learning and technological experimentation purposes.*
