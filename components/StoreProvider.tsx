'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { getProductById } from '@/lib/catalog';

const STORAGE_KEY = 'vektor_store_state_v1';
export const PROMO_CODE = 'VEKTOR-MEM10';
export const DISCOUNT_RATE = 0.1;

export interface CartItem {
  productId: string;
  quantity: number;
  finish: string;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: 'success' | 'info' | 'warning';
}

export interface OrderRecord {
  orderNumber: string;
  placedAt: string;
  customerName: string;
  phone?: string;
  email?: string;
  shippingAddress: string;
  city?: string;
  state?: string;
  postalCode?: string;
  paymentMethod?: 'card' | 'cod';
  cardLast4?: string;
  items: {
    productId: string;
    name: string;
    finish: string;
    quantity: number;
    unitPrice: number;
    image?: string;
    fallbackIcon: 'headphones' | 'watch' | 'speaker' | 'mouse' | 'keyboard' | 'ear' | 'zap' | 'home';
  }[];
  subtotal: number;
  discount: number;
  discountCode: string | null;
  shipping: number;
  total: number;
}

interface PersistedState {
  cart: CartItem[];
  wishlist: string[];
  discountUnlocked: boolean;
  discountApplied: boolean;
  discountCode: string | null;
  lastOrder: OrderRecord | null;
}

const DEFAULT_CART: CartItem[] = [
  { productId: 'prod-anc-pro', quantity: 1, finish: 'Arctic Mist' },
  { productId: 'prod-chronopulse-s4', quantity: 1, finish: 'Raw Titanium' },
  { productId: 'prod-hyperglide-mouse', quantity: 1, finish: 'Cloud White' },
];

const DEFAULT_WISHLIST: string[] = ['prod-anc-pro', 'prod-tactile75'];

