# DataDrew - Analytics Dashboard

A comprehensive e-commerce analytics dashboard built with React, TypeScript, and modern web technologies.

## 🚀 Features

- **Modern Tech Stack**: React 18, TypeScript, Vite, Tailwind CSS
- **Drag & Drop Widgets**: Customizable dashboard with sortable widgets
- **Advanced Analytics**: KPI cards, time series charts, cohort analysis
- **AI Copilot**: Intelligent chat assistant for data insights
- **Dark/Light Theme**: Full theme support with system preference detection
- **Responsive Design**: Mobile-first responsive layout
- **Real-time Updates**: Live data synchronization capabilities

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **@dnd-kit** - Drag and drop functionality
- **Chart.js** - Data visualization
- **ag-Grid** - Advanced data tables
- **React Icons** - Icon library

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Storybook** - Component development
- **Jest** - Unit testing
- **Cypress** - E2E testing

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd datadrew-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run unit tests
- `npm run test:e2e` - Run E2E tests
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run storybook` - Start Storybook
- `npm run build-storybook` - Build Storybook

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── KPICard.tsx     # Key performance indicator cards
│   ├── TimeSeriesChart.tsx # Chart components
│   ├── WidgetContainer.tsx # Drag & drop widget system
│   ├── AICopilot.tsx   # AI chat interface
│   ├── Sidebar.tsx     # Navigation sidebar
│   └── Navbar.tsx      # Top navigation bar
├── pages/              # Page components
│   ├── Dashboard.tsx   # Main dashboard
│   ├── Insights.tsx    # Cohort & RFM analysis
│   ├── Products.tsx    # Product analytics
│   ├── Login.tsx       # Authentication
│   └── Settings.tsx    # User settings
├── contexts/           # React contexts
│   └── ThemeContext.tsx # Theme management
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── types/              # TypeScript type definitions
└── App.tsx            # Main application component
```

## 🎨 Design System

The application uses a consistent design system built with Tailwind CSS:

- **Colors**: Primary blue palette with gray neutrals
- **Typography**: Inter font family with consistent sizing
- **Spacing**: 4px base unit with consistent margins/padding
- **Components**: Reusable components with consistent styling
- **Dark Mode**: Full dark mode support with automatic detection

## 📊 Dashboard Features

### KPI Cards
- Real-time metrics display
- Trend indicators with sparklines
- Customizable icons and colors
- Responsive grid layout

### Widget System
- Drag & drop functionality
- Add/remove widgets dynamically
- Persistent layout storage
- Multiple widget types (KPI, Chart, Table)

### Charts & Visualization
- Time series charts with zoom controls
- Interactive legends
- Responsive design
- Multiple chart types support

### Cohort Analysis
- RFM (Recency, Frequency, Monetary) filtering
- Server-side pagination with ag-Grid
- Detailed cohort insights
- Export functionality

### AI Copilot
- ChatGPT-style interface
- Streaming responses
- Context-aware suggestions
- Quick action buttons

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:8000
VITE_APP_NAME=DataDrew
```

### Theme Configuration
Customize themes in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your brand colors
      }
    }
  }
}
```

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npm run test:e2e
```

### Component Testing with Storybook
```bash
npm run storybook
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@datadrew.com or join our Slack channel.

---

Built with ❤️ by the DataDrew team