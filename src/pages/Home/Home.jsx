import React from "react";
import { Link } from "react-router-dom";
import {
  FiBox,
  FiShoppingCart,
  FiDatabase,
  FiPlusCircle,
} from "react-icons/fi";

export default function Home() {
  const features = [
    {
      title: "Products",
      desc: "عرض جذاب + Hover + بحث + View",
      to: "/products",
      icon: <FiBox />,
      tone: "purple",
    },
    {
      title: "Cart",
      desc: "تصميم منسجم + كمية + مجموع",
      to: "/cart",
      icon: <FiShoppingCart />,
      tone: "teal",
    },
    {
      title: "Warehouse",
      desc: "تعديل/حذف/حفظ بطريقة منظمة",
      to: "/warehouse",
      icon: <FiDatabase />,
      tone: "blue",
    },
    {
      title: "Add",
      desc: "فورم آمنة + ثمن بأسهم (number)",
      to: "/add",
      icon: <FiPlusCircle />,
      tone: "pink",
    },
  ];

  return (
    <div className="grid" style={{ gap: 16 }}>
      {/* HERO */}
      <div className="card home-hero">
        <div className="home-hero-bg" />
        <div style={{ position: "relative" }}>
          <div className="row">
            <div style={{ fontSize: 24, fontWeight: 950 }}>Welcome</div>
            <span className="badge">Modern UI</span>
          </div>

          <p className="muted" style={{ marginTop: 10, lineHeight: 1.8, maxWidth: 780 }}>
            هاد المشروع فيه Products + Cart + Warehouse بتصميم عصري و تفاعلي (Hover) و API آمنة.
          </p>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
            <Link className="btn btn-primary" to="/products" style={{ textDecoration: "none" }}>
              Explore Products
            </Link>
            <Link className="btn" to="/add" style={{ textDecoration: "none" }}>
              Add New Product
            </Link>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 16,
        }}
      >
        {features.map((x) => (
          <Link
            key={x.title}
            to={x.to}
            className={`card home-feature home-feature--${x.tone}`}
            style={{ padding: 16, textDecoration: "none" }}
          >
            <div className="home-feature__top">
              <div className="home-feature__icon">{x.icon}</div>
              <span className="badge">⭐⭐⭐⭐⭐</span>
            </div>

            <div style={{ marginTop: 12 }}>
              <div style={{ fontWeight: 950, fontSize: 18 }}>{x.title}</div>
              <p className="muted" style={{ marginTop: 8, lineHeight: 1.7 }}>
                {x.desc}
              </p>
            </div>

            <div style={{ marginTop: 12, display: "flex", justifyContent: "flex-end" }}>
              <span className="badge">Go ↗</span>
            </div>
          </Link>
        ))}
      </div>

      {/* STRIP */}
      <div className="card home-strip" style={{ padding: 16 }}>
        <div className="row">
          <div style={{ fontWeight: 950, fontSize: 18 }}>ابدأ الآن</div>
          <span className="badge">Fast Start</span>
        </div>
        <p className="muted" style={{ marginTop: 10, lineHeight: 1.7 }}>
          اختار صفحة من الفوق أو استعمل الأزرار هنا باش تبدا الخدمة بسرعة.
        </p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
          <Link className="btn btn-primary" to="/warehouse" style={{ textDecoration: "none" }}>
            Go to Warehouse
          </Link>
          <Link className="btn" to="/cart" style={{ textDecoration: "none" }}>
            View Cart
          </Link>
        </div>
      </div>
    </div>
  );
}