import { Reveal } from "./animated";

const Download = () => {
  return (
    <section className="bg-[#FFF3E6] py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 sm:px-6 md:flex-row md:justify-between lg:px-8">
        <Reveal className="max-w-xl text-center md:text-left">
          <h2 className="text-2xl font-bold text-[#381932] sm:text-3xl">
            Download Our App
          </h2>
          <p className="mt-4 text-lg text-gray-700">
            Get the latest updates and exclusive offers delivered straight to
            your device. Download the Reisty app now to access the finest
            restaurants, personalized experiences, and more. Available on the
            App Store and Google Play Store. Sign up for free and revolutionize
            your dining journey with Savora.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
            <button
              type="button"
              className="cursor-pointer rounded-lg bg-[#381932] px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
            >
              Download on the App Store
            </button>
            <button
              type="button"
              className="cursor-pointer rounded-lg border-2 border-[#381932] bg-white px-6 py-3 font-semibold text-[#381932] transition-colors hover:bg-[#381932] hover:text-white"
            >
              Get it on Google Play
            </button>
          </div>
        </Reveal>

        <Reveal className="w-full max-w-md md:max-w-lg" delay={0.12}>
          <img
            src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80"
            alt="Smartphone displaying a mobile app"
            className="h-72 w-full rounded-2xl object-cover shadow-lg sm:h-80 md:h-96"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  )
}

export default Download
