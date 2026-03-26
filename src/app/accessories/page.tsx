import Image from "next/image";

const ACCESSORIES = [
  { name: "Luna Disc Earring", price: "₹ 4,800", image: "/images/631647520_17894035191406917_2584271592303568268_n.jpg" },
  { name: "Dome Drop Thread", price: "₹ 3,800", image: "/images/instagram/post-3.jpg" },
  { name: "Wedge Statement Ear", price: "₹ 5,200", image: "/images/631559320_17894035200406917_17988818428208525_n.jpg" },
  { name: "Geo Chain Drop", price: "₹ 4,200", image: "/images/631682924_17894035227406917_6086286822434375710_n.jpg" },
];

export default function AccessoriesPage() {
  return (
    <div className="w-full bg-[var(--espresso)] min-h-screen pt-40 pb-20 px-[4%] text-[var(--ivory)]">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-[0.7rem] uppercase tracking-[0.25em] text-[var(--gold)] mb-4">The Gold Edit</span>
          <h1 className="font-[family-name:var(--font-serif)] italic text-[clamp(3.5rem,5.5vw,5.5rem)] font-light leading-[1.0]">
            Accessories
          </h1>
          <p className="font-[family-name:var(--font-sans)] text-[1rem] font-light mt-6 max-w-[400px] opacity-80">
            Sculptural. Considered. Worn forever. Elevate your aesthetic with our meticulous gold-plated brass series.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACCESSORIES.map((item, idx) => (
            <div key={idx} className="group cursor-pointer flex flex-col items-start gap-4">
              <div className="w-full aspect-square bg-[#1a1a1a] overflow-hidden relative">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="w-full">
                <h3 className="font-[family-name:var(--font-serif)] italic text-xl font-light">
                  {item.name}
                </h3>
                <p className="font-[family-name:var(--font-sans)] text-[0.85rem] mt-1 opacity-60">
                  {item.price}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
