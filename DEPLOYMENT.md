# Deployment Guide

## 🚀 Quick Deployment

### 1. Netlify (Recommended - Easiest)

#### **Drag & Drop Method**
1. Build the project:
   ```bash
   npm run build
   ```
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag and drop the `dist` folder
4. Your app will be live instantly with a custom URL

#### **Git Integration Method**
1. Push code to GitHub/GitLab
2. Connect repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy automatically on every push

### 2. Vercel

#### **CLI Method**
1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```
2. Deploy:
   ```bash
   npm run build
   vercel --prod
   ```

#### **Git Integration**
1. Import project from GitHub
2. Vercel auto-detects Vite settings
3. Deploy with one click

### 3. GitHub Pages

1. Build the project:
   ```bash
   npm run build
   ```
2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```
3. Add to package.json scripts:
   ```json
   "deploy": "gh-pages -d dist"
   ```
4. Deploy:
   ```bash
   npm run deploy
   ```
5. Enable GitHub Pages in repository settings

### 4. Firebase Hosting

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```
2. Login and initialize:
   ```bash
   firebase login
   firebase init hosting
   ```
3. Set public directory to `dist`
4. Build and deploy:
   ```bash
   npm run build
   firebase deploy
   ```

## ⚙️ Build Configuration

### **Environment Setup**
No environment variables required - the app runs entirely client-side.

### **Build Process**
```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check

# Linting
npm run lint
npm run lint:fix
```

### **Build Optimization**
- **Code Splitting**: Automatic vendor and icon chunks
- **Minification**: Terser with console removal
- **Asset Optimization**: Optimized file names and sizes
- **CSS Optimization**: Code splitting and minification

## 📱 PWA Configuration

### **Service Worker**
- Automatic caching of app resources
- Offline functionality
- Background sync for notifications

### **Web App Manifest**
- Install to home screen
- App shortcuts
- Fullscreen display
- Theme colors

### **Mobile Optimization**
- Safe area insets support
- Touch-friendly interface
- Responsive design
- Native app feel

## 🔒 Security Considerations

### **HTTPS Requirements**
- **Push Notifications**: Require HTTPS or localhost
- **Service Worker**: Requires secure context
- **PWA Features**: Need HTTPS for full functionality

### **Content Security Policy**
Add to your hosting platform:
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:;">
```

### **Security Headers**
Configure your hosting platform with:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`

## 🌐 Custom Domain Setup

### **Netlify**
1. Go to Domain settings
2. Add custom domain
3. Configure DNS records
4. SSL certificate auto-generated

### **Vercel**
1. Go to Project settings
2. Add domain
3. Configure DNS
4. SSL automatic

### **GitHub Pages**
1. Add CNAME file to repository
2. Configure custom domain in settings
3. Enable HTTPS

## 📊 Performance Optimization

### **Build Analysis**
```bash
npm run build:analyze
```

### **Bundle Size Optimization**
- Vendor chunk separation
- Icon library chunking
- Tree shaking enabled
- Dead code elimination

### **Runtime Performance**
- Service worker caching
- Lazy loading
- Memoized components
- Optimized re-renders

## 🔧 Hosting Platform Specific

### **Netlify Configuration**
Create `netlify.toml`:
```toml
[build]
  publish = "dist"
  command = "npm run build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

### **Vercel Configuration**
Create `vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

### **Apache Configuration**
Create `.htaccess` in dist folder:
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# Enable compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>
```

## 🚨 Troubleshooting

### **Common Deployment Issues**

#### **Build Fails**
- Check Node.js version (18+)
- Clear node_modules and reinstall
- Check for TypeScript errors

#### **App Doesn't Load**
- Verify base URL configuration
- Check for missing assets
- Ensure proper routing setup

#### **Notifications Don't Work**
- Ensure HTTPS deployment
- Check service worker registration
- Verify manifest.json

#### **PWA Features Missing**
- Confirm HTTPS deployment
- Check manifest.json validity
- Verify service worker

### **Performance Issues**
- Enable compression on server
- Configure proper caching headers
- Use CDN for static assets

## 📈 Monitoring

### **Analytics Setup**
Add analytics if needed (privacy-focused):
- Plausible Analytics
- Simple Analytics
- Self-hosted solutions

### **Error Monitoring**
- Built-in error boundary
- Console error logging
- User error reporting

## 🔄 Updates and Maintenance

### **Updating the App**
1. Make changes to code
2. Test locally
3. Build and deploy
4. Service worker handles updates

### **Version Management**
- Update version in package.json
- Tag releases in Git
- Document changes in CHANGELOG.md

## 🌍 Multi-Environment Setup

### **Development**
```bash
npm run dev
```

### **Staging**
```bash
npm run build
npm run preview
```

### **Production**
```bash
npm run build
# Deploy dist folder
```

---

**Your Life Management App is now ready for the world! 🚀**