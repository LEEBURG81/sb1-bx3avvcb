# 📱 Build APK Guide - Life Tracker App

## 🚀 Quick Start (Recommended)

The easiest way to build your APK is using Android Studio:

### **Step 1: Build the Web App**
```bash
npm run build
```

### **Step 2: Sync with Android**
```bash
npx cap sync android
```

### **Step 3: Open in Android Studio**
```bash
npx cap open android
```

### **Step 4: Build APK in Android Studio**
1. In Android Studio: **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
2. Wait for build to complete
3. Click **locate** to find your APK file

**APK Location**: `android/app/build/outputs/apk/debug/app-debug.apk`

---

## 🛠️ Alternative: Command Line Build

If you prefer command line:

```bash
# Build web app
npm run build

# Sync to Android
npx cap sync android

# Build APK via Gradle
cd android
./gradlew assembleDebug

# For release APK (production)
./gradlew assembleRelease
```

---

## 📋 Prerequisites Checklist

Before building, ensure you have:

- ✅ **Android Studio** installed
- ✅ **Java JDK 8+** installed
- ✅ **Android SDK** configured
- ✅ **Node.js 18+** installed

---

## 🔧 Troubleshooting

### **Build Fails?**
```bash
# Clean and rebuild
cd android
./gradlew clean
./gradlew build
```

### **SDK Issues?**
- Open Android Studio → Tools → SDK Manager
- Install Android SDK Platform 34 and Build Tools 34.0.0

### **Permission Issues?**
```bash
# Make gradlew executable
chmod +x android/gradlew
```

---

## 📱 APK Installation

Once built, you can:
1. **Install directly** on Android devices via USB debugging
2. **Share APK file** for manual installation
3. **Upload to Google Play Store** (requires signed release APK)

---

## 🎯 Ready to Build!

Your project is fully configured for Android. Just run the commands above and you'll have your APK ready in minutes! 🚀