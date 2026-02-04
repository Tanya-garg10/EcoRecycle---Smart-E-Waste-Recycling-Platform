# EcoRecycle - Smart E-Waste Recycling Platform

A modern, AI-powered e-waste recycling platform that helps users responsibly dispose of electronic devices while earning rewards and tracking their environmental impact.

## 🌱 Features

### Core Functionality
- **AI-Powered Item Detection** - Upload photos of e-waste items for automatic identification and value estimation
- **Smart Bin Locator** - Find nearby e-waste collection bins with real-time capacity and status
- **Rewards System** - Earn points for recycling and redeem them for eco-friendly rewards
- **Environmental Impact Tracking** - Monitor your CO₂ savings and recycling statistics
- **Gamified Experience** - Leaderboards, badges, and achievements to encourage participation

### Advanced Features
- **Real-time Notifications** - Get alerts about bin capacity, rewards, and collection schedules
- **Admin Dashboard** - Comprehensive management system for bin networks and user analytics
- **User Profiles** - Personalized settings, activity history, and privacy controls
- **Interactive Chatbot** - AI assistant for recycling questions and platform guidance
- **Mobile-Responsive Design** - Optimized for all devices with touch-friendly interface

## 🚀 Technology Stack

- **Frontend Framework:** React 18 with TypeScript
- **Build Tool:** Vite for fast development and optimized builds
- **UI Components:** shadcn/ui (Radix UI primitives)
- **Styling:** Tailwind CSS with custom eco-themed design system
- **Animations:** Framer Motion for smooth interactions
- **State Management:** TanStack Query for server state
- **Form Handling:** React Hook Form with Zod validation
- **Icons:** Lucide React + Radix UI Icons
- **Routing:** React Router v6

## 📱 Pages & Components

### Main Pages
- **Home** - Landing page with features overview and call-to-actions
- **Scan** - AI-powered item detection with camera/upload functionality
- **Find Bin** - Interactive map and list view of nearby collection points
- **Rewards** - Points dashboard, available rewards, and redemption system
- **Leaderboard** - Community rankings and competitive elements
- **Profile** - User settings, preferences, and account management
- **Admin** - Network management dashboard for administrators

### Key Components
- **Smart Header** - Responsive navigation with notifications and user menu
- **AI Detection Engine** - Image analysis with confidence scoring and manual correction
- **Interactive Maps** - Bin locations with real-time status updates
- **Notification Center** - Real-time alerts and activity feed
- **Chatbot Assistant** - Context-aware help system

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ and npm (install with [nvm](https://github.com/nvm-sh/nvm))
- Modern web browser with JavaScript enabled

### Quick Start

```bash
# Clone the repository
git clone <repository-url>
cd ecorecycle

# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:8080
```

### Available Scripts

```bash
# Development
npm run dev          # Start development server with hot reload
npm run build        # Build for production
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Run ESLint for code quality checks
npm run type-check   # Run TypeScript compiler checks

# Testing
npm run test         # Run test suite
npm run test:watch   # Run tests in watch mode
```

## 🎨 Design System

### Color Palette
- **Primary Green:** `#10b981` - Main brand color for buttons and highlights
- **Eco Water:** `#06b6d4` - Secondary accent for water/sustainability themes
- **Eco Leaf:** `#84cc16` - Nature-inspired green for environmental elements
- **Reward Gold:** `#f59e0b` - Points and rewards highlighting

### Typography
- **Headings:** Inter font family with eco-gradient text effects
- **Body:** System font stack for optimal readability
- **Code:** Monospace for technical elements

### Components
- **Eco Gradient:** Custom gradient backgrounds for premium elements
- **Glass Effects:** Backdrop blur for modern card designs
- **Smooth Animations:** Framer Motion for delightful interactions

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for local development:

```env
# API Configuration (when backend is implemented)
VITE_API_URL=http://localhost:3001
VITE_AI_SERVICE_URL=your-ai-service-endpoint

# Feature Flags
VITE_ENABLE_REAL_AI=false
VITE_ENABLE_MAPS=false
```

### Customization
- **Theme Colors:** Update `tailwind.config.ts` for brand customization
- **Component Styles:** Modify `src/index.css` for global styles
- **Mock Data:** Edit `src/lib/data.ts` for development data

## 📊 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── layout/         # Layout components (Header, Footer, etc.)
│   ├── home/           # Home page specific components
│   └── bins/           # Bin-related components
├── pages/              # Main application pages
├── hooks/              # Custom React hooks
├── lib/                # Utilities and data
├── test/               # Test files and setup
└── main.tsx           # Application entry point
```

## 🌍 Environmental Impact

This platform promotes sustainable e-waste management by:
- **Reducing Landfill Waste** - Proper disposal of electronic components
- **Resource Recovery** - Extracting valuable materials from old devices
- **Carbon Footprint Tracking** - Quantifying environmental benefits
- **Education** - Raising awareness about e-waste recycling
- **Gamification** - Making sustainability engaging and rewarding

## 🚧 Future Enhancements

### Planned Features
- **Real AI Integration** - Computer vision APIs for actual item detection
- **Backend API** - User authentication, data persistence, real-time updates
- **Mobile App** - React Native version for iOS and Android
- **Blockchain Rewards** - Cryptocurrency-based reward system
- **IoT Integration** - Smart bin sensors for real-time capacity monitoring
- **Social Features** - Community challenges and team competitions

### Technical Improvements
- **Progressive Web App** - Offline functionality and app-like experience
- **Real-time Maps** - Google Maps/Mapbox integration
- **Push Notifications** - Browser and mobile notifications
- **Analytics Dashboard** - Detailed usage and impact metrics
- **Multi-language Support** - Internationalization for global reach

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use semantic commit messages
- Add tests for new features
- Update documentation as needed
- Ensure responsive design compatibility

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **shadcn/ui** - Beautiful and accessible UI components
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library
- **Lucide** - Beautiful & consistent icon pack
- **React Community** - Amazing ecosystem and resources

---

**Made with 💚 for a sustainable future**

For questions, suggestions, or support, please open an issue or contact the development team.
