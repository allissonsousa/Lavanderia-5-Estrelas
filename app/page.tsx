import Hero from "../components/home/Hero";
import HowItWorks from "../components/home/HowItWorks";
import Services from "../components/home/Services";
import Calculator from "../components/home/Calculator";
import Plans from "../components/home/Plans";
import OwnerNote from "../components/home/OwnerNote";
import Testimonials from "../components/home/Testimonials";
import FirstOrder from "../components/home/FirstOrder";
import Faq from "../components/home/Faq";
import ContactForm from "../components/home/ContactForm";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Services />
      <Calculator />
      <Plans />
      <OwnerNote />
      <Testimonials />
      <FirstOrder />
      <Faq />
      <ContactForm />
    </>
  );
}
