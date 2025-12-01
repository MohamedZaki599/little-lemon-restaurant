# 🍋 Little Lemon Restaurant

<div align="center">

![Little Lemon Restaurant](public/Logo.svg)

**A Modern, Full-Featured Restaurant Website Built with React & Vite**

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.15-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

[Live Demo](#) • [Features](#-features) • [Installation](#-installation) • [Documentation](#-documentation)

</div>

---

## 📖 About The Project

Little Lemon Restaurant is a comprehensive, modern restaurant website rebuilt from the ground up using cutting-edge web technologies. Originally built with Create React App, this project was completely refactored to use **Vite** for faster development, **Tailwind CSS** for modern styling, and follows best practices for React development.

The application provides a complete restaurant experience with features including:

- 🍽️ Interactive menu browsing
- 📅 Table reservation system
- 🛒 Online ordering with shopping cart
- 👤 User authentication and profiles
- 🌓 Dark/Light theme support
- 📱 Fully responsive design

---

## ✨ Features

### Core Features

#### 🏠 **Home Page**

- Eye-catching hero section with call-to-action
- Featured dishes showcase
- Customer testimonials
- Restaurant highlights

#### 📋 **Menu Page**

- Complete dish catalog with images
- Detailed descriptions and pricing
- Category filtering
- Add to cart functionality

#### 🍕 **Online Ordering**

- Interactive shopping cart
- Real-time cart updates
- Quantity adjustment
- Order summary with tax and delivery
- Persistent cart (localStorage)

#### 📅 **Reservation System**

- Date and time selection
- Guest count specification
- Special occasion options
- Custom requests field
- Dynamic time slot availability
- Confirmation page with booking details

#### 👤 **User Authentication**

- User registration (Sign Up)
- Login/Logout functionality
- Persistent sessions
- Protected routes
- User avatar with dropdown menu

#### 📊 **User Dashboard**

- **Profile Page**: View user information and statistics
- **My Reservations**: Track current and past bookings with filtering
- **Order History**: View previous orders with detailed receipts

### UI/UX Features

#### 🎨 **Modern Design**

- Clean, professional interface
- Smooth animations and transitions
- Loading skeletons for better perceived performance
- Toast notifications for user feedback
- Empty states with helpful messages

#### 🌓 **Dark Mode**

- System preference detection
- Manual toggle switch
- Persistent theme selection
- Fully compatible across all pages

#### 📱 **Responsive Design**

- Mobile-first approach
- Tablet and desktop optimized
- Hamburger menu for mobile
- Touch-friendly interactions

#### ♿ **Accessibility**

- Semantic HTML
- ARIA labels
- Keyboard navigation support
- Focus management

### Technical Features

- **State Management**: Context API + useReducer
- **Routing**: Client-side routing with protected routes
- **Data Persistence**: Safe localStorage with error handling
- **Form Validation**: Client-side validation with error messages
- **Error Boundaries**: Graceful error handling
- **Performance**: Code splitting and lazy loading ready
- **Testing Setup**: Vitest + React Testing Library

---

## 🛠️ Tech Stack

### Frontend Framework

- **React 18.3.1** - Modern UI library with hooks and functional components
- **Vite 6.0.1** - Next-generation frontend build tool for faster development

### Styling

- **Tailwind CSS 3.4.15** - Utility-first CSS framework
- **PostCSS 8.4.49** - CSS transformations
- **Autoprefixer 10.4.20** - Automatic vendor prefixes

### Routing & State Management

- **React Router DOM 7.1.3** - Declarative routing for React
- **Context API** - Built-in React state management
- **useReducer** - Complex state logic management

### UI Components & Icons

- **Heroicons 2.1.1** - Beautiful hand-crafted SVG icons
- **React Hot Toast 2.6.0** - Lightweight toast notifications

### Development Tools

- **ESLint 9.15.0** - JavaScript linting
- **Vite Plugin React 4.3.4** - React support for Vite

### Testing

- **Vitest 2.1.6** - Vite-native unit testing framework
- **React Testing Library 16.0.1** - React component testing utilities
- **@testing-library/jest-dom 6.6.3** - Custom DOM element matchers
- **jsdom 25.0.1** - JavaScript implementation of web standards

### Type Checking (Dev)

- **@types/react 18.3.12** - TypeScript definitions for React
- **@types/react-dom 18.3.1** - TypeScript definitions for React DOM

---

## 📁 Project Structure

```
little-lemon-restaurant/
│
├── public/
│   ├── assets/          # Images, icons, and static files
│   └── index.html       # HTML template
│
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── MenuCard.jsx
│   │   ├── TestimonialCard.jsx
│   │   ├── BookingForm.jsx
│   │   ├── Button.jsx
│   │   ├── ThemeToggle.jsx
│   │   ├── UserAvatar.jsx
│   │   ├── CartIcon.jsx
│   │   ├── BackToTop.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── *Skeleton.jsx (Loading skeletons)
│   │
│   ├── context/         # React Context providers
│   │   ├── AuthContext.jsx
│   │   ├── ThemeContext.jsx
│   │   └── UIContext.jsx
│   │
│   ├── layout/          # Layout components
│   │   └── MainLayout.jsx
│   │
│   ├── pages/           # Page components
│   │   ├── Home.jsx
│   │   ├── Menu.jsx
│   │   ├── Booking.jsx
│   │   ├── ConfirmedBooking.jsx
│   │   ├── OrderOnline.jsx
│   │   ├── About.jsx
│   │   ├── Login.jsx
│   │   ├── SignUp.jsx
│   │   ├── Profile.jsx
│   │   ├── MyBookings.jsx
│   │   ├── OrderHistory.jsx
│   │   └── NotFound.jsx
│   │
│   ├── router/          # Routing configuration
│   │   └── AppRouter.jsx
│   │
│   ├── data/            # Static data
│   │   ├── recipes.js
│   │   └── testimonials.js
│   │
│   ├── utils/           # Utility functions
│   │   └── storage.js   # Safe localStorage operations
│   │
│   ├── styles/          # Global styles
│   │   └── globals.css
│   │
│   ├── test/            # Test configuration
│   │   └── setup.js
│   │
│   ├── App.jsx          # Root component
│   └── main.jsx         # Application entry point
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn** or **pnpm**

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/MohamedZaki599/little-lemon-restaurant.git
   cd little-lemon-restaurant
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**

   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

The optimized production build will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
# or
yarn preview
# or
pnpm preview
```

---

## 🧪 Testing

Run the test suite:

```bash
npm run test
# or
yarn test
# or
pnpm test
```

Run tests in watch mode:

```bash
npm run test:watch
# or
yarn test:watch
# or
pnpm test:watch
```

---

## 📝 Available Scripts

| Script            | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start development server with HMR |
| `npm run build`   | Build for production              |
| `npm run preview` | Preview production build locally  |
| `npm run lint`    | Run ESLint for code quality       |
| `npm run test`    | Run test suite with Vitest        |

---

## 🎨 Color Palette

The project uses a carefully selected color palette:

| Color         | Hex       | Usage                              |
| ------------- | --------- | ---------------------------------- |
| Primary       | `#495E57` | Main brand color, buttons, accents |
| Secondary     | `#F4CE14` | Highlights, CTAs, active states    |
| Surface Dark  | `#333333` | Text, dark backgrounds             |
| Surface Light | `#FAFAFA` | Light backgrounds, cards           |

### Dark Mode Colors

- Background: `#111827` (gray-900)
- Cards: `#1F2937` (gray-800)
- Text: `#FFFFFF` / `#E5E7EB`

---

## 🌟 Key Highlights

### Performance Optimizations

- ⚡ **Vite** for lightning-fast HMR and builds
- 🎯 **Code splitting** ready for lazy loading
- 📦 **Tree shaking** for minimal bundle size
- 🖼️ **Image optimization** recommendations
- 💾 **Efficient state management** with Context API

### Developer Experience

- 🔥 **Hot Module Replacement** (HMR)
- 🎨 **Tailwind CSS** for rapid styling
- 📏 **ESLint** for code consistency
- 🧪 **Vitest** for fast unit testing
- 📝 **Clear project structure**

### User Experience

- 🌓 **Dark mode** support with system detection
- 📱 **Mobile-first** responsive design
- ♿ **Accessibility** features
- 🔔 **Toast notifications** for feedback
- ⏳ **Loading states** for better UX
- 🎭 **Smooth animations** and transitions

---

## 📱 Responsive Breakpoints

| Breakpoint | Width  | Target Device    |
| ---------- | ------ | ---------------- |
| `sm`       | 640px  | Mobile landscape |
| `md`       | 768px  | Tablets          |
| `lg`       | 1024px | Laptops          |
| `xl`       | 1280px | Desktops         |
| `2xl`      | 1536px | Large screens    |

---

## 🔐 Authentication Flow

```
User Registration → Sign Up Page → Create Account → Auto Login → Dashboard

User Login → Login Page → Verify Credentials → Set Session → Redirect to Home

Protected Routes → Check Auth → Allow/Deny Access
```

### Protected Features

- Making reservations
- Placing orders
- Viewing profile
- Order history
- Booking management

---

## 💾 Data Persistence

The application uses `localStorage` for data persistence:

| Key            | Description                 | Data Type |
| -------------- | --------------------------- | --------- |
| `user`         | Current user session        | Object    |
| `theme`        | Selected theme (light/dark) | String    |
| `cart`         | Shopping cart items         | Array     |
| `userBookings` | User's reservations         | Array     |
| `userOrders`   | User's order history        | Array     |

**Safe Storage Implementation**: Custom utility functions with error handling and fallbacks for environments where `localStorage` is unavailable.

---

## 🎯 Future Enhancements

- [ ] Backend API integration
- [ ] Real-time order tracking
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Social media login
- [ ] Reviews and ratings system
- [ ] Advanced search and filters
- [ ] Loyalty rewards program
- [ ] Multi-language support (i18n)
- [ ] PWA support for offline access
- [ ] Admin dashboard

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Coding Standards

- Follow the existing code style
- Use meaningful variable and function names
- Comment complex logic
- Write tests for new features
- Ensure all tests pass before submitting PR

---

## 🐛 Bug Reports

Found a bug? Please open an issue with:

- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Browser and OS information

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Mohamed Zaki**

- GitHub: [@MohamedZaki599](https://github.com/MohamedZaki599)
- LinkedIn: [Mohamed Zaki](https://www.linkedin.com/in/mohamed-zaki-152385120/)
- Email: mohamedzaky324@gmail.com

---

## 🙏 Acknowledgments

- Design inspired by modern restaurant websites
- Icons provided by [Heroicons](https://heroicons.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)
- Built as part of the Meta Front-End Developer Professional Certificate

---

## 📊 Project Stats

- **Total Files**: 50+
- **Lines of Code**: 5000+
- **Components**: 20+
- **Pages**: 12
- **Development Time**: 2 weeks
- **Latest Update**: December 2025

---

## 🌐 Browser Support

| Browser | Supported Versions |
| ------- | ------------------ |
| Chrome  | Last 2 versions    |
| Firefox | Last 2 versions    |
| Safari  | Last 2 versions    |
| Edge    | Last 2 versions    |

---

## 📞 Support

For support, please:

- Open an issue on GitHub
- Check existing documentation
- Review closed issues for solutions

---

<div align="center">

### ⭐ Star this repository if you find it helpful!

**Made with Mohamed❤️Zaki and React**

[Back to Top](#-little-lemon-restaurant)

</div>
