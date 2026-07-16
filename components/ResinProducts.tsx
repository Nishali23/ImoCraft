import Image from "next/image";

export default function ResinProducts() {
  return (
    <section
      id="resin-products"
      // Beautiful soft background with overflow-hidden to keep the ambient color glows contained
      className="py-32 bg-[#FAF6F0] scroll-mt-20 overflow-hidden relative"
    >
      {/* 
        Luxury Ambient Lighting Blobs (Colorfulness)
        Deep Amber glow top-right, Oceanic Teal glow bottom-left
      */}
      <div className="absolute top-12 right-12 w-[450px] h-[450px] bg-[#B45309]/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-12 left-12 w-[500px] h-[500px] bg-[#0E7490]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 relative z-10">
        
        {/* 
          Asymmetric Inner Container Block 
          Now featuring a gorgeous multi-tonal cream-to-sand gradient background
        */}
        <div className="relative bg-gradient-to-br from-[#FDFBF7] via-[#F6EFE0] to-[#EFE4CF] border border-[#EBE3D1] rounded-[32px] lg:ml-24 p-8 sm:p-14 lg:p-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-[0_15px_40px_rgba(79,74,69,0.03)]">
          
          {/* Left Side: Overlapping Smooth Rounded Image Frame with a soft colorful glow */}
          <div className="lg:absolute lg:-left-24 lg:top-1/2 lg:-translate-y-1/2 w-full lg:w-[380px] aspect-[4/5] z-10">
            <div className="relative w-full h-full rounded-[40px] overflow-hidden shadow-[0_25px_60px_rgba(180,83,9,0.12)] bg-white transition-transform duration-700 hover:scale-[1.01]">
              <Image
                src="/images/products.jfif"
                alt="Premium Resin Products"
                fill
                className="object-cover"
                sizes="(max-w-768px) 100vw, 380px"
                priority
              />
            </div>
          </div>

          {/* Grid Spacer: Gutter control */}
          <div className="hidden lg:block lg:col-span-4" />

          {/* Right Side: High-End Typographic Column */}
          <div className="lg:col-span-8 flex flex-col justify-center text-left">
            
            {/* 1. Spaced-Out Brand Subtitle Tag */}
            <p className="text-[10px] uppercase tracking-[6px] text-[#9A8F80] mb-4 font-semibold font-sans">
              Premium Supplies
            </p>
            
            {/* 2. Brand Standard Luxury Serif Title */}
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-light text-[#4F4A45] tracking-wide leading-none">
              Resin Products
            </h2>
            
            {/* 3. Gradient Brand Accent Divider (Color Accent) */}
            <div className="w-24 h-[1.5px] bg-gradient-to-r from-[#B45309] via-[#D97706]/50 to-transparent mt-8 mb-8" />
            
            {/* 4. Downsized Cohesive Body Copy */}
            <div className="space-y-6 max-w-xl text-[#6F6963] font-sans font-light text-sm sm:text-base leading-relaxed">
              
              <p>
                Discover everything you need to create beautiful resin artwork. 
                We carefully select premium quality materials trusted by both 
                beginners and professional resin artists.
              </p>
              
              <p>
                Our high-performance polymer formulas are engineered to offer 
                unrivaled bubble release and exceptional, long-term UV resistance.
              </p>
              
              <p>
                From ultra-clear casting mediums to precision mixing tools, 
                explore an elite collection crafted to preserve your creative visions forever.
              </p>
              
            </div>

            {/* Sharp Action Button with Sunset Amber Hover Pop */}
            <div className="mt-12">
              <button className="bg-[#2D3E46] text-white hover:bg-[#B45309] hover:shadow-[0_10px_25px_rgba(180,83,9,0.3)] transition-all duration-500 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.25em] shadow-md cursor-pointer rounded-sm">
                Shop Supplies
              </button>
            </div>

          </div>

        </div>
        
      </div>
    </section>
  );
}