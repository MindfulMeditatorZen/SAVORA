import { useEffect, useState } from "react";
import { getRestaurants } from "../services/restaurantService";
import { AnimatePresence, motion } from "motion/react";
import { Reveal, StaggerGrid, StaggerItem } from "./animated";

const RestaurantSearch = () => {

  console.log("RestaurantSearch component is running!");

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("restaurant");
  const [location, setLocation] = useState("Lagos, Nigeria");
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [debouncedLocation, setDebouncedLocation] = useState(location);

  useEffect(() => {

     console.log("useEffect is running!");

    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim() || "restaurant");
      setDebouncedLocation(location.trim() || "Lagos, Nigeria");
    }, 500);

    return () => clearTimeout(timer);
  }, [search, location]);

  useEffect(() => {
    console.log("useEffect is running!");
    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getRestaurants(debouncedSearch, debouncedLocation);

        console.log("Restaurants received:", data);

      setRestaurants(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || "Failed to fetch restaurants");
        setRestaurants([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, [debouncedSearch, debouncedLocation]);

  return (
    <div className="p-6">
      <Reveal className="mb-8 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          placeholder="Search restaurants..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border p-3 outline-none focus:border-[#381932] focus:ring-2 focus:ring-[#381932]/20 sm:max-w-sm"
        />

        <input
          type="text"
          placeholder="Enter location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full rounded-lg border p-3 outline-none focus:border-[#381932] focus:ring-2 focus:ring-[#381932]/20 sm:max-w-sm"
        />
      </Reveal>

      {loading && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3" aria-label="Loading restaurants">
          {[1, 2, 3].map((item) => (
            <motion.div
              key={item}
              animate={{ opacity: [0.45, 0.85, 0.45] }}
              transition={{ duration: 1.25, repeat: Infinity, ease: "easeInOut" }}
              className="h-36 rounded-xl border border-gray-200 bg-gray-100"
            />
          ))}
        </div>
      )}

      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && restaurants.length === 0 && (
        <p>No restaurants found.</p>
      )}

      <AnimatePresence mode="wait">
        {!loading && !error && restaurants.length > 0 && (
          <motion.div
            key={`${debouncedSearch}-${debouncedLocation}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {restaurants.map((restaurant) => (
                <StaggerItem
                  key={restaurant.fsq_place_id || restaurant.fsq_id || restaurant.name}
                  className="rounded-xl border p-5 shadow-sm transition-shadow hover:shadow-lg"
                >
                  <h2 className="text-xl font-bold">{restaurant.name}</h2>

                  <p className="mt-2 text-gray-500">
                    {restaurant.location?.formatted_address || "Address unavailable"}
                  </p>

                  <p className="mt-2">
                    {restaurant.categories?.map((category) => category.name).join(", ")}
                  </p>

                  {restaurant.rating && <p className="mt-2">Rating: {restaurant.rating}</p>}
                </StaggerItem>
              ))}
            </StaggerGrid>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RestaurantSearch;

