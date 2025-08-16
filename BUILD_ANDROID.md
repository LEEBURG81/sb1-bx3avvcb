# Building Android APK - Life Tracker App

This guide will help you build an APK file for the Life Tracker app using Android Studio.

## Prerequisites

1. **Install Android Studio**: Download from [developer.android.com](https://developer.android.com/studio)
2. **Install Java JDK 8 or higher**
3. **Set up Android SDK** (usually done automatically with Android Studio)

## ⚠️ IMPORTANT: Project is Ready for Android Studio

The Android project has been automatically generated and is ready to open in Android Studio. All necessary files have been created and configured.

## Setup Instructions

### 1. The Android Project is Already Set Up

```bash
# The project is already built and synced - you can directly open it in Android Studio
# If you need to rebuild after making changes to the web app:
npm run build && npx cap sync android
```

### 2. Open the Android Project in Android Studio

```bash
# Option 1: Use the npm script
npx cap open android

# Option 2: Open Android Studio manually and select:
# File → Open → Navigate to the 'android' folder in your project
```

**Important**: Open the `android` folder (not the root project folder) in Android Studio.

### 3. Configure Android Studio

1. **Accept SDK licenses** when prompted
2. **Install missing SDK components** if Android Studio suggests any
3. **Wait for Gradle sync** to complete (this may take a few minutes on first run)
4. **Trust the project** when Android Studio asks about Gradle scripts

### 4. Build APK

#### Option A: Using Android Studio GUI
1. In Android Studio, go to **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
2. Wait for the build to complete
3. Click **locate** when the build finishes to find your APK file

#### Option B: Using Command Line
```bash
# Navigate to android directory
cd android

# Build debug APK
./gradlew assembleDebug

# Build release APK (for production)
./gradlew assembleRelease
```

#### Option C: Using NPM Scripts (Recommended)
```bash
# Build debug APK
npm run android:build

# For development with live reload
npm run android:dev
```

### 5. Find Your APK

The APK files will be located at:
- **Debug APK**: `android/app/build/outputs/apk/debug/app-debug.apk`
- **Release APK**: `android/app/build/outputs/apk/release/app-release.apk`

## 🔧 Project Structure

```
android/
├── app/
│   ├── src/main/
│   │   ├── AndroidManifest.xml
│   │   ├── java/com/lifetracker/app/
│   │   └── res/
│   └── build.gradle
├── build.gradle
├── settings.gradle
└── gradle.properties
```

## Development Workflow

### Live Reload Development
```bash
# Run with live reload (requires device/emulator)
npm run android:dev
```

### Regular Development
```bash
# Build and run on device/emulator
npx cap run android
```

### Update App After Changes
```bash
# After making changes to your web app
npm run build
npx cap sync android
```

## 🚀 Quick Commands Reference

```bash
# Build web app and sync to Android
npm run build && npx cap sync android

# Open in Android Studio
npx cap open android

# Run on device with live reload
npx cap run android --livereload --external

# Build APK from command line
cd android && ./gradlew assembleDebug
```

## App Configuration

The app is configured with:
- **App ID**: `com.lifetracker.app`
- **App Name**: Life Tracker
- **Version**: 1.0.0
- **Minimum Android Version**: Android 7.0 (API 24)
- **Target Android Version**: Android 14 (API 34)

## 📱 Permissions Configured

- ✅ Internet access
- ✅ Network state detection
- ✅ Local storage
- ✅ Notifications
- ✅ Camera access (optional)
- ✅ File system access
- ✅ Vibration
- ✅ Hardware acceleration

## Features Enabled

- ✅ Internet access
- ✅ Local storage
- ✅ Notifications
- ✅ Camera access (optional)
- ✅ File system access
- ✅ Network state detection
- ✅ Vibration
- ✅ Hardware acceleration

## 🐛 Common Issues & Solutions

### **Gradle Sync Issues**
```bash
# Clean and rebuild
cd android
./gradlew clean
./gradlew build
```

### **SDK Issues**
- Open Android Studio → Tools → SDK Manager
- Install Android SDK Platform 34 and Build Tools 34.0.0
- Install Android SDK Command-line Tools

### **Java Issues**
- Ensure Java 8+ is installed
- Set JAVA_HOME environment variable
- In Android Studio: File → Project Structure → SDK Location

## Troubleshooting

### Common Issues

1. **Gradle sync failed**
   - Check internet connection
   - Try: File → Invalidate Caches and Restart
   - Run: `cd android && ./gradlew clean`

2. **SDK not found**
   - Open SDK Manager in Android Studio
   - Install Android SDK Platform 34 and Build Tools
   - Ensure ANDROID_HOME is set correctly

3. **Build failed**
   - Clean project: Build → Clean Project
   - Rebuild: Build → Rebuild Project
   - Check for any missing dependencies

4. **App crashes on device**
   - Check device logs in Android Studio Logcat
   - Ensure minimum Android version is met
   - Verify all permissions are granted

### **Performance Issues**
- Enable hardware acceleration (already configured)
- Use release build for better performance
- Test on real device for accurate performance

### **Web App Changes Not Reflecting**
```bash
# Always run this after web app changes
npm run build
npx cap sync android
```

### Performance Tips

1. **Enable hardware acceleration** (already configured)
2. **Use release build** for better performance
3. **Test on real device** for accurate performance

## 🎯 Ready to Build!

Your Android project is fully configured and ready to build. Simply:

1. **Open Android Studio**
2. **Open the `android` folder** from your project
3. **Wait for Gradle sync** to complete
4. **Build → Build Bundle(s) / APK(s) → Build APK(s)**

Your APK will be ready in minutes! 🚀

## Signing APK for Release

For production release, you'll need to sign your APK:

1. **Generate keystore**:
```bash
keytool -genkey -v -keystore my-release-key.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias my-key-alias
```

2. **Configure signing** in `android/app/build.gradle`
3. **Build signed APK** using Android Studio or Gradle

## Distribution

Once you have your APK:
- **Install directly** on Android devices
- **Upload to Google Play Store** (requires signed release APK)
- **Distribute via other channels** (APK files, enterprise distribution)

## App Store Preparation

For Google Play Store:
1. Create developer account
2. Build signed release APK
3. Create store listing
4. Upload APK and complete store requirements

---

**Your Life Tracker app is ready to build for Android! 📱**

The project is fully configured and all files are in place. Just open the `android` folder in Android Studio and build your APK!