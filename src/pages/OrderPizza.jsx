import React, { useState, useEffect } from "react";
import axios from "axios";
import { useHistory } from "react-router-dom";
import "./OrderPizza.css";

const malzemelerListesi = [
  "Pepperoni", "Domates", "Biber", "Sosis", "Mısır", "Sucuk", 
  "Kanada Jambonu", "Pastırma", "Ananas", "Tavuk Izgara", "Jalapeno", "Kabak", "Soğan", "Sarımsak"
];

export default function OrderPizza({ setOrder }) {
  const history = useHistory();

  const [formData, setFormData] = useState({
    isim: "",
    boyut: "",
    hamur: "",
    malzemeler: [],
    not: "",
    adet: 1
  });

  const [error, setError] = useState(true);

  const tabanFiyat = 85.50;
  const malzemeBirimFiyat = 5;
  const ekMalzemeUcreti = formData.malzemeler.length * malzemeBirimFiyat;
  const toplamFiyat = (tabanFiyat + ekMalzemeUcreti) * formData.adet;

  useEffect(() => {
    const isNameValid = formData.isim.trim().length >= 3;
    const isToppingsValid = formData.malzemeler.length >= 4 && formData.malzemeler.length <= 10;
    const isSelectionsValid = formData.boyut !== "" && formData.hamur !== "";

    setError(!(isNameValid && isToppingsValid && isSelectionsValid));
  }, [formData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      const updatedToppings = checked
        ? [...formData.malzemeler, value]
        : formData.malzemeler.filter((m) => m !== value);
      
      if (updatedToppings.length <= 10 || !checked) {
        setFormData({ ...formData, malzemeler: updatedToppings });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleAdet = (artis) => {
    setFormData(prev => ({
      ...prev,
      adet: Math.max(1, prev.adet + artis)
    }));
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const payload = {
    ...formData,
    toplam: toplamFiyat.toFixed(2),
    secimler: ekMalzemeUcreti.toFixed(2)
  };

  axios.post(
    "https://reqres.in/api/pizza", 
    payload, 
    {
      headers: {
        "x-api-key": "reqres-free-v1" 
      }
    }
  )
  .then((res) => {
    console.log("Sipariş Onay Yanıtı:", res.data);
    setOrder(res.data);
    history.push("/success");
  })
  .catch((err) => {
    console.error("Sipariş hatası:", err);
  });
};

  return (
    <div className="order-page-container">
      <section className="order-banner">
        <img src="/images/iteration-2-images/pictures/form-banner.png" alt="Pizza" />
      </section>

      <div className="form-content">
        <nav className="breadcrumbs">
          Anasayfa - Seçenekler - <span className="active-path">Sipariş Oluştur</span>
        </nav>

        <h2>Position Absolute Acı Pizza</h2>
        
        <div className="price-info">
          <span className="price-big">{tabanFiyat}₺</span>
          <div className="rating-info">
            <span>4.9</span>
            <span>(200)</span>
          </div>
        </div>

        <p className="description">
          Frontend Dev olarak hala position:absolute kullanıyorsan bu çok acı pizza tam sana göre. 
          Peynir, domates ve geleneksel İtalyan lezzetleriyle harmanlanmış bu pizza sizi kodların dünyasından alıp 
          lezzet diyarlarına götürecek.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="selection-row">
            <div className="selection-item">
              <h3>Boyut Seç <span className="required">*</span></h3>
              <div className="radio-group">
                {["S", "M", "L"].map(size => (
                  <label key={size} className="radio-label">
                    <input type="radio" name="boyut" value={size} onChange={handleChange} />
                    <span className="custom-radio">{size}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="selection-item">
              <h3>Hamur Seç <span className="required">*</span></h3>
              <select name="hamur" value={formData.hamur} onChange={handleChange} className="dropdown">
                <option value="" disabled>— Hamur Kalınlığı Seç —</option>
                <option value="ince">İnce</option>
                <option value="normal">Normal</option>
                <option value="kalin">Kalın</option>
              </select>
            </div>
          </div>

          <section className="toppings-section">
            <h3>Ek Malzemeler</h3>
            <p>En fazla 10 malzeme seçebilirsiniz. 5₺</p>
            <div className="toppings-grid">
              {malzemelerListesi.map((m) => (
                <label key={m} className="checkbox-label">
                  <input
                    type="checkbox"
                    value={m}
                    checked={formData.malzemeler.includes(m)}
                    onChange={handleChange}
                  />
                  <span className="checkmark"></span>
                  {m}
                </label>
              ))}
            </div>
          </section>

          <div className="input-group">
            <h3>Sipariş Notu</h3>
            <input 
              name="isim" 
              placeholder="Adınızı giriniz (En az 3 karakter)" 
              className="name-input"
              onChange={handleChange}
            />
            <textarea
              name="not"
              placeholder="Siparişine eklemek istediğin bir not var mı?"
              onChange={handleChange}
            />
          </div>

          <hr />

          <div className="order-footer">
            <div className="counter-container">
              <button type="button" onClick={() => handleAdet(-1)}>-</button>
              <div className="count">{formData.adet}</div>
              <button type="button" onClick={() => handleAdet(1)}>+</button>
            </div>

            <div className="summary-card">
              <h3>Sipariş Toplamı</h3>
              <div className="summary-row">
                <span>Seçimler</span>
                <span>{ekMalzemeUcreti.toFixed(2)}₺</span>
              </div>
              <div className="summary-row total">
                <span>Toplam</span>
                <span>{toplamFiyat.toFixed(2)}₺</span>
              </div>
              <button type="submit" className="submit-btn" disabled={error}>
                SİPARİŞ VER
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

