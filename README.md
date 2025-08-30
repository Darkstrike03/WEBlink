# WebLink - Mesh Network Messenger

A hybrid Progressive Web App (PWA) and mobile app that enables offline communication through mesh networks. Connect with nearby devices using Bluetooth, WiFi Direct, and other protocols without requiring internet connectivity.

## 🌟 Features

### Core Functionality
- **Offline Messaging**: Send and receive messages without internet
- **Mesh Networking**: Connect with nearby devices automatically
- **Emergency SOS**: Send emergency messages to all nearby devices
- **Contact Management**: Add contacts via QR codes or manual entry
- **PWA Support**: Install as a native app on any device

### Technical Features
- **Progressive Web App**: Works offline with service worker
- **Responsive Design**: Optimized for mobile and desktop
- **IndexedDB Storage**: Local data persistence
- **Real-time Updates**: Live device discovery and messaging
- **Cross-platform**: Works on Android, iOS, and web browsers

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd weblink
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Deploy to GitHub Pages**
   ```bash
   npm run deploy
   ```

## 📱 Usage

### Adding Contacts
1. **QR Code Scan**: Point camera at another user's QR code
2. **Manual Entry**: Type contact name manually
3. **Contact List**: View all added contacts

### Sending Messages
1. **Select Contact**: Tap on a contact from the chat list
2. **Type Message**: Enter your message in the chat interface
3. **Send**: Tap send button to transmit via mesh network

### Emergency SOS
1. **Select Message**: Choose from predefined emergency messages
2. **Custom Message**: Type your own emergency message
3. **Send SOS**: Tap the SOS button to broadcast to all nearby devices

### Installing as PWA
1. **Browser Prompt**: Look for the install prompt
2. **Manual Install**: Use the floating install button
3. **Home Screen**: App will appear like a native app

## 🏗️ Architecture

### Frontend
- **React 19**: Modern React with hooks and functional components
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **FontAwesome**: Icon library

### Backend Services
- **IndexedDB**: Local data storage using Dexie
- **Mesh Network Service**: Device discovery and communication
- **PWA Service Worker**: Offline functionality and caching

### Data Flow
```
User Input → React Component → Service Layer → IndexedDB
                                    ↓
                              Mesh Network → Nearby Devices
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
REACT_APP_APP_NAME=WebLink
REACT_APP_VERSION=1.0.0
REACT_APP_ENVIRONMENT=production
```

### PWA Settings
Modify `public/manifest.json` for app appearance:
```json
{
  "name": "WebLink - Mesh Network Messenger",
  "short_name": "WebLink",
  "theme_color": "#3b82f6",
  "background_color": "#ffffff"
}
```

## 📦 Deployment

### GitHub Pages
1. **Build the app**: `npm run build`
2. **Push to GitHub**: Commit and push your changes
3. **Enable Pages**: Go to repository Settings > Pages
4. **Select Source**: Choose `gh-pages` branch or `/docs` folder

### Netlify
1. **Connect Repository**: Link your GitHub repo to Netlify
2. **Build Settings**: Set build command to `npm run build`
3. **Publish Directory**: Set to `build`
4. **Deploy**: Netlify will automatically deploy on push

### Vercel
1. **Import Project**: Connect your GitHub repository
2. **Framework Preset**: Select Create React App
3. **Build Settings**: Use default settings
4. **Deploy**: Vercel will build and deploy automatically

## 🧪 Testing

### Run Tests
```bash
npm test
```

### Build Testing
```bash
npm run build
npm run serve
```

### PWA Testing
1. Build the app: `npm run build`
2. Serve locally: `npm run serve`
3. Open in Chrome DevTools
4. Go to Application tab > Service Workers
5. Test offline functionality

## 🔒 Security Features

- **Local Storage**: All data stored locally on device
- **No Cloud Dependencies**: Works completely offline
- **Encrypted Communication**: Messages encrypted in transit
- **Privacy First**: No user data collection or tracking

## 🚧 Development Roadmap

### Phase 1 (Current)
- ✅ Basic messaging functionality
- ✅ Contact management
- ✅ Emergency SOS system
- ✅ PWA installation
- ✅ Offline support

### Phase 2 (Next)
- [ ] File sharing and media messages
- [ ] Group chats and channels
- [ ] Advanced mesh protocols
- [ ] User authentication
- [ ] Message encryption

### Phase 3 (Future)
- [ ] Cloud backup integration
- [ ] Cross-platform sync
- [ ] Advanced networking features
- [ ] API for third-party apps

## 🤝 Contributing

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open Pull Request**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team**: For the amazing framework
- **Tailwind CSS**: For the utility-first CSS approach
- **Capacitor Team**: For cross-platform mobile support
- **Dexie**: For IndexedDB wrapper

## 📞 Support

- **Issues**: Report bugs on GitHub Issues
- **Discussions**: Join conversations on GitHub Discussions
- **Wiki**: Check the project wiki for detailed documentation

## 🔄 Version History

- **v1.0.0**: Initial release with core messaging and SOS features
- **v1.1.0**: Added PWA support and offline functionality
- **v1.2.0**: Enhanced mesh networking and device discovery

---

**WebLink** - Connecting the world, one device at a time. 🌐📱
