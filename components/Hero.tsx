import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <Image
        src="/images/Hero2.png"
        alt="Hero Background"
        fill
        priority
        className="object-cover object-center"
      />

      {/* Optional Overlay */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-24">

        <div className="max-w-xl">

          

          <h1 className="hero-title text-[#4F4A45] text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.85]">
            IMO
            <br />
            CRAFT
          </h1>

          <p className="mt-8 text-2xl text-[#6F6963] leading-8 max-w-md">
            Resin Creations 
          </p>

          

        </div>

      </div>
    </section>
  );
}