import React from "react";
import { Redirect } from "react-router-dom"; 
import "./Success.css";

export default function Success({ order }) {

  if (!order) {
    return null;
  }

  return (
    <div className="success-page">
      <div className="success-content">
        <div className="success-message">
          <p className="lezzet-yolda">lezzetin yolda</p>
          <h2 className="siparis-alindi">SİPARİŞ ALINDI</h2>
        </div>

        <hr className="divider" />

        <div className="order-info">
          <h3>Position Absolute Acı Pizza</h3>
          <div className="order-details">
            <p>Boyut: <strong>{order.boyut}</strong></p>
            <p>Hamur: <strong>{order.hamur}</strong></p>
            <p>Ek Malzemeler: <strong>{order.malzemeler?.join(", ")}</strong></p>
          </div>
        </div>

        <div className="summary-card-success">
          <h4>Sipariş Toplamı</h4>
          <div className="price-row">
            <span>Seçimler</span>
            <span>{order.secimler}₺</span>
          </div>
          <div className="price-row total">
            <span>Toplam</span>
            <span>{order.toplam}₺</span>
          </div>
        </div>
      </div>
    </div>
  );
}