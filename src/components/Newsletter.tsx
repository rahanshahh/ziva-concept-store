"use client";

export default function Newsletter() {
  return (
    <section className="w-full bg-[var(--blush)] py-[120px] px-[4%] text-center border-t border-[rgba(201,169,110,0.15)]">
      <div className="max-w-[520px] mx-auto flex flex-col items-center">
        
        <h2 className="font-[family-name:var(--font-serif)] italic text-[clamp(2.5rem,4vw,4rem)] font-light leading-[1.1] text-[var(--espresso)] mb-6">
          Into the fold.
        </h2>
        
        <p className="font-[family-name:var(--font-sans)] text-[1rem] font-light leading-[1.9] text-[var(--espresso)] opacity-85 mb-12">
          New arrivals, styling notes, and stories from the studio. In your inbox, occasionally.
        </p>

        <form className="w-full relative flex items-center justify-center" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Your email address..."
            className="w-full bg-transparent border-b border-[var(--espresso)] pb-3 px-2 text-[var(--espresso)] font-[family-name:var(--font-sans)] text-[0.95rem] font-light italic placeholder:text-[var(--espresso)] placeholder:opacity-50 focus:outline-none"
            required
          />
          <button
            type="submit"
            className="absolute right-0 bottom-[14px] text-[var(--gold)] font-[family-name:var(--font-sans)] uppercase tracking-[0.1em] text-[0.7rem] pb-1 hover:opacity-70 transition-opacity z-10"
          >
            Subscribe &rarr;
          </button>
        </form>

      </div>
    </section>
  );
}
