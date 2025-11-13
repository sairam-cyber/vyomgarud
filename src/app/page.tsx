import Hero from "@/components/Hero";
import About from "@/components/About";
import Capabilities from "@/components/Capabilities";
import Highlights from "@/components/Highlights";
import Testimonials from "@/components/Testimonials";
import Stats from "@/components/Stats";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center justify-between">
        <Hero />
        <Stats />
        <About />
        <Capabilities />
        <Highlights />
        <Testimonials />
        <ContactForm />
        <Footer />
      </main>
    </>
  );
}
