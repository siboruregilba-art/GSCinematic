# GSCinematic

## 📸 Professional Photography & Videography Website

A modern, responsive website for GSCinematic, a professional photography and videography service. This project showcases our portfolio, pricing plans, and provides an easy way for clients to book our services and get in touch.

---

## 🌟 Features

### ✨ Core Functionality
- **Responsive Design**: Fully responsive website that works seamlessly on desktop, tablet, and mobile devices
- **Navigation Menu**: Easy-to-navigate menu with smooth scrolling to different sections
- **Hero Section**: Eye-catching landing section with call-to-action button
- **Service Descriptions**: Detailed information about photography and videography services
- **Pricing Plans**: Three-tier pricing structure with featured package highlight
  - Photography Only ($500)
  - Photography + Video ($1,200) - Popular
  - Full Cinema Package ($2,500)

### 📋 Forms & Interactions
- **Contact Form**: Easy way for visitors to send messages with validation
- **Booking Form**: Dedicated booking form with service type selection and date picker
- **Form Validation**: Client-side validation for all form inputs
- **Success/Error Messages**: User feedback on form submissions
- **Smooth Animations**: Hover effects and scroll animations throughout

### 🎨 Design Features
- **Blue Color Palette**: Professional blue gradient theme
  - Primary Blue (#0066cc)
  - Dark Blue (#004a99)
  - Sky Blue (#0099ff)
  - Light Blue (#e6f0ff)
  - Accent Blue (#00ccff)
- **Custom Logo**: SVG camera/video logo with GSCinematic branding
- **Modern Typography**: Clean, readable fonts with proper hierarchy
- **Shadow Effects**: Subtle shadows for depth and visual interest
- **Gradient Backgrounds**: Modern gradient effects on navbar, hero, and footer

### 🔗 Navigation Sections
1. **Home** - Hero section with main call-to-action
2. **About** - Business description and service features
3. **Pricing** - Detailed pricing plans with features list
4. **Book Us** - Booking form for scheduling services
5. **Contact** - Contact information and inquiry form

### 📞 Footer
- Quick links to all sections
- Legal links (Privacy Policy, Terms of Service, Contact Us)
- Copyright notice: "© GSCinematic 2026. All rights reserved."
- Business description

---

## 📁 Project Structure

```
GSCinematic/
├── index.html          # Main HTML file with all sections
├── style.css           # CSS styling and responsive design
├── script.js           # JavaScript for form handling and interactions
├── README.md           # Project documentation
├── .gitignore          # Git ignore file
└── instructions.txt    # Setup instructions
```

### File Descriptions

#### `index.html` (Main HTML Document)
- Complete HTML structure for the website
- Includes navigation, hero section, about, pricing, booking, contact, and footer
- References to CSS and JavaScript files
- Meta tags for responsiveness and SEO

#### `style.css` (Styling)
- **900+ lines** of comprehensive CSS
- Blue color palette with CSS variables
- Mobile-first responsive design
- Animations and transitions
- Media queries for different screen sizes
- Component-based styling approach

#### `script.js` (JavaScript Functionality)
- Contact form validation and submission handling
- Booking form handling
- Email validation with regex
- Success and error message display
- Smooth navigation with active link highlighting
- Dynamic nav link updates on scroll
- Form field focus effects
- Book now button functionality

---

## 🚀 Quick Start

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor (VS Code, Sublime Text, etc.) - optional for modifications
- No build tools or dependencies required (vanilla HTML, CSS, JavaScript)

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/siboruregilba-art/GSCinematic.git
   cd GSCinematic
   ```

2. **Open the Website**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Python 2
     python -m SimpleHTTPServer 8000
     
     # Using Node.js
     npx http-server
     ```
   - Then visit `http://localhost:8000` in your browser

---

## 📖 How to Use

### For Visitors
1. **Navigate** through sections using the menu or scroll
2. **View Pricing** to see available packages
3. **Book a Session** using the booking form
4. **Contact Us** for inquiries or custom requests
5. **Learn About** our services and expertise

### For Developers/Customization

#### Modifying Colors
Edit the CSS variables in `style.css`:
```css
:root {
    --primary-blue: #0066cc;
    --dark-blue: #004a99;
    /* ... other colors ... */
}
```

#### Adding New Sections
1. Add new `<section>` in `index.html`
2. Add CSS styling in `style.css`
3. Add navigation link if needed

#### Customizing Content
- **Business Name**: Replace "GSCinematic" throughout the files
- **Contact Info**: Update email and phone in contact section
- **Pricing**: Modify prices and features in pricing cards
- **Logo**: Replace SVG in navbar with your custom logo

#### Form Integration
Currently, forms show success/error messages locally. To integrate with a backend:
1. Update `submitContactForm()` function in `script.js`
2. Point to your API endpoint
3. Handle server responses accordingly

---

## 🎯 Sections Overview

### Hero Section
- Large background with gradient
- Main headline: "Capture Your Moments"
- Subheading: "Professional Photography & Videography Services"
- Call-to-action button linking to contact form

### About Section
- Business description highlighting 10+ years of experience
- Three feature cards:
  - Professional Photography
  - Videography
  - Creative Editing

### Pricing Section
- Three pricing tiers with detailed features
- Popular package highlighted with badge and scale effect
- Features listed for each package
- Book Now buttons for each plan

### Booking Section
- Form with fields for:
  - Name, Email, Phone
  - Date selection
  - Service type dropdown
  - Event/project description
- Form validation and submission handling

### Contact Section
- Contact information (email, phone, location, hours)
- Contact form for inquiries
- Validation and feedback messages

### Footer
- Company information
- Quick links
- Legal links (Privacy, Terms, Contact)
- Copyright notice

---

## 💻 Technology Stack

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with gradients, animations, and flexbox/grid
- **JavaScript (Vanilla)**: No frameworks or dependencies
- **Responsive Design**: Mobile-first approach
- **SVG**: Custom logo graphics

---

## 📱 Browser Compatibility

- ✅ Chrome/Chromium (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🎨 Customization Guide

### Change Company Information
Update these files:
1. `index.html` - Change "GSCinematic" and contact details
2. `style.css` - Update colors if needed
3. `script.js` - No changes needed for basic customization

### Add Custom Logo
Replace the SVG in the navbar:
```html
<!-- Find this in index.html navbar -->
<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Replace SVG content with your logo -->
</svg>
```

### Update Social Media Links
Add to footer section in `index.html`:
```html
<div class="social-links">
    <a href="https://instagram.com/gscinematic">Instagram</a>
    <a href="https://facebook.com/gscinematic">Facebook</a>
</div>
```

### Modify Form Fields
In `index.html`, edit the booking form to add/remove fields as needed.

---

## 📧 Contact Integration

To integrate with a real email service:

1. **Option 1: Node.js/Express Backend**
   - Create a backend API
   - Update `script.js` to send form data to your API
   - Use `nodemailer` or similar service

2. **Option 2: Third-party Service**
   - Use Formspree, EmailJS, or similar
   - Update form submission in `script.js`

3. **Option 3: Services like Netlify Forms**
   - Add `netlify` attribute to forms
   - Deploy on Netlify for automatic email handling

---

## 📋 Feature Ideas for Future Development

- [ ] Image gallery/portfolio showcase
- [ ] Client testimonials/reviews section
- [ ] Blog for photography tips
- [ ] Instagram feed integration
- [ ] Video background on hero section
- [ ] Before/after image slider
- [ ] Team members showcase
- [ ] FAQ section
- [ ] Newsletter signup
- [ ] Payment integration for instant booking
- [ ] Admin dashboard for managing bookings
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] SEO optimization improvements

---

## 🔒 Privacy & Security

- No personal data is stored locally
- All form submissions are currently handled client-side
- When integrating backend: ensure proper data encryption and privacy compliance
- Consider GDPR and privacy policy requirements
- Implement proper authentication for any admin features

---

## 📄 License

This project is licensed under the MIT License - feel free to use, modify, and distribute as needed.

---

## 👤 Author & Contact

**GSCinematic**
- 📧 Email: hello@gscinematic.com
- 📱 Phone: (555) 123-4567
- 📍 Location: New York, NY
- ⏰ Hours: Mon-Fri, 9AM-6PM EST

---

## 🙏 Credits

- Design & Development: GSCinematic Team
- Icons & Graphics: Custom SVG creation
- Fonts: System fonts (Segoe UI, Tahoma, Geneva, Verdana)

---

## 📝 Version History

### v1.0 (Initial Release - 2026-07-08)
- ✅ Complete website structure
- ✅ Responsive design
- ✅ Contact and booking forms
- ✅ Pricing display
- ✅ Professional styling with blue palette
- ✅ Mobile optimization
- ✅ Form validation

---

## 🐛 Known Issues & Troubleshooting

### Issue: Forms don't send emails
**Solution**: Implement backend integration (see Contact Integration section)

### Issue: Styling looks off
**Solution**: Clear browser cache (Ctrl+Shift+Delete) and reload

### Issue: Mobile menu not working
**Solution**: Mobile menu ready for hamburger implementation - currently all nav items visible

### Issue: Responsive design not working
**Solution**: Ensure viewport meta tag is in `<head>` and clear CSS cache

---

## 🤝 Contributing

To contribute to this project:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 📚 Additional Resources

- [MDN Web Docs - HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [MDN Web Docs - CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [MDN Web Docs - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [CSS Tricks - Responsive Design](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [Web Accessibility Guidelines](https://www.w3.org/WAI/fundamentals/)

---

## 📞 Support

For issues, questions, or feature requests, please contact:
- Email: support@gscinematic.com
- Create an issue on GitHub: [GSCinematic Repository](https://github.com/siboruregilba-art/GSCinematic)

---

**Last Updated**: July 8, 2026  
**Website Version**: 1.0  
**Status**: Production Ready ✅
