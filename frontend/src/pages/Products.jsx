import React, {useEffect, useState} from 'react'
export default function Products(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ fetch('http://localhost:5000/api/products').then(r=>r.json()).then(setProducts) },[]);

  function addToCart(product){
    const cart = JSON.parse(localStorage.getItem('cart')||'[]');
    const existing = cart.find(x=>x.id===product.id);
    if(existing) existing.qty++;
    else cart.push({...product, qty:1});
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart');
  }

  return (
    <div>
      <h2 className="text-2xl mb-4">Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map(p=>(
          <div key={p.id} className="bg-white rounded shadow p-4 flex flex-col">
            <img src={p.images[0]} alt={p.title} className="h-44 object-contain mb-3"/>
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-yellow-700 font-bold">₹{p.price}</p>
            <div className="mt-auto flex gap-2">
              <button onClick={()=>addToCart(p)} className="bg-yellow-500 px-3 py-2 rounded text-white">Add</button>
              <a href="/cart" className="px-3 py-2 border rounded">Go to cart</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
