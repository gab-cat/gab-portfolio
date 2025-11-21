import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { NavigationMenu } from "@/components/NavigationMenu";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Certifications } from "@/components/Certifications";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-background min-h-screen">
      <Navbar />
      <Hero />
      <NavigationMenu />
      <Projects />
      <Experience />
      <Testimonials />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  );
}
