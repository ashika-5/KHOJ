import ContactHero from "../components/ContactHero";
import ContactForm from "../components/ContactForm";
import ContactInfo from "../components/ContactInfo";
import ContactFAQ from "../components/ContactFAQ";
import ContactTrust from "../components/ContactTrust";
import ContactCTA from "../components/ContactCTA";
const ContactPage = () => {
  return (
    <main>
      <ContactHero />

       <section className="mx-auto w-full max-w-[1400px] px-6 pb-8 lg:px-10 mt-8">
  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <ContactForm />
          <ContactInfo />
          </div>

      </section>
      
      <ContactTrust  />

      <ContactFAQ />

     <ContactCTA />
    </main>
  );
};

export default ContactPage;
