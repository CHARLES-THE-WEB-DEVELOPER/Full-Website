# AgriPro Hub - Quick Customization Guide

## 🎨 Quick Customization Tips

### 1. Change Website Name & Logo

**File:** `index.html`, `pages/resources.html`, `pages/contact.html`

```html
<!-- Find and replace -->
<div class="logo">
  <i class="fas fa-leaf"></i>
  <!-- Change icon here -->
  <span>AgriPro Hub</span>
  <!-- Change name here -->
</div>
```

**Available Font Awesome Icons:**

- `fas fa-leaf` - Leaf (current)
- `fas fa-wheat` - Wheat
- `fas fa-tree` - Tree
- `fas fa-sprout` - Sprout
- `fas fa-bug` - Bug

---

### 2. Change Color Theme

**File:** `assets/css/style.css`

Find the `:root` section at the top:

```css
:root {
  --primary-green: #2d5016; /* Change main color */
  --secondary-green: #4caf50; /* Change accent color */
  --accent-green: #90ee90; /* Change light accent */
  --brown: #8b7355; /* Change brown tone */
  --earth-yellow: #d4a574; /* Change earth tone */
  --light-bg: #f8f7f2; /* Change background */
  --text-dark: #2c3e50; /* Change text color */
}
```

**Color Palettes to Try:**

- Blue: `#003366`, `#0066CC`, `#0099FF`
- Red: `#8B0000`, `#DC143C`, `#FF6347`
- Purple: `#4B0082`, `#9370DB`, `#BA55D3`

---

### 3. Update Product Information

**File:** `index.html`

Find the Products Section and modify:

```html
<!-- Product Card Template -->
<div class="product-card">
  <div class="product-image">
    <img src="IMAGE_URL" alt="Product Name" />
    <div class="product-badge">Badge Text</div>
  </div>
  <div class="product-content">
    <h3>Product Name</h3>
    <p>Product Description</p>
    <div class="product-price">Price</div>
    <button class="btn btn-primary btn-small">View Details</button>
  </div>
</div>
```

---

### 4. Add New Articles to Resources Page

**File:** `pages/resources.html`

Add this template in the `.articles-grid`:

```html
<article class="article-card slide-in" data-category="category-name">
  <div class="article-image">
    <img src="IMAGE_URL" alt="Article Title" />
    <span class="category-badge category-name">Badge Text</span>
  </div>
  <div class="article-content">
    <h3>Article Title</h3>
    <p class="article-excerpt">Article description...</p>
    <div class="article-meta">
      <span class="read-time"><i class="fas fa-clock"></i> X min read</span>
      <span class="author">By Author Name</span>
    </div>
    <a href="#" class="read-more"
      >Read Full Article <i class="fas fa-arrow-right"></i
    ></a>
  </div>
</article>
```

**Valid Categories:** `beginner`, `professional`, `technology`, `sustainability`

---

### 5. Update Contact Information

**File:** `pages/contact.html`

Find the Contact Info Section:

```html
<!-- Phone -->
<a href="tel:+1234567890">+1 (234) 567-890</a>

<!-- Email -->
<a href="mailto:info@agriprohub.com">info@agriprohub.com</a>

<!-- Address -->
<p>123 Agricultural Lane<br />Green Valley, GV 12345</p>
```

---

### 6. Modify Hero Section Text

**File:** `index.html`

```html
<h1 class="hero-title fade-in">Growing Tomorrow's Solutions Today</h1>
<p class="hero-subtitle fade-in">
  Empowering Agriculture Through Knowledge & Innovation
</p>
```

---

### 7. Change Footer Content

**Files:** `index.html`, `pages/resources.html`, `pages/contact.html`

Update footer columns:

- Column 1: Logo & Social Links
- Column 2: Quick Links
- Column 3: Contact Info
- Column 4: Newsletter

All follow the same structure across pages.

---

### 8. Add New Navigation Links

**File:** `index.html`

In the header nav-list:

```html
<ul class="nav-list">
  <li><a href="#home">Home</a></li>
  <li><a href="#products">Products</a></li>
  <li><a href="pages/resources.html">Resources</a></li>
  <li><a href="#about">About</a></li>
  <li><a href="pages/contact.html">Contact</a></li>
  <!-- Add new link here -->
  <li><a href="pages/new-page.html">New Page</a></li>
</ul>
```

