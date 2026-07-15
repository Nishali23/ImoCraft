import Image from "next/image";
import {
  Droplets,
  Flower2,
  Hammer,
  Package,
} from "lucide-react";

export default function ResinProducts() {
  return (
    <section
      id="resin-products"
      className="py-32 bg-white scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-8 lg:px-16">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          

          {/* Right Content */}
          <div>

            <p className="text-[10px] uppercase tracking-[4px] text-[#9A8F80] mb-3 font-semibold">
              Premium Supplies
            </p>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-[#4F4A45] tracking-wide leading-tight">
              Resin Products
            </h2>

            <div className="w-16 h-[1px] bg-[#9A8F80] mt-8 mb-6"></div>

            <p className="text-[#6F6963] font-light leading-8 mb-10">
              Discover everything you need to create beautiful resin artwork.
              We carefully select premium quality materials trusted by both
              beginners and professional resin artists.
            </p>

            

            <button className="mt-10 border border-[#4F4A45] text-[#4F4A45] px-10 py-4 rounded-full uppercase tracking-[3px] hover:bg-[#4F4A45] hover:text-white transition duration-300">
              Shop Supplies
            </button>

          </div>

          {/* Left Image */}
          <div className="flex justify-center lg:justify-center">
            <Image
              src="/images/products.jfif"
              alt="Resin Products"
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