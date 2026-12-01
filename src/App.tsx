import { useCallback, useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { CakeCustomizer } from './components/CakeCustomizer';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { InstagramShowcase } from './components/InstagramShowcase';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Navbar, type QuickCategoryPreset } from './components/Navbar';
import { ProductDetailPage } from './components/ProductDetailPage';
import { SignatureMenu } from './components/SignatureMenu';
import { SplashScreen } from './components/SplashScreen';
import { WhatsAppAutomationSection } from './components/WhatsAppAutomationSection';
import { CAKE_STYLES, DEFAULT_CUSTOM_CAKE, SIGNATURE_ITEMS } from './config/bakery';
import type { AppView, CartItem, CustomCakeConfig, DietaryOption, SignatureItem } from './types/bakery';
import { calculateCustomCakePrice, describeCustomCake } from './utils/whatsapp';

interface NavRoute {
  view: AppView;
  productId?: string;
}

function parseHashToRoute(hash: string): NavRoute {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean || clean === 'home' || clean === 'top') return { view: 'home' };
  if (clean === 'menu') return { view: 'menu' };
  if (clean === 'studio' || clean === 'customizer') return { view: 'studio' };
  if (clean === 'instagram') return { view: 'instagram' };
  if (clean === 'whatsapp' || clean === 'whatsapp-automation') return { view: 'whatsapp' };
  if (clean.startsWith('cake/')) {
    const id = clean.slice(5);
    if (SIGNATURE_ITEMS.some((item) => item.id === id)) {
      return { view: 'product', productId: id };
    }
  }
  return { view: 'home' };
}

function routeToHash(route: NavRoute): string {
  if (route.view === 'product' && route.productId) return `#cake/${route.productId}`;
  return `#${route.view}`;
}

