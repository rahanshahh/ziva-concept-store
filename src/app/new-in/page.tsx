import Image from "next/image";

const NEW_ITEMS = [
  { name: "The Ikat Kaftan", price: "₹ 24,000", image: "/images/instagram/post-4.jpg" },
  { name: "Landscape Co-ord Set", price: "₹ 21,000", image: "/images/instagram/post-5.jpg" },
  { name: "Brocade Flutter Mini", price: "₹ 18,500", image: "/images/instagram/post-6.jpg" },
  { name: "The Zari Slip", price: "₹ 16,500", image: "/images/instagram/post-3.jpg" },
  { name: "Draped Tunic", price: "₹ 14,000", image: "/images/instagram/post-2.jpg" },
  { name: "Woven Jacket", price: "₹ 28,000", image: "/images/instagram/post-1.jpg" },
];

export default function NewInPage() {
  return (
    <div className="w-full bg-[var(--ivory)] min-h-screen pt-40 pb-20 px-[4%]">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-[0.7rem] uppercase tracking-[0.25em] text-[var(--gold)] mb-4">Latest Additions</span>
          <h1 className="font-[family-name:var(--font-serif)] italic text-[clamp(3.5rem,5.5vw,5.5rem)] font-light leading-[1.0] text-[var(--espresso)]">
            New In
          </h1>
          <p className="font-[family-name:var(--font-sans)] text-[1rem] font-light mt-6 max-w-[400px] text-[var(--espresso)] opacity-80">
            Discover the latest pieces entering the store. Designed for the modern Indian woman.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8">
          {NEW_ITEMS.map((item, idx) => (
            <div key={idx} className="group relative cursor-pointer flex flex-col items-center text-center">
              <div className="w-full aspect-[3/4] overflow-hidden bg-[var(--blush)] mb-6">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={600}
                  height={800}
                  className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                />
              </div>
              <h3 className="font-[family-name:var(--font-serif)] italic text-xl md:text-2xl font-light text-[var(--espresso)]">
                {item.name}
              </h3>
              <p className="font-[family-name:var(--font-sans)] text-[0.85rem] mt-2 opacity-70">
                {item.price}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
