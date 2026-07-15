import Image from "next/image";

const products = [
  {
    id: 1,
    image: "/images/pic1.jpg",
    name: "Flower Preservation",
    price: "LKR 8,500",
    description: "Preserve your precious bridal or ceremonial flowers forever in crystal clear, archival-grade resin.",
  },
  {
    id: 2,
    image: "/images/pic2.jpg",
    name: "Resin Stationeries",
    price: "LKR 2,500",
    description: "stationery accessories adorned with metallic leafing, perfect for modern study desks.",
  },
  {
    id: 3,
    image: "/images/pic3.jpg",
    name: "Shadow Box",
    price: "LKR 7,500",
    description: "Custom deep-profile resin shadow boxes designed to display and preserve layered memories in 3D.",
  },
  {
    id: 4,
    image: "/images/pic4.jpg",
    name: "Phone Covers",
    price: "LKR 3,200",
    description: "Personalized premium mobile covers displaying a polished gloss liquid-art design.",
  },
  {
    id: 5,
    image: "/images/pic5.jpg",
    name: "Vehicle Arts",
    price: "LKR 5,500",
    description: "fluid embellishments tailored for premium automotive components and custom accents.",
  },
  {
    id: 6,
    image: "/images/pic6.jpg",
    name: "Resin Clocks",
    price: "LKR 9,500",
    description: "Luxury signature wall timepieces with rich geode textures, gold numerals, and silent sweep motions.",
  },
  {
    id: 7,
    image: "/images/pic7.jpg",
    name: "Key Tags",
    price: "LKR 1,500",
    description:
      "Handcrafted resin key tags personalized with names, initials, flowers, or unique artistic designs.",
  },
  {
    id: 8,
    image: "/images/pic8.jpg",
    name: "Baby Memories",
    price: "LKR 12,500",
    description:
      "Preserve your baby's first memories with handcrafted keepsakes made to last a lifetime.",
  },
  {
    id: 9,
    image: "/images/pic9.jpg",
    name: "Phone Holder",
    price: "LKR 2,800",
    description:
      "Stylish resin phone holders combining functionality with elegant handcrafted artistic finishes.",
  },
  {
    id: 10,
    image: "/images/pic10.jpg",
    name: "Baby Shadow Box",
    price: "LKR 13,500",
    description:
      "A premium handcrafted shadow box designed to preserve your baby's treasured keepsakes beautifully.",
  },
  {
    id: 11,
    image: "/images/pic11.jpg",
    name: "Memory Arts",
    price: "LKR 10,500",
    description:
      "Transform meaningful photographs, flowers, and cherished objects into timeless personalized resin artwork.",
  },
];

export default function ResinArts() {
  return (
    <section id="resin-arts" className="py-32 bg-[#F8F5F1] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-8 lg:px-16">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-24">
          <p className="text-[10px] uppercase tracking-[4px] text-[#9A8F80] mb-3 font-semibold">
            The Atelier Collection
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-[#4F4A45] tracking-wide leading-tight">
            Curated Resin Art
          </h2>
          <div className="w-16 h-[1px] bg-[#9A8F80] mt-8 mb-6"></div>
          <p className="text-[#6F6963] font-light text-sm sm:text-base leading-relaxed">
            Each bespoke object is poured by hand, encapsulating liquid minerals and botanical preservation in timeless museum-grade resin.
          </p>
        </div>

        {/* Fine Art Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-10">
          {products.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col justify-between transition-all duration-500"
            >
              {/* Image Frame - Zero-radius minimal borders */}
              <div className="overflow-hidden relative aspect-3/4 w-full bg-[#f6efe4] mb-6 border border-[#4F4A45]/5">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04] ease-out"
                  sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                />
                {/* Subtle Luxury Card Overlay */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Text Frame */}
              <div className="flex flex-col pt-2">
                <div className="flex justify-between items-baseline gap-4 mb-2">
                  <h3 className="text-xl font-bold text-[#4F4A45] tracking-wide ">
                    {product.name}
                  </h3>
                  <span className="text-md font-semibold text-[#7A6F63] tracking-widest whitespace-nowrap">
                    {product.price}
                  </span>
                </div>

                <p className="text-[#6F6963] text-sm font-light leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Elegant Minimalist "Enquire/Buy" Line Button */}
                <button className="relative self-start text-[10px] uppercase tracking-[3px] text-[#4F4A45] py-2 font-medium cursor-pointer overflow-hidden transition-all duration-300 hover:text-[#9A8F80] group/btn">
                  Acquire Artpiece
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#4F4A45] transform scale-x-100 group-hover/btn:scale-x-0 transition-transform duration-300 origin-left" />
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#9A8F80] transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-right" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}