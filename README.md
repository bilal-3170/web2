# CricketBat Pro Website

A fully functional, responsive cricket bat e-commerce website with modern design and interactive features.

## 📁 Project Structure

```
web2/
├── index.html          # Homepage with hero section, featured products, testimonials
├── products.html       # Complete product catalog with filtering and sorting
├── about.html          # About us page with team and company values
├── contact.html        # Contact page with form, FAQ, and map
├── styles.css          # Complete styling for all pages
├── script.js           # Main JavaScript functionality
├── products.js         # Product page specific JavaScript
└── README.md          # This file
```

## ✨ Features

### Homepage (index.html)
- **Hero Section**: Eye-catching banner with call-to-action buttons
- **Features Grid**: Highlights key selling points (quality, delivery, warranty, support)
- **Featured Products**: Showcase of 6 premium cricket bats with quick view
- **Testimonials**: Customer reviews and ratings
- **Newsletter Subscription**: Email signup form
- **Responsive Navigation**: Mobile-friendly hamburger menu

### Products Page (products.html)
- **12 Cricket Bats**: Complete product catalog
- **Advanced Filtering**: Filter by category, price range
- **Sorting Options**: Sort by price, rating, or featured
- **Quick View Modal**: Product details popup
- **Add to Cart**: Shopping cart functionality

### About Page (about.html)
- **Company Story**: Background and mission
- **Core Values**: 4 key principles with icons
- **Team Section**: Meet the team with photos and bios
- **Statistics**: Company achievements and metrics

### Contact Page (contact.html)
- **Contact Form**: Fully functional submission form
- **Contact Information**: Multiple ways to reach out
- **Interactive Map**: Google Maps integration
- **FAQ Section**: Collapsible questions and answers
- **Social Media Links**: Connect on various platforms

## 🎨 Design Features

- **Modern UI/UX**: Clean, professional design
- **Color Scheme**: Green theme representing cricket and nature
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Scroll animations and transitions
- **Font Awesome Icons**: Professional iconography
- **High-Quality Images**: Unsplash placeholder images

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript**: Interactive functionality
- **Font Awesome 6.0**: Icon library
- **Google Maps**: Location integration

## 🚀 Getting Started

1. **Open the website**:
   - Simply open `index.html` in your web browser
   - No server or build process required!

2. **Navigate the site**:
   - Use the navigation menu to explore different pages
   - Try adding products to cart
   - Fill out the contact form
   - Browse products with filters

## 🛒 Shopping Cart Features

- **Add to Cart**: Click on any product
- **Persistent Storage**: Cart saved in browser localStorage
- **Cart Counter**: Real-time item count in navigation
- **Visual Feedback**: Success notifications when adding items

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🎯 Interactive Elements

1. **Product Quick View**: Click "Quick View" on any product
2. **Add to Cart**: Adds items with notification
3. **Newsletter**: Subscribe with email
4. **Contact Form**: Submit inquiries
5. **FAQ Accordion**: Click questions to expand answers
6. **Mobile Menu**: Hamburger menu for small screens

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📝 Customization Guide

### Change Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #1a472a;
    --secondary-color: #2d7a4e;
    --accent-color: #ffc107;
}
```

### Add More Products
Edit the `allProducts` array in `products.js`:
```javascript
{
    id: 13,
    name: "Your Product Name",
    price: 199.99,
    category: "professional",
    rating: 4.5,
    // ... more properties
}
```

### Modify Contact Info
Update the footer and contact page with your actual:
- Address
- Phone numbers
- Email addresses
- Social media links

## 📧 Form Handling

Currently, forms use client-side JavaScript. To make them functional:
1. Set up a backend (PHP, Node.js, etc.)
2. Replace `handleContactForm()` and `subscribeNewsletter()` functions
3. Add proper form validation and submission

## 🔒 Security Notes

For production use:
- Implement server-side form validation
- Add CSRF protection
- Use HTTPS
- Sanitize user inputs
- Add reCAPTCHA for forms

## 📄 License

This project is created for educational purposes. Feel free to use and modify as needed.

## 👨‍💻 Developer Notes

- All JavaScript is vanilla (no frameworks required)
- CSS uses modern features (Grid, Flexbox, CSS Variables)
- Images are from Unsplash (replace with actual product images)
- LocalStorage used for cart (no database required)

## 🎓 Learning Outcomes

This project demonstrates:
- Semantic HTML structure
- Responsive CSS design
- JavaScript DOM manipulation
- Event handling
- LocalStorage usage
- Form validation
- Animation and transitions
- Grid and Flexbox layouts

---

**Enjoy your cricket bat shopping experience! 🏏**
