import { ChevronDown } from "lucide-react";
import { Reveal, StaggerGrid, StaggerItem } from "./animated";

const faqs = [
  {
    question: "How do I find restaurants on SAVORA?",
    answer:
      "Use the search bar at the top of the page to look for a meal, restaurant, or cuisine. You can also choose a date, time, and guest size to discover places that fit your plans.",
  },
  {
    question: "Can I make a reservation through SAVORA?",
    answer:
      "Yes. Select your preferred restaurant, pick an available date and time, and enter your guest size to request a reservation. You’ll receive confirmation details once your booking is complete.",
  },
  {
    question: "Do you offer food delivery?",
    answer:
      "Many of our partner restaurants offer delivery. Enter your location and browse available options to see meals that can be delivered to your doorstep.",
  },
  {
    question: "How can I change or cancel a booking?",
    answer:
      "You can manage your reservations from your account. If you need help with a change or cancellation, contact our support team and we’ll guide you through the process.",
  },
  {
    question: "Are there fees for using SAVORA?",
    answer:
      "Browsing restaurants and exploring places on SAVORA is free. Any delivery, service, or reservation fees—if applicable—are shown clearly before you confirm.",
  },
  {
    question: "How do I contact customer support?",
    answer:
      "You can reach our support team through the Help Center or by using the contact options in the app. We’re here to help with bookings, orders, and account questions.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="bg-white px-5 py-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-4xl">
        <Reveal className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-[#381932] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-gray-600 sm:text-lg">
            Find answers to common questions about discovering restaurants,
            reservations, and using SAVORA.
          </p>
        </Reveal>

        <StaggerGrid className="space-y-4">
          {faqs.map((faq) => (
            <StaggerItem
              key={faq.question}
            >
            <details className="group rounded-2xl border border-gray-200 bg-[#FFF3E6]/40 p-5 transition-shadow open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-gray-900">
                <span>{faq.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-[#381932] transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 pr-8 text-sm leading-relaxed text-gray-700 sm:text-base">
                {faq.answer}
              </p>
            </details>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default FAQ;
