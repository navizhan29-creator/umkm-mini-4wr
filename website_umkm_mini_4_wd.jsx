import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Plus, Minus, LogIn, LogOut, Upload, ShieldCheck } from "lucide-react";

export default function Mini4WDStore() {
  /* ================= AUTH & ROLE ================= */
  const [user, setUser] = useState(null); // {name, role}
  const loginBuyer = () => setUser({ name: "Pembeli", role: "buyer" });
  const loginAdmin = () => setUser({ name: "Admin", role: "admin" });
  const logout = () => setUser(null);

  /* ================= PRODUK (DATABASE SEDERHANA) ================= */
  const [products, setProducts] = useState([
    { id: 1, name: "Tamiya Mini 4WD Avante", price: 250000, stock: 10, img: null },
    { id: 2, name: "Tamiya Mini 4WD Dash-01", price: 320000, stock: 8, img: null },
    { id: 3, name: "Tamiya Mini 4WD Neo Tridagger", price: 290000, stock: 5, img: null },
  ]);

  /* ================= KERANJANG ================= */
  const [cart, setCart] = useState([]);

  const addToCart = (p) => {
    setCart((prev) => {
      const f = prev.find((i) => i.id === p.id);
      if (f) return prev.map((i) => i.id === p.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...p, qty: 1 }];
    });
  };

  const updateQty = (id, d) => {
    setCart((prev) => prev.map((i) => i.id === id ? { ...i, qty: i.qty + d } : i).filter((i) => i.qty > 0));
  };

  /* ================= PESANAN ================= */
  const [orders, setOrders] = useState([]);

  const checkout = () => {
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    setOrders((o) => [...o, { id: Date.now(), items: cart, total, status: "Diproses" }]);
    setCart([]);
    alert("Pesanan berhasil dibuat!");
  };

  const updateOrderStatus = (id, status) => {
    setOrders((o) => o.map((ord) => ord.id === id ? { ...ord, status } : ord));
  };

  /* ================= ADMIN UPLOAD FOTO ================= */
  const uploadImage = (id, file) => {
    const url = URL.createObjectURL(file);
    setProducts((p) => p.map((i) => i.id === id ? { ...i, img: url } : i));
  };

  const rupiah = (n) => "Rp" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {/* ================= NAVBAR ================= */}
      <div className="mb-6 flex justify-between rounded-xl bg-white p-4 shadow">
        <h1 className="text-xl font-bold">Mini 4WD UMKM</h1>
        <div className="flex gap-2">
          {!user && (
            <>
              <Button onClick={loginBuyer}><LogIn size={16}/> Buyer</Button>
              <Button onClick={loginAdmin} variant="outline"><ShieldCheck size={16}/> Admin</Button>
            </>
          )}
          {user && <Button onClick={logout}><LogOut size={16}/> Logout</Button>}
          <Button variant="outline"><ShoppingCart size={16}/> {cart.length}</Button>
        </div>
      </div>

      {/* ================= PRODUK ================= */}
      <div className="grid gap-6 md:grid-cols-3">
        {products.map((p) => (
          <Card key={p.id} className="rounded-2xl">
            <CardContent className="p-4">
              <div className="mb-3 h-40 rounded-xl bg-gray-200 flex items-center justify-center overflow-hidden">
                {p.img ? <img src={p.img} className="h-full object-cover" /> : "Foto Produk"}
              </div>
              {user?.role === "admin" && (
                <label className="mb-2 block cursor-pointer text-sm text-blue-600">
                  <Upload size={14}/> Upload Foto
                  <input type="file" hidden onChange={(e)=>uploadImage(p.id,e.target.files[0])}/>
                </label>
              )}
              <h2 className="font-semibold">{p.name}</h2>
              <p className="text-sm">Stok: {p.stock}</p>
              <p className="font-bold text-blue-600">{rupiah(p.price)}</p>
              {user?.role === "buyer" && (
                <Button className="mt-3 w-full" onClick={()=>addToCart(p)}>Tambah ke Keranjang</Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* ================= KERANJANG ================= */}
      {user?.role === "buyer" && (
        <Card className="mt-8 rounded-2xl">
          <CardContent className="p-4">
            <h2 className="mb-3 font-bold">Keranjang</h2>
            {cart.map((i) => (
              <div key={i.id} className="mb-2 flex justify-between items-center">
                <span>{i.name}</span>
                <div className="flex items-center gap-2">
                  <Button size="icon" onClick={()=>updateQty(i.id,-1)}><Minus size={14}/></Button>
                  {i.qty}
                  <Button size="icon" onClick={()=>updateQty(i.id,1)}><Plus size={14}/></Button>
                </div>
                <span>{rupiah(i.price*i.qty)}</span>
              </div>
            ))}
            {cart.length>0 && <Button className="mt-3 w-full" onClick={checkout}>Checkout</Button>}
          </CardContent>
        </Card>
      )}

      {/* ================= ADMIN DASHBOARD ================= */}
      {user?.role === "admin" && (
        <Card className="mt-8 rounded-2xl">
          <CardContent className="p-4">
            <h2 className="mb-3 font-bold">Dashboard Admin</h2>
            {orders.length===0 && <p>Belum ada pesanan</p>}
            {orders.map((o) => (
              <div key={o.id} className="mb-3 rounded-lg border p-3">
                <p>ID: {o.id}</p>
                <p>Total: {rupiah(o.total)}</p>
                <p>Status: {o.status}</p>
                <div className="mt-2 flex gap-2">
                  <Button size="sm" onClick={()=>updateOrderStatus(o.id,"Dikirim")}>Kirim</Button>
                  <Button size="sm" variant="outline" onClick={()=>updateOrderStatus(o.id,"Selesai")}>Selesai</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <footer className="mt-10 text-center text-sm text-gray-500">© 2026 UMKM Mini 4WD – Full System</footer>
    </div>
  );
}
