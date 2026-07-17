import Image from "next/image";

export default function Classes() {
  return (
    <section
      id="classes"
      // The entire background of the section is now unified into the warm sand tone
      className="py-32 bg-[#F4F1EA] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
        
        {/* Content grid sitting directly on the unified background */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative">
          
          {/* Left Content Column (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* White Card Container with Behind Gold Border Accent */}
            <div className="relative">
              
              {/* Luxe Textured Muted-Gold Top-Left Accent Border */}
              <div className="absolute -top-3.5 -left-3.5 w-full h-full border-t-[4px] border-l-[4px] border-[#C5A880]/80 pointer-events-none" />
              
              {/* Pure White Content Card */}
              <div className="relative z-10 bg-white p-8 sm:p-12 lg:p-14 shadow-[0_15px_30px_rgba(0,0,0,0.02)] border border-[#FAF9F6]">
                
              

                <p className="text-[10px] uppercase tracking-[6px] text-[#9A8F80] mb-4 font-semibold font-sans">
              
            </p>


            <p className="text-[10px] uppercase tracking-[6px] text-[#9A8F80] mb-4 font-semibold font-sans">
            Learn With IMO CRAFT
            </p>
            
            {/* 2. Brand Standard Luxury Serif Title */}
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-light text-[#4F4A45] tracking-wide leading-none">
              Resin Art Classes
            </h2>
            
            {/* 3. Gradient Brand Accent Divider (Color Accent) */}
            <div className="w-24 h-[1.5px] bg-gradient-to-r from-[#B45309] via-[#D97706]/50 to-transparent mt-8 mb-8" />


                {/* 4. Elegant Editorial Copy */}
                <p className="text-[#6F6963] font-light text-sm sm:text-base leading-relaxed tracking-wide font-sans">
                  Discover the fine art of resin through our meticulously structured masterclasses. Designed for both curious novices and advancing artisans, our hands-on workshops deliver deep structural chemistry knowledge, pigment suspension methodology, and archival finishing practices to help you forge your own breathtaking, glass-like masterpieces.
                </p>
              </div>
            </div>

            {/* Lower Navigation & Rectangular Button Block */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mt-10 px-2">
              
              {/* Horizontal Rule & Micro Guide Tag */}
              <div className="flex items-center gap-4 flex-1 w-full sm:w-auto">
                <div className="hidden md:block w-16 h-[1px] bg-[#8C8276]/30" />
                <span className="font-sans text-[10px] font-bold tracking-[0.25em] text-[#8C8276] uppercase text-center sm:text-left">
                  Reserve your seat in our next physical masterclass
                </span>
              </div>

              {/* Sharp Rectangular Luxury CTA Button */}
              <button className="bg-[#2D3E46] text-white hover:bg-[#B45309] hover:shadow-[0_10px_25px_rgba(180,83,9,0.3)] transition-all duration-500 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.25em] shadow-md cursor-pointer rounded-sm">
                BOOK A CLASS
              </button>

            </div>

          </div>

          {/* Right Image Column (5 Columns) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            
            {/* Archway Cutout Container */}
            <div className="relative w-full max-w-[360px] aspect-[4/5] overflow-hidden rounded-t-[180px] rounded-b-[20px] shadow-2xl transition-transform duration-700 hover:scale-[1.02]">
              <Image
                src="/images/class2.jpeg"
                alt="Resin Art Masterclass"
                fill
                className="object-cover"
                sizes="(max-w-768px) 100vw, 360px"
                priority
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}