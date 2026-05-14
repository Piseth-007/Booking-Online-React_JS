export default function MissionVisionSection() {
  return (
    <section className="bg-[#F7F6F3] py-24">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-12">
        <div>
          <div className="mb-6 h-0.75 w-12 bg-[#B68A35]" />

          <h2 className="mb-5 text-[38px] font-medium tracking-tight text-[#0A2342]">
            Our Mission
          </h2>

          <p className="max-w-xl leading-8 text-[#5B6475]">
            To seamlessly connect global travelers with the authentic, hidden
            gems of Khmer culture. We strive to provide a platform where every
            stay is curated to showcase the warmth, tradition, and artistry of
            Cambodia, ensuring that every journey supports the local artisans
            and hosts who make this land magical.
          </p>
        </div>

        <div>
          <div className="mb-6 h-0.75 w-12 bg-[#B68A35]" />

          <h2 className="mb-5 text-[38px] font-medium tracking-tight text-[#0A2342]">
            Our Vision
          </h2>

          <p className="max-w-xl leading-8 text-[#5B6475]">
            To become the world's most trusted gateway to Cambodian luxury and
            heritage. We envision a future where travel empowers local
            communities, preserves sacred traditions, and offers every explorer
            a refined, stress-free path to experiencing the true serenity of the
            Kingdom.
          </p>
        </div>
      </div>

      <div className="mt-20 h-14 w-full bg-[radial-gradient(circle_at_center,#E5E1D8_22%,transparent_23%)] bg-size-[26px_26px] opacity-40" />
    </section>
  );
}
