import React, { useState } from 'react';

// --- Assets & Mock Data ---
const PRODUCTS = [
  { id: 1, name: 'Premium Wireless Headphones', price: 299, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80', category: 'Electronics' },
  { id: 2, name: 'Minimalist Leather Watch', price: 150, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80', category: 'Accessories' },
  { id: 3, name: 'Smart Fitness Tracker', price: 89, image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=500&q=80', category: 'Electronics' },
  { id: 4, name: 'Artisan Coffee Mug', price: 25, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=500&q=80', category: 'Lifestyle' },
];

// Simple SVG Icon Components (To prevent "Module Not Found" errors)
const IconCart = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>;
const IconX = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const IconBag = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>;

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart([...cart, { ...product, cartId: Math.random() }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2 font-black text-2xl tracking-tighter text-black">
            <IconBag /> <span>MODERN.</span>
          </div>
          
          <button 
            onClick={() => setIsCartOpen(true)}
            className="group relative p-3 bg-slate-100 hover:bg-black hover:text-white rounded-full transition-all duration-300"
          >
            <IconCart />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full ring-2 ring-white">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <header className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-blue-600 font-bold tracking-widest text-sm uppercase">Summer Collection 2024</span>
            <h1 className="text-6xl md:text-8xl font-black leading-none mt-4 mb-8 italic uppercase tracking-tighter">
              The New <br /> Standard.
            </h1>
            <p className="text-lg text-slate-500 max-w-md mb-10">
              High-performance gear designed for the modern minimalist. Fast shipping, lifetime warranty.
            </p>
            <button className="bg-black text-white px-10 py-5 text-lg font-bold rounded-full hover:scale-105 transition-transform">
              Explore Store
            </button>
          </div>
          <div className="relative h-[500px] bg-slate-100 rounded-[40px] overflow-hidden">
             <img src="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="Hero" />
          </div>
        </div>
      </header>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl font-black uppercase italic">Featured</h2>
          <p className="text-slate-400 font-medium">Showing {PRODUCTS.length} items</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((p) => (
            <div key={p.id} className="group relative">
              <div className="aspect-[4/5] bg-slate-100 rounded-3xl overflow-hidden mb-4 border border-slate-50">
                <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={p.name} />
                <button 
                  onClick={() => addToCart(p)}
                  className="absolute bottom-4 left-4 right-4 bg-white text-black py-4 rounded-2xl font-bold translate-y-20 group-hover:translate-y-0 transition-transform duration-300 shadow-xl"
                >
                  Add to Cart — ${p.price}
                </button>
              </div>
              <h3 className="text-lg font-bold tracking-tight">{p.name}</h3>
              <p className="text-slate-400 font-medium">{p.category}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col p-8">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-3xl font-black italic uppercase">Cart</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition"><IconX /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.cartId} className="flex gap-4 mb-8 items-center group">
                  <img src={item.image} className="w-20 h-24 object-cover rounded-2xl" alt={item.name} />
                  <div className="flex-1">
                    <h4 className="font-bold text-lg">{item.name}</h4>
                    <p className="text-slate-400">${item.price}</p>
                  </div>
                  <button onClick={() => removeFromCart(item.cartId)} className="text-red-500 opacity-0 group-hover:opacity-100 transition">Remove</button>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-8 border-t border-slate-100">
              <div className="flex justify-between text-2xl font-black mb-6">
                <span>TOTAL</span>
                <span>${total}</span>
              </div>
              <button className="w-full bg-black text-white py-6 rounded-3xl font-bold text-xl hover:bg-slate-800 transition">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}