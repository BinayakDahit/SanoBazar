import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const categories = [
  { name: "Men", img: "/images/Men.jpg", slug: "men" },
  { name: "Women", img: "/images/Women.jpg", slug: "women" },
  { name: "Shoes", img: "/images/Shoes.jpg", slug: "shoes" },
  { name: "Accessories", img: "/images/Accessories.jpg", slug: "accessories" },
  { name: "Casual shoes", img: "/images/CasualShoes.jpg", slug: "shoes" },
  { name: "Running", img: "/images/RunningShoes.jpg", slug: "shoes" },
  { name: "Watches", img: "/images/WristWatch.png", slug: "accessories" },
  { name: "Sunglasses", img: "/images/Sunglass.jpg", slug: "accessories" },
];

const flashProducts = [
  { name: "Classic Men’s Jacket", price: 2499, oldPrice: 3499, discount: "-29%", img: "/images/Men_Jacket.jpg" },
  { name: "Everyday Women’s Dress", price: 1899, oldPrice: 2799, discount: "-32%", img: "/images/Women_Dress.jpg" },
  { name: "Casual Walking Shoes", price: 2199, oldPrice: 3200, discount: "-31%", img: "/images/CasualShoes.jpg" },
  { name: "Minimal Wrist Watch", price: 1299, oldPrice: 1999, discount: "-35%", img: "/images/WristWatch.png" },
  { name: "Classic Sunglasses", price: 799, oldPrice: 1499, discount: "-47%", img: "/images/Sunglass.jpg" },
  { name: "Smart Everyday Shirt", price: 999, oldPrice: 1599, discount: "-38%", img: "/images/Men_Shirt.png" },
];

const collections = [
  { title: "Women’s Picks", text: "Fresh fits for every plan", img: "/images/Women_Top.jpg", slug: "women" },
  { title: "Easy Footwear", text: "Comfort, from 8 am to late", img: "/images/Shoes.jpg", slug: "shoes" },
  { title: "Daily Accessories", text: "Small details, big style", img: "/images/Accessories.jpg", slug: "accessories" },
];

