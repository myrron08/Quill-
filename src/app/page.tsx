import { Cta } from "@/components/landing/cta";
import { Faq } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { About } from "@/components/landing/about";
import { HowItWorks } from "@/components/landing/how-it-works";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getCurrentUser } from "@/lib/auth/session";

export default async function HomePage() {
  const user = await getCurrentUser();

  return (
    <>
      <SiteHeader user={user} />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <Features />
        <Faq />
        <Cta />
      </main>
      <SiteFooter />
    </>
  );
}
