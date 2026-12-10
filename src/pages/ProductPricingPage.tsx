import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { ResilientImage } from '@/src/components/ResilientImage';
import {
  formatINR,
  type ProductPricingItem,
  VERIFIED_PRODUCT_PRICING,
} from '@/src/data/sahacarahData';
import { supabase } from '@/src/lib/supabase';

export const ProductPricingPage: React.FC = () => {
  const [products, setProducts] = useState<ProductPricingItem[]>(
    VERIFIED_PRODUCT_PRICING
  );
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<
    'All' | 'Residential Interior' | 'Commercial Interior' | 'Construction'
  >('All');

  useEffect(() => {
    let active = true;
    const loadProducts = async () => {
      if (!supabase) return;
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });
      if (!active || error || !data || data.length === 0) return;
      setProducts(
        data.map((p) => ({
          id: p.id,
          slug: p.slug,
          name: p.name,
          category: p.category,
          starting_price: Number(p.starting_price),
          unit: p.unit,
          specifications: p.specifications || '',
          material_details: p.material_details || '',
          image_url: p.image_url || '/images/sahacarah/hero-interior.jpg',
          is_verified: Boolean(p.is_verified),
        }))
      );
    };
    loadProducts();
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.specifications.toLowerCase().includes(q) ||
        p.material_details.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [products, category, search]);

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#1C1A17] text-[#FAF8F4] py-14 lg:py-20 border-b border-[#2B2723]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#B88B58] mb-2">
            Verified Rate Card
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF8F4]">
            Product &amp; Service Pricing
          </h1>
          <p className="text-sm sm:text-base text-[#C4BCB2] mt-3 max-w-2xl">
            All starting rates below are indicative rates in Indian Rupees (INR)
            published by Sahacarah Interior and exclude applicable GST (18%).
            Final quotations are confirmed after site inspection.
          </p>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 md:px-8 py-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5DEC9]">
          <div className="flex flex-wrap gap-2">
            {(
              [
                'All',
                'Residential Interior',
                'Commercial Interior',
                'Construction',
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-md text-xs font-medium transition-colors ${
                  category === cat
                    ? 'bg-[#1C1A17] text-[#FAF8F4]'
                    : 'bg-[#F2EDE4] text-[#5B534B] hover:text-[#1C1A17]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#787067] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products or materials..."
              className="w-full pl-10 pr-4 py-2 rounded-md border border-[#D8CFC0] bg-white text-sm text-[#1C1A17] focus:outline-none focus:border-[#9A7448]"
            />
          </div>
        </div>

        {/* Clean Tabular Rate Summary */}
        <div className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F2EDE4] text-[#1C1A17] border-b border-[#E5DEC9]">
                <tr>
                  <th className="py-3.5 px-5 font-semibold">Item / Service</th>
                  <th className="py-3.5 px-5 font-semibold">Category</th>
                  <th className="py-3.5 px-5 font-semibold text-right">
                    Starting Price
                  </th>
                  <th className="py-3.5 px-5 font-semibold">Unit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EDE4]">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[#FAF8F4]">
                    <td className="py-3.5 px-5 font-medium text-[#1C1A17]">
                      {item.name}
                    </td>
                    <td className="py-3.5 px-5 text-[#5B534B]">
                      {item.category}
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono tabular-nums font-semibold text-[#1C1A17]">
                      {formatINR(item.starting_price)}
                    </td>
                    <td className="py-3.5 px-5 text-[#5B534B]">{item.unit}</td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-8 text-center text-sm text-[#787067]"
                    >
                      No products matched your filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Specification Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] bg-[#2B2723] overflow-hidden">
                  <ResilientImage
                    src={item.image_url}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <p className="text-xs text-[#787067]">{item.category}</p>
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                      {item.name}
                    </h2>
                    <span className="font-mono text-sm font-semibold text-[#9A7448] tabular-nums shrink-0">
                      {formatINR(item.starting_price)}
                    </span>
                  </div>
                  <p className="text-xs text-[#787067] font-mono">
                    Unit: {item.unit} · GST extra
                  </p>
                  <p className="text-sm text-[#5B534B] leading-relaxed">
                    {item.specifications}
                  </p>
                  <div className="pt-2 border-t border-[#F2EDE4]">
                    <p className="text-xs font-medium text-[#1C1A17]">
                      Materials &amp; Standards
                    </p>
                    <p className="text-xs text-[#5B534B] mt-1 leading-relaxed">
                      {item.material_details}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex gap-3">
                <Link
                  to="/pricing"
                  className="flex-1 text-center py-2.5 px-3 rounded-md border border-[#D8CFC0] text-xs font-medium text-[#1C1A17] hover:bg-[#F2EDE4]"
                >
                  Estimate Total
                </Link>
                <Link
                  to="/contact"
                  className="flex-1 text-center py-2.5 px-3 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-xs font-medium hover:bg-[#2B2723]"
                >
                  Request Quote
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
