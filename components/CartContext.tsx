'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, ProductVariant } from '@/lib/catalog-data';

export interface CartItem {
  id: string; // unique cart line id: productId + variantId
  productId: number;
  title: string;
  variant: ProductVariant;
  quantity: number;
  image: string;
  price: string;
  numericPrice: number;
}

export interface CheckoutLineItem {
  id: string;
  productId: number;
  title: string;
  variantLabel: string;
  sku: string;
  quantity: number;
  image: string;
  numericPrice: number;
}

interface CartContextType {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (
    product: Product,
    variant: ProductVariant,
    quantity?: number,
    options?: { openDrawer?: boolean; showGlobalToast?: boolean }
  ) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  removeFromCart: (cartId: string) => void;
  clearCart: () => void;

  // Quick View / Choose options modal
  selectedProductForModal: Product | null;
  openChooseOptionsModal: (product: Product) => void;
  closeChooseOptionsModal: () => void;

  // Express Checkout popup modal
  isCheckoutOpen: boolean;
  checkoutItems: CheckoutLineItem[];
  checkoutSource: 'buy-now' | 'cart';
  checkoutInitialCoupon: string | null;
  openBuyNowCheckout: (product: Product, variant: ProductVariant, quantity?: number) => void;
  openCartCheckout: (appliedCoupon?: string | null) => void;
  closeCheckoutModal: () => void;

  // Toast notification
  toastMessage: string | null;
  showToast: (message: string) => void;

  // Filtering & Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedBrands: string[];
  toggleBrand: (brand: string) => void;
  selectedTypes: string[];
  toggleType: (type: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  viewMode: 'grid' | 'list';
  setViewMode: (mode: 'grid' | 'list') => void;
  isMobileFilterOpen: boolean;
  setIsMobileFilterOpen: (open: boolean) => void;
  resetFilters: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState<CheckoutLineItem[]>([]);
  const [checkoutSource, setCheckoutSource] = useState<'buy-now' | 'cart'>('buy-now');
  const [checkoutInitialCoupon, setCheckoutInitialCoupon] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [sortBy, setSortBy] = useState('best-selling');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Load from localStorage only after initial client hydration to prevent SSR mismatch
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('mktooling_cart') || localStorage.getItem('alfamold_cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch {
      // ignore
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage only after initial load has finished
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('mktooling_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, isLoaded]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3500);
  };

  const addToCart = (
    product: Product,
    variant: ProductVariant,
    quantity = 1,
    options: { openDrawer?: boolean; showGlobalToast?: boolean } = { openDrawer: true, showGlobalToast: true }
  ) => {
    const lineId = `${product.id}-${variant.id}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === lineId);
      if (existing) {
        return prev.map((item) =>
          item.id === lineId ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        return [
          ...prev,
          {
            id: lineId,
            productId: product.id,
            title: product.title,
            variant,
            quantity,
            image: product.image,
            price: variant.price,
            numericPrice: variant.numericPrice,
          },
        ];
      }
    });
    if (options.showGlobalToast !== false) {
      showToast(`Added "${product.title.slice(0, 30)}..." to your cart!`);
    }
    if (options.openDrawer !== false) {
      setSelectedProductForModal(null);
      setIsCartOpen(true);
    }
  };

  const updateQuantity = (cartId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const openChooseOptionsModal = (product: Product) => {
    setSelectedProductForModal(product);
    setIsCartOpen(true);
  };

  const closeChooseOptionsModal = () => {
    setSelectedProductForModal(null);
  };

  const formatCheckoutVariantLabel = (variantTitle: string, productTitle: string): string => {
    if (variantTitle.includes(' - ')) {
      return variantTitle.split(' - ').slice(1).join(' - ').trim();
    }
    if (variantTitle.trim().toLowerCase() === productTitle.trim().toLowerCase()) {
      return 'Standard Size';
    }
    return variantTitle;
  };

  const openBuyNowCheckout = (product: Product, variant: ProductVariant, quantity = 1) => {
    setCheckoutItems([
      {
        id: `${product.id}-${variant.id}`,
        productId: product.id,
        title: product.title,
        variantLabel: formatCheckoutVariantLabel(variant.title, product.title),
        sku: variant.sku || `MK-${product.id}`,
        quantity,
        image: product.image,
        numericPrice: variant.numericPrice,
      },
    ]);
    setCheckoutSource('buy-now');
    setCheckoutInitialCoupon(null);
    setIsCheckoutOpen(true);
  };

  const openCartCheckout = (appliedCoupon: string | null = null) => {
    setCheckoutItems(
      cart.map((item) => ({
        id: item.id,
        productId: item.productId,
        title: item.title,
        variantLabel: formatCheckoutVariantLabel(item.variant.title, item.title),
        sku: item.variant.sku || `MK-${item.productId}`,
        quantity: item.quantity,
        image: item.image,
        numericPrice: item.numericPrice,
      }))
    );
    setCheckoutSource('cart');
    setCheckoutInitialCoupon(appliedCoupon);
    setIsCheckoutOpen(true);
  };

  const closeCheckoutModal = () => {
    setIsCheckoutOpen(false);
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedBrands([]);
    setSelectedTypes([]);
    setPriceRange([0, 50000]);
    setSortBy('best-selling');
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (acc, item) => acc + item.numericPrice * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        selectedProductForModal,
        openChooseOptionsModal,
        closeChooseOptionsModal,
        isCheckoutOpen,
        checkoutItems,
        checkoutSource,
        checkoutInitialCoupon,
        openBuyNowCheckout,
        openCartCheckout,
        closeCheckoutModal,
        toastMessage,
        showToast,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedBrands,
        toggleBrand,
        selectedTypes,
        toggleType,
        priceRange,
        setPriceRange,
        sortBy,
        setSortBy,
        viewMode,
        setViewMode,
        isMobileFilterOpen,
        setIsMobileFilterOpen,
        resetFilters,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
