"use client";

import { useState } from "react";

type Product = {
  name: string;
  category: string;
  price: string;
  image: string;
};

const categories = [
  {
    name: "Heels",
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Flats",
    image:
      "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Loafers",
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Bridal Collection",
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
  },
];

const products: Product[] = [
  {
    name: "Aurelia Satin Heels",
    category: "Evening Heels",
    price: "Rs. 8,990",
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Noir Pointed Pumps",
    category: "Classic Pumps",
    price: "Rs. 9,500",
    image:
      "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Pearl Embellished Flats",
    category: "Luxury Flats",
    price: "Rs. 6,750",
    image:
      "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Verona Leather Loafers",
    category: "Premium Loafers",
    price: "Rs. 7,990",
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Rose Gold Bridal Heels",
    category: "Bridal Edit",
    price: "Rs. 11,500",
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Classic Nude Block Heels",
    category: "Everyday Elegance",
    price: "Rs. 8,250",
    image:
      "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=900&q=85",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bagCount, setBagCount] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fcf8f4] text-[#272023]">
      {/* Announcement Bar */}
      <div className="bg-[#5a1325] px-4 py-3 text-center text-xs font-medium tracking-[0.16em] text-[#f9e9d7] sm:text-sm">
        COMPLIMENTARY DELIVERY ON ORDERS ABOVE RS. 8,000
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#e8d8cd] bg-[#fcf8f4]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="flex flex-col leading-none">
            <span className="font-serif text-2xl font-semibold tracking-[0.18em] text-[#5a1325]">
              ÉLANÉ
            </span>
            <span className="mt-1 text-[9px] tracking-[0.34em] text-[#786367]">
              FOOTWEAR
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#4b3a3e] lg:flex">
            <a href="#" className="transition hover:text-[#a06a70]">
              Home
            </a>
            <a href="#new-arrivals" className="transition hover:text-[#a06a70]">
              New Arrivals
            </a>
            <a href="#collections" className="transition hover:text-[#a06a70]">
              Collections
            </a>
            <a href="#best-sellers" className="transition hover:text-[#a06a70]">
              Best Sellers
            </a>
            <a href="#about" className="transition hover:text-[#a06a70]">
              About
            </a>
            <a href="#contact" className="transition hover:text-[#a06a70]">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3 text-[#4b3a3e] sm:gap-4">
            <button
              aria-label="Search"
              className="hidden transition hover:text-[#a06a70] sm:block"
            >
              <span className="text-xl">⌕</span>
            </button>

            <button
              aria-label="Wishlist"
              className="hidden text-xl transition hover:text-[#a06a70] sm:block"
            >
              ♡
            </button>

            <button
              aria-label="Shopping bag"
              className="relative transition hover:text-[#a06a70]"
            >
              <span className="text-xl">♧</span>
              {bagCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#5a1325] text-[10px] text-white">
                  {bagCount}
                </span>
              )}
            </button>

            <button
              aria-label="Open menu"
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-2xl lg:hidden"
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#e8d8cd] bg-[#fcf8f4] px-6 py-5 lg:hidden">
            <div className="flex flex-col gap-4 text-sm font-medium">
              {["Home", "New Arrivals", "Collections", "Best Sellers", "About", "Contact"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    onClick={() => setMenuOpen(false)}
                    className="transition hover:text-[#a06a70]"
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="relative isolate min-h-[700px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=2000&q=90"
          alt="Premium ladies footwear"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#32101b]/90 via-[#4c1928]/55 to-transparent" />

        <div className="mx-auto flex min-h-[700px] max-w-7xl items-center px-6 py-20 lg:px-8">
          <div className="max-w-2xl text-[#fff8f0]">
            <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-[#edc9b3] sm:text-sm">
              THE SIGNATURE COLLECTION
            </p>
            <h1 className="font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-8xl">
              Step Into
              <br />
              Timeless Elegance
            </h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-[#f4e3d8] sm:text-lg">
              Discover refined silhouettes, exquisite craftsmanship and effortless
              comfort made for every remarkable moment.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#best-sellers"
                className="bg-[#f1d2b9] px-6 py-3 text-sm font-semibold tracking-wide text-[#4d1625] transition hover:bg-white"
              >
                Shop Collection
              </a>
              <a
                href="#new-arrivals"
                className="border border-[#f7ddcd] px-6 py-3 text-sm font-semibold tracking-wide text-white transition hover:bg-white hover:text-[#4d1625]"
              >
                Explore New Arrivals
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="collections" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-[#a06a70]">
              CURATED FOR YOU
            </p>
            <h2 className="mt-3 font-serif text-4xl text-[#4d1625] sm:text-5xl">
              Shop By Collection
            </h2>
          </div>
          <a
            href="#best-sellers"
            className="text-sm font-semibold text-[#5a1325] underline underline-offset-4"
          >
            View All Collections
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <a
              href="#best-sellers"
              key={category.name}
              className="group relative h-[360px] overflow-hidden bg-[#e8d8cd]"
            >
              <img
                src={category.image}
                alt={category.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#35111c]/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 p-6 text-white">
                <h3 className="font-serif text-3xl">{category.name}</h3>
                <span className="mt-2 inline-block text-sm font-medium text-[#f7dac7] transition group-hover:translate-x-1">
                  Explore Collection →
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* New Arrival Banner */}
      <section
        id="new-arrivals"
        className="bg-[#ead7c8] px-5 py-16 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=1200&q=85"
              alt="New ladies shoe arrival"
              className="h-[380px] w-full object-cover sm:h-[480px]"
            />
          </div>

          <div className="max-w-xl lg:px-10">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#9e6870]">
              JUST LANDED
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-[#4d1625] sm:text-5xl">
              Designed For Your
              <br />
              Most Beautiful Moments
            </h2>
            <p className="mt-6 leading-7 text-[#634b50]">
              Our newest edit celebrates feminine confidence through polished details,
              elevated textures and exceptional comfort.
            </p>
            <a
              href="#best-sellers"
              className="mt-8 inline-block bg-[#5a1325] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#7b2940]"
            >
              Discover The Edit
            </a>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="best-sellers" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#a06a70]">
            MOST LOVED
          </p>
          <h2 className="mt-3 font-serif text-4xl text-[#4d1625] sm:text-5xl">
            Best Sellers
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[#786367]">
            Icons of elegance, chosen by women who make every step count.
          </p>
        </div>

        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.name} className="group">
              <div className="relative h-[390px] overflow-hidden bg-[#f0e3da] sm:h-[460px]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <button
                  aria-label={`Add ${product.name} to wishlist`}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl text-[#5a1325] transition hover:bg-[#5a1325] hover:text-white"
                >
                  ♡
                </button>
              </div>

              <div className="pt-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#a06a70]">
                      {product.category}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-[#3e2028]">
                      {product.name}
                    </h3>
                  </div>
                  <p className="whitespace-nowrap text-sm font-bold text-[#5a1325]">
                    {product.price}
                  </p>
                </div>

                <button
                  onClick={() => setBagCount((current) => current + 1)}
                  className="mt-5 w-full border border-[#5a1325] py-3 text-sm font-semibold text-[#5a1325] transition hover:bg-[#5a1325] hover:text-white"
                >
                  Add to Bag
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Brand Values */}
      <section id="about" className="bg-[#352128] px-5 py-20 text-[#f9eee6] lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#e5bda9]">
              THE ÉLANÉ PROMISE
            </p>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
              Crafted To Carry You Beautifully
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Premium Craftsmanship", "Thoughtfully finished with detail, precision and care."],
              ["02", "Comfortable Fit", "Designed to feel as beautiful as it looks, all day long."],
              ["03", "Luxury Designs", "A refined edit of timeless and contemporary silhouettes."],
              ["04", "Nationwide Delivery", "Your selected pair delivered safely across Pakistan."],
            ].map(([number, title, text]) => (
              <div key={number} className="border-t border-[#7d6068] pt-5">
                <span className="text-sm text-[#e5bda9]">{number}</span>
                <h3 className="mt-4 font-serif text-2xl">{title}</h3>
                <p className="mt-3 leading-7 text-[#d8c5bf]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="contact" className="bg-[#f4e4d8] px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#a06a70]">
            PRIVATE ACCESS
          </p>
          <h2 className="mt-4 font-serif text-4xl text-[#4d1625] sm:text-5xl">
            Enter The ÉLANÉ World
          </h2>
          <p className="mt-5 leading-7 text-[#70565b]">
            Be the first to discover new collections, exclusive edits and special
            offers.
          </p>

          <form
            onSubmit={handleSubscribe}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
              className="min-h-12 flex-1 border border-[#caa9a0] bg-white px-4 text-sm outline-none transition focus:border-[#5a1325]"
            />
            <button
              type="submit"
              className="min-h-12 bg-[#5a1325] px-7 text-sm font-semibold text-white transition hover:bg-[#7b2940]"
            >
              Subscribe
            </button>
          </form>

          {subscribed && (
            <p className="mt-4 text-sm font-medium text-[#5a1325]">
              Thank you — you are now part of the ÉLANÉ world.
            </p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#24191d] px-5 py-14 text-[#eadbd2] lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-3xl tracking-[0.12em] text-[#f3d8c5]">ÉLANÉ</p>
            <p className="mt-4 max-w-xs text-sm leading-6 text-[#bda9a5]">
              Refined footwear for the woman who walks with elegance and intention.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#f3d8c5]">
              QUICK LINKS
            </h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-[#c5b1ac]">
              <a href="#" className="hover:text-white">Home</a>
              <a href="#collections" className="hover:text-white">Collections</a>
              <a href="#best-sellers" className="hover:text-white">Best Sellers</a>
              <a href="#about" className="hover:text-white">Our Story</a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#f3d8c5]">
              CUSTOMER CARE
            </h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-[#c5b1ac]">
              <a href="#" className="hover:text-white">Shipping & Delivery</a>
              <a href="#" className="hover:text-white">Returns & Exchanges</a>
              <a href="#" className="hover:text-white">Size Guide</a>
              <a href="#contact" className="hover:text-white">Contact Us</a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#f3d8c5]">
              FOLLOW ÉLANÉ
            </h3>
            <div className="mt-4 flex gap-3">
              {["in", "f", "p"].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  aria-label={`Social media ${icon}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#80676a] text-sm transition hover:border-[#f3d8c5] hover:bg-[#f3d8c5] hover:text-[#24191d]"
                >
                  {icon}
                </a>
              ))}
            </div>
            <p className="mt-5 text-sm text-[#c5b1ac]">hello@elanefootwear.com</p>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-[#514044] pt-6 text-xs text-[#a8928e] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ÉLANÉ Footwear. All rights reserved.</p>
          <p>Made with elegance in Pakistan.</p>
        </div>
      </footer>
    </main>
  );
}