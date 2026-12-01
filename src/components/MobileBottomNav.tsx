import { Film, Home, ShoppingBag, Sparkles, UtensilsCrossed } from 'lucide-react';
import type { AppView } from '../types/bakery';

interface MobileBottomNavProps {
  activeView: AppView;
  cartCount: number;
  onNavigate: (view: AppView) => void;
  onOpenCart: () => void;
}

export function MobileBottomNav({ activeView, cartCount, onNavigate, onOpenCart }: MobileBottomNavProps) {
  const items: { id: AppView; label: string; icon: typeof Home }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'menu', label: 'Menu', icon: UtensilsCrossed },
    { id: 'studio', label: 'Customize', icon: Sparkles },
    { id: 'instagram', label: 'Reels', icon: Film },
  ];

  return (
    <nav
      className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#E6D9CC] bg-[#FBF7F2]/95 px-2 py-1.5 backdrop-blur-md md:hidden"
      aria-label="Mobile Navigation"
    >
      <div className="grid grid-cols-5 items-center gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeView === item.id || (item.id === 'menu' && activeView === 'product');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center rounded-xl py-1.5 text-[10px] font-semibold transition ${
                active ? 'bg-[#2A1D17] text-[#FBF7F2]' : 'text-[#5A4338]'
              }`}
            >
              <Icon className={`h-4 w-4 ${active ? 'text-[#E8C5BD]' : ''}`} />
              <span className="mt-0.5">{item.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center rounded-xl py-1.5 text-[10px] font-semibold text-[#156E39]"
        >
          <ShoppingBag className="h-4 w-4" />
          <span className="mt-0.5">Bag</span>
          {cartCount > 0 && (
            <span className="absolute top-0.5 right-3 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B56357] px-1 text-[9px] font-bold text-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
