import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1f1f1f] text-white">

      <div className="max-w-7xl mx-auto px-10 py-20">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Brand */}

          <div>

            <h2 className="text-3xl tracking-[5px] mb-5">
              IMO CRAFT
            </h2>

            <p className="text-gray-400 leading-8">
              Luxury handmade resin art designed to add beauty and elegance to
              every home.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4">

              <Link href="/">Home</Link>

              <Link href="/about">About</Link>

              <Link href="/products">Shop</Link>

              <Link href="/classes">Classes</Link>

              <Link href="/contact">Contact</Link>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl mb-6">
              Contact
            </h3>

            <p className="text-gray-400">
              Colombo, Sri Lanka
            </p>

            <p className="text-gray-400 mt-3">
              hello@imocraft.com
            </p>

            <p className="text-gray-400 mt-3">
              +94 71 234 5678
            </p>

          </div>

        </div>

        <div className="border-t border-gray-700 mt-16 pt-8 text-center text-gray-400">

          © {new Date().getFullYear()} IMO CRAFT. All Rights Reserved.

        </div>

      </div>

    </footer>
  );
}