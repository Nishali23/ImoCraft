import {
  Palette,
  ShoppingBag,
  GraduationCap,
} from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-32 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-8 lg:px-16">

        {/* Section Header */}
        <div className="max-w-2xl mb-20">
          <p className="text-[10px] uppercase tracking-[4px] text-[#9A8F80] mb-3 font-semibold">
            Our Philosophy
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-[#4F4A45] tracking-wide leading-tight">
            About IMO CRAFT
          </h2>

          <div className="w-16 h-[1px] bg-[#9A8F80] mt-8 mb-6"></div>

          <p className="text-[#6F6963] font-light text-sm sm:text-base leading-relaxed">
            Where time slows down and liquid polymers transform into permanent
            fine art. IMO CRAFT exists at the intersection of creativity,
            craftsmanship, and premium quality resin art.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Resin Arts */}
          <div className="group bg-[#F8F5F1] rounded-3xl p-10 text-center shadow-md hover:shadow-2xl hover:-translate-y-3 transition-all duration-300 cursor-pointer">

            <div className="flex justify-center mb-6">
              <Palette
                size={60}
                className="text-[#4F4A45] group-hover:text-[#7A6F63] transition-colors"
              />
            </div>

            <h3 className="text-2xl text-[#4F4A45] mb-4">
              Resin Arts
            </h3>

            <p className="text-[#6F6963] leading-7">
              Explore our handcrafted resin artwork including flower
              preservation, shadow boxes, clocks, memory art, phone covers,
              and personalized creations made with passion and precision.
            </p>

          </div>

          {/* Resin Products */}
          <div className="group bg-[#F8F5F1] rounded-3xl p-10 text-center shadow-md hover:shadow-2xl hover:-translate-y-3 transition-all duration-300 cursor-pointer">

            <div className="flex justify-center mb-6">
              <ShoppingBag
                size={60}
                className="text-[#4F4A45] group-hover:text-[#7A6F63] transition-colors"
              />
            </div>

            <h3 className="text-2xl text-[#4F4A45] mb-4">
              Resin Products
            </h3>

            <p className="text-[#6F6963] leading-7">
              Find everything you need for resin art in one place—from premium
              resin liquids, hardeners, pigments, dried flowers, artificial
              flowers, molds, wooden blanks, and professional tools.
            </p>

          </div>

          {/* Resin Classes */}
          <div className="group bg-[#F8F5F1] rounded-3xl p-10 text-center shadow-md hover:shadow-2xl hover:-translate-y-3 transition-all duration-300 cursor-pointer">

            <div className="flex justify-center mb-6">
              <GraduationCap
                size={60}
                className="text-[#4F4A45] group-hover:text-[#7A6F63] transition-colors"
              />
            </div>

            <h3 className="text-2xl text-[#4F4A45] mb-4">
              Resin Classes
            </h3>

            <p className="text-[#6F6963] leading-7">
              Join our beginner and advanced resin workshops to learn mixing,
              pouring, flower preservation, ocean art, geode art, and many
              other creative techniques from experienced instructors.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}