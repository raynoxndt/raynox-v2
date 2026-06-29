import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, Phone, ChevronRight,
  Shield, Award, Clock, Headphones, Globe, Zap,
  Magnet, Box, Flame, ShieldAlert, ScanLine, Layers, Blocks } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { heroConfig } from "@/config/heroConfig";
import { categories } from "@/data/categories";
import { getFeaturedProducts, products } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";
import StatsCounter from "@/components/sections/StatsCounter";
import ProductCarousel from "@/components/sections/ProductCarousel";

const iconMap: Record<string, React.ElementType> = {
  Magnet, Box, Flame, ShieldAlert, ScanLine, Layers, Blocks,
};

const industries = [
  { name: "Oil & Gas", icon: "⛽" },
  { name: "Petrochemical", icon: "🏭" },
  { name: "Power Plants", icon: "⚡" },
  { name: "Steel Industry", icon: "🔩" },
  { name: "Manufacturing", icon: "⚙️" },
  { name: "Automotive", icon: "🚗" },
  { name: "Railways", icon: "🚂" },
  { name: "Shipbuilding", icon: "🚢" },
  { name: "Aerospace", icon: "✈️" },
  { name: "Construction", icon: "🏗️" },
  { name: "Fabrication", icon: "🔧" },
  { name: "Defence", icon: "🛡️" },
  { name: "Research & Education", icon: "🔬" },
  { name: "Quality Inspection", icon: "📋" },
];

