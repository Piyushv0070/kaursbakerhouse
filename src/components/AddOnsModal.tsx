import { useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { CELEBRATION_ADDONS } from '../config/bakery';
import type { AddOnCategory } from '../types/bakery';

interface AddOnsModalProps {
  open: boolean;
  selectedAddOns: Record<string, string | true>;
  onToggleAddOn: (id: string, customLabel?: string) => void;
  onClose: () => void;
}

const FILTER_TABS: ('All' | AddOnCategory)[] = ['All', 'Candles & Decor', 'Toppers', 'Desserts'];

export function AddOnsModal({ open, selectedAddOns, onToggleAddOn, onClose }: AddOnsModalProps) {
  const [activeTab, setActiveTab] = useState<'All' | AddOnCategory>('All');
  const [choosingNumberFor, setChoosingNumberFor] = useState<string | null>(null);
  const [digitInput, setDigitInput] = useState('1');

  if (!open) return null;

  const filtered = CELEBRATION_ADDONS.filter((a) => (activeTab === 'All' ? true : a.category === activeTab));

  const countByCat = (cat: 'All' | AddOnCategory) =>
    cat === 'All'
      ? CELEBRATION_ADDONS.length
      : CELEBRATION_ADDONS.filter((a) => a.category === cat).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[86vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white text-[#2A1D17] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#EFE5DB] px-6 py-4">
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#2A1D17]">All add-ons</h3>
            <p className="text-xs text-[#7A6256]">Add as many as you like — packed neatly in the same cake box</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-[#7A6256] hover:bg-[#F5ECE2] hover:text-[#2A1D17]"
            aria-label="Close add-ons modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto border-b border-[#F3EAE0] px-6 py-3">
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#2A1D17] text-[#FBF7F2]'
                    : 'border border-[#E5D9CD] bg-white text-[#5A4338] hover:border-[#B56357]'
                }`}
              >
                {tab} ({countByCat(tab)})
              </button>
            );
          })}
        </div>

        {/* Number Candle Digit Chooser Inline Banner */}
        {choosingNumberFor && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DBD0] bg-[#FDF6F4] px-6 py-3">
            <span className="text-xs font-semibold text-[#2A1D17]">
              Enter candle digit(s) (e.g., 1, 21, 50):
            </span>
            <div className="flex items-center gap-2">
              <input
                type="text"
                maxLength={3}
                value={digitInput}
                onChange={(e) => setDigitInput(e.target.value)}
                className="w-20 rounded-xl border border-[#DFCFC0] bg-white px-3 py-1.5 text-center text-xs font-bold outline-none focus:border-[#B56357]"
              />
              <button
                type="button"
                onClick={() => {
                  onToggleAddOn(choosingNumberFor, `#${digitInput.trim() || '1'}`);
                  setChoosingNumberFor(null);
                }}
                className="rounded-full bg-[#B56357] px-4 py-1.5 text-xs font-semibold text-white"
              >
                Save
              </button>
            </div>
          </div>
        )}

        {/* 2-Column Add-Ons Grid */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {filtered.map((addon) => {
              const selectedVal = selectedAddOns[addon.id];
              const isSelected = !!selectedVal;

              return (
                <div
                  key={addon.id}
                  className={`flex items-center justify-between gap-3 rounded-2xl border p-3 transition ${
                    isSelected
                      ? 'border-[#B56357] bg-[#FDF6F4]'
                      : 'border-[#EAE0D5] bg-white hover:border-[#D5C3B3]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={addon.image}
                      alt={addon.name}
                      className="h-12 w-12 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-[#2A1D17]">{addon.name}</div>
                      <div className="mt-0.5 text-xs font-bold text-[#B56357]">
                        ${addon.price} {addon.unitLabel ? addon.unitLabel : ''}
                      </div>
                      {typeof selectedVal === 'string' && (
                        <div className="text-[10px] font-semibold text-[#3C5037]">Selected: {selectedVal}</div>
                      )}
                    </div>
                  </div>

                  {addon.requiresDigit && !isSelected ? (
                    <button
                      type="button"
                      onClick={() => setChoosingNumberFor(addon.id)}
                      className="shrink-0 rounded-xl border border-[#B56357] px-3.5 py-1.5 text-xs font-semibold text-[#B56357] transition hover:bg-[#B56357] hover:text-white"
                    >
                      Choose
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onToggleAddOn(addon.id)}
                      className={`inline-flex shrink-0 items-center gap-1 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                        isSelected
                          ? 'bg-[#2A1D17] text-white'
                          : 'border border-[#DFCFC0] bg-white text-[#B56357] hover:border-[#B56357]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Done Button */}
        <div className="border-t border-[#EFE5DB] bg-[#FBF7F2] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl bg-[#D95C3A] py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#BF4A2B]"
          >
            Done ({Object.keys(selectedAddOns).length} selected)
          </button>
        </div>
      </div>
    </div>
  );
}
