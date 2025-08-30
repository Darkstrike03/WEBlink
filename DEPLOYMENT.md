# WebLink Deployment Guide

This guide will help you deploy WebLink to various platforms and hosting services.

## 🚀 Quick Deploy to GitHub Pages

### ⚠️ Important: Homepage Field Management

**For Local Development:**
- Keep the `homepage` field **REMOVED** from `package.json`
- This allows the app to work correctly on `http://localhost:3000`

**For GitHub Pages Deployment:**
- Add this line to `package.json` before deploying:
  ```json
  "homepage": "https://yourusername.github.io/weblink"
  ```

**Step-by-step process:**
1. **Local Development**: Keep `homepage` field removed
2. **Before Deploying**: Add the `homepage` field with your GitHub Pages URL
3. **Deploy**: Run `npm run deploy`
4. **After Deploying**: Remove the `homepage` field again for local development

### 1. Update Homepage URL
Edit `package.json` and add the homepage field to match your GitHub username and repository:

```json
{
  "homepage": "https://yourusername.github.io/weblink"
}
```

### 2. Install Dependencies
```bash
npm install --save-dev gh-pages
```

### 3. Deploy
```bash
npm run deploy
```

### 4. Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** section
4. Select **Source**: `gh-pages` branch
5. Click **Save**

Your app will be available at: `https://yourusername.github.io/weblink`

## 🌐 Deploy to Netlify

### 1. Connect Repository
1. Go to [netlify.com](https://netlify.com)
2. Click **New site from Git**
3. Choose **GitHub** and select your repository

### 2. Build Settings
- **Build command**: `npm run build`
- **Publish directory**: `build`
- **Node version**: `18` (or your preferred version)

### 3. Environment Variables (Optional)
Add these in Netlify dashboard:
```
REACT_APP_APP_NAME=WebLink
REACT_APP_VERSION=1.0.0
REACT_APP_ENVIRONMENT=production
```

### 4. Deploy
Netlify will automatically deploy when you push to your main branch.

## ⚡ Deploy to Vercel

### 1. Import Project
1. Go to [vercel.com](https://vercel.com)
2. Click **New Project**
3. Import your GitHub repository

### 2. Framework Preset
- Select **Create React App**
- Vercel will auto-detect the settings

### 3. Deploy
Click **Deploy** and Vercel will build and deploy automatically.

## 🔧 Manual Deployment

### 1. Build the App
```bash
npm run build
```

### 2. Upload Files
Upload the contents of the `build` folder to your web server.

### 3. Configure Server
Ensure your server serves `index.html` for all routes (SPA routing).

## 📱 PWA Deployment Checklist

### ✅ Service Worker
- [ ] Service worker is registered
- [ ] Offline functionality works
- [ ] Cache strategies are appropriate

### ✅ Manifest
- [ ] App icons are properly sized
- [ ] Theme colors are set
- [ ] Display mode is configured

### ✅ HTTPS
- [ ] Site is served over HTTPS
- [ ] Service worker works correctly
- [ ] PWA install prompt appears

## 🧪 Testing Deployment

### 1. Test PWA Installation
1. Open your deployed app
2. Look for install prompt
3. Test offline functionality
4. Verify service worker registration

### 2. Test Offline Features
1. Disconnect internet
2. Refresh the page
3. Test messaging functionality
4. Verify data persistence

### 3. Test Cross-Platform
1. Test on different browsers
2. Test on mobile devices
3. Test PWA installation on various platforms

## 🔍 Troubleshooting

### Common Issues

#### PWA Not Installing
- Check if HTTPS is enabled
- Verify service worker registration
- Check browser console for errors

#### Offline Not Working
- Verify service worker is active
- Check cache strategies
- Test with browser DevTools

#### Build Errors
- Clear `node_modules` and reinstall
- Check Node.js version compatibility
- Verify all dependencies are installed

#### Routing Issues
- Ensure `homepage` field is set correctly for deployment
- Remove `homepage` field for local development
- Check for double Router wrappers in code

### Debug Commands
```bash
# Check build output
npm run build

# Test build locally
npx serve -s build

# Check for issues
npm audit

# Clear cache
npm run build -- --reset-cache
```

## 📊 Performance Optimization

### 1. Bundle Analysis
```bash
npm install --save-dev webpack-bundle-analyzer
npm run build -- --analyze
```

### 2. Code Splitting
- React.lazy() for route-based splitting
- Dynamic imports for components
- Optimize bundle size

### 3. Caching Strategy
- Implement proper cache headers
- Use service worker for offline caching
- Optimize static assets

## 🔒 Security Considerations

### 1. HTTPS
- Always use HTTPS in production
- Redirect HTTP to HTTPS
- Use secure cookies

### 2. Content Security Policy
Add CSP headers to prevent XSS attacks:
```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'
```

### 3. Environment Variables
- Never commit sensitive data
- Use environment variables for configuration
- Validate all user inputs

## 📈 Monitoring & Analytics

### 1. Performance Monitoring
- Use Lighthouse for PWA scoring
- Monitor Core Web Vitals
- Track offline usage metrics

### 2. Error Tracking
- Implement error boundaries
- Log errors to external service
- Monitor service worker errors

### 3. User Analytics
- Track PWA installations
- Monitor offline vs online usage
- Analyze user engagement

## 🚀 Advanced Deployment

### 1. CDN Integration
- Use Cloudflare, AWS CloudFront, or similar
- Configure caching rules
- Enable compression

### 2. Multiple Environments
- Development: `npm start`
- Staging: `npm run build:staging`
- Production: `npm run build:production`

### 3. Automated Deployment
- GitHub Actions for CI/CD
- Automated testing before deployment
- Rollback strategies

## 📚 Additional Resources

- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)
- [React Deployment](https://create-react-app.dev/docs/deployment/)

---

**Need Help?** Create an issue on GitHub or check the troubleshooting section above.
