/**
 * Pingvory - Master Configuration File
 * Developed by Gondal Studios
 * 
 * Centralized SEO metadata, application details, and download targets.
 */

const PINGVORY_CONFIG = {
  // Production Website Domain (Used for Canonicals, Sitemap & Schema)
  siteUrl: "https://notifox1.vercel.app",

  // Application Information
  appName: "Pingvory",
  developerName: "Gondal Studios",
  category: "Tools",
  version: "1.0.0",
  versionCode: "1",
  apkSize: "Pending",
  androidRequirement: "Android 7.0 and up",
  releaseDate: "Pending",
  lastUpdated: "Pending",
  packageName: "com.gondalstudios.pingvory",

  // Download Target (Supports Google Drive, MediaFire, or self-hosted direct APK)
  downloadUrl: "",

  // Developer Support & Inquiries
  contactEmail: "gondalstudios.official@gmail.com",

  // Visual Assets
  appIconPath: "assets/icons/app-icon.png",
  faviconPath: "assets/icons/favicon.png",
  ogImagePath: "assets/icons/app-icon.png",

  // App Descriptions
  tagline: "Android Notification Saver & Notification History Manager",
  aboutText: "Pingvory helps you keep track of your notifications in one convenient place. View saved notification history, organize notifications by application and revisit supported notifications whenever you need them.",
  
  // Professional SEO Metadata
  seoTitle: "Pingvory – Notification Saver & History for WhatsApp and Android",
  seoDescription: "Save and manage your notification history with Pingvory. Keep track of WhatsApp and other app notifications in one convenient place. Pingvory release is being prepared.",
  keywords: "Pingvory, Notification Saver, Notification History App, WhatsApp Notification Saver, Android Notification History, Notification Manager, Notification Tracker, WhatsApp Notification History, Save WhatsApp Notifications, Social Media Notification History, Deleted Message Notification History, Notification History Android, Notification Saver APK, Free Notification History App, Android Notification Tracker, WhatsApp Notification History App",

  // Optimized Screenshot Metadata with Natural Target Keywords
  screenshots: [
    {
      src: "assets/screenshots/screenshot-1.png",
      alt: "Pingvory Android notification history app timeline showing saved notification log",
      caption: "Consolidated Notification History Timeline"
    },
    {
      src: "assets/screenshots/screenshot-2.png",
      alt: "Pingvory app-wise notification manager filtering WhatsApp and social alerts",
      caption: "App-Wise Notification Organization"
    },
    {
      src: "assets/screenshots/screenshot-3.png",
      alt: "Pingvory WhatsApp notification saver showing captured chat alerts and preview history",
      caption: "Dedicated WhatsApp & Messaging History"
    },
    {
      src: "assets/screenshots/screenshot-4.png",
      alt: "Pingvory date-wise notification tracker with calendar filter for Android notifications",
      caption: "Date-Wise Notification Calendar Filter"
    },
    {
      src: "assets/screenshots/screenshot-5.png",
      alt: "Pingvory notification details view displaying full message preview captured by listener",
      caption: "Detailed Notification Message Reader"
    },
    {
      src: "assets/screenshots/screenshot-6.png",
      alt: "Pingvory background notification listener settings and private on-device storage options",
      caption: "Private On-Device Notification Storage Settings"
    }
  ]
};

// Expose globally for browser runtime and Node export
if (typeof module !== "undefined" && module.exports) {
  module.exports = PINGVORY_CONFIG;
} else {
  window.PINGVORY_CONFIG = PINGVORY_CONFIG;
}