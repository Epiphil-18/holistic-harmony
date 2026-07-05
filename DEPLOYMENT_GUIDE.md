# Holistic Harmony - iOS & Android Preview Deployment Guide

## 🚀 Quick Start - Test on Your Device

### For iPhone (iOS)
1. **Install Expo Go** from the App Store
2. **Scan the QR code** below with your camera or Expo Go app
3. **Wait for the app to load** (first load takes 30-60 seconds)
4. **Enjoy Holistic Harmony!**

### For Android
1. **Install Expo Go** from Google Play Store
2. **Open Expo Go** and tap "Scan QR Code"
3. **Point your camera at the QR code** below
4. **Wait for the app to load**
5. **Start using Holistic Harmony!**

---

## 📱 QR Code for Expo Go

Scan this QR code with your device to launch the preview:

```
exps://8081-iode57vf216s12ke57e2g-c511fefa.us1.manus.computer
```

**QR Code Image:** See `expo-qr-code.png` in this directory

---

## 🔧 Technical Details

**Current Stack:**
- **Expo SDK:** 56 (Latest)
- **React Native:** 0.86
- **React:** 19.2.7
- **Platform Support:** iOS 13+, Android 8+

**Features Available:**
- ✅ Room scanning with image upload
- ✅ AI-powered Feng Shui analysis
- ✅ Interactive AR Guide with Bagua Map
- ✅ 360° panorama viewer
- ✅ Step-by-step guidance recommendations
- ✅ Chi score calculation
- ✅ Dark/Light mode support

---

## 📊 What You Can Test

### 1. **Home Screen**
- View welcome message
- Navigate to scan screen
- Check dark/light mode toggle

### 2. **Room Scanning**
- Upload a room photo
- Select room type (Living, Bedroom, Kitchen, Office, Other)
- Choose intention (Calm, Focus, Abundance, Connection)
- Analyze room with AI

### 3. **AR Guide**
- View detected elements in room
- Toggle Bagua Map overlay (☯ button)
- View 360° panorama mode
- Explore interactive markers

### 4. **Guidance Player**
- Read personalized recommendations
- Check Chi score
- Navigate through step-by-step guidance
- Review Feng Shui principles

---

## 🌐 Web Version (Alternative)

If you prefer to test in a web browser:
- **URL:** https://8081-iode57vf216s12ke57e2g-c511fefa.us1.manus.computer
- **Supported Browsers:** Chrome, Safari, Firefox, Edge
- **Features:** Same as mobile app

---

## ⚙️ Troubleshooting

### App Won't Load
- **Solution:** Check your internet connection
- **Alternative:** Refresh the QR code and try again
- **Note:** First load may take 30-60 seconds

### Slow Performance
- **Solution:** Close other apps to free up memory
- **Note:** Preview mode is slower than native apps
- **Tip:** Use WiFi for faster loading

### Camera/Photo Upload Not Working
- **Solution:** Grant camera and photo library permissions when prompted
- **iOS:** Settings → Holistic Harmony → Camera/Photos
- **Android:** Settings → Apps → Holistic Harmony → Permissions

### Dark Mode Issues
- **Solution:** Toggle dark mode in the app settings
- **Note:** Dark mode automatically follows system settings

---

## 📈 Performance Notes

**Expected Performance:**
- Initial load: 30-60 seconds
- Subsequent loads: 5-10 seconds
- Room analysis: 15-30 seconds (depends on image size)
- Smooth 60 FPS animations on modern devices

**Recommended Devices:**
- **iPhone:** iPhone 12 or newer (recommended), iPhone 11+ (supported)
- **Android:** Snapdragon 855 or newer (recommended), Snapdragon 800+ (supported)

---

## 🔐 Privacy & Security

- ✅ All data is processed locally on your device
- ✅ No personal data is stored or transmitted
- ✅ Room photos are analyzed by AI but not saved
- ✅ Your privacy is protected

---

## 📝 Feedback & Bug Reports

Found an issue? Here's how to report it:

1. **Note the issue** - What were you doing when it happened?
2. **Device info** - What device and OS version?
3. **Screenshot** - If possible, capture the error
4. **Contact** - Send feedback through the app or email

---

## 🎯 Next Steps

After testing the preview:

1. **Provide Feedback** - Let us know what you think!
2. **Report Issues** - Help us improve the app
3. **Request Features** - Suggest new functionality
4. **Share Your Experience** - Tell others about Holistic Harmony

---

## 📦 Building for Production

To build native apps for iOS and Android:

```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android

# Build for both
eas build
```

Learn more: https://docs.expo.dev/build/introduction/

---

**Version:** 1.0.0  
**Last Updated:** June 24, 2026  
**Expo SDK:** 56  
**Status:** ✅ Ready for Testing
