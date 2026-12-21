import { Reveal, StaggerGrid, StaggerItem } from "./animated";

const Finest = () => {
  const fine = [
    {
      image:
        "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80",
      name: "Fine Dining",
    },
    {
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
      name: "Buffet",
    },
    {
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      name: "CAFE",
    },
    {
      image:
        "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80",
      name: "Family",
    },
  ]

  return (
    <section className="bg-white px-5 py-10 md:px-12 lg:px-20">
      <Reveal>
        <h2 className="mb-7 text-xl font-semibold text-gray-900">
          Discover Our Finest Restaurants
        </h2>
      </Reveal>

      <StaggerGrid className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {fine.map((item) => (
          <StaggerItem
            key={item.name}
            className="group overflow-hidden border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <h3 className="text-sm font-semibold text-gray-800">
                {item.name}
              </h3>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  )
}

export default Finest
