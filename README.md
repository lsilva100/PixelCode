# PixelCode Portfolio

Welcome to the **PixelCode Portfolio**, a collaborative project showcasing the work and expertise of **Lucas da Silva** and **Lucas das Neves**. This platform serves as a centralized gallery for our diverse range of software development projects, highlighting our technical skills and creative problem-solving abilities.

## 🚀 Tech Stack

Our project leverages a modern and robust technology stack to ensure high performance, maintainability, and a seamless user experience:

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Library:** [React 19](https://reactjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Linting & Formatting:** [ESLint](https://eslint.org/) & [Prettier](https://prettier.io/)
- **Icons & Assets:** Custom SVG illustrations and optimized WebP avatars.

## 🏛️ Architecture & Domain Design

The project follows **Domain-Driven Design (DDD)** principles to ensure the codebase reflects our business goals:

- **Bounded Context:** `Portfolio` - Encapsulates all logic related to project presentation and management.
- **Domain Layer:** Located in `domain/portfolio/`, containing our core business rules and entities.
- **Obfuscation Policy:** Implements an `ObfuscationPolicy` to protect premium project intellectual property by masking sensitive data (title, description, preview) for unauthorized users.
- **Repository Pattern:** Uses a `PortfolioRepository` to orchestrate data fetching and apply domain policies before the data reaches the UI.
- **DTOs:** Utilizes Data Transfer Objects to decouple domain internal structures from presentation requirements (e.g., `isBlurred` flag).

## 🔄 Agile Development Methodology

We embrace an **Agile** approach to development, focusing on iterative progress, collaboration, and high-quality delivery. Our workflow includes:

### 1. Sprints & Iterations
We organize our work into short, manageable cycles. Each cycle focuses on delivering a specific set of features or improvements, allowing for regular feedback and course correction.

### 2. Peer Reviews
Quality is paramount. All code changes undergo rigorous peer review to ensure adherence to best practices, maintainability, and shared knowledge across the team.

### 3. Continuous Integration
We prioritize a stable codebase by integrating changes frequently and utilizing automated linting and formatting tools to maintain consistency.

### 4. User-Centric Design
Our development process is driven by the goal of providing a clean, intuitive, and responsive interface for visitors to explore our work.

## 🛠️ Getting Started

To run this project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   # or
   bun dev
   ```

4. **Open the application:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 👥 The Team

- **Lucas da Silva**: Full Stack Developer.
- **Lucas das Neves**: Full Stack Developer.

---

*This project is continuously evolving as we build and share more of our journey.*
