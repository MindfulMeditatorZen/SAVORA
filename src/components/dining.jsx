
import { Reveal, StaggerGrid, StaggerItem } from "./animated";

const restaurants = [
  {
    name: "Sake Lagos",
    location: "Lagos, Nigeria",
    rating: "5.0",
    image:
      "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "GABY LAGOS",
    location: "Lagos, Nigeria",
    rating: "5.0",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "ROLL & ROAST CAFE",
    location: "Lagos, Nigeria",
    rating: "5.0",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "KIBAR & KITCHEN",
    location: "Lagos, Nigeria",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "SHORE BY SAILORS",
    location: "Lagos, Nigeria",
    rating: "4.0",
    image:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Fióra Garden",
    location: "Lagos, Nigeria",
    rating: "5.0",
    image:
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "MAISON PRIVÉ",
    location: "Lagos, Nigeria",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "OASIS Gourmet",
    location: "Lagos, Nigeria",
    rating: "4.2",
    image:
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80",
  },
];

const Dining = () => {
  return (
    <section className="bg-[#f7f7f7] px-5 py-10 md:px-12 lg:px-20">

      {/* Section Heading */}
      <Reveal className="mb-7 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Featured restaurants
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Discover the best restaurants in your local area
          </p>
        </div>

        <a
          href="#restaurants"
          className="flex items-center gap-2 text-sm font-medium text-red-600 transition-all hover:opacity-70"
        >
          See More
          <span className="text-lg">→</span>
        </a>
      </Reveal>

      {/* Restaurant Grid */}
      <StaggerGrid
        id="restaurants"
        className="grid grid-cols-2 gap-6 md:grid-cols-4"
      >
        {restaurants.map((restaurant) => (
          <StaggerItem
            key={restaurant.name}
            className="group overflow-hidden border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >

            {/* Restaurant Image */}
            <div className="relative h-48 overflow-hidden">

              <img
                src={restaurant.image}
                alt={restaurant.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-black/5"></div>

              {/* Carousel Dots */}
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                {[1, 2, 3, 4, 5, 6].map((dot) => (
                  <span
                    key={dot}
                    className={`h-1.5 w-1.5 rounded-full ${
                      dot === 3
                        ? "bg-white"
                        : "bg-white/60"
                    }`}
                  ></span>
                ))}
              </div>

            </div>

            {/* Restaurant Details */}
            <div className="p-4">

              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-800">
                  {restaurant.name}
                </h3>
              </div>

              <p className="mt-1 text-xs text-gray-500">
                {restaurant.location}
              </p>

              {/* Rating */}
              <div className="mt-2 flex items-center gap-2">
                <div className="flex text-red-600">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="text-base">
                      {star <= Math.round(Number(restaurant.rating))
                        ? "★"
                        : "☆"}
                    </span>
                  ))}
                </div>

                <span className="text-xs font-medium text-gray-700">
                  {restaurant.rating}
                </span>
              </div>

            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>

    </section>
  );
};

export default Dining;
