export default function AboutHero() {
  return (
    <section className="relative h-screen overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2070&auto=format&fit=crop"
        alt="Cambodia Resort"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/45" />

      <div className="absolute inset-0 bg-linear-to-r from-[#00142A]/80 via-[#00142A]/30 to-transparent" />

      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="mb-6 text-sm font-semibold uppercase tracking-[4px] text-white">
              Since 2018
            </p>

            <h1 className="text-5xl font-bold leading-tight text-white md:text-7xl">
              Our Story: Redefining Hospitality in the Kingdom of Wonder.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-9 text-gray-200 md:text-xl">
              We believe travel should be more than just a destination; it’s a
              bridge between souls and a gateway to the authentic heart of
              Cambodia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
