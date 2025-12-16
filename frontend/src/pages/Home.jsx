import React, {useEffect, useState} from 'react'

export default function Home(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ fetch('http://localhost:5000/api/products').then(r=>r.json()).then(setProducts) },[]);

  return (
    <div>
      <section className="mb-8">
        <div className="relative rounded-lg h-full overflow-hidden">
          <div className="flex animate-slide gap-4 ">
            <div className="min-w-full bg-cover bg-center min-h-fit flex items-center justify-center" style={{backgroundImage:`url(/images/product1.png)`}}>
              <div className="bg-black/30 p-6 rounded text-white">
                <h2 className="text-2xl font-bold">Welcome to Jewelita</h2>
                <p>Beautiful imitation jewellery for every occasion</p>
              </div>
            </div>
            <div className="min-w-full bg-cover bg-center h-96 flex items-center justify-center" style={{backgroundImage:`url(/images/product2.png)`}}>
              <div className="bg-black/30 p-6 rounded text-white">
                <h2 className="text-2xl font-bold">New Arrivals</h2>
                <p>Handpicked designs</p>
              </div>
            </div>
            <div className="min-w-full bg-cover bg-center h-96 flex items-center justify-center" style={{backgroundImage:`url(/images/product3.png)`}}>
              <div className="bg-black/30 p-6 rounded text-white">
                <h2 className="text-2xl font-bold">Festive Collection</h2>
                <p>Perfect for celebrations</p>
              </div>
            </div>
          </div>
          <style>{`@keyframes slide{0%{transform:translateX(0)}33%{transform:translateX(-100%)}66%{transform:translateX(-200%)}100%{transform:translateX(0)}} .animate-slide{animation:slide 20s infinite linear; display:flex}`}</style>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold mb-4">Featured Products</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.slice(0,6).map(p=>(
            <div key={p.id} className="bg-white rounded shadow p-4">
              <img src={p.images[0]} alt={p.title} className="h-40 w-full object-contain mb-2"/>
              <h4 className="font-semibold">{p.title}</h4>
              <p className="text-yellow-700 font-bold">₹{p.price}</p>
              <a className="inline-block mt-2 text-sm text-indigo-600" href={`/products`}>View</a>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
