import bookMySalonPreview from '../assets/projects/bookmysalon-preview.jpg';
import greenNestPreview from '../assets/projects/greennest-preview.svg';
import umsPreview from '../assets/projects/ums-preview.svg';
import netflixPreview from '../assets/projects/netflix-preview.svg';

export const PROJECTS = [
  {
    id: 'bookmysalon',
    title: 'BookMySalon',
    subtitle: 'Multi-Role Salon & Spa Appointment Booking Platform',
    featured: true,
    category: 'Full-Stack SaaS',
    image: bookMySalonPreview,
    imageAlt: 'BookMySalon multi-role appointment booking platform UI preview',
    shortDescription:
      'A scalable salon and spa booking platform with multi-role dashboards, real-time scheduling, Razorpay payments, wallets, subscriptions, and WebSocket alerts.',
    longDescription:
      'BookMySalon streamlines end-to-end salon and spa operations across four distinct user portals—customers, salon owners, staff workers, and platform administrators—backed by asynchronous Celery tasks, Redis caching, real-time WebSocket updates, and AWS production deployment.',
    technologies: [
      'React',
      'Django',
      'DRF',
      'PostgreSQL',
      'Redis',
      'Celery',
      'WebSocket',
      'AWS',
    ],
    features: [
      'Multi-role authentication',
      'Customer, salon owner, worker and admin dashboards',
      'Real-time appointment booking',
      'Worker availability and scheduling',
      'Razorpay payment integration',
      'Wallet and refund management',
      'Subscription management',
      'Offers and coupons',
      'Real-time notifications using WebSocket',
      'Business analytics',
      'AWS cloud deployment',
    ],
    liveUrl: 'https://bookmysalonn.shop',
    githubUrl: 'https://github.com/vishnu-raj-placeholder/bookmysalon',
    githubIsPlaceholder: true,
    accent: 'from-sky-400 via-blue-500 to-violet-500',
  },
  {
    id: 'greennest',
    title: 'GreenNest',
    subtitle: 'Full-Featured Plant E-Commerce Platform',
    featured: true,
    category: 'E-Commerce',
    image: greenNestPreview,
    imageAlt: 'GreenNest plant e-commerce storefront and admin analytics UI preview',
    shortDescription:
      'A complete plant e-commerce platform featuring inventory tracking, cart & wishlist workflows, Razorpay checkout, wallet refunds, coupons, and PDF invoice generation.',
    longDescription:
      'GreenNest delivers an end-to-end online nursery shopping experience alongside an operational admin console for managing stock, promotional coupons, returns, sales reporting, and automated PDF invoices on AWS infrastructure.',
    technologies: ['Python', 'Django', 'PostgreSQL', 'JavaScript', 'AWS'],
    features: [
      'Product and inventory management',
      'Shopping cart and wishlist',
      'Razorpay payment integration',
      'Wallet management',
      'Order cancellation and returns',
      'Coupons and offers',
      'Admin dashboard',
      'Sales reports and PDF invoices',
    ],
    liveUrl: 'https://greennest-plants.shop',
    githubUrl: 'https://github.com/vishnu-raj-placeholder/greennest',
    githubIsPlaceholder: true,
    accent: 'from-emerald-400 via-sky-400 to-blue-500',
  },
  {
    id: 'user-management-system',
    title: 'User Management System',
    subtitle: 'JWT Authentication & Admin CRUD Application',
    featured: false,
    category: 'Full-Stack Auth',
    image: umsPreview,
    imageAlt: 'User Management System JWT authentication and admin CRUD console UI preview',
    shortDescription:
      'A full-stack identity and user administration app powered by React, Redux Toolkit, Django REST Framework, and stateless JWT authentication.',
    longDescription:
      'Built to demonstrate clean separation between client state management and RESTful API security, featuring protected routes, access/refresh token workflows, user profile editing, and full admin CRUD controls.',
    technologies: ['React', 'Redux Toolkit', 'Django REST Framework', 'JWT'],
    features: [
      'Stateless JWT login, registration, and token refresh',
      'Redux Toolkit centralized authentication and user state',
      'User profile management with avatar and account updates',
      'Admin CRUD operations with search and role filtering',
      'Protected client and DRF API routes',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/vishnu-raj-placeholder/user-management-system',
    githubIsPlaceholder: true,
    accent: 'from-blue-500 via-indigo-500 to-purple-500',
  },
  {
    id: 'netflix-clone',
    title: 'Netflix Clone',
    subtitle: 'Responsive Streaming Discovery Web Application',
    featured: false,
    category: 'Frontend / API',
    image: netflixPreview,
    imageAlt: 'Netflix Clone streaming catalog interface preview',
    shortDescription:
      'A responsive Netflix-inspired streaming discovery application integrating React, Firebase authentication, and dynamic TMDB API movie catalogs.',
    longDescription:
      'A sleek media discovery experience featuring dynamic featured banners, categorized horizontal carousels hydrated from the TMDB API, trailer previews, and Firebase-backed authentication.',
    technologies: ['React', 'Firebase', 'TMDB API'],
    features: [
      'Responsive Netflix-inspired dark streaming layout',
      'Dynamic movie & series rows via TMDB API',
      'Firebase user authentication and session handling',
      'Interactive featured showcase and smooth card hover transitions',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/vishnu-raj-placeholder/netflix-clone',
    githubIsPlaceholder: true,
    accent: 'from-rose-500 via-purple-500 to-indigo-500',
  },
];