const reasons = [
  { icon: Shield, title: "Genuine Equipment", desc: "All products sourced directly from authorised manufacturers with full certification." },
  { icon: Award, title: "Industry Expertise", desc: "Deep technical knowledge of NDT applications across all major industries." },
  { icon: Clock, title: "Fast Delivery", desc: "Efficient supply chain delivering products across India within committed timelines." },
  { icon: Headphones, title: "Technical Support", desc: "After-sales support, equipment guidance, and calibration services." },
  { icon: Globe, title: "Pan-India Supply", desc: "Offices in Kerala, Karnataka, Gujarat and Maharashtra. Delivering across India." },
  { icon: Zap, title: "Competitive Pricing", desc: "Best-value pricing through direct manufacturer relationships and volume purchasing." },
];

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-[#091d4d] via-[#0F2B6F] to-[#1a3d8f] overflow-hidden pt-24">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-10 bg-blue-400" />
                <span className="text-blue-300 text-xs font-bold uppercase tracking-[0.25em]">Trusted NDT Equipment Supplier</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] mb-6">
                {heroConfig.headline}
              </h1>
              <p className="text-white/65 text-lg leading-relaxed mb-8 max-w-xl">{heroConfig.subheadline}</p>
              <div className="flex flex-wrap gap-4">
                <Link href={heroConfig.primaryButton.href} className="inline-flex items-center gap-2 bg-white text-[#0F2B6F] font-bold px-7 py-4 rounded-sm hover:bg-gray-100 transition-colors shadow-xl">
                  {heroConfig.primaryButton.label} <ArrowRight size={17} />
                </Link>
                <Link href={heroConfig.secondaryButton.href} className="inline-flex items-center gap-2 bg-white/10 border border-white/25 hover:bg-white/20 text-white font-semibold px-7 py-4 rounded-sm transition-colors">
                  {heroConfig.secondaryButton.label}
                </Link>
              </div>
              <div className="flex flex-wrap gap-5 mt-8">
                {["Genuine Products", "Pan-India Delivery", "Technical Support"].map(i => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle size={14} className="text-blue-300" />
                    <span className="text-white/65 text-sm">{i}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats grid */}
            <div className="hidden lg:block">
              <div className="grid grid-cols-2 gap-4">
                {siteConfig.stats.map(s => (
                  <div key={s.label} className="bg-white/5 border border-white/10 rounded-sm p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
                    <div className="text-4xl font-black text-white mb-1">{s.value}</div>
                    <div className="text-white/50 text-xs uppercase tracking-wider">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 bg-white/5 border border-white/10 rounded-sm p-5">
                <p className="text-white/35 text-xs uppercase tracking-widest mb-3">Offices Across India</p>
                <div className="flex flex-wrap gap-2">
                  {siteConfig.offices.map(o => (
                    <span key={o.city} className="bg-white/10 text-white/70 text-xs px-3 py-1 rounded-sm border border-white/10">{o.city}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none"><path d="M0 60L1440 60L1440 30C1200 0 960 0 720 30C480 60 240 60 0 30L0 60Z" fill="#F4F6FB"/></svg>
        </div>
      </section>

      {/* PRODUCT CAROUSEL */}
      <section className="py-12 bg-[#F4F6FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-blue-600 text-xs font-bold uppercase tracking-[0.2em]">Featured Products</span>
              <h2 className="text-2xl font-black text-[#0F2B6F] mt-1">Explore Our Equipment</h2>
            </div>
            <Link href="/products" className="hidden sm:flex items-center gap-1.5 text-[#0F2B6F] font-semibold text-sm hover:text-blue-600 transition-colors group">
              View All <ChevronRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
        <ProductCarousel products={products} />
      </section>

      {/* STATS */}
      <StatsCounter stats={siteConfig.stats} />

      {/* ABOUT */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-10 bg-blue-500" />
                <span className="text-blue-600 text-xs font-bold uppercase tracking-[0.2em]">About Raynox NDT</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#0F2B6F] leading-tight mb-5">
                Your Specialist NDT Equipment Partner Across India
              </h2>
              <p className="text-gray-500 text-base leading-relaxed mb-4">
                Raynox NDT Solutions is a dedicated supplier and reseller of Non-Destructive Testing equipment and inspection solutions. We work with the world's leading manufacturers to deliver certified, high-performance instruments to industries across India.
              </p>
              <p className="text-gray-500 text-base leading-relaxed mb-7">
                With offices in Kerala, Karnataka, Gujarat, and Maharashtra, we provide fast, reliable supply of the complete NDT equipment spectrum — from magnetic particle inspection to radiographic testing, calibration blocks to radiation safety instruments.
              </p>
              <div className="space-y-2.5">
                {["Authorised reseller of 35+ global NDT brands", "Technical consultation on equipment selection", "Calibration and repair services available", "Pan-India delivery from 4 offices"].map(i => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle size={10} className="text-blue-600" />
                    </div>
                    <span className="text-gray-600 text-sm">{i}</span>
                  </div>
                ))}
              </div>
              <Link href="/about" className="mt-7 inline-flex items-center gap-2 text-[#0F2B6F] font-bold text-sm border-b-2 border-blue-400 pb-0.5 hover:text-blue-600 transition-colors group">
                Learn more about us <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="bg-[#0F2B6F] rounded-sm p-8 relative overflow-hidden">
              <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
              <div className="relative z-10">
                <p className="text-blue-300 text-xs font-bold uppercase tracking-[0.2em] mb-6">Why Clients Choose Raynox</p>
                <div className="space-y-4">
                  {[{ label: "Equipment Reliability", pct: 98 }, { label: "On-Time Delivery", pct: 96 }, { label: "Client Satisfaction", pct: 98 }].map(b => (
                    <div key={b.label}>
                      <div className="flex justify-between mb-1.5">
                        <span className="text-white/80 text-sm">{b.label}</span>
                        <span className="text-blue-300 font-bold text-sm">{b.pct}%</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-400 to-blue-300 rounded-full" style={{ width: `${b.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                  {[{ v: "500+", l: "Products" }, { v: "35+", l: "Brands" }, { v: "4", l: "Offices" }, { v: "14+", l: "Industries" }].map(s => (
                    <div key={s.l} className="text-center">
                      <div className="text-2xl font-black text-white">{s.v}</div>
                      <div className="text-white/45 text-xs mt-0.5">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="py-20 bg-[#F4F6FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-[0.2em]">Product Range</span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0F2B6F] mt-2">Complete NDT Equipment Categories</h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-base">From magnetic particle inspection to radiographic testing — we supply the full spectrum of NDT equipment.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {categories.map(cat => {
              const Icon = iconMap[cat.icon] || Box;
              return (
                <Link key={cat.slug} href={`/products#${cat.slug}`}
                  className="bg-white border border-gray-100 rounded-sm p-5 hover:border-[#0F2B6F] hover:shadow-lg hover:shadow-[#0F2B6F]/10 transition-all duration-200 group">
                  <div className="w-10 h-10 bg-[#0F2B6F]/8 rounded-sm flex items-center justify-center mb-3 group-hover:bg-[#0F2B6F] transition-colors">
                    <Icon size={18} className="text-[#0F2B6F] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-[#0F2B6F] font-bold text-sm leading-snug mb-1.5">{cat.name}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">{cat.description}</p>
                  <div className="mt-3 flex items-center gap-1 text-blue-600 text-xs font-semibold group-hover:gap-2 transition-all">
                    View Products <ArrowRight size={11} />
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link href="/products" className="inline-flex items-center gap-2 bg-[#0F2B6F] text-white font-semibold px-8 py-3.5 rounded-sm hover:bg-[#1a3d8f] transition-colors">
              Browse All Products <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-[#0F2B6F] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "50px 50px" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-300 text-xs font-bold uppercase tracking-[0.2em]">Why Raynox NDT</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-2">Built on Expertise. Delivered with Precision.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {reasons.map(r => {
              const Icon = r.icon;
              return (
                <div key={r.title} className="bg-white/5 border border-white/10 rounded-sm p-6 hover:bg-white/10 transition-colors group">
                  <div className="w-11 h-11 bg-blue-400/15 rounded-sm flex items-center justify-center mb-4 group-hover:bg-blue-400/25 transition-colors">
                    <Icon size={20} className="text-blue-300" />
                  </div>
                  <h3 className="text-white font-bold text-sm mb-2">{r.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{r.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-[0.2em]">Industries We Serve</span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0F2B6F] mt-2">Trusted Across Critical Sectors</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">Our NDT equipment supports inspection professionals across the most demanding industrial environments in India.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {industries.map(ind => (
              <Link key={ind.name} href="/industries"
                className="flex flex-col items-center gap-2 p-4 bg-[#F4F6FB] border border-gray-100 rounded-sm hover:bg-[#0F2B6F] hover:border-[#0F2B6F] transition-all duration-200 group text-center">
                <span className="text-2xl">{ind.icon}</span>
                <span className="text-[#0F2B6F] group-hover:text-white text-xs font-semibold leading-tight transition-colors">{ind.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-20 bg-[#F4F6FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-blue-600 text-xs font-bold uppercase tracking-[0.2em]">Top Products</span>
              <h2 className="text-3xl font-black text-[#0F2B6F] mt-1">Featured Equipment</h2>
            </div>
            <Link href="/products" className="hidden sm:flex items-center gap-1.5 text-[#0F2B6F] font-semibold text-sm hover:text-blue-600 transition-colors group">
              View All <ChevronRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {featured.slice(0, 8).map(p => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      {/* SERVICES BRIEF */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-[0.2em]">Our Services</span>
            <h2 className="text-3xl font-black text-[#0F2B6F] mt-2">Beyond Equipment Supply</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Equipment Supply", desc: "Complete range of NDT instruments from 35+ global manufacturers. Genuine, certified, and factory-calibrated.", icon: "📦", href: "/services" },
              { title: "Calibration Services", desc: "Instrument calibration to maintain accuracy and compliance with industry standards and codes.", icon: "🎯", href: "/services" },
              { title: "Repair Services", desc: "Repair and maintenance of NDT equipment to minimise downtime and extend instrument life.", icon: "🔧", href: "/services" },
            ].map(s => (
              <Link key={s.title} href={s.href} className="border border-gray-100 rounded-sm p-6 hover:border-[#0F2B6F] hover:shadow-lg transition-all duration-200 group">
                <span className="text-3xl mb-4 block">{s.icon}</span>
                <h3 className="text-[#0F2B6F] font-bold text-base mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                <div className="mt-4 flex items-center gap-1 text-blue-600 text-sm font-semibold group-hover:gap-2 transition-all">
                  Learn more <ArrowRight size={13} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#F4F6FB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-[#0F2B6F] to-[#1a3d8f] rounded-sm p-12 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
            <div className="relative z-10">
              <span className="text-blue-300 text-xs font-bold uppercase tracking-[0.25em] mb-3 block">Get Started</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Request a Quote for Your NDT Equipment</h2>
              <p className="text-white/65 text-base mb-8 max-w-xl mx-auto">Tell us what you need. Our team responds with a competitive quote within 24 hours.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-white text-[#0F2B6F] font-bold px-8 py-4 rounded-sm hover:bg-gray-100 transition-colors">
                  Request a Quote <ArrowRight size={17} />
                </Link>
                <a href={`tel:${siteConfig.phone}`} className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/20 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-sm transition-colors">
                  <Phone size={16} /> Call Us Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