interface StoreContextValue {
  hydrated: boolean;
  cart: CartItem[];
  wishlist: string[];
  discountUnlocked: boolean;
  discountApplied: boolean;
  discountCode: string | null;
  lastOrder: OrderRecord | null;
  isMiniCartOpen: boolean;
  isGameIntroOpen: boolean;
  toasts: ToastItem[];
  cartCount: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  total: number;
  openMiniCart: () => void;
  closeMiniCart: () => void;
  openGameIntro: () => void;
  closeGameIntro: () => void;
  addToCart: (productId: string, quantity?: number, finish?: string, openDrawer?: boolean) => void;
  updateQuantity: (productId: string, finish: string, quantity: number) => void;
  removeFromCart: (productId: string, finish: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  unlockAndApplyDiscount: (code?: string) => void;
  applyPromoCode: (rawCode: string) => { ok: boolean; message: string };
  removeDiscount: () => void;
  placeOrder: (payload: Omit<OrderRecord, 'orderNumber' | 'placedAt' | 'items' | 'subtotal' | 'discount' | 'discountCode' | 'shipping' | 'total'>) => OrderRecord;
  pushToast: (message: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(DEFAULT_CART);
  const [wishlist, setWishlist] = useState<string[]>(DEFAULT_WISHLIST);
  const [discountUnlocked, setDiscountUnlocked] = useState(false);
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountCode, setDiscountCode] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [isMiniCartOpen, setIsMiniCartOpen] = useState(false);
  const [isGameIntroOpen, setIsGameIntroOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedState>;
          if (Array.isArray(parsed.cart)) setCart(parsed.cart);
          if (Array.isArray(parsed.wishlist)) setWishlist(parsed.wishlist);
          if (typeof parsed.discountUnlocked === 'boolean') {
            setDiscountUnlocked(parsed.discountUnlocked);
          }
          if (typeof parsed.discountApplied === 'boolean') {
            setDiscountApplied(parsed.discountApplied);
          }
          if (parsed.discountCode === null || typeof parsed.discountCode === 'string') {
            setDiscountCode(parsed.discountCode);
          }
          if (parsed.lastOrder) {
            setLastOrder(parsed.lastOrder);
          }
        }
      } catch {
        // Ignore storage parse failures and fall back to default state.
      }
      setHydrated(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: PersistedState = {
        cart,
        wishlist,
        discountUnlocked,
        discountApplied,
        discountCode,
        lastOrder,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota or storage restriction failures.
    }
  }, [hydrated, cart, wishlist, discountUnlocked, discountApplied, discountCode, lastOrder]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, tone: ToastItem['tone'] = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast],
  );

  const openMiniCart = useCallback(() => setIsMiniCartOpen(true), []);
  const closeMiniCart = useCallback(() => setIsMiniCartOpen(false), []);
  const openGameIntro = useCallback(() => setIsGameIntroOpen(true), []);
  const closeGameIntro = useCallback(() => setIsGameIntroOpen(false), []);

  const addToCart = useCallback(
    (productId: string, quantity = 1, finish?: string, openDrawer = true) => {
      const product = getProductById(productId);
      if (!product) return;
      const chosenFinish = finish || product.finishes[0]?.name || 'Standard';

      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productId === productId && item.finish === chosenFinish,
        );
        if (existingIndex >= 0) {
          const next = [...prev];
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: next[existingIndex].quantity + quantity,
          };
          return next;
        }
        return [...prev, { productId, quantity, finish: chosenFinish }];
      });

      pushToast(`Added ${product.shortName} to your cart`);
      if (openDrawer) {
        setIsMiniCartOpen(true);
      }
    },
    [pushToast],
  );

  const updateQuantity = useCallback(
    (productId: string, finish: string, quantity: number) => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter(
            (item) => !(item.productId === productId && item.finish === finish),
          ),
        );
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && item.finish === finish
            ? { ...item, quantity }
            : item,
        ),
      );
    },
    [],
  );

  const removeFromCart = useCallback(
    (productId: string, finish: string) => {
      const product = getProductById(productId);
      setCart((prev) =>
        prev.filter(
          (item) => !(item.productId === productId && item.finish === finish),
        ),
      );
      if (product) {
        pushToast(`Removed ${product.shortName} from cart`, 'info');
      }
    },
    [pushToast],
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) pushToast(`Removed ${product.shortName} from saved`, 'info');
          return prev.filter((id) => id !== productId);
        }
        if (product) pushToast(`Saved ${product.shortName} to wishlist`);
        return [...prev, productId];
      });
    },
    [pushToast],
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const unlockAndApplyDiscount = useCallback(
    (code = PROMO_CODE) => {
      setDiscountUnlocked(true);
      setDiscountApplied(true);
      setDiscountCode(code);
      pushToast(`10% discount (${code}) applied to your cart`);
    },
    [pushToast],
  );

  const applyPromoCode = useCallback(
    (rawCode: string) => {
      const cleaned = rawCode.trim().toUpperCase();
      if (!cleaned) {
        return { ok: false, message: 'Enter a promo code to apply.' };
      }
      if (cleaned === PROMO_CODE || cleaned === 'VEKTOR10') {
        setDiscountUnlocked(true);
        setDiscountApplied(true);
        setDiscountCode(PROMO_CODE);
        pushToast(`Promo code ${PROMO_CODE} applied — 10% saved`);
        return { ok: true, message: '10% discount unlocked and applied.' };
      }
      return {
        ok: false,
        message: `Code not recognized. Try playing the memory game for ${PROMO_CODE}.`,
      };
    },
    [pushToast],
  );

  const removeDiscount = useCallback(() => {
    setDiscountApplied(false);
    setDiscountCode(null);
    pushToast('Promo discount removed', 'info');
  }, [pushToast]);

  const totals = useMemo(() => {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => {
      const product = getProductById(item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
    const discountAmount = discountApplied
      ? Math.round(subtotal * DISCOUNT_RATE)
      : 0;
    const shippingFee = 0;
    const total = Math.max(0, Math.round(subtotal - discountAmount + shippingFee));
    return { cartCount, subtotal, discountAmount, shippingFee, total };
  }, [cart, discountApplied]);

  const placeOrder = useCallback(
    (
      payload: Omit<
        OrderRecord,
        | 'orderNumber'
        | 'placedAt'
        | 'items'
        | 'subtotal'
        | 'discount'
        | 'discountCode'
        | 'shipping'
        | 'total'
      >,
    ): OrderRecord => {
      const suffix = Math.floor(1000 + Math.random() * 9000);
      const orderItems = cart
        .map((item) => {
          const product = getProductById(item.productId);
          if (!product) return null;
          return {
            productId: product.id,
            name: product.name,
            finish: item.finish,
            quantity: item.quantity,
            unitPrice: product.price,
            image: product.image,
            fallbackIcon: product.fallbackIcon,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const record: OrderRecord = {
        ...payload,
        orderNumber: `#VK-2026-${suffix}`,
        placedAt: new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        items: orderItems,
        subtotal: totals.subtotal,
        discount: totals.discountAmount,
        discountCode: discountApplied ? discountCode || PROMO_CODE : null,
        shipping: totals.shippingFee,
        total: totals.total,
      };

      setLastOrder(record);
      setCart([]);
      setDiscountApplied(false);
      setDiscountCode(null);
      return record;
    },
    [cart, totals, discountApplied, discountCode],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      hydrated,
      cart,
      wishlist,
      discountUnlocked,
      discountApplied,
      discountCode,
      lastOrder,
      isMiniCartOpen,
      isGameIntroOpen,
      toasts,
      cartCount: totals.cartCount,
      subtotal: totals.subtotal,
      discountAmount: totals.discountAmount,
      shippingFee: totals.shippingFee,
      total: totals.total,
      openMiniCart,
      closeMiniCart,
      openGameIntro,
      closeGameIntro,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
      unlockAndApplyDiscount,
      applyPromoCode,
      removeDiscount,
      placeOrder,
      pushToast,
      dismissToast,
    }),
    [
      hydrated,
      cart,
      wishlist,
      discountUnlocked,
      discountApplied,
      discountCode,
      lastOrder,
      isMiniCartOpen,
      isGameIntroOpen,
      toasts,
      totals,
      openMiniCart,
      closeMiniCart,
      openGameIntro,
      closeGameIntro,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
      unlockAndApplyDiscount,
      applyPromoCode,
      removeDiscount,
      placeOrder,
      pushToast,
      dismissToast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
