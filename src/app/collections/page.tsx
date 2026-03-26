import Image from "next/image";

const COLLECTIONS = [
  { title: "Clothing", image: "/images/628211640_17894278485406917_9139979630997303680_n.jpg" },
  { title: "Co-ords", image: "/images/instagram/post-5.jpg" },
  { title: "Kaftans & Dresses", image: "/images/instagram/post-4.jpg" },
  { title: "Accessories", image: "/images/instagram/post-3.jpg" },
];

export default function CollectionsPage() {
  return (
    <div className="w-full bg-[var(--blush)] min-h-screen pt-40 pb-20 px-[4%]">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col mb-16 pl-[2%]">
          <span className="text-[0.7rem] uppercase tracking-[0.25em] text-[var(--gold)] mb-4">Explore Series</span>
          <h1 className="font-[family-name:var(--font-serif)] italic text-[clamp(3.5rem,5.5vw,5.5rem)] font-light leading-[1.0] text-[var(--espresso)]">
            Collections
          </h1>
        </div>

        {/* List Layout vs Grid */}
        <div className="flex flex-col gap-16">
          {COLLECTIONS.map((col, idx) => (
            <div key={idx} className={`flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-16`}>
              <div className="w-full md:w-1/2 aspect-[4/5] overflow-hidden relative">
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  className="object-cover transition-transform duration-[1s] hover:scale-105"
                />
              </div>
              <div className="w-full md:w-1/2 flex flex-col items-start px-4">
                <h3 className="font-[family-name:var(--font-serif)] italic font-light text-4xl lg:text-5xl text-[var(--espresso)] mb-6">
                  {col.title}
                </h3>
                <a 
                  href={`/collections/${col.title.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                  className="inline-block uppercase tracking-[0.2em] text-[0.75rem] text-[var(--espresso)] border-b border-[var(--espresso)] pb-[2px] transition-colors duration-400 hover:text-[var(--gold)] hover:border-[var(--gold)]"
                >
                  View Collection
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
