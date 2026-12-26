
import ContactHero from "../components/ContactHero";
import ContactInformation from "../components/ContactInformation";
import ContactForm from "../components/ContactForm";

function ContactPage() {
  return (
    <div className="bg-secondary">
      <ContactHero />

      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-xl border border-gray-200 bg-white md:grid-cols-5">
          <div className="md:col-span-2">
            <ContactInformation />
          </div>

          <div className="md:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
