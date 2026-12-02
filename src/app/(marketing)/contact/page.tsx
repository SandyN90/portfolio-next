import ContactForm from '@/components/sections/ContactForm';

export default function Contact() {
  return (
    <div className="h-full overflow-y-auto overflow-x-hidden bg-primary/60 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-accent/40">
      <section className="container mx-auto flex min-h-full max-w-[740px] flex-col justify-center pt-24 pb-28 xl:pt-28">
        <div className="mb-8 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Get In Touch
          </p>
          <h1 className="h2 mt-2">
            Let&apos;s <span className="text-accent">connect.</span>
          </h1>
          <p className="mx-auto max-w-lg text-sm text-white/70">
            Have a distributed systems challenge, product build, or senior
            engineering role in mind? Send a message below.
          </p>
        </div>

        <ContactForm />
      </section>
    </div>
  );
}
