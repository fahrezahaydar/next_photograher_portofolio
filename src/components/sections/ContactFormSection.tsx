import { contactForm } from '@/content/contact';
import { Section } from '@/components/ui/Section';
import { Shell } from '@/components/ui/Shell';
import { ContactForm } from './ContactForm';

export function ContactFormSection() {
  return (
    <Section id="contact-form" className="border-t border-ink-12">
      <Shell>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <h2 className="type-h3 text-white">{contactForm.title}</h2>
            <p className="type-body mt-4 max-w-md text-grey-70">{contactForm.body}</p>
          </div>

          <ContactForm />
        </div>
      </Shell>
    </Section>
  );
}
