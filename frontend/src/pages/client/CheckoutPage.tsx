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

const MOCK_CART: CartItem[] = [
  { id: 1, name: 'Handmade Summer Dress', price: 89.99, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&h=1000&fit=crop', size: 'M', quantity: 1 },
  { id: 2, name: 'Artisan Blouse', price: 64.99, image: 'https://images.unsplash.com/photo-1564257631407-3deb5f3cce38?w=800&h=1000&fit=crop', size: 'S', quantity: 2 },
];

type Address = {
  fullName: string;
  email: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

type Payment = {
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
};

const CheckoutPage: React.FC = () => {
  const [address, setAddress] = useState<Address>({
    fullName: '', email: '', phone: '', line1: '', line2: '', city: '', state: '', postalCode: '', country: ''
  });
  const [payment, setPayment] = useState<Payment>({ cardName: '', cardNumber: '', expiry: '', cvc: '' });
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);

  const { subtotal, shipping, tax, total } = useMemo(() => {
    const subtotalValue = MOCK_CART.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const shippingValue = MOCK_CART.length > 0 ? 9.99 : 0;
    const taxValue = subtotalValue * 0.08;
    const totalValue = subtotalValue + shippingValue + taxValue;
    return { subtotal: subtotalValue, shipping: shippingValue, tax: taxValue, total: totalValue };
  }, []);

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setPlacing(true);
    setTimeout(() => {
      setPlaced(true);
      setPlacing(false);
    }, 1000);
  }

  if (placed) {
    return (
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg py-12 md:py-16">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white dark:bg-black rounded-2xl p-8 text-center">
            <h1 className="text-3xl font-display font-bold text-light-text dark:text-dark-text mb-2">Order Placed</h1>
            <p className="text-muted mb-6">Thank you! Your order confirmation has been sent to your email.</p>
            <Link to="/shop" className="btn-primary">Continue Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <form onSubmit={placeOrder} className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-black rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-light-text dark:text-dark-text mb-4">Shipping Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input className="input" placeholder="Full name" value={address.fullName} onChange={e => setAddress({ ...address, fullName: e.target.value })} required />
              <input type="email" className="input" placeholder="Email" value={address.email} onChange={e => setAddress({ ...address, email: e.target.value })} required />
              <input className="input" placeholder="Phone" value={address.phone} onChange={e => setAddress({ ...address, phone: e.target.value })} required />
              <input className="input sm:col-span-2" placeholder="Address line 1" value={address.line1} onChange={e => setAddress({ ...address, line1: e.target.value })} required />
              <input className="input sm:col-span-2" placeholder="Address line 2 (optional)" value={address.line2} onChange={e => setAddress({ ...address, line2: e.target.value })} />
              <input className="input" placeholder="City" value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} required />
              <input className="input" placeholder="State/Province" value={address.state} onChange={e => setAddress({ ...address, state: e.target.value })} required />
              <input className="input" placeholder="Postal code" value={address.postalCode} onChange={e => setAddress({ ...address, postalCode: e.target.value })} required />
              <input className="input" placeholder="Country" value={address.country} onChange={e => setAddress({ ...address, country: e.target.value })} required />
            </div>
          </div>

          <div className="bg-white dark:bg-black rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-light-text dark:text-dark-text mb-4">Payment</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input className="input" placeholder="Name on card" value={payment.cardName} onChange={e => setPayment({ ...payment, cardName: e.target.value })} required />
              <input className="input" placeholder="Card number" value={payment.cardNumber} onChange={e => setPayment({ ...payment, cardNumber: e.target.value })} required />
              <input className="input" placeholder="MM/YY" value={payment.expiry} onChange={e => setPayment({ ...payment, expiry: e.target.value })} required />
              <input className="input" placeholder="CVC" value={payment.cvc} onChange={e => setPayment({ ...payment, cvc: e.target.value })} required />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Link to="/cart" className="btn-outline">Back to Cart</Link>
            <button type="submit" className="btn-primary px-6 py-3" disabled={placing}>{placing ? 'Placing Order…' : 'Place Order'}</button>
          </div>
        </form>

        <aside className="lg:col-span-1">
          <div className="bg-white dark:bg-black rounded-2xl p-6 sticky top-6">
            <h2 className="text-xl font-semibold text-light-text dark:text-dark-text mb-4">Order Summary</h2>
            <div className="space-y-4">
              {MOCK_CART.map(i => (
                <div key={i.id} className="flex items-center gap-3">
                  <img src={i.image} alt={i.name} className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-light-text dark:text-dark-text">{i.name}</p>
                    <p className="text-xs text-muted">{i.quantity} × ${'{'}i.price.toFixed(2){'}'}{i.size ? ` · Size ${'{'}i.size{'}'}` : ''}</p>
                  </div>
                  <span className="text-sm font-semibold">${'{'}(i.price * i.quantity).toFixed(2){'}'}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 dark:border-gray-800 my-4" />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>${'{'}subtotal.toFixed(2){'}'}</span></div>
              <div className="flex justify-between"><span className="text-muted">Shipping</span><span>${'{'}shipping.toFixed(2){'}'}</span></div>
              <div className="flex justify-between"><span className="text-muted">Tax</span><span>${'{'}tax.toFixed(2){'}'}</span></div>
              <div className="flex justify-between font-semibold"><span>Total</span><span>${'{'}total.toFixed(2){'}'}</span></div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CheckoutPage;
