import Image from "next/image";
import {
  GraduationCap,
  Palette,
  Users,
  Award,
} from "lucide-react";

export default function Classes() {
  return (
    <section
      id="classes"
      className="py-32 bg-[#F8F5F1] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-8 lg:px-16">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left Content */}
          <div>

            <p className="text-[10px] uppercase tracking-[4px] text-[#9A8F80] mb-3 font-semibold">
              Learn With IMO CRAFT
            </p>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-[#4F4A45] tracking-wide leading-tight">
              Resin Art Classes
            </h2>

            <div className="w-16 h-[1px] bg-[#9A8F80] mt-8 mb-6"></div>

            <p className="text-[#6F6963] font-light leading-8 mb-10">
              Discover the art of resin through our carefully designed
              workshops. Whether you're a beginner or an experienced artist,
              our classes provide practical knowledge, creative techniques,
              and professional guidance to help you create stunning resin
              masterpieces.
            </p>

          

            <button className="mt-10 border border-[#4F4A45] text-[#4F4A45] px-10 py-4 rounded-full uppercase tracking-[3px] hover:bg-[#4F4A45] hover:text-white transition duration-300">
              Book a Class
            </button>

          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">

            <Image
              src="/images/class.jfif"
              alt="Resin Art Class"
              width={520}
              height={700}
              className="rounded-3xl object-cover shadow-xl w-full max-w-md"
            />

          </div>

        </div>

      </div>
    </section>
  );
}