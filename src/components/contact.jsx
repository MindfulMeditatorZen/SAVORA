import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { Reveal, StaggerGrid, StaggerItem } from "./animated";

const contactDetails = [
  {
    icon: Mail,
    title: "Email us",
    value: "hello@savora.com",
    href: "mailto:hello@savora.com",
    description: "For general questions and support.",
  },
  {
    icon: Phone,
    title: "Call us",
    value: "+234 800 123 4567",
    href: "tel:+2348001234567",
    description: "Mon–Sat, 9:00 AM – 6:00 PM.",
  },
  {
    icon: MapPin,
    title: "Visit us",
    value: "12 Admiralty Way, Lekki, Lagos",
    description: "Come say hello at our office.",
  },
  {
    icon: Clock,
    title: "Opening hours",
    value: "Mon – Sat: 9:00 AM – 8:00 PM",
    description: "Sunday: 11:00 AM – 5:00 PM.",
  },
];

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const Contact = () => {
  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData(initialForm);
  };

  return (
    <section id="contact" className="bg-[#FFF3E6]/40 px-5 py-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 text-center">
          
          <h2 className="text-3xl font-bold text-[#381932] sm:text-4xl">
            Get in touch with SAVORA
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-600 sm:text-lg">
            Have a question about reservations, deliveries, or partnering with
            us? Send us a message and our team will get back to you shortly.
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <Reveal className="rounded-3xl bg-[#381932] p-8 text-white shadow-xl">
              <h3 className="text-2xl font-semibold">We&apos;d love to hear from you</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                Whether you&apos;re discovering new flavors, planning a special meal,
                or need help with an order, we&apos;re here to make your experience
                smooth and enjoyable.
              </p>
              <div className="mt-6 h-px w-full bg-white/20" />
              <p className="mt-6 text-sm text-white/80">
                Prefer email? Reach us anytime at{" "}
                <a
                  href="mailto:hello@savora.com"
                  className="font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                >
                  hello@savora.com
                </a>
                .
              </p>
            </Reveal>

            <StaggerGrid className="grid gap-4 sm:grid-cols-2">
              {contactDetails.map((item) => {
                const Icon = item.icon;
                const content = (
                  <>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#381932]/10 text-[#381932]">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                      <p className="mt-1 text-sm font-medium text-[#381932]">
                        {item.value}
                      </p>
                      <p className="mt-1 text-sm text-gray-600">{item.description}</p>
                    </div>
                  </>
                );

                return item.href ? (
                  <StaggerItem
                    key={item.title}
                  >
                  <a
                    key={item.title}
                    href={item.href}
                    className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    {content}
                  </a>
                  </StaggerItem>
                ) : (
                  <StaggerItem
                    key={item.title}
                  >
                    <div className="flex h-full gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                      {content}
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>

          <Reveal className="rounded-3xl border border-gray-200 bg-white p-6 shadow-lg sm:p-8" delay={0.12}>
            <h3 className="text-2xl font-semibold text-gray-900">Send us a message</h3>
            <p className="mt-2 text-sm text-gray-600 sm:text-base">
              Fill out the form below and we&apos;ll respond as soon as possible.
            </p>

            {submitted && (
              <div
                className="mt-6 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
                role="status"
                aria-live="polite"
              >
                Thank you for reaching out! Your message has been received and we&apos;ll
                get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
                  Full name
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Jane Doe"
                    className="h-12 rounded-xl border border-gray-300 px-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#381932] focus:ring-2 focus:ring-[#381932]/20"
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
                  Email address
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="jane@example.com"
                    className="h-12 rounded-xl border border-gray-300 px-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#381932] focus:ring-2 focus:ring-[#381932]/20"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
                Subject
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="How can we help?"
                  className="h-12 rounded-xl border border-gray-300 px-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#381932] focus:ring-2 focus:ring-[#381932]/20"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
                Message
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Tell us more about your request..."
                  className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#381932] focus:ring-2 focus:ring-[#381932]/20"
                />
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#381932] px-6 py-3 text-base font-semibold text-white transition hover:opacity-90 active:opacity-90 sm:w-auto"
              >
                <Send aria-hidden="true" className="h-5 w-5" />
                Send message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
