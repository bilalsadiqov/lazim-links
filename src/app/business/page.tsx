import AppLandingPage from "@/components/AppLandingPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lazım Business - Xidmətləri sizə gətirdik!",
  description: "Lazım Business - Expand your reach and connect with customers in Baku. Grow your business with LazımApp.",
};

export default function BusinessPage() {
  return (
    <AppLandingPage
      variant="business"
      appStoreUrl="https://apps.apple.com/us/app/lazim-business/id6737910912"
      playStoreUrl="https://play.google.com/store/apps/details?id=com.lazim.business"
      instagramUrl="https://www.instagram.com/applazim/?igsh=bDR5ZjQ3ZXp0bDB5"
      websiteUrl="lazimservices.com"
    />
  );
}


