# SmartHire - AI Driven Interview System

<div align="center">

![SmartHire](https://img.shields.io/badge/SmartHire-AI%20Interview%20Platform-blue)
![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.0-38bdf8)

A modern, production-ready AI-powered interview platform built with Next.js 16, TypeScript, and Tailwind CSS.

[Features](#-features) • [Getting Started](#-getting-started) • [Documentation](#-documentation) • [Contributing](./CONTRIBUTING.md)

</div>

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Development](#-development)
- [Scripts](#-scripts)
- [Design System](#-design-system)
- [Contributing](#-contributing)
- [License](#-license)

## 🚀 Features

- **AI-Powered Interviews** - Conduct intelligent interviews with AI scoring
- **Role-Based Access** - Separate portals for Recruiters and Candidates
- **Mock Interviews** - Practice interviews for candidates
- **Analytics Dashboard** - Comprehensive insights for recruiters
- **Modern UI/UX** - Clean, responsive design with Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom design system
- **Icons**: Lucide React

## 📁 Project Structure

```
smarthire-platform/
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Landing page
│   │   └── globals.css      # Global styles
│   ├── components/          # React components
│   │   ├── ui/              # UI components (Button, Card, etc.)
│   │   └── layout/          # Layout components (Header, Footer)
│   └── lib/                 # Utility functions
│       └── utils.ts         # Helper functions
├── public/                  # Static assets
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install --legacy-peer-deps
```

2. **Run the development server:**
```bash
npm run dev
```

3. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Design System

- **Primary Color**: #2563eb (Blue)
- **Secondary Color**: #64748b (Slate)
- **Background**: #f8fafc (Light slate)
- **Font**: Inter (Google Fonts)
- **Border Radius**: 8px (default), 12px (cards), 24px (buttons)

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on `http://localhost:3000` |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint to check code quality |
| `npm run lint:fix` | Fix ESLint errors automatically |
| `npm run type-check` | Run TypeScript type checking |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |

## 🔧 Development

### Code Quality

- **TypeScript** - Strict type checking enabled
- **ESLint** - Code linting and quality checks
- **Prettier** - Code formatting (configuration included)
- **Component-based architecture** - Reusable, maintainable components
- **Mobile-first responsive design** - Optimized for all devices

### Best Practices

- Follow TypeScript best practices
- Use meaningful variable and function names
- Write self-documenting code
- Add JSDoc comments for complex functions
- Keep components small and focused
- Follow the established folder structure

## 📚 Documentation

- [Contributing Guidelines](./CONTRIBUTING.md)
- [Type Definitions](./src/types/index.ts)
- [Constants](./src/constants/index.ts)

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add: some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## 👥 Authors

- **SmartHire Team** - Initial work

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- All contributors and supporters

---

<div align="center">

Made with ❤️ by the SmartHire Team

© 2025 SmartHire. All rights reserved.

</div>
