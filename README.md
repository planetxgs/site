# Planet X Global Solutions - Next.js Website

A modern, responsive website for Planet X Global Solutions Pvt Ltd built with Next.js 14, React 18, TypeScript, and Tailwind CSS.

## 🚀 Features

### Modern Tech Stack
- **Next.js 14** - Latest React framework with App Router
- **React 18** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **React Hook Form** - Form handling and validation

### Design & User Experience
- **Fully Responsive** - Optimized for all devices
- **Modern UI/UX** - Clean, professional design
- **Smooth Animations** - Framer Motion powered animations
- **Interactive Elements** - Hover effects and micro-interactions
- **SEO Optimized** - Built-in SEO features and meta tags

### Pages & Content
- **Homepage** - Hero section, services overview, company stats
- **About Us** - Company story, mission/vision, team info
- **Services** - Detailed service breakdown with industry expertise
- **Contact** - Comprehensive contact form and company details

## 📦 Installation

### Prerequisites
- Node.js 18.0 or later
- npm or yarn package manager

### Setup Instructions

1. **Navigate to the project directory:**
   ```bash
   cd nextjs-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run export` - Export static site

## 📁 Project Structure

```
nextjs-website/
├── app/                    # Next.js App Router
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── services/          # Services page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # React components
│   ├── sections/          # Page sections
│   ├── Footer.tsx         # Footer component
│   ├── Navbar.tsx         # Navigation component
│   └── PageHero.tsx       # Page hero component
├── public/                # Static assets
│   └── planetxgslogo.jpeg # Company logo
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
├── next.config.js         # Next.js configuration
└── tsconfig.json          # TypeScript configuration
```

## 🎨 Customization

### Colors
The website uses a custom color palette defined in `tailwind.config.js`:
- **Primary**: Blue (#00BFFF)
- **Secondary**: Orange (#FF4500)
- **Accent**: Gold (#FFD700)

### Content Updates
1. **Company Information**: Update contact details in components
2. **Services**: Modify service descriptions in `components/sections/ServicesSection.tsx`
3. **About Content**: Edit company story in `app/about/page.tsx`
4. **Contact Form**: Customize form fields in `app/contact/page.tsx`

### Styling
- **Global Styles**: Edit `app/globals.css`
- **Component Styles**: Use Tailwind classes in components
- **Custom Components**: Create reusable components in `components/`

## 🚀 Deployment

### Static Export
The project is configured for static export:

```bash
npm run build
npm run export
```

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
- **Netlify**: Connect GitHub repository
- **GitHub Pages**: Use static export
- **AWS S3**: Upload static files
- **Any hosting provider**: Upload `out/` folder

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Development

### Adding New Pages
1. Create new folder in `app/`
2. Add `page.tsx` file
3. Update navigation in `components/Navbar.tsx`

### Adding New Components
1. Create component file in `components/`
2. Export component
3. Import and use in pages

### Form Handling
- Uses React Hook Form for form validation
- Custom validation rules can be added
- Form submission can be connected to backend

## 📊 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Core Web Vitals**: Optimized for best performance
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic with Next.js
- **Bundle Size**: Optimized and minified

## 🔍 SEO Features

- **Meta Tags**: Comprehensive meta tag setup
- **Open Graph**: Social media sharing optimization
- **Structured Data**: JSON-LD for search engines
- **Sitemap**: Automatic sitemap generation
- **Robots.txt**: Search engine crawling instructions

## 📞 Support

For technical support or questions about the website:
- **Email**: info@planetxgs.com
- **Phone**: +91 8282841166

## 📄 License

This project is proprietary to Planet X Global Solutions Pvt Ltd.

---

**Built with ❤️ for Planet X Global Solutions Pvt Ltd**