---

### 9. Replace Placeholder Images

Current images use `via.placeholder.com`. Replace with real images:

**Find:**

```html
src="https://via.placeholder.com/1920x800/2d5016/ffffff?text=Agriculture+Field"
```

**Replace with:**

```html
src="path/to/your/image.jpg"
```

**Recommended Image Sizes:**

- Hero image: 1920x800px
- Product images: 300x200px
- Article images: 400x250px
- About section: 500x400px

---

### 10. Customize Animations

**File:** `assets/css/style.css`

**Change Hero Plant Animation Duration:**

```css
.plant {
  animation: grow 3s ease-in-out infinite; /* Change 3s to desired duration */
}
```

**Change Hover Lift Effect:**

```css
.product-card:hover {
  transform: translateY(-10px); /* Change -10px to more/less */
}
```

---

### 11. Update About Section Statistics

**File:** `index.html`

Find the `.about-stats` section:

```html
<div class="stat">
  <h4>50K+</h4>
  <p>Active Users</p>
</div>
```

---

### 12. Modify Newsletter Form Submission

**File:** `assets/js/script.js`

Current behavior: Shows alert with email. Modify to:

```javascript
const newsletterForm = document.getElementById("newsletterForm");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    // Add your custom logic here
    this.reset();
  });
}
```

---

### 13. Add New FAQ Items

**File:** `pages/contact.html`

Add to `.faq-grid`:

```html
<div class="faq-item">
  <div class="faq-question">
    <h4>Your Question Here?</h4>
    <i class="fas fa-chevron-down"></i>
  </div>
  <div class="faq-answer">
    <p>Your answer here...</p>
  </div>
</div>
```

---

### 14. Change Feature Icons & Text

**File:** `index.html`

Find the `.features-grid` and modify:

```html
<div class="feature-card slide-in">
  <div class="feature-icon">
    <i class="fas fa-book"></i>
    <!-- Change icon -->
  </div>
  <h3>Expert Articles</h3>
  <!-- Change title -->
  <p>Description text...</p>
  <!-- Change description -->
</div>
```

**Popular Icons:**

- `fas fa-book` - Book
- `fas fa-chart-line` - Chart
- `fas fa-cloud-sun` - Weather
- `fas fa-graduation-cap` - Education
- `fas fa-microscope` - Research
- `fas fa-handshake` - Community

---

### 15. Adjust Responsive Breakpoints

**File:** `assets/css/style.css`

Find media queries:

```css
/* Tablet */
@media (max-width: 768px) {
}

/* Mobile */
@media (max-width: 480px) {
}
```

Modify the pixel values for different breakpoints.

---

## 🔍 Finding Elements by Class

### Main Sections

- `.hero` - Hero section
- `.features` - Features section
- `.products` - Products section
- `.about` - About section
- `.footer` - Footer

### Components

- `.container` - Max-width container
- `.btn` - Button styles
- `.section-title` - Section heading
- `.card` - Card component

### Responsive Classes

- No additional classes needed - uses CSS media queries

---

## 🎯 Common Tasks

### Task: Change Button Text

```html
<!-- Before -->
<button class="btn btn-primary">View Details</button>

<!-- After -->
<button class="btn btn-primary">Learn More</button>
```

### Task: Add Social Media Link

```html
<a href="https://facebook.com/yourpage" aria-label="Facebook">
  <i class="fab fa-facebook"></i>
</a>
```

### Task: Hide a Section

```css
.features {
  display: none;
}
```

### Task: Change Font Size

```css
.hero-title {
  font-size: 3rem; /* Change value */
}
```

---

## 📱 Testing Checklist

- [ ] Test on mobile (320px width)
- [ ] Test on tablet (768px width)
- [ ] Test on desktop (1200px width)
- [ ] Test hamburger menu
- [ ] Test all form validation
- [ ] Test search/filter functionality
- [ ] Test FAQ accordion
- [ ] Check all links work
- [ ] Verify images load
- [ ] Test on different browsers

---

## 📞 Need Help?

1. **Check the console** for JavaScript errors (F12)
2. **Inspect elements** to debug CSS (Right-click > Inspect)
3. **Refer to code comments** in HTML, CSS, and JS files
4. **Test in different browsers** for compatibility

---

**Happy Customizing! 🌱**
