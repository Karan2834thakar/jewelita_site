import React, {useState, useEffect} from 'react'
export default function Admin(){
  const [token, setToken] = useState(localStorage.getItem('adminToken')||'');
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({title:'', price:0, images:[]});

  useEffect(()=> fetch('http://localhost:5000/api/products').then(r=>r.json()).then(setProducts), [token]);

  function login(e){
    e.preventDefault();
    const u = e.target.username.value, p = e.target.password.value;
    fetch('http://localhost:5000/api/admin/login', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({username:u,password:p})})
      .then(r=>r.json()).then(d=>{ if(d.token){ setToken(d.token); localStorage.setItem('adminToken', d.token); alert('Logged in') } else alert('Login failed') })
  }

  function createProduct(e){
    e.preventDefault();
    const payload = {...form, images:[form.images[0]||'/images/product1.png']};
    fetch('http://localhost:5000/api/admin/products', {method:'POST', headers:{'Content-Type':'application/json','Authorization':'Bearer '+token}, body: JSON.stringify(payload)})
      .then(r=>r.json()).then(()=>{ alert('Created'); setForm({title:'',price:0,images:[]}); fetch('http://localhost:5000/api/products').then(r=>r.json()).then(setProducts) })
  }

  return (
    <div>
      <h2 className="text-2xl mb-4">Admin</h2>
      {!token ? (
        <form onSubmit={login} className="max-w-sm space-y-2">
          <input name="username" placeholder="admin" defaultValue="admin" className="w-full p-2 border"/><br/>
          <input name="password" placeholder="password" type="password" className="w-full p-2 border"/><br/>
          <button className="bg-blue-600 text-white px-3 py-2 rounded">Login</button>
        </form>
      ) : (
        <div>
          <form onSubmit={createProduct} className="space-y-2 max-w-md">
            <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Title" className="w-full p-2 border"/><br/>
            <input value={form.price} onChange={e=>setForm({...form,price:parseInt(e.target.value||0)})} placeholder="Price" className="w-full p-2 border"/><br/>
            <input value={form.images[0]||''} onChange={e=>setForm({...form,images:[e.target.value]})} placeholder="Image URL (eg /images/product1.png)" className="w-full p-2 border"/><br/>
            <button className="bg-green-600 text-white px-3 py-2 rounded">Create Product</button>
          </form>

          <h3 className="mt-6">Products</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
            {products.map(p=> (
              <div key={p.id} className="bg-white p-3 rounded shadow">
                <div className="flex gap-3">
                  <img src={p.images[0]} className="w-24 h-24 object-contain"/>
                  <div>
                    <div className="font-semibold">{p.title}</div>
                    <div>₹{p.price}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