export function App() {
  const [routeStack, setRouteStack] = useState<NavRoute[]>(() => [
    parseHashToRoute(window.location.hash),
  ]);
  const [customConfig, setCustomConfig] = useState<CustomCakeConfig>(DEFAULT_CUSTOM_CAKE);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Menu / Collection Filters synced with Cocoa Category Bar
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeOccasion, setActiveOccasion] = useState('All Occasions');
  const [egglessOnly, setEgglessOnly] = useState(false);
  const [activeStripId, setActiveStripId] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState(true);

  const edgeTouchStartX = useRef<number | null>(null);
  const edgeTouchStartY = useRef<number | null>(null);

  const currentRoute = routeStack[routeStack.length - 1] ?? { view: 'home' };
  const canGoBack = routeStack.length > 1 || currentRoute.view !== 'home';

  const navigateTo = useCallback((next: NavRoute) => {
    setRouteStack((prev) => {
      const top = prev[prev.length - 1];
      if (top && top.view === next.view && top.productId === next.productId) {
        return prev;
      }
      return [...prev, next];
    });

    const hash = routeToHash(next);
    if (window.location.hash !== hash) {
      window.history.pushState(next, '', hash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoBack = useCallback(() => {
    if (cartOpen) {
      setCartOpen(false);
      return;
    }
    if (routeStack.length > 1) {
      window.history.back();
      return;
    }
    if (currentRoute.view !== 'home') {
      navigateTo({ view: 'home' });
    }
  }, [cartOpen, currentRoute.view, navigateTo, routeStack.length]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseHashToRoute(window.location.hash);
      setCartOpen(false);
      setRouteStack((prev) => {
        if (prev.length > 1) {
          return prev.slice(0, -1);
        }
        return [parsed];
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleSelectCategoryQuick = (preset: QuickCategoryPreset) => {
    setActiveStripId(preset.id);
    setActiveCategory(preset.category);
    setActiveOccasion(preset.occasion);
    setEgglessOnly(preset.egglessOnly);
    setSearchQuery(preset.query);
    navigateTo({ view: 'menu' });
  };

  const handleAddSignatureToCart = (item: SignatureItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
      }
      const nextItem: CartItem = {
        id: item.id,
        kind: 'signature',
        title: item.name,
        image: item.image,
        unitPrice: item.price,
        quantity: 1,
        dietary: item.dietaryTags[0],
        summaryLines: [item.serves, item.description],
      };
      return [...prev, nextItem];
    });
    setCartOpen(true);
  };

  const handleAddCustomizedProduct = (payload: {
    title: string;
    image: string;
    unitPrice: number;
    dietary: DietaryOption;
    summaryLines: string[];
    customConfig: CustomCakeConfig;
    openDrawer: boolean;
  }) => {
    const newItem: CartItem = {
      id: `pdp-${Date.now()}`,
      kind: 'custom',
      title: payload.title,
      image: payload.image,
      unitPrice: payload.unitPrice,
      quantity: 1,
      dietary: payload.dietary,
      summaryLines: payload.summaryLines,
      customConfig: payload.customConfig,
    };
    setCart((prev) => [...prev, newItem]);
    if (payload.openDrawer) {
      setCartOpen(true);
    }
  };

  const handleCustomizeFromPreset = (preset: Partial<CustomCakeConfig>) => {
    setCustomConfig((prev) => ({
      ...prev,
      ...preset,
    }));
    navigateTo({ view: 'studio' });
  };

  const handleAddCustomToCart = (config: CustomCakeConfig, openDrawer = false) => {
    const pricing = calculateCustomCakePrice(config);
    const desc = describeCustomCake(config);
    const style = CAKE_STYLES.find((s) => s.id === config.styleId);
    const previewImage = style?.isHeart
      ? '/images/future-mrs-heart.jpg'
      : style?.isBento
        ? '/images/dessert-hamper.jpg'
        : style?.isCupcake
          ? '/images/cupcake-piping.jpg'
          : config.flavourId === 'biscoff'
            ? '/images/biscoff-drip.jpg'
            : style?.tiers === 2
              ? '/images/hero-cake.jpg'
              : '/images/rasmalai-cake.jpg';

    const newItem: CartItem = {
      id: `custom-${Date.now()}`,
      kind: 'custom',
      title: desc.title,
      image: previewImage,
      unitPrice: pricing.total,
      quantity: 1,
      dietary: config.dietary,
      summaryLines: desc.summaryLines,
      customConfig: config,
    };

    setCart((prev) => [...prev, newItem]);
    if (openDrawer) {
      setCartOpen(true);
    }
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const selectedProduct =
    currentRoute.view === 'product'
      ? SIGNATURE_ITEMS.find((p) => p.id === currentRoute.productId) ?? SIGNATURE_ITEMS[0]
      : null;

  return (
    <div
      className="min-h-screen bg-[#FBF7F2] pb-16 text-[#2A1D17] md:pb-0"
      onTouchStart={(e) => {
        if (e.touches[0].clientX < 42) {
          edgeTouchStartX.current = e.touches[0].clientX;
          edgeTouchStartY.current = e.touches[0].clientY;
        }
      }}
      onTouchEnd={(e) => {
        if (edgeTouchStartX.current !== null && edgeTouchStartY.current !== null) {
          const dx = e.changedTouches[0].clientX - edgeTouchStartX.current;
          const dy = Math.abs(e.changedTouches[0].clientY - edgeTouchStartY.current);
          if (dx > 75 && dy < 55 && canGoBack) {
            handleGoBack();
          }
        }
        edgeTouchStartX.current = null;
        edgeTouchStartY.current = null;
      }}
    >
      <Navbar
        activeView={currentRoute.view}
        activeStripId={activeStripId}
        cartCount={totalCount}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setActiveStripId(null);
          setSearchQuery(q);
        }}
        onSelectCategoryQuick={handleSelectCategoryQuick}
        onNavigate={(view) => {
          if (view !== 'menu') setActiveStripId(null);
          navigateTo({ view });
        }}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        {currentRoute.view === 'product' && selectedProduct ? (
          <ProductDetailPage
            product={selectedProduct}
            onBack={handleGoBack}
            onOpenStudioWithConfig={(cfg) => {
              setCustomConfig(cfg);
              navigateTo({ view: 'studio' });
            }}
            onAddCustomizedProduct={handleAddCustomizedProduct}
          />
        ) : currentRoute.view === 'menu' ? (
          <SignatureMenu
            searchQuery={searchQuery}
            activeCategory={activeCategory}
            activeOccasion={activeOccasion}
            egglessOnly={egglessOnly}
            onSearchChange={(q) => {
              setActiveStripId(null);
              setSearchQuery(q);
            }}
            onCategoryChange={(cat) => {
              setActiveStripId(null);
              setActiveCategory(cat);
            }}
            onOccasionChange={(occ) => {
              setActiveStripId(null);
              setActiveOccasion(occ);
            }}
            onEgglessToggle={(val) => {
              setActiveStripId(null);
              setEgglessOnly(val);
            }}
            onAddToCart={handleAddSignatureToCart}
            onSelectProduct={(item) => navigateTo({ view: 'product', productId: item.id })}
          />
        ) : currentRoute.view === 'studio' ? (
          <CakeCustomizer
            config={customConfig}
            onChange={setCustomConfig}
            onAddCustomToCart={handleAddCustomToCart}
          />
        ) : currentRoute.view === 'instagram' ? (
          <InstagramShowcase onCustomizeFromReel={handleCustomizeFromPreset} />
        ) : currentRoute.view === 'whatsapp' ? (
          <WhatsAppAutomationSection />
        ) : (
          <>
            <Hero
              onStartCustomizing={() => navigateTo({ view: 'studio' })}
              onQuickWhatsApp={() => (cart.length > 0 ? setCartOpen(true) : navigateTo({ view: 'whatsapp' }))}
              onBrowseReels={() => navigateTo({ view: 'instagram' })}
            />

            <SignatureMenu
              searchQuery={searchQuery}
              activeCategory={activeCategory}
              activeOccasion={activeOccasion}
              egglessOnly={egglessOnly}
              onSearchChange={(q) => {
                setActiveStripId(null);
                setSearchQuery(q);
              }}
              onCategoryChange={(cat) => {
                setActiveStripId(null);
                setActiveCategory(cat);
              }}
              onOccasionChange={(occ) => {
                setActiveStripId(null);
                setActiveOccasion(occ);
              }}
              onEgglessToggle={(val) => {
                setActiveStripId(null);
                setEgglessOnly(val);
              }}
              onAddToCart={handleAddSignatureToCart}
              onSelectProduct={(item) => navigateTo({ view: 'product', productId: item.id })}
            />

            <CakeCustomizer
              config={customConfig}
              onChange={setCustomConfig}
              onAddCustomToCart={handleAddCustomToCart}
            />

            <InstagramShowcase onCustomizeFromReel={handleCustomizeFromPreset} />

            <WhatsAppAutomationSection />
          </>
        )}
      </main>

      <Footer />

      {/* Desktop Floating WhatsApp Quick Button */}
      <button
        type="button"
        onClick={() => (cart.length > 0 ? setCartOpen(true) : navigateTo({ view: 'whatsapp' }))}
        className="fixed right-5 bottom-5 z-30 hidden items-center gap-2 rounded-full bg-[#19994A] px-4 py-3 text-xs font-semibold text-white shadow-xl transition hover:scale-105 hover:bg-[#147F3D] md:inline-flex"
        aria-label="Open WhatsApp Order Concierge"
      >
        <MessageCircle className="h-4 w-4" />
        <span>{cart.length > 0 ? `WhatsApp Checkout (${totalCount})` : 'Order on WhatsApp'}</span>
      </button>

      {/* Mobile Bottom Navigation Bar */}
      <MobileBottomNav
        activeView={currentRoute.view}
        cartCount={totalCount}
        onNavigate={(view) => navigateTo({ view })}
        onOpenCart={() => setCartOpen(true)}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
    </div>
  );
}

export default App;
