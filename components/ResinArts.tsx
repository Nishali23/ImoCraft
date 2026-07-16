import Image from "next/image";
import { ArrowRight } from "lucide-react";

const products = [
  {
    id: 1,
    image: "/images/pic1.jpg",
    name: "Flower Preservation",
    price: "LKR 8,500",
    italicSubtitle: "Eternal Petals",
    minimalDescription: "Pure. Preserved. Everlasting.",
  },
  {
    id: 2,
    image: "/images/pic2.jpg",
    name: "Resin Stationeries",
    price: "LKR 2,500",
    italicSubtitle: "Gilded Obsidian",
    minimalDescription: "Refined. Metallic. Modern.",
  },
  {
    id: 3,
    image: "/images/pic3.jpg",
    name: "Shadow Box",
    price: "LKR 7,500",
    italicSubtitle: "Layered Dimensions",
    minimalDescription: "Deep. Structural. Artistic.",
  },
  {
    id: 4,
    image: "/images/pic4.jpg",
    name: "Phone Covers",
    price: "LKR 3,200",
    italicSubtitle: "Liquid Marble",
    minimalDescription: "Sleek. Fluid. Personalized.",
  },
  {
    id: 5,
    image: "/images/pic5.jpg",
    name: "Vehicle Arts",
    price: "LKR 5,500",
    italicSubtitle: "Carbon Flow",
    minimalDescription: "Dynamic. Glossy. Bold.",
  },
  {
    id: 6,
    image: "/images/pic6.jpg",
    name: "Resin Clocks",
    price: "LKR 9,500",
    italicSubtitle: "Geode Timepieces",
    minimalDescription: "Luxurious. Silent. Textured.",
  },
  {
    id: 7,
    image: "/images/pic7.jpg",
    name: "Key Tags",
    price: "LKR 1,500",
    italicSubtitle: "Petite Crystals",
    minimalDescription: "Charming. Intricate. Handcrafted.",
  },
  {
    id: 8,
    image: "/images/pic8.jpg",
    name: "Baby Memories",
    price: "LKR 12,500",
    italicSubtitle: "Cherished Infancy",
    minimalDescription: "Tender. Timeless. Precious.",
  },
  {
    id: 9,
    image: "/images/pic9.jpg",
    name: "Phone Holder",
    price: "LKR 2,800",
    italicSubtitle: "Easel Stand",
    minimalDescription: "Sculptural. Minimal. Elegant.",
  },
  {
    id: 10,
    image: "/images/pic10.jpg",
    name: "Baby Shadow Box",
    price: "LKR 13,500",
    italicSubtitle: "Nursery Keepsakes",
    minimalDescription: "Soft. Beautiful. Anchored.",
  },
  {
    id: 11,
    image: "/images/pic11.jpg",
    name: "Memory Arts",
    price: "LKR 10,500",
    italicSubtitle: "Captured Nostalgia",
    minimalDescription: "Vivid. Reflective. Golden.",
  },
];

// 4 Warm, Golden/Yellowish Theme Configurations
const cardThemes = [
  {
    cardBg: "bg-[#FAF5EE]",
    accentBg: "bg-[#B45309]",
    titleColor: "text-[#4F4A45]",
    subColor: "text-[#8F7455]",
  },
  {
    cardBg: "bg-[#FAF2E5]",
    accentBg: "bg-[#D97706]",
    titleColor: "text-[#5E3C0F]",
    subColor: "text-[#BD8D4E]",
  },
  {
    cardBg: "bg-[#F5EFEA]",
    accentBg: "bg-[#A35C37]",
    titleColor: "text-[#4A2F2B]",
    subColor: "text-[#8C625E]",
  },
  {
    cardBg: "bg-[#F4EFE5]",
    accentBg: "bg-[#926F34]",
    titleColor: "text-[#423219]",
    subColor: "text-[#A08152]",
  },
];

export default function ResinArts() {
  return (
    <section 
      id="resin-arts" 
      className="py-36 bg-white scroll-mt-20 relative"
    >
      <div className="max-w-7xl mx-auto px-8 lg:px-16">
        
        {/* Minimal Editorial Header */}
        <div className="max-w-3xl mb-24 text-center md:text-left">

          


            <p className="text-[10px] uppercase tracking-[6px] text-[#9A8F80] mb-4 font-semibold font-sans">
              The Atelier Series
            </p>
            
            {/* 2. Brand Standard Luxury Serif Title */}
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-light text-[#4F4A45] tracking-wide leading-none">
              Our Fine Creations
            </h2>
            
            {/* 3. Gradient Brand Accent Divider (Color Accent) */}
            <div className="w-24 h-[1.5px] bg-gradient-to-r from-[#B45309] via-[#D97706]/50 to-transparent mt-8 mb-8" />

        </div>

        {/* Dynamic Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {products.map((product, index) => {
            const theme = cardThemes[index % cardThemes.length];

            return (
              <div
                key={product.id}
                className={`group ${theme.cardBg} p-8 pb-9 rounded-[44px] flex flex-col justify-between min-h-[520px] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(180,83,9,0.04)]`}
              >
                {/* Card Top: Typography */}
                <div className="text-center mb-6">
                  
                  
                  <h3 className={`text-3xl font-serif font-semibold tracking-wide ${theme.titleColor}`}>
                    {product.name}
                  </h3>
                  
                  <span className={`font-serif italic text-lg block mt-1 ${theme.subColor}`}>
                    {product.italicSubtitle}
                  </span>

                  
                </div>

                {/* 
                  Card Middle: FLOATING MUSEUM MOUNT FRAME
                  - Using bg-white/80 backdrop creates high contrast so the product pops.
                  - Added p-6 padding so image edges never touch the card frame.
                */}
                <div className="relative aspect-square w-full rounded-[30px] overflow-hidden border border-white/40 shadow-sm mb-8 bg-white/80 flex items-center justify-center p-6">
                  <div className="relative w-full h-full">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      // Switched from object-cover to object-contain to display 100% of the image
                      className="object-contain transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                    />
                  </div>
                </div>

                {/* Card Bottom: Minimal Description & Wordless Arrow Button */}
                <div className="flex justify-between items-end px-1 pt-2">
  {/* Left Side: Stacked Description & Price */}
  <div className="flex flex-col gap-1.5">
    {/* 3-word minimal tagline */}
    <p className={`font-serif text-sm italic tracking-wide opacity-90 ${theme.titleColor}`}>
      {product.minimalDescription}
    </p>
    {/* Price Tag */}
    <span className={`font-sans text-md font-semibold tracking-wider opacity-75 ${theme.titleColor}`}>
      {product.price}
    </span>
  </div>

  {/* Right Side: Wordless Circular Button */}
  <button 
    aria-label={`View ${product.name}`}
    className={`w-11 h-11 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110 shadow-sm cursor-pointer shrink-0 ${theme.accentBg}`}
  >
    <ArrowRight size={18} strokeWidth={2.5} />
  </button>
</div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}