const Home = () => {
  const [secondsLeft, setSecondsLeft] = useState(4 * 60 * 60 + 38 * 60 + 20);

  useEffect(() => {
    const id = setInterval(() => setSecondsLeft((value) => (value > 0 ? value - 1 : 4 * 60 * 60)), 1000);
    return () => clearInterval(id);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <main className="min-h-screen bg-[#f4f1ea]">
      <section className="mx-auto max-w-7xl px-3 py-4 md:px-4">
        <div className="grid gap-3 md:grid-cols-[220px_minmax(0,1fr)_220px]">
          <aside className="hidden rounded-lg border border-[#e5dfd2] bg-white p-2 md:block">
            {["Fashion & Lifestyle", "Men’s Fashion", "Women’s Fashion", "Shoes & Bags", "Accessories", "New Arrivals", "Best Sellers", "Flash Deals"].map((item, index) => (
              <Link key={item} to="/products" className="flex items-center gap-3 rounded-md px-3 py-2 text-[13px] font-semibold text-[#4e4a44] hover:bg-[#f8ece8] hover:text-[#b62b2b]">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#f3eee4] text-[10px] font-black text-[#b62b2b]">0{index + 1}</span>
                {item}
              </Link>
            ))}
          </aside>

          <div className="relative min-h-[330px] overflow-hidden rounded-lg bg-[#b62b2b] md:min-h-[390px]">
            <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 85% 20%, rgba(255,255,255,.18) 0 70px, transparent 71px), radial-gradient(circle at 15% 100%, rgba(255,211,174,.18) 0 120px, transparent 121px)" }} />
            <div className="absolute right-0 bottom-0 h-[92%] w-[58%] md:w-[52%]">
              <img src="/images/Home_rightImg..png" alt="Featured fashion" className="h-full w-full object-contain object-bottom" />
            </div>
            <div className="relative z-10 max-w-[58%] px-6 py-9 text-white md:px-10 md:py-12">
              <p className="text-[11px] font-black uppercase tracking-[0.24em] text-[#f6d39c]">Sano Bazar / 2026</p>
              <h1 className="mt-3 text-4xl font-black leading-[0.95] tracking-tight md:text-6xl">STYLE<br />THE SMALL<br />MOMENTS</h1>
              <p className="mt-5 max-w-sm text-sm text-[#f8dcd9]">Everyday looks with a local soul.</p>
              <Link to="/products" className="mt-6 inline-block rounded-md bg-[#f3bd57] px-5 py-3 text-sm font-black text-[#252321] shadow-lg">
                Shop now →
              </Link>
            </div>
          </div>

          <div className="hidden grid-rows-2 gap-3 md:grid">
            <Link to="/products?category=women" className="relative overflow-hidden rounded-lg bg-[#252321] p-5 text-white">
              <p className="relative z-10 text-xs font-black uppercase tracking-widest text-[#efaaa5]">New in</p>
              <h2 className="relative z-10 mt-2 text-xl font-black">Women’s edit</h2>
              <img src="/images/Women_Dress.jpg" alt="" className="absolute bottom-0 right-[-15px] h-[78%] w-[70%] object-cover object-top opacity-90" />
            </Link>
            <Link to="/products?category=shoes" className="relative overflow-hidden rounded-lg bg-[#efdfc9] p-5 text-[#252321]">
              <p className="relative z-10 text-xs font-black uppercase tracking-widest text-[#b62b2b]">Step in</p>
              <h2 className="relative z-10 mt-2 text-xl font-black">Daily shoes</h2>
              <img src="/images/Shoes.jpg" alt="" className="absolute bottom-0 right-[-15px] h-[78%] w-[70%] object-cover opacity-90" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-3 pb-4 md:px-4">
        <div className="grid grid-cols-4 gap-2 rounded-lg border border-[#e5dfd2] bg-white p-2 md:grid-cols-8 md:p-3">
          {categories.map((category) => (
            <Link key={`${category.name}-${category.slug}`} to={`/products?category=${category.slug}`} className="group text-center">
              <div className="mx-auto h-14 w-14 overflow-hidden rounded-full border-2 border-transparent bg-[#f1ede5] transition group-hover:border-[#b62b2b] md:h-16 md:w-16">
                <img src={category.img} alt={category.name} className="h-full w-full object-cover" />
              </div>
              <p className="mt-2 text-[11px] font-bold leading-4 md:text-xs">{category.name}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-3 pb-4 md:px-4">
        <div className="rounded-lg bg-white">
          <div className="flex flex-wrap items-center gap-3 border-b border-[#eee9df] px-4 py-3">
            <h2 className="text-lg font-black text-[#b62b2b]">Flash sale</h2>
            <span className="rounded-full bg-[#f5dfdc] px-2 py-1 text-[10px] font-black uppercase text-[#a02929]">Ends soon</span>
            <div className="ml-auto flex items-center gap-1 text-sm font-black">
              {[hours, minutes, seconds].map((unit, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <span className="text-[#a8a092]">:</span>}
                  <span className="grid h-8 min-w-8 place-items-center rounded bg-[#252321] px-1 text-white">{unit}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-px bg-[#eee9df] md:grid-cols-3 lg:grid-cols-6">
            {flashProducts.map((product) => (
              <Link key={product.name} to="/products" className="group relative bg-white p-3 transition hover:z-10 hover:shadow-xl md:p-4">
                <span className="absolute right-3 top-3 z-10 rounded bg-[#b62b2b] px-2 py-1 text-[10px] font-black text-white">{product.discount}</span>
                <div className="h-36 overflow-hidden md:h-44">
                  <img src={product.img} alt={product.name} className="h-full w-full object-contain transition duration-300 group-hover:scale-105" />
                </div>
                <h3 className="mt-3 line-clamp-2 text-xs leading-5 text-[#403d38] md:text-sm">{product.name}</h3>
                <p className="mt-2 text-base font-black text-[#b62b2b]">Rs. {product.price.toLocaleString()}</p>
                <p className="mt-1 text-[11px] text-[#a7a095] line-through">Rs. {product.oldPrice.toLocaleString()}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-3 pb-4 md:px-4">
        <div className="grid gap-3 md:grid-cols-3">
          {collections.map((collection) => (
            <Link key={collection.title} to={`/products?category=${collection.slug}`} className="group relative min-h-52 overflow-hidden rounded-lg bg-[#252321] p-6 text-white">
              <div className="relative z-10 max-w-[55%]">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#efaaa5]">Sano edit</p>
                <h2 className="mt-2 text-2xl font-black">{collection.title}</h2>
                <p className="mt-2 text-xs text-[#d7d1c7]">{collection.text}</p>
                <span className="mt-5 inline-block rounded-md bg-white px-4 py-2 text-xs font-black text-[#252321]">Shop edit</span>
              </div>
              <img src={collection.img} alt="" className="absolute bottom-0 right-0 h-[88%] w-[52%] object-cover object-top transition duration-500 group-hover:scale-105" />
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-3 pb-10 md:px-4">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#b62b2b]">Picked for you</p>
            <h2 className="mt-1 text-xl font-black md:text-2xl">Just for you</h2>
          </div>
          <Link to="/products" className="text-xs font-black text-[#b62b2b]">View all →</Link>
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3 lg:grid-cols-6">
          {[...flashProducts].reverse().map((product, index) => (
            <Link key={`recommended-${product.name}`} to="/products" className="group rounded-lg border border-[#eee9df] bg-white p-3 hover:shadow-lg">
              <div className="h-36 overflow-hidden rounded-md bg-[#f7f4ee] md:h-44">
                <img src={product.img} alt={product.name} className="h-full w-full object-contain transition group-hover:scale-105" />
              </div>
              <p className="mt-3 line-clamp-2 text-xs leading-5 text-[#4d4943]">{product.name}</p>
              <p className="mt-2 text-sm font-black text-[#b62b2b]">Rs. {(product.price - index * 50).toLocaleString()}</p>
              <p className="mt-1 text-[10px] text-[#81796d]">★ 4.{8 - (index % 3)} · Nepal</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
