import { Heart, MapPin, Sparkles, UtensilsCrossed } from "lucide-react";
import { Reveal, StaggerGrid, StaggerItem } from "./animated";

const highlights = [
  {
    icon: UtensilsCrossed,
    title: "Authentic flavors",
    description:
      "We celebrate Africa’s rich culinary heritage by connecting you with dishes made by passionate local kitchens.",
  },
  {
    icon: MapPin,
    title: "Discover nearby gems",
    description:
      "From hidden favorites to popular spots, SAVORA helps you find memorable dining experiences wherever you are.",
  },
  {
    icon: Heart,
    title: "Made for food lovers",
    description:
      "Every feature is designed to make exploring, booking, and enjoying great meals simple and delightful.",
  },
  {
    icon: Sparkles,
    title: "Quality you can trust",
    description:
      "We partner with restaurants that care about taste, service, and consistency—so every order feels special.",
  },
];

const About = () => {
  return (
    <section id="about" className="bg-[#FFF3E6]/40 px-5 py-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-[#381932] sm:text-4xl">
            Bringing people closer through food
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-base text-gray-600 sm:text-lg">
            SAVORA is your gateway to discovering authentic African cuisine and
            unforgettable dining experiences. We make it easy to explore
            restaurants, reserve tables, and enjoy meals you love—anytime,
            anywhere.
          </p>
        </Reveal>

        <div className="grid items-center gap-8 lg:grid-cols-2">
          <Reveal className="rounded-3xl bg-[#381932] p-8 text-white shadow-xl sm:p-10">
            <h3 className="text-2xl font-semibold sm:text-3xl">Our story</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
              SAVORA was created with a simple idea: great food should be easy
              to find and even easier to enjoy. From comforting local classics
              to bold new flavors, we bring together restaurants and food lovers
              on one platform built around convenience, culture, and community.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
              Whether you&apos;re planning a night out, ordering in, or searching
              for your next favorite spot, SAVORA helps you savor every moment.
            </p>
          </Reveal>

          <Reveal className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg sm:p-10" delay={0.12}>
            <h3 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Our mission
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
              To connect communities with exceptional food experiences by
              supporting local restaurants, celebrating diverse flavors, and
              making dining more accessible for everyone.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-[#FFF3E6] p-4 text-center">
                <p className="text-2xl font-bold text-[#381932]">500+</p>
                <p className="mt-1 text-sm text-gray-700">Partner restaurants</p>
              </div>
              <div className="rounded-2xl bg-[#FFF3E6] p-4 text-center">
                <p className="text-2xl font-bold text-[#381932]">50+</p>
                <p className="mt-1 text-sm text-gray-700">Cities served</p>
              </div>
              <div className="rounded-2xl bg-[#FFF3E6] p-4 text-center">
                <p className="text-2xl font-bold text-[#381932]">24/7</p>
                <p className="mt-1 text-sm text-gray-700">Easy discovery</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12">
          <h3 className="text-center text-2xl font-semibold text-gray-900 sm:text-3xl">
            Why choose SAVORA
          </h3>
          <StaggerGrid className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem
                  key={item.title}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#381932]/10 text-[#381932]">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 text-lg font-semibold text-gray-900">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {item.description}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
};

export default About;
