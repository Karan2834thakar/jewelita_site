import React, {useEffect, useState} from 'react'
export default function CartPage(){
  const [cart, setCart] = useState([]);
  useEffect(()=> setCart(JSON.parse(localStorage.getItem('cart')||'[]')), []);

  function checkout(){
    fetch('http://localhost:5000/api/orders', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({items:cart, total: cart.reduce((s,i)=>s+i.price*i.qty,0)})})
      .then(r=>r.json()).then(()=>{ localStorage.removeItem('cart'); setCart([]); alert('Order placed (mock)') })
  }

  return (
    <div>
      <h2 className="text-2xl mb-4">Cart</h2>
      {cart.length===0 ? <p>Cart is empty</p> : (
        <div>
          <ul className="space-y-3">
            {cart.map(item=>(
              <li key={item.id} className="flex items-center gap-4 bg-white p-3 rounded shadow">
                <img src={item.images[0]} className="w-20 h-20 object-contain"/>
                <div>
                  <div className="font-semibold">{item.title}</div>
                  <div>Qty: {item.qty}</div>
                  <div className="text-yellow-700 font-bold">₹{item.price * item.qty}</div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <button onClick={checkout} className="bg-green-600 text-white px-4 py-2 rounded">Checkout (mock)</button>
          </div>
        </div>
      )}
    </div>
  )
}
