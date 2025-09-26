import React, { useState } from "react";
import logo from "./assets/logo.png"; // logo cửa hàng
import shoe1 from "./assets/shoe1.jpg";
import shoe2 from "./assets/shoe2.jpg";
import shoe3 from "./assets/shoe3.jpg";

function App() {
  const [cart, setCart] = useState([]);
  const products = [
    { id: 1, name: "Giày Thể Thao", price: 1200000, img: shoe1 },
    { id: 2, name: "Giày Chạy Bộ", price: 1800000, img: shoe2 },
    { id: 3, name: "Giày Sneaker", price: 2000000, img: shoe3 },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      {/* Header */}
      <header style={{
        backgroundColor: "#222",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <img src={logo} alt="logo" style={{ height: "50px", marginRight: "10px" }} />
          <h1>Cửa hàng giày của Đức Anh 👟</h1>
        </div>
        <div>🛒 {cart.length} sản phẩm</div>
      </header>

      {/* Nội dung */}
      <main style={{ padding: "20px" }}>
        <h2>Sản phẩm</h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px"
        }}>
          {products.map((p) => (
            <div key={p.id} style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              textAlign: "center",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}>
              <img src={p.img} alt={p.name} style={{ width: "100%", borderRadius: "8px" }} />
              <h3>{p.name}</h3>
              <p>{p.price.toLocaleString()}đ</p>
              <button
                onClick={() => addToCart(p)}
                style={{
                  marginTop: "10px",
                  padding: "8px 15px",
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Thêm vào giỏ
              </button>
            </div>
          ))}
        </div>

        {/* Giỏ hàng */}
        <h2 style={{ marginTop: "30px" }}>Giỏ hàng</h2>
        {cart.length === 0 ? (
          <p>Giỏ hàng trống</p>
        ) : (
          <ul>
            {cart.map((item, index) => (
              <li key={index}>{item.name} - {item.price.toLocaleString()}đ</li>
            ))}
          </ul>
        )}
        {cart.length > 0 && (
          <button
            onClick={() => alert("Cảm ơn bạn đã mua hàng!")}
            style={{ marginTop: "20px", padding: "10px 20px" }}
          >
            Mua hàng
          </button>
        )}
      </main>

      {/* Footer */}
      <footer style={{
        backgroundColor: "#222",
        color: "white",
        padding: "20px",
        textAlign: "center",
        marginTop: "30px"
      }}>
        <p>ShoeStore © 2025</p>
        <p>📍 Địa chỉ: Đường 1 số 2 nhà 3, Hà Nội</p>
        <p>📞 Hotline: 0367300045 </p>
      </footer>
    </div>
  );
}

export default App;
