import { Palette, ShoppingBag, GraduationCap } from "lucide-react";

export default function About() {
  const pillars = [
    {
      icon: Palette,
      number: "01",
      title: "Resin Arts",
      tagline: "The Fine Art Collection",
      description:
        "Bespoke, hand-poured fluid creations capturing oceanic teals, sparkling shorelines, and preserved botanical memories in brilliant high-gloss resin.",
      shapeClass: "rounded-t-[180px] rounded-b-[40px] md:translate-y-12",
      restingIconBg: "bg-[#0E7490]/10",
      restingIconColor: "text-[#0E7490]",
    },
    {
      icon: ShoppingBag,
      number: "02",
      title: "Resin Products",
      tagline: "Artisan Studio Mediums",
      description:
        "A premium boutique of rich mineral pigments, shimmering gold-leaf foils, ultra-clear liquid mediums, and high-end artisan curation kits.",
      shapeClass: "rounded-t-[220px] rounded-b-[40px] md:-translate-y-6",
      restingIconBg: "bg-[#B45309]/10",
      restingIconColor: "text-[#B45309]",
    },
    {
      icon: GraduationCap,
      number: "03",
      title: "Resin Classes",
      tagline: "Private Atelier Workshops",
      description:
        "Step behind the studio curtain. Learn dynamic pigment manipulation, wave-lacing textures, and multi-layer structural pouring in our intimate workshops.",
      shapeClass: "rounded-t-[200px] rounded-b-[40px] md:translate-y-6",
      restingIconBg: "bg-[#0F766E]/10",
      restingIconColor: "text-[#0F766E]",
    },
  ];

  return (
    <section 
      id="about" 
      className="py-36 bg-gradient-to-b from-[#EFE4D2] via-[#FAF6F0] to-[#EFE4D2] scroll-mt-20 overflow-hidden relative"
    >
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#B45309]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-[#B45309]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 lg:px-16 relative z-10">

        {/* Editorial Header */}
        <div className="max-w-3xl mb-25 text-center md:text-left">
         
          <p className="text-[10px] uppercase tracking-[6px] text-[#9A8F80] mb-4 font-semibold font-sans">
              Our Philosophy
            </p>
            
            {/* 2. Brand Standard Luxury Serif Title */}
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-light text-[#4F4A45] tracking-wide leading-none">
              About IMO CRAFT
            </h2>
            
            {/* 3. Gradient Brand Accent Divider (Color Accent) */}
            <div className="w-24 h-[1.5px] bg-gradient-to-r from-[#B45309] via-[#D97706]/50 to-transparent mt-8 mb-8" />

          <p className="text-[#6F6963] font-light text-base sm:text-lg leading-relaxed font-sans max-w-2xl">
            Where liquid polymers mirror the tides. We transform raw, geological elements, vibrant coastal pigments, and shimmering metals into luxury statement art.
          </p>
        </div>

        {/* Tightened Arch Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pb-16">
          {pillars.map((pillar, index) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={index}
                // FIXED height classes below (min-h-[440px] lg:min-h-[490px])
                className={`group relative bg-white/30 backdrop-blur-md p-10 lg:p-12 border border-[#4F4A45]/15 overflow-hidden flex flex-col justify-between min-h-[440px] lg:min-h-[490px] cursor-pointer transition-all duration-[700ms] ease-out hover:-translate-y-4 hover:border-transparent hover:shadow-[0_30px_60px_rgba(180,83,9,0.25)] ${pillar.shapeClass}`}
              >
                {/* Unified Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#692E0B] via-[#B45309] to-[#D97706] opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out -z-10" />

                {/* Sweeping Light Sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[1200ms] ease-in-out pointer-events-none" />

                {/* Main Identity Info - Removed flex-grow to stop pushing the button away */}
                <div className="flex flex-col items-center text-center mb-6">
                  
                  {/* Floating Icon */}
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-6 border border-[#4F4A45]/10 transition-all duration-500 group-hover:scale-110 group-hover:bg-white/15 group-hover:border-white/20 ${pillar.restingIconBg}`}>
                    <IconComponent
                      size={22}
                      strokeWidth={1.2}
                      className={`transition-colors duration-500 group-hover:text-white ${pillar.restingIconColor}`}
                    />
                  </div>

                  <span className="font-mono text-[9px] uppercase tracking-[4px] text-[#B45309] mb-2 group-hover:text-amber-300 transition-colors duration-500">
                    {pillar.tagline}
                  </span>

                  {/* Reduced mb-5 to mb-3 */}
                  <h3 className="text-2xl sm:text-3xl font-serif font-light text-[#4F4A45] mb-3 tracking-wide group-hover:text-white transition-colors duration-500">
                    {pillar.title}
                  </h3>

                  <p className="text-[#6F6963] text-sm font-light leading-relaxed font-sans max-w-[260px] group-hover:text-amber-50/80 transition-colors duration-500">
                    {pillar.description}
                  </p>
                </div>

                {/* Call to Action Container */}
                <div className="mt-auto flex justify-center">
                  <span className="relative text-[10px] uppercase tracking-[3px] text-[#4F4A45] group-hover:text-white py-2 font-semibold transition-all duration-500">
                    Explore Collection
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[1px] bg-[#4F4A45] group-hover:bg-white group-hover:w-16 transition-all duration-500" />
                  </span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}