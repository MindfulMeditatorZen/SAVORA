import { Reveal, StaggerGrid, StaggerItem } from "./animated";

const places = [
  {
    name: "Nkoyo",
    location: "Abuja, Nigeria",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Santoku",
    location: "Accra, Ghana",
    image:
      "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Tatu Restaurant",
    location: "Nairobi, Kenya",
    image:
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "The Bungalow",
    location: "Victoria Island, Lagos",
    image:
      "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=800&q=80",
  },
];

const Popular = () => {
  return (
    <section className="bg-[#f7f7f7] px-5 py-10 md:px-12 lg:px-20">
      <Reveal className="mb-7">
        <h2 className="text-xl font-semibold text-gray-900">Popular Places</h2>
      </Reveal>

      <StaggerGrid className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {places.map((place) => (
          <StaggerItem
            key={place.name}
            className="group overflow-hidden border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={place.image}
                alt={place.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/5"></div>
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                {[1, 2, 3, 4, 5, 6].map((dot) => (
                  <span
                    key={dot}
                    className={`h-1.5 w-1.5 rounded-full ${
                      dot === 3 ? "bg-white" : "bg-white/60"
                    }`}
                  ></span>
                ))}
              </div>
            </div>

            <div className="p-4">
              <h3 className="text-sm font-semibold text-gray-800">
                {place.name}
              </h3>
              <p className="mt-1 text-xs text-gray-500">{place.location}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
};

export default Popular;