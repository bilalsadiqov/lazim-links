"use client";

import { Analytics } from "@vercel/analytics/next"
import Image from "next/image";
import Link from "next/link";

// ============================================
// STYLE CONFIGURATION - Easy to edit values
// ============================================

const styles = {
  // Colors
  colors: {
    customer: {
      headerBackground: "linear-gradient(180deg, #e8dcc8 0%, #f0e8dc 100%)",
      titleColor: "#0062F4",
      logoBackground: "#EDE1D1",
    },
    business: {
      headerBackground: "#DD4459",
      titleColor: "#012169",
      logoBackground: "#DD4459",
    },
    background: "#f8f8f8",
    white: "#ffffff",
    textPrimary: "#1f2937",
    textSecondary: "#6b7280",
    textMuted: "#9ca3af",
    linkHover: "#1a3a5c",
    websiteIcon: "#1a3a5c",
  },

  // Spacing
  spacing: {
    headerPaddingTop: 40,
    headerPaddingBottom: 64,
    contentPaddingX: 24,
    contentPaddingY: 20,
    titlePaddingTop: 20,
    titlePaddingBottom: 23,
    titleMarginBottom: 32,
    gapBetweenSections: 20,
    gapBetweenButtons: 20,
    socialLinksMarginTop: 0,
    socialLinksGap: 24,
    switchLinkMarginTop: 0,
    footerPaddingBottom: 24,
    footerPaddingTop: 8,
  },

  // Sizes
  sizes: {
    logoContainer: { width: 112, height: 112 },
    logoContainerMd: { width: 128, height: 128 },
    logoImage: { width: 96, height: 96 },
    logoImageMd: { width: 112, height: 112 },
    storeButtonsMaxWidth: 320,
    storeButtonsHeight: 200,
    storeIcon: { width: 48, height: 48 },
    socialIcon: { width: 44, height: 44 },
    socialIconInner: { width: 36, height: 36 },
  },

  // Typography
  typography: {
    titleSize: "2rem",
    titleSizeMd: "1.875rem",
    titleWeight: 700,
    buttonTextSize: "1.125rem",
    buttonTextWeight: 600,
    linkTextSize: "0.875rem",
    footerTextSize: "0.75rem",
  },

  // Border Radius
  borderRadius: {
    logo: "9999px",
    button: "1rem",
    storeIcon: 10,
  },

  // Shadows
  shadows: {
    logo: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    button: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    buttonHover: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
  },

  // Transitions
  transitions: {
    default: "all 0.3s ease",
    fast: "all 0.2s ease",
  },
};

// ============================================
// COMPONENT
// ============================================

interface AppLandingPageProps {
  variant: "customer" | "business";
  appStoreUrl: string;
  playStoreUrl: string;
  instagramUrl: string;
  facebookUrl?: string;
  websiteUrl: string;
}

