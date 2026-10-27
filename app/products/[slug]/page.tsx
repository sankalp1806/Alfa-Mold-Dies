'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import {
  ChevronRight,
  Heart,
  Star,
  ShoppingBag,
  Zap,
  Phone,
  ShieldCheck,
  Truck,
  RotateCcw,
  CheckCircle,
  Wrench,
  Layers,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS, Product, ProductVariant } from '@/lib/jaibros-data';
import { useCart } from '@/components/CartContext';
import { useAuth } from '@/components/AuthContext';
import ProductCard from '@/components/ProductCard';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const { addToCart, toggleWishlist, isInWishlist, showToast } = useCart();
  const { user, requireAuthForAction } = useAuth();

  // Find product by slug or id
  const product: Product | undefined = useMemo(() => {
    if (!slug) return undefined;
    const cleanSlug = decodeURIComponent(slug).toLowerCase();

    return (
      PRODUCTS.find((p) => p.url.toLowerCase().endsWith(cleanSlug)) ||
      PRODUCTS.find((p) => p.url.toLowerCase().includes(cleanSlug)) ||
      PRODUCTS.find((p) => p.id.toString() === cleanSlug) ||
      PRODUCTS.find((p) =>
        p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').includes(cleanSlug)
      ) ||
      PRODUCTS[0]
    );
  }, [slug]);

  if (!product) {
    return notFound();
  }

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(() => {
    return product.variants?.[0] || {
      id: 0,
      title: 'Standard Size',
      price: product.price,
      numericPrice: product.numericPrice,
      sku: 'MK-TOOL',
      available: true,
    };
  });

  const [quantity, setQuantity] = useState(1);
  const wishlisted = isInWishlist(product.id);

  // Related products
  const relatedProducts = useMemo(() => {
    return PRODUCTS.filter((p) => p.id !== product.id && (p.type === product.type || p.brand === product.brand)).slice(0, 3);
  }, [product]);

  const handleAddToCart = () => {
    addToCart(product, selectedVariant, quantity);
  };

  const handleBuyNow = () => {
    requireAuthForAction(() => {
      addToCart(product, selectedVariant, quantity);
      const customerInfo = user
        ? `\nCustomer: ${user.name} (${user.phone})${user.companyName ? `\nCompany: ${user.companyName}` : ''}${user.gstin ? `\nGSTIN: ${user.gstin}` : ''}`
        : '';
      const message = encodeURIComponent(
        `Hello MK Tooling, I want to purchase:\n` +
        `- ${product.title}\n` +
        `- Variant: ${selectedVariant.title}\n` +
        `- Quantity: ${quantity}\n` +
        `- Total Price: ₹${(selectedVariant.numericPrice * quantity).toLocaleString('en-IN')}\n` +
        `- SKU: ${selectedVariant.sku}` +
        customerInfo
      );
      window.open(`https://wa.me/919654592803?text=${message}`, '_blank');
    });
  };

  const handleWhatsAppInquiry = () => {
    const message = encodeURIComponent(
      `Hello MK Tooling, I have a technical inquiry about:\n` +
      `- Product: ${product.title}\n` +
      `- Variant: ${selectedVariant.title}\n` +
      `- SKU: ${selectedVariant.sku}`
    );
    window.open(`https://wa.me/919654592803?text=${message}`, '_blank');
  };

  return (
    <div className="bg-[#f8f9fb] min-h-screen py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center flex-wrap gap-1.5 text-xs text-neutral-500 font-medium">
            <li>
              <Link href="/" className="hover:text-neutral-900 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            </li>
            <li>
              <Link href="/" className="hover:text-neutral-900 transition-colors">
                Carbide Cutters
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            </li>
            <li className="text-neutral-900 font-semibold truncate max-w-xs sm:max-w-md">
              {product.title}
            </li>
          </ol>
        </nav>

        {/* Product Details Section (2 Columns) */}
        <div className="bg-white border border-neutral-200/90 rounded-2xl shadow-sm overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Product Image Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-square w-full bg-neutral-50/70 border border-neutral-200 rounded-2xl overflow-hidden p-6 sm:p-8 flex items-center justify-center group">
                {/* Wishlist Button */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={`absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-sm ${
                    wishlisted
                      ? 'bg-red-50 text-red-600'
                      : 'bg-white/95 text-neutral-500 hover:text-red-500 hover:bg-white'
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? 'fill-red-600 text-red-600' : ''}`} />
                </button>

                {/* Stock Badge */}
                <div className="absolute top-4 left-4 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>In Stock &bull; Ready to Dispatch</span>
                </div>

                {/* Main Image */}
                <div className="relative w-full h-full max-h-[460px]">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    priority
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    unoptimized
                  />
                </div>
              </div>

              {/* Guarantees Row */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-neutral-50 border border-neutral-200/80 rounded-xl p-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                  <span className="block text-[11px] font-bold text-neutral-900">18% GST Credit</span>
                  <span className="block text-[10px] text-neutral-500">Official Invoice</span>
                </div>
                <div className="bg-neutral-50 border border-neutral-200/80 rounded-xl p-3">
                  <RotateCcw className="w-5 h-5 text-amber-600 mx-auto mb-1" />
                  <span className="block text-[11px] font-bold text-neutral-900">7-Day Return</span>
                  <span className="block text-[10px] text-neutral-500">100% Refund</span>
                </div>
                <div className="bg-neutral-50 border border-neutral-200/80 rounded-xl p-3">
                  <Truck className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                  <span className="block text-[11px] font-bold text-neutral-900">Fast Dispatch</span>
                  <span className="block text-[10px] text-neutral-500">Within 24 Hours</span>
                </div>
              </div>
            </div>

            {/* Right Column: Pricing, Variant Selector & Actions */}
            <div className="lg:col-span-6 space-y-6">
              {/* Header Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded">
                    {product.vendor || 'MK Tooling'}
                  </span>
                  <span className="text-xs text-neutral-400">&bull;</span>
                  <span className="text-xs text-neutral-500">Series: {product.type}</span>
                </div>

                <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-neutral-900 leading-snug">
                  {product.title}
                </h1>

                {/* Rating & Review summary */}
                <div className="flex items-center gap-3 pt-1">
                  <div className="flex items-center gap-1.5 bg-neutral-100 px-2.5 py-1 rounded-md text-xs font-bold text-neutral-800">
                    <Star className="w-3.5 h-3.5 fill-[#FBD210] text-[#FBD210]" />
                    <span>{product.rating}</span>
                    <span className="text-neutral-400 font-normal">({product.reviewCount} reviews)</span>
                  </div>
                  <span className="text-xs text-neutral-400">&bull;</span>
                  <span className="text-xs text-neutral-500 font-mono">SKU: {selectedVariant.sku}</span>
                </div>
              </div>

              {/* Price Row */}
              <div className="pt-2 pb-4 border-y border-neutral-100">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-[#2A2B2A]">
                    {selectedVariant.price}
                  </span>
                  {product.wasPrice && (
                    <span className="text-lg text-neutral-400 line-through">
                      {product.wasPrice}
                    </span>
                  )}
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded">
                    Inclusive of all taxes
                  </span>
                </div>
                <p className="text-xs text-neutral-500 mt-1">
                  Get GST invoice and save up to 18% on your commercial orders.
                </p>
              </div>

              {/* Variant Picker (Lengths & Sizes) */}
              {product.variants && product.variants.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-neutral-900">
                      Select Size / Overall Length:
                    </span>
                    <span className="text-neutral-500 text-[11px]">
                      {product.variants.length} available sizes
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto pr-1">
                    {product.variants.map((v) => {
                      const isSelected = selectedVariant.id === v.id;
                      const displayTitle = v.title.includes(' - ')
                        ? v.title.split(' - ').slice(1).join(' - ')
                        : v.title;

                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setSelectedVariant(v)}
                          className={`text-left text-xs p-3 rounded-xl border transition-all flex flex-col justify-between ${
                            isSelected
                              ? 'border-neutral-900 bg-neutral-900 text-white shadow-md'
                              : 'border-neutral-200 bg-white hover:border-neutral-400 text-neutral-800'
                          }`}
                        >
                          <span className="font-semibold line-clamp-1">{displayTitle}</span>
                          <span
                            className={`text-[11px] mt-1 font-bold ${
                              isSelected ? 'text-amber-300' : 'text-neutral-600'
                            }`}
                          >
                            {v.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="space-y-2 pt-1">
                <span className="text-xs font-bold text-neutral-800">Quantity</span>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-neutral-300 rounded-lg overflow-hidden h-10">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-full flex items-center justify-center text-neutral-600 hover:bg-neutral-100 transition-colors font-bold"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="w-12 text-center text-xs font-bold text-neutral-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-full flex items-center justify-center text-neutral-600 hover:bg-neutral-100 transition-colors font-bold"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xs text-neutral-600">
                    Line Total: <strong className="text-neutral-900 font-bold">₹{(selectedVariant.numericPrice * quantity).toLocaleString('en-IN')}.00</strong>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="w-full bg-[#2A2B2A] hover:bg-black text-white text-xs sm:text-sm font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow hover:shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#FBB03B]" />
                    <span>Add to Cart</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="w-full bg-[#FF580D] hover:bg-[#e04d0b] text-white text-xs sm:text-sm font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow hover:shadow-md"
                  >
                    <Zap className="w-4 h-4 fill-current" />
                    <span>Buy Now</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleWhatsAppInquiry}
                  className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs sm:text-sm font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Inquire with MK Tooling Engineering</span>
                </button>
              </div>

              {/* Technical Specifications Table */}
              <div className="pt-4 border-t border-neutral-100 space-y-3">
                <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-amber-600" />
                  <span>Technical Specifications</span>
                </h3>
                <div className="border border-neutral-200 rounded-xl overflow-hidden text-xs">
                  <div className="grid grid-cols-2 p-2.5 bg-neutral-50 border-b border-neutral-200">
                    <span className="text-neutral-500 font-medium">Material Substrate</span>
                    <span className="font-bold text-neutral-900">Micro-Grain Solid Tungsten Carbide</span>
                  </div>
                  <div className="grid grid-cols-2 p-2.5 border-b border-neutral-200">
                    <span className="text-neutral-500 font-medium">Tool Hardness / Grade</span>
                    <span className="font-bold text-neutral-900">45 HRC to 65 HRC Machining Ready</span>
                  </div>
                  <div className="grid grid-cols-2 p-2.5 bg-neutral-50 border-b border-neutral-200">
                    <span className="text-neutral-500 font-medium">Series</span>
                    <span className="font-bold text-neutral-900">{product.type}</span>
                  </div>
                  <div className="grid grid-cols-2 p-2.5 border-b border-neutral-200">
                    <span className="text-neutral-500 font-medium">Application</span>
                    <span className="font-bold text-neutral-900">CNC Milling, VMC, Die & Mold Making</span>
                  </div>
                  <div className="grid grid-cols-2 p-2.5 bg-neutral-50">
                    <span className="text-neutral-500 font-medium">Manufacturer / Exporter</span>
                    <span className="font-bold text-neutral-900">MK Tooling (New Delhi, India)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="pt-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-neutral-900">
                  Similar Cutters from MK Tooling
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Explore other high-performance carbide endmills and ballnoses.
                </p>
              </div>
              <Link href="/" className="text-xs font-bold text-[#FF580D] hover:underline">
                View all cutters ↗
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} viewMode="grid" />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
