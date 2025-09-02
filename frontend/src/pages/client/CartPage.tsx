import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  size?: string;
  quantity: number;
};

const INITIAL_CART: CartItem[] = [
  { id: 1, name: 'Handmade Summer Dress', price: 89.99, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&h=1000&fit=crop', size: 'M', quantity: 1 },
  { id: 2, name: 'Artisan Blouse', price: 64.99, image: 'https://images.unsplash.com/photo-1564257631407-3deb5f3cce38?w=800&h=1000&fit=crop', size: 'S', quantity: 2 },
];

const CartPage: React.FC = () => {
  const [items, setItems] = useState<CartItem[]>(INITIAL_CART);

  const { subtotal, shipping, tax, total } = useMemo(() => {
    const subtotalValue = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const shippingValue = items.length > 0 ? 9.99 : 0;
    const taxValue = subtotalValue * 0.08;
    const totalValue = subtotalValue + shippingValue + taxValue;
    return { subtotal: subtotalValue, shipping: shippingValue, tax: taxValue, total: totalValue };
  }, [items]);

  function updateQuantity(id: number, delta: number) {
    setItems(prev => prev.map(i => (i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i)));
  }

  function removeItem(id: number) {
    setItems(prev => prev.filter(i => i.id !== id));
  }

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-light-text dark:text-dark-text mb-6">Shopping Cart</h1>

          {items.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted mb-6">Your cart is empty.</p>
              <Link to="/shop" className="btn-primary">Browse products</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.id} className="flex items-center gap-4 bg-white dark:bg-black rounded-xl p-4">
                  <img src={item.image} alt={item.name} className="w-24 h-24 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-light-text dark:text-dark-text">{item.name}</h3>
                    <p className="text-sm text-muted">{item.size ? `Size ${item.size} · ` : ''}${'{'}item.price.toFixed(2){'}'}</p>
                    <div className="mt-2 inline-flex items-center rounded-md border border-gray-300 dark:border-gray-700">
                      <button className="px-3 py-2" onClick={() => updateQuantity(item.id, -1)}>-</button>
                      <span className="px-4 py-2 min-w-[3rem] text-center">{item.quantity}</span>
                      <button className="px-3 py-2" onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="font-semibold text-light-text dark:text-dark-text">${'{'}(item.price * item.quantity).toFixed(2){'}'}</span>
                    <button className="text-sm text-red-600" onClick={() => removeItem(item.id)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="lg:col-span-1">
          <div className="bg-white dark:bg-black rounded-xl p-6 sticky top-6">
            <h2 className="text-xl font-semibold text-light-text dark:text-dark-text mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>${'{'}subtotal.toFixed(2){'}'}</span></div>
              <div className="flex justify-between"><span className="text-muted">Shipping</span><span>${'{'}shipping.toFixed(2){'}'}</span></div>
              <div className="flex justify-between"><span className="text-muted">Tax</span><span>${'{'}tax.toFixed(2){'}'}</span></div>
            </div>
            <div className="border-t border-gray-200 dark:border-gray-800 my-4" />
            <div className="flex justify-between font-semibold"><span>Total</span><span>${'{'}total.toFixed(2){'}'}</span></div>
            <Link to="/checkout" className="btn-primary w-full mt-6 text-center block">Proceed to Checkout</Link>
            <Link to="/shop" className="btn-outline w-full mt-3 text-center block">Continue Shopping</Link>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CartPage;