export default function AppLandingPage({
  variant,
  appStoreUrl,
  playStoreUrl,
  instagramUrl,
  websiteUrl,
}: AppLandingPageProps) {
  const isCustomer = variant === "customer";
  const variantColors = isCustomer ? styles.colors.customer : styles.colors.business;

  return (
    <div style={pageStyles.container}>
      {/* Header with Logo */}
      <header style={{ ...pageStyles.header, background: variantColors.headerBackground }}>
        <div className="animate-scale-in opacity-0 delay-100" style={pageStyles.logoWrapper}>
          <div style={{ ...pageStyles.logoContainer, backgroundColor: variantColors.logoBackground }}>
            <Image
              src={isCustomer ? "/logo1.svg" : "/logo2.svg"}
              alt="Lazım Logo"
              width={128}
              height={128}
              style={pageStyles.logoImage}
              priority
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={pageStyles.main}>
        {/* Title */}
        <h1
          className="page-title animate-fade-in-up opacity-0 delay-200"
          style={{ ...pageStyles.title, color: variantColors.titleColor }}
        >
          {isCustomer ? (
            <>
              Xidmətləri sizə
              <br />
              gətirdik !
            </>
          ) : (
            "İndi bizə qoşul !"
          )}
        </h1>

        {/* Store Buttons */}
        <div className="animate-fade-in-up opacity-0 delay-300" style={pageStyles.storeButtonsContainer}>
          {/* App Store Button */}
          <a
            href={appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={pageStyles.storeButton}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = styles.shadows.buttonHover;
              e.currentTarget.style.transform = "scale(1.02)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = styles.shadows.button;
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            <div style={pageStyles.storeIconContainer}>
              <svg viewBox="0 0 48 48" style={{ width: "100%", height: "100%" }}>
                <rect width="48" height="48" rx={styles.borderRadius.storeIcon} fill="#0D7CF2" />
                <path
                  d="M24.4 14.6c.7-1.3 1.9-2.3 3.2-2.9-.1 1.4-.5 2.6-1.3 3.6-.8 1-2 1.8-3.2 1.7.1-1.3.6-2.4 1.3-2.4zm4.9 3.9c-1.8.1-3.3 1-4.2 1s-2.2-.9-3.6-.9c-1.9 0-3.6 1.1-4.5 2.7-1.9 3.3-.5 8.2 1.4 10.9.9 1.3 2 2.8 3.5 2.7 1.4-.1 1.9-.9 3.6-.9s2.1.9 3.6.9 2.4-1.3 3.3-2.6c.7-1 1.2-2.1 1.5-3.3-1.8-.7-3-2.5-3-4.6 0-1.8.9-3.4 2.4-4.3-1-.9-2.4-1.6-4-1.6z"
                  fill="white"
                />
              </svg>
            </div>
            <span style={pageStyles.storeButtonText}>App Store</span>
          </a>

          {/* Play Store Button */}
          <a
            href={playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={pageStyles.storeButton}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = styles.shadows.buttonHover;
              e.currentTarget.style.transform = "scale(1.02)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = styles.shadows.button;
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            <div style={pageStyles.storeIconContainer}>
              <svg viewBox="0 0 48 48" style={{ width: "100%", height: "100%" }}>
                <rect width="48" height="48" rx={styles.borderRadius.storeIcon} fill="white" stroke="#e5e7eb" strokeWidth="1" />
                <path d="M14 10.5v27l13.5-13.5L14 10.5z" fill="#4285F4" />
                <path d="M14 10.5l13.5 13.5 6-6-15-10.5a2.5 2.5 0 00-4.5 3z" fill="#EA4335" />
                <path d="M14 37.5l15-10.5-6-6L14 34.5v3z" fill="#34A853" />
                <path d="M33.5 17l-6 6 6 6 3.5-2.5a2.5 2.5 0 000-4.2L33.5 17z" fill="#FBBC05" />
              </svg>
            </div>
            <span style={pageStyles.storeButtonText}>Play Store</span>
          </a>
        </div>

        {/* Contact Information */}
        <div className="animate-fade-in-up opacity-0 delay-350" style={pageStyles.contactSection}>
          {/* Phone */}
          <a href="tel:+994505977067" style={pageStyles.contactItem}>
            <div style={pageStyles.contactIcon}>
              <svg viewBox="0 0 24 24" fill="none" style={{ width: 20, height: 20 }}>
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span style={pageStyles.contactText}>+994 50 597 70 67</span>
          </a>

          {/* Email */}
          <a href="mailto:info@lazimservice.com" style={pageStyles.contactItem}>
            <div style={pageStyles.contactIcon}>
              <svg viewBox="0 0 24 24" fill="none" style={{ width: 20, height: 20 }}>
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span style={pageStyles.contactText}>info@lazimservice.com</span>
          </a>
        </div>

        {/* Social Media Links */}
        <div className="animate-fade-in-up opacity-0 delay-400" style={pageStyles.socialLinks}>
          {/* Instagram */}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={pageStyles.socialButton}
            aria-label="Instagram"
          >
            <svg viewBox="0 0 48 48" style={pageStyles.socialIconSvg}>
              <defs>
                <linearGradient id="instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFDC80" />
                  <stop offset="25%" stopColor="#F77737" />
                  <stop offset="50%" stopColor="#E1306C" />
                  <stop offset="75%" stopColor="#C13584" />
                  <stop offset="100%" stopColor="#833AB4" />
                </linearGradient>
              </defs>
              <rect width="48" height="48" rx="12" fill="url(#instagram-gradient)" />
              <rect x="12" y="12" width="24" height="24" rx="6" stroke="white" strokeWidth="2.5" fill="none" />
              <circle cx="24" cy="24" r="6" stroke="white" strokeWidth="2.5" fill="none" />
              <circle cx="32" cy="16" r="2" fill="white" />
            </svg>
          </a>

          {/* Website */}
          <a
            href={`https://${websiteUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            style={pageStyles.socialButton}
            aria-label="Website"
          >
            <svg viewBox="0 0 48 48" style={pageStyles.socialIconSvg}>
              <circle cx="24" cy="24" r="22" fill={styles.colors.websiteIcon} />
              <circle cx="24" cy="24" r="14" stroke="white" strokeWidth="2" fill="none" />
              <ellipse cx="24" cy="24" rx="6" ry="14" stroke="white" strokeWidth="2" fill="none" />
              <line x1="10" y1="24" x2="38" y2="24" stroke="white" strokeWidth="2" />
              <line x1="24" y1="10" x2="24" y2="38" stroke="white" strokeWidth="2" />
            </svg>
          </a>
        </div>

        {/* Switch Link */}
        <div className="animate-fade-in-up opacity-0 delay-500" style={pageStyles.switchLinkContainer}>
          <Link href={isCustomer ? "/business" : "/"} style={pageStyles.switchLink}>
            {isCustomer ? "Biznes üçün?" : "Müştəri üçün?"}
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer style={pageStyles.footer}>
        <p style={pageStyles.footerText}>
          © {new Date().getFullYear()} Lazım Services. Bütün hüquqlar qorunur.
        </p>
      </footer>
    </div>
  );
}

// ============================================
// PAGE STYLES - Using values from styles config
// ============================================

const pageStyles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    fontFamily: "var(--font-poppins), Poppins, sans-serif",
  },

  header: {
    width: "100%",
    paddingTop: styles.spacing.headerPaddingTop,
    paddingBottom: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
  },

  logoWrapper: {
    marginBottom: -30,
  },

  logoContainer: {
    width: styles.sizes.logoContainer.width,
    height: styles.sizes.logoContainer.height,
    borderRadius: styles.borderRadius.logo,
    backgroundColor: styles.colors.white,
    boxShadow: styles.shadows.logo,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    border: "5px solid white",
  },

  logoImage: {
    width: styles.sizes.logoImage.width,
    height: styles.sizes.logoImage.height,
    objectFit: "contain",
  },

  main: {
    flex: 1,
    backgroundColor: styles.colors.background,
    paddingLeft: styles.spacing.contentPaddingX,
    paddingRight: styles.spacing.contentPaddingX,
    paddingTop: styles.spacing.contentPaddingY,
    paddingBottom: styles.spacing.contentPaddingY,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: styles.spacing.gapBetweenSections,
  },

  title: {
    fontSize: styles.typography.titleSize,
    fontWeight: styles.typography.titleWeight,
    textAlign: "center",
    paddingTop: styles.spacing.titlePaddingTop,
    paddingBottom: styles.spacing.titlePaddingBottom,
  },

  storeButtonsContainer: {
    width: "100%",
    maxWidth: styles.sizes.storeButtonsMaxWidth,
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    height: styles.sizes.storeButtonsHeight,
    gap: styles.spacing.gapBetweenButtons,
  },

  storeButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: 16,
    width: "100%",
    backgroundColor: styles.colors.white,
    borderRadius: styles.borderRadius.button,
    paddingLeft: 20,
    paddingRight: 20,
    paddingTop: 16,
    paddingBottom: 16,
    boxShadow: styles.shadows.button,
    transition: styles.transitions.default,
    textDecoration: "none",
  },

  storeIconContainer: {
    width: styles.sizes.storeIcon.width,
    height: styles.sizes.storeIcon.height,
    flexShrink: 0,
  },

  storeButtonText: {
    fontSize: styles.typography.buttonTextSize,
    fontWeight: styles.typography.buttonTextWeight,
    color: styles.colors.textPrimary,
  },

  contactSection: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 12,
    width: "100%",
    maxWidth: 320,
  },

  contactItem: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    textDecoration: "none",
    color: styles.colors.textPrimary,
    padding: "8px 0",
    transition: styles.transitions.fast,
  },

  contactIcon: {
    color: styles.colors.textSecondary,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  contactText: {
    fontSize: "0.95rem",
    fontWeight: 500,
    color: styles.colors.textPrimary,
  },

  socialLinks: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: styles.spacing.socialLinksGap,
    marginTop: styles.spacing.socialLinksMarginTop,
    paddingTop: styles.spacing.titlePaddingTop,
  },

  socialButton: {
    width: styles.sizes.socialIcon.width,
    height: styles.sizes.socialIcon.height,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: styles.borderRadius.logo,
    transition: styles.transitions.fast,
  },

  socialIconSvg: {
    width: styles.sizes.socialIconInner.width,
    height: styles.sizes.socialIconInner.height,
  },

  switchLinkContainer: {
    marginTop: styles.spacing.switchLinkMarginTop,
  },

  switchLink: {
    fontSize: styles.typography.linkTextSize,
    color: styles.colors.textSecondary,
    textDecoration: "underline",
    textUnderlineOffset: 2,
    transition: styles.transitions.fast,
  },

  footer: {
    backgroundColor: styles.colors.background,
    paddingBottom: styles.spacing.footerPaddingBottom,
    paddingTop: styles.spacing.footerPaddingTop,
    textAlign: "center",
  },

  footerText: {
    fontSize: styles.typography.footerTextSize,
    color: styles.colors.textMuted,
  },
};
