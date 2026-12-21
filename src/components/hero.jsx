
import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { getRestaurants } from "../services/restaurantService";
import { motion } from "motion/react";

const heroBackgroundImage =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80";

const Hero = () => {
  // Search input states
  const [meal, setMeal] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");

  // Restaurant data states
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Stores the submitted search
  const [searchRequest, setSearchRequest] = useState(null);

  // Fetch restaurants when the user submits a search
  useEffect(() => {
    if (!searchRequest) return;

    let cancelled = false;

    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        setError("");
        setRestaurants([]);

        const data = await getRestaurants(
          searchRequest.query,
          searchRequest.location
        );

        if (cancelled) return;

        const results = Array.isArray(data)
          ? data
          : data.results || [];

        setRestaurants(results);

      } catch (err) {
        if (cancelled) return;

        console.error("Restaurant search error:", err);
        setError(err.message || "Unable to find restaurants.");

      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchRestaurants();

    return () => {
      cancelled = true;
    };

  }, [searchRequest]);

  // Handle search button submission
  const handleSearch = (e) => {
    e.preventDefault();

    if (!meal.trim()) {
      setError("Please enter a restaurant or dish to search.");
      return;
    }

    setSearchRequest({
      query: meal.trim(),
      location: "Lagos, Nigeria",
      date,
      time,
      guests
    });
  };

  return (
    <section
      className="relative min-h-[90vh] w-full bg-cover bg-center bg-no-repeat flex items-center justify-center py-16"
      style={{
        backgroundImage: `url('${heroBackgroundImage}')`,
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 w-full max-w-5xl px-6 text-center text-white">

        {/* Hero badge */}
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mb-5 inline-block rounded-full bg-[#381932] px-5 py-2 text-sm font-medium text-white"
        >
          Discover the taste of Africa
        </motion.span>

        {/* Hero heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-7xl"
        >
          Delicious Meals,
          <span className="block text-[#381932]">
            Delivered to You.
          </span>
        </motion.h1>

        {/* Hero description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-200 sm:text-lg"
        >
          Explore authentic African dishes from your favorite
          restaurants and enjoy incredible flavors delivered
          right to your doorstep.
        </motion.p>

        {/* Restaurant search form */}
        <motion.form
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          onSubmit={handleSearch}
          className="mx-auto mt-10 grid max-w-5xl overflow-hidden rounded-2xl bg-white text-left text-gray-900 shadow-2xl md:grid-cols-[1.3fr_1fr_1fr_0.9fr_auto]"
        >

          {/* Meal / Restaurant input */}
          <label className="flex flex-col justify-center border-b border-gray-200 px-5 py-3 md:border-b-0 md:border-r">
            <span className="text-xs font-medium text-gray-500">
              Find a meal
            </span>

            <input
              type="text"
              name="meal"
              value={meal}
              onChange={(e) => setMeal(e.target.value)}
              placeholder="Dish, meal, or restaurant"
              className="mt-1 w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
            />
          </label>

          {/* Date input */}
          <label className="flex flex-col justify-center border-b border-gray-200 px-5 py-3 md:border-b-0 md:border-r">
            <span className="text-xs font-medium text-gray-500">
              Date
            </span>

            <input
              type="date"
              name="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              aria-label="Date"
              className="mt-1 w-full bg-transparent text-sm text-gray-900 outline-none"
            />
          </label>

          {/* Time input */}
          <label className="flex flex-col justify-center border-b border-gray-200 px-5 py-3 md:border-b-0 md:border-r">
            <span className="text-xs font-medium text-gray-500">
              Time
            </span>

            <input
              type="time"
              name="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              aria-label="Time"
              className="mt-1 w-full bg-transparent text-sm text-gray-900 outline-none"
            />
          </label>

          {/* Guest size input */}
          <label className="flex flex-col justify-center px-5 py-3">
            <span className="text-xs font-medium text-gray-500">
              Guest size
            </span>

            <input
              type="number"
              name="guests"
              min="1"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              placeholder="2 guests"
              aria-label="Guest size"
              className="mt-1 w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
            />
          </label>

          {/* Search button */}
          <button
            type="submit"
            aria-label="Search restaurants"
            disabled={loading}
            className="flex min-h-14 items-center justify-center bg-[#381932] px-7 text-white transition-all duration-300 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Search aria-hidden="true" size={28} />
          </button>

        </motion.form>

        {/* Loading message */}
        {loading && (
          <p className="mt-8 text-white">
            Finding restaurants for you...
          </p>
        )}

        {/* Error message */}
        {error && (
          <p className="mt-6 rounded-lg bg-red-100 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {/* Restaurant results */}
        {!loading && restaurants.length > 0 && (
          <div className="mt-10 rounded-2xl bg-white p-5 text-left text-gray-900 shadow-2xl sm:p-7">

            <h2 className="mb-5 text-2xl font-bold">
              Restaurants Found ({restaurants.length})
            </h2>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {restaurants.map((restaurant) => (
                <div
                  key={restaurant.fsq_place_id}
                  className="rounded-xl border border-gray-200 p-4 transition-shadow hover:shadow-lg"
                >

                  <h3 className="text-lg font-bold">
                    {restaurant.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {restaurant.location?.formatted_address ||
                      "Address unavailable"}
                  </p>

                  <p className="mt-3 text-sm text-[#381932]">
                    {restaurant.categories
                      ?.map((category) => category.name)
                      .join(", ")}
                  </p>

                  {restaurant.rating && (
                    <p className="mt-2 text-sm font-medium">
                      Rating: {restaurant.rating}
                    </p>
                  )}

                </div>
              ))}

            </div>
          </div>
        )}

        {/* No results message */}
        {!loading &&
          searchRequest &&
          !error &&
          restaurants.length === 0 && (
            <p className="mt-8 rounded-lg bg-white p-4 text-gray-700">
              No restaurants found. Try another search.
            </p>
          )}

      </div>
    </section>
  );
};

export default Hero;